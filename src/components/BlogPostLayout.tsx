import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import ContentAttribution from "@/components/ContentAttribution";
import AuthorBio from "@/components/AuthorBio";
import { getContentReview } from "@/lib/content-reviews";
import { JsonLd, ORG_ID, PERSON_ID } from "@/lib/schema";
import { BOOKING_LINK, SITE_URL } from "@/lib/site";
import TrackedAnchor from "@/components/TrackedAnchor";
import { EnquireButton } from "@/components/WhatsAppEnquiry";

// Dates as written in the post meta (YYYY-MM-DD), shown in Indian English.
const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// The money page each post feeds, picked from its slug. Order matters:
// GST disputes before general GST, specific topics before company topics,
// company topics before the catch-all. `service` pre-types the WhatsApp
// enquiry, so a reader who taps it does not have to explain the topic again.
type MoneyPage = { href: string; anchor: string; pitch: string; service?: string };
const MONEY_PAGE_RULES: (MoneyPage & { test: RegExp })[] = [
  {
    test: /gstat|itc-|eway|74a|show-cause|gst-.*notice|litigation|detention|refund-rejection|asmt-10|drc-01a/,
    href: "/gst-litigation-chennai",
    anchor: "GST Litigation & Appeals in Chennai",
    pitch: "Received a show-cause notice or demand order? We draft replies and argue appeals up to the GSTAT Chennai Bench.",
    service: "a GST notice reply",
  },
  {
    test: /verify-a-chartered|choose-a-chartered|engagement-letter|first-meeting-with-a-ca|what-does-a-ca-firm|need-a-chartered|ca-firm-or-online/,
    href: "/about-us",
    anchor: "who leads the firm",
    pitch: "Choosing a chartered accountant? Ask us for our ICAI membership and firm registration details and run these checks on us.",
  },
  {
    test: /income-tax-notice/,
    href: "/income-tax-notice-reply-chennai",
    anchor: "Income Tax Notice Reply in Chennai",
    pitch: "Got an income tax notice? We read the section and due date, reconcile the figures and draft the reply.",
    service: "an income tax notice reply",
  },
  {
    test: /repatriat/,
    href: "/form-15ca-15cb-chennai",
    anchor: "Form 15CA and 15CB in Chennai",
    pitch: "Sending money out of India? We check the source and tax position and prepare Forms 145 and 146.",
    service: "Form 15CA and 15CB",
  },
  {
    test: /capital-gains/,
    href: "/nri-property-sale-tds-chennai",
    anchor: "NRI property sale: TDS and lower TDS certificate",
    pitch: "Selling property? For NRI sellers we handle the lower TDS certificate, the gain computation and repatriation; residents can ask us about the return.",
    service: "tax on a property sale",
  },
  {
    test: /3ceb|transfer-pricing/,
    href: "/transfer-pricing-audit",
    anchor: "Transfer Pricing Audit",
    pitch: "Transactions with a foreign parent or group company? We prepare the transfer pricing documentation and the accountant's report.",
    service: "Transfer Pricing Audit",
  },
  {
    test: /nri|rnor|returning-to-india|foreign-rsu/,
    href: "/nri-tax-services",
    anchor: "NRI Tax Services",
    pitch: "Residential status, Indian income, property sales and returns for NRIs, handled online from our Chennai office.",
    service: "NRI Tax Services",
  },
  {
    test: /tds-/,
    href: "/tds-return-filing-chennai",
    anchor: "TDS Return Filing in Chennai",
    pitch: "Quarterly TDS returns, challans and Form 16/16A, with defaults checked before they become notices.",
    service: "TDS Return Filing",
  },
  {
    test: /joint-development|safe-cash|belated|advance-tax|income-tax|mtd-income/,
    href: "/income-tax-return-filing-chennai",
    anchor: "Income Tax Return Filing in Chennai",
    pitch: "Returns for salaried people, business owners and property sellers, prepared and reviewed by a chartered accountant.",
    service: "Income Tax Return Filing",
  },
  {
    test: /partnership-firm-registration/,
    href: "/partnership-firm-registration-chennai",
    anchor: "Partnership Firm Registration",
    pitch: "Partnership deed drafting and registration with the Tamil Nadu Registrar of Firms, plus PAN and GST for the firm.",
    service: "Partnership Firm Registration",
  },
  {
    test: /proprietorship-registration/,
    href: "/proprietorship-registration-chennai",
    anchor: "Proprietorship Registration",
    pitch: "GST, Udyam and bank-ready documents for a sole proprietorship in Tamil Nadu.",
    service: "Proprietorship Registration",
  },
  {
    test: /fc-gpr|fla-return|reverse-flip|foreign-national-director/,
    href: "/fema-rbi-compliance",
    anchor: "FEMA & RBI Compliance",
    pitch: "FC-GPR, FLA returns and other RBI reporting for Indian companies with foreign investors or directors.",
    service: "FEMA & RBI Compliance",
  },
  {
    test: /udyam|msme/,
    href: "/msme-udyam-registration-chennai",
    anchor: "MSME Udyam Registration",
    pitch: "Udyam registration and the follow-on filings for small businesses in Tamil Nadu.",
    service: "MSME / Udyam Registration",
  },
  {
    test: /cfo|bookkeep|cash-flow|outgrown|budget/,
    href: "/virtual-cfo-services",
    anchor: "Virtual CFO in Chennai",
    pitch: "Monthly MIS, cash-flow forecasting and board reporting, led by a chartered accountant.",
    service: "Virtual CFO Services",
  },
  {
    test: /company|incorporat|spice|moa|din-and|inc-20a|share-allot|director|registered-office|stamp-duty|first-board|private-limited|esop|agile|paid-up-capital|llp|opc|shareholders|roc-chennai|startups|authorised-capital|sh-7|aoc-4|adt-1|strike-off|current-account|subsidiary|dir-3/,
    href: "/private-limited-company-incorporation-chennai",
    anchor: "Private Limited Company Registration in Chennai",
    pitch: "SPICe+ incorporation with ROC Chennai: DSC, DIN, name approval, e-MoA/e-AoA and PAN/TAN.",
    service: "Private Limited Company Incorporation",
  },
  {
    test: /audit/,
    href: "/statutory-audit-chennai",
    anchor: "Statutory Audit in Chennai",
    pitch: "Company audits under the Companies Act, 2013, planned around your year-end and filing dates.",
    service: "Statutory Audit",
  },
  {
    test: /gst|lut-/,
    href: "/goods-and-services-tax",
    anchor: "GST registration and returns in Chennai",
    pitch: "Registration, monthly returns, reconciliations and annual returns.",
    service: "GST registration and returns",
  },
];

