import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { SITE_URL } from "@/lib/site";

// Added 9 Dec 2026 (owner confirmed the firm serves Canada-based NRIs). Facts checked
// that day: India-Canada DTAA signed 11 Jan 1996, in force 6 May 1997, notified by
// SO 28(E) of 15 Jan 1998, modified by the MLI (incometaxindia.gov.in Canada page);
// treaty relief claimed in India on Form 41 (Form 10F for years under the 1961 Act);
// CRA: Form T1135 when specified foreign property costs more than CAD 100,000 at any
// time in the year, due with the return (canada.ca). Canadian tax advice stays with
// the client's Canadian accountant.

const linkClass = "font-medium text-royal-violet underline underline-offset-2";
const th = "px-4 py-3 font-medium";
const tdHead = "px-4 py-3 align-top font-medium text-obsidian";
const td = "px-4 py-3 align-top text-slate";

const DOCUMENTS = [
  { doc: "PAN, and Aadhaar if you hold one", why: "Login to the Indian e-filing portal and e-verification of the return.", source: "Your own records" },
  { doc: "Passport pages or travel record for the Indian tax year", why: "Counting days in India for the residential status tests, which run on the Indian year (1 April to 31 March).", source: "Passport stamps or airline records" },
  { doc: "Certificate of residency from the Canada Revenue Agency", why: "Needed only if relief under the India-Canada DTAA is claimed in India, together with Form 41 (Form 10F for years under the 1961 Act).", source: "The CRA" },
  { doc: "NRO, NRE and FCNR statements and interest certificates", why: "Reporting taxable NRO interest and claiming TDS credit in India; a calendar-year interest summary for your Canadian accountant.", source: "Your Indian banks" },
  { doc: "Rent agreement, rent received and tenant TDS certificates", why: "Computing Indian rental income and claiming credit for tax the tenant deducted.", source: "Your tenant or the family member who collects rent" },
  { doc: "Capital gains statements", why: "Gains on Indian shares and mutual funds, with dates, so they can be placed in the right Indian and Canadian year.", source: "Your broker, and the CAMS or KFintech consolidated statement" },
  { doc: "Property sale and purchase deeds, and any lower-deduction certificate", why: "Capital gains on Indian property and matching the buyer's TDS.", source: "Your property papers and the buyer" },
  { doc: "Form 26AS and Annual Information Statement", why: "Cross-checking TDS before filing, and part of the evidence of Indian tax paid for your Canadian return.", source: "Downloaded from the e-filing portal" },
  { doc: "Cost of each Indian asset", why: "Your Canadian accountant uses it to decide whether Form T1135 applies; we give the Indian cost figures.", source: "Purchase deeds, broker and bank records" },
  { doc: "Indian bank account for refunds", why: "Refunds are paid only to a bank account pre-validated on the portal.", source: "Your NRO account details" },
];

const CALENDAR = [
  { date: "1 January 2026", country: "Canada", item: "Canadian tax year 2026 begins (it follows the calendar year)" },
  { date: "1 April 2026", country: "India", item: "Indian tax year 2026-27 begins, under the Income-tax Act, 2025" },
  { date: "30 April 2026", country: "Canada", item: "2025 income tax return and balance owing; Form T1135 for 2025 where it applies (15 June 2026 for the return if you or your spouse carried on a business, with the balance still due 30 April)" },
  { date: "15 June 2026", country: "India", item: "First advance tax instalment (15%) for tax year 2026-27, if tax after TDS is ₹10,000 or more" },
  { date: "15 September 2026", country: "India", item: "Second advance tax instalment (45% cumulative)" },
  { date: "15 December 2026", country: "India", item: "Third advance tax instalment (75% cumulative)" },
  { date: "31 December 2026", country: "India and Canada", item: "India: last date for a belated return for financial year 2025-26 (filed under the 1961 Act). Canada: tax year 2026 ends" },
  { date: "15 March 2027", country: "India", item: "Final advance tax instalment (100%)" },
  { date: "31 March 2027", country: "India", item: "Indian tax year 2026-27 ends; last date to revise the return for financial year 2025-26" },
  { date: "30 April 2027", country: "Canada", item: "2026 income tax return and balance owing, and Form T1135 where it applies (check canada.ca for the confirmed dates)" },
  { date: "31 July 2027", country: "India", item: "Return due for tax year 2026-27 for individuals without business income whose accounts are not audited" },
];

