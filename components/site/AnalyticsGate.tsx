"use client";

import Script from "next/script";
import { Suspense, useEffect, useSyncExternalStore } from "react";
import { AnalyticsListener } from "@/components/site/AnalyticsListener";
import {
  clearAnalyticsCookies,
  currentConsent,
  subscribeConsent,
  type ConsentState,
} from "@/lib/consent";

type GtagWindow = {
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

const serverSnapshot = (): ConsentState => "unset";

// Renders the GA4 tags only while consent is "accepted". Until then there is
// no script tag, no gtag and no request to Google. If consent is withdrawn
// after GA has loaded, GA is told consent is denied, disabled for this ID,
// and its cookies are removed.
// Accept also covers Google Ads conversion measurement (owner, 12 Dec 2026): ad_storage and ad_user_data
// are granted so a demo request can be credited to the ad that brought the visitor. Ad personalisation
// (remarketing) stays denied.
export function AnalyticsGate({ id }: { id: string }) {
  const consent = useSyncExternalStore(subscribeConsent, currentConsent, serverSnapshot);
  const accepted = consent === "accepted";

  useEffect(() => {
    const w = window as unknown as GtagWindow;
    if (accepted) {
      w[`ga-disable-${id}`] = false;
      if (typeof w.gtag === "function") {
        w.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied" });
      }
      return;
    }
    if (consent === "rejected") {
      w[`ga-disable-${id}`] = true;
      if (typeof w.gtag === "function") {
        w.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      }
      clearAnalyticsCookies();
    }
  }, [accepted, consent, id]);

  if (!accepted) return null;

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' });
          gtag('js', new Date());
          gtag('config', '${id}', {
            send_page_view: false,
            anonymize_ip: true,
            ...(window.__neevAnonId ? { client_id: window.__neevAnonId } : {})
          });
          var q = window.__neevGaQueue || [];
          window.__neevGaQueue = [];
          q.forEach(function (e) { gtag('event', e[0], e[1]); });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Suspense fallback={null}>
        <AnalyticsListener />
      </Suspense>
    </>
  );
}
