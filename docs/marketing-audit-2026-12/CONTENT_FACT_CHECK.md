# Content Fact Check, www.neevhr.com

Checked 03 Dec 2026. Scope: every statutory number and rule in `lib/statutory.ts`, `lib/tax.ts`, `lib/pt-calc.ts`, `lib/states.ts`, `lib/statutory-guides.ts`, `lib/guides.ts`, `lib/glossary*.ts`, `lib/tools*.ts`, `lib/compliance-calendar.ts`, the seeded blog posts in `lib/seed/`, the guide pages and the calculator logic in `components/tools/`. Product and security claims were checked against `backend/`, `web/`, `mobile/` and `Doc/`.

**Method and limits.** Statutory facts were checked against secondary sources (law-firm alerts, Income Tax Department rule/form pages as summarised in search results, PIB-sourced news). No gazette PDF was opened. Anything not confirmed is listed as UNVERIFIED and must not be strengthened on the site. This is not legal advice; items marked OWNER/LEGAL need sign-off.

## 1. Statutory findings

| ID | Backlog ID | URL | File | Verdict | Correct statement / source | Pri |
|---|---|---|---|---|---|---|
| FC-01 | FC-01 | /tools/bonus-calculator | `components/tools/BonusCalculator.tsx:18-20` | WRONG | Bonus wage cap is ₹7,000 or the notified minimum wage, whichever is higher (Code on Wages s.26(2), formerly Payment of Bonus Act s.12). The calculator only applies ₹7,000 | P0 |
| FC-02 | FC-02 | /tools/bonus-calculator, /india-payroll | `lib/tools.ts:336-341`, `india-payroll/page.tsx:170` | MISSING CAVEAT | ₹21,000 eligibility and ₹7,000 ceiling are figures notified by the appropriate Government under s.26; "wages" follows the Code definition with the 50% add-back | P1 |
| FC-03 | FC-03 | /tools/bonus-calculator | `BonusCalculator.tsx:64`, `VariablePayVisual.tsx:104` | OUTDATED | Payment of Bonus Act 1965 subsumed by the Code on Wages from 21 Nov 2025 | P2 |
| FC-04 | CL-23 | PF tool, /india-payroll, /glossary/pf, /blog/ecr-explained | `lib/tools.ts:160-167`, `lib/glossary.ts:106-108` | MISSING CAVEAT | PF ceiling ₹25,000 from 17 Sep 2026 (S.O. 5109(E)) verified. EPS/EDLI on ₹25,000 is the owner's applied reading (decision 03 Nov 2026); commentary is split. State it as "how NeevHR applies it; confirm with your CA", as /pf-wage-ceiling-25000 already does | P1 |
| FC-05 | CL-24 | /india-payroll, PF tool, glossary | `india-payroll/page.tsx:357-377` | MISSING CAVEAT | Code on Social Security s.2(88) wage definition and Supreme Court, Vivekananda Vidyamandir (2019): universally paid allowances can be PF wages. Example PF may be ₹1,980 not ₹1,680 | P1 |
| FC-06 | CL-25 | gratuity and F&F tools | `FnfCalculator.tsx:24-26`, `GratuityCalculator.tsx:23` | MISSING CAVEAT / WRONG for fixed-term | Fixed-term employees: gratuity after 1 year under the Code on Social Security | P1 |
| FC-07 | FC-07 | /tools/hra-calculator | `HraCalculator.tsx:58` | OUTDATED | Section 10(13A) is a 1961 Act reference; tax year 2026-27 uses the Income-tax Act 2025 (s.11 with Schedule III, as `lib/tools.ts:100` already says). 8-city list correct (rule 279) | P2 |
| FC-08 | FC-08 | /blog/tds-on-salary-old-vs-new-regime-fy-2026-27 | `lib/seed/posts.ts:565-613` | OUTDATED | Form 24Q → Form 138, Form 16 → Form 130 from tax year 2026-27; sections renumbered. Slabs and ₹12 lakh rebate correct | P2 |
| FC-09 | FC-09 | /india-payroll | page meta description | OUTDATED | Add Form 138 / Form 130 | P2 |
| FC-10 | FC-10 | /india/payroll/gujarat | `lib/states.ts:65` | WORDING | Sentence contradicts itself (rate already ₹6) | P2 |
| FC-11 | FC-11 | /tools/notice-period-calculator | `NoticePeriodCalculator.tsx:34` | MISSING CAVEAT | Day-count convention depends on policy | P2 |
| FC-12 | FC-12 | PF content | `lib/tools.ts:167` | MISSING CAVEAT | EPF admin charge 0.5% with a ₹500 monthly minimum per establishment | P2 |
| FC-13 | FC-13 | DPDP mentions | `lib/industries.ts:165` and others | OK, WATCH | 13 May 2027 (Rules notified 13 Nov 2025 + 18 months) correct as published; a proposal to shorten to 12 months was not confirmed as notified. Re-check monthly | P1 watch |
| FC-14 | FC-14 | /tools/esi-calculator | `lib/tools.ts:219-227` | OK, CITE | ₹21,000 / ₹25,000 (PwD) re-notified under the Code (S.O. 6339(E)); cite the current basis | P2 |

