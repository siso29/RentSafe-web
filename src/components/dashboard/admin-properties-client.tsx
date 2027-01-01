"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Search, ShieldCheck, X } from "lucide-react";
import {
  DashboardEmptyState,
  DashboardPageHeader,
  DashboardSection,
  DashboardStatCard,
  DashboardStatusBadge,
} from "@/components/dashboard/dashboard-primitives";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import {
  rentsafeApi,
  type ApiProperty,
  type ApiPropertyStatus,
} from "@/lib/api/rentsafe-api";

function statusTone(status: ApiPropertyStatus) {
  switch (status) {
    case "AVAILABLE":
      return "success" as const;
    case "DRAFT":
      return "warning" as const;
    case "RESERVED":
      return "primary" as const;
    case "RENTED":
      return "neutral" as const;
    case "ARCHIVED":
      return "danger" as const;
    default:
      return "neutral" as const;
  }
}

export function AdminPropertiesClient() {
  const { token } = useAuth();
  const [properties, setProperties] = useState<ApiProperty[]>([]);
  const [loadState, setLoadState] = useState<"idle" | "ready" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const hasFilters = query.trim() !== "" || statusFilter !== "ALL";

  useEffect(() => {
    let active = true;
    rentsafeApi
      .listProperties(new URLSearchParams({ limit: "50" }))
      .then((res) => {
        if (active) {
          setProperties(Array.isArray(res.data) ? res.data : []);
          setError(null);
          setLoadState("ready");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load property listings.",
          );
          setLoadState("error");
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    const draft = properties.filter((p) => p.status === "DRAFT").length;
    const available = properties.filter((p) => p.status === "AVAILABLE").length;
    const archived = properties.filter((p) => p.status === "ARCHIVED").length;
    return { total: properties.length, draft, available, archived };
  }, [properties]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      const matchesStatus =
        statusFilter === "ALL" || p.status === statusFilter;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        (p.owner?.fullName ?? "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [properties, query, statusFilter]);

  function clearFilters() {
    setQuery("");
    setStatusFilter("ALL");
  }

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="Property Approvals"
        subtitle="Review and manage property listings."
        badge={
          <DashboardStatusBadge tone={loadState === "ready" ? "warning" : "neutral"}>
            {loadState === "ready"
              ? "Read-only · Moderation API pending"
              : "Loading"}
          </DashboardStatusBadge>
        }
        actions={
          !token ? (
            <Link
              href="/login"
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Admin sign in
            </Link>
          ) : undefined
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Total loaded"
          value={loadState === "ready" ? String(counts.total) : "—"}
          meta="From GET /api/properties"
          icon={Building2}
          tone="primary"
        />
        <DashboardStatCard
          label="Available"
          value={loadState === "ready" ? String(counts.available) : "—"}
          meta="Published listings"
          icon={ShieldCheck}
          tone="success"
        />
        <DashboardStatCard
          label="Draft"
          value={loadState === "ready" ? String(counts.draft) : "—"}
          meta="Awaiting review"
          icon={Building2}
          tone="warning"
        />
        <DashboardStatCard
          label="Archived"
          value={loadState === "ready" ? String(counts.archived) : "—"}
          meta="Removed from active"
          icon={Building2}
          tone="danger"
        />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-subtle)] sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, area, city, or landlord..."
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
          {hasFilters && (
            <Button size="sm" variant="ghost" onClick={clearFilters}>
              <X className="h-4 w-4" aria-hidden="true" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <DashboardSection
        title="Property review list"
        description="Approve/Reject actions are intentionally omitted until backend moderation endpoints exist."
      >
        {loadState === "error" ? (
          <p className="py-4 text-sm text-danger">{error}</p>
        ) : loadState === "idle" ? (
          <p className="py-6 text-sm text-muted">Loading properties…</p>
        ) : properties.length === 0 ? (
          <DashboardEmptyState
            icon={Building2}
            title="No properties returned"
            description="No listings were returned by GET /api/properties."
          />
        ) : filtered.length === 0 ? (
          <DashboardEmptyState
            icon={Search}
            title="No properties match your filters"
            description="Try adjusting your search or clearing the active status filter."
            action={
              <Button size="sm" variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="py-3 pr-4 font-semibold">Property</th>
                  <th className="py-3 pr-4 font-semibold">Location</th>
                  <th className="py-3 pr-4 font-semibold">Type</th>
                  <th className="py-3 pr-4 font-semibold">Monthly Rent</th>
                  <th className="py-3 pr-4 font-semibold">Landlord</th>
                  <th className="py-3 pr-4 font-semibold">Status</th>
                  <th className="py-3 text-right font-semibold">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-background/60">
                    <td className="py-3.5 pr-4 font-medium text-navy">
                      {item.title}
                    </td>
                    <td className="py-3.5 pr-4 text-muted">
                      {item.area}, {item.city}
                    </td>
                    <td className="py-3.5 pr-4 text-muted">
                      {item.propertyType}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-navy">
                      ETB {item.monthlyRent}
                    </td>
                    <td className="py-3.5 pr-4 text-muted">
                      {item.owner?.fullName ?? "—"}
                    </td>
                    <td className="py-3.5 pr-4">
                      <DashboardStatusBadge tone={statusTone(item.status)}>
                        {item.status}
                      </DashboardStatusBadge>
                    </td>
                    <td className="py-3.5 text-right">
                      <span className="text-xs text-muted">
                        Pending API
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DashboardSection>
    </div>
  );
}
