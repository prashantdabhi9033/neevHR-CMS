import Link from "next/link";
import { FREE_EMPLOYEES, editions } from "@/lib/pricing";
import { site } from "@/lib/site";

// One line under a landing-page hero with the published Core price, the free
// employees and the Android app. Search ads quote these facts, so the pages the
// ads land on must show them too (Google checks the ad against the page).
export function PriceAppNote({ className = "" }: { className?: string }) {
  const core = editions.find((e) => e.key === "core");
  return (
    <p className={`text-sm text-body ${className}`}>
      <Link href="/pricing" className="font-medium text-ink hover:text-brand">
        Core edition ₹{core?.pricePerMonth} per employee per month
      </Link>
      <span aria-hidden="true"> · </span>
      First {FREE_EMPLOYEES} employees free
      <span aria-hidden="true"> · </span>
      <a
        href={site.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-store="google_play"
        className="font-medium text-ink hover:text-brand"
      >
        Employee app on Google Play
      </a>
    </p>
  );
}
