import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import { ADDRESS_FULL, EMAIL, PHONE_DISPLAY } from "@/lib/site";

// Privacy notice for the website, written against what the code actually does
// (checked 4 Dec 2026): no web form (/api/leads returns 410), /api/track keeps
// nothing, GA4 loads only when NEXT_PUBLIC_GA_ID is set, the Calendly booking
// and Google Maps are third-party embeds, fonts are self-hosted, and the only
// first-party cookie is the staff admin session. Update this page whenever any
// of that changes.

const UPDATED = "4 December 2026";
const DESCRIPTION =
  "How the C S Rushil & Co. website handles personal data: WhatsApp, calls, email, bookings, analytics, embedded maps, cookies, and your rights under India's DPDP Act.";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | C S Rushil & Co." },
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | C S Rushil & Co.",
    description: DESCRIPTION,
    url: "/privacy-policy",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

const H2 = "mt-12 text-2xl text-obsidian";
const P = "mt-4 leading-relaxed text-slate";
const LINK = "font-medium text-royal-violet underline underline-offset-2";

const DATA_ROWS = [
  {
    how: "WhatsApp message",
    what: "Your name and number as WhatsApp shows them, and what you write to us",
    why: "To reply to your enquiry and, if you become a client, to run the engagement",
    who: "WhatsApp (Meta) carries the message; we read it on the firm's WhatsApp account",
  },
  {
    how: "Phone call or email",
    what: "Your number or email address and what you tell us",
    why: "To reply and to run any engagement that follows",
    who: "Our telephone and email providers",
  },
  {
    how: "Booking a consultation",
    what: "The name, email and answers you enter in the booking form, and the slot you choose",
    why: "To hold the consultation you booked",
    who: "Calendly, which runs the booking page and the booking box on our contact page",
  },
  {
    how: "Browsing the website",
    what: "Technical data your browser sends, such as IP address, browser type and the pages requested",
    why: "To serve the pages and keep the site secure",
    who: "Vercel, which hosts the website",
  },
  {
    how: "Analytics (when switched on)",
    what: "Pages viewed, how you arrived, device type, approximate location, and taps on our WhatsApp, call, email and booking buttons, linked to a random browser identifier rather than your name",
    why: "To understand which pages help people and to improve them",
    who: "Google Analytics 4",
  },
  {
    how: "Using a calculator",
    what: "The figures you enter stay in your browser and are not sent to us. If you then tap WhatsApp from a calculator, analytics may record a short summary of the result (up to 100 characters), not your name or number",
    why: "To see which calculators lead to enquiries",
    who: "Google Analytics 4, when switched on",
  },
  {
    how: "Viewing an embedded map",
    what: "Whatever Google collects when its map loads in your browser",
    why: "To show where our office is",
    who: "Google (Google Maps)",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />
      <PageHero
        eyebrow="Privacy"
        h1="Privacy Policy"
        subhead={`How this website and our enquiry channels handle personal data. Last updated ${UPDATED}.`}
        lead={
          <>
            C S Rushil &amp; Co. collects only what it needs to reply to you and to run the work you ask for. The website
            has <strong>no enquiry form</strong> and does not sell or share your data for advertising. Enquiries come by
            WhatsApp, phone, email or a booked consultation; the website itself may use analytics to see which pages help
            people. You can ask us to see, correct or erase your data at any time.
          </>
        }
      />

      <section className="bg-paper py-16">
        <div className="container-page max-w-3xl">
          <h2 className="text-2xl text-obsidian">Who is responsible for your data?</h2>
          <p className={P}>
            C S Rushil &amp; Co., a chartered accountancy firm at {ADDRESS_FULL}, decides why and how the personal data
            described here is used. Under India&apos;s Digital Personal Data Protection Act, 2023 that makes the firm the
            data fiduciary. Questions and requests go to{" "}
            <a href={`mailto:${EMAIL}`} className={LINK}>
              {EMAIL}
            </a>{" "}
            or {PHONE_DISPLAY}.
          </p>

          <h2 className={H2}>What data do we collect, and why?</h2>
          <div className="mt-6 overflow-x-auto rounded-cards border border-ash">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">Personal data the website and enquiry channels handle</caption>
              <thead>
                <tr className="bg-fog text-left">
                  <th className="p-4 font-medium text-obsidian">When</th>
                  <th className="p-4 font-medium text-obsidian">What</th>
                  <th className="p-4 font-medium text-obsidian">Why</th>
                  <th className="p-4 font-medium text-obsidian">Who else handles it</th>
                </tr>
              </thead>
              <tbody className="bg-paper">
                {DATA_ROWS.map((r) => (
                  <tr key={r.how} className="border-t border-ash align-top">
                    <th scope="row" className="p-4 text-left font-medium text-obsidian">{r.how}</th>
                    <td className="p-4 text-slate">{r.what}</td>
                    <td className="p-4 text-slate">{r.why}</td>
                    <td className="p-4 text-slate">{r.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            We do not ask for your PAN, Aadhaar, bank details or tax documents through the website. If you become a client,
            the documents you share for the engagement are handled under the engagement letter and the confidentiality
            duties that apply to chartered accountants.
          </p>

          <h2 className={H2}>Do we use cookies?</h2>
          <p className={P}>
            The website itself sets one cookie, and only for our staff when they sign in to the private admin area. If
            analytics is switched on, Google Analytics sets its own cookies to tell visits apart. The embedded Google map
            and the Calendly booking box are run by those companies, which may set their own cookies when they load. You
            can block or delete cookies in your browser settings; the website still works without them.
          </p>

          <h2 className={H2}>How long do we keep it?</h2>
          <p className={P}>
            Enquiry messages and contact details are kept for as long as we need them to reply and to follow up on your
            enquiry, and for engagements, for as long as professional and legal record-keeping rules require. Analytics
            data is kept for the period set in Google Analytics. Older enquiries sent through a website form that we no
            longer use are held in a private database that only our staff can open, and we will delete any of them on
            request.
          </p>

          <h2 className={H2}>What are your rights?</h2>
          <p className={P}>Under the Digital Personal Data Protection Act, 2023 you can ask us to:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate">
            <li>tell you what personal data we hold about you and how we use it;</li>
            <li>correct, complete or update it;</li>
            <li>erase it, unless the law requires us to keep it;</li>
            <li>stop using it where you gave consent, by withdrawing that consent;</li>
            <li>deal with a grievance about how we have handled it;</li>
            <li>let someone you nominate act for you if you die or become unable to act.</li>
          </ul>
          <p className={P}>
            Email{" "}
            <a href={`mailto:${EMAIL}`} className={LINK}>
              {EMAIL}
            </a>{" "}
            with your request. If you are not satisfied with our reply to a grievance, you can complain to the Data
            Protection Board of India.
          </p>

          <h2 className={H2}>Do we share or sell your data?</h2>
          <p className={P}>
            We do not sell personal data and do not share it for advertising. It is shared only with the service providers
            named above, so they can carry messages, host the site, run bookings or provide analytics, and with authorities
            where the law requires it.
          </p>

          <h2 className={H2}>Children</h2>
          <p className={P}>
            The website is meant for adults and businesses. We do not knowingly collect personal data from children.
          </p>

          <h2 className={H2}>Changes to this policy</h2>
          <p className={P}>
            We update this page when the way the website or our enquiry channels handle data changes, and show the date of
            the latest update at the top. This page was last updated on {UPDATED}.
          </p>
          <p className={P}>
            See also{" "}
            <Link href="/how-we-work" className={LINK}>
              how we work with clients
            </Link>{" "}
            and our{" "}
            <Link href="/contact" className={LINK}>
              contact details
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
