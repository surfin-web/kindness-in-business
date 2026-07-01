import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/ContactForm";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { contactPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: PAGE_META.contact.title,
      description: PAGE_META.contact.description,
      path: "/contact",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ],
      extraScripts: [jsonLdScript(contactPageJsonLd())],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <MarketingPageShell locale="en">
      <ContactForm headingLevel="h1" />
    </MarketingPageShell>
  );
}
