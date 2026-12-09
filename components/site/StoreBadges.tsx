import Image from "next/image";
import { site } from "@/lib/site";

// Owner, 09 Dec 2026: the NeevHR app for Android is live on Google Play, so Android gets a real download link.
// The iPhone app is built but not in the App Store yet (Doc/PENDING-ITEMS.md REL-013), so iPhone stays a plain
// status line, never a badge that reads as a download link (audit WEB-017). Add the App Store link at its launch.
// The link is Google's official, unaltered badge (owner, 09 Dec 2026), as Google's brand rules require. `data-store` feeds the store-click analytics (AnalyticsListener).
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
        className="-ml-[10px] mt-1 inline-block rounded-lg transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {/* Google's unaltered badge (play.google.com/intl/en_us/badges). Its transparent margin is the required
            clear space, so the negative left margin lines the black badge up with the text above. */}
        <Image src="/badges/google-play-badge.png" alt="Get it on Google Play" width={168} height={65} />
      </a>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
        For Android. The iPhone app is coming to the App Store; until then employees use self-service on the web,
        including from a phone browser.
      </p>
    </div>
  );
}
