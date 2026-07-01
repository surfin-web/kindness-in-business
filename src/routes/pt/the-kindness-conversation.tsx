import { createFileRoute } from "@tanstack/react-router";
import { KindnessConversation } from "@/components/site/KindnessConversation";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/pt/the-kindness-conversation")({
  head: () =>
    pageHead({
      title: PAGE_META.conversation.title,
      description: PAGE_META.conversation.description,
      path: "/the-kindness-conversation",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "The Kindness Conversation", path: "/pt/the-kindness-conversation" },
      ],
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd(
              "/the-kindness-conversation",
              PAGE_META.conversation.description,
              "pt",
            ),
          ),
        },
      ],
    }),
  component: ConversationPage,
});

function ConversationPage() {
  return (
    <MarketingPageShell locale="pt">
      <KindnessConversation headingLevel="h1" />
    </MarketingPageShell>
  );
}