export const metadata: Metadata = {
  title: { absolute: "India Tax for NRIs in Canada: ITR, DTAA and CRA Credit" },
  description:
    "Indian ITR filing for NRIs in Canada, India-Canada DTAA claims, and the Indian tax figures your Canadian accountant needs for the CRA foreign tax credit.",
  alternates: { canonical: "/nri-tax-services-canada" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    title: "NRI Tax Services for Canada Residents: India-Canada DTAA",
    description: "Indian return filing and CRA-ready evidence of Indian tax paid for NRIs living in Canada.",
    url: "/nri-tax-services-canada",
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      pageUrl={`${SITE_URL}/nri-tax-services-canada`}
      serviceType="NRI Tax Advisory"
      crumbLabel="NRI Tax Services Canada"
      crumbHref="/nri-tax-services-canada"
      parentCrumb={{ name: "NRI Tax Services", href: "/nri-tax-services" }}
      eyebrow="NRI Clients · Canada"
      h1="India Tax for NRIs in Canada: DTAA, CRA Credit and Indian Income"
      subhead="Indian income tax returns, India-Canada DTAA positions and a clear record of Indian tax paid for NRIs living in Toronto, Brampton, Mississauga, Vancouver, Surrey, Calgary, Edmonton, Montreal and across Canada, prepared so your Canadian accountant can claim the foreign tax credit."
      introHeading="How do NRIs in Canada avoid paying tax twice on Indian income?"
      intro="Indian rent, NRO interest and capital gains are taxed in India first. As a Canadian resident you generally report the same income on your Canadian return and claim a foreign tax credit for the Indian tax, which your Canadian accountant handles. The India-Canada DTAA, in force since 6 May 1997, decides which country taxes each type of income first. Our role is the Indian side: the Indian return, any treaty claim in India, and evidence of Indian tax paid for your Canadian accountant."
      citation={{ label: "Income Tax Department: India-Canada comprehensive agreement", href: "https://www.incometaxindia.gov.in/w/canada-comprehensive-agreements-1" }}
      keyFacts={[
        { label: "Tax years", value: "India: 1 April to 31 March. Canada: the calendar year, 1 January to 31 December." },
        { label: "Indian return due (tax year 2026-27)", value: "31 July 2027 for individuals without business income and not subject to audit" },
        { label: "Canadian return (2026)", value: "Generally 30 April 2027; Form T1135 is due with it where it applies" },
        { label: "Double tax relief", value: "Claimed on the Canadian return as a foreign tax credit, supported by Indian tax evidence" },
      ]}
      subServicesHeading="Which Indian tax services do NRIs in Canada need?"
      subServices={[
        { name: "Indian ITR Filing", text: "Filing your Indian return for rent, NRO interest, dividends and capital gains, with TDS reconciled against Form 26AS and the Annual Information Statement." },
        { name: "Foreign Tax Credit Evidence Pack", text: "A summary of Indian tax paid per income type, with Form 16A certificates, the Form 26AS extract and the filed return, arranged for your Canadian accountant." },
        { name: "Calendar-Year Schedules", text: "Indian income split month by month, because the Indian year ends on 31 March while the Canadian year ends on 31 December, so each amount lands in the right Canadian year." },
        { name: "India-Canada DTAA Positions", text: "Identifying the treaty article for each Indian income stream and, where relief is claimed in India, filing Form 41 with your CRA certificate of residency." },
        { name: "Indian Asset Cost Figures", text: "The original cost of Indian property, deposits, shares and funds, which your Canadian accountant needs to decide whether Form T1135 applies." },
        { name: "Property Sales and Repatriation", text: "Capital gains computation, a lower TDS certificate and Forms 145 and 146 (earlier 15CA and 15CB) when you sell Indian property and move the money to Canada." },
      ]}
      howTo={{
        heading: "How do the Indian and Canadian filing cycles fit together?",
        steps: [
          { name: "Close the Indian year on 31 March", text: "After the Indian financial year ends, collect rent records, NRO interest certificates, the broker's capital gains report and any property sale documents for 1 April to 31 March." },
          { name: "File the Indian return", text: "We prepare the computation, confirm your non-resident status from your travel dates, and file and e-verify your Indian return well ahead of the Indian due date." },
          { name: "Prepare the calendar-year schedule", text: "Because the Canadian year runs January to December, we split each Indian income item by date so your Canadian accountant reports the right amount in the right year." },
          { name: "Hand over the evidence pack", text: "Your Canadian accountant receives the filed return, Form 26AS, Form 16A certificates, a summary of Indian tax paid per income type and the cost figures for any T1135 review." },
          { name: "Canadian accountant files with the CRA", text: "Your Canadian accountant reports the Indian income, applies the treaty, claims the foreign tax credit and files Form T1135 where it applies, by the Canadian due date." },
        ],
      }}
      faqs={[
        { question: "Do I need to report Indian income to the CRA if tax was already paid in India?", answer: "Generally yes, if you are resident in Canada for tax purposes: Canadian residents are taxed on worldwide income, so Indian rent, interest and gains usually go on your Canadian return, and the Indian tax is claimed as a foreign tax credit. Your Canadian accountant confirms the Canadian reporting; we provide the Indian figures and the evidence that supports the credit." },
        { question: "What is Form T1135, and does my Indian property count?", answer: "Form T1135 is the Canada Revenue Agency's foreign income verification statement. It is required when the total cost of specified foreign property is more than CAD 100,000 at any time in the year, and it is due with your return. Indian deposits, shares and funds, and a flat held for rent, generally count; property used personally generally does not. Your Canadian accountant decides; we give the Indian cost figures." },
        { question: "How does the Canadian calendar year fit with the Indian financial year?", answer: "The Indian year runs from 1 April to 31 March and the Canadian year from 1 January to 31 December, so January to March income belongs to one Indian year but the next Canadian year. We prepare a dated schedule of each Indian income item so your Canadian accountant can place it correctly." },
        { question: "Is NRE interest taxable in Canada even though it is tax-free in India?", answer: "It usually has to be reported: NRE interest is exempt in India for non-residents, but Canadian residents are generally taxed on worldwide income, and there is no Indian tax to credit against it. We give you a calendar-year NRE and FCNR interest summary alongside the taxable NRO income, so your Canadian accountant has every figure." },
        { question: "Do I need to file an Indian return if TDS has already been deducted?", answer: "Often yes, and it is usually in your interest. Banks deduct TDS on NRO interest at the non-resident rate and a buyer deducts TDS on a property sale, which can exceed the tax actually due, so filing the Indian return is how the excess is refunded. It also gives your Canadian accountant a final Indian tax figure rather than a provisional TDS amount." },
        { question: "How do I claim the India-Canada DTAA in India?", answer: "Where a treaty rate is lower than the Indian rate on income such as interest, you can claim it in India with a certificate of residency from the Canada Revenue Agency and Form 41, which replaced Form 10F from tax year 2026-27 (Form 10F still applies to years under the 1961 Act). We check whether a treaty claim actually helps before filing it." },
        { question: "I am selling my flat in Chennai from Canada. What should I plan?", answer: "Apply for a lower TDS certificate before the sale, so the buyer deducts tax on your actual capital gain rather than at the full rate. After the sale we compute the gain, file the Indian return, and prepare Forms 145 and 146 (earlier 15CA and 15CB) so your bank can send the money to Canada. Your Canadian accountant handles the Canadian reporting of the same sale." },
        { question: "Can we speak during Canadian hours?", answer: "Yes, by appointment. Our office runs Monday to Saturday, 9:30 AM to 6:30 PM IST. India is 10.5 hours ahead of Toronto and Ottawa (9.5 hours in Canadian summer) and 13.5 hours ahead of Vancouver (12.5 in summer), so early mornings in Eastern Canada and evenings in Western Canada usually work. Documents can be shared on WhatsApp or email." },
        { question: "Can you advise on my Canadian tax position?", answer: "No. We are a chartered accountancy firm in India and advise on Indian tax. Canadian tax advice, including residence, the foreign tax credit, Form T1135 and your Canadian return, stays with your Canadian accountant. With your permission we coordinate with them directly, so both returns describe the same income the same way." },
      ]}
      relatedQuestions={[
        { question: "What TDS applies when I sell my Chennai property from abroad?", href: "/nri-property-sale-tds-chennai" },
        { question: "How is Indian tax handled for NRIs in the USA?", href: "/nri-tax-services-usa" },
        { question: "What does the full NRI tax service cover?", href: "/nri-tax-services" },
      ]}
      relatedSlugs={["nri-tax-services", "nri-property-sale-tds-chennai", "form-15ca-15cb-chennai", "nri-tax-services-usa"]}
      relatedPosts={["nri-itr-filing", "capital-gains-tax-property-sale", "advance-tax-deadlines"]}
    >
      <h2 className="mt-14 text-2xl text-obsidian">What documents does a Canada-based NRI need for an Indian tax return?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        The list covers the usual cases; someone with only NRO interest needs far less than someone selling property.
        Canadian documents such as your T4 slips are for your Canadian accountant, not for the Indian return.
      </p>
      <div className="mt-6 overflow-x-auto rounded-cards border border-ash">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-carbon text-white">
            <tr>
              <th className={th}>Document</th>
              <th className={th}>Why it is needed</th>
              <th className={th}>Where it comes from</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ash bg-paper">
            {DOCUMENTS.map((r) => (
              <tr key={r.doc}>
                <td className={tdHead}>{r.doc}</td>
                <td className={td}>{r.why}</td>
                <td className={td}>{r.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14 text-2xl text-obsidian">What are the India and Canada tax dates for 2026-27?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        From 1 April 2026 the Income-tax Act, 2025 applies in India; returns for income earned up to 31 March 2026 are still
        filed under the 1961 Act. The CBDT and the CRA can change or extend dates, so check before relying on one.
      </p>
      <div className="mt-6 overflow-x-auto rounded-cards border border-ash">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-carbon text-white">
            <tr>
              <th className={th}>Date</th>
              <th className={th}>Country</th>
              <th className={th}>What is due</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ash bg-paper">
            {CALENDAR.map((r) => (
              <tr key={r.date + r.country}>
                <td className={tdHead}>{r.date}</td>
                <td className={td}>{r.country}</td>
                <td className={td}>{r.item}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-2xl text-sm text-slate">
        Sources:{" "}
        <a href="https://www.incometaxindia.gov.in/w/canada-comprehensive-agreements-1" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Income Tax Department: India-Canada agreement
        </a>
        ,{" "}
        <a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/%20income%20tax%20returns-faq" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Income Tax Department return FAQs
        </a>{" "}
        and{" "}
        <a href="https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/questions-answers-about-form-t1135.html" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Canada Revenue Agency: Form T1135 questions and answers
        </a>
        , checked 9 December 2026.
      </p>
    </ServicePageTemplate>
  );
}
