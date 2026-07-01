import { createFileRoute, Outlet } from "@tanstack/react-router";
import { LocaleProvider } from "@/i18n/context";

export const Route = createFileRoute("/pt")({
  beforeLoad: () => {
    console.log(`[route:/pt] accessing PT layout at ${new Date().toISOString()}`);
  },
  component: PtLayout,
});

function PtLayout() {
  return (
    <LocaleProvider locale="pt">
      <Outlet />
    </LocaleProvider>
  );
}
