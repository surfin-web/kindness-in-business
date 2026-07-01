import { PartnerProgrammeContent } from "@/components/site/PartnerProgrammeContent";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";

export function PartnerProgrammePage({ locale }: { locale: "en" | "pt" }) {
  return (
    <MarketingPageShell locale={locale}>
      <PartnerProgrammeContent />
    </MarketingPageShell>
  );
}
