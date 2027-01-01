import { AnalyticsGate } from "@/components/site/AnalyticsGate";
import { AnonymousVisits } from "@/components/site/AnonymousVisits";
import { CookieConsent } from "@/components/site/CookieConsent";

// Google Analytics 4, loaded only after the visitor accepts analytics cookies
// (DPDP Act 2023). Before a choice, AnonymousVisits counts pages through our own
// server, without cookies; a visitor who rejects is not counted. Set NEXT_PUBLIC_GA_ID (for example G-XXXXXXXXXX) in the
// environment to enable it. With no ID, or an ID in an unexpected format, GA
// never loads; the consent banner still lets visitors record their choice.
const GA_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;

export function Analytics() {
  const raw = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
  const id = GA_ID_PATTERN.test(raw) ? raw : null;

  return (
    <>
      {id ? <AnalyticsGate id={id} /> : null}
      {id ? <AnonymousVisits /> : null}
      <CookieConsent />
    </>
  );
}
