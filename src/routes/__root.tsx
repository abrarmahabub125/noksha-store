import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { CartDrawer } from "@/components/cart-drawer";
import { SearchDialog } from "@/components/search-dialog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreProvider } from "@/components/store-provider";
import { Toaster } from "@/components/ui/sonner";
import { loadSession } from "@/integrations/auth/session";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-lg text-center">
        <p className="eyebrow text-muted-foreground">Error / 404</p>
        <h1 className="mt-4 font-display text-7xl uppercase tracking-[-0.07em] sm:text-9xl">
          Off
          <br />
          script.
        </h1>
        <p className="mx-auto mt-6 max-w-sm text-sm leading-6 text-muted-foreground">
          This page moved, sold out, or never existed. The collection is still
          right here.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex h-12 items-center justify-center bg-primary px-7 text-xs font-bold text-primary-foreground"
        >
          BACK TO NOKSHA
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow text-muted-foreground">
          Something went off script
        </p>
        <h1 className="mt-4 font-display text-4xl uppercase tracking-tight">
          This page didn’t load
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Give it another try, or head back to the latest drop.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="inline-flex h-11 items-center justify-center bg-primary px-5 text-xs font-semibold text-primary-foreground"
          >
            TRY AGAIN
          </button>
          <a
            href="/"
            className="inline-flex h-11 items-center justify-center border px-5 text-xs font-semibold"
          >
            GO HOME
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    headers: () => ({ "Cache-Control": "private, no-store" }),
    beforeLoad: async () => ({ session: await loadSession() }),
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "NOKSHA — Own Your Look" },
        {
          name: "description",
          content:
            "Premium Gen-Z menswear and everyday accessories, made for Bangladesh.",
        },
        { name: "author", content: "NOKSHA" },
        { property: "og:title", content: "NOKSHA — Own Your Look" },
        {
          property: "og:description",
          content:
            "Premium Gen-Z menswear and everyday accessories, made for Bangladesh.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&display=swap",
        },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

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
  const { queryClient, session } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider session={session}>
        <SiteHeader />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
        <CartDrawer />
        <SearchDialog />
        <Toaster position="bottom-right" />
      </StoreProvider>
    </QueryClientProvider>
  );
}
