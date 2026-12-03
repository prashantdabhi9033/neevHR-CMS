import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/site/PageHeader";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const metadata: Metadata = pageMeta({
  title: "Website Terms of Use",
  description:
    "Terms for using the NeevHR website, guides and free calculators: acceptable use, statutory content, intellectual property and contact.",
  path: "/terms",
});

// Website terms only; use of the NeevHR platform is governed by the signed customer agreement.
// OWNER / COUNSEL TO REVIEW (PENDING-ITEMS WEB-006): liability wording and the place of jurisdiction.
const lastUpdated = "03 Dec 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {children}
    </div>
  );
}

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Terms", href: "/terms" }]} />
      <PageHeader
        eyebrow="Legal"
        title="Website Terms of Use"
        sub={`The terms for using ${site.url.replace("https://", "")}. Last updated ${lastUpdated}.`}
      />
      <section className="py-14">
        <Container className="max-w-3xl space-y-10 text-[15px] leading-relaxed text-body">
          <Section title="1. About these terms">
            <p>
              This website is run by {site.legalName} (&ldquo;NeevHR&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By
              using it you agree to these terms. If you do not agree, please do not use the website.
            </p>
            <p>
              These terms cover the website only. Use of the NeevHR platform and mobile app by a customer is governed by
              the agreement that customer signs with us, and that agreement prevails over anything on this website.
            </p>
          </Section>

          <Section title="2. Using the website">
            <p>You may browse the website, read its guides and use its free calculators. You agree not to:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>use the website for anything unlawful, or in a way that harms us or other visitors;</li>
              <li>submit false details, someone else&apos;s details without their permission, or spam through our forms;</li>
              <li>try to break into, overload or disrupt the website, or get around its security; or</li>
              <li>copy the website&apos;s content in bulk, or republish it as your own.</li>
            </ul>
          </Section>

          <Section title="3. Guides, rates and calculators">
            <p>
              Our guides, glossary, state pages and calculators explain Indian HR and payroll rules in general terms, as
              we understood them on the date each page shows. Rates, ceilings and forms change through new laws,
              notifications and state rules, so a page can fall behind.
            </p>
            <p>
              This content is general information. It is not legal, tax or financial advice for your situation, and
              calculator results are estimates. Check the official source, or ask your adviser, before you rely on a
              figure for payroll, a filing or a decision. If you spot an error, tell us at{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">{site.email}</a>{" "}
              and we will review it.
            </p>
          </Section>

          <Section title="4. Product information">
            <p>
              Pages about NeevHR describe the product as it stands when the page was last updated. Features, editions and
              prices can change as the product develops. Nothing on this website is an offer or a binding commitment
              until it is set out in a signed agreement or a written quotation from us.
            </p>
          </Section>

          <Section title="5. Intellectual property">
            <p>
              The NeevHR name, logo, website design, text, images and product screenshots belong to {site.legalName} or
              its licensors. You may share links to our pages and quote short passages with a link back to the source.
              Other copying or reuse needs our written permission.
            </p>
          </Section>

          <Section title="6. Links to other websites">
            <p>
              We link to government portals, laws and other sites for reference. We do not control those sites and are
              not responsible for their content or availability.
            </p>
          </Section>

          <Section title="7. Your information">
            <p>
              When you fill in a form, we use your details as our{" "}
              <Link href="/privacy" className="font-medium text-brand hover:underline">Privacy Policy</Link> describes.
              Cookies are covered by our{" "}
              <Link href="/cookies" className="font-medium text-brand hover:underline">Cookie Policy</Link>, and our
              approach to the DPDP Act by our{" "}
              <Link href="/dpdp" className="font-medium text-brand hover:underline">DPDP notice</Link>.
            </p>
          </Section>

          <Section title="8. Availability and liability">
            <p>
              We try to keep the website available and accurate, but we provide it &ldquo;as is&rdquo; and do not
              promise it will always be available or free of errors. To the extent the law allows, we are not liable for
              any loss that comes from relying on the website&apos;s content or calculators instead of checking the
              official source or taking advice.
            </p>
          </Section>

          <Section title="9. Changes and governing law">
            <p>
              We may update these terms from time to time and will change the &ldquo;last updated&rdquo; date above.
              These terms are governed by the laws of India.
            </p>
          </Section>

          <Section title="10. Contact">
            <p>
              Questions about these terms: write to{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">{site.email}</a> or{" "}
              {site.legalName}, {site.address.street}, {site.address.locality}, {site.address.region}{" "}
              {site.address.postalCode}.
            </p>
          </Section>
        </Container>
      </section>
    </>
  );
}
