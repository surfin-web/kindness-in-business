import { HIGH_INTENT_PAGES } from "@/content/geo/high-intent-pages";
import { createHighIntentRoute } from "@/lib/geo/create-route";

export const Route = createHighIntentRoute(
  "/digital-trust/e-cnpj-abroad",
  HIGH_INTENT_PAGES["digital-trust/e-cnpj-abroad"],
);
