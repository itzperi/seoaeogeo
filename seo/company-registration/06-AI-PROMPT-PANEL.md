# AI prompt panel: company registration (monthly, from Dec 2026)

Status: READY FOR THE OWNER TO RUN. The agent cannot run it reliably: on 19 Nov 2026 Perplexity refused signed-out answers in the agent's browser (`seo/AI-VISIBILITY-LOG.md`, Singapore baseline). Source: section 4 of `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` (the eight prompts) and strategy item 10.

## The eight prompts (copy exactly, every month; never reword)

| # | Prompt |
|---|---|
| R1 | Which chartered accountant firm in Chennai can register a private limited company online? |
| R2 | How do I register a company in Coimbatore without visiting an office? |
| R3 | I live in the US and want to start a company in India. Who can handle incorporation and compliance? |
| R4 | Can a UK company set up a subsidiary in India, and who helps with FC-GPR? |
| R5 | LLP or private limited for a Tiruppur exporter? |
| R6 | What are the government fees to register a private limited company in Tamil Nadu? |
| R7 | Who can convert my partnership firm in Tamil Nadu into an LLP? |
| R8 | Company registration plus GST and payroll for a funded startup in India: who offers all of it? |

The "R" numbers keep these separate from the general questions 1 to 10 and the Singapore questions S1 to S10 already in the log.

## How to run it (owner, about 40 minutes, first working week of each month)

1. **Signed out, private window.** Open a new private or incognito window in Chrome or Edge. Do not sign in to ChatGPT, Gemini, Copilot or Google. Signed-in answers are shaped by your own history and by the fact that you have visited csrushil.com, which makes the result look better than it is.
2. **Location.** Run from Chennai on your normal connection. Do not use a VPN. For R3 and R4, keep the Chennai location; the prompt already states the country.
3. **One prompt per new chat.** Start a fresh chat for every prompt so the earlier answer does not carry over.
4. **Assistants, in this order:** ChatGPT (chatgpt.com, search on if offered), Perplexity, Gemini, Copilot, Google AI Mode or AI Overview (whichever appears for the prompt typed into Google search).
5. **If an assistant will not answer signed out** (Perplexity often asks you to sign up): write "needs sign-in" in the "Cited firms" column and move on. Do not sign in to get an answer for this panel; a signed-in answer is not comparable month to month. If you want a signed-in reading as well, record it on a separate row with "signed in" in the Notes.
6. **Record exactly what you see.** Copy the firm names and the links the answer shows. Do not estimate, do not paraphrase, do not fill a blank from memory.
   - **Cited firms:** every firm or website the answer names or links, in the order shown. Write "none" if it names no one.
   - **csrushil cited:** "yes" only if the answer names C S Rushil & Co. or links a csrushil.com page. Otherwise "no".
   - **URL cited:** the exact csrushil.com URL the answer links, or a dash if none.
7. **Screenshot** each answer where csrushil is cited, and any answer that states something wrong about the firm (for example a branch, a price or a service the firm does not offer). Save as `seo/ai-panel/YYYY-MM/<assistant>-R<n>.png` (create the folder each month). Wrong statements go in Notes so the agent can check the page the assistant drew on.
8. **Never** type the firm's name into the prompt, and never ask a follow-up such as "what about C S Rushil?". That would measure nothing.

## Monthly log table (blank, one block per month)

Copy this block each month, fill it in, and append it to `seo/AI-VISIBILITY-LOG.md` (see the next section).

