import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "nri-in-singapore-invest-in-india",
  title: "How Can an NRI in Singapore Invest in India?",
  description: "An NRI in Singapore can invest through NRE or NRO routes in deposits, mutual funds, shares, property other than agricultural land, and businesses.",
  date: "2026-12-31",
  excerpt: "An NRI in Singapore can invest through NRE or NRO routes in deposits, mutual funds, shares, property other than agricultural land, and businesses.",
  summary: "Invest through your NRE, FCNR or NRO accounts. Money invested on a repatriation basis, usually from NRE or FCNR funds, can go back abroad. NRO investments are generally non-repatriation, within the permitted remittance limit. Deposits, mutual funds, listed shares, certain property and Indian businesses are open, each with its own conditions.",
  faqs: [
    { question: "Can an NRI start a company in India?", answer: "Yes. An NRI can hold shares and be a director, subject to FEMA rules and the requirement that a company has at least one director resident in India. Repatriable investment in shares has reporting requirements." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Steps</h2>
      <ol><li>Convert resident bank accounts to NRO and open NRE if you have not.</li><li>Complete NRI KYC with PAN.</li><li>Choose repatriable or non-repatriable before investing, because it decides how money can leave.</li><li>For listed shares on a repatriation basis, open the account your bank requires for portfolio investment. RBI sets individual and aggregate holding caps, so confirm the current figure with your bank.</li><li>Keep remittance proofs and purchase records.</li></ol>
      <h2>What is restricted</h2>
      <p>NRIs cannot buy agricultural land, plantation property or a farm house. Some sectors restrict or bar foreign investment, including on a repatriable basis.</p>
      <h2>Tax</h2>
      <p>Indian income such as NRO interest, rent, dividends and capital gains can be taxed in India. The India-Singapore treaty may reduce double tax if you hold a Singapore residency certificate. Check how your mutual fund house treats Singapore residents before applying.</p>
      <p>See <Link href="/nri-tax-services-singapore">NRI tax services for Singapore</Link> and <Link href="/blog/repatriate-money-from-india-nro">repatriating money from an NRO account</Link>.</p>
    </>
  );
}
