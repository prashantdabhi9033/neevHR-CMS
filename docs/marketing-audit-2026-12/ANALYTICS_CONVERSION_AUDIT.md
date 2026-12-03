# Analytics and Conversion Audit, www.neevhr.com

Checked 03 Dec 2026 in the built-in browser against the live site and in code. GA4 Admin, Search Console and the production server logs were not accessible to this audit.

## 1. How tracking works today

| Piece | Where | Behaviour |
|---|---|---|
| Measurement ID | `NEXT_PUBLIC_GA_ID`, baked at build | `G-ZDBTJ2CRCZ` present in live HTML |
| Consent | `lib/consent.ts`, `components/site/CookieConsent.tsx` (commit 287bf5f, 03 Dec 2026) | No GA script, cookie or request until "Accept analytics". Reject or withdraw clears `_ga*` cookies |
| Loader | `components/site/AnalyticsGate.tsx` | gtag.js with `send_page_view:false`, ads signals denied |
| Page views | `components/site/AnalyticsListener.tsx` | Custom `page_view` on load and on every client navigation |
| Auto events | `AnalyticsListener.tsx` | `cta_click`, `outbound_click`, `contact_click`, `file_download`, `scroll_depth`, `faq_expand`, `store_badge_click` |
| Page events | `components/site/TrackView.tsx` | `demo_view`, `quote_view`, `pricing_view`, `blog_read` |
| Lead events | `DemoForm.tsx:56,77`, `LeadPopup.tsx:124,170,224,238` | `demo_start`, `demo_submit`, `quote_submit`, `popup_view`, `popup_dismiss` |
| Lead storage | `app/api/demo-request/route.ts` | Saved to Payload `leads`, then pushed to the admin CRM (`lib/crm.ts`), then emailed via Brevo. CRM and email failures are logged only |

## 2. Live verification (03 Dec 2026)

| Test | Result |
|---|---|
| Before consent | No googletagmanager or google-analytics request. PASS |
| Accept on /pricing | gtag.js loads; `consent default granted`, `config`, `page_view`; `g/collect` hit to www.google-analytics.com with `gcs=G101`. PASS |
| CSP | No CSP errors; collect endpoint allowed. PASS |
| Direct load of /demo (consent already accepted) | dataLayer has `page_view` only; **`demo_view` missing**. FAIL (AN-01) |
| Client navigation /demo → /pricing | `cta_click`, `pricing_view`, `page_view` arrive. PASS, but the header link counted as a CTA (AN-05) |
| Lead submission | NOT run on production (it would create a real lead and email staff). To be run on a local build (see POST_FIX_VALIDATION) |
| CRM delivery | NOT verified: SSH log check refused by permission classifier (AN-04) |

## 3. Why configured key events may not appear (ranked)

1. **Event name mismatch (most likely, needs GA Admin).** The site sends `demo_submit` and `quote_submit`. If the key event in GA4 is `generate_lead`, `form_submit` (enhanced measurement, which does not fire for fetch-based forms that do not navigate) or anything else, it will never count. Fix: AN-02.
2. **Consent opt-in since 03 Dec 2026.** Only visitors who click "Accept analytics" are measured. Leads from others are real but invisible in GA. Fix: AN-03 (attribution stored with the lead).
3. **Lost page-level events (AN-01).** `demo_view`/`pricing_view` are dropped on landing, so funnel and exploration reports look broken even when submits work.
4. **Low volume.** Key events appear in reports up to 24 to 48 hours after the first hit; with few leads a day, short date ranges look empty. Check DebugView with `?debug_ga=true` on a test submit.
5. **Internal traffic.** If an internal-traffic filter is active and the team tests from the office IP, test conversions are excluded by design.

## 4. Target event design

| Event | When | Parameters (no personal data) | Key event |
|---|---|---|---|
| `generate_lead` | API returned ok, once per submission | `lead_type` (demo/quote), `form_location` (page, popup), `edition`, `company_size_band` | Yes |
| `demo_submit` / `quote_submit` | keep for continuity | as today | No (or keep if already configured) |
| `demo_start` | first field focus | `form_location` | No |
| `demo_view`, `pricing_view` | page view of /demo, /pricing | none | No |
| `cta_click` | only marked CTAs | `cta_text`, `cta_location` | No |
| `nav_click` | header/footer navigation | `link_text` | No |

Never send name, email, phone, company name, free-text message or any employee data to GA. `requirement` (a fixed pick-list) and size band are acceptable.

## 5. Lead attribution without GA (AN-03)

Store first-touch `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid` presence (boolean only), landing page and referrer host in sessionStorage on arrival; send them with the form; save on the Payload lead and the CRM record. This is first-party, used only for the visitor's own enquiry, and works whatever the consent choice; it must be described in /privacy (owner/legal to confirm the wording).

## 6. Owner checklist (needs GA access)

1. GA4 Admin → Data streams: stream URL www.neevhr.com, ID `G-ZDBTJ2CRCZ`.
2. Admin → Events: confirm `demo_submit` and `quote_submit` have been received; after AN-02 ships, mark `generate_lead` as a key event.
3. Admin → Data filters: internal traffic filter state; define the office IPs.
4. Admin → Data retention: 14 months.
5. Reports → Acquisition: check the "Unassigned" share after the 03 Dec consent change; custom `page_view` events carry `page_location` so session source should still resolve.
6. Compare GA `generate_lead` count with Payload leads for the same week; a gap is expected (consent), a zero is a bug.
