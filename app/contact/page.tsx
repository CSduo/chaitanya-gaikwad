import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Trail } from "@/components/services/Studio";
import { DIRECT_CHANNELS, WHATSAPP } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { ROUTE_SEO } from "@/lib/seo-copy";
export const metadata = pageMetadata({
  title: ROUTE_SEO.contact.metaTitle,
  description: ROUTE_SEO.contact.metaDescription,
  path: "/contact",
});
export default function Contact() {
  return (
    <Container className="studio-page">
      <Trail items={[["Contact", "/contact"]]} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h1>Start a project.</h1>
          <p className="intro">
            Request a quote for your business. Tell us what you need, where you’re based and when you need it.
          </p>
          <div className="hidden lg:block mt-8">
            <Direct />
          </div>
        </div>
        <div>
          <EnquiryForm />
          <div className="lg:hidden mt-10">
            <Direct />
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-rule pt-4 text-sm">
        This form is for client projects. For portfolios, use the{" "}
        <Link href="/careers" className="underline">
          separate talent form
        </Link>
      </div>
    </Container>
  );
}
function Direct() {
  return (
    <aside>
      <p className="label">Direct enquiries</p>
      <a className="studio-link" href="mailto:hello@xiyato.uk">
        hello@xiyato.uk
      </a>
      {DIRECT_CHANNELS.map((c, i) => (
        <div key={c.id} className="flex flex-wrap gap-x-4 gap-y-1 items-center my-3">
          <a href={i ? WHATSAPP.india.tel : WHATSAPP.uk.tel} className="inline-flex min-h-11 items-center text-sm">
            {c.value}
          </a>
          <a href={c.href} className="studio-link">
            WhatsApp · {c.label}
          </a>
        </div>
      ))}
    </aside>
  );
}
