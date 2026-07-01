import { createFileRoute } from "@tanstack/react-router";
import { KindnessConversation } from "@/components/site/KindnessConversation";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/the-kindness-conversation")({
  head: () =>
    pageHead({
      title: PAGE_META.conversation.title,
      description: PAGE_META.conversation.description,
      path: "/the-kindness-conversation",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "The Kindness Conversation", path: "/the-kindness-conversation" },
      ],
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd(
              "/the-kindness-conversation",
              PAGE_META.conversation.description,
            ),
          ),
        },
      ],
    }),
  component: ConversationPage,
});

function ConversationPage() {
  return (
    <MarketingPageShell locale="en">
      <KindnessConversation headingLevel="h1" />
    </MarketingPageShell>
  );
}
