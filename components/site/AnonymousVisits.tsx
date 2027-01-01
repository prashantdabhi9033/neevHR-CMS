"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { currentConsent, subscribeConsent, type ConsentState } from "@/lib/consent";

type AnonWindow = { __neevAnonId?: string };

// Counts a page once the visitor has had it in view for a second, only while no choice has been made in the cookie
// banner. Nothing is stored on the device: the number lives in memory and is gone on reload or when the tab closes.
// On Accept, AnalyticsGate reuses the number so the same person is not counted twice. See app/api/visit/route.ts.
export function AnonymousVisits() {
  const pathname = usePathname();
  const consent = useSyncExternalStore<ConsentState | "pending">(subscribeConsent, currentConsent, () => "pending");

  useEffect(() => {
    if (consent !== "unset" || !pathname) return;
    let timer: number | undefined;

    function send() {
      const w = window as unknown as AnonWindow;
      const first = !w.__neevAnonId;
      w.__neevAnonId ??= `${Math.floor(Math.random() * 2_000_000_000)}.${Math.floor(Date.now() / 1000)}`;
      let referrer = "";
      try {
        if (first && document.referrer) referrer = new URL(document.referrer).origin;
      } catch {
        // ignore an unreadable referrer
      }
      fetch("/api/visit", {
        method: "POST",
        keepalive: true,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ path: pathname, title: document.title, referrer, cid: w.__neevAnonId }),
      }).catch(() => {});
      document.removeEventListener("visibilitychange", arm);
    }
    function arm() {
      window.clearTimeout(timer);
      if (document.visibilityState === "visible") timer = window.setTimeout(send, 1000);
    }

    arm();
    document.addEventListener("visibilitychange", arm);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", arm);
    };
  }, [consent, pathname]);

  return null;
}
