import { NextResponse } from "next/server";
import { addAmbitionLead, privacyConsentEmail } from "./ambition-cloud";
import { buildConsentRecord } from "./consent-record";
import { ENTITY, ENTITY_CONFIG } from "@/config/entities";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Asset Solutions enquirers get Sham's number, everyone else the main one */
const sendFailedMessage = (isAssetSolutions) =>
  `Something went wrong sending your message. Please try again, or call us on ${
    ENTITY_CONFIG[isAssetSolutions ? ENTITY.ASSET_SOLUTIONS : ENTITY.BROKERS].enquiryPhone.display
  }.`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Quiz answers arrive as { "Question label": "Answer" }. Keep only short strings so the
// webhook can't be used to pass anything else along.
function cleanAnswers(answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return {};
  const clean = {};
  for (const [label, value] of Object.entries(answers).slice(0, 20)) {
    if (typeof value === "string" && value.trim()) clean[label.slice(0, 80)] = value.trim().slice(0, 200);
  }
  return clean;
}

// Ad attribution a landing page captured from its URL (UTM tags + Meta's fbclid).
const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];

// Only forms that send `attribution` (/vehicle-finance, /car-loan, /apply) get a Source block.
function sourceHtml(attribution) {
  if (!attribution || typeof attribution !== "object") return "";
  const a = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = attribution[key];
    if (typeof value === "string" && value.trim()) a[key] = escapeHtml(value.trim().slice(0, 200));
  }
  const lines = [];
  if (a.utm_content) {
    const isMeta = /^(meta|facebook|fb|instagram|ig)$/i.test(a.utm_source || "");
    lines.push(`${isMeta ? "Meta ad" : "Ad"}: ${a.utm_content}`);
  }
  if (a.utm_campaign) lines.push(`Campaign: ${a.utm_campaign}`);
  if (a.utm_source || a.utm_medium) lines.push(`Source / medium: ${a.utm_source || "—"} / ${a.utm_medium || "—"}`);
  if (a.utm_term) lines.push(`Term: ${a.utm_term}`);
  const clickId = a.fbclid ? `\n<p style="color:grey;font-size:12px">Meta click ID: ${a.fbclid}</p>` : "";
  if (!lines.length) {
    const label = a.fbclid ? "Facebook / Instagram link (no ad name tagged)" : "direct / unknown";
    return `<p><strong>Source:</strong> ${label}</p>${clickId}`;
  }
  return `<p><strong>Source:</strong><br/>${lines.join("<br/>")}</p>${clickId}`;
}

