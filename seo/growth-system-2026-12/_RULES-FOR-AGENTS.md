# Rules for every agent writing the growth system (2 Dec 2026)

You are writing part of an all-services growth system for C S Rushil & Co., Chartered Accountants (one office: Anna Nagar, Chennai; led by CA Rushil C S). The owner's brief asked for paid ads, referral incentives, testimonials, priced packages, pincode pages and very high KPI targets. Several of those break the Chartered Accountants Act, the ICAI Code of Ethics or the firm's locked house rules. Write the compliant version and say so in one line where you adapt something. Never silently drop a requested section: adapt it or label it HELD.

## Read first
- `seo/CONTEXT-PROMPT.md`: firm facts (the only ones you may use), locked rules, page inventory, baselines.
- `seo/progress/2026-11-30-daily-enquiries-plan.md`: latest numbers (0.30 enquiries a day; 1.6% click to enquiry; 2 of 7 attributed deals came from ChatGPT).
- `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`: the company-registration plan already running.
- Skim before duplicating: `seo/ALL-COUNTRIES-COMPETITOR-PLAN-2026-11-21.md`, `seo/WORLDWIDE-GROWTH-PLAN-2026-11-19.md`, `seo/BOOKKEEPING-AEO-GEO-STRATEGY-2026-11.md`, `seo/KEYWORD-MAP-CHENNAI-ALL-2026-11-13.md`, `seo/OWNER-DECISIONS-2026-11-21.md`.
- Real search data: `seo/gsc/3mo-2026-11-30/Queries.csv`, `Pages.csv`, `Countries.csv`, and the `28d-2026-11-30` set. Prefer real queries over invented ones and show impressions and position where you have them.
- Existing pages: `ls src/app` and `src/lib/services.ts`, `src/lib/areas.ts`, `src/lib/tn-cities.ts`, `src/lib/location-pages.ts`, `src/lib/bookkeeping-markets.ts`. Map every recommendation to an existing URL first; propose a new URL only where nothing fits, and mark it "NEW: owner approval".

## Adaptations (non-negotiable)
1. **Paid ads** (Google, Meta, LinkedIn, retargeting, click-to-WhatsApp ads): write them as complete drafts, but head every paid section "HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted". Nothing launches before that.
2. **No referral fees, commissions or fee sharing** with anyone (CA Act, First Schedule, Part I). Partner value = reciprocal referrals, joint webinars, co-authored guides, a named technical contact, faster turnaround on shared clients. Write "Referral incentive: none permitted (ICAI); value offered instead: ...".
3. **No testimonials, client names, client outcomes, case results, awards, review counts or ratings.** No `Review` or `AggregateRating` schema. Proof comes from depth, cited law, named author and worked examples with invented-for-illustration numbers clearly labelled "Illustration".
4. **No prices, ranges, "from" amounts or discounts** on the site, in ads or in public posts. Packages are named scopes with inclusions only. Fees may appear only in a private proposal sent to someone who asked.
5. **Banned words in public copy:** free, cheap, affordable, lowest, best, top, No. 1, fastest, guaranteed, premium, high-ticket, expert in X years. Position through specificity, not adjectives.
6. **No outbound to people who did not write first:** no cold email, cold SMS, cold WhatsApp, cold calls, scraped or bought lists. Follow-up sequences are for enquirers only, with a stop after the last message.
7. **One office.** Every other city or country is served online from Anna Nagar. A city, locality, pincode or country page needs a real reason to exist and at least 600 words not shared with siblings (doorway rule). New city, country or service pages need owner approval. No pincode pages: fold affluent localities into the city page's text only where a fact supports it.
8. **The web form is retired** (enquiries are WhatsApp only; `src/app/api/leads/route.ts` returns 410). Capture = WhatsApp prefilled message, call, booking link. Where the brief says "lead form fields", give the WhatsApp qualifying questions instead.
9. **Unavailable facts are never invented:** ICAI membership number, firm registration number, year qualified, team size, client counts, review counts.
10. **Outside India the firm prepares; the local CPA or agent files.** US: preparation support for US CPA firms only; the firm does not file US individual returns. Australia: not a TPB-registered agent. UAE: not an FTA tax agent.
11. **Law:** the Income-tax Act, 2025 applies from 1 April 2026 (tax year 2026-27). Use `src/content/blog/income-tax-act-2025-section-mapping.tsx` for section numbers. Never guess a section, form, due date, rate or threshold: verify on incometaxindia.gov.in, incometax.gov.in, cbic-gst.gov.in, gst.gov.in, mca.gov.in, rbi.org.in, indiacode.nic.in, irs.gov or gov.uk, or write it without the number and add [VERIFY].
12. **KPIs:** never present the owner's targets as forecasts. Show today's baseline next to any target.
13. **Style:** no em dashes or en dashes anywhere (use "to" or a hyphen). Plain Indian English. Tables over prose where it helps. No placeholders on anything meant for the site.

## Working rules
- Write only the files your brief names, inside `seo/growth-system-2026-12/`. Touch nothing else.
- Do not run tsc, eslint, next, npm or any build. Do not git commit, push, branch or stash. Other agents work in the same checkout.
- Report back briefly: files written, row counts for the big lists, [VERIFY] count, and every adaptation you made.
