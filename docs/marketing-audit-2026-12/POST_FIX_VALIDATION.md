# Post-Fix Validation, www.neevhr.com

Baseline recorded 03 Dec 2026 before any fix. A backlog item is DONE only when its row here shows a passing re-test with evidence.

## 1. Baseline

| Measure | Baseline (03 Dec 2026) | Source | Notes |
|---|---|---|---|
| URLs fetched / non-200 | 260 / 0 | crawl | |
| Broken links / internal redirects / orphans | 0 / 0 / 0 | crawl | |
| Duplicate titles / descriptions | 0 / 0 | crawl | |
| Pages with H1 ≠ 1 (indexable) | 0 | crawl | /tour has 2, noindex |
| JSON-LD parse errors | 0 | crawl | FAQPage on 101 pages |
| Thin pages (<300 words, non-blog) | 7 static + 13 glossary | crawl | |
| Home HTML | 439 KB raw / 71 KB gzip | curl | 225 KB RSC payload |
| /blog HTML | 781 KB raw / 59 KB gzip | curl | |
| Home LCP, unthrottled, mobile 375 | 740 ms | browser PerformanceObserver | not a Lighthouse figure |
| /pricing LCP, unthrottled, mobile | 1,100 ms; 5,999 DOM nodes | browser | |
| /demo LCP, unthrottled, mobile | 1,396 ms | browser | |
| CLS (home, desktop, 10 s) | 0.026 | browser | AiChatDemo loop |
| Lighthouse mobile scores | NOT MEASURED at baseline; 03 Dec 2026 after fixes (PSI web, Lighthouse 13.6, Moto G Power, slow 4G), Perf / A11y / BP / SEO: / 99/93/100/100, /pricing 100/93/100/92, /demo 100/100/100/100, /payroll 99/96/100/100, /blog 100/100/100/100, /hrms 98/96/100/100, /tools/pf-calculator 99/100/100/100, /glossary/net-salary 100/100/100/100, /features/attendance 99/97/100/100 | PSI web UI | LCP 1.1 to 2.3 s, TBT 0 to 50 ms, CLS 0 on all; A11y and SEO gaps fixed in 3ab06b4 (not yet re-measured live) |
| CrUX field LCP / INP / CLS | No data (03 Dec 2026) | PSI web UI | site is below the CrUX traffic threshold |
| TTFB (from audit machine) | median 0.33 s, p90 0.40 s | crawl | India TTFB unknown |
| Compression | gzip only | curl | |
| GA: view events on direct load | missing | browser dataLayer | AN-01 |
| GA: key event received | UNKNOWN | needs GA Admin | AN-02 |
| Leads: Payload vs CRM count, last 30 days | UNKNOWN | needs server/admin access | AN-04 |
| Search Console: impressions, clicks, positions 4 to 20 | NOT AVAILABLE | needs access | MS-01 |
| AI visibility baseline | NOT RUN | see GEO_AEO_VISIBILITY_PLAN.md §5 | |

## 2. Re-test log

