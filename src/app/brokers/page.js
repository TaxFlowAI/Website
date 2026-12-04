"use client";

import { useState } from "react";
import LayoutNav from "@/components/LayoutNav";
import LayoutFooter from "@/components/LayoutFooter";
import WaveDivider from "@/components/WaveDivider";
import CreditProposalShowcase from "@/components/CreditProposalShowcase";
import { BROKERS_FAQ } from "@/data/brokers-faq";

const LOAN_CARDS = [
  { title: "Self-Employed Home Loans", tag: "Our Specialty", desc: "Sole traders, company directors and ABN holders. One year of tax returns, low doc and add-backs: we know which lenders allow what.", icon: "briefcase", href: "/self-employed-home-loans" },
  { title: "Home Loans", tag: "Most Popular", desc: "Owner-occupied loans for your primary residence. Variable, fixed, split — we find the structure that suits you.", icon: "house" },
  { title: "First Home Buyers", tag: "Grants Available", desc: "Navigate grants, stamp duty concessions, and LMI waivers. We guide first home buyers every step of the way.", icon: "key" },
  { title: "Investment Property Loans", tag: "Portfolio Growth", desc: "Build your portfolio with interest-only options, offset accounts, and structures designed for investors.", icon: "chart" },
  { title: "Refinancing", tag: "Save More", desc: "Already have a loan? We'll check if you're overpaying and refinance you to a better rate — often saving thousands per year.", icon: "refresh" },
  { title: "Commercial Loans", tag: "Business", desc: "Business premises, commercial property, and mixed-use lending. Structured for business owners and investors.", icon: "building" },
  { title: "Construction Loans", tag: "Build & Buy", desc: "Building your dream home? Progressive drawdown construction loans with competitive rates and flexible terms.", icon: "hammer" },
  { title: "Debt Consolidation", tag: "Simplify", desc: "Roll multiple debts into one manageable repayment. Reduce your interest burden and simplify your finances.", icon: "merge" },
  { title: "SMSF Loans", tag: "Specialist", desc: "Purchase investment property through your self-managed super fund with specialist SMSF lending solutions.", icon: "piggybank" },
];

const PROCESS_STEPS = [
  { num: 1, title: "Free Assessment", desc: "Tell us your goals, income, and situation. We assess your borrowing power at no cost." },
  { num: 2, title: "We Search the Market", desc: "We review 30+ lenders and hundreds of products to find your best match." },
  { num: 3, title: "Loan Recommendation", desc: "We present you with clear options — rates, features, repayments — with our recommendation explained simply." },
  { num: 4, title: "Application & Approval", desc: "We prepare and lodge your application, liaise with the lender, and keep you updated every step of the way." },
  { num: 5, title: "Settlement", desc: "Your loan settles and you get the keys. We stay in touch for your next review." },
];

const FAQ_ITEMS = BROKERS_FAQ;

const SUBURBS = [
  "Parramatta", "Harris Park", "Westmead", "North Parramatta", "Granville", "Merrylands",
  "Wentworthville", "Rydalmere", "Ermington", "Toongabbie", "Baulkham Hills", "Castle Hill", "Blacktown",
];

function LoanIcon({ type, className }) {
  const c = className ?? "h-10 w-10 flex-shrink-0 text-white";
  switch (type) {
    case "house":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>);
    case "key":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>);
    case "chart":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M3 3v18h18" /><path d="M7 16l4-8 4 4 4-8" /></svg>);
    case "refresh":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>);
    case "building":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>);
    case "hammer":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" /><path d="m18 15 4-4" /><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" /></svg>);
    case "merge":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>);
    case "briefcase":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>);
    case "piggybank":
      return (<svg className={c} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" /></svg>);
    default:
      return null;
  }
}

