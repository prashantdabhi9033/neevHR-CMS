import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const metadata: Metadata = pageMeta({
  title: "DPDP Act 2023 Notice",
  description:
    "How NeevHR handles personal data under the DPDP Act, 2023, the product controls that support employers' DPDP processes, and how to contact us.",
  path: "/dpdp",
});

// Product controls below were checked against the application on 03 Dec 2026 (consent purposes,
// data-principal requests, retention schedules with approved purge, field encryption, row-level security).
// This page describes support for an employer's DPDP processes. It must not say NeevHR makes anyone compliant.
const lastUpdated = "03 Dec 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {children}
    </div>
  );
}

const controls: [string, string][] = [
  ["Consent by purpose", "The employer sets up consent purposes, records each employee's consent, and employees can see and withdraw their consent in self-service. Features that depend on a purpose, such as field location tracking, check the consent first."],
  ["Data-principal requests", "Employees raise access, correction, erasure, grievance and nomination requests from self-service. HR logs, assigns and closes each one, with its status and how it was resolved. A completed erasure anonymises the person's personal data while keeping records the law requires."],
  ["Retention schedules", "Retention periods are set per type of data, with minimums that reflect statutory record-keeping periods. A manual purge of data past its period needs a second admin to approve it."],
  ["Access control", "Roles, data scopes and field masking decide who sees which employees and which fields. Every change is kept in an audit trail."],
  ["Protection of identifiers", "PAN, Aadhaar, UAN, ESI number and bank details are encrypted field by field (AES-256-GCM), on top of encrypted database storage."],
  ["Separation of customers", "Each customer's data is kept apart inside the database by row-level security."],
  ["Hosting", "The application and database are hosted in India, in Mumbai."],
  ["AI switched off by default", "AI features stay off until the employer switches them on, module by module. Disciplinary and POSH cases have no AI."],
];

export default function DpdpPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "DPDP Notice", href: "/dpdp" }]} />
      <PageHeader
        eyebrow="Legal"
        title="Digital Personal Data Protection notice"
        sub={`How NeevHR handles personal data under the Digital Personal Data Protection Act, 2023 (DPDP Act). Last updated ${lastUpdated}.`}
      />
      <section className="py-14">
        <Container className="max-w-3xl space-y-10 text-[15px] leading-relaxed text-body">
          <Section title="1. Who decides how the data is used">
            <p>
              The DPDP Act separates a <strong className="text-ink">Data Fiduciary</strong>, who decides why and how
              personal data is processed, from a <strong className="text-ink">Data Processor</strong>, who processes it
              on the fiduciary&apos;s behalf.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">Employee, candidate and nominee data on the platform:</strong> the employer
                is the Data Fiduciary. {site.legalName} is the Data Processor and acts on the employer&apos;s
                instructions under the customer agreement.
              </li>
              <li>
                <strong className="text-ink">Website visitors, demo requests and customer contacts:</strong>{" "}
                {site.legalName} is the Data Fiduciary.
              </li>
            </ul>
          </Section>

          <Section title="2. What we collect on this website">
            <p>
              Only the contact details you choose to share in the demo or contact form, and, if you accept analytics
              cookies, usage statistics from Google Analytics. Until you choose, we only count page visits, without
              cookies and without passing on your IP address, and if you reject we do not count them. You can change
              that choice from &ldquo;Cookie settings&rdquo; in the footer. We do not send your name, email or
              phone number to analytics.
            </p>
          </Section>

          <Section title="3. Product controls that support an employer's DPDP processes">
            <p>
              An employer stays responsible for its own notices, lawful purposes and retention decisions. These controls
              in NeevHR help it carry them out:
            </p>
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-soft text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Control</th>
                    <th scope="col" className="px-4 py-3 font-semibold">What it does</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {controls.map(([c, d]) => (
                    <tr key={c} className="align-top">
                      <th scope="row" className="px-4 py-3 font-medium text-ink">{c}</th>
                      <td className="px-4 py-3">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Using these controls does not by itself make an employer compliant with the DPDP Act. Each employer should
              take its own legal advice on its notices, purposes and retention periods.
            </p>
          </Section>

          <Section title="4. Your rights">
            <p>
              Under the DPDP Act you can ask for a summary of your personal data, have it corrected or erased, withdraw
              consent, have a grievance addressed, and nominate someone to act for you.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">If you are an employee or candidate</strong> of a company that uses NeevHR,
                your employer controls your records. Use the data request option in employee self-service or contact
                your HR team. If you write to us, we pass the request to your employer and help them respond.
              </li>
              <li>
                <strong className="text-ink">Everyone else</strong> can write to{" "}
                <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">{site.email}</a>.
              </li>
            </ul>
          </Section>

          <Section title="5. Timing of the law">
            <p>
              The Digital Personal Data Protection Rules, 2025 bring the Act&apos;s provisions into force in stages,
              with most duties of Data Fiduciaries applying from 13 May 2027. We follow each provision as it comes into
              force. Check the official notifications for the current position.
            </p>
          </Section>

          <Section title="6. More detail and contact">
            <p>
              Our <Link href="/privacy" className="font-medium text-brand hover:underline">Privacy Policy</Link> lists the
              data we hold, our sub-processors, where data is stored, retention periods and how to raise a grievance. The{" "}
              <Link href="/security" className="font-medium text-brand hover:underline">Security &amp; Compliance</Link>{" "}
              page describes the technical safeguards. For any question about personal data, write to the Grievance
              Officer, {site.legalName}, at{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">{site.email}</a>.
            </p>
          </Section>
        </Container>
      </section>
    </>
  );
}
