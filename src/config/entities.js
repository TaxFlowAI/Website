/**
 * Entity-specific compliance configuration.
 * Single source of truth for Brokers vs Asset Solutions — never show the wrong entity's documents.
 * When creating a new page, add it to ROUTE_ENTITY_MAP.
 */

export const ENTITY = {
  BROKERS: "brokers",
  ASSET_SOLUTIONS: "asset_solutions",
  SHARED: "shared",
};

export const ENTITY_CONFIG = {
  [ENTITY.BROKERS]: {
    legalName: "Frontline Financial Pty Ltd",
    tradingAs: "Frontline Financial",
    creditRepNumber: "553835",
    entityCRN: "575968",
    licensee: "Australian Finance Group Ltd",
    aclNumber: "389087",
    contactName: "Hassan Arif",
    contactPhone: "0422 959 486",
    contactEmail: "hassan@frontline.financial",
    /* The business's name on the website, and the one inbox its website enquiries go to.
       Each business only gets its own enquiries (Hassan, 4 Dec 2026; see /terms). */
    brandName: "Frontline Financial Brokers",
    enquiryEmail: "operations@frontline.financial",
    /* The number shown wherever someone enquires about this business */
    enquiryPhone: { display: "+61 422 959 486", link: "tel:+61422959486" },
    address: "86b Orange Street, Greystanes, NSW, 2145",
    creditGuidePath: "/credit-guide",
    privacyConsentPath: "/privacy-consent",
    privacyPolicyPath: "/privacy-policy",
    calculatorDisclaimerPath: "/calculator-disclaimer-broking",
    creditGuidePDF: "/documents/credit-guide.pdf",
    privacyConsentPDF: "/documents/privacy-consent.pdf",
    services: ["Home loans", "Mortgage broking", "Refinancing"],
    complianceFooterText:
      "Frontline Financial Pty Ltd is an authorised credit representative (CRN: 575968) of Australian Credit Licence No. 389087, authorised to engage in credit activities.",
  },
  [ENTITY.ASSET_SOLUTIONS]: {
    legalName: "Martyn Financial Pty Ltd",
    tradingAs: "Frontline Financial: Asset Solutions",
    abn: "13 681 219 198",
    creditRepNumber: "563350",
    licensee: "Fintelligence Pty Ltd",
    licenseeABN: "80 625 017 174",
    aclNumber: "511803",
    contactName: "Sham",
    contactPhone: "0450 553 877",
    contactEmail: "sham@frontline.financial",
    brandName: "Frontline Financial: Asset Solutions",
    enquiryEmail: "hello@frontline.financial",
    /* Sham's number, on every Asset Solutions enquiry spot (Hassan, 4 Dec 2026) */
    enquiryPhone: { display: "0450 553 877", link: "tel:+61450553877" },
    address: "Level 49, 8 Parramatta Square, Parramatta NSW 2150",
    creditGuidePath: "/credit-guide-asset-solutions",
    privacyConsentPath: "/privacy-consent-asset-solutions",
    privacyPolicyPath: "/privacy-policy-asset-solutions",
    calculatorDisclaimerPath: "/calculator-disclaimer-asset-solutions",
    creditGuidePDF: "/documents/credit-guide-asset-solutions.pdf",
    privacyConsentPDF: "/documents/privacy-consent-asset-solutions.pdf",
    services: ["Car loans", "Personal loans", "Asset finance", "Equipment finance"],
    complianceFooterText:
      "Martyn Financial Pty Ltd t/a Frontline Financial: Asset Solutions is an authorised credit representative (CRN: 563350) of Australian Credit Licence No. 511803, authorised to engage in credit activities.",
    originationFee: "Up to $2,500 (incl. GST)",
  },
};

/* Shared pages show both numbers side by side, each labelled (Hassan, 4 Dec 2026). Home-loan
   pages show only the Brokers number and Asset Solutions pages only Sham's. `short` fits the
   top bar; `label` is for everywhere else. */
export const PHONE_LINES = [
  { entity: ENTITY.BROKERS, short: "Home loans", label: "Home loans", ...ENTITY_CONFIG[ENTITY.BROKERS].enquiryPhone },
  {
    entity: ENTITY.ASSET_SOLUTIONS,
    short: "Car & equipment",
    label: "Car, equipment & personal finance",
    ...ENTITY_CONFIG[ENTITY.ASSET_SOLUTIONS].enquiryPhone,
  },
];

export const ROUTE_ENTITY_MAP = {
  // ---- BROKERS pages ----
  "/brokers": ENTITY.BROKERS,
  "/self-employed-home-loans": ENTITY.BROKERS,
  "/apply/home-loan": ENTITY.BROKERS,
  "/does-getting-married-change-your-borrowing-power": ENTITY.BROKERS,
  "/credit-guide": ENTITY.BROKERS,
  "/privacy-consent": ENTITY.BROKERS,
  "/privacy-policy": ENTITY.BROKERS,
  "/calculator-disclaimer-broking": ENTITY.BROKERS,

  // ---- ASSET SOLUTIONS pages ----
  "/assetsolutions": ENTITY.ASSET_SOLUTIONS,
  "/asset-solutions": ENTITY.ASSET_SOLUTIONS,
  "/apply/car-loan": ENTITY.ASSET_SOLUTIONS,
  "/apply/equipment-finance": ENTITY.ASSET_SOLUTIONS,
  "/apply/personal-loan": ENTITY.ASSET_SOLUTIONS,
  "/apply/working-capital": ENTITY.ASSET_SOLUTIONS,
  "/credit-guide-asset-solutions": ENTITY.ASSET_SOLUTIONS,
  "/privacy-consent-asset-solutions": ENTITY.ASSET_SOLUTIONS,
  "/privacy-policy-asset-solutions": ENTITY.ASSET_SOLUTIONS,
  "/calculator-disclaimer-asset-solutions": ENTITY.ASSET_SOLUTIONS,
  "/car-loan": ENTITY.ASSET_SOLUTIONS,
  "/vehicle-finance": ENTITY.ASSET_SOLUTIONS,
  "/dean": ENTITY.ASSET_SOLUTIONS,
  "/eofy-2026": ENTITY.ASSET_SOLUTIONS,

  // ---- SHARED pages ----
  "/": ENTITY.SHARED,
  "/apply": ENTITY.SHARED,
  "/about": ENTITY.SHARED,
  "/contact": ENTITY.SHARED,
  "/contact/thank-you": ENTITY.SHARED,
  "/financial-calculators": ENTITY.SHARED,
  "/calculators": ENTITY.SHARED,
  "/taxflow": ENTITY.SHARED,
  "/calculator-disclaimer": ENTITY.SHARED,
  "/terms": ENTITY.SHARED,
  "/privacy": ENTITY.SHARED,
};

export function getEntityForRoute(pathname) {
  if (!pathname) return ENTITY.SHARED;
  const normalized = pathname.replace(/\/$/, "") || "/";
  if (ROUTE_ENTITY_MAP[normalized]) return ROUTE_ENTITY_MAP[normalized];
  for (const [route, entity] of Object.entries(ROUTE_ENTITY_MAP)) {
    if (route !== "/" && normalized.startsWith(route)) return entity;
  }
  return ENTITY.SHARED;
}

export function getEntityConfig(entity) {
  return (entity && ENTITY_CONFIG[entity]) || null;
}
