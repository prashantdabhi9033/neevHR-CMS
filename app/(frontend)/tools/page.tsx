import type { Metadata } from "next";
import { pageMeta, ogCard } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/site/PageHeader";
import { tools } from "@/lib/tools";
import { Faq } from "@/components/site/Faq";

// Thin-page fix (audit SEO-01): how the calculators work, and real questions.
const toolFaqs = [
  { q: "How accurate are these calculators?", a: "Each calculator shows its formula and a worked example, and the statutory ones also show their sources and the date the rule was last reviewed. Results are indicative: your salary structure, state rules and company policy can change the final figure, so check payroll decisions with your CA or payroll team." },
  { q: "Do you store the numbers I enter?", a: "No. The calculations run in your browser and the figures you enter are not sent to us. If you accept analytics cookies, we count which calculator was used, not what you entered." },
  { q: "Which rules do the calculators follow?", a: "Indian rules only: the Labour Codes, the EPF and ESI schemes, state professional tax and the Income-tax Act, 2025 for tax year 2026-27 onwards. Where published views differ, the page says how it applies the rule." },
];

export const metadata: Metadata = pageMeta({
  title: "Free HR & Payroll Calculators for India",
  description:
    "Free Indian HR and payroll calculators: PF, ESI, gratuity, HRA exemption, take-home salary, statutory bonus and salary hike, each with formula, example and sources.",
  path: "/tools",
  image: ogCard("tools"),
});

export default function ToolsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Free tools", href: "/tools" }]} />
      <PageHeader
        eyebrow="Free HR tools"
        title="Free calculators for Indian HR and payroll"
        sub="Accurate, India-specific calculators built on current statutory rules. No sign-up required."
      />
      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)] transition-colors hover:border-brand/40"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-tint text-brand">
                  <Icon name="chart" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-ink group-hover:text-brand">
                  {t.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                  {t.tagline}
                </p>
                <span className="mt-4 text-sm font-semibold text-brand">
                  Open calculator →
                </span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink">How to use these calculators</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body">
              Each calculator shows the formula it uses and a worked example; the statutory ones also list their sources
              and the date the rule was last reviewed. Enter monthly figures unless the field says otherwise. For statutory amounts, use
              the wage the law counts: for PF and gratuity that is usually basic plus DA, and under the Labour Codes,
              allowances above half of total pay are added back to wages.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-body">
              The results are a starting point for a salary offer, an exit settlement or a payroll check. In NeevHR the
              same rules run inside payroll every month, on each employee&apos;s actual record.
            </p>
          </div>
        </Container>
      </section>
      <Faq items={toolFaqs} withSchema heading="Calculator questions" />
    </>
  );
}
