import type { BlogPostMeta } from "@/lib/blog";
import PostLink from "@/components/PostLink";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "repatriate-money-from-india-nro",
  title: "Repatriating Money from India: NRO to NRE and Abroad",
  description:
    "How NRIs send money out of an NRO account: the USD 1 million per financial year route, what qualifies, Forms 145 and 146 (15CA and 15CB) and bank paperwork.",
  date: "2026-12-23",
  excerpt:
    "Rent, interest, sale proceeds and inheritances usually leave India through your NRO account. Here is the RBI limit, what counts towards it and the paperwork your bank asks for.",
  faqs: [
    {
      question: "How much money can an NRI send abroad from India in a year?",
      answer:
        "Up to USD 1 million per financial year, April to March, from NRO balances, sale proceeds of assets and inherited assets, after applicable Indian taxes. RBI prior approval is needed to send more than that in a financial year.",
    },
    {
      question: "Does a transfer from NRO to NRE count towards the USD 1 million limit?",
      answer:
        "Yes. The RBI Master Direction on Remittance of Assets covers transfers from NRO to NRE accounts within the same USD 1 million per financial year as remittances sent directly abroad.",
    },
    {
      question: "Is Form 15CB always needed to repatriate money?",
      answer:
        "No. A chartered accountant's certificate, now Form 146, is needed where the remittance is taxable and the total for the tax year is above ₹5 lakh, unless the Assessing Officer has issued a lower or nil deduction certificate. Your bank may still ask for supporting papers in other cases.",
    },
    {
      question: "Can I send property sale money abroad?",
      answer:
        "Usually yes, within the USD 1 million route, once the tax on the sale is paid or deducted and the bank has the deed, the tax papers and the forms it asks for. Properties originally bought with foreign funds can follow different rules, so say how the property was paid for.",
    },
    {
      question: "Can I borrow in India and send that money abroad?",
      answer:
        "No. For remittances from NRO balances the bank takes an undertaking that the money comes from your legitimate Indian receivables and not from borrowing or a transfer from another NRO account.",
    },
  ],
  summary:
    "An NRI can send up to USD 1 million per financial year out of India from NRO balances, asset sale proceeds and inheritances, after Indian taxes. The same limit covers NRO to NRE transfers. The bank asks for proof of the source and, where applicable, Forms 145 and 146 (earlier 15CA and 15CB).",
};

export default function Body() {
  return (
    <>
      <p>
        Indian income of a non-resident, such as rent, NRO interest, dividends or the price of a property, normally lands in an
        NRO account. Moving it to an NRE account or to your bank abroad is legal and routine, as long as the source is
        documented and Indian tax has been dealt with.
      </p>

      <h2>What is the limit for repatriating money from India?</h2>
      <p>
        <strong>Direct answer:</strong> USD 1 million per financial year (1 April to 31 March) for NRIs and persons of Indian
        origin, under the RBI{" "}
        <a href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10197" target="_blank" rel="noopener noreferrer">
          Master Direction on Remittance of Assets
        </a>{" "}
        (updated as on 29 June 2026, checked 23 December 2026). Sending more in one financial year needs prior RBI approval.
      </p>
      <table>
        <thead>
          <tr>
            <th>Money in your NRO account from</th>
            <th>Within the USD 1 million route?</th>
            <th>Proof a bank usually wants</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rent, dividends, interest, pension</td>
            <td>Yes, as part of the NRO balance</td>
            <td>Statements, rent agreement, tax deduction certificates</td>
          </tr>
          <tr>
            <td>Sale of property or other assets</td>
            <td>Yes</td>
            <td>Sale and purchase deeds, tax paid or deducted</td>
          </tr>
          <tr>
            <td>Inheritance or legacy</td>
            <td>Yes</td>
            <td>Will, succession or legal heir documents, death certificate</td>
          </tr>
          <tr>
            <td>A loan, or money moved from another NRO account</td>
            <td>No</td>
            <td>Not eligible for this remittance</td>
          </tr>
        </tbody>
      </table>
      <p>
        The bank decides the exact list. The RBI direction requires documentary evidence and leaves the tax position to the
        income tax law.
      </p>

      <h2>What are the steps to repatriate from an NRO account?</h2>
      <ol>
        <li>Identify where each rupee came from and collect the proof for it.</li>
        <li>Check that tax has been paid or deducted, and whether any Indian return is still to be filed.</li>
        <li>Decide the destination: your NRE account or your account abroad.</li>
        <li>Where the payment is taxable and above ₹5 lakh in the tax year, obtain the CA certificate in Form 146 first.</li>
        <li>File the remitter&apos;s declaration in Form 145 on the income tax e-filing portal.</li>
        <li>Give the bank the forms, the source documents and its own application and undertaking.</li>
      </ol>
      <p>
        Forms 145 and 146 replaced Forms 15CA and 15CB from 1 April 2026. Our{" "}
        <Link href="/form-15ca-15cb-chennai">Form 15CA and 15CB page</Link> sets out which part of the declaration applies.
      </p>

      <h2>Worked example: two transfers in one financial year</h2>
      <p>
        Meera lives in London. In May she moves ₹12,00,000 of accumulated rent from NRO to NRE. In December she sells an
        inherited flat in Chennai and wants to send ₹2,40,00,000 to the UK. Using an assumed rate of ₹85 to the dollar, the
        first transfer is about USD 14,100 and the second about USD 282,400, so about USD 296,500 in the financial year, well
        inside USD 1 million. Both count towards the same limit. The rate is only for illustration; the bank applies the rate
        on the day.
      </p>
      <p>
        Before the sale, she should look at a{" "}
        <Link href="/nri-property-sale-tds-chennai">lower TDS certificate</Link>, so the buyer does not hold back far more
        tax than is due. The gain itself is covered in our{" "}
        <PostLink slug="capital-gains-tax-property-sale">guide to capital gains on property sales</PostLink>.
      </p>

      <h2>What causes banks to send a remittance back?</h2>
      <ul>
        <li>The source of part of the balance cannot be shown.</li>
        <li>The savings account was never redesignated as NRO after the move abroad.</li>
        <li>Names or amounts differ between the deed, the bank statement and the forms.</li>
        <li>Form 145 was filed with the wrong part, or Form 146 was not filed first.</li>
      </ul>
      <p>
        If you live in the <Link href="/nri-tax-services-usa">USA</Link>, the{" "}
        <Link href="/nri-tax-services-uk">UK</Link>, <Link href="/nri-tax-services-singapore">Singapore</Link> or the{" "}
        <Link href="/nri-tax-services-gulf">Gulf</Link>, the Indian steps are the same; your country page covers the treaty
        and the reporting on your side.
      </p>
    </>
  );
}