function moneyPageFor(slug: string): MoneyPage {
  return (
    MONEY_PAGE_RULES.find((r) => r.test.test(slug)) ?? {
      href: "/",
      anchor: "CA firm in Chennai",
      pitch: "Tax, GST, audit and company compliance from our Anna Nagar office.",
    }
  );
}

export default function BlogPostLayout({
  slug,
  title,
  description,
  date,
  updated,
  faqs,
  summary,
  children,
}: {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Last substantive revision (YYYY-MM-DD); defaults to the publish date. */
  updated?: string;
  faqs?: FAQItem[];
  /** 40 to 60 word direct answer rendered as #lead-answer. */
  summary?: string;
  children: ReactNode;
}) {
  const money = moneyPageFor(slug);
  const review = getContentReview(`/blog/${slug}`, updated ?? date);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/blog/${slug}#article`,
    headline: title,
    description,
    image: `${SITE_URL}/blog/${slug}/opengraph-image`,
    datePublished: date,
    dateModified: updated ?? date,
    author: { "@type": "Person", "@id": PERSON_ID, name: "Rushil C S", url: `${SITE_URL}/about-us` },
    publisher: { "@id": ORG_ID },
    // reviewedBy and lastReviewed are WebPage properties in schema.org, not Article ones
    // (schema audit, 16 Dec 2026), so the CA review sits on the page node.
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
      breadcrumb: { "@id": `${SITE_URL}/blog/${slug}#breadcrumb` },
      ...(review && { reviewedBy: { "@id": PERSON_ID }, lastReviewed: review.reviewedOn }),
    },
    ...(summary && { speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#lead-answer"] } }),
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <Breadcrumbs items={[{ name: "Insights", href: "/blog" }, { name: title, href: `/blog/${slug}` }]} />

      <section className="border-b border-carbon bg-sky-wash">
        <div className="container-page py-14 md:py-20">
          <p className="sticker-tag bg-sunburst">
            Published <time dateTime={date}>{fmtDate(date)}</time>
            {" · "}Updated <time dateTime={updated ?? date}>{fmtDate(updated ?? date)}</time>
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl text-carbon md:text-7xl">{title}</h1>
          <ContentAttribution path={`/blog/${slug}`} updated={updated ?? date} author showUpdated={false} />
          <p className="mt-6 max-w-2xl text-lg text-carbon">{description}</p>
          {summary && (
            <p id="lead-answer" className="mt-6 max-w-3xl rounded-cards border border-carbon bg-white p-5 text-base leading-relaxed text-carbon">
              <strong>In short: </strong>
              {summary}
            </p>
          )}
        </div>
      </section>

      <aside aria-label="Need CA assistance?" className="bg-paper pt-10">
        <div className="container-page max-w-3xl">
          <div className="rounded-cards border border-carbon bg-sunburst p-5 text-sm leading-relaxed text-carbon">
            <p className="font-bold uppercase tracking-[0.032em]">Need CA assistance?</p>
            <p className="mt-1">
              {money.pitch} See{" "}
              <Link href={money.href} className="font-semibold underline underline-offset-2">
                {money.anchor}
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <EnquireButton
                service={money.service}
                placement="blog-top"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-carbon bg-[#25D366] px-5 text-xs font-bold uppercase tracking-[0.032em] text-carbon transition-opacity hover:opacity-85"
              >
                WhatsApp a CA
              </EnquireButton>
              <TrackedAnchor
                action="book"
                placement="blog-top"
                href={BOOKING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-carbon bg-white px-5 text-xs font-bold uppercase tracking-[0.032em] text-carbon transition-colors hover:bg-lavender"
              >
                Book a 15-Minute Consultation
              </TrackedAnchor>
            </div>
          </div>
        </div>
      </aside>

      <article className="bg-paper py-16">
        <div className="container-page max-w-3xl space-y-8 [&_h2]:mt-12 [&_h2]:text-4xl [&_h2]:leading-[0.95] [&_h3]:text-xl [&_h2]:text-obsidian [&_p]:leading-relaxed [&_p]:text-slate [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-slate [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_ol]:text-slate [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_th]:border-b [&_th]:border-ash [&_th]:bg-fog [&_th]:p-3 [&_th]:text-left [&_th]:font-medium [&_th]:text-obsidian [&_td]:border-b [&_td]:border-ash [&_td]:p-3 [&_td]:text-slate [&_a]:text-royal-violet [&_a]:underline">
          {children}
        </div>
      </article>

      <AuthorBio />
      {faqs && faqs.length > 0 && <FAQSection items={faqs} />}
      <CTASection service={money.service} />
    </>
  );
}
