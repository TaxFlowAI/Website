"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import LayoutNav from "@/components/LayoutNav";
import LayoutFooter from "@/components/LayoutFooter";
import HomeLoanBooking from "@/components/HomeLoanBooking";
import { ENTITY, ENTITY_CONFIG } from "@/config/entities";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const team = searchParams.get("team") || "team";
const isBrokers = team === "brokers";
  const isAssetSolutions = team === "asset-solutions";
  const isHassan = team === "hassan";
  const isSham = team === "sham";
  const isConsultation = isBrokers || isAssetSolutions;
  /* The inbox and number of the business they enquired with: each business only gets its own enquiries */
  const business = ENTITY_CONFIG[isSham || isAssetSolutions ? ENTITY.ASSET_SOLUTIONS : ENTITY.BROKERS];
  const inbox = business.enquiryEmail;
  const phone = business.enquiryPhone;

  /* Consultation thank-you: light green stripe + dark blue box (Brokers or Asset Solutions) */
  if (isConsultation) {
    return (
      <div className="min-h-screen bg-[#F5F5EF] font-sans">
        <LayoutNav activeNav="home" />
        <section className="cta-stripe-pattern relative bg-[#00FCB8] px-4 py-14 md:px-6 md:py-20 lg:px-8">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {isBrokers && (
              <>
                <h1 className="text-4xl font-bold text-[#1C5472] md:text-5xl lg:text-6xl">
                  26 million Australians need better finance.
                </h1>
                <p className="mt-4 text-lg text-[#1C5472] md:text-xl">
                  We&apos;ve helped 500+.<br />
                  We&apos;re not stopping there. Are you next?
                </p>
              </>
            )}
            {isAssetSolutions && (
              <>
                <h1 className="text-4xl font-bold text-[#1C5472] md:text-5xl lg:text-6xl">
                  Car and equipment finance, made simple.
                </h1>
                <p className="mt-4 text-lg text-[#1C5472] md:text-xl">
                  30+ lenders. Plain English.<br />
                  We&apos;re here to get you behind the wheel or into the gear you need.
                </p>
              </>
            )}
            <div className="mt-10 rounded-2xl px-6 py-10 text-white md:px-10 md:py-12 sq-panel">
              <h2 className="text-2xl font-bold md:text-3xl">Thanks — we&apos;ll be in touch soon.</h2>
              <p className="mt-3 text-lg text-white/95">
                A member of our team will contact you shortly.
              </p>
              {isBrokers && (
                <div className="mx-auto mt-8 max-w-xl text-left">
                  <p className="font-semibold text-[#00FCB8]">Next step: complete your home loan application</p>
                  <p className="mt-2 text-sm text-white/90">
                    Interest rates can change quickly. We&apos;ll call you within 1 business day to discuss your situation and start your free assessment — so you can lock in the right loan for you sooner.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-white/90">
                    <li className="flex items-center gap-2">✓ Access to 30+ lenders</li>
                    <li className="flex items-center gap-2">✓ No obligation, no cost to you</li>
                  </ul>
                  <HomeLoanBooking tone="dark" className="mt-6" />
                </div>
              )}
              {isAssetSolutions && (
                <div className="mx-auto mt-8 max-w-xl text-left">
                  <p className="font-semibold text-[#00FCB8]">What happens next</p>
                  <p className="mt-2 text-sm text-white/90">
                    Our Asset Solutions team will reach out to discuss your car or equipment finance needs. We specialise in personal and commercial vehicles, machinery, and fleet. Keep an eye on your inbox: we email a link to our privacy consent, which saves time on the call.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-white/90">
                    <li className="flex items-center gap-2">✓ Car loans & novated leasing</li>
                    <li className="flex items-center gap-2">✓ Equipment & machinery finance</li>
                    <li className="flex items-center gap-2">✓ Commercial fleet solutions</li>
                  </ul>
                </div>
              )}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/" className="inline-flex rounded-lg border-2 border-[#1C5472] bg-transparent px-6 py-3 font-bold text-[#1C5472] transition hover:bg-[#1C5472]/10">
                Back to Home
              </Link>
              <Link href={isBrokers ? "/brokers" : "/assetsolutions"} className="inline-flex rounded-lg bg-[#1C5472] px-6 py-3 font-bold text-white transition hover:opacity-90 sq-btn-blue">
                {isBrokers ? "Home loans" : "Asset Solutions"}
              </Link>
            </div>
          </div>
        </section>
        <LayoutFooter />
      </div>
    );
  }

  /* Contact form thank-you (hassan / sham / generic) */
  return (
    <div className="min-h-screen bg-[#1C5472] font-sans">
      <LayoutNav activeNav="contact" />
      <main className="relative flex min-h-[calc(100vh-180px)] flex-col items-center justify-center px-4 py-16 md:px-6">
        <svg
          className="h-24 w-24 text-[#00FCB8] md:h-32 md:w-32"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 52 52"
        >
          <circle className="opacity-20" cx="26" cy="26" r="24" stroke="currentColor" strokeWidth={2} fill="none" />
          <path className="check-draw-path" d="M14 26l10 10 16-20" />
        </svg>
        <h1 className="mt-8 text-center text-4xl font-bold text-white sm:text-5xl">
          {isHassan || isSham ? "You're in good hands." : "Message received."}
        </h1>
        <p className="mt-4 max-w-lg text-center text-xl text-[#39B2B2]">
          Someone from our team will be in touch within one business day.
        </p>
        {isHassan && (
          <div className="mx-auto mt-8 max-w-lg rounded-2xl p-8 sq-panel-navy">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#00FCB8] bg-[#1C5472] font-bold text-white">HA</span>
              <div>
                <p className="font-bold text-white">Hassan Arif JP</p>
                <p className="text-sm text-[#39B2B2]">Frontline Financial Brokers</p>
              </div>
            </div>
            <p className="mt-4 text-sm italic text-gray-400">
              Thanks for getting in touch. Someone from my team will call you first, and I stay across your loan as it moves. Looking forward to speaking with you.
            </p>
          </div>
        )}
        {isHassan && <HomeLoanBooking tone="dark" className="mx-auto mt-6 w-full max-w-lg" />}
        {isSham && (
          <div className="mx-auto mt-8 max-w-lg rounded-2xl p-8 sq-panel-navy">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#00FCB8] bg-[#1C5472] font-bold text-white">SH</span>
              <div>
                <p className="font-bold text-white">Sham</p>
                <p className="text-sm text-[#39B2B2]">Frontline Financial Asset Solutions</p>
                <span className="mt-1 inline-block rounded-md border border-[#00FCB8] px-2 py-0.5 text-xs text-[#00FCB8]">🏆 FY25 award from licensee Fintelligence</span>
              </div>
            </div>
            <p className="mt-4 text-sm italic text-gray-400">
              Thanks for reaching out. Someone from the team will be in touch to talk through your finance options and find the right solution for you.
            </p>
          </div>
        )}
        <div className="my-10 h-px w-full max-w-md bg-white/20" />
        <div className="flex flex-wrap justify-center gap-3">
          <a href={phone.link} className="rounded-md bg-[#0A1628] px-5 py-2 text-sm text-white">📞 {phone.display}</a>
          <a href={`mailto:${inbox}`} className="rounded-md bg-[#0A1628] px-5 py-2 text-sm text-white">📧 {inbox}</a>
          <span className="rounded-md bg-[#0A1628] px-5 py-2 text-sm text-white">📍 Parramatta NSW 2150</span>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="inline-flex rounded-xl bg-[#00FCB8] px-6 py-3 font-bold text-[#0A1628] transition hover:scale-105 hover:shadow-lg sq-btn-aqua">Back to Home</Link>
          <Link href="/brokers" className="inline-flex rounded-xl border-2 border-white px-6 py-3 font-medium text-white transition hover:bg-white/10">Our Services</Link>
        </div>
        <p className="mt-10 text-center text-xs text-gray-400">While you wait, feel free to explore our services and see how we can help.</p>
      </main>
      <LayoutFooter />
    </div>
  );
}

function ThankYouFallback() {
  return (
    <div className="min-h-screen bg-[#1C5472] font-sans flex items-center justify-center">
      <p className="text-[#00FCB8] font-medium">Loading...</p>
    </div>
  );
}

export default function ThankYouClient() {
  return (
    <Suspense fallback={<ThankYouFallback />}>
      <ThankYouContent />
    </Suspense>
  );
}