## 2. Checked and correct (about 95 claims)

Tax engine (both regimes, 87A marginal relief, surcharge with marginal relief, 4% cess, ₹75,000 / ₹50,000 standard deduction, ₹12 lakh / ₹5 lakh rebate); all 11 state PT slabs including Maharashtra gender slabs, Karnataka February ₹300, Tamil Nadu and Kerala half-yearly; LWF for Maharashtra, Tamil Nadu, Delhi, Telangana; compliance calendar due dates (PF/ESI 15th, TDS 7th, March TDS 30 Apr, quarterly returns, Form 130 by 15 Jun); gratuity 15/26, rounding over 6 months, ₹20 lakh cap; leave encashment ₹25 lakh; maternity 26/12 weeks; overtime at twice the rate; 2-working-day F&F; ESI ₹176/day exemption; Labour Code thresholds; every worked example in `lib/tools.ts`, the glossary, the PF guide and the bonus blog.

## 3. Could not verify (do not strengthen these on the site)

EPS and EDLI base at ₹25,000; G.S.R. 847(E) and 890(E) details; EPFO split-month treatment for September 2026; Form 138 quarterly due dates under the 2026 Rules (page already caveats); Maharashtra PT return moving to the 15th; Karnataka LWF 10+ employees from 7 Jan 2026; Haryana LWF ₹35 cap; West Bengal proposed PT schedule and employer LWF ₹30; Rajasthan minimum wages; Gujarat special allowance ₹60.50.

## 4. Product, security and company claims

| ID | Claim (where) | Verdict | Evidence | Backlog |
|---|---|---|---|---|
| C-01 | Field-level AES-256-GCM encryption (/security, llms.txt) | SUPPORTED | `backend/.../core/crypto/entity-cipher.ts` | none |
| C-02 | "Encryption at rest" heading | OVERSTATED | REL-056: disk, rest of DB, uploads not encrypted | CL-07 |
| C-03 | Row-level tenant isolation, audit chain, IP allowlist, sensitive-view log, support access, retention, consent, DSR | SUPPORTED | `core/audit/audit-chain.ts`, `common/util/ip-allowlist.ts`, `modules/retention`, `modules/consent`, `modules/dsr` | none |
| C-04 | SOC 2 / ISO 27001 | Correctly stated as NOT held (`security/page.tsx:162`) | | none |
| C-05 | Hosted in India (Mumbai) | SUPPORTED for app and DB; email (Brevo) and push (Firebase) are outside India | `HOSTINGRAJA-SERVER.md` | CL-11 |
| C-06 | Backups and restore | SUPPORTED (restore drill 02 Dec), but same-server backups | REL-026 | CL-10 |
| C-07 | Bank files for HDFC, ICICI, SBI, Axis, Kotak | SUPPORTED | `modules/payroll/bank-file.util.ts:105-135` | none |
| C-08 | eSSL, ZKTeco, Matrix biometric devices | PARTLY: protocol built, no physical device tested | VER-013 | CL-04 |
| C-09 | Tally Prime XML, Zoho Books CSV | PARTLY: never import-tested | REL-061 | CL-05 |
| C-10 | Form 24Q FVU file | PARTLY: not run through Protean FVU | VER-016 | CL-06 |
| C-11 | Mobile app (Android, iPhone) | Built, not in stores | REL-013, REL-015 | CL-08, CL-16 |
| C-12 | "AI in every module", "fully AI-enabled" | CONTRADICTED by own text (no AI in Disciplinary/POSH) | `llms.txt` | CL-09 |
| C-13 | Selfie punch "not built" | STALE: built 17 Nov, mobile, no face match | OWN-CNF-229 | CL-13 |
| C-14 | "prepare and file returns" | CONTRADICTS "NeevHR does not file returns" | `lib/modules.tsx:409` | CL-14 |
| C-15 | Second-admin approval for "role and workflow changes" | PARTLY: roles only | `settings.dto.ts:1645` | CL-17 |
| C-16 | Testimonials, customer logos, customer counts | NONE shown (owner removed testimonials) | | none |
| C-17 | Implementation weeks | No week claim on the site ("depends on...") | `llms.txt` | none |
| C-18 | Em dash (owner rule) | 0 in `app/`, `components/`, `lib/` | grep | none |
| C-19 | Pricing | Consistent on /pricing; stale in FAQ and the commercials doc | | CL-01, CL-02, CL-03, CR-01, ED-01 |
| C-20 | Entity: NeevHR Technologies LLP, Ahmedabad, +91 92747 52634, hello@neevhr.com | CONSISTENT across /company, /contact, /privacy, footer, Organization schema. No LLPIN/GSTIN | | TR-05 |

## 5. Rules for future statutory content

1. Every statutory figure carries: the law and section, applicability (who and above what threshold), the effective date and the date the page was last reviewed.
2. Owner-applied readings (for example EPS on ₹25,000) say "NeevHR applies..." and never "the law says...".
3. Calculators show the rule they applied next to the result and link to the guide.
4. Use Income-tax Act 2025 references and form numbers (130, 138, 168) for tax year 2026-27 onward; mention the old names once for searchers.
5. Labour Code references replace the repealed Acts; keep the old Act name in brackets where buyers still search for it.
