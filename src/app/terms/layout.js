export const metadata = {
  title: "Website Terms | Frontline Financial",
  description:
    "Frontline Financial Brokers (home loans) and Frontline Financial: Asset Solutions (vehicle, equipment and personal finance) are separate businesses. Your enquiry goes only to the one you contact.",
  alternates: { canonical: "/terms" },
  /* Legal page: linked from the footer and every form, but out of Google like the other legal pages */
  robots: { index: false, follow: true },
};

export default function TermsLayout({ children }) {
  return children;
}
