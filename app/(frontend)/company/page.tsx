import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/site/PageHeader";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About NeevHR: HRMS & Payroll Software for India",
  description:
    "NeevHR is an HRMS and payroll software platform built for India, for growing and mid-market Indian businesses, built by HR practitioners. Who we serve, what we build and how to reach us.",
  path: "/company",
});

const capabilities = [
  "HR", "Payroll", "Attendance", "Leave", "Recruitment", "Performance",
  "Expenses", "Compliance", "Analytics", "Employee Self Service",
];

// Facts already public elsewhere on the site (llms.txt, /privacy, /pricing). No founder name or LLPIN (owner, 03 Dec 2026).
const facts: [string, string][] = [
  ["Legal entity", `${site.legalName}, a limited liability partnership registered in India`],
  ["Registered office", `${site.address.locality}, ${site.address.region}`],
  ["Market", "India only: INR, the Indian financial year and Indian statutory law"],
  ["Built for", "Growing Indian companies, from 10 to 5,000+ employees"],
  ["Hosting", "India (Mumbai)"],
  ["Pricing", "Core at ₹30 per employee per month, first 10 employees free; Growth and Enterprise quoted"],
  ["Languages", "English, with Hindi in employee self-service, notifications and the mobile app"],
  ["Contact", `${site.email}, ${site.phone}`],
];

export default function CompanyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${site.url}/company`,
          name: "About NeevHR",
          mainEntity: { "@id": `${site.url}/#organization` },
          inLanguage: "en-IN",
        }}
      />
      <Breadcrumbs items={[{ name: "Company", href: "/company" }]} />
      <PageHeader
        eyebrow="Company"
        title="About NeevHR"
        sub={site.entity}
      />
      <section className="py-16">
        <Container className="max-w-3xl">
          <div className="space-y-8 text-[15px] leading-relaxed text-body">
            <div>
              <h2 className="text-xl font-semibold text-ink">Why NeevHR exists</h2>
              <p className="mt-3">
                Indian companies are often stuck between spreadsheets and point
                tools on one side, and heavy global suites that need certified
                consultants and long rollouts on the other. NeevHR is built for
                the gap in between: growing and mid-market companies that need
                process discipline and statutory accuracy without the overhead.
              </p>
              <p className="mt-3">
                &ldquo;Neev&rdquo; means foundation. The idea is simple: HR,
                payroll and compliance work better when they are built on one
                accurate employee record.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">Who builds it</h2>
              <p className="mt-3">
                NeevHR was founded by an HR practitioner with 15 years of
                hands-on HR experience and a background in pre-sales and
                solution consulting. The product is shaped by how Indian HR and
                payroll actually work day to day: statutory names, lifecycle
                stages and edge cases included.
              </p>
              <p className="mt-3">
                NeevHR is built and run by {site.legalName}, registered at {site.address.street},{" "}
                {site.address.locality}, {site.address.region} {site.address.postalCode}. Write to us at{" "}
                <a href={`mailto:${site.email}`} className="text-brand underline">{site.email}</a>.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">NeevHR at a glance</h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-line">
                    {facts.map(([k, v]) => (
                      <tr key={k} className="align-top">
                        <th scope="row" className="w-44 bg-surface-soft px-4 py-3 font-medium text-ink">{k}</th>
                        <td className="px-4 py-3">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">What we build</h2>
              <p className="mt-3">
                One platform that covers the employee lifecycle from hiring to
                exit, with Indian payroll at its core:
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {capabilities.map((c) => (
                  <li key={c} className="inline-flex items-center gap-1.5 rounded-lg bg-surface-soft px-3 py-1.5 text-sm text-body">
                    <Icon name="check" className="h-3.5 w-3.5 text-accent" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                Explore the <Link href="/hrms" className="font-medium text-brand hover:text-brand-dark">HRMS</Link>,{" "}
                <Link href="/payroll" className="font-medium text-brand hover:text-brand-dark">payroll software</Link> and{" "}
                <Link href="/security" className="font-medium text-brand hover:text-brand-dark">security</Link> pages for detail.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">What we believe</h2>
              <ul className="mt-3 space-y-3">
                <li>
                  <span className="font-semibold text-ink">Configuration over customization.</span>{" "}
                  Your HR admin can customise every module&apos;s policies and workflows for each employee group, without a code change.
                </li>
                <li>
                  <span className="font-semibold text-ink">One employee record.</span>{" "}
                  Full change history you can report on as of any date.
                </li>
                <li>
                  <span className="font-semibold text-ink">Analytics everywhere.</span>{" "}
                  Every list can become a report, and each report opens the records behind it.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">How we work with customers</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <span className="font-semibold text-ink">Setup by your HR team.</span>{" "}
                  Policies, workflows and pay structures are set in configuration screens, and a trained HR admin keeps
                  them up to date after go-live.
                </li>
                <li>
                  <span className="font-semibold text-ink">Planned implementation.</span>{" "}
                  {site.implementation} Data migration uses opening-balance files with row-level checks, and payroll can
                  run in parallel with your current system until you sign off.
                </li>
                <li>
                  <span className="font-semibold text-ink">Your data stays yours.</span>{" "}
                  Hosted in India, separated per customer inside the database, and exportable when a contract ends. See the{" "}
                  <Link href="/dpdp" className="font-medium text-brand hover:text-brand-dark">DPDP notice</Link>.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">What we state plainly</h2>
              <p className="mt-3">
                We list only what the product does today. The Android app is on Google Play; the iPhone app is built and not yet in the
                App Store. NeevHR does not hold SOC 2 or ISO 27001 certification. The{" "}
                <Link href="/faq" className="font-medium text-brand hover:text-brand-dark">FAQ</Link> and{" "}
                <Link href="/compare" className="font-medium text-brand hover:text-brand-dark">comparison</Link> pages
                list other items that are not built.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/demo">Book a demo</Button>
              <Button href="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
