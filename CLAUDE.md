# Frontline Financial website

Next.js 16 (App Router), React 19, Tailwind v4, plain JavaScript. `npm run dev` serves on port 3002. Vercel deploys
from GitHub `TaxFlowAI/Website`; the live project is "frontlinefinancial" and holds the env vars. A push to `main` goes
live, so push only with the user's OK.

## Two businesses, one repo
- Frontline Financial (most routes): Brokers (home loans) and Asset Solutions (vehicle and equipment finance).
  They are separate businesses, and each gets only its own enquiries (Hassan, 4 Dec 2026): Brokers at
  operations@frontline.financial, Asset Solutions at hello@frontline.financial (`enquiryEmail` in `entities.js`, not env
  vars). `/terms` says so, and so does the line under every consent tick box (`enquiryNote` in `src/config/consent.js`).
  Never add copy that passes a lead to the other business: it's referred only if the person asks for that service.
  Phones (Hassan, 4 Dec 2026): every Asset Solutions enquiry spot shows Sham's number, 0450 553 877 (`enquiryPhone`
  in `entities.js`; `appPhone(app)` on the /apply forms). Home-loan pages show +61 422 959 486 only. Shared pages
  (home, contact, about, terms, calculators, footer, the top bar off home-loan and Asset Solutions routes) show both
  side by side, each labelled, from `PHONE_LINES`. +61 422 959 486 stays the Google Business Profile number, so the
  hidden schema keeps it (`OFFICE` in `location.js`). `/dean` keeps Dean's own number in its body.
- TaxFlowAI (`/taxflow`, `src/components/taxflow/`): the accounting practice, a separate business (TAX7 T04 is the
  registered tax agent). Its pages have strict wording rules, with `src/app/taxflow/security/page.js` as the source for
  security claims. Don't add new claims, and keep Frontline tracking and offers off `/taxflow`.
- Legal names, licence lines and addresses: `src/config/entities.js`. The office is Level 49, 8 Parramatta Square,
  Parramatta NSW 2150.

## Marketing and brand live in Dropbox
- Marketing root: `C:\Users\Hassa\Frontline Financial Dropbox\Hassan Arif\Frontline Financial\FFG Marketing`.
  Sessions here can open it (`.claude/settings.local.json`). Its `CLAUDE.md` has the brand rules, both licence lines,
  Meta IDs and campaign status. Read it before any marketing-facing change.
- Brand guide, official logos and DM Sans are in `FFG Marketing/_Brand/`. The guide wins over anything in this repo,
  including `MARKETING-APPROACH.md` and `WEBSITE-COMPILATION.md`.
- Campaign assets and ad copy are in `FFG Marketing/Campaigns/<yyyy-mm> <name>/`. Copy only web-sized exports into
  `public/`, never raw video.

## Brand in code
- Tokens are in `src/app/globals.css`: dark blue #1C5472, teal #39B2B2, aqua #00FCB8. The off-white here is #F5F5EF;
  the guide's is #F6F8F2.
- Components: `FrontlineLogoFull.js`, `FrontlineLogoMark.js` and `WaveDivider.js` in `src/components/`.
- Square theme (Hassan, 18 Nov 2026, matching the TaxFlowAI portal): every `rounded-*` class is 4px (set in
  `globals.css`), so corners are square without thinking about it. `rounded-full` is only for photos, dots and step
  numbers, never a padded label or button. Surfaces use the classes there: `sq-card` (white card), `sq-panel` (dark
  blue), `sq-panel-navy`, `sq-glass` (box on a coloured section), `sq-btn-aqua` and `sq-btn-blue` (gradient buttons),
  `sq-row` (white choice row on a dark panel) and `sq-edge` (the fading aqua line down the left of the panels people
  act in: the finance selector and form cards). They bring their own gradient, hairline border and shadow, so don't
  add `bg-white`, `shadow-*` or a plain `border` next to them. `/taxflow` keeps Tailwind's default radii.
- Licence wording is on the credit-guide and calculator-disclaimer pages. Quote it exactly as the marketing
  `CLAUDE.md` gives it.

## Campaign landing pages and tracking
- `/vehicle-finance` (`src/app/vehicle-finance/`, copy and questions in `src/data/vehicle-finance.js`) is the Meta campaign
  landing page. The form asks tap questions first and contact details last, posts to `/api/contact`, fires the Meta `Lead`
  event (plus GA4 `vf_form_submit` once GA4 is set up), and its thank-you screen shows the privacy consent link. `vf_step_<key>`
  events show where people drop out: send question keys to the pixel, never answers. The page opens on the hook of the ad that
  was tapped, read from `utm_content`, so ad names have to keep starting R1 to R5. `page.js` sets `data-vf-angle` before first
  paint, which keeps the page static with no headline swap. It has no site nav, on purpose.
- `/self-employed-home-loans` (server component, `src/app/self-employed-home-loans/page.js`) is the Brokers niche page
  (self-employed borrowers, from 26 Oct 2026). Its buttons go to `/self-employed-home-loans/assessment`, a six-question
  quiz (noindex) that fires the Meta `Lead` event. `/contact?service=self-employed` still preselects Hassan and
  "Self-Employed Home Loan". Lender policy stays general ("some lenders"), with no lender names.
