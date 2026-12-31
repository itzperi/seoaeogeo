import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "family-office-uae-indian-tax-issues",
  title: "How Do Indian Business Families Set Up a Family Office in the UAE, and What Indian Tax Issues Arise?",
  description: "Families usually choose a DIFC or ADGM structure. For Indian residents, FEMA overseas investment rules and tax residence decide what is possible.",
  date: "2026-12-31",
  excerpt: "Families usually choose a DIFC or ADGM structure. For Indian residents, FEMA overseas investment rules and tax residence decide what is possible.",
  summary: "Families usually set up a holding or family office entity in a UAE financial centre such as DIFC or ADGM, or elsewhere in the UAE, and capitalise it from permitted sources. The Indian issues are who is resident, how money leaves India under FEMA, where the company is really managed and what must be disclosed.",
  faqs: [
    { question: "Does moving the family office to the UAE remove Indian tax?", answer: "No. Indian residents remain taxable on worldwide income, and Indian source income stays taxable in India whoever owns it." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>The usual sequence</h2>
      <ol><li>Map each family member&apos;s residential status in India for the year.</li><li>Decide the purpose: holding investments, succession or managing an operating business.</li><li>Choose the UAE jurisdiction and entity, with local advice.</li><li>Plan funding. A resident individual&apos;s overseas remittance is limited to USD 250,000 a financial year under the Liberalised Remittance Scheme, per person.</li><li>Check the overseas investment rules before acquiring shares, especially where the foreign entity would invest back into India.</li><li>Set up accounting, audit and UAE corporate tax registration.</li></ol>
      <h2>Indian issues to settle first</h2>
      <ul><li>**Place of effective management:** a foreign company run from India can be treated as resident in India.</li><li>**Disclosure:** residents must report foreign assets and income in their Indian return.</li><li>**Clubbing and transfers:** gifts and transfers within the family can carry income back to the transferor.</li><li>**Round tripping:** structures that invest back into India face restrictions under the overseas investment rules.</li><li>**Treaty access:** relief needs real residence and substance, not only registration.</li></ul>
      <h2>Who does what</h2>
      <p>A UAE corporate services or law firm sets up the entity. An Indian CA handles residence, FEMA and Indian tax. We do the Indian side.</p>
      <p>See <Link href="/nri-tax-services-uae">tax services for NRIs in the UAE</Link> and <Link href="/fema-rbi-compliance">FEMA and RBI compliance</Link>.</p>
    </>
  );
}
