import type { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { SITE_URL } from "@/lib/site";

// Added 23 Dec 2026. Facts checked that day: India-Australia agreement signed 25 July 1991,
// in force 30 December 1991 (Australian Treaty Series 1991 No. 49); amending protocol signed
// 16 December 2011, in force 2 April 2013 (ATS 2013 No. 22); Australian income year 1 July to
// 30 June and 31 October self-lodger due date, next business day on a weekend (ato.gov.au).
// Australian tax advice stays with the client's registered tax agent.

const linkClass = "font-medium text-royal-violet underline underline-offset-2";
const th = "px-4 py-3 font-medium";
const tdHead = "px-4 py-3 align-top font-medium text-obsidian";
const td = "px-4 py-3 align-top text-slate";

const SITUATIONS = [
  { situation: "You moved to Australia on a skilled or student visa and left savings in India", indian: "Redesignate resident accounts as NRO, check residential status for the year you left, report NRO interest.", read: "/blog/nri-itr-filing", label: "NRI return filing guide" },
  { situation: "You rent out a flat in Chennai or elsewhere in Tamil Nadu", indian: "Indian return for rent, tenant TDS reconciled, and a July to June rent schedule for your tax agent.", read: "/blog/tds-on-rent", label: "TDS on rent" },
  { situation: "You are selling property or inherited land in India", indian: "Lower TDS certificate before the sale, capital gains computation, then repatriation forms.", read: "/nri-property-sale-tds-chennai", label: "NRI property sale" },
  { situation: "You want to move money from your NRO account to Australia", indian: "Bank paperwork under the RBI remittance route, with Forms 145 and 146 where they apply.", read: "/blog/repatriate-money-from-india-nro", label: "NRO repatriation guide" },
  { situation: "You are planning to move back to India", indian: "Residential status for the return year and the two years after it, before you move investments.", read: "/blog/rnor-status-returning-nri", label: "RNOR status" },
];

const CALENDAR = [
  { date: "1 July 2026", country: "Australia", item: "Australian income year 2026-27 begins" },
  { date: "2 November 2026", country: "Australia", item: "Self-lodged return for 2025-26 (31 October fell on a weekend). Tax agent clients can have later dates" },
  { date: "31 December 2026", country: "India", item: "Last date for a belated return for financial year 2025-26, filed under the 1961 Act" },
  { date: "31 March 2027", country: "India", item: "Indian tax year 2026-27 ends; last date to revise the return for financial year 2025-26" },
  { date: "30 June 2027", country: "Australia", item: "Australian income year 2026-27 ends" },
  { date: "31 July 2027", country: "India", item: "Return due for tax year 2026-27 for individuals without business income whose accounts are not audited" },
  { date: "1 November 2027", country: "Australia", item: "Self-lodged return for 2026-27 (31 October falls on a Sunday)" },
];

export const metadata: Metadata = {
  title: { absolute: "India Tax for NRIs in Australia: ITR, DTAA and FITO" },
  description:
    "Indian ITR for NRIs in Australia, India-Australia DTAA positions, property sale TDS and the July to June figures your tax agent needs for the foreign tax offset.",
  alternates: { canonical: "/nri-tax-services-australia" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    title: "NRI Tax Services for Australia Residents: India-Australia DTAA",
    description: "Indian return filing and documented evidence of Indian tax paid for NRIs living in Australia.",
    url: "/nri-tax-services-australia",
  },
};

export default function Page() {
  return (
    <ServicePageTemplate
      pageUrl={`${SITE_URL}/nri-tax-services-australia`}
      serviceType="NRI Tax Advisory"
      crumbLabel="NRI Tax Services Australia"
      crumbHref="/nri-tax-services-australia"
      parentCrumb={{ name: "NRI Tax Services", href: "/nri-tax-services" }}
      eyebrow="NRI Clients · Australia"
      h1="India Tax for NRIs in Australia: ITR, DTAA and Indian Income"
      subhead="Indian income tax returns, India-Australia DTAA positions and a July to June record of Indian income and tax for NRIs in Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra and elsewhere in Australia, handled online from Chennai."
      introHeading="Do NRIs in Australia pay tax in both countries on Indian income?"
      intro="Indian rent, NRO interest and capital gains are taxed in India first. An Australian tax resident generally reports the same income in Australia and claims a foreign income tax offset for Indian tax paid. We handle the Indian return and the evidence; your registered tax agent handles the Australian return. Work starts with a short call and a written scope."
      citation={{ label: "Australian Treaty Series 1991 No. 49: India-Australia agreement", href: "https://www.austlii.edu.au/au/other/dfat/treaties/1991/49.html" }}
      keyFacts={[
        { label: "Tax years", value: "India: 1 April to 31 March. Australia: 1 July to 30 June." },
        { label: "Indian return due (tax year 2026-27)", value: "31 July 2027 for individuals without business income and not subject to audit" },
        { label: "Australian self-lodger date (2026-27)", value: "1 November 2027; tax agent programmes can allow later dates" },
        { label: "Treaty", value: "Signed 25 July 1991, in force 30 December 1991, amended by a protocol in force 2 April 2013" },
      ]}
      subServicesHeading="Which Indian tax services do NRIs in Australia need?"
      subServices={[
        { name: "Indian ITR Filing", text: "Your Indian return for rent, NRO interest, dividends and capital gains, with TDS matched to Form 26AS and the Annual Information Statement." },
        { name: "July to June Schedules", text: "Indian income and tax re-cut by date to the Australian income year, which starts three months after the Indian one." },
        { name: "Tax Offset Evidence", text: "Form 16A certificates, the Form 26AS extract, the filed return and a summary of Indian tax by income type, arranged for your tax agent." },
        { name: "India-Australia DTAA Positions", text: "Identifying the treaty article for each Indian income stream and filing Form 41 with your Australian residency certificate where relief is claimed in India." },
        { name: "Property Sale in India", text: "Lower TDS certificate, capital gains computation and the Indian cost history your tax agent needs for the same sale." },
        { name: "Repatriation to Australia", text: "Forms 145 and 146 (earlier 15CA and 15CB) where they apply, and the paperwork your Indian bank asks for before sending NRO money abroad." },
      ]}
      howTo={{
        heading: "How does an engagement work from Australia?",
        steps: [
          { name: "Short call in your morning or our afternoon", text: "You describe the Indian income or transaction. We say which Indian filings apply and send a written scope and engagement letter." },
          { name: "Share documents online", text: "Send statements, deeds and certificates by email or WhatsApp. Originals stay with you unless a registration or bank step needs them." },
          { name: "Confirm residential status", text: "We count your days in India for the Indian year and the earlier years the law looks at, since this decides what India taxes." },
          { name: "File and reconcile", text: "We prepare the computation, file and e-verify the Indian return and match every TDS credit before filing." },
          { name: "Send the tax agent pack", text: "Your tax agent receives the filed return, certificates and the July to June schedule, and prepares the Australian return." },
        ],
      }}
      faqs={[
        { question: "Is my Australian salary taxable in India?", answer: "Not while you are a non-resident for Indian tax: salary for work done in Australia and received there is outside Indian tax. Check the day count in the year you leave India or return, because a long stay can change your status and bring more income into the Indian return." },
        { question: "Can I claim an Australian offset for tax deducted in India?", answer: "Generally yes, as a foreign income tax offset, subject to Australian limits and only for tax that was correctly payable in India. That is why filing the Indian return matters: it settles the final Indian tax, so your tax agent is not working from a TDS figure that may partly be refundable." },
        { question: "Is NRE interest taxable in Australia?", answer: "NRE interest is exempt from Indian tax while you qualify as a non-resident, but an Australian tax resident is generally taxed on worldwide income, so expect to report it in Australia with no Indian tax to offset. Your tax agent confirms this; we give a July to June interest summary." },
        { question: "I am on a temporary visa. Does that change my Indian filing?", answer: "Your Australian visa type can affect what Australia taxes, which is a question for your tax agent. It does not by itself decide your Indian status, which rests on days spent in India under Indian law." },
        { question: "Should I keep my resident savings account after moving?", answer: "No. Once you are a person resident outside India under FEMA, resident savings accounts have to be redesignated as NRO accounts. Ask your bank for the redesignation and keep the confirmation, as it is often requested at the time of repatriation." },
        { question: "Which time is convenient for a call?", answer: "Our office runs Monday to Saturday, 9:30 AM to 6:30 PM IST. India is 4.5 hours behind Sydney and Melbourne (5.5 hours during daylight saving) and 2.5 hours behind Perth, so your afternoon and early evening usually overlap with our working day." },
        { question: "Do you prepare Australian tax returns?", answer: "No. We are a chartered accountancy firm in India and advise on Indian tax. Your Australian return and Australian tax advice stay with you or your registered tax agent, and with your permission we coordinate with them directly." },
      ]}
      relatedQuestions={[
        { question: "What TDS applies when I sell my Indian property from abroad?", href: "/nri-property-sale-tds-chennai" },
        { question: "How is Indian tax handled for NRIs in Singapore?", href: "/nri-tax-services-singapore" },
        { question: "What does the full NRI tax service cover?", href: "/nri-tax-services" },
      ]}
      relatedSlugs={["nri-tax-services", "nri-property-sale-tds-chennai", "form-15ca-15cb-chennai", "nri-tax-services-singapore"]}
      relatedPosts={["repatriate-money-from-india-nro", "nri-itr-filing", "capital-gains-tax-property-sale"]}
    >
      <h2 className="mt-14 text-2xl text-obsidian">Which situation are you in?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        Most Australia-based clients fall into one of these. Each row says what happens on the Indian side and where to read more.
      </p>
      <div className="mt-6 overflow-x-auto rounded-cards border border-ash">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-carbon text-white">
            <tr>
              <th className={th}>Your situation</th>
              <th className={th}>Indian side</th>
              <th className={th}>Read</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ash bg-paper">
            {SITUATIONS.map((r) => (
              <tr key={r.situation}>
                <td className={tdHead}>{r.situation}</td>
                <td className={td}>{r.indian}</td>
                <td className={td}>
                  <Link href={r.read} className={linkClass}>
                    {r.label}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14 text-2xl text-obsidian">How does one Indian rent payment reach two tax returns?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        Take rent of ₹50,000 a month, ₹6,00,000 across April 2026 to March 2027. In India the whole year goes into one return
        for tax year 2026-27, after the deductions the law allows for house property. In Australia, April to June 2026
        (₹1,50,000) belongs to the 2025-26 income year and July 2026 to March 2027 (₹4,50,000) to 2026-27. The April to June
        2027 rent, which sits in the next Indian year, completes that Australian year. We prepare the dated schedule; your
        tax agent converts it to Australian dollars using the rates the ATO accepts.
      </p>

      <h2 className="mt-14 text-2xl text-obsidian">What are the India and Australia dates for 2026-27?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        From 1 April 2026 the Income-tax Act, 2025 applies in India; returns for income earned up to 31 March 2026 are still
        filed under the 1961 Act. Either government can change a date, so check before relying on one.
      </p>
      <div className="mt-6 overflow-x-auto rounded-cards border border-ash">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-carbon text-white">
            <tr>
              <th className={th}>Date</th>
              <th className={th}>Country</th>
              <th className={th}>What happens</th>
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
        <a href="https://www.austlii.edu.au/au/other/dfat/treaties/ATS/2013/22.html" target="_blank" rel="noopener noreferrer" className={linkClass}>
          2011 amending protocol (Australian Treaty Series)
        </a>{" "}
        and{" "}
        <a href="https://www.ato.gov.au/media-centre/the-final-countdown-ato-reminds-taxpayers-to-lodge-now" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Australian Taxation Office lodgment reminder
        </a>
        , checked 23 December 2026.
      </p>
    </ServicePageTemplate>
  );
}
