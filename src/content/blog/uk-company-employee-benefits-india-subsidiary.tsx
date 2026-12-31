import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "uk-company-employee-benefits-india-subsidiary",
  title: "How Should a UK Company Set Up Employee Benefits for Its India Subsidiary?",
  description: "Set up statutory benefits first: provident fund, ESI, gratuity, maternity and bonus where they apply. Then add health insurance and other benefits by policy.",
  date: "2026-12-31",
  excerpt: "Set up statutory benefits first: provident fund, ESI, gratuity, maternity and bonus where they apply. Then add health insurance and other benefits by policy.",
  summary: "Start with what Indian law requires of the subsidiary as the employer: provident fund, employees' state insurance, gratuity, maternity benefit and statutory bonus, each where its threshold is met. Then add contractual benefits such as health insurance and leave, and write them into Indian employment letters.",
  faqs: [
    { question: "Can the UK parent's benefit plan simply cover Indian staff?", answer: "Not in place of statutory benefits. The Indian company must meet Indian law for its employees. A group insurance or share plan can sit on top, after checking Indian tax and exchange control rules." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Statutory benefits to check</h2>
      <table><thead><tr><th>Benefit</th><th>General trigger</th></tr></thead><tbody><tr><td>Provident fund (EPF)</td><td>20 or more employees; smaller employers may join voluntarily</td></tr><tr><td>Employees&apos; state insurance (ESI)</td><td>10 or more employees, for those within the wage ceiling</td></tr><tr><td>Gratuity</td><td>10 or more employees; paid after qualifying service</td></tr><tr><td>Maternity benefit</td><td>10 or more employees; 26 weeks for eligible employees in most first and second births</td></tr><tr><td>Statutory bonus</td><td>20 or more employees, for those within the wage ceiling</td></tr></tbody></table>
      <p>The four labour codes took effect on 21 November 2025. They changed the definition of wages used to work out several of these, and let fixed-term employees earn gratuity after one year. State rules on leave, working hours and shops and establishments also apply.</p>
      <h2>Setting it up</h2>
      <ol><li>Register the subsidiary for PF, ESI, professional tax and shops and establishment as each applies.</li><li>Design salary structures around the statutory wage definition.</li><li>Issue Indian appointment letters and a leave policy.</li><li>Arrange group health and accident insurance.</li><li>Run monthly payroll with TDS, and file the returns.</li><li>Treat UK share plans separately: check FEMA reporting and the Indian tax on the perquisite.</li></ol>
      <h2>Posted staff</h2>
      <p>The India-UK position on social security contributions for people sent temporarily between the two countries should be checked before a UK employee moves.</p>
      <p>See <Link href="/india-subsidiary-for-uk-companies">India subsidiaries for UK companies</Link> and <Link href="/payroll-services-chennai">payroll services</Link>.</p>
    </>
  );
}
