# GEO and AEO Visibility Plan, NeevHR

Written 03 Dec 2026. Nothing here guarantees that an AI assistant or search engine will mention or cite NeevHR. The goal is to make NeevHR easy to identify, verify and quote accurately, and to measure whether that changes over time.

## 1. Current state

| Area | State | Gap / backlog |
|---|---|---|
| Crawler access | robots.txt allows Googlebot, Bingbot, Google-Extended, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Applebot; GPTBot (training) blocked by owner decision 03 Nov 2026 | none |
| Server-rendered content | every template renders its main content in HTML | none |
| llms.txt | Fact sheet listing every non-blog URL, statutory citations (S.O. 5109(E), S.O. 6339(E)), honest caveats | "every module" AI wording (CL-09, owner); GEO-02 and CL-13 fixed |
| Entity data | Organization schema with legal name, address, phone, sameAs (LinkedIn, Instagram, YouTube, X) | no LLPIN, no named founder (TR-05); "India-first" vs India-only (GEO-01) |
| Answer passages | 348 FAQ answers on 101 pages, all visible; calculators with worked examples; state guides | 13 thin glossary pages (SEO-02); some statutory answers missing caveats (fact check) |
| Evidence | Statutory guides with dates; no original data, no customer proof | original research opportunity (section 4) |
| External references | Startup Fame, Sell With Boost listings; review-site kit in `docs/review-site-listing-kit.md` | listings on G2, Capterra, SoftwareSuggest, Techjockey not yet confirmed |

## 2. Entity clarity rules

1. One description everywhere: "NeevHR is HRMS and payroll software built for growing Indian companies, from 10 to 5,000+ employees, from NeevHR Technologies LLP, Ahmedabad." Use it in schema, llms.txt, /company, footer and every external listing (size band decided 03 Dec 2026, CL-03; "India-first" wording still pending GEO-01).
2. Same name, address, phone and URL on every listing (NAP consistency).
3. Each statutory answer stands alone when quoted: law, threshold, effective date, exception in the same paragraph.
4. Every page that states a statutory figure shows "Reviewed on DD MMM YYYY" (most already do).

## 3. AEO question set (real buyer and payroll questions)

Build or strengthen one clear answer per question on the page that already owns the topic. No new doorway pages.

| Question | Owning page | Action |
|---|---|---|
| What is the PF wage ceiling in 2026? | /pf-wage-ceiling-25000 | S.O. 5109(E) cited on the guide; llms.txt cites and links it (CL-12, Phase 5) |
| Is EPS calculated on ₹25,000 now? | /pf-wage-ceiling-25000 | Keep the "how NeevHR applies it" framing |
| How is statutory bonus calculated under the Code on Wages? | /tools/bonus-calculator | Fix FC-01, FC-02, FC-03 |
| Gratuity for fixed-term employees | /tools/gratuity-calculator | FC-06 / CL-25 |
| Form 16 vs Form 130, Form 24Q vs Form 138 | /income-tax-act-2025-payroll-changes | Mapping table already present; product pages and FAQ now name both (Phase 5) |
| What does an HRMS cost in India per employee? | /pricing | Answer with Core price and terms (CR-01) |
| Which HRMS is good for 500 to 5,000 employees in India? | /best-hrms-for-mid-sized-business | Criteria table, no competitor claims |
| How long does HRMS implementation take? | /hrms-implementation | Factor-based answer (no week promise) |
| Is NeevHR DPDP compliant? | /dpdp, /security | Factual controls list; never "compliant" (TR-02) |
| Does NeevHR work with biometric devices? | /features/attendance | ADMS answer after CL-04 |

## 4. Citation-worthy assets (Phase 5, owner to approve)

1. **State PT and LWF table 2026-27**, one page, sourced per state, reviewed monthly. Already mostly in `lib/states.ts`; publish as a single table with sources.
2. **Labour Codes payroll impact tracker**: dated log of notifications that change payroll (ceilings, wage definition, forms).
3. **Annual compliance calendar** (exists, add .ics, already served).
Each needs an owner-named reviewer (TR-05) to carry expert credibility.

## 5. Measurement baseline (repeatable)

**Prompts (neutral, no brand name in 1 to 8):**

1. Best HRMS software in India for a 1,000-employee company
2. Payroll software in India that handles PF, ESI, PT and LWF
3. HRMS for manufacturing companies in India with biometric attendance
4. Alternatives to Keka and greytHR for mid-sized companies
5. What is the PF wage ceiling in India in 2026
6. How to calculate statutory bonus in India under the Code on Wages
7. HRMS with DPDP Act controls for Indian companies
8. HRMS pricing per employee in India
9. What is NeevHR
10. Is NeevHR good for payroll compliance

**Engines:** ChatGPT (search on), Gemini, Perplexity, Google AI Overviews / AI Mode, Microsoft Copilot.

**Record per prompt and engine:** date, logged-out or fresh session, location India, whether NeevHR is mentioned (Y/N), position in list, URL cited, competitors named, any wrong statement about NeevHR.

**Cadence:** baseline once, then monthly on the first working day. Store results as a dated table appended to this file. Compare only like-for-like runs; answers vary run to run, so run each prompt twice and record both.

**Baseline status:** NOT RUN. These engines need a signed-in browser session and the audit had no approved access. The owner, or a session with approval to use the browser on those sites, runs the first baseline.

## 6. What not to do

No fake FAQs, no FAQ schema for questions not on the page, no Review or AggregateRating markup without real reviews, no mass-generated city or "best X" pages, no claims of being "recommended by AI".
