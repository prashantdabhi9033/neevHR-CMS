import { ogImage } from "@/lib/og-image";

// Stable URL (/og.png) for the shared Open Graph / X card image. A file-based
// opengraph-image inside the (frontend) route group gets a hashed path, which
// per-page metadata cannot reference reliably.
export const dynamic = "force-static";

export function GET() {
  return ogImage({
    title: "HRMS & Payroll Software Built for India",
    sub: "Employees, attendance, leave, payroll with PF, ESI, PT and TDS, recruitment and performance, on one platform.",
  });
}
