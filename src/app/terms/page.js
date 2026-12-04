import Link from "next/link";
import LayoutNav from "@/components/LayoutNav";
import LayoutFooter from "@/components/LayoutFooter";
import { TERMS_UPDATED } from "@/config/consent";
import { ENTITY, ENTITY_CONFIG } from "@/config/entities";

/* Website terms for the Frontline side of frontline.financial (TaxFlowAI has its own at
   /taxflow/terms). The point of this page is that the two businesses are separate and each
   only gets its own enquiries (Hassan, 4 Dec 2026). Every form links here from under its
   tick box, and each lead's consent record names TERMS_UPDATED: bump it when this page changes. */

const BROKERS = ENTITY_CONFIG[ENTITY.BROKERS];
const ASSET = ENTITY_CONFIG[ENTITY.ASSET_SOLUTIONS];

function Section({ title, children, className = "mt-12" }) {
  return (
    <section className={className}>
      <h2 className="border-l-4 border-[#00FCB8] pl-4 text-xl font-bold text-white md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-[#9CA3AF]">{children}</div>
    </section>
  );
}

const linkClass = "text-[#00FCB8] hover:underline";
const strong = "font-semibold text-white";

function Phone({ p }) {
  return (
    <a href={p.link} className={linkClass}>
      {p.display}
    </a>
  );
}

function Mail({ address }) {
  return (
    <a href={`mailto:${address}`} className={linkClass}>
      {address}
    </a>
  );
}

export default function TermsPage() {
  return (
    <div className="legal-doc min-h-screen bg-[#0A1628] font-sans text-white">
      <LayoutNav />
      <main className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <h1 className="text-3xl font-bold text-white md:text-4xl">Website Terms</h1>
        <p className="mt-2 text-sm text-[#9CA3AF]">frontline.financial · Updated {TERMS_UPDATED}</p>

        <Section title="Two separate businesses" className="mt-10">
          <p>
            Two separate businesses share this website and the Frontline Financial name. Each is its own company, with its
            own credit licensee, Credit Guide, Privacy Consent and Privacy Policy, and each is responsible only for its own
            services.
          </p>
          <div className="rounded-lg border border-white/15 p-5">
            <p className={strong}>Frontline Financial Brokers</p>
            <p className="text-sm text-[#39B2B2]">Home loans</p>
            <p className="mt-2">
              Frontline Financial Pty Ltd, authorised credit representative CRN 575968 of Australian Credit Licence 389087.
              ABN 39 693 731 396.
            </p>
            <p className="mt-2">
              Enquiries: <Phone p={BROKERS.enquiryPhone} />, <Mail address={BROKERS.enquiryEmail} />. Documents:{" "}
              <Link href={BROKERS.creditGuidePath} className={linkClass}>Credit Guide</Link>,{" "}
              <Link href={BROKERS.privacyConsentPath} className={linkClass}>Privacy Consent</Link>,{" "}
              <Link href={BROKERS.privacyPolicyPath} className={linkClass}>Privacy Policy</Link>.
            </p>
          </div>
          <div className="rounded-lg border border-white/15 p-5">
            <p className={strong}>Frontline Financial: Asset Solutions</p>
            <p className="text-sm text-[#39B2B2]">Vehicle, equipment, personal and business finance</p>
            <p className="mt-2">
              Martyn Financial Pty Ltd t/a Frontline Financial: Asset Solutions, authorised credit representative CRN 563350
              of Australian Credit Licence 511803. ABN {ASSET.abn}.
            </p>
            <p className="mt-2">
              Enquiries: <Phone p={ASSET.enquiryPhone} />, <Mail address={ASSET.enquiryEmail} />. Documents:{" "}
              <Link href={ASSET.creditGuidePath} className={linkClass}>Credit Guide &amp; Quote</Link>,{" "}
              <Link href={ASSET.privacyConsentPath} className={linkClass}>Privacy Consent</Link>,{" "}
              <Link href={ASSET.privacyPolicyPath} className={linkClass}>Privacy Policy</Link>.
            </p>
          </div>
          <p>
            TaxFlowAI, the accounting practice at frontline.financial/taxflow, is a separate business too, with its{" "}
            <Link href="/taxflow/terms" className={linkClass}>own terms</Link>.
          </p>
        </Section>

        <Section title="Where your enquiry goes">
          <p>When you send an enquiry or application on this website, it goes only to the business you contacted:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>home loan enquiries go to Frontline Financial Brokers;</li>
            <li>
              vehicle, equipment, personal and business finance enquiries go to Frontline Financial: Asset Solutions.
            </li>
          </ul>
          <p>
            On forms that cover both, such as the home page and the contact page, the box you tick or the person you choose
            decides which business gets your enquiry.
          </p>
          <p>
            We don&apos;t pass your details to the other business, and it won&apos;t contact you, unless you ask for its
            services. If you do, we can refer you to it. From then on, that business handles your details under its own
            Credit Guide, Privacy Consent and Privacy Policy.
          </p>
        </Section>

        <Section title="General information only">
          <p>
            The articles, guides and calculators on this website are general information. They don&apos;t take into account
            your objectives, financial situation or needs, and they aren&apos;t credit, tax or legal advice. Talk to us before
            you act on them, and talk to your accountant about tax.
          </p>
          <p>
            Nothing on this website is an offer of credit or a promise of approval. Any loan is subject to the lender&apos;s
            assessment and criteria, and fees and charges apply. Calculator results are estimates: see the calculator
            disclaimers for{" "}
            <Link href={BROKERS.calculatorDisclaimerPath} className={linkClass}>home loans</Link> and{" "}
            <Link href={ASSET.calculatorDisclaimerPath} className={linkClass}>asset and personal finance</Link>.
          </p>
        </Section>

        <Section title="Other websites">
          <p>
            Links to other websites are there for convenience. We don&apos;t control those sites and aren&apos;t responsible
            for what they say.
          </p>
        </Section>

        <Section title="Changes and contact">
          <p>We update these terms when things change. The date at the top shows the current version.</p>
          <p>
            Home loans: <Phone p={BROKERS.enquiryPhone} /> or <Mail address={BROKERS.enquiryEmail} />. Vehicle, equipment,
            personal and business finance: <Phone p={ASSET.enquiryPhone} /> or <Mail address={ASSET.enquiryEmail} />. By
            post: Level 49, 8 Parramatta Square, Parramatta NSW 2150.
          </p>
        </Section>

        <div className="mt-12 flex flex-wrap gap-4 print:hidden">
          <Link href="/" className="inline-flex rounded-lg bg-[#00FCB8] px-5 py-2.5 text-sm font-bold text-[#0A1628] transition hover:opacity-90 sq-btn-aqua">
            Back to Home
          </Link>
          <Link href="/contact" className="inline-flex rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
            Contact
          </Link>
        </div>
      </main>
      <LayoutFooter />
    </div>
  );
}