| # | Date | Backlog ID | Test | Result | Evidence |
|---|---|---|---|---|---|
| 1 | 03 Dec 2026 | AN-01 | Local production build (dummy GA ID G-LOCALTEST0), consent accepted, direct load of /demo and /pricing | PASS | dataLayer order: consent, js, config, `demo_view`, page_view; /pricing: `pricing_view`, page_view |
| 2 | 03 Dec 2026 | AN-05 | Click header "Payroll", then header "Book a Demo" | PASS | `nav_click` (nav_location header), then `cta_click` (cta_location header) |
| 3 | 03 Dec 2026 | AN-02 | Submit /demo form once on the local build (local Postgres, no CRM URL, no email keys) | PASS | exactly one `generate_lead` {lead_type demo, form_location page, company_size_band "500 - 1,000", requirement "Complete HRMS"}; no name, email, phone or company; thank-you shown |
| 4 | 03 Dec 2026 | AN-06 | POST with `company_website` filled | PASS | `{"ok":true,"ignored":true}` |
| 5 | 03 Dec 2026 | CR-04 | 7 POSTs with X-Real-IP 198.51.100.7, then another IP, then no IP header | PASS | requests 1 to 5: 200; 6 and 7: 429; other IP 200; no header 200 |
| 6 | 03 Dec 2026 | build | `pnpm build` and eslint on changed files | PASS | build exit 0 twice (dummy and real env); eslint clean; 0 em dashes added |
| 7 | 03 Dec 2026 | FC-01 | Bonus calculator, ₹18,000, 8.33%, 12 months | PASS | no minimum wage: ₹6,997 with floor note; minimum wage ₹12,000: ₹11,995, ceiling row "₹12,000 (minimum wage)" |
| 8 | 03 Dec 2026 | CL-25 | Gratuity calculator, fixed-term, ₹30,000, 1 year | PASS | ₹17,308 payable |
| 9 | 03 Dec 2026 | CL-25 | F&F calculator, fixed-term, basic ₹30,000, 1 year 2 months | PASS | gratuity row "Gratuity (1 yr)" counted in net |
| 10 | 03 Dec 2026 | CL-02 | Home page HTML and FAQPage JSON-LD | PASS | "prepare a quote for your team" absent; new Core price answer present in page and JSON-LD; hero "every single cycle" absent |
| 11 | 03 Dec 2026 | A11Y-01 | Keyboard Tab to CTAs in the home hero (`bg-[#15147b]`) and a `bg-brand` section | PASS | `:focus-visible` true; outline 2px solid rgb(255,255,255) on rgb(21,20,123), about 14.8:1 |
| 12 | 03 Dec 2026 | A11Y-03, CR-06 | Submit /demo with empty fields and email "not-an-email" | PASS | 4 fields aria-invalid with linked messages; focus on Full name; required legend and Privacy Policy link present; no lead event fired |
| 13 | 03 Dec 2026 | A11Y-04 | Mobile 375 px: open menu, open Features, press Escape | PASS | aria-expanded true on menu and Features, aria-controls resolves, "+" aria-hidden; Escape closes and focus returns to "Open menu" |
| 14 | 03 Dec 2026 | A11Y-05 | Desktop: Enter on Features, Tab into menu, Escape | PASS | first module button aria-pressed true; Escape closes and focus returns to Features |
| 15 | 03 Dec 2026 | A11Y-06, A11Y-07 | Footer "Cookie settings" by keyboard, then Escape | PASS | focus moves to "Accept analytics"; policy link underlined; Escape closes and focus returns to "Cookie settings" |
| 16 | 03 Dec 2026 | A11Y-02 | Field focus ring class | PASS (code) | ring-brand/60, about 4.7:1 on white (calculated) |
| 17 | 03 Dec 2026 | build | `pnpm build`, eslint on changed files | PASS | exit 0; 0 em dashes added |
| 18 | 03 Dec 2026 | PF-01 | /blog HTML size, local, 110 posts (live has 108) | PARTIAL | 448,537 bytes (baseline 781 KB live); 1 symbol per category, 110 `<use>`; covers render with gradients (screenshot) |
| 19 | 03 Dec 2026 | PF-04 | /tour images | PARTIAL | 14 WebP, 805 KB loaded (was 2.5 MB JPG); aspect ratio kept (491 x 310 rendered) |
| 20 | 03 Dec 2026 | SEO-06 | GET /tour/index.html | PASS | 308 to /tour; /tour 200 |
| 21 | 03 Dec 2026 | SEO-03, 04, 07 | Titles of /privacy, /terms, /cookies, 3 glossary terms, /pf-wage-ceiling-25000 | PASS | all 60 characters or less; glossary F&F, EPS, VPF now end in " \| NeevHR" |
| 22 | 03 Dec 2026 | deploy | Poll home page for new wording after push 287bf5f..c31da1d | PASS | live after about 3 minutes |
| 23 | 03 Dec 2026 | AN-01 | Live: direct load of /demo, consent accepted | PASS | dataLayer config then `demo_view`; GA request `g/collect ... en=demo_view` |
| 24 | 03 Dec 2026 | AN-05 | Live: header "Payroll" click | PASS | `nav_click` with nav_location header |
| 25 | 03 Dec 2026 | AN-06, CR-04 | Live: 6 honeypot POSTs from the audit machine | PASS | `{"ok":true,"ignored":true}`; requests 1 to 5: 200, 6: 429 (nginx passes the client IP) |
| 26 | 03 Dec 2026 | FC-01, CL-25 | Live: bonus and gratuity calculators | PASS | bonus ₹6,997 without and ₹11,995 with ₹12,000 minimum wage; fixed-term gratuity ₹17,308 |
| 27 | 03 Dec 2026 | A11Y-01, A11Y-03, CR-06 | Live: Tab to hero "Book a Demo"; empty /demo submit | PASS | white 2px outline, focus-visible true; 4 linked field errors, focus on Full name, privacy link, no lead event |
| 28 | 03 Dec 2026 | CL-02, SEO-04, 06, 07, PF-01, PF-04 | Live curl | PASS / PARTIAL | old quote FAQ gone, new answer in FAQPage JSON-LD; titles as in row 21; /tour/index.html 308; 14 WebP; /blog 442,851 bytes (partial) |
| 29 | 03 Dec 2026 | wording | Live grep of 20 wording fixes (CL-04 to CL-18, CL-23, CL-24, FC-07 to FC-12, TR-04, TR-07) | PASS | new text present, old text absent on each page; mobile caveat on /industries/logistics, /hospitality, /retail-qsr |
| 30 | 03 Dec 2026 | CL-11 | Live /faq | FAIL, fixed in Phase 3 | /faq "Where is data hosted?" still unqualified (a second FAQ list the audit missed) |
| 31 | 03 Dec 2026 | CL-03, CR-03, ED-01, CR-05, CL-11 | Local production build: 6 pages grepped; /demo?edition=core test submit (local DB) | PASS | 0 "from about 500" left, "10 to 5,000+" present; "Start with Core" links /demo?edition=core; Growth note "headcount and entities"; form prefilled "Core edition", `generate_lead` edition Core; thank-you shows brochure, /security, /pricing links; /faq hosting answer updated |
| 32 | 03 Dec 2026 | CL-03, CR-03, ED-01, CL-11 | Live curl after deploy of 5f7f409 | PASS | 0 "from about 500" on 6 pages; "10 to 5,000+" on /hrms; "Start with Core" to /demo?edition=core; Growth note; /faq hosting answer. CR-05 thank-you is client-side, same code as the local test |
| 33 | 03 Dec 2026 | SEO-01, SEO-02, ED-02 to ED-05 | Local production build (dummy GA ID), curl of 13 glossary pages, /industries, /tools, /compare, sitemap | PASS | Glossary 356 to 448 words each, "Common questions" section and one FAQPage JSON-LD on all 13; /industries "Industry questions" and /tools "How to use these calculators" with FAQPage; /compare dated 03 Dec 2026; 0 "Book a Demo", 0 em dashes; sitemap lastmod 2026-12-03 for changed pages; build and lint clean |
| 34 | 03 Dec 2026 | SEO-01, SEO-02, ED-02 to ED-05 | Live curl after deploy of 9d612fb | PASS | 13 glossary pages 356 to 448 words, "Common questions" section and one FAQPage each; /industries and /tools FAQPage present; /compare dated 03 Dec 2026; 0 "Book a Demo" on the three hubs; sitemap lastmod 2026-12-03 |
| 35 | 03 Dec 2026 | GEO-02, CL-12, FC-14 | Local production build (dummy GA ID), curl of /llms.txt, /tools/esi-calculator, /payroll, /india-payroll, /faq, / | PASS | llms.txt cites S.O. 5109(E) and S.O. 6339(E), names Form 130 / 138, Growth on headcount and entities, no unresolved template text, 0 non-blog sitemap URLs missing; ESI tool shows the S.O. 6339(E) sentence and eGazette source; Form 130 / 138 titles and FAQ (with FAQPage) on /payroll, /india-payroll, /faq; home shows "from 17 Sep 2026" and "Form 138 (24Q) and Form 130 (16)"; build and lint clean, 0 em dashes |
| 36 | 03 Dec 2026 | GEO-02, CL-12, FC-14 | Live curl after deploy of 905fc06 | PASS | llms.txt has both S.O. citations, Form 130, Hubs and Policies, Growth on headcount and entities, no unresolved template text, 0 non-blog sitemap URLs missing; ESI tool eGazette source; Form 130 / 138 with earlier names on /payroll, /india-payroll, /faq; home PF date and form names |
| 37 | 03 Dec 2026 | GEO-01, CL-09 | Local production build, grep, screenshots of / (desktop and 375 px) and /og.png | PASS | 0 "India-first", 0 "fully AI", 0 "AI inside each/every module" in app, components, lib; H1 reads "HRMS & Payroll Software Built for India"; hero AI line fits at 375 px; OG title wraps to two lines cleanly; build and lint clean, 0 em dashes. CMS seed article what-is-hrms-software still says India-first (CMS item) |
| 38 | 03 Dec 2026 | GEO-01, CL-09 | Live curl after deploy of 65bcd9b: /, /pricing, /company, /hrms, /features/ai-assistant, /demo, /contact, /compare, /faq, /llms.txt, /og.png | PASS | 0 "India-first", 0 "fully AI", 0 "AI inside each/every module" on all 10; "built for India" present on each; og.png 200 |
| 39 | 03 Dec 2026 | Phase 6 QA | Live re-crawl (260 URLs), validator.schema.org (6 URLs), Rich Results Test (/), PSI mobile (10 URLs), local keyboard, 375 px, analytics, lead and calculator tests | PASS with fixes | Crawl clean (0 non-200, 0 broken, 0 redirects, 0 JSON-LD errors, every FAQ answer visible, 117 FAQPage pages); fixes committed in 3ab06b4 for the schema warning, Organization image, list markup, ARIA on table marks, "Learn more" link text, contrast in product visuals and the AI credits flow, Core CTA in compare table and finder. Thin pages left: /terms 51, /dpdp 60, /contact 106, /demo 253, /company 273 words (TR-01, TR-02, TR-05) |
| 40 | 03 Dec 2026 | Phase 6 QA fixes | Live curl and PSI mobile after deploy of 3ab06b4 | PASS (1 follow-up) | Live: countriesSupported, Organization image, "NeevHR and the DPDP Act" link, 2 "Start with Core", 280 role=img marks, 111 "Learn more about" links, no slate-400 on /payroll. PSI: / 99/100/100/100 with no failing audits (was 93 a11y); /pricing 100/96/100/100 (SEO 92 to 100), last contrast item on the AI credits highlighted row fixed in 58b3032 (pushed 03 Dec 2026; one-class change, not re-measured) |
| 41 | 03 Dec 2026 | SEO-09, SEO-01, FC-08, SEO-03 | Local production build (port 3101), curl and browser | PASS (local only) | /og/pricing, tools, glossary, blog, tool-pf-calculator, glossary-pf return 200 image/png; unknown key 404; og:image tags point to the cards; /terms 566, /dpdp 641, /company 498 words; eslint clean; no em dash in the diff. Live re-test after push; blog fixes need the CMS seed script |
| | after deploy | AN-02 | Owner: one test submit with `?debug_ga=true`, confirm one `generate_lead` in DebugView and mark it as key event | PENDING (owner) | |

