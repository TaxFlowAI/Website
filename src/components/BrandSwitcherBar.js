"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ENTITY, PHONE_LINES, getEntityForRoute } from "@/config/entities";

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

/* Which numbers the top bar shows (Hassan, 4 Dec 2026): home-loan pages the Brokers number,
   Asset Solutions pages Sham's, and shared pages both, labelled. */
function phonesFor(pathname) {
  const entity = getEntityForRoute(pathname);
  if (entity === ENTITY.BROKERS || entity === ENTITY.ASSET_SOLUTIONS) {
    return PHONE_LINES.filter((line) => line.entity === entity);
  }
  return PHONE_LINES;
}

export default function BrandSwitcherBar() {
  const pathname = usePathname();
  const isTaxFlow = pathname?.startsWith("/taxflow");
  const phones = isTaxFlow ? [] : phonesFor(pathname);
  const both = phones.length > 1;

  return (
    <div className="bg-[#0A1628] px-4 py-1 md:px-6 lg:px-8">
      <div className={`mx-auto flex max-w-7xl items-center justify-between ${both ? "flex-wrap md:flex-nowrap" : ""}`}>
        <div className="flex flex-1 items-center justify-center gap-0">
          <Link
            href="/"
            className={`inline-flex items-center rounded-t-lg px-4 py-1.5 text-sm font-medium transition ${
              !isTaxFlow
                ? "border-b-[3px] border-[#00FCB8] bg-white/10 text-white"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            Frontline Financial
          </Link>
          <Link
            href="/taxflow"
            className={`inline-flex items-center gap-1.5 rounded-t-lg px-4 py-1.5 text-sm font-medium transition ${
              isTaxFlow
                ? "border-b-[3px] border-[#00FCB8] bg-white/10 text-white"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            <svg className={`h-4 w-4 ${isTaxFlow ? "text-[#00FCB8]" : ""}`} fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 3L4 14h7l-2 7 9-11h-7l2-7z" />
            </svg>
            TaxFlowAI
          </Link>
        </div>
        {/* On /taxflow the phone lives in the TaxFlowAI nav, so none here. With both numbers,
            phones get their own row under the tabs. */}
        {phones.length > 0 && (
          <div
            className={`flex shrink-0 items-center gap-x-5 gap-y-1 ${
              both ? "w-full flex-wrap justify-center py-1 md:w-auto md:flex-nowrap md:py-0" : ""
            }`}
          >
            {phones.map((line) => (
              <a
                key={line.entity}
                href={line.link}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition hover:text-white/90"
              >
                <PhoneIcon />
                {both && <span className="font-normal text-white/65">{line.short}</span>}
                <span className="tabular-nums">{line.display}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
