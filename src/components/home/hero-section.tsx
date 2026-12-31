import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  SearchBar,
  type SearchQueryValues,
} from "@/components/marketplace/search-bar";

export interface HeroSectionProps {
  onSearch: (values: SearchQueryValues) => void;
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-surface pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-navy">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Dire Dawa, Ethiopia
            </p>

            <h1
              id="hero-heading"
              className="mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-[3.25rem]"
            >
              Find your next home in Ethiopia.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Discover rental properties, compare key details clearly, and
              narrow down options by location and monthly budget.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#featured-listings"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-primary px-6 text-sm font-semibold text-white shadow-[var(--shadow-subtle)] transition-colors hover:bg-primary-hover"
              >
                Explore properties
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center justify-center rounded-[12px] border border-border-strong bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:bg-background"
              >
                How it works
              </a>
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-slate-100 shadow-[var(--shadow-elevated)]">
              <Image
                src="/images/hero-residence.jpg"
                alt="Sunlit modern residential apartment building with clean white facade and greenery — illustrative architectural visual"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2.5 text-right text-xs text-muted">
              Illustrative architectural visual — not an active rental listing.
            </p>
          </div>
        </div>

        <div className="mt-10 lg:mt-12">
          <SearchBar onSearch={onSearch} />
        </div>
      </Container>
    </section>
  );
}
