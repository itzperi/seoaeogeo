import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "file-us-tax-returns-from-india",
  title: "How to File US Tax Returns From India?",
  description: "A US citizen or green card holder in India files Form 1040, can e-file or mail it, gets an automatic extension to 15 June and may also owe an FBAR.",
  date: "2026-12-31",
  excerpt: "A US citizen or green card holder in India files Form 1040, can e-file or mail it, gets an automatic extension to 15 June and may also owe an FBAR.",
  summary: "Prepare Form 1040 for the calendar year and e-file it through IRS approved software or an enrolled preparer, or mail it. Taxpayers living abroad get an automatic extension to 15 June, though interest on tax due runs from 15 April. Report foreign accounts on the FBAR where the threshold is met.",
  faqs: [
    { question: "I am an Indian resident who worked in the US for part of the year. Do I file Form 1040?", answer: "It depends on your US residency status for that year and your US source income. Many in this position file Form 1040-NR or a dual status return. Ask a US preparer." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Steps</h2>
      <ol><li>Confirm you must file: US citizenship, green card, or US source income.</li><li>Gather Indian salary, interest, dividends, gains and tax paid, converted to US dollars.</li><li>Choose between the foreign earned income exclusion (Form 2555) and the foreign tax credit (Form 1116).</li><li>File Form 1040 and any state return.</li><li>File the FBAR (FinCEN Form 114) online if foreign accounts together exceed USD 10,000 at any time in the year. It is due 15 April with an automatic extension to 15 October.</li><li>Check whether Form 8938 also applies.</li></ol>
      <h2>More time</h2>
      <p>Form 4868, filed by 15 June, extends the filing date to 15 October. It does not extend the time to pay.</p>
      <h2>What we do</h2>
      <p>We do not file US returns for individuals. We handle your Indian return and give your US preparer the figures. See <a href="https://www.irs.gov/individuals/international-taxpayers/us-citizens-and-resident-aliens-abroad" target="_blank" rel="noopener noreferrer">IRS guidance for taxpayers abroad</a> and <Link href="/nri-tax-services-usa">NRI tax services for the USA</Link>.</p>
    </>
  );
}
