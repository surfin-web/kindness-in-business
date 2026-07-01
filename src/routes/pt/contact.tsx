import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/ContactForm";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { PAGE_META, pageHead } from "@/lib/seo";
import { contactPageJsonLd, jsonLdScript } from "@/lib/geo/schema";

export const Route = createFileRoute("/pt/contact")({
  head: () =>
    pageHead({
      title: PAGE_META.contact.title,
      description: PAGE_META.contact.description,
      path: "/contact",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Contato", path: "/pt/contact" },
      ],
      extraScripts: [jsonLdScript(contactPageJsonLd("pt"))],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <MarketingPageShell
      locale="pt"
      className="min-h-screen bg-secondary pt-32 pb-24 lg:pt-40 main-with-sticky-cta"
    >
      <ContactForm headingLevel="h1" />
    </MarketingPageShell>
  );
}