export default function BrokersPage() {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <div className="min-h-screen bg-[#F5F5EF] font-sans">
      <LayoutNav activeNav="brokers" />

      {/* 1. HERO */}
      <section className="section-dot-grid-dark relative px-4 pt-12 pb-16 md:px-6 md:pt-16 md:pb-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-bold leading-tight text-white">
            <span className="block text-sm uppercase tracking-widest text-[#00FCB8] md:text-base">
              Mortgage broker in Parramatta
            </span>
            <span className="mt-4 block text-5xl md:text-6xl">The right home loan.</span>
          </h1>
          <p className="mt-2 text-5xl font-bold text-[#00FCB8] md:text-6xl">
            For every Australian.
          </p>
          <p className="mt-6 text-xl text-[#39B2B2]">
            Mortgage brokers at Parramatta Square who search 30+ lenders to find the right loan for your situation — at no cost to you.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/contact?team=hassan" className="inline-flex w-full items-center justify-center rounded-lg bg-[#00FCB8] px-8 py-4 text-lg font-bold text-[#1C5472] transition-all duration-200 hover:scale-105 hover:opacity-90 sm:w-auto sq-btn-aqua">
              Get a Free Assessment
            </a>
            <a href="tel:+61422959486" className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white px-8 py-4 text-lg font-bold text-white transition-all duration-200 hover:scale-105 hover:bg-white/10 sm:w-auto">
              Call us: +61 422 959 486
            </a>
          </div>
          <div className="mt-14 flex flex-col items-center justify-center gap-6 lg:flex-row lg:gap-8">
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
              <span className="text-white">30+ Lenders</span>
              <span className="h-5 w-px bg-[#39B2B2]" aria-hidden />
              <span className="text-white">No Cost to You</span>
              <span className="hidden h-5 w-px bg-[#39B2B2] sm:block" aria-hidden />
              <span className="text-white">5.0 from 100+ Google Reviews (home &amp; car finance combined)</span>
            </div>
            <span className="hidden h-5 w-px bg-[#39B2B2] lg:block" aria-hidden />
            <a
              href="https://brokerscore.com.au/mortgage-broker/frontline-financial-group"
              target="_blank"
              rel="noopener"
              className="rounded-xl transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FCB8]"
            >
              <img
                src="https://brokerscore.com.au/badge/frontline-financial-group.svg?shape=label&theme=light"
                alt="Frontline Financial Group on BrokerScore"
                width={200}
                height={72}
              />
            </a>
          </div>
          <p className="mt-6 text-sm italic text-[#39B2B2]">We work for you — not the banks.</p>
          <a href="/self-employed-home-loans" className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#00FCB8] bg-[#00FCB8]/10 px-5 py-2 text-sm font-bold text-[#00FCB8] transition-colors hover:bg-[#00FCB8] hover:text-[#1C5472]">
            Self-employed? See how we help business owners buy
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </section>

      <WaveDivider fill="#F5F5EF" />

      {/* BOLD STATEMENT STRIP */}
      <section className="bg-[#0A1628] py-6">
        <div className="mx-auto max-w-4xl px-4 text-center text-2xl font-bold text-white md:px-6 lg:px-8">
          Every year, millions of Australians accept a worse rate than they deserve. <span className="text-[#00FCB8]">We&apos;re fixing that.</span>
        </div>
      </section>

      <WaveDivider fill="#F5F5EF" />

      {/* 2. WHY USE A BROKER */}
      <section className="section-dot-grid relative px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00FCB8]">WHY FRONTLINE</p>
          <h2 className="mt-2 border-l-4 border-[#00FCB8] pl-4 text-3xl font-bold text-[#1C5472] md:text-4xl">
            Stop going direct. Start getting a better deal.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-gray-100/80 p-6 text-gray-600">
              <h3 className="text-lg font-bold text-gray-500">What the bank wants you to do</h3>
              <ul className="mt-4 space-y-3">
                {["Limited to their own products", "No obligation to find you the best rate", "One size fits all approach", "You do all the paperwork", "Takes weeks"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 text-red-500" aria-hidden>✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border-l-4 border-l-[#39B2B2] p-6 sq-card">
              <h3 className="text-lg font-bold text-[#1C5472]">What we actually do for you</h3>
              <ul className="mt-4 space-y-3">
                {["Access to 30+ lenders and hundreds of products", "We're legally obligated to act in your best interest", "Tailored to your exact situation", "We handle everything end to end", "Clear next steps, in plain English"].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 text-[#00FCB8]" aria-hidden>✓</span>
                    <span className="text-[#1C5472]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider fill="#1C5472" />

      {/* 3. MEET Hassan — Your broker, above loan types */}
      <section className="bg-[#1C5472] px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:items-start">
            <div className="flex flex-col items-center lg:items-start">
              <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl bg-[#0A1628] shadow-xl">
                <img
                  src="/images/hassan-broker-v2.png"
                  alt="Hassan Arif JP — Mortgage & Finance Broker"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 text-2xl font-bold text-white">Hassan</p>
              <p className="text-[#39B2B2]">Mortgage & Finance Broker</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#00FCB8]">YOUR BROKER</p>
              <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                You&apos;ll talk with Hassan through the process.
              </h2>
              <p className="mt-6 leading-relaxed text-[#39B2B2]">
                No call centres. Someone from our team makes the first call and keeps things moving, and you&apos;ll talk with Hassan through the process, to settlement day and beyond. He takes the time to understand your situation and genuinely fights to get you the best outcome.
              </p>
              <ul className="mt-6 space-y-3">
                {["Your broker stays across your loan", "Calls and appointments Monday to Friday, 10:30am to 8pm", "Fluent in English and Arabic", "Specialist in complex and non-standard applications"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[#00FCB8]" aria-hidden>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <blockquote className="mt-10 border-l-4 border-[#39B2B2] bg-white py-4 pl-6 pr-6 text-[#1C5472]">
                &quot;Hassan was proactive and professional throughout the process of home loan applications and settlement leading to a successful settlement. Highly recommend his services.&quot;
                <footer className="mt-3 text-[#1C5472]/80">
                  — Brendan Piech <span className="text-[#FFD700]">★★★★★</span>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider fill="#F5F5EF" />

      {/* 4. LOAN TYPES */}
      <section className="bg-[#1C5472] px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00FCB8]">WHAT WE OFFER</p>
          <h2 className="mt-2 border-l-4 border-[#00FCB8] pl-4 text-3xl font-bold text-white md:text-4xl">
            Every type of loan, one team.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LOAN_CARDS.map((card) =>
              card.href ? (
                /* Featured card: full width, links to its own page */
                <a
                  key={card.title}
                  href={card.href}
                  className="group relative flex flex-col gap-6 rounded-xl border-2 border-[#00FCB8] bg-[#00FCB8]/10 p-6 transition-all duration-200 hover:bg-[#00FCB8]/20 sm:col-span-2 md:flex-row md:items-center lg:col-span-4"
                >
                  <span className="absolute right-4 top-4 rounded-md bg-[#00FCB8] px-3 py-1 text-xs font-medium text-[#1C5472]">
                    {card.tag}
                  </span>
                  <LoanIcon type={card.icon} className="h-12 w-12 flex-shrink-0 text-[#00FCB8]" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white">{card.title}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/90">{card.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 font-bold text-[#00FCB8]">
                    How it works
                    <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </a>
              ) : (
                <article
                  key={card.title}
                  className="relative rounded-xl border-2 border-[#39B2B2] p-6 transition-all duration-200 hover:scale-105 hover:border-[#00FCB8] sq-panel"
                >
                  <span className="absolute right-4 top-4 rounded-md bg-[#00FCB8] px-3 py-1 text-xs font-medium text-[#1C5472]">
                    {card.tag}
                  </span>
                  <LoanIcon type={card.icon} />
                  <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">{card.desc}</p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <WaveDivider fill="#F5F5EF" />

      {/* 5. HOW IT WORKS */}
      <section className="bg-[#F5F5EF] px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00FCB8]">THE PROCESS</p>
          <h2 className="mt-2 border-l-4 border-[#00FCB8] pl-4 text-3xl font-bold text-[#1C5472] md:text-4xl">
            From application to settlement — we handle it all.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-5 md:gap-0">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.num}
                className={`flex flex-col items-center text-center md:border-l-2 md:border-dashed md:border-[#39B2B2] md:px-4 md:first:border-l-0 md:first:pl-0 md:last:pr-0`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1C5472] text-xl font-bold text-[#00FCB8]">
                  {step.num}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#1C5472]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-[#1C5472]">
            Just got married, or had a baby?{" "}
            <a
              href="/does-getting-married-change-your-borrowing-power"
              className="font-bold underline decoration-[#00FCB8] decoration-2 underline-offset-4 hover:text-[#39B2B2]"
            >
              Here&apos;s how that changes your borrowing power
            </a>
            .
          </p>
        </div>
      </section>

      <WaveDivider fill="#1C5472" />
      <CreditProposalShowcase ctaHref="/apply/home-loan" ctaLabel="Start your application" />
      <div className="bg-[#1C5472]">
        <WaveDivider fill="#F5F5EF" />
      </div>

      {/* LOCAL — office, hours and the suburbs we work with most */}
      <section className="section-dot-grid relative px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#39B2B2]">LOCAL TO PARRAMATTA</p>
          <h2 className="mt-2 border-l-4 border-[#00FCB8] pl-4 text-3xl font-bold text-[#1C5472] md:text-4xl">
            Your mortgage broker in Parramatta and Western Sydney
          </h2>
          <p className="mt-6 leading-relaxed text-[#1C5472]">
            Our office is on Level 49, 8 Parramatta Square, Parramatta NSW 2150, and we take calls and appointments Monday to
            Friday, 10:30am to 8pm. We help
            home buyers, investors and business owners across {SUBURBS.slice(0, -1).join(", ")} and{" "}
            {SUBURBS[SUBURBS.length - 1]}, and anywhere in NSW by phone and video.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=8%20Parramatta%20Square%2C%20Parramatta%20NSW%202150"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#1C5472] px-6 py-3 font-bold text-[#1C5472] transition-all duration-200 hover:bg-[#1C5472]/5"
            >
              Get directions
            </a>
            <a
              href="/self-employed-home-loans"
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#39B2B2] px-6 py-3 font-bold text-[#1C5472] transition-all duration-200 hover:bg-[#39B2B2]/10"
            >
              Self-employed home loans
            </a>
          </div>
        </div>
      </section>

      <WaveDivider fill="#1C5472" />

      {/* 6. FAQ */}
      <section className="bg-[#1C5472] px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00FCB8]">COMMON QUESTIONS</p>
          <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
            Everything you need to know.
          </h2>
          <div className="mt-10 space-y-0 border-t border-[#39B2B2]">
            {FAQ_ITEMS.map((item, i) => (
              <div
                key={i}
                className="border-b border-[#39B2B2]"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}
                >
                  <span className="font-bold text-white">{item.q}</span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-[#00FCB8] transition-transform duration-200 ${faqOpen === i ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ease-out ${
                    faqOpen === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pb-5 pr-8 text-[#39B2B2]">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fill="#00FCB8" />

      {/* 8. CTA */}
      <section className="cta-stripe-pattern relative bg-[#00FCB8] px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-[#1C5472] md:text-5xl">
            Your loan. Your terms.
          </h2>
          <p className="mt-2 text-4xl font-bold text-[#0A1628] md:text-5xl">
            Not the bank&apos;s.
          </p>
          <p className="mt-4 text-lg text-[#1C5472] md:text-xl">
            We work for you. Not the bank. Not the lender. You. Book a free assessment and find out exactly what you qualify for — at no cost, no obligation.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/contact?team=hassan" className="inline-flex w-full items-center justify-center rounded-lg bg-[#1C5472] px-10 py-4 font-bold text-white transition-all duration-200 hover:scale-105 hover:opacity-90 sm:w-auto sq-btn-blue">
              Get a Free Assessment
            </a>
            <a href="tel:+61422959486" className="inline-flex w-full items-center justify-center rounded-lg border-2 border-[#1C5472] bg-transparent px-10 py-4 font-bold text-[#1C5472] transition-all duration-200 hover:scale-105 hover:bg-[#1C5472]/10 sm:w-auto">
              Call us: +61 422 959 486
            </a>
          </div>
        </div>
      </section>

      <WaveDivider fill="#1C5472" />

      <LayoutFooter />
    </div>
  );
}
