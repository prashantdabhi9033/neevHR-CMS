# URL-by-URL Audit, www.neevhr.com

Crawled 03 Dec 2026 (read-only crawl of the sitemap, every code route and every link found on those pages). Raw per-URL data: title and description lengths, H1 count, words inside `<main>`, inbound internal links, JSON-LD types. Issue IDs point to [PRIORITIZED_FIX_BACKLOG.md](PRIORITIZED_FIX_BACKLOG.md).

## Inventory by source

| Source | Count | Notes |
|---|---|---|
| sitemap.xml | 245 | 137 code routes + 108 blog posts, all www, no duplicates |
| Code routes (app/(frontend)) | 137 HTML routes + /tour | every code route is in the sitemap except /tour (noindex by design) |
| Found only by crawling | 1 | /payroll-compliance-calendar-2026-27/calendar.ics (200, text/calendar) |
| Query-parameter URLs | 4 | /demo?intent=quote[&edition=...], canonical to /demo (correct) |
| Assets checked | 8 | /llms.txt, /og.png, /manifest.webmanifest, /robots.txt, /BingSiteAuth.xml, 3 PDFs in /downloads |
| Unique HTML pages audited | 259 | all returned 200; 0 broken links, 0 internal links that redirect, 0 orphans, max crawl depth 2 |

Pages by template: Blog post 108, Calculator 14, Feature 42, Glossary term 22, Industry 10, State guide 11, Static 52. Pages with at least one open issue: 103.

## Site-wide technical status (applies to every row)

| Check | Result |
|---|---|
| Status codes | all 200; 404 page is noindex |
| Canonical | self-referencing on every sitemap URL; og:url matches |
| Titles / descriptions | 0 duplicates; descriptions 70 to 160 chars on every page |
| H1 | exactly one on every indexable page (/tour has 2, it is noindex) |
| Meta robots | index, follow on every sitemap URL; /tour noindex, follow |
| JSON-LD | 0 parse errors; FAQPage on 101 pages (348 questions, all visible on page); no Review / AggregateRating / Product |
| Rendering | main content present in server HTML on every template |
| Host / slash normalisation | http and apex 1 hop; trailing slash 308; combined variants 2 hops (SEO-05) |
| Images | 0 missing alt; 22 next/image screenshots without width/height attributes (rendered with `fill`, CLS not measured) |

## Per-URL table

Columns: path, template, HTTP status, title length, description length, H1 count, words in main, inbound internal links, structured data types, status, issue IDs. "OK" means no open issue found in this audit, not that the page cannot be improved.

