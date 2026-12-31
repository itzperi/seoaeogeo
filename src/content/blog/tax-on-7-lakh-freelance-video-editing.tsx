import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "tax-on-7-lakh-freelance-video-editing",
  title: "I Earned Rs 7 Lakh From Freelance Video Editing. Do I Have to Pay Tax?",
  description: "On Rs 7 lakh of freelance income, a resident under the new regime will usually owe no income tax after the rebate, but may still need to file a return.",
  date: "2026-12-31",
  excerpt: "On Rs 7 lakh of freelance income, a resident under the new regime will usually owe no income tax after the rebate, but may still need to file a return.",
  summary: "Usually no income tax, if you are a resident individual, this is your only income and you are under the new regime: the basic exemption is Rs 4 lakh and the rebate removes tax on total income up to Rs 12 lakh. You generally still need to file a return because income exceeds the basic exemption.",
  faqs: [
    { question: "Kya 7 lakh ki freelance kamai par tax dena hoga?", answer: "For a resident under the new regime with no other income, usually no income tax is payable after the rebate, but a return should be filed." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Check these points</h2>
      <ul><li>Income from a freelance job is business or professional income, not salary.</li><li>Deduct real expenses such as software, equipment depreciation and internet, or see whether a presumptive scheme applies to your work. Film editing can fall within the specified professions, so confirm which scheme fits.</li><li>Income taxed at special rates, such as some capital gains, is not covered by the rebate.</li><li>If clients deducted TDS, file a return to claim it back.</li></ul>
      <h2>GST</h2>
      <p>For services, registration is generally needed once aggregate turnover crosses Rs 20 lakh (Rs 10 lakh in some special category states). Rs 7 lakh is below that, though some situations require registration regardless of turnover.</p>
      <h2>Records to keep</h2>
      <p>Invoices, bank statements, foreign remittance advice for overseas clients and expense bills.</p>
      <p>Read <Link href="/blog/gst-freelancers-consultants">GST for freelancers</Link> or see <Link href="/income-tax-return-filing-chennai">income tax return filing</Link>.</p>
    </>
  );
}
