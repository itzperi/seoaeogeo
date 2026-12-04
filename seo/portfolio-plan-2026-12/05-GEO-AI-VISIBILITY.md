# GEO: being named and cited by AI search (Google AI Overviews and AI Mode, ChatGPT, Perplexity, Gemini, Claude, Copilot)

AI answers draw on the same signals as search: pages that are crawlable, clearly structured, accurate, original and backed by a recognisable entity. There are no "GEO hacks"; Google says its spam policies apply to AI features too. This plan makes C S Rushil & Co. easy to understand, quote and trust.

## Where the firm stands (3 Dec 2026 checks)

| Check | Result |
|---|---|
| AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot) | All allowed in robots.txt; pages prerendered; full text in the HTML |
| llms.txt | Present and accurate; the Form 3CEB guide was added on 3 Dec |
| Bing-backed answers, "which CA firms in Chennai handle GST litigation" | csrushil.com #2 and #3 |
| "CA firm in Anna Nagar Chennai" | #3 and #4 (behind Justdial, Sulekha) |
| "virtual CFO services Chennai" | Not in the top 10 (fixed on page 3 Dec; watch) |
| Google AI Overview for "ca firm in chennai" | Names only the three map-pack firms |
| GEO audit score | About 74 of 100 (citability 78, structure 85, authority 60, technical 92, multimedia 45) |

## Cluster plan

| Cluster | Questions people ask AI assistants | What makes the page citable | Owner page |
|---|---|---|---|
| CA firm in Chennai | "Which CA firms in Anna Nagar handle GST and company registration?" "How do I check a CA is genuine?" | Clear entity facts (name, office, founder, ICAI credential), the nine-check table in the how-to-choose guide, consistent off-site listings | /, /blog/how-to-choose-a-chartered-accountant-in-chennai |
| GST notices and appeals | "How do I reply to a DRC-01A?" "Where is the GST tribunal for Tamil Nadu?" | Form-by-form tables, deadlines with sections, the official Tamil Nadu bench list with the date checked | /gst-notice-reply-chennai, /gst-litigation-chennai, the GSTAT guide |
| Company and firm registration | "What documents are needed for a Pvt Ltd in India?" "How do I register a partnership firm in Tamil Nadu?" | Document checklists, the "official route at a glance" box, government fee tables with sources | Registration pages and guides |
| NRI tax | "How is an NRI in Qatar taxed in India?" "Do I need Form 15CA and 15CB?" | Country-by-country treaty table (Bahrain: TIEA only), the 2025 Act form numbers, the NRI tools | NRI hub and country pages |
| India entry | "Can an Indian founder own an Indian company through a Singapore holding company?" "EOR or subsidiary?" | The Overseas Investment Rules 2022 section, comparison tables, first-year compliance calendar tool | India-entry pages |
| Deadlines | "When is the December advance tax instalment?" "GSTR-9 due date for FY 2025-26?" | Dated deadline tables with the statutory basis | Deadline guides |
| Virtual CFO | "What does a virtual CFO do?" "Part-time vs shared CFO?" | The 50-word definition (3 Dec), the comparison guide (5 Dec) | /virtual-cfo-services, the comparison guide |

## Entity consistency

The same facts must appear everywhere AI systems look:

| Fact | Value |
|---|---|
| Name | C S Rushil & Co. |
| Type | Chartered accountancy firm |
| Office | J-Block, Anna Nagar, Chennai 600040 (only office) |
| Founder | CA Rushil C S, practising Chartered Accountant, ICAI FAFD certified |
| Founded | 2024 |
| Languages | English and Tamil |

Where they appear: the site and its schema, llms.txt, the Google profile, LinkedIn (company and founder), Justdial, Firm Dhundo, Sulekha, ICAI CA Connect, Bing Places, Apple Business Connect. Known conflicts to fix (owner): Justdial "Ottagapalayam", Firm Dhundo "Vadapalani" and its FRN, YouTube "Vadapalani", LinkedIn "a leading financial services organization" (ICAI), founder LinkedIn "16-member" (the site shows no team size).

Schema to add once the owner supplies the facts: the ICAI membership number and FRN as `identifier`; the founder's personal LinkedIn in the Person `sameAs`; the ICAI CA Connect profile and other confirmed listings in the firm `sameAs`.

## Making pages more citable

1. A 40 to 60 word direct answer under every H1 (`04-AEO-TEMPLATE.md`).
2. One original, checkable asset per cluster: a table, checklist, calendar or calculator that a summary would want to cite.
3. Named primary sources with the date checked.
4. A "reviewed by CA Rushil C S" line and dates.
5. Plain text for every important fact (no facts only in images or PDFs).

## Measurement (monthly, recorded in `seo/progress/`)

| Measure | How |
|---|---|
| AI answer presence | Ask ChatGPT, Perplexity, Gemini, Copilot and Google AI Mode the cluster questions above; record whether the firm is named and which sources are cited |
| Branded search | Search Console impressions for "rushil" queries (279 in 3 months to 1 Dec 2026) |
| AI referrals | Analytics referrals from chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com |
| Citation sources | The directories and pages AI answers cite become citation and link targets (`08-DIGITAL-PR-AND-LINKS.md`) |