| Path | Template | Status | Title | Desc | H1 | Words | Inbound | Schema | Audit status | Issues |
|---|---|---|---|---|---|---|---|---|---|---|
| /blog/360-degree-feedback | Blog post | 200 | 59 | 158 | 1 | 1838 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/absenteeism-rate-bradford-factor | Blog post | 200 | 59 | 151 | 1 | 1957 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/ai-in-hr-india-use-cases | Blog post | 200 | 62 | 146 | 1 | 2560 | 4 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/applicant-tracking-system-guide | Blog post | 200 | 59 | 154 | 1 | 2219 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/apprentices-act-apprentice-hiring | Blog post | 200 | 62 | 154 | 1 | 2003 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/attendance-and-overtime-rules-in-india | Blog post | 200 | 57 | 148 | 1 | 922 | 18 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/bell-curve-performance-appraisal | Blog post | 200 | 64 | 156 | 1 | 2012 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/biometric-attendance-integration | Blog post | 200 | 63 | 156 | 1 | 2285 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/campus-hiring-freshers | Blog post | 200 | 59 | 156 | 1 | 2180 | 6 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/cloud-hrms-vs-on-premise | Blog post | 200 | 58 | 157 | 1 | 2134 | 3 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/comp-off-policy | Blog post | 200 | 60 | 158 | 1 | 2238 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/contract-labour-compliance-principal-employer | Blog post | 200 | 60 | 152 | 1 | 2283 | 17 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/disciplinary-action-domestic-enquiry | Blog post | 200 | 58 | 157 | 1 | 2346 | 17 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/dpdp-act-2023-for-hr-teams | Blog post | 200 | 52 | 139 | 1 | 1023 | 35 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/ecr-explained | Blog post | 200 | 58 | 156 | 1 | 1806 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | FC-04 |
| /blog/employee-attrition-rate | Blog post | 200 | 64 | 160 | 1 | 1881 | 17 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/employee-background-verification-india | Blog post | 200 | 62 | 158 | 1 | 1936 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/employee-engagement-survey-questions | Blog post | 200 | 64 | 160 | 1 | 2340 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/employee-handbook-hr-policies-india | Blog post | 200 | 59 | 155 | 1 | 2068 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/employee-offboarding-checklist | Blog post | 200 | 63 | 155 | 1 | 2446 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/employee-onboarding-checklist | Blog post | 200 | 59 | 159 | 1 | 1868 | 12 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/employee-referral-programme | Blog post | 200 | 57 | 158 | 1 | 2212 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/employee-vs-employer-pf-contribution | Blog post | 200 | 62 | 149 | 1 | 2000 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/enps-employee-net-promoter-score | Blog post | 200 | 61 | 160 | 1 | 1838 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/epf-explained-contribution-uan-withdrawal | Blog post | 200 | 61 | 149 | 1 | 2555 | 21 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/epf-scheme-2026-changes-for-employers | Blog post | 200 | 64 | 159 | 1 | 2400 | 5 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/esi-eligibility | Blog post | 200 | 64 | 157 | 1 | 1969 | 18 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/esop-taxation-employees | Blog post | 200 | 59 | 158 | 1 | 2165 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/exit-interview-questions | Blog post | 200 | 64 | 157 | 1 | 2042 | 7 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/expense-reimbursement-policy | Blog post | 200 | 65 | 159 | 1 | 2138 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/fixed-term-employment-labour-codes | Blog post | 200 | 57 | 153 | 1 | 2333 | 14 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/flexible-benefit-plan-india | Blog post | 200 | 64 | 153 | 1 | 2230 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/form-16-explained | Blog post | 200 | 65 | 156 | 1 | 977 | 15 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/form-24q-explained | Blog post | 200 | 64 | 154 | 1 | 2142 | 14 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/four-day-work-week-india-labour-codes | Blog post | 200 | 61 | 156 | 1 | 2485 | 4 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/four-labour-codes-summary | Blog post | 200 | 59 | 155 | 1 | 2231 | 12 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/full-and-final-settlement-explained | Blog post | 200 | 52 | 136 | 1 | 883 | 31 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/geo-fencing-attendance-field-staff | Blog post | 200 | 57 | 156 | 1 | 1857 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/gig-platform-workers-social-security | Blog post | 200 | 61 | 157 | 1 | 2005 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/gratuity-in-india-eligibility-formula-tax | Blog post | 200 | 64 | 153 | 1 | 1176 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/grievance-redressal-committee | Blog post | 200 | 57 | 153 | 1 | 1785 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/holiday-list-policy-india | Blog post | 200 | 59 | 158 | 1 | 2117 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/hr-audit-checklist-india | Blog post | 200 | 65 | 160 | 1 | 2353 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/hr-helpdesk-employee-query-management | Blog post | 200 | 61 | 156 | 1 | 2217 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/hr-metrics-and-kpis | Blog post | 200 | 62 | 158 | 1 | 1994 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/hr-records-retention-india | Blog post | 200 | 64 | 156 | 1 | 2412 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/hra-exemption-explained | Blog post | 200 | 54 | 148 | 1 | 920 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/hrms-cost-in-india | Blog post | 200 | 59 | 157 | 1 | 1864 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/hrms-rfp-vendor-evaluation-questions | Blog post | 200 | 58 | 155 | 1 | 2335 | 5 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/hrms-roi-business-case | Blog post | 200 | 60 | 156 | 1 | 2213 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/hrms-security-checklist | Blog post | 200 | 65 | 153 | 1 | 2179 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/hrms-vs-hris | Blog post | 200 | 53 | 146 | 1 | 1732 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/hybrid-work-attendance-policy | Blog post | 200 | 59 | 158 | 1 | 1992 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/interns-stipend-payroll | Blog post | 200 | 59 | 152 | 1 | 2152 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/investment-declaration-proof-submission | Blog post | 200 | 62 | 149 | 1 | 2009 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/labour-codes-one-year-compliance-checklist | Blog post | 200 | 58 | 155 | 1 | 2605 | 4 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/labour-codes-wage-definition-50-percent-rule | Blog post | 200 | 60 | 160 | 1 | 2134 | 27 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/labour-welfare-fund-state-wise | Blog post | 200 | 59 | 157 | 1 | 2115 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/late-coming-policy-grace-period | Blog post | 200 | 59 | 157 | 1 | 2322 | 14 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/leave-encashment-tax-exemption | Blog post | 200 | 62 | 156 | 1 | 2152 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/leave-management-guide | Blog post | 200 | 65 | 155 | 1 | 2018 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/leave-types-in-india-explained | Blog post | 200 | 54 | 136 | 1 | 859 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/loss-of-pay-lop-calculation | Blog post | 200 | 64 | 156 | 1 | 2397 | 15 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/maternity-benefit-act-for-employers | Blog post | 200 | 63 | 148 | 1 | 980 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/merit-increase-matrix | Blog post | 200 | 65 | 157 | 1 | 1970 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/minimum-wages-in-india-explained | Blog post | 200 | 48 | 149 | 1 | 886 | 18 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/monthly-payroll-checklist | Blog post | 200 | 58 | 156 | 1 | 2096 | 22 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/moonlighting-policy | Blog post | 200 | 60 | 156 | 1 | 2103 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/night-shift-women-employees | Blog post | 200 | 57 | 157 | 1 | 2171 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/nine-box-grid-succession-planning | Blog post | 200 | 62 | 158 | 1 | 2071 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/notice-period-and-buyout-explained | Blog post | 200 | 58 | 136 | 1 | 761 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/offer-letter-vs-appointment-letter | Blog post | 200 | 58 | 154 | 1 | 1855 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/okr-vs-kpi | Blog post | 200 | 62 | 157 | 1 | 2128 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/pay-equity-gender-pay-gap | Blog post | 200 | 57 | 158 | 1 | 2263 | 7 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/payroll-compliance-checklist-india | Blog post | 200 | 60 | 155 | 1 | 1966 | 14 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/payroll-reconciliation-guide | Blog post | 200 | 60 | 155 | 1 | 2028 | 12 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/payroll-software-vs-manual-payroll | Blog post | 200 | 65 | 158 | 1 | 1827 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/payroll-year-end-checklist-tax-year-2026-27 | Blog post | 200 | 60 | 154 | 1 | 2626 | 4 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/payslip-format-india | Blog post | 200 | 57 | 158 | 1 | 2309 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/performance-appraisal-process | Blog post | 200 | 58 | 160 | 1 | 2104 | 14 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/performance-improvement-plan | Blog post | 200 | 65 | 160 | 1 | 1923 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/perquisite-valuation-salary | Blog post | 200 | 62 | 156 | 1 | 2302 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/posh-act-compliance-for-employers | Blog post | 200 | 56 | 148 | 1 | 789 | 21 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/probation-and-confirmation-best-practices | Blog post | 200 | 53 | 140 | 1 | 776 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/professional-tax-by-state-india | Blog post | 200 | 58 | 148 | 1 | 958 | 24 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/promotion-policy | Blog post | 200 | 62 | 152 | 1 | 2024 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/prorated-salary-mid-month-joiners-leavers | Blog post | 200 | 57 | 158 | 1 | 2332 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/reduce-offer-dropouts | Blog post | 200 | 62 | 157 | 1 | 2025 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/relieving-letter-vs-experience-letter | Blog post | 200 | 59 | 154 | 1 | 2186 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/retrenchment-layoff-compensation | Blog post | 200 | 62 | 156 | 1 | 1987 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/salary-advance-employee-loan-policy | Blog post | 200 | 57 | 158 | 1 | 2113 | 11 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/salary-arrears-calculation | Blog post | 200 | 59 | 156 | 1 | 2240 | 15 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/salary-disbursement-bank-file | Blog post | 200 | 60 | 154 | 1 | 2190 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/salary-increment-india-2027-budget-planning | Blog post | 200 | 62 | 153 | 1 | 2336 | 5 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/salary-structure-ctc-breakup-explained | Blog post | 200 | 58 | 144 | 1 | 901 | 17 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/salary-tds-explained | Blog post | 200 | 60 | 153 | 1 | 2522 | 28 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/sandwich-leave-rule | Blog post | 200 | 58 | 160 | 1 | 2101 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/shift-management-and-rostering | Blog post | 200 | 65 | 159 | 1 | 2037 | 16 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/shops-and-establishments-act-registration | Blog post | 200 | 63 | 155 | 1 | 2263 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/standing-orders-industrial-relations-code | Blog post | 200 | 60 | 160 | 1 | 1784 | 14 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/statutory-bonus-payment-of-bonus-act | Blog post | 200 | 59 | 155 | 1 | 1021 | 9 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/statutory-registers-labour-codes | Blog post | 200 | 60 | 158 | 1 | 2493 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/structured-interview-scorecard | Blog post | 200 | 62 | 157 | 1 | 2003 | 7 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/variable-pay-incentive-plan | Blog post | 200 | 62 | 156 | 1 | 2241 | 7 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/wage-payment-deadlines-and-deductions | Blog post | 200 | 61 | 159 | 1 | 2324 | 20 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/what-is-hrms-software | Blog post | 200 | 60 | 153 | 1 | 2157 | 10 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /blog/what-should-an-hrms-include | Blog post | 200 | 61 | 152 | 1 | 1984 | 13 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /blog/year-end-leave-carry-forward-lapse | Blog post | 200 | 59 | 160 | 1 | 2127 | 8 | BlogPosting, BreadcrumbList, Organization, WebPage, WebSite | OK |  |
| /tools/bonus-calculator | Calculator | 200 | 49 | 149 | 1 | 622 | 20 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | Needs fix | FC-01, FC-02, FC-03 |
| /tools/ctc-calculator | Calculator | 200 | 48 | 148 | 1 | 677 | 22 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/esi-calculator | Calculator | 200 | 52 | 155 | 1 | 644 | 48 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/full-and-final-calculator | Calculator | 200 | 57 | 140 | 1 | 676 | 24 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | Needs fix | FC-06 |
| /tools/gratuity-calculator | Calculator | 200 | 53 | 147 | 1 | 722 | 31 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | Needs fix | FC-06 |
| /tools/hra-calculator | Calculator | 200 | 50 | 151 | 1 | 756 | 19 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | Needs fix | FC-07 |
| /tools/leave-encashment-calculator | Calculator | 200 | 60 | 146 | 1 | 601 | 19 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/notice-period-calculator | Calculator | 200 | 60 | 153 | 1 | 544 | 20 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | Needs fix | FC-11 |
| /tools/overtime-calculator | Calculator | 200 | 59 | 149 | 1 | 608 | 28 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/pf-calculator | Calculator | 200 | 58 | 147 | 1 | 834 | 49 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | Needs fix | FC-04, FC-05, FC-12 |
| /tools/professional-tax-calculator | Calculator | 200 | 60 | 150 | 1 | 847 | 17 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/salary-hike-calculator | Calculator | 200 | 55 | 152 | 1 | 479 | 29 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/take-home-salary-calculator | Calculator | 200 | 52 | 148 | 1 | 675 | 48 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /tools/tds-calculator | Calculator | 200 | 49 | 149 | 1 | 876 | 28 | BreadcrumbList, FAQPage, Organization, WebApplication, WebSite | OK |  |
| /features/360-feedback | Feature | 200 | 43 | 147 | 1 | 821 | 6 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/ai-assistant | Feature | 200 | 46 | 150 | 1 | 4337 | 6 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/alumni-portal | Feature | 200 | 43 | 147 | 1 | 623 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/approval-channels | Feature | 200 | 54 | 148 | 1 | 1075 | 6 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/assets | Feature | 200 | 43 | 140 | 1 | 636 | 10 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/attendance | Feature | 200 | 45 | 159 | 1 | 1301 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | Needs fix | CL-04, CL-08 |
| /features/benefits | Feature | 200 | 49 | 144 | 1 | 657 | 9 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/compensation | Feature | 200 | 59 | 150 | 1 | 738 | 24 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/compliance | Feature | 200 | 51 | 151 | 1 | 1250 | 53 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | Needs fix | CL-14 |
| /features/development-plans | Feature | 200 | 51 | 158 | 1 | 863 | 6 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/disciplinary | Feature | 200 | 52 | 146 | 1 | 802 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/documents | Feature | 200 | 46 | 147 | 1 | 667 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/employees | Feature | 200 | 58 | 145 | 1 | 990 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/engagement | Feature | 200 | 60 | 147 | 1 | 621 | 9 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/exit | Feature | 200 | 52 | 143 | 1 | 807 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/expenses | Feature | 200 | 50 | 147 | 1 | 756 | 10 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/field-tracking | Feature | 200 | 44 | 134 | 1 | 622 | 8 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/full-and-final-settlement | Feature | 200 | 55 | 152 | 1 | 944 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/goal-cascade | Feature | 200 | 44 | 134 | 1 | 940 | 5 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/helpdesk | Feature | 200 | 49 | 150 | 1 | 789 | 11 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/holidays | Feature | 200 | 48 | 149 | 1 | 998 | 10 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/income-tax | Feature | 200 | 48 | 145 | 1 | 791 | 6 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/learning | Feature | 200 | 59 | 144 | 1 | 756 | 15 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/leave | Feature | 200 | 40 | 154 | 1 | 939 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/loans | Feature | 200 | 50 | 150 | 1 | 601 | 11 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/manager-self-service | Feature | 200 | 37 | 131 | 1 | 762 | 6 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/onboarding | Feature | 200 | 43 | 150 | 1 | 848 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/org-chart | Feature | 200 | 51 | 150 | 1 | 732 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/performance | Feature | 200 | 46 | 145 | 1 | 949 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/planning | Feature | 200 | 52 | 148 | 1 | 738 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/posh | Feature | 200 | 49 | 154 | 1 | 883 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/positions | Feature | 200 | 53 | 151 | 1 | 670 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/process-studio | Feature | 200 | 56 | 147 | 1 | 697 | 3 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/projects | Feature | 200 | 38 | 141 | 1 | 624 | 3 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/recruitment | Feature | 200 | 50 | 147 | 1 | 1256 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/reports | Feature | 200 | 42 | 160 | 1 | 832 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/rostering | Feature | 200 | 49 | 157 | 1 | 804 | 19 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/succession | Feature | 200 | 43 | 149 | 1 | 627 | 10 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/surveys | Feature | 200 | 40 | 160 | 1 | 736 | 10 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/timesheets | Feature | 200 | 55 | 158 | 1 | 602 | 8 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/travel | Feature | 200 | 52 | 148 | 1 | 594 | 7 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /features/variable-pay | Feature | 200 | 48 | 154 | 1 | 677 | 12 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /glossary/basic-salary | Glossary term | 200 | 48 | 136 | 1 | 246 | 8 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/ctc | Glossary term | 200 | 57 | 155 | 1 | 238 | 33 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/ecr | Glossary term | 200 | 39 | 152 | 1 | 298 | 18 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/edli | Glossary term | 200 | 49 | 148 | 1 | 305 | 11 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/employee-self-service | Glossary term | 200 | 63 | 159 | 1 | 208 | 13 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-03, SEO-02 |
| /glossary/eps | Glossary term | 200 | 58 | 150 | 1 | 380 | 16 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/esi | Glossary term | 200 | 39 | 127 | 1 | 300 | 56 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/form-12bb | Glossary term | 200 | 60 | 149 | 1 | 345 | 7 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/full-and-final-settlement | Glossary term | 200 | 58 | 146 | 1 | 290 | 39 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/gratuity | Glossary term | 200 | 53 | 155 | 1 | 326 | 40 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/gross-salary | Glossary term | 200 | 57 | 124 | 1 | 187 | 21 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/hra | Glossary term | 200 | 62 | 153 | 1 | 349 | 25 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-03, SEO-02 |
| /glossary/hris | Glossary term | 200 | 40 | 148 | 1 | 270 | 6 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/hrms | Glossary term | 200 | 40 | 145 | 1 | 317 | 21 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/lop | Glossary term | 200 | 53 | 146 | 1 | 207 | 31 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/lwf | Glossary term | 200 | 61 | 151 | 1 | 260 | 41 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-03, SEO-02 |
| /glossary/net-salary | Glossary term | 200 | 55 | 151 | 1 | 176 | 26 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/pf | Glossary term | 200 | 38 | 139 | 1 | 371 | 73 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | FC-04, FC-05, SEO-02 |
| /glossary/pt | Glossary term | 200 | 57 | 158 | 1 | 299 | 44 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/regularisation | Glossary term | 200 | 50 | 151 | 1 | 243 | 14 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/tan | Glossary term | 200 | 39 | 151 | 1 | 311 | 6 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /glossary/vpf | Glossary term | 200 | 57 | 155 | 1 | 289 | 5 | BreadcrumbList, DefinedTerm, Organization, WebPage, WebSite | Needs fix | SEO-02 |
| /industries/bfsi | Industry | 200 | 50 | 144 | 1 | 573 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /industries/healthcare | Industry | 200 | 49 | 152 | 1 | 525 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | Needs fix | TR-08 |
| /industries/hospitality | Industry | 200 | 47 | 150 | 1 | 495 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | Needs fix | CL-08 |
| /industries/it-ites | Industry | 200 | 46 | 153 | 1 | 554 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /industries/logistics | Industry | 200 | 58 | 151 | 1 | 507 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | Needs fix | CL-08 |
| /industries/manufacturing | Industry | 200 | 50 | 150 | 1 | 1025 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /industries/pharma | Industry | 200 | 59 | 143 | 1 | 505 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /industries/professional-services | Industry | 200 | 54 | 144 | 1 | 446 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /industries/retail-qsr | Industry | 200 | 46 | 144 | 1 | 541 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | Needs fix | CL-08 |
| /industries/staffing-bpo | Industry | 200 | 48 | 145 | 1 | 502 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /india/payroll/delhi | State guide | 200 | 48 | 147 | 1 | 541 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/gujarat | State guide | 200 | 50 | 99 | 1 | 745 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | Needs fix | FC-10 |
| /india/payroll/haryana | State guide | 200 | 50 | 153 | 1 | 565 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/karnataka | State guide | 200 | 52 | 99 | 1 | 700 | 15 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/kerala | State guide | 200 | 49 | 106 | 1 | 618 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/maharashtra | State guide | 200 | 54 | 103 | 1 | 817 | 16 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/rajasthan | State guide | 200 | 52 | 158 | 1 | 601 | 13 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/tamil-nadu | State guide | 200 | 53 | 116 | 1 | 680 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/telangana | State guide | 200 | 52 | 109 | 1 | 590 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/uttar-pradesh | State guide | 200 | 56 | 146 | 1 | 452 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /india/payroll/west-bengal | State guide | 200 | 54 | 122 | 1 | 670 | 14 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| / | Static | 200 | 53 | 150 | 1 | 3320 | 247 | FAQPage, Organization, SoftwareApplication, WebPage, WebSite | Needs fix | AN-01, CL-09, CL-15, CL-02, TR-06, PF-02, A11Y-01 |
| /BingSiteAuth.xml | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /apple-icon.png | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /best-hrms-for-1000-employees | Static | 200 | 48 | 143 | 1 | 1368 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /best-hrms-for-mid-sized-business | Static | 200 | 50 | 149 | 1 | 1010 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /best-hrms-for-small-business | Static | 200 | 46 | 143 | 1 | 389 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /best-hrms-software-india | Static | 200 | 53 | 151 | 1 | 896 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /best-payroll-software-for-growing-business | Static | 200 | 57 | 139 | 1 | 312 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /best-payroll-software-india | Static | 200 | 50 | 150 | 1 | 374 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /blog | Static | 200 | 43 | 148 | 1 | 4862 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | PF-01 |
| /company | Static | 200 | 58 | 132 | 1 | 271 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | TR-05 |
| /compare | Static | 200 | 52 | 149 | 1 | 533 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | ED-05 |
| /contact | Static | 200 | 47 | 116 | 1 | 106 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | TR-05 |
| /cookies | Static | 200 | 22 | 138 | 1 | 471 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | SEO-04 |
| /demo | Static | 200 | 26 | 138 | 1 | 251 | 247 | BreadcrumbList, Organization, WebSite | Needs fix | AN-01, CR-05, A11Y-02, A11Y-03 |
| /downloads/NeevHR-Brochure-2026.pdf | Static | 200 | 0 | 0 | None | None | 2 |  | OK |  |
| /downloads/NeevHR-Product-Capabilities-Overview-2026.pdf | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /downloads/NeevHR-Solution-Guide-2026.pdf | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /dpdp | Static | 200 | 29 | 133 | 1 | 60 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | TR-02, SEO-01 |
| /faq | Static | 200 | 57 | 157 | 1 | 1509 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | Needs fix | CL-02, CL-16 |
| /features | Static | 200 | 51 | 154 | 1 | 1104 | 246 | BreadcrumbList, Organization, WebSite | OK |  |
| /glossary | Static | 200 | 40 | 136 | 1 | 699 | 246 | BreadcrumbList, DefinedTerm, Organization, WebSite | OK |  |
| /hrms | Static | 200 | 50 | 152 | 1 | 2362 | 246 | BreadcrumbList, FAQPage, Organization, SoftwareApplication, WebPage, WebSite | Needs fix | CL-02, CL-16 |
| /hrms-data-migration | Static | 200 | 56 | 143 | 1 | 526 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /hrms-implementation | Static | 200 | 54 | 142 | 1 | 580 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /icon.svg | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /income-tax-act-2025-payroll-changes | Static | 200 | 61 | 153 | 1 | 865 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /india-payroll | Static | 200 | 54 | 124 | 1 | 1674 | 246 | BreadcrumbList, FAQPage, Organization, WebPage, WebSite | Needs fix | FC-02, FC-04, FC-05, FC-09 |
| /industries | Static | 200 | 59 | 142 | 1 | 160 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | SEO-01 |
| /integrations | Static | 200 | 54 | 151 | 1 | 698 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /llms.txt | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /logo.png | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /manifest.webmanifest | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /mobile | Static | 200 | 50 | 133 | 1 | 781 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | OK |  |
| /og.png | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /payroll | Static | 200 | 49 | 153 | 1 | 1312 | 246 | BreadcrumbList, FAQPage, Organization, SoftwareApplication, WebPage, WebSite | Needs fix | CL-05, CR-07 |
| /payroll-compliance-calendar-2026-27 | Static | 200 | 47 | 153 | 1 | 1280 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /payroll-compliance-calendar-2026-27/calendar.ics | Static | 200 | 0 | 0 | None | None | 1 |  | OK |  |
| /pf-wage-ceiling-25000 | Static | 200 | 65 | 155 | 1 | 913 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | Needs fix | SEO-03 |
| /pricing | Static | 200 | 53 | 126 | 1 | 6963 | 246 | BreadcrumbList, FAQPage, Organization, SoftwareApplication, WebSite | Needs fix | CL-03, CR-01, CR-03, ED-01, AN-01, PF-05, CL-09 |
| /privacy | Static | 200 | 23 | 152 | 1 | 3288 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | TR-03, TR-04, TR-07, SEO-04 |
| /resources | Static | 200 | 53 | 143 | 1 | 759 | 246 | BreadcrumbList, Organization, WebSite | OK |  |
| /robots.txt | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /security | Static | 200 | 46 | 149 | 1 | 1108 | 246 | BreadcrumbList, FAQPage, Organization, WebSite | Needs fix | CL-07, CL-10, CL-17 |
| /sitemap.xml | Static | 200 | 0 | 0 | None | None |  |  | OK |  |
| /switch-from-excel | Static | 200 | 51 | 141 | 1 | 391 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /switch-from-legacy-hrms | Static | 200 | 48 | 156 | 1 | 465 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /switch-from-manual-payroll | Static | 200 | 54 | 150 | 1 | 538 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /switch-from-point-solutions | Static | 200 | 57 | 149 | 1 | 397 | 246 | Article, BreadcrumbList, FAQPage, Organization, WebPage, WebSite | OK |  |
| /terms | Static | 200 | 21 | 114 | 1 | 51 | 246 | BreadcrumbList, Organization, WebSite | Needs fix | TR-01, SEO-01, SEO-04 |
| /tools | Static | 200 | 48 | 143 | 1 | 252 | 246 | BreadcrumbList, Organization, WebSite | OK |  |
| /tour | Static | 200 | 19 | 132 | 2 | 0 |  |  | Needs fix | SEO-04 |

## Not crawled as pages

| URL | Status | Note |
|---|---|---|
| /tour | 200, noindex | stand-alone sales deck in public/tour; 2.5 MB of JPGs (PF-04); 2 H1s, no `<main>` (no SEO impact while noindex) |
| /tour/index.html | 200, noindex, canonical /tour | duplicate of /tour, harmless while noindex (SEO-06) |
| /downloads/*.pdf (3) | 200, indexable, max-age=0 | Capabilities Overview and Solution Guide have 0 internal links; all 3 predate the 02 Dec pricing change (CL-21) |
| /manifest.json, /llms-full.txt | 404 | real manifest is /manifest.webmanifest; llms-full.txt never existed (GEO-03) |
| /admin, /api/* | disallowed in robots.txt | Payload CMS; not linked from any page |
