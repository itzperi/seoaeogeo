// Vercel serves the site on www (the bare domain 308-redirects there), so
// canonicals, sitemap and schema must use www too, pointing them at the
// redirecting bare domain sends Google conflicting signals.
export const SITE_URL = "https://www.csrushil.com";
export const BUSINESS_NAME = "C S Rushil & Co.";
export const BUSINESS_LEGAL_NAME = "C S Rushil & Co, Chartered Accountants";
// The name on the signboard, the letterhead and the Google Business Profile
// (owner confirmed 2 Dec 2026). NAP blocks and the firm schema use it so the
// website and the profile match character for character. Never add a place
// or service word to it.
export const GBP_NAME = "C S Rushil & Co., Chartered Accountants";
export const FOUNDER_NAME = "CA Rushil C S";
export const FOUNDER_CREDENTIALS = "Certified FAFD, Start-up Mentor";
// Regulatory identifiers. Leave null until the firm supplies the real value:
// components render these only when set, so no placeholder ever goes live.
export const ICAI_MEMBERSHIP_NO: string | null = null;
export const ICAI_MEMBER_LOOKUP_URL = "https://traceamember.icai.org/";
export const FIRM_REGISTRATION_NO: string | null = null; // ICAI FRN
export const YEAR_QUALIFIED: string | null = null;
export const YEAR_FOUNDED = 2024;
// No team size: not in FIRM FACTS (owner's brief, rule 1; removed 14 Nov 2026).
// The Business Profile's permanent CID link (from the profile's own edit
// URLs). Used for schema sameAs/hasMap and every "view on Google" link, so
// Google can tie the website to this exact listing. Prefer this over the
// maps.app.goo.gl short link, which is only a redirect.
export const GBP_CID = "9218487927688159679";
export const GBP_URL = `https://maps.google.com/?cid=${GBP_CID}`;
// Google Place ID of the profile; opens the "Write a review" dialog directly.
export const GBP_PLACE_ID = "ChIJzXoB0DFnUjoRv2EUuO2l7n8";
export const GBP_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GBP_PLACE_ID}`;
// Directions go to the office's exact coordinates (not a name search), so
// visitors reach the right building even while the profile's map pin is
// being corrected.
export const GBP_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=13.085989%2C80.199684";
export const LANGUAGES_SPOKEN = ["English", "Tamil"];

// NAP: standardized on the number used on the homepage/contact page (per SEO audit,
// the site previously showed +91 7200149711 on some pages and +91 7449273374 on others).
export const PHONE_DISPLAY = "+91 72001 49711";
export const PHONE_TEL = "+917200149711";
export const EMAIL = "admin@csrushil.com";

// Confirmed 2026-10-05 against the corrected profile. This exact string must match the Google Business
// Profile address consistently. This is an existing firm-maintained record,
// not independent verification of the current GBP pin or address.
export const ADDRESS = {
  street: "Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd",
  locality: "Anna Nagar",
  city: "Chennai",
  region: "Tamil Nadu",
  postalCode: "600040",
  country: "IN",
};

export const ADDRESS_FULL = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.city} - ${ADDRESS.postalCode}`;

// Short form for tight spaces (eyebrow labels, hero subheads) where the full
// street address would overflow, never use this for schema/NAP fields.
export const ADDRESS_SHORT = `${ADDRESS.locality}, ${ADDRESS.city}`;

// Coordinates of the Google Business Profile pin (corrected 2026-10-05).
export const GEO = { latitude: 13.085989, longitude: 80.199684 };
// Google plus code for the same point, shown next to the address.
export const PLUS_CODE = "35PX+9V Chennai, Tamil Nadu";

// CA Rushil C S's personal LinkedIn (Person schema sameAs).
export const FOUNDER_LINKEDIN = "https://in.linkedin.com/in/rushil-cs";

export const SOCIALS = {
  linkedin: "https://in.linkedin.com/company/csrushil-co",
  instagram: "https://www.instagram.com/carushil_c_s/",
};

// Other profiles of the firm that AI engines and Google use to confirm the
// entity. Set each URL once the profile exists; null entries are skipped in
// the schema sameAs list, so nothing unverified is ever published.
export const ENTITY_PROFILES: Record<string, string | null> = {
  facebook: null, // Facebook business page
  wikidata: null, // https://www.wikidata.org/wiki/Q...
  icaiCaConnect: null, // ICAI CA Connect firm listing
  clearlevel: null, // ClearLevel firm directory listing
  revenuebase: null, // RevenueBase firm profile
};

// Profiles of CA Rushil C S beyond LinkedIn (Person schema sameAs).
export const FOUNDER_PROFILES: Record<string, string | null> = {
  taxguru: null, // TaxGuru author profile
  icaiMember: null, // ICAI member directory entry, if public
};

// Calendly booking for the 15-minute consultation. Every "Book a 15-minute
// consultation" button points here. The event slug is still "30min" until
// the firm renames it in Calendly; update both constants when it does.
export const BOOKING_LINK = "https://calendly.com/ceo-csrushil/30min";
// Same event in Calendly's inline-embed mode, for the iframe on /contact.
export const BOOKING_EMBED_SRC =
  "https://calendly.com/ceo-csrushil/30min?embed_type=Inline&embed_domain=www.csrushil.com&hide_gdpr_banner=1&utm_source=website&utm_medium=embed&utm_campaign=contact";

// Adds UTM tags so Calendly reports which page each booking came from.
// campaign = the page slug ("home" for /).
export function withBookingUtm(href: string, pathname: string) {
  const campaign = pathname.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home";
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}utm_source=website&utm_medium=cta&utm_campaign=${encodeURIComponent(campaign)}`;
}

// wa.me expects the number with no "+" or spaces. Same NAP phone number as
// everywhere else, do not point this at a different number.
export const WHATSAPP_LINK = `https://wa.me/${PHONE_TEL.replace(/\D/g, "")}`;

// Precise pin (lat/long) rather than an address-text search, so the embed
// points at the exact office rather than a general Anna Nagar location.
// Google's own "Embed a map" code for the Business Profile listing (Maps →
// Share → Embed), so the embed shows the named place with its reviews rather
// than a bare coordinate pin. Regenerate from the listing if the place moves.
export const GOOGLE_MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2084858389876!2d80.1997378!3d13.0859694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526731d0017acd%3A0x7feea5edb81461bf!2sC%20S%20Rushil%20%26%20Co.!5e0!3m2!1sen!2sin!4v1791275708840!5m2!1sen!2sin";

export const BUSINESS_HOURS = [
  { days: "Monday to Saturday", hours: "9:30 AM to 6:30 PM" },
  { days: "Sunday", hours: "Closed" },
];
