import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "verify-documents-audited-by-ca",
  title: "How to Verify Documents Audited by a CA?",
  description: "Check the UDIN on the audit report or certificate at udin.icai.org, then confirm the signing member on ICAI's Trace a Member search.",
  date: "2026-12-31",
  excerpt: "Check the UDIN on the audit report or certificate at udin.icai.org, then confirm the signing member on ICAI's Trace a Member search.",
  summary: "Find the UDIN printed near the CA's signature and verify it on ICAI's portal at udin.icai.org. Match the member, date and figures shown there with the document in your hand, then confirm the signing member on ICAI's Trace a Member search.",
  faqs: [
    { question: "Does every CA document need a UDIN?", answer: "ICAI requires practising chartered accountants to generate a UDIN for certificates, audit reports and other attest documents they sign. Accounts you prepared yourself and that no CA has attested will not carry one." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Steps</h2>
      <ol><li>Locate the UDIN, the Unique Document Identification Number, near the signature.</li><li>Note the membership number and firm registration number of the signer.</li><li>Verify the UDIN at <a href="https://udin.icai.org" target="_blank" rel="noopener noreferrer">udin.icai.org</a>.</li><li>Compare the document type, date and key figures on the portal with the document.</li><li>Look up the member on ICAI&apos;s Trace a Member search.</li><li>For a company&apos;s audited financial statements, compare them with the copy filed with the Registrar, which can be viewed on the MCA portal.</li></ol>
      <h2>If something does not match</h2>
      <p>A missing UDIN, an invalid one or different figures does not by itself prove fraud, but do not rely on the document until it is explained. Write to the firm named on it at an address you have found independently, not one printed only on that document. ICAI can be approached where misuse of a member&apos;s name is suspected.</p>
      <h2>What verification does not tell you</h2>
      <p>It confirms who issued the document. It does not mean the business is a good credit risk or a sound investment. To check a person before hiring, see <Link href="/blog/how-to-verify-a-chartered-accountant-in-india">how to verify a chartered accountant</Link>.</p>
    </>
  );
}
