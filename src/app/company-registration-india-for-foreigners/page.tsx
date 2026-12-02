import CrossBorderSteps from "@/components/CrossBorderSteps";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { SITE_URL } from "@/lib/site";

const slug = "/company-registration-india-for-foreigners";
const title = "Foreign Company Registration in India: Guide for Foreigners";
const description =
  "Company registration in India for foreigners: subsidiary, LLP or branch, FDI route, FC-GPR in 30 days and year-one filings, online from Anna Nagar, Chennai.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    title,
    description,
    url: slug,
  },
};

const linkClass = "font-medium text-royal-violet underline underline-offset-2";

const RBI_FI_MD = "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11200";
const RBI_REPORTING_REGS = "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11723&Mode=0";
const RBI_SMF_MANUAL = "https://rbi.org.in/Scripts/femaview.aspx?femaid=65";
const RBI_FLA_FAQ = "https://www.rbi.org.in/Scripts/FAQView.aspx?Id=95";
const RBI_BO_LO_PO_MD = "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10404";
const COMPANIES_ACT = "https://www.indiacode.nic.in/bitstream/123456789/2114/5/A2013-18.pdf";

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-6 max-w-4xl overflow-x-auto rounded-cards border border-ash">
      <table className="w-full text-left text-sm">
        <thead className="bg-carbon text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ash bg-paper">
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i} className={`px-4 py-3 align-top ${i === 0 ? "font-medium text-obsidian" : "text-slate"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ENTITY_CHOICE = [
  ["Wholly owned subsidiary (private limited company)", "A separate Indian company under the Companies Act, 2013. The foreign parent holds the shares, usually with a nominee as the second shareholder, and there are at least two directors, one meeting the 182-day stay rule.", "Incorporated by the Registrar of Companies (MCA) through SPICe+. No prior approval in automatic-route sectors; government-route sectors need prior Government approval first.", "Hiring staff, signing contracts and invoicing in India, with liability ring-fenced in the Indian company."],
  ["LLP with foreign contribution", "A limited liability partnership under the LLP Act, 2008, with at least one designated partner resident in India.", "Registered by the Registrar (MCA). Foreign contribution is allowed only where the sector is open to 100% foreign investment under the automatic route with no FDI-linked performance conditions; Form LLP (I) goes to the RBI within 30 days of receiving the money.", "Service businesses in fully open sectors that prefer partnership-style governance."],
  ["Branch office", "An extension of the foreign company, not a separate Indian entity, limited to the activities permitted to branches.", "Approved under FEMA by an AD Category-I bank as per RBI guidelines, with prior RBI approval in specified cases. The applicant needs a profit-making record in the five preceding financial years and net worth of at least USD 100,000.", "A foreign company that wants to operate in India in its own name within the permitted activities."],
  ["Liaison office", "A representative office of the foreign company, limited to the liaison activities permitted under FEMA.", "Approved under FEMA by an AD Category-I bank, with prior RBI approval in specified cases. The applicant needs a profit-making record in the three preceding financial years and net worth of at least USD 50,000; approval is generally valid for three years.", "Representing the parent in India before it commits to an Indian entity."],
  ["Project office", "An office set up to execute a specific project in India; it is valid for the tenure of the project.", "General permission under FEMA where the foreign company has secured a contract from an Indian company and the project meets the conditions on regulatory clearances and funding.", "A foreign contractor executing a defined project for an Indian client."],
];

const FDI_ROUTE = [
  ["Automatic route", "Investment by a person resident outside India needs no prior approval from the Central Government.", "RBI Master Direction, para 5.1.1"],
  ["Government route", "Prior Government approval is needed; applications are made on the Foreign Investment Facilitation Portal (FIFP) of DPIIT.", "RBI Master Direction, paras 5.1.2 and 5.1.3"],
  ["Land border countries", "An entity or citizen of a country sharing a land border with India, or an investment whose beneficial owner is a citizen of such a country, may invest only under the government route.", "RBI Master Direction, para 3.2"],
  ["Prohibited sectors", "Foreign investment is prohibited in sectors including lottery, gambling and betting, chit funds, Nidhi companies, trading in transferable development rights and real estate business.", "RBI Master Direction, para 3.1"],
  ["Price of the shares", "For an unlisted company, not less than the fair value worked out under an internationally accepted pricing method on an arm's length basis, certified by a chartered accountant, a SEBI-registered merchant banker or a practising cost accountant.", "RBI Master Direction, para 8.1.1"],
  ["Issue of shares", "Shares must be issued within 60 days of receiving the money; otherwise the money is refunded within 15 days after those 60 days.", "RBI Master Direction, para 2.3"],
  ["FIRC and KYC", "Money received from abroad through banking channels is evidenced by the FIRC, and the KYC of the foreign investor is attached to the form, both obtained through the bank that received the remittance.", "RBI user manual for the SMF-FIRMS application"],
  ["FIRMS registration", "The company registers in the Entity Master on the RBI's FIRMS portal, and the person filing registers as a business user whose eKYC is verified by the authorised dealer bank.", "RBI user manual for the SMF-FIRMS application"],
  ["Form FC-GPR", "Filed not later than 30 days from the date of issue of the shares, in the Single Master Form on FIRMS, through the authorised dealer bank.", "FEMA reporting regulations, 2019, regulation 4(1)"],
  ["Form LLP (I)", "An LLP files it within 30 days of receiving the capital contribution from a person resident outside India.", "FEMA reporting regulations, 2019, regulation 4(6)"],
  ["FLA return", "A company or LLP that received foreign investment in the previous year, including the current year, files it with the RBI on or before 15 July each year.", "FEMA reporting regulations, 2019, regulation 4(2); RBI FAQs on the FLA return"],
  ["Late reporting", "A late submission fee, as decided by the RBI, applies to delayed reports.", "FEMA reporting regulations, 2019, regulation 5"],
];

const FIRST_YEAR = [
  ["Within 30 days of incorporation", "First meeting of the board of directors.", "Companies Act, 2013, section 173(1)"],
  ["Within 30 days of registration", "The board appoints the first auditor; if it does not, the members appoint one at an extraordinary general meeting within 90 days.", "Companies Act, 2013, section 139(6)"],
  ["Within 60 days of receiving share money", "Allot shares to the foreign shareholder, or refund the money within the next 15 days.", "RBI Master Direction, para 2.3"],
  ["Within 30 days of each allotment", "Form FC-GPR in the Single Master Form on FIRMS, with the FIRC, KYC and valuation certificate.", "FEMA reporting regulations, 2019, regulation 4(1)"],
  ["Within 180 days of incorporation", "INC-20A declaration that every subscriber has paid for their shares; until it is filed, the company cannot commence business or borrow.", "Companies Act, 2013, section 10A(1)"],
  ["Through the first financial year", "At least one director who stays in India for 182 days or more; for a newly incorporated company the requirement applies proportionately at the end of its first financial year.", "Companies Act, 2013, section 149(3)"],
  ["Every year after the first meeting", "At least four board meetings, with not more than 120 days between two consecutive meetings.", "Companies Act, 2013, section 173(1)"],
  ["By 15 July after the financial year", "Annual return on Foreign Liabilities and Assets (FLA) to the RBI, on provisional figures if the audit is not finished, revised once the accounts are audited.", "FEMA reporting regulations, 2019, regulation 4(2); RBI FAQs on the FLA return"],
  ["With the income tax return", "Where the company has international transactions with the foreign parent or other associated enterprises: arm's length pricing, transfer pricing documentation and the accountant's report in Form 48, which replaced Form 3CEB.", "Income-tax Act, 2025"],
];

const TIMELINE = [
  ["Document legalisation abroad", "1 to 4 weeks", "Notarisation and apostille, or consularisation in non-Convention countries; often the longest step and done in parallel with the next one."],
  ["DSC and DIN", "Under 1 week", "Digital signature certificates for directors once identity documents are ready; DINs are allotted through SPICe+."],
  ["Name approval (SPICe+ Part A)", "About 1 week", "Longer if the Registrar asks for a different name and the application is resubmitted."],
  ["Incorporation (SPICe+ Part B)", "1 to 3 weeks", "Filed with MOA and AOA; the certificate of incorporation, PAN and TAN are issued on approval."],
  ["Bank account opening", "1 to 4 weeks", "Bank KYC for the company and its foreign shareholders; some banks need originals or video verification."],
  ["Capital remittance and share allotment", "1 to 2 weeks", "Shares must be issued within 60 days of receiving the money from the foreign shareholder."],
  ["FC-GPR filing", "Within 30 days of allotment", "Filed on the RBI FIRMS portal through the authorised dealer bank, with the valuation certificate and remittance details."],
];

const LEGALISATION = [
  ["United States", "Party", "Apostille from the Secretary of State of the issuing or notarising state, or the US Department of State for federal documents."],
  ["United Kingdom", "Party", "Apostille from the FCDO Legalisation Office; private documents are first certified by a notary or solicitor."],
  ["Canada", "Party (from January 2024)", "Apostille from the competent Canadian authority."],
  ["Germany, Netherlands", "Party", "Apostille from the competent authority in the issuing country."],
  ["Australia", "Party", "Apostille from the Department of Foreign Affairs and Trade."],
  ["Singapore", "Party (from September 2021)", "Apostille from the Singapore Academy of Law."],
  ["Japan", "Party", "Apostille from the Ministry of Foreign Affairs."],
  ["Saudi Arabia", "Party (from December 2022)", "Apostille from the competent Saudi authority."],
  ["United Arab Emirates", "Not listed", "Notarisation, attestation by the UAE Ministry of Foreign Affairs, then attestation by the Embassy of India in Abu Dhabi or Consulate General in Dubai."],
  ["Qatar, Kuwait", "Not listed", "Consularisation: attestation by the country's foreign ministry, then by the Indian embassy there."],
];

export default function Page() {
  return (
    <ServicePageTemplate
      relatedPosts={["foreign-national-director-indian-company", "form-3ceb-due-date-applicability", "first-auditor-appointment-adt-1"]}
      pageUrl={`${SITE_URL}${slug}`}
      serviceType="Foreign Company Incorporation in India"
      crumbLabel="Company Registration for Foreigners"
      crumbHref={slug}
      eyebrow="India Entry · Foreign Companies & Founders"
      h1="Company Registration in India for Foreigners and Foreign Companies"
      subhead="Foreign company registration in India usually means incorporating a private limited company owned by the foreign parent or founder, under the automatic route where the sector allows, and then reporting the share allotment to the RBI. We handle the Indian side online from our only office in Anna Nagar, Chennai."
      introHeading="How does company registration in India for foreigners work?"
      intro="A foreigner or foreign company registers in India by incorporating a private limited company with the Registrar of Companies through SPICe+ on the MCA portal, usually as a wholly owned subsidiary under the automatic route. The share money comes in through an authorised dealer bank, and the allotment is reported to the RBI in Form FC-GPR within 30 days."
      citation={{ label: "RBI Master Direction on Foreign Investment in India (rbi.org.in)", href: RBI_FI_MD }}
      keyFacts={[
        { label: "Served from", value: "Online from our only office, in Anna Nagar, Chennai; foreign founders send documents by courier or sign digitally." },
        { label: "Foreign ownership", value: "Up to 100% under the automatic route where the sector allows; government-route sectors need prior approval, and investors from countries sharing a land border with India use the government route." },
        { label: "Who approves", value: "The Registrar of Companies (MCA) registers companies and LLPs; branch, liaison and project offices come under FEMA, through an AD bank and, in specified cases, the RBI." },
        { label: "Minimum people", value: "Two directors and two shareholders for a private limited company; one director must stay in India for at least 182 days in the financial year." },
        { label: "FEMA reporting", value: "Shares issued within 60 days of receiving the money; FC-GPR within 30 days of allotment in the Single Master Form on FIRMS; FLA return every year by 15 July." },
        { label: "First-year filings", value: "First board meeting and first auditor within 30 days of incorporation, and INC-20A within 180 days." },
        { label: "Usual timeline", value: "About 4 to 10 weeks from document legalisation to bank account and first capital, depending mostly on the apostille or attestation step." },
      ]}
      subServicesHeading="What do our company formation services in India cover for a foreign business?"
      subServices={[
        { name: "Entity Choice: Subsidiary, LLP or Office", text: "We compare a wholly owned subsidiary, an LLP, and a branch, liaison or project office against what you plan to do in India, covering tax, liability, permitted activities and ongoing compliance." },
        { name: "FDI Route and Sector Check", text: "We check your activity against the FDI Policy and the FEMA (Non-debt Instruments) Rules to confirm whether it falls under the automatic route or needs government approval, and whether any cap applies." },
        { name: "Document Legalisation", text: "Passports, address proofs and the parent's board resolution and incorporation certificate are notarised and apostilled in Hague Convention countries, or consularised at the Indian mission elsewhere. We give you the exact list." },
        { name: "DSC, DIN and SPICe+ Incorporation", text: "We obtain digital signature certificates for directors, file the SPICe+ incorporation forms with name reservation, MOA and AOA on the MCA portal, and secure PAN, TAN and the certificate of incorporation." },
        { name: "Bank Account and Capital Inflow", text: "We help open the company's current account with an authorised dealer bank and ensure share capital is received through banking channels with the KYC and FIRC documents needed for FEMA reporting." },
        { name: "FC-GPR, INC-20A and First-Year Set-Up", text: "We register the company on FIRMS, file FC-GPR within 30 days of share allotment and the INC-20A declaration within 180 days of incorporation, and register for GST and payroll where needed." },
      ]}
      howTo={{
        heading: "How is a company with foreign shareholders incorporated in India, step by step?",
        steps: [
          { name: "Confirm structure and FDI route", text: "Decide between a subsidiary, LLP or branch office, and confirm that your sector is open under the automatic route or plan for the government approval process. Check the beneficial owners for the land border rule." },
          { name: "Appoint directors and resident director", text: "Identify at least two directors, including one who meets the 182-day India stay requirement, and two shareholders, which can be the foreign parent and a nominee." },
          { name: "Legalise and send documents", text: "Have identity, address and parent-company documents notarised and apostilled or consularised, then courier or upload them for verification." },
          { name: "Obtain DSC and file SPICe+", text: "Directors' digital signatures are issued, the name is reserved, and the SPICe+ forms with MOA and AOA are filed with the Registrar of Companies for incorporation." },
          { name: "Open bank account and bring in capital", text: "The company opens an account with an authorised dealer bank, the parent remits the subscription money, and shares are allotted at not less than fair value within 60 days of receipt." },
          { name: "Complete FEMA and statutory filings", text: "The company registers on FIRMS, FC-GPR is filed within 30 days of allotment, INC-20A within 180 days of incorporation, and the first auditor, GST and payroll registrations are put in place." },
        ],
      }}
      faqs={[
        { question: "How do I register a foreign company in India?", answer: "Most foreign companies register in India by incorporating a wholly owned private limited company with the Registrar of Companies through SPICe+ on the MCA portal. You check the FDI route for your sector, appoint two directors including one resident in India, legalise the parent's documents, bring in capital through an authorised dealer bank and file FC-GPR with the RBI within 30 days of allotting shares." },
        { question: "Can a foreigner own 100% of a company in India?", answer: "Yes, where the sector is open to 100% foreign investment under the automatic route, a foreign company or individual can hold the whole economic interest without prior government approval. Some sectors carry caps or need government approval, a few are prohibited, and investors from countries sharing a land border with India must use the government route. A nominee usually holds the second share." },
        { question: "How is a company with foreign shareholders incorporated in India?", answer: "It is incorporated like any private company, through SPICe+ with the MOA and AOA, but the foreign shareholders' documents are apostilled or consularised first. After incorporation, shares are issued at not less than fair value within 60 days of receiving the money, and the allotment is reported to the RBI in Form FC-GPR within 30 days." },
        { question: "Should a foreign company choose a subsidiary, LLP, branch or liaison office?", answer: "A subsidiary suits most businesses that will hire, sign contracts or invoice in India. An LLP can take foreign contribution only in sectors open to 100% foreign investment under the automatic route without FDI-linked performance conditions. Branch, liaison and project offices are extensions of the foreign company that come under FEMA through an authorised dealer bank, with restricted activities." },
        { question: "Does foreign company registration in India need RBI or government approval?", answer: "A subsidiary in an automatic-route sector needs no prior government or RBI approval; the Registrar of Companies incorporates it and the investment is reported to the RBI afterwards. Government-route sectors need prior approval, applied for on DPIIT's Foreign Investment Facilitation Portal. Branch and liaison offices need approval under FEMA through an authorised dealer bank, and project offices must meet FEMA conditions." },
        { question: "What is FC-GPR and when is it due?", answer: "FC-GPR is the form an Indian company files to report shares issued to a foreign investor, not later than 30 days from the date of issue. It is filed in the Single Master Form on the RBI's FIRMS portal through the company's authorised dealer bank, with the FIRC and the investor's KYC attached. Delayed reporting attracts a late submission fee." },
        { question: "Does an Indian company with foreign owners need a resident director?", answer: "Yes. Section 149(3) of the Companies Act, 2013 requires every company to have at least one director who stays in India for at least 182 days in the financial year; for a newly incorporated company the requirement applies proportionately. The director can be an Indian citizen or a foreign national living in India. Your group chooses and appoints this person." },
        { question: "What compliance follows in the first year after incorporation?", answer: "The first board meeting and the first auditor's appointment fall within 30 days of incorporation, and the INC-20A declaration within 180 days. FC-GPR is due within 30 days of each allotment, and the FLA return by 15 July after the year ends. Transactions with the foreign parent need transfer pricing documentation. Our India subsidiary compliance service runs this calendar." },
        { question: "Do you offer company formation services in India for foreign businesses?", answer: "Yes. We handle the Indian side of company formation for foreign companies and founders online from our only office in Anna Nagar, Chennai: the entity and FDI route check, DSCs, SPICe+ incorporation, bank and capital coordination, FC-GPR and first-year filings. We do not act as resident director or nominee shareholder, and filings outside India stay with your home-country advisers." },
      ]}
      relatedQuestions={[
        { question: "What does annual compliance for an Indian subsidiary involve?", href: "/india-subsidiary-compliance-cfo" },
        { question: "What FEMA filings follow a foreign investment?", href: "/fema-rbi-compliance" },
        { question: "Should we hire through an EOR before incorporating?", href: "/eor-vs-subsidiary-india" },
        { question: "How is transfer pricing applied to transactions with the foreign parent?", href: "/transfer-pricing-audit" },
      ]}
      relatedSlugs={["india-subsidiary-compliance-cfo", "transfer-pricing-audit", "llp-registration-chennai", "outsourced-bookkeeping-services"]}
    >
      <h2 className="mt-14 text-2xl text-obsidian">Which entity should a foreign owner choose in India?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        Most foreign owners choose a wholly owned private limited company, because it can hire, contract and invoice in
        India and keeps liability in the Indian company. Companies and LLPs are registered by the Registrar of Companies
        under the Ministry of Corporate Affairs. Branch, liaison and project offices are not Indian entities: they are
        places of business of the foreign company, set up under FEMA through an authorised dealer bank.
      </p>
      <DataTable head={["Entity", "What it is", "Who approves it", "Usually fits"]} rows={ENTITY_CHOICE} />
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        The authorised dealer bank forwards a branch, liaison or project office application to the RBI for prior approval
        where the applicant is from Pakistan; where it is from Bangladesh, Sri Lanka, Afghanistan, Iran, China, Hong Kong or
        Macau and the office is to be in Jammu and Kashmir, the North East region or the Andaman and Nicobar Islands; where
        its principal business is defence, telecom, private security or information and broadcasting; or where it is an
        NGO, a non-profit or a foreign government body. A foreign company that establishes a place of business in India
        also delivers its documents to the Registrar within 30 days under section 380 of the Companies Act, 2013. Sources:{" "}
        <ExtLink href={RBI_BO_LO_PO_MD}>RBI Master Direction on branch, liaison and project offices</ExtLink>,{" "}
        <ExtLink href={RBI_FI_MD}>RBI Master Direction on Foreign Investment in India</ExtLink> (Annex 5 for LLPs) and the{" "}
        <ExtLink href={COMPANIES_ACT}>Companies Act, 2013 (indiacode.nic.in)</ExtLink>.
      </p>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        If you only need a few people in India while you test the market, compare an{" "}
        <Link href="/eor-vs-subsidiary-india" className={linkClass}>
          Employer of Record with a subsidiary
        </Link>{" "}
        before choosing an entity.
      </p>

      <h2 className="mt-14 text-2xl text-obsidian">Which FDI route applies, and what is reported to the RBI?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        The FDI route decides whether you need approval before investing; the reporting rules decide what the Indian
        company files after the money arrives. Every point below is taken from the RBI&apos;s own texts, cited in the last
        column, and should be checked against the current version before you sign.
      </p>
      <DataTable head={["Point", "What the rule says", "Source"]} rows={FDI_ROUTE} />
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        Sources: <ExtLink href={RBI_FI_MD}>RBI Master Direction on Foreign Investment in India</ExtLink>, the{" "}
        <ExtLink href={RBI_REPORTING_REGS}>
          Foreign Exchange Management (Mode of Payment and Reporting of Non-Debt Instruments) Regulations, 2019
        </ExtLink>
        , the <ExtLink href={RBI_SMF_MANUAL}>RBI user manual for the SMF-FIRMS application</ExtLink> and the{" "}
        <ExtLink href={RBI_FLA_FAQ}>RBI FAQs on the FLA return</ExtLink>. The late submission fee and how it is worked out
        are covered on our{" "}
        <Link href="/fema-rbi-compliance" className={linkClass}>
          FEMA and RBI compliance
        </Link>{" "}
        page and in our guide to the{" "}
        <Link href="/blog/fc-gpr-filing-deadline" className={linkClass}>
          FC-GPR filing deadline
        </Link>
        .
      </p>

      <h2 className="mt-14 text-2xl text-obsidian">What must a foreign-owned company file in its first year?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        The first year has the most deadlines, and several run from the date of incorporation rather than the financial
        year. This calendar covers a private limited company owned from abroad; GST, TDS and payroll registrations are added
        when the company starts trading or hiring.
      </p>
      <DataTable head={["When", "What is due", "Law"]} rows={FIRST_YEAR} />
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        Sources: the <ExtLink href={COMPANIES_ACT}>Companies Act, 2013 (indiacode.nic.in)</ExtLink>, the{" "}
        <ExtLink href={RBI_FI_MD}>RBI Master Direction on Foreign Investment in India</ExtLink>, the{" "}
        <ExtLink href={RBI_REPORTING_REGS}>FEMA reporting regulations, 2019</ExtLink> and the{" "}
        <ExtLink href={RBI_FLA_FAQ}>RBI FAQs on the FLA return</ExtLink>. After the first year, the annual ROC filings,
        audit, income tax return and FLA return repeat; our{" "}
        <Link href="/india-subsidiary-compliance-cfo" className={linkClass}>
          India subsidiary compliance and CFO service
        </Link>{" "}
        runs that cycle, and our{" "}
        <Link href="/transfer-pricing-audit" className={linkClass}>
          transfer pricing service
        </Link>{" "}
        prepares the documentation for dealings with the parent.
      </p>

      <h2 className="mt-14 text-2xl text-obsidian">How long does each stage of setting up an Indian subsidiary take?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        The durations below are indicative ranges based on typical cases, not commitments; they depend on how quickly
        documents are legalised abroad, MCA processing, bank onboarding and whether any resubmission is needed. The FC-GPR
        and share allotment deadlines are statutory.
      </p>
      <DataTable head={["Stage", "Typical duration", "Notes"]} rows={TIMELINE} />

      <h2 className="mt-14 text-2xl text-obsidian">How are documents legalised in different countries?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        India is a party to the Hague Apostille Convention, so documents from other Convention countries need only an
        apostille from the issuing country. Documents from countries that are not parties are consularised: attested by that
        country&apos;s foreign ministry and then by the Indian embassy or consulate there. The status below is taken from the
        HCCH status table; confirm the current position before signing.
      </p>
      <DataTable head={["Parent country", "Apostille Convention", "How documents are legalised for India"]} rows={LEGALISATION} />

      <h2 className="mt-14 text-2xl text-obsidian">Where can you find country-specific guidance?</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate">
        Our country guides explain documents, treaty points and the working model for parents in the{" "}
        <Link href="/india-subsidiary-for-us-companies" className={linkClass}>
          United States
        </Link>
        ,{" "}
        <Link href="/india-subsidiary-for-uk-companies" className={linkClass}>
          United Kingdom
        </Link>
        ,{" "}
        <Link href="/india-subsidiary-for-singapore-companies" className={linkClass}>
          Singapore
        </Link>{" "}
        and the{" "}
        <Link href="/india-subsidiary-for-uae-companies" className={linkClass}>
          United Arab Emirates
        </Link>
        . If the founders already live in India and the company will be run from Tamil Nadu, our page on{" "}
        <Link href="/company-registration-chennai" className={linkClass}>
          company registration in Chennai
        </Link>{" "}
        covers the local process. Once the company is formed, our{" "}
        <Link href="/fema-rbi-compliance" className={linkClass}>
          FEMA and RBI compliance
        </Link>{" "}
        service files later share issues, transfers and the annual FLA return.
      </p>
      <CrossBorderSteps country="any" service="company registration in India for a foreign founder" />
    </ServicePageTemplate>
  );
}
