// FAQPage structured data for a blog post, read from the post's own FAQ section (Search Console review, Dec 2026).
// Every article ends with "## FAQs" (or "## Frequently asked questions") written as one paragraph per question:
//   **Question?** Answer text, which may hold [links](/path) and **bold**.
// The section ends at the next "## " heading. Only questions that are really on the page are marked up.

export type BlogFaq = { q: string; a: string };

const FAQ_HEADING = /^##\s+(faqs?|frequently asked questions)\s*$/i;

/** Markdown inline text to plain text: links keep their words, emphasis and code marks go. */
function plain(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(\*|_)(.+?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function faqsFromMarkdown(markdown: string | null | undefined): BlogFaq[] {
  if (!markdown) return [];
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const start = lines.findIndex((l) => FAQ_HEADING.test(l.trim()));
  if (start < 0) return [];
  const section: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    if (/^##\s/.test(lines[i])) break;
    section.push(lines[i]);
  }
  const out: BlogFaq[] = [];
  for (const para of section.join("\n").split(/\n\s*\n/)) {
    const m = para.trim().match(/^\*\*(.+?\?)\*\*\s*([\s\S]+)$/);
    if (!m) continue;
    const q = plain(m[1]);
    const a = plain(m[2]);
    if (q && a) out.push({ q, a });
  }
  return out;
}

/** The FAQPage JSON-LD for the post, or null when it has no FAQ section. */
export function faqJsonLd(markdown: string | null | undefined, url: string) {
  const faqs = faqsFromMarkdown(markdown);
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
