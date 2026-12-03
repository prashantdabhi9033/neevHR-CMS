import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { industries } from "@/lib/industries";
import { Faq } from "@/components/site/Faq";

// Thin-page fix (audit SEO-01): what actually differs by industry, and real questions.
const differences = [
  { t: "Shifts and attendance", b: "Plants and hospitals run rotating shifts with biometric punches; IT teams work fixed or flexible hours with remote days; retail and hospitality roster staff store by store." },
  { t: "Workforce mix", b: "Manufacturing, logistics and facilities often combine permanent staff, fixed-term employees, apprentices and contract labour, each with different statutory treatment." },
  { t: "Statutory exposure", b: "Lower-wage workforces bring ESI coverage and minimum-wage checks; multi-state operations add a PT and LWF regime for every state with staff." },
  { t: "Approvals and pay", b: "Overtime, night-shift allowances, incentives and field expenses vary by industry. Each is a configured rule in NeevHR rather than custom code." },
];

const industryFaqs = [
  { q: "Does NeevHR need a separate version for each industry?", a: "No. Every company uses the same product. Shifts, leave, attendance, payroll components and approvals are configured to match how the company works, so an industry difference is a settings change, not a separate build." },
  { q: "Can one company with plants and offices use different rules for each?", a: "Yes. Policies are assigned to employee groups, so a plant on rotating shifts and a head office on fixed hours can follow different attendance, leave and overtime rules in the same company." },
  { q: "Does NeevHR handle contract labour?", a: "NeevHR keeps the employment type on each employee record, including fixed-term employees and apprentices. Contractor-supplied workers are usually paid by the contractor, so check during evaluation how much of their attendance and compliance you need to track." },
];

export const metadata: Metadata = pageMeta({
  title: "HRMS by Industry: Manufacturing, IT, Retail & More",
  description:
    "How NeevHR HRMS fits manufacturing, IT and ITES, retail, healthcare, BFSI, logistics, pharma, hospitality, professional services and staffing.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Industries", href: "/industries" }]} />
      <PageHeader
        eyebrow="Industries"
        title="Built for how your industry actually runs HR"
        sub="Every industry has its own shifts, compliance and workforce mix. NeevHR is configured to yours without code, and it is built for Indian law only."
      />
      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <Link
                key={i.slug}
                href={`/industries/${i.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)] transition-colors hover:border-brand/40"
              >
                <h2 className="text-lg font-semibold text-ink group-hover:text-brand">
                  {i.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                  {i.tagline}
                </p>
                <span className="mt-4 text-sm font-semibold text-brand">
                  See how NeevHR fits →
                </span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink">What changes from one industry to another</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body">
              The statutory base is the same for every Indian employer: PF, ESI, professional tax, LWF and TDS. What
              differs is how people work and get paid. These are the differences that usually decide how NeevHR is set up.
            </p>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {differences.map((d) => (
                <div key={d.t} className="rounded-2xl border border-line bg-surface-soft p-6">
                  <dt className="text-sm font-semibold text-ink">{d.t}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-body">{d.b}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
      <Faq items={industryFaqs} withSchema heading="Industry questions" />
    </>
  );
}
