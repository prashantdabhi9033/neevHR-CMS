import type { Metadata } from "next";

// Pages hosted on neevhr.com that are not part of the NeevHR marketing site, such as the privacy policy
// of a separate app (owner, 09 Dec 2026). Own root layout on purpose: no NeevHR header, footer, cookie
// banner, lead popup or analytics. Not linked from the site, not in the sitemap, and noindex.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function StandaloneLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
