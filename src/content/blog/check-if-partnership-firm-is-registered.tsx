import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "check-if-partnership-firm-is-registered",
  title: "How to Check Whether a Partnership Firm Is Registered?",
  description: "Ask for the registration certificate, then confirm it with the Registrar of Firms through inspection or a certified copy of the entry in the Register of Firms.",
  date: "2026-12-31",
  excerpt: "Ask for the registration certificate, then confirm it with the Registrar of Firms through inspection or a certified copy of the entry in the Register of Firms.",
  summary: "Ask the firm for its registration number and certificate, then confirm them with the Registrar of Firms for the area of its place of business. Under the Indian Partnership Act, 1932, the Register of Firms is open to inspection and a certified copy of the entry can be obtained.",
  faqs: [
    { question: "Is it compulsory to register a partnership firm?", answer: "No. The Indian Partnership Act does not make registration compulsory, but an unregistered firm faces the limits in section 69 on enforcing its contractual rights in court." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Steps</h2>
      <ol><li>Get the firm&apos;s exact name, address, registration number and year.</li><li>In Tamil Nadu, approach the District Registrar (Administration), who acts as Registrar of Firms for the district. Online services are on <a href="https://tnreginet.gov.in" target="_blank" rel="noopener noreferrer">TNREGINET</a>.</li><li>Apply to inspect the entry (section 66) or for a certified copy (section 67), with the prescribed fee.</li><li>Compare the partners&apos; names and address with what you were told.</li><li>Check for later notices, such as a change of partners, address or dissolution.</li></ol>
      <h2>Documents that do not prove registration</h2>
      <p>A partnership deed on stamp paper, a PAN card or a GST registration shows the firm exists or trades. None of them shows it is entered in the Register of Firms. A certified copy of the entry is the proof (section 68).</p>
      <h2>Why it matters</h2>
      <p>Under section 69, an unregistered firm and its partners face limits on filing suits to enforce contractual rights. Registration can be done later.</p>
      <p>See <Link href="/blog/partnership-firm-registration-tamil-nadu-online">partnership firm registration in Tamil Nadu online</Link> or our <Link href="/partnership-firm-registration-chennai">partnership registration</Link> service.</p>
    </>
  );
}
