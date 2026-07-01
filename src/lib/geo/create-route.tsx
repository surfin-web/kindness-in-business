import { createFileRoute } from "@tanstack/react-router";
import { GeoPageBody } from "@/components/geo/GeoPageBody";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { breadcrumbJsonLd, highIntentPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { pageHead } from "@/lib/seo";

type HighIntentConfig = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  answerFirst: { what: string; who: string; helps: string; not: string };
  definition?: { term: string; text: string };
  parentLink?: { path: string; label: string };
  serviceId: string;
  serviceType: string;
  faqs?: readonly { question: string; answer: string }[];
  whoHowWhy?: { who: string; how: string; why: string };
  cta?: { path: string; label: string };
};

export function createHighIntentRoute(routePath: string, config: HighIntentConfig) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    ...(config.parentLink
      ? [
          {
            name: config.parentLink.label
              .replace(" overview", "")
              .replace(" (Secure Platform path)", ""),
            path: config.parentLink.path,
          },
        ]
      : []),
    { name: config.title, path: config.path },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- factory keeps route configs DRY; path is fixed per call site.
  return (createFileRoute as any)(routePath)({
    head: () =>
      pageHead({
        title: `${config.title} | Kindness in Business`,
        description: config.description,
        path: config.path,
        breadcrumbs,
        extraScripts: [
          jsonLdScript(breadcrumbJsonLd(breadcrumbs)),
          jsonLdScript(
            highIntentPageJsonLd({
              path: config.path,
              title: config.title,
              description: config.description,
              serviceId: config.serviceId,
              serviceType: config.serviceType,
              faqs: config.faqs ? [...config.faqs] : undefined,
            }),
          ),
        ],
      }),
    component: function HighIntentPage() {
      return (
        <MarketingPageShell locale="en">
          <GeoPageBody
            locale="en"
            eyebrow={config.eyebrow}
            title={config.title}
            intro={config.intro}
            answerFirst={config.answerFirst}
            definition={config.definition}
            parentLink={config.parentLink}
            faq={
              config.faqs ? { title: "Frequently asked questions", items: config.faqs } : undefined
            }
            whoHowWhy={config.whoHowWhy}
            cta={config.cta}
          />
        </MarketingPageShell>
      );
    },
  });
}
