"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { PropertyCard } from "@/components/marketplace/property-card";
import type { SearchQueryValues } from "@/components/marketplace/search-bar";
import { useFavorites } from "@/components/providers/favorites-provider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { FEATURED_HOME_PROPERTIES } from "@/lib/marketplace/mock-properties";

export function HomepageMarketplace() {
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();

  function handleSearch(values: SearchQueryValues) {
    const params = new URLSearchParams();
    if (values.location.trim()) params.set("location", values.location.trim());
    if (values.propertyType !== "all") params.set("type", values.propertyType);
    if (values.budget !== "any") params.set("maxPrice", values.budget);
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <>
      <HeroSection onSearch={handleSearch} />

      <section
        id="featured-listings"
        aria-labelledby="featured-heading"
        className="scroll-mt-20 py-16 sm:py-20"
      >
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Featured preview
                </p>
                <Badge variant="warning">Illustrative sample data</Badge>
              </div>
              <h2
                id="featured-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl"
              >
                Sample rental listings
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Illustrative listings for marketplace preview. Live database
                listings will connect in a later unit.
              </p>
            </div>

            <Link
              href="/properties"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              View all sample listings
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_HOME_PROPERTIES.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                href={`/properties/${property.id}`}
                isSaved={isFavorite(property.id)}
                onToggleSave={toggleFavorite}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