// Each business line's leads go to its own inbox, and only there (Hassan, 4 Dec 2026):
// Brokers → operations@; Asset Solutions (incl. vehicle finance and Dean's page) → hello@; TaxFlowAI → taxflowai@.
// The two Frontline inboxes come from entities.js, not env vars, so a stale Vercel setting
// can't send one business's enquiries to the other.
function getRecipient({ teamMember, consultationService, campaign }) {
  const brokers = ENTITY_CONFIG[ENTITY.BROKERS].enquiryEmail;
  const assetSolutions = ENTITY_CONFIG[ENTITY.ASSET_SOLUTIONS].enquiryEmail;
  const taxflow = process.env.CONTACT_EMAIL_TAXFLOW || "taxflowai@frontline.financial";
  if (consultationService === "brokers" || teamMember === "hassan") return brokers;
  if (consultationService === "asset-solutions" || teamMember === "sham" || campaign === "dean-landing") {
    return assetSolutions;
  }
  if (teamMember === "taxflow") return taxflow;
  return process.env.CONTACT_EMAIL_DEFAULT || "operations@frontline.financial";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON" }, { status: 400 });
  }

  const {
    firstName,
    lastName,
    email,
    phone,
    teamMember,
    services = [],
    message,
    preferredContact = "email",
    consultationService,
    campaign,
    answers,
    amount,
    postcode,
    applicationType,
    assetType,
    attribution,
    consent,
  } = body;

  if (!firstName || typeof firstName !== "string" || !firstName.trim()) {
    return NextResponse.json({ success: false, error: "First name is required." }, { status: 400 });
  }
  if (!lastName || typeof lastName !== "string" || !lastName.trim()) {
    return NextResponse.json({ success: false, error: "Last name is required." }, { status: 400 });
  }
  if (!email || typeof email !== "string" || !email.trim()) {
    return NextResponse.json({ success: false, error: "Email is required." }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ success: false, error: "Please provide a valid email address." }, { status: 400 });
  }
  if (!phone || typeof phone !== "string" || !phone.trim()) {
    return NextResponse.json({ success: false, error: "Phone is required." }, { status: 400 });
  }
  if (!message || typeof message !== "string" || !message.trim()) {
    return NextResponse.json({ success: false, error: "Message is required." }, { status: 400 });
  }

  const to = getRecipient({ teamMember, consultationService, campaign });
  const isBrokers = consultationService === "brokers" || teamMember === "hassan";
  const isAssetSolutions =
    !isBrokers && (consultationService === "asset-solutions" || teamMember === "sham" || campaign === "dean-landing");
  /* Frontline leads carry the tick box record for the business they're routed to. */
  const routedEntity = isBrokers ? ENTITY.BROKERS : isAssetSolutions ? ENTITY.ASSET_SOLUTIONS : null;
  const consentRecord = buildConsentRecord({
    consent,
    routedEntity,
    headers: request.headers,
    name: `${firstName.trim()} ${lastName.trim()}`,
    email: email.trim(),
  });
  if (consentRecord?.error) {
    return NextResponse.json({ success: false, error: consentRecord.error }, { status: 400 });
  }
  const servicesLabel = Array.isArray(services) && services.length ? services.join(", ") : "General enquiry";
  const subject = `New Enquiry — ${firstName.trim()} ${lastName.trim()} re: ${servicesLabel}`;
  const timestamp = new Date().toISOString();
  const ambition = isAssetSolutions
    ? await addAmbitionLead({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        notes: [`Services: ${servicesLabel}`, `Preferred contact: ${preferredContact}`, message.trim(), consentRecord?.note]
          .filter(Boolean)
          .join("\n"),
        campaign,
        amount,
        postcode,
        applicationType,
        assetType,
      })
    : null;
  if (ambition && !ambition.added) console.error("[Contact API] Ambition Cloud add-lead failed:", ambition.error);
  const ambitionLine = !ambition
    ? ""
    : ambition.added
      ? `<p><strong>Ambition Cloud:</strong> added${ambition.refId ? ` (ref ${escapeHtml(ambition.refId)})` : ""}.</p>`
      : `<p style="color:#b91c1c"><strong>Ambition Cloud: NOT added. Please enter this lead by hand.</strong></p>`;
  const html = `
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> ${escapeHtml(`${firstName.trim()} ${lastName.trim()}`)}</p>
<p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
<p><strong>Phone:</strong> ${escapeHtml(phone.trim())}</p>
<p><strong>Preferred contact:</strong> ${escapeHtml(preferredContact)}</p>
<p><strong>Interested in:</strong> ${escapeHtml(servicesLabel)}</p>
<p><strong>Message:</strong></p>
<p>${escapeHtml(message.trim()).replace(/\n/g, "<br/>")}</p>
<p><strong>Submitted:</strong> ${timestamp}</p>
${ambitionLine}
${consentRecord?.html || ""}
${sourceHtml(attribution)}
<hr/>
<p style="color:grey;font-size:12px">Submitted via frontline.financial contact form</p>
`;

  const resendApiKey = process.env.RESEND_API_KEY;
  /* Optional: an inbox that keeps a copy of every Frontline lead, consent record included */
  const recordsInbox = process.env.CONTACT_EMAIL_RECORDS;
  const from =
    process.env.CONTACT_EMAIL_FROM || "Frontline Financial Website <website@frontline.financial>";

  const leadPayload = {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    phone: phone.trim(),
    message: (message || "").trim(),
    services,
    source: "frontline-website",
  };

  /* Sent separately from the ops email: a failure here must not fail the enquiry. */
  const sendPrivacyEmail = async () => {
    if (!ambition?.privacyLink || !resendApiKey) return false;
    try {
      const privacy = privacyConsentEmail({
        firstName: escapeHtml(firstName.trim()),
        link: escapeHtml(ambition.privacyLink),
      });
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Frontline Financial: Asset Solutions <${ENTITY_CONFIG[ENTITY.ASSET_SOLUTIONS].enquiryEmail}>`,
          to: [email.trim()],
          subject: privacy.subject,
          html: privacy.html,
          reply_to: ENTITY_CONFIG[ENTITY.ASSET_SOLUTIONS].enquiryEmail,
        }),
      });
      if (res.ok) return true;
      console.error("[Contact API] Privacy consent email failed:", res.status);
      return false;
    } catch (e) {
      console.error("[Contact API] Privacy consent email error:", e?.message || e);
      return false;
    }
  };

  const forwardToPlatform = async () => {
    if (ambition) {
      return {
        forwardedTo: ambition.added ? "ambition-cloud" : null,
        forwardError: ambition.added ? null : ambition.error,
        privacyLink: ambition.privacyLink || null,
        privacyEmailed: await sendPrivacyEmail(),
      };
    }
    // Home-loan leads go to a Zapier webhook, which creates the card in Broker Engine.
    if (isBrokers) {
      return forwardToBrokerEngine();
    }
    return { forwardedTo: null, forwardError: null };
  };

  const forwardToBrokerEngine = async () => {
    const hookUrl = process.env.ZAPIER_BROKERS_WEBHOOK_URL;
    if (!hookUrl) return { forwardedTo: null, forwardError: null };
    const quizAnswers = cleanAnswers(answers);
    try {
      const r = await fetch(hookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...leadPayload,
          fullName: `${leadPayload.firstName} ${leadPayload.lastName}`,
          services: servicesLabel,
          preferredContact,
          campaign: campaign || "website-contact",
          answers: quizAnswers,
          /* One block of text for the card's notes */
          summary: [
            `Source: ${campaign || "website-contact"}`,
            ...Object.entries(quizAnswers).map(([label, value]) => `${label}: ${value}`),
            `Services: ${servicesLabel}`,
            `Preferred contact: ${preferredContact}`,
            /* Quiz messages repeat the answers for the email, so the note keeps their first line */
            `Message: ${Object.keys(quizAnswers).length ? leadPayload.message.split("\n")[0] : leadPayload.message}`,
            consentRecord?.note,
          ]
            .filter(Boolean)
            .join("\n"),
          consent: consentRecord?.data || null,
          submittedAt: timestamp,
        }),
      });
      if (r.ok) return { forwardedTo: "zapier", forwardError: null };
      console.error("[Contact API] Zapier forward failed:", r.status);
      return { forwardedTo: null, forwardError: `HTTP ${r.status}` };
    } catch (e) {
      console.error("[Contact API] Zapier forward error:", e?.message || e);
      return { forwardedTo: null, forwardError: e?.message || "Network error" };
    }
  };

  if (!resendApiKey) {
    // Locally, let the form complete without a key so pages can be tested.
    if (process.env.NODE_ENV === "development") {
      console.log("[Contact API] RESEND_API_KEY not set. Would send to:", to, "Subject:", subject, "\n" + html);
      const forward = await forwardToPlatform();
      return NextResponse.json({ success: true, ...forward });
    }
    // In production a missing key would silently drop the lead, so fail loudly instead.
    console.error("[Contact API] RESEND_API_KEY is not set; enquiry from", email.trim(), "was not emailed.");
    return NextResponse.json({ success: false, error: sendFailedMessage(isAssetSolutions) }, { status: 500 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(routedEntity && recordsInbox ? { bcc: [recordsInbox] } : {}),
        subject,
        html,
        reply_to: email.trim(),
      }),
    });
    if (!res.ok) {
      const detail = await res.json().catch(() => ({}));
      throw new Error(`Resend ${res.status}: ${detail.message || res.statusText}`);
    }
    const forward = await forwardToPlatform();
    return NextResponse.json({ success: true, ...forward });
  } catch (err) {
    // Log the real Resend error server-side; never expose it to the visitor.
    console.error("[Contact API] Send failed:", err?.message || err);
    return NextResponse.json({ success: false, error: sendFailedMessage(isAssetSolutions) }, { status: 500 });
  }
}
