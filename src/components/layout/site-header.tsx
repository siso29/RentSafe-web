"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SiteHeaderProps {
  links?: NavLinkItem[];
  signInHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  previewNote?: string;
}

const DEFAULT_LINKS: NavLinkItem[] = [
  { label: "Explore properties", href: "/properties" },
  { label: "How it works", href: "/#how-it-works" },
];

function SiteHeaderInner({
  links = DEFAULT_LINKS,
  signInHref = "/login",
  ctaLabel = "Get started",
  ctaHref = "/register",
  previewNote,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href.startsWith("#") || href.startsWith("/#")) {
      return false;
    }
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg font-bold tracking-tight text-navy"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg">RentSafe</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-[10px] px-3.5 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-primary-soft text-primary font-semibold"
                    : "text-muted hover:bg-background hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            {previewNote && (
              <span className="rounded-full border border-amber-200 bg-warning-soft px-2.5 py-1 text-xs font-medium text-amber-800">
                {previewNote}
              </span>
            )}
            {signInHref && (
              <Link
                href={signInHref}
                className="inline-flex min-h-10 items-center rounded-[10px] px-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-background"
              >
                Sign in
              </Link>
            )}
            <Link
              href={ctaHref}
              className="inline-flex min-h-10 items-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white shadow-[var(--shadow-subtle)] transition-colors hover:bg-primary-hover"
            >
              {ctaLabel}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border text-foreground transition-colors hover:bg-background md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <div
        id="mobile-site-nav"
        className={cn(
          "border-t border-border bg-surface md:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <Container className="py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-[10px] px-3 text-sm font-medium",
                  isActive(link.href)
                    ? "bg-primary-soft text-primary font-semibold"
                    : "text-foreground hover:bg-background",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
              {signInHref && (
                <Link
                  href={signInHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-[10px] border border-border-strong bg-surface text-sm font-semibold text-foreground hover:bg-background"
                >
                  Sign in
                </Link>
              )}
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-[10px] bg-primary text-sm font-semibold text-white hover:bg-primary-hover"
              >
                {ctaLabel}
              </Link>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}

export function SiteHeader(props: SiteHeaderProps) {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-40 h-16 border-b border-border bg-surface/95 backdrop-blur-sm" />
      }
    >
      <SiteHeaderInner {...props} />
    </Suspense>
  );
}