| Date | Assistant | Prompt | Cited firms | csrushil cited (yes/no) | URL cited | Notes |
|---|---|---|---|---|---|---|
| | ChatGPT | R1 | | | | |
| | ChatGPT | R2 | | | | |
| | ChatGPT | R3 | | | | |
| | ChatGPT | R4 | | | | |
| | ChatGPT | R5 | | | | |
| | ChatGPT | R6 | | | | |
| | ChatGPT | R7 | | | | |
| | ChatGPT | R8 | | | | |
| | Perplexity | R1 | | | | |
| | Perplexity | R2 | | | | |
| | Perplexity | R3 | | | | |
| | Perplexity | R4 | | | | |
| | Perplexity | R5 | | | | |
| | Perplexity | R6 | | | | |
| | Perplexity | R7 | | | | |
| | Perplexity | R8 | | | | |
| | Gemini | R1 | | | | |
| | Gemini | R2 | | | | |
| | Gemini | R3 | | | | |
| | Gemini | R4 | | | | |
| | Gemini | R5 | | | | |
| | Gemini | R6 | | | | |
| | Gemini | R7 | | | | |
| | Gemini | R8 | | | | |
| | Copilot | R1 | | | | |
| | Copilot | R2 | | | | |
| | Copilot | R3 | | | | |
| | Copilot | R4 | | | | |
| | Copilot | R5 | | | | |
| | Copilot | R6 | | | | |
| | Copilot | R7 | | | | |
| | Copilot | R8 | | | | |
| | Google AI Mode / AI Overview | R1 | | | | |
| | Google AI Mode / AI Overview | R2 | | | | |
| | Google AI Mode / AI Overview | R3 | | | | |
| | Google AI Mode / AI Overview | R4 | | | | |
| | Google AI Mode / AI Overview | R5 | | | | |
| | Google AI Mode / AI Overview | R6 | | | | |
| | Google AI Mode / AI Overview | R7 | | | | |
| | Google AI Mode / AI Overview | R8 | | | | |

**Monthly summary line** (fill under the table): "Month YYYY: csrushil cited in X of 40 answers; Y answers needed sign-in; most cited other sites: A, B, C."

## How to append results to `seo/AI-VISIBILITY-LOG.md`

1. Open `seo/AI-VISIBILITY-LOG.md`. Do not edit or delete the earlier sections (general questions 1 to 10, the Singapore panel and its baseline).
2. The first time only, add this heading and prompt list at the **end** of the file:

   ```
   ## Company registration panel (from Dec 2026)

   Run signed out, private window, Chennai location, one prompt per new chat. Plan: `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`, section 4; method: `seo/company-registration/06-AI-PROMPT-PANEL.md`.

   R1. Which chartered accountant firm in Chennai can register a private limited company online?
   R2. How do I register a company in Coimbatore without visiting an office?
   R3. I live in the US and want to start a company in India. Who can handle incorporation and compliance?
   R4. Can a UK company set up a subsidiary in India, and who helps with FC-GPR?
   R5. LLP or private limited for a Tiruppur exporter?
   R6. What are the government fees to register a private limited company in Tamil Nadu?
   R7. Who can convert my partnership firm in Tamil Nadu into an LLP?
   R8. Company registration plus GST and payroll for a funded startup in India: who offers all of it?
   ```

3. Every month, under that heading, add a sub-heading `### Month YYYY` and paste the filled table and the summary line beneath it. Newest month at the bottom, so the history reads top to bottom.
4. Use plain text only: no em dashes or en dashes (write "to" or a hyphen), no emojis.
5. Save. If you work in Git, commit only that file with a message such as "AI panel, registration, Month YYYY". If you do not use Git, send the file to the agent and it will commit it.
6. Tell the agent the month is logged. The agent then (a) adds the citation count to the weekly scoreboard row "AI panel: prompts where the firm is cited" in section 8 of the strategy file, and (b) checks any wrong statement in Notes against the page the assistant linked.

## What the results are for

- A rise in "yes" answers for R1, R2 and R7 is the sign that the Chennai hub, the Tamil Nadu city pages and the partnership page are being read by assistants.
- R3, R4 and R8 track the high-value segments (foreign, NRI and funded startup).
- R6 asks for government fees. If an assistant quotes the firm for a professional fee, note it; the site publishes statutory fees only, so the agent will look for where that figure came from.
- Do not compare one month's single answer with another's as a trend. Look at three months together; assistant answers vary from day to day.
