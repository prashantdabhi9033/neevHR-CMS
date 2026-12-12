// Analytics cookie consent (DPDP Act 2023). The visitor's choice is kept in
// localStorage under CONSENT_KEY as { v, choice, at }. A stored choice with an
// older version is ignored, so raising CONSENT_VERSION re-asks every visitor
// (do that whenever the cookie policy changes what analytics collects).
// Storage can throw (private mode, blocked site data), so every access is
// guarded; if it cannot be read, the visitor is treated as not having chosen
// and nothing is tracked.

export const CONSENT_KEY = "neevhr_cookie_consent";
// 2 (12 Dec 2026): consent now also covers Google Ads conversion measurement.
export const CONSENT_VERSION = 2;

export type ConsentChoice = "accepted" | "rejected";
export type ConsentState = ConsentChoice | "unset";

type Stored = { v: number; choice: ConsentChoice; at: string };

// In-memory copy so a choice made while storage is blocked still holds until
// the page is reloaded.
let memo: ConsentChoice | null = null;

const CHANGE_EVENT = "neevhr:consent-change";
const OPEN_EVENT = "neevhr:consent-open";

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return "unset";
    const s = JSON.parse(raw) as Partial<Stored>;
    if (s.v !== CONSENT_VERSION) return "unset";
    return s.choice === "accepted" || s.choice === "rejected" ? s.choice : "unset";
  } catch {
    return "unset";
  }
}

export function hasAnalyticsConsent(): boolean {
  return currentConsent() === "accepted";
}

export function saveConsent(choice: ConsentChoice) {
  const value: Stored = { v: CONSENT_VERSION, choice, at: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    // Not persisted: the choice still applies for this page view via the event.
  }
  memo = choice;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: choice }));
}

export function currentConsent(): ConsentState {
  const stored = readConsent();
  if (stored !== "unset") return stored;
  return memo ?? "unset";
}

export function subscribeConsent(cb: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_KEY) cb();
  };
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

// Re-opens the banner (footer "Cookie settings" link, cookie policy page).
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentSettings(cb: () => void): () => void {
  window.addEventListener(OPEN_EVENT, cb);
  return () => window.removeEventListener(OPEN_EVENT, cb);
}

// Deletes the Google Analytics cookies (_ga, _ga_<ID>, and the older _gid /
// _gat) and the Google Ads measurement cookies (_gcl_*) on this host and on
// each parent domain Google may have used.
export function clearAnalyticsCookies() {
  if (typeof document === "undefined") return;
  let names: string[] = [];
  try {
    names = document.cookie
      .split(";")
      .map((c) => c.split("=")[0].trim())
      .filter((n) => n === "_gid" || n.startsWith("_ga") || n.startsWith("_gat") || n.startsWith("_gcl_"));
  } catch {
    return;
  }
  if (names.length === 0) return;
  const parts = window.location.hostname.split(".");
  const domains: (string | null)[] = [null];
  for (let i = 0; i < parts.length - 1; i++) {
    const d = parts.slice(i).join(".");
    domains.push(d, `.${d}`);
  }
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  for (const name of names) {
    for (const d of domains) {
      try {
        document.cookie = `${name}=; ${expired}${d ? `; domain=${d}` : ""}`;
      } catch {
        // ignore
      }
    }
  }
}
