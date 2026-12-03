# Master Marketing Audit, www.neevhr.com

| Item | Value |
|---|---|
| Audit date | 03 Dec 2026 |
| Site | https://www.neevhr.com (repo `marketing-site/`, branch `main`, auto-deploys to the HostingRaja VPS within 2 minutes of a push) |
| Stack | Next.js 16 App Router, React 19, Tailwind v4, Payload CMS 3.89 on Postgres (blog posts and leads), nginx |
| Status | Phases 1 and 2 committed locally (bfcdd7f, df101aa, 8a81b9e, c31da1d), validated on a local production build, pushed to main 03 Dec 2026 (287bf5f..c31da1d) and re-tested live. Phase 3 (5f7f409) pushed and re-tested live 03 Dec 2026. Phase 4 in progress |

## Documents in this folder

| File | Holds |
|---|---|
| MASTER_MARKETING_AUDIT.md | this summary, top 20, plan, approvals |
| [URL_BY_URL_AUDIT.md](URL_BY_URL_AUDIT.md) | every discovered URL with its technical and content status |
| [CONTENT_FACT_CHECK.md](CONTENT_FACT_CHECK.md) | statutory, product, security and company claims with verdicts |
| [PRIORITIZED_FIX_BACKLOG.md](PRIORITIZED_FIX_BACKLOG.md) | the single list of every finding (ID, priority, evidence, fix, acceptance, status) |
| [GEO_AEO_VISIBILITY_PLAN.md](GEO_AEO_VISIBILITY_PLAN.md) | entity, answer and AI-visibility plan and the measurement protocol |
| [ANALYTICS_CONVERSION_AUDIT.md](ANALYTICS_CONVERSION_AUDIT.md) | GA4, consent, events, lead delivery |
| [IMPLEMENTATION_CHANGELOG.md](IMPLEMENTATION_CHANGELOG.md) | every change shipped, with commit and rollback |
| [POST_FIX_VALIDATION.md](POST_FIX_VALIDATION.md) | baseline and re-test evidence |

The older files in `docs/` (SEO-AUDIT.md, SEO-AUDIT-2026-09.md, SEO-FINAL-VALIDATION.md and others) describe September to November 2026 work and are superseded by this folder for open work.

## Method

1. Repository read: routes, data files, components, redirects, robots, sitemap, llms.txt, consent and analytics code, lead API.
2. Live crawl of the sitemap (245), every code route (137 + /tour) and every link found: 260 URLs fetched, all 200.
3. Statutory fact check of about 110 claims against secondary sources; product and security claims checked against `backend/`, `web/`, `mobile/` and `Doc/`.
4. Live analytics test in a browser with consent accepted.
5. Performance and accessibility: unthrottled browser timings, HTML weight analysis, code review. PageSpeed Insights was rate-limited (HTTP 429 on all calls), so there are no Lighthouse scores and no CrUX field data yet.

**Not available to the audit:** Search Console, GA4 Admin, production server logs (SSH refused), AI-assistant sessions for the GEO baseline. Findings that depend on these are marked BLOCKED or HY.

## Overall assessment

The technical base is strong: all URLs return 200, no broken or redirecting internal links, no orphans, unique titles and descriptions, self-canonicals, valid JSON-LD, server-rendered content, honest security page (SOC 2 / ISO not claimed), no testimonials, no em dashes. The real problems are (a) conversion data that cannot be trusted, (b) one wrong calculator and several statutory caveats, (c) claims that run ahead of tested product (devices, Tally, FVU, mobile, "every module" AI), (d) thin legal pages and an unnamed Grievance Officer, and (e) a pricing story that changed on 02 Dec and has not reached the FAQ or the sales collateral.

## Top 20 most consequential findings

| # | ID | Pri | Finding | Type |
|---|---|---|---|---|
| 1 | AN-01 | P0 | `demo_view`, `pricing_view`, `blog_read` are dropped on every direct page load (fired before gtag exists). Reproduced live | Verified bug |
| 2 | AN-02 | P0 | Lead events are `demo_submit`/`quote_submit`; if GA's key event is `generate_lead` or `form_submit`, key events never appear. Needs GA Admin check | Owner check + code |
| 3 | FC-01 | P0 | Bonus calculator ignores "or minimum wage, if higher", understating bonus for nearly every user | Verified bug |
| 4 | AN-03 | P1 | Since the 03 Dec consent banner, GA sees only consenting visitors; leads carry no UTM or landing data, so attribution is lost | Recommendation |
| 5 | AN-04 | P1 | CRM and email delivery failures are only logged; delivery not verified (server access refused) | Blocked |
| 6 | CL-02 | P1 | Home, /faq and /hrms FAQs still say pricing is quote-only; contradicts the ₹1 Core price (also in FAQPage schema) | Verified bug |
| 7 | CL-01 | P1 | Commercials doc (₹60/90/120 PEPM) contradicts the site's 02 Dec pricing | Owner |
| 8 | CR-01 | P1 | ₹1 per employee per day shown with no GST, billing basis or setup fee | Owner |
| 9 | CL-03 | P1 | "From about 500 employees" vs "10 or fewer pay nothing" | Owner |
| 10 | CL-04/05/06 | P1 | eSSL/ZKTeco/Matrix, Tally Prime/Zoho Books and FVU-format 24Q claimed before any device, import or FVU test | Verified overclaim |
| 11 | CL-08 | P1 | Industry pages list the mobile app and field tracking as available; app not in stores | Verified overclaim |
| 12 | CL-09 | P1 | "AI in every module" / "fully AI-enabled" while the site says Disciplinary and POSH have no AI | Owner wording |
| 13 | CL-07 | P1 | "Encryption at rest" heading on /security; only listed fields are encrypted | Verified overclaim |
| 14 | CL-23/24/25 | P1 | EPS/EDLI ₹25,000 stated as law; PF-wage allowance caveat missing; fixed-term gratuity shows ₹0 | Verified |
| 15 | TR-01/02/03 | P1 | /terms is 51 words, /dpdp 60 words, Grievance Officer unnamed | Owner/legal |
| 16 | TR-06 | P1 | Hidden Startup Fame link on home (also preloads a third-party image) and a followed Sell With Boost badge on /industries/healthcare | Owner |
| 17 | CR-04 | P1 | Lead API has a honeypot only, no rate limit; spam reaches CRM and staff inboxes on production | Verified |
| 18 | A11Y-01 | P1 | Focus outline invisible (1:1) on hero and inverse CTAs | Verified |
| 19 | MS-01 | P1 | No CWV field data and no Search Console data to prioritise | Blocked |
| 20 | PF-01 / SEO-02 | P2 | /blog HTML 781 KB (inline SVG covers); 13 glossary pages under 300 words | Verified |

