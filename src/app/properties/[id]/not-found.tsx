import Link from "next/link";
import { Home } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";

export default function PropertyNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex flex-1 items-center py-16">
        <Container className="max-w-lg text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Home className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Property not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            The illustrative property listing you requested could not be found
            in the preview dataset. It may have been moved or the ID may be
            invalid.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/properties"
              className="inline-flex min-h-11 items-center justify-center rounded-[11px] bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Browse properties
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-[11px] border border-border-strong bg-surface px-5 text-sm font-semibold text-foreground transition-colors hover:bg-background"
            >
              Back to home
            </Link>
          </div>
        </Container>
      </main>
      <SiteFooter year={2026} />
    </div>
  );
}
