import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "open-current-account-with-udyam-certificate",
  title: "Can I Open a Current Account With a Udyam Certificate?",
  description: "A Udyam certificate is one of the business proofs banks accept for a proprietorship current account. You also need your own KYC and usually a second proof.",
  date: "2026-12-31",
  excerpt: "A Udyam certificate is one of the business proofs banks accept for a proprietorship current account. You also need your own KYC and usually a second proof.",
  summary: "Yes. For a sole proprietorship, the Udyam Registration Certificate is one of the activity proofs listed in RBI's KYC directions. Banks normally ask for two such proofs plus your own PAN and address KYC, and may accept one where they are satisfied. Each bank can ask for more.",
  faqs: [
    { question: "Does a Udyam certificate replace GST registration?", answer: "No. Udyam records you as an MSME. GST registration depends on turnover and the kind of supply you make." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>What to carry</h2>
      <ul><li>Your PAN and identity and address proof</li><li>Udyam certificate</li><li>A second business proof, such as GST registration, a shop and establishment certificate, or a licence in the firm&apos;s name</li><li>Proof of business address</li><li>Photographs and the bank&apos;s form</li></ul>
      <h2>If the bank asks for more</h2>
      <p>Ask which document is missing and whether its policy allows one proof with verification of the premises. Another bank may apply its policy differently.</p>
      <h2>Companies and firms</h2>
      <p>A company, LLP or partnership has its own list, led by its incorporation or registration documents. Udyam alone is not enough. See <Link href="/blog/opening-current-account-new-company">opening a current account for a new company</Link> and <Link href="/msme-udyam-registration-chennai">Udyam registration</Link>.</p>
    </>
  );
}
