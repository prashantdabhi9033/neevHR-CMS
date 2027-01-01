"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import {
  currentConsent,
  onOpenConsentSettings,
  openConsentSettings,
  saveConsent,
  subscribeConsent,
  type ConsentChoice,
} from "@/lib/consent";

type Snapshot = ReturnType<typeof currentConsent> | "pending";

// On the server and during hydration the choice is unknown, so nothing is
// rendered; this avoids flashing the banner for visitors who already chose.
const serverSnapshot = (): Snapshot => "pending";

// Analytics cookie consent banner (DPDP Act 2023). Shown on every page until
// the visitor chooses, and again from the footer "Cookie settings" link.
// Accept and Reject carry equal weight; nothing is pre-selected. It is a
// non-modal card at the bottom of the screen, so the page stays usable.
export function CookieConsent() {
  const consent = useSyncExternalStore<Snapshot>(subscribeConsent, currentConsent, serverSnapshot);
  const [reopened, setReopened] = useState(false);
  const firstButton = useRef<HTMLDivElement>(null);
  // Element that re-opened the banner (the footer "Cookie settings" button),
  // so focus can go back to it when the banner closes (audit A11Y-07).
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(
    () =>
      onOpenConsentSettings(() => {
        returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setReopened(true);
      }),
    []
  );

  function closeReopened() {
    setReopened(false);
    const el = returnFocus.current;
    returnFocus.current = null;
    if (el) window.setTimeout(() => el.focus(), 0);
  }

  // When opened from "Cookie settings", move focus into the banner.
  useEffect(() => {
    if (!reopened) return;
    const btn = firstButton.current?.querySelector("button");
    btn?.focus();
  }, [reopened]);

  if (consent === "pending") return null;
  const open = consent === "unset" || reopened;
  if (!open) return null;

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    if (reopened) closeReopened();
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onKeyDown={(e) => {
        // Escape only closes a re-opened banner; a first-time visitor must pick.
        if (e.key === "Escape" && reopened && consent !== "unset") closeReopened();
      }}
      className="fixed inset-x-3 bottom-3 z-[90] rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-float)] sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md"
    >
      <h2 id={titleId} className="text-sm font-bold text-ink">
        Cookies on this website
      </h2>
      <p id={descId} className="mt-1.5 text-sm leading-relaxed text-body">
        With your consent, we use Google Analytics cookies to see which pages help, and Google Ads cookies to see which
        of our ads lead to demo requests. No ad personalisation. Until you choose, we only count page visits
        anonymously, without cookies; Reject stops that too. Read our{" "}
        <Link href="/cookies" className="font-medium text-brand underline underline-offset-2">
          Cookie Policy
        </Link>
        .
      </p>
      {consent !== "unset" ? (
        <p className="mt-2 text-xs text-muted">
          Your current choice: analytics and ad measurement {consent === "accepted" ? "accepted" : "rejected"}. You can change it
          below.
        </p>
      ) : null}
      <div ref={firstButton} className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="secondary" onClick={() => choose("accepted")} className="w-full">
          Accept
        </Button>
        <Button variant="secondary" onClick={() => choose("rejected")} className="w-full">
          Reject
        </Button>
      </div>
    </div>
  );
}

// Footer / policy page control that re-opens the banner.
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={openConsentSettings}
    >
      Cookie settings
    </button>
  );
}
