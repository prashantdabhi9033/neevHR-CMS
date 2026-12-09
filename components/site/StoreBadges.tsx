import { site } from "@/lib/site";

// Owner, 09 Dec 2026: the NeevHR app for Android is live on Google Play, so Android gets a real download link.
// The iPhone app is built but not in the App Store yet (Doc/PENDING-ITEMS.md REL-013), so iPhone stays a plain
// status line, never a badge that reads as a download link (audit WEB-017). Add the App Store link at its launch.
// The link is drawn in the site's own style with no Google Play logo: the official logo may only be used as
// Google's unaltered badge artwork. `data-store` feeds the store-click analytics (AnalyticsListener).
export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold text-ink">NeevHR mobile app</p>
      <a
        href={site.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-store="google_play"
        aria-label="Get the NeevHR app for Android on Google Play (opens in a new tab)"
        className="mt-2 inline-flex items-center gap-2.5 rounded-lg bg-ink px-4 py-2 text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M12 3v11.17l3.59-3.58L17 12l-6 6-6-6 1.41-1.41L10 14.17V3h2zM5 19h14v2H5v-2z" />
        </svg>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wide opacity-80">Get it on</span>
          <span className="text-sm font-semibold">Google Play</span>
        </span>
      </a>
      <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
        For Android. The iPhone app is coming to the App Store; until then employees use self-service on the web,
        including from a phone browser.
      </p>
    </div>
  );
}
