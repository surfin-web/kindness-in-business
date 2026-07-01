import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/ContactForm";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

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
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd("/contact", PAGE_META.contact.description, "pt"),
          ),
        },
      ],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <MarketingPageShell locale="pt">
      <ContactForm headingLevel="h1" />
    </MarketingPageShell>
  );
}