- The home page hero's selector (`src/components/FinanceSelector.js`) leads to the application forms at
  `/apply/home-loan`, `/apply/car-loan`, `/apply/equipment-finance`, `/apply/personal-loan` and
  `/apply/working-capital` (`src/app/apply/[product]/`, noindex). The
  questions are in `src/data/finance-applications.js`, and `?start=<option id>` answers the first one, so ads can link
  straight past it. Home loans go to operations@ and Broker Engine. The Asset Solutions forms go to hello@ and Ambition
  Cloud, and the thank-you screen shows the privacy consent link that is also emailed to the client. Say "free
  assessment" for Asset Solutions, never "free": its Credit Guide & Quote can carry a fee. These
  answers travel by email, so don't add ID, licence or tax file numbers, date of birth or bank details.
- Never promise that Hassan or Sham personally calls or replies (Hassan, 1 Nov 2026: lead volume won't allow it). Copy
  says someone from our team calls within one business day. Hassan stays involved, and home loan clients talk with him
  through the process. The `/dean` page is first person by Dean and customer reviews stay verbatim.
- `src/components/CreditProposalShowcase.js` shows off the credit proposal on `/apply/home-loan`, `/brokers` and
  `/self-employed-home-loans`. Its document is a made-up sample. Real proposals hold client details, so never publish a
  screenshot of one. It leaves out interest rates (an advertised rate has to carry a comparison rate) and lender names.
- Articles: the home page lists every article, newest first, from `src/data/articles.js` (`LatestArticles.js`, using each
  article's 9:16 video poster). When an article goes live, add its line there as well as in `sitemap.js`.
- `src/components/SettledDeals.js` shows the approved "Just settled" posts as proof (`src/data/settled-deals.js`). They
  hold no client names or amounts, and their disclaimer has to stay under them. The free Equifax report
  (`FreeCreditReportOffer.js`) covers every kind of finance since 15 Nov 2026 (Hassan): it shows on
  `/vehicle-finance`, every `/apply` form, the home page claim form (`FreeCreditReportClaim.js`) and the
  site-wide pop-up (`CreditReportPopup.js`, delayed, once per 30 days, off TaxFlowAI, forms and legal pages).
  Never give it a dollar value: the same report is free from Equifax, and the terms say so.
- The home loan form's fact find step is the Broker Engine "000. Web lead" workflow. Hassan let the Zapier plan lapse on
  13 Nov 2026, so it's sent by hand until he re-subscribes. The copy says "We email you a secure link" with no timing,
  so it stays true either way.
- Don't run `npm run build` while the dev server is running: it breaks the dev server's chunks and forms stop loading.
  Stop it first, or restart it afterwards.
- Pages about Hassan link to `/contact?team=hassan` (`team=sham` also works), which preselects him, so the enquiry
  reaches Broker Engine. Phone links and the credit guide's email address can't go through the form.
- `/car-loan` (`src/app/car-loan/`, noindex) is a one-page car loan enquiry.
- `/api/contact` emails the business's own inbox through Resend (Brokers operations@, Asset Solutions hello@, from
  `entities.js`; the old `CONTACT_EMAIL_BROKERS` and `CONTACT_EMAIL_ASSET_SOLUTIONS` env vars are no longer read). The
  Asset Solutions privacy consent email to the client comes from hello@. Asset Solutions leads go straight to Ambition Cloud
  (`src/app/api/contact/ambition-cloud.js`, needs `AMBITION_CLOUD_API_KEY`). That returns a link to its Privacy Consent form,
  which the route emails to the client. This creates real leads, so don't test it with real keys without the user's OK.
  Brokers leads (`consultationService: "brokers"` or `teamMember: "hassan"`) go to the Zapier webhook in
  `ZAPIER_BROKERS_WEBHOOK_URL`, and the Zap creates the Broker Engine card. Quiz answers travel as `answers`
  ({label: value}) plus a `summary` block for the card notes.
- Consent (from 15 Nov 2026): every Frontline form shows `FormConsent`, whose wording comes from `src/config/consent.js`.
  The form sends `consent: consentPayload(entity)` with the enquiry. `/api/contact` (`consent-record.js`) refuses a tick
  that is missing `agreed` or names the other business. It writes a consent record into the staff email, the Ambition
  notes and the Broker Engine summary: the wording, the document versions, the page, the time, the IP address, the
  device and the site build. A lead with no record at all (a page opened before the change) still goes through, with a red
  warning. If the Vercel env var `CONTACT_EMAIL_RECORDS` is set, every Frontline lead is also BCC'd there as an archive.
  When a Credit Guide or Privacy Consent page changes, bump its date in `CONSENT_DOCS` and reprint the PDFs
  (`public/documents/README.md`). Each business has its own Privacy Policy: `/privacy-policy` (home loans, AFG) and `/privacy-policy-asset-solutions` (Fintelligence format, deliberately silent on overseas disclosure for now). Keep their service lists true.
- The Meta pixel (`src/components/MetaPixel.js`, loaded in `src/app/layout.js`) runs site-wide except `/taxflow`, switched
  on by the Vercel env var `NEXT_PUBLIC_META_PIXEL_ID`. Lead fires on the home consultation, `/contact`, `/dean`,
  `/vehicle-finance` and `/apply` forms. Test custom events on the live site: Meta drops some of them from localhost.
- GA4 (`NEXT_PUBLIC_GA4_ID`) is not set yet.
- `/vehicle-finance`, `/car-loan` and the `/apply` forms send the landing URL's UTM tags and `fbclid` as `attribution`
  (`src/components/useAdAttribution.js`, kept in sessionStorage for the visit, first touch wins). `/api/contact` shows
  them as a Source block in the staff email only: they don't reach Ambition Cloud or Broker Engine and don't affect routing.
- Never submit test leads to the live site without the user's OK. They reach the CRM and the ops inbox. `.env.local`
  holds live Resend and Ambition Cloud keys, so a submit from localhost sends for real too: stub `window.fetch` in the
  browser when testing a form.
