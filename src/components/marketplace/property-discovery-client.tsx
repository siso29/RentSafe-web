"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, SearchX, SlidersHorizontal } from "lucide-react";
import { ActiveFilters } from "@/components/marketplace/active-filters";
import { FilterPanel } from "@/components/marketplace/filter-panel";
import { MobileFilterDrawer } from "@/components/marketplace/mobile-filter-drawer";
import { PropertyCard } from "@/components/marketplace/property-card";
import { PropertySort } from "@/components/marketplace/property-sort";
import {
  SearchBar,
  type SearchQueryValues,
} from "@/components/marketplace/search-bar";
import { useFavorites } from "@/components/providers/favorites-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import {
  buildDiscoverySearchParams,
  countActiveFilters,
  DEFAULT_DISCOVERY_QUERY,
  filterAndSortProperties,
  parseDiscoveryQuery,
  type DiscoveryQuery,
  type SortOption,
} from "@/lib/marketplace/filters";
import { MOCK_PROPERTIES } from "@/lib/marketplace/mock-properties";
import { cn } from "@/lib/utils";
import type { FilterValues, PropertyType } from "@/types/property";

export function PropertyDiscoveryClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { isFavorite, toggleFavorite } = useFavorites();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const query = useMemo(
    () => parseDiscoveryQuery(searchParams),
    [searchParams],
  );

  const { items, total, totalPages, currentPage, validationError } = useMemo(
    () => filterAndSortProperties(MOCK_PROPERTIES, query),
    [query],
  );

  const activeFilterCount = useMemo(() => countActiveFilters(query), [query]);

  const navigateWithQuery = useCallback(
    (next: DiscoveryQuery) => {
      const params = buildDiscoverySearchParams(next);
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  function updateFilters(patch: Partial<DiscoveryQuery>) {
    navigateWithQuery({
      ...query,
      ...patch,
      page: 1,
    });
  }

  function handleSearch(values: SearchQueryValues) {
    updateFilters({
      location: values.location,
      type: values.propertyType as PropertyType | "all",
      maxPrice: values.budget === "any" ? "" : values.budget,
    });
  }

  function handleApplyPanel(values: FilterValues) {
    updateFilters({
      minPrice: values.minPrice,
      maxPrice: values.maxPrice,
      type: values.propertyType,
      bedrooms: values.bedrooms,
      bathrooms: values.bathrooms,
      availability: values.availability,
    });
    setDrawerOpen(false);
  }

  function handleResetAll() {
    navigateWithQuery(DEFAULT_DISCOVERY_QUERY);
    setDrawerOpen(false);
  }

  function handleSortChange(sort: SortOption) {
    navigateWithQuery({ ...query, sort, page: 1 });
  }

  function handlePageChange(page: number) {
    navigateWithQuery({ ...query, page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filterPanelKey = `${query.minPrice}|${query.maxPrice}|${query.type}|${query.bedrooms}|${query.bathrooms}|${query.availability}`;
  const filterInitialValues: FilterValues = {
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    propertyType: query.type,
    bedrooms: query.bedrooms,
    bathrooms: query.bathrooms,
    availability: query.availability,
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Explore properties
            </h1>
            <Badge variant="warning">Illustrative preview</Badge>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Illustrative listings for marketplace preview in Dire Dawa. Search,
            filter, sort, and paginate locally via shareable URL parameters.
          </p>
        </div>

        <SearchBar
          key={`${query.location}|${query.type}|${query.maxPrice}`}
          initialValues={{
            location: query.location,
            propertyType: query.type,
            budget: ["5000", "10000", "15000", "25000"].includes(query.maxPrice)
              ? query.maxPrice
              : "any",
          }}
          onSearch={handleSearch}
          className="mb-8 rounded-2xl border border-border bg-surface p-3 shadow-[var(--shadow-subtle)] sm:p-4"
        />

        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
          <aside
            aria-label="Property filters"
            className="hidden lg:block lg:sticky lg:top-24"
          >
            <FilterPanel
              key={`desktop-${filterPanelKey}`}
              initialValues={filterInitialValues}
              onApply={handleApplyPanel}
              onReset={handleResetAll}
              layout="vertical"
            />
          </aside>

          <div className="min-w-0 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-[var(--shadow-subtle)]">
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setDrawerOpen(true)}
                  className="lg:hidden"
                  leftIcon={
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  }
                >
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                </Button>
                <p
                  aria-live="polite"
                  className="text-sm font-medium text-foreground"
                >
                  <span className="font-bold text-navy">{total}</span>{" "}
                  {total === 1 ? "property" : "properties"} found
                  {totalPages > 1 && (
                    <span className="ml-1.5 text-muted">
                      (Page {currentPage} of {totalPages})
                    </span>
                  )}
                </p>
              </div>

              <PropertySort value={query.sort} onChange={handleSortChange} />
            </div>

            <ActiveFilters
              query={query}
              onRemove={updateFilters}
              onClearAll={handleResetAll}
            />

            {validationError && (
              <ErrorState
                title="Invalid price range"
                message={validationError}
                onRetry={handleResetAll}
                retryLabel="Reset price filters"
              />
            )}

            {!validationError && items.length === 0 && (
              <EmptyState
                icon={SearchX}
                title="No matching properties"
                description="Try adjusting your filters to see more options."
                action={
                  <Button variant="outline" size="sm" onClick={handleResetAll}>
                    Reset filters
                  </Button>
                }
              />
            )}

            {!validationError && items.length > 0 && (
              <>
                <div className="grid gap-6 sm:grid-cols-2">
                  {items.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      href={`/properties/${property.id}`}
                      isSaved={isFavorite(property.id)}
                      onToggleSave={toggleFavorite}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="Pagination"
                    className="flex flex-wrap items-center justify-center gap-2 pt-4"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentPage <= 1}
                      onClick={() => handlePageChange(currentPage - 1)}
                      leftIcon={
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      }
                    >
                      Previous
                    </Button>

                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNum = index + 1;
                      const isCurrent = pageNum === currentPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          aria-label={`Page ${pageNum}`}
                          aria-current={isCurrent ? "page" : undefined}
                          className={cn(
                            "inline-flex h-9 min-w-9 items-center justify-center rounded-[10px] border px-3 text-sm font-semibold transition-colors cursor-pointer",
                            isCurrent
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-surface text-foreground hover:bg-background",
                          )}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentPage >= totalPages}
                      onClick={() => handlePageChange(currentPage + 1)}
                      rightIcon={
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      }
                    >
                      Next
                    </Button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </Container>

      <MobileFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <FilterPanel
          key={`mobile-${filterPanelKey}`}
          initialValues={filterInitialValues}
          onApply={handleApplyPanel}
          onReset={handleResetAll}
          layout="vertical"
          className="border-0 shadow-none"
        />
      </MobileFilterDrawer>
    </div>
  );
}
