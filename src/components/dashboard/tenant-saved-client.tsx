"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Search } from "lucide-react";
import {
  DashboardEmptyState,
  DashboardPageHeader,
  DashboardSection,
  DashboardStatusBadge,
} from "@/components/dashboard/dashboard-primitives";
import { PropertyCard } from "@/components/marketplace/property-card";
import { useFavorites } from "@/components/providers/favorites-provider";
import { MOCK_PROPERTIES } from "@/lib/marketplace/mock-properties";

export function TenantSavedClient() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const allSaved = MOCK_PROPERTIES.filter((p) => favoriteIds.includes(p.id));
  const normalizedQuery = query.trim().toLowerCase();
  const filteredSaved = allSaved.filter((p) => {
    const matchesType = typeFilter === "all" || p.propertyType === typeFilter;
    const matchesQuery =
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.location.toLowerCase().includes(normalizedQuery);
    return matchesType && matchesQuery;
  });

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="Saved homes"
        subtitle="Manage properties you bookmarked in this browser."
        badge={
          <DashboardStatusBadge tone="primary">
            {allSaved.length} saved
          </DashboardStatusBadge>
        }
        actions={
          <Link
            href="/properties"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Explore properties
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {allSaved.length > 0 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-subtle)] sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter saved homes by title or area..."
              aria-label="Filter saved homes"
              className="h-10 w-full rounded-[10px] border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <select
            aria-label="Filter by property type"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="h-10 rounded-[10px] border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="room">Room</option>
          </select>
        </div>
      )}

      <DashboardSection
        title="Bookmarked listings"
        description="Removing a home updates your Tenant overview immediately."
      >
        {allSaved.length === 0 ? (
          <DashboardEmptyState
            icon={Heart}
            title="No saved homes yet"
            description="Tap the heart icon on any listing in the marketplace to save it here."
            action={
              <Link
                href="/properties"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Explore properties
              </Link>
            }
          />
        ) : filteredSaved.length === 0 ? (
          <DashboardEmptyState
            icon={Search}
            title="No saved homes match your filters"
            description="Try clearing your search text or selecting All types."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredSaved.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                href={`/properties/${property.id}`}
                isSaved={isFavorite(property.id)}
                onToggleSave={toggleFavorite}
              />
            ))}
          </div>
        )}
      </DashboardSection>
    </div>
  );
}