## 3. Phase 6 regression checklist

- [x] `pnpm build` passes in `marketing-site/` (Phase 1, 03 Dec 2026)
- [x] Full re-crawl: 0 non-200, 0 broken links, 0 internal redirects, sitemap matches routes (03 Dec 2026, 260 URLs, row 39)
- [x] Titles/descriptions unique; one H1 per indexable page (the only "duplicate" is / with and without the trailing slash, same page)
- [x] JSON-LD validated: validator.schema.org 0 errors on all six; 1 warning (areaServed on SoftwareApplication) fixed in 3ab06b4; Rich Results Test on / 3 valid items, optional gaps only (offers: SEO-08 blocked; aggregateRating: never without real reviews; Organization image: fixed)
- [x] Lighthouse mobile for 10 URLs via PSI web (scores in baseline table); CrUX no data
- [x] Keyboard pass (local, 03 Dec 2026): header menu Enter/Escape with focus return, mobile menu Escape with focus return, /demo first-error focus; popup and cookie banner passed in Phase 2 (rows 11 to 17)
- [ ] Screen reader pass (VoiceOver) on /demo form errors: NOT RUN (needs a person with VoiceOver); markup checked: aria-invalid and aria-describedby on all four required fields
- [x] Mobile 375 px: home, /pricing, /demo, bonus calculator, no horizontal scroll
- [x] Analytics (local, dummy GA ID): consent off = 0 Google requests; consent on = pricing_view and page_view on direct load; one test lead = exactly one `generate_lead`; no personal data in any event; calculators send only the tool name
- [ ] Lead: test submission saved in local Payload (leads id 6). CRM and notification inbox NOT tested: not configured locally by design; needs a staging test
- [x] Calculator test cases pass: bonus with minimum wage ₹12,000 = ₹11,995; gratuity permanent 2 yrs = ₹0 with note, fixed-term 2 yrs = ₹69,231, ₹3,00,000 x 20 yrs capped at ₹20,00,000
