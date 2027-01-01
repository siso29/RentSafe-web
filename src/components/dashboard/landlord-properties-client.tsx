"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  FileEdit,
  Plus,
  Search,
  X,
} from "lucide-react";
import { CreatePropertyForm } from "@/components/dashboard/create-property-form";
import {
  DashboardEmptyState,
  DashboardPageHeader,
  DashboardSection,
  DashboardStatCard,
  DashboardStatusBadge,
} from "@/components/dashboard/dashboard-primitives";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import type { ApiProperty, ApiPropertyStatus } from "@/lib/api/rentsafe-api";

function statusTone(status: ApiPropertyStatus) {
  switch (status) {
    case "AVAILABLE":
      return "success" as const;
    case "DRAFT":
      return "neutral" as const;
    case "RESERVED":
      return "warning" as const;
    case "RENTED":
      return "primary" as const;
    case "ARCHIVED":
      return "danger" as const;
    default:
      return "neutral" as const;
  }
}

export function LandlordPropertiesClient() {
  const { token } = useAuth();
  const [listings, setListings] = useState<ApiProperty[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">(
    "newest",
  );

  const hasFilters =
    query.trim() !== "" || statusFilter !== "ALL" || typeFilter !== "ALL";

  const counts = useMemo(() => {
    const available = listings.filter((l) => l.status === "AVAILABLE").length;
    const draft = listings.filter((l) => l.status === "DRAFT").length;
    const rented = listings.filter((l) => l.status === "RENTED").length;
    return { total: listings.length, available, draft, rented };
  }, [listings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = listings.filter((item) => {
      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;
      const matchesType =
        typeFilter === "ALL" || item.propertyType === typeFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q);
      return matchesStatus && matchesType && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => Number(a.monthlyRent) - Number(b.monthlyRent),
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => Number(b.monthlyRent) - Number(a.monthlyRent),
      );
    }
    return list;
  }, [listings, query, statusFilter, typeFilter, sortBy]);

  function clearFilters() {
    setQuery("");
    setStatusFilter("ALL");
    setTypeFilter("ALL");
    setSortBy("newest");
  }

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="My properties"
        subtitle="Manage your rental listings, status, and pricing."
        badge={
          <DashboardStatusBadge tone={token ? "success" : "warning"}>
            {listings.length > 0 ? `${listings.length} listed` : token ? "Live API" : "Sign in required"}
          </DashboardStatusBadge>
        }
        actions={
          <Button
            size="sm"
            className="h-10 shrink-0 px-4"
            disabled={!token}
            title={
              !token ? "Sign in as a landlord to add a property" : undefined
            }
            onClick={() => setShowCreateForm((prev) => !prev)}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {showCreateForm ? "Close form" : "Add property"}
          </Button>
        }
      />

      {showCreateForm && token && (
        <CreatePropertyForm
          token={token}
          onCancel={() => setShowCreateForm(false)}
          onCreated={(property) => {
            setListings((prev) => [property, ...prev]);
            setShowCreateForm(false);
          }}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Total properties"
          value={String(counts.total)}
          meta="Created in this session"
          icon={Building2}
          tone="primary"
        />
        <DashboardStatCard
          label="Available"
          value={String(counts.available)}
          meta="Published listings"
          icon={CheckCircle2}
          tone="success"
        />
        <DashboardStatCard
          label="Draft"
          value={String(counts.draft)}
          meta="Unpublished listings"
          icon={FileEdit}
          tone="warning"
        />
        <DashboardStatCard
          label="Rented"
          value={String(counts.rented)}
          meta="Occupied units"
          icon={Building2}
          tone="neutral"
        />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-subtle)] lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or location..."
            aria-label="Search properties"
            className="h-10 w-full rounded-[10px] border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-[10px] border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="ALL">All statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="DRAFT">Draft</option>
            <option value="RESERVED">Reserved</option>
            <option value="RENTED">Rented</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <select
            aria-label="Filter by type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-10 rounded-[10px] border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="ALL">All types</option>
            <option value="APARTMENT">Apartment</option>
            <option value="HOUSE">House</option>
            <option value="ROOM">Room</option>
            <option value="STUDIO">Studio</option>
          </select>

          <select
            aria-label="Sort properties"
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value as "newest" | "price-asc" | "price-desc",
              )
            }
            className="h-10 rounded-[10px] border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Rent: Low to High</option>
            <option value="price-desc">Rent: High to Low</option>
          </select>

          {hasFilters && (
            <Button size="sm" variant="ghost" onClick={clearFilters}>
              <X className="h-4 w-4" aria-hidden="true" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <DashboardSection
        title="Listings"
        description="Only real listings created in this session are displayed — sample marketplace data is never shown as your own."
      >
        {!token ? (
          <DashboardEmptyState
            icon={Building2}
            title="Sign in to manage your properties"
            description="Authenticate with your landlord account to create and manage rental listings."
            action={
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Sign in
              </Link>
            }
          />
        ) : listings.length === 0 ? (
          <DashboardEmptyState
            icon={Building2}
            title="No properties added yet"
            description="Click Add property above to publish your first rental listing."
          />
        ) : filtered.length === 0 ? (
          <DashboardEmptyState
            icon={Search}
            title="No properties match your filters"
            description="Try adjusting your search or clearing the active filters."
            action={
              <Button size="sm" variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-subtle)] transition-shadow hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="truncate text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <DashboardStatusBadge tone={statusTone(item.status)}>
                    {item.status}
                  </DashboardStatusBadge>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {item.area}, {item.city}
                </p>
                <p className="mt-3 text-lg font-bold text-navy">
                  ETB {item.monthlyRent}
                  <span className="text-xs font-normal text-muted"> / mo</span>
                </p>
                <p className="mt-1 text-xs text-muted">
                  {item.propertyType} · {item.bedrooms} bed · {item.bathrooms}{" "}
                  bath
                </p>
              </article>
            ))}
          </div>
        )}
      </DashboardSection>
    </div>
  );
}
