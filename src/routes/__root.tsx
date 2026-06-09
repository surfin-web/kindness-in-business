import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Home, Map } from "lucide-react";

import appCss from "../styles.css?url";
import { ErrorState } from "@/components/ErrorState";
import { PendingState } from "@/components/PendingState";
import { GlobalErrorBoundary } from "@/components/GlobalErrorBoundary";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mb-6 text-9xl font-serif text-navy/10 leading-none select-none">404</div>
      <div className="relative -mt-16 mb-8">
        <h1 className="text-4xl font-serif text-navy mb-4 italic">Page Not Found</h1>
        <p className="max-w-md text-muted-foreground">
          The path you are seeking does not exist. It may have moved or been retired.
        </p>
      </div>
      
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-all hover:bg-navy-deep active:scale-95"
        >
          <Home className="h-4 w-4" />
          Go Home
        </Link>
        <Link
          to="/sitemap.xml"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-navy/20 bg-transparent px-6 py-3 text-sm font-medium text-navy transition-all hover:bg-navy/5 active:scale-95"
        >
          <Map className="h-4 w-4" />
          View Sitemap
        </Link>
      </div>
      
      <div className="mt-16">
        <span className="brass-rule mb-4"></span>
        <p className="text-xs eyebrow italic">Kindness in Business Consulting</p>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Kindness in Business Consulting — Executive Culture, Communication & Performance" },
      { name: "description", content: "Executive guidance for culture, communication and performance in international business. Based in London. Kindness as a business capability." },
      { name: "author", content: "Kindness in Business Consulting" },
      { property: "og:title", content: "Kindness in Business Consulting — Executive Culture, Communication & Performance" },
      { property: "og:description", content: "Executive guidance for culture, communication and performance in international business. Based in London. Kindness as a business capability." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#1a2238" },
      { name: "twitter:title", content: "Kindness in Business Consulting — Executive Culture, Communication & Performance" },
      { name: "twitter:description", content: "Executive guidance for culture, communication and performance in international business. Based in London. Kindness as a business capability." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1aab7700-78d0-4e2c-9bdc-9fe690777595/id-preview-488c965d--c34d640a-68bd-440b-aaf4-fc3c4ece9583.lovable.app-1781012665361.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/1aab7700-78d0-4e2c-9bdc-9fe690777595/id-preview-488c965d--c34d640a-68bd-440b-aaf4-fc3c4ece9583.lovable.app-1781012665361.png" },
    ],
    links: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorState,
  pendingComponent: PendingState,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <GlobalErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Outlet />
      </QueryClientProvider>
    </GlobalErrorBoundary>
  );
}
