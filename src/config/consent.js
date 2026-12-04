/**
 * The consent tick box on every Frontline form, and the record each lead keeps of it.
 * FormConsent shows this wording and /api/contact rebuilds the same wording for the record,
 * so what the visitor saw and what we keep can't drift apart.
 * Relative imports only: scripts load this file outside Next.
 */
import { ENTITY, getEntityConfig } from "./entities.js";

/* Each business has its own Credit Guide, Privacy Consent and Privacy Policy (paths in
   entities.js). `updated` is the date of the Credit Guide and Privacy Consent web copies,
   `policyUpdated` the Privacy Policy's. Bump them when a page changes, so each lead's
   consent record names the versions the person saw. */
export const CONSENT_DOCS = {
  [ENTITY.BROKERS]: { creditGuideLabel: "Credit Guide", updated: "15 Nov 2026", policyUpdated: "15 Nov 2026" },
  [ENTITY.ASSET_SOLUTIONS]: { creditGuideLabel: "Credit Guide & Quote", updated: "15 Nov 2026", policyUpdated: "15 Nov 2026" },
};

/* The website terms at /terms, linked under every tick box. Bump this when that page changes:
   each lead's consent record names it. */
export const TERMS_UPDATED = "4 Dec 2026";

export function otherEntity(entity) {
  if (entity === ENTITY.BROKERS) return ENTITY.ASSET_SOLUTIONS;
  if (entity === ENTITY.ASSET_SOLUTIONS) return ENTITY.BROKERS;
  return null;
}

/* The line under the tick box that says where the enquiry goes (see /terms). A form for one
   business names it; a form showing both boxes says it goes to the one ticked. */
export function enquiryNote(entity) {
  const own = getEntityConfig(entity);
  const other = getEntityConfig(otherEntity(entity));
  if (!own || !other) {
    return "Your enquiry goes only to the business you tick. The other is a separate business and won't contact you unless you ask for its services.";
  }
  return `Your enquiry goes to ${own.brandName} only. ${other.brandName} is a separate business and won't contact you unless you ask for its services.`;
}

/* The pieces of the tick-box sentence, for FormConsent to render with links. */
export function consentParts(entity) {
  const config = getEntityConfig(entity);
  const docs = CONSENT_DOCS[entity];
  if (!config || !docs) return null;
  const tradingAs = config.tradingAs && config.tradingAs !== config.legalName ? ` t/a ${config.tradingAs}` : "";
  return {
    creditGuideLabel: docs.creditGuideLabel,
    creditGuidePath: config.creditGuidePath,
    privacyConsentPath: config.privacyConsentPath,
    privacyPolicyPath: config.privacyPolicyPath,
    updated: docs.updated,
    policyUpdated: docs.policyUpdated,
    party: `${config.legalName}${tradingAs} (Authorised Credit Representative CRN: ${
      config.entityCRN || config.creditRepNumber
    }, Australian Credit Licence No. ${config.aclNumber})`,
  };
}

/* The exact sentence beside the tick box. */
export function consentText(entity) {
  const p = consentParts(entity);
  if (!p) return "";
  return `I have read and agree to the ${p.creditGuideLabel} and Privacy Consent of ${p.party}.`;
}

/* What a form sends to /api/contact once the box is ticked. The page path only: the query
   string can hold ad click IDs, which travel separately as `attribution`. */
export function consentPayload(entity) {
  return {
    entity,
    agreed: true,
    page: typeof window === "undefined" ? "" : window.location.pathname,
  };
}
