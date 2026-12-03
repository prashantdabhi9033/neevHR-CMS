import { ogImage } from "@/lib/og-image";
import { tools } from "@/lib/tools";
import { glossary } from "@/lib/glossary";

// Per-section share cards (audit SEO-09): /og/pricing.png, /og/tools.png,
// /og/tool-<slug>.png, /og/glossary.png, /og/glossary-<slug>.png, /og/blog.png.
// Built at build time; any other key is a 404.
type Card = { eyebrow?: string; title: string; sub: string };

function cards(): Record<string, Card> {
  const out: Record<string, Card> = {
    pricing: {
      eyebrow: "Pricing",
      title: "Core, Growth and Enterprise editions",
      sub: "Priced in INR, with India statutory payroll in every edition. The first 10 employees are free on Core.",
    },
    tools: {
      eyebrow: "Free HR and payroll calculators",
      title: "PF, ESI, gratuity, bonus, TDS and more",
      sub: "Calculators for Indian payroll, with the formula, a worked example and the source for statutory figures.",
    },
    glossary: {
      eyebrow: "HR and payroll glossary",
      title: "Indian HR and payroll terms, explained",
      sub: "Plain definitions with worked examples: CTC, PF, ESI, PT, LWF, gratuity, LOP and more.",
    },
    blog: {
      eyebrow: "NeevHR blog",
      title: "Indian HR, payroll and compliance",
      sub: "Guides on PF, ESI, professional tax, TDS, gratuity, leave, POSH and the DPDP Act.",
    },
  };
  for (const t of tools) {
    out[`tool-${t.slug}`] = { eyebrow: "Free calculator", title: t.name, sub: t.tagline };
  }
  for (const g of glossary) {
    out[`glossary-${g.slug}`] = {
      eyebrow: "HR and payroll glossary",
      title: g.full ? `What is ${g.term} (${g.full})?` : `What is ${g.term}?`,
      sub: g.short,
    };
  }
  return out;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(cards()).map((k) => ({ key: `${k}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const card = cards()[key.replace(/\.png$/, "")];
  if (!card) return new Response("Not found", { status: 404 });
  return ogImage(card);
}