## Implementation plan

Each phase is one or more small commits on `main` after `pnpm build` passes locally. A push deploys production, so each phase is pushed only after the owner approves that phase. Rollback for every phase: `git revert <commit>` and push (the server redeploys the previous state within 2 minutes); no data migrations are involved except where noted.

| Phase | Scope (backlog IDs) | Needs approval | Verification |
|---|---|---|---|
| 1a Tracking | AN-01 (queue stub), AN-02 code (`generate_lead`), AN-05 (`nav_click`), AN-06 (honeypot), AN-03 (UTM and landing captured on the lead; Payload `leads` gets new optional fields, an additive migration) | AN-03 privacy wording; owner marks the key event in GA | Local build: dataLayer shows view events on direct load; one test lead in local Payload shows `generate_lead` once and UTM fields |
| 1b Accuracy | FC-01, FC-02, FC-03, CL-23, CL-24, CL-25, FC-07, FC-09, FC-10, FC-11, FC-12, FC-14, CL-02, CL-04, CL-05, CL-06, CL-07, CL-08, CL-11, CL-13, CL-14, CL-15, CL-16, CL-17, CL-18, CR-02, TR-04, TR-07 | none beyond this plan (wording reduces claims, adds caveats) | Calculator test cases in the backlog; grep shows old wording gone |
| 1c Protection | CR-04 rate limit in the route | none | 6th request in 10 minutes returns 429 locally |
| 2 Technical and a11y | A11Y-01 to A11Y-07, PF-01, PF-02 (with TR-06), PF-04, PF-05, SEO-03, SEO-04, SEO-06, SEO-07 | TR-06 decision | Re-crawl, keyboard pass, HTML size check |
| 3 Commercial pages | CL-01, CL-03, CR-01, CR-03, CR-05, CR-06, ED-01, CL-09, GEO-01, TR-05 | Owner wording for each | Page review on mobile and desktop |
| 4 Content | SEO-01, SEO-02 (glossary depth), FC-08 (CMS post), CL-21 (PDFs), ED-02 to ED-05 | none for glossary depth; PDFs after CL-01 | Word counts, fact-check rules applied |
| 5 GEO/AEO | CL-12, GEO-02, AEO question set, citation assets, baseline run | Owner approves assets and runs (or authorises) the AI baseline | Baseline table recorded |
| 6 QA | full re-crawl, schema validation, Lighthouse with a PSI key, CrUX, keyboard and screen-reader pass, analytics DebugView | PSI key, Search Console access | POST_FIX_VALIDATION.md complete |

Server-side items (PF-03 Brotli, SEO-05 redirect hop, AN-04 logs) need approved server access and are kept separate from site code.

## Decisions requiring owner approval

| # | Decision | Backlog |
|---|---|---|
| 1 | Approve pushing Phase 1 (1a, 1b, 1c) to production `main` | Phase 1 |
| 2 | Confirm in GA4 Admin which event is the key event; approve adding `generate_lead` | AN-02 |
| 3 | Approve storing UTM, landing page and referrer with each lead, and the privacy-policy sentence for it | AN-03 |
| 4 | Approve a read-only server log check (CRM/email failures over 30 days), Brotli and the one-hop redirect in nginx | AN-04, PF-03, SEO-05 |
| 5 | Pricing terms under ₹1: GST, billing on active employees, implementation fee | CR-01 |
| 6 | Reissue the commercials doc to the 02 Dec split | CL-01 |
| 7 | Size positioning line (500 to 5,000+ vs small teams on Core) | CL-03 |
| 8 | AI wording: "AI in most modules, switched on per module" | CL-09 |
| 9 | "India-first" → "built for India" in schema, H1, llms.txt | GEO-01 |
| 10 | Full Terms of Use and DPDP notice text (legal review) | TR-01, TR-02 |
| 11 | Named Grievance Officer and a privacy@ address | TR-03 |
| 12 | Startup Fame and Sell With Boost badges: show visibly with nofollow/sponsored, or remove | TR-06 |
| 13 | LLPIN in footer; founder name on /company | TR-05 |
| 14 | Core CTA "Start with Core" instead of "Get a Core quote" | CR-03 |
| 15 | Growth basis "headcount and entities" (drop "modules") | ED-01 |
| 16 | Search Console access and a PageSpeed API key for baselines | MS-01 |
| 17 | Where this audit lives: the HRMS CLAUDE.md says open findings go only in `Doc/PENDING-ITEMS.md`. This folder was created because the audit brief asked for these files. Choose: keep here, or move the open P0/P1 items into PENDING-ITEMS and keep this folder as evidence | process |
