"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Search,
  X,
  XCircle,
} from "lucide-react";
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
  type ApiLandlordApplication,
} from "@/lib/api/rentsafe-api";

function statusTone(status: ApiLandlordApplication["status"]) {
  switch (status) {
    case "ACCEPTED":
      return "success" as const;
    case "REJECTED":
      return "danger" as const;
    case "PENDING":
      return "warning" as const;
    default:
      return "neutral" as const;
  }
}

export function LandlordApplicationsClient() {
  const { token } = useAuth();
  const [applications, setApplications] = useState<ApiLandlordApplication[]>([]);
  const [loadState, setLoadState] = useState<"idle" | "ready" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const visible = useMemo(() => (token ? applications : []), [token, applications]);
  const hasFilters = query.trim() !== "" || statusFilter !== "ALL";

  const counts = useMemo(() => {
    const pending = visible.filter((a) => a.status === "PENDING").length;
    const accepted = visible.filter((a) => a.status === "ACCEPTED").length;
    const rejected = visible.filter((a) => a.status === "REJECTED").length;
    return { total: visible.length, pending, accepted, rejected };
  }, [visible]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visible.filter((app) => {
      const matchesStatus =
        statusFilter === "ALL" || app.status === statusFilter;
      const matchesQuery =
        !q ||
        (app.property?.title ?? "").toLowerCase().includes(q) ||
        (app.tenant?.fullName ?? "").toLowerCase().includes(q) ||
        (app.tenant?.email ?? "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [visible, query, statusFilter]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    rentsafeApi
      .listLandlordApplications(token)
      .then((data) => {
        if (active) {
          setApplications(Array.isArray(data) ? data : []);
          setError(null);
          setLoadState("ready");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load applications.",
          );
          setLoadState("error");
        }
      });
    return () => {
      active = false;
    };
  }, [token]);

  async function handleStatus(id: string, status: "ACCEPTED" | "REJECTED") {
    if (!token) return;
    setActionId(id);
    setError(null);
    try {
      const updated = await rentsafeApi.updateApplicationStatus(
        id,
        status,
        token,
      );
      setApplications((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: updated.status } : item,
        ),
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not update application status.",
      );
    } finally {
      setActionId(null);
    }
  }

  function clearFilters() {
    setQuery("");
    setStatusFilter("ALL");
  }

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="Applications"
        subtitle="Review incoming tenant requests and update application statuses."
        badge={
          <DashboardStatusBadge tone={token ? "success" : "warning"}>
            {token ? "Live API" : "Sign in required"}
          </DashboardStatusBadge>
        }
      />

      {token && loadState === "ready" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardStatCard
            label="Total applications"
            value={String(counts.total)}
            icon={ClipboardList}
            tone="primary"
          />
          <DashboardStatCard
            label="Pending"
            value={String(counts.pending)}
            icon={Clock}
            tone="warning"
          />
          <DashboardStatCard
            label="Accepted"
            value={String(counts.accepted)}
            icon={CheckCircle2}
            tone="success"
          />
          <DashboardStatCard
            label="Rejected"
            value={String(counts.rejected)}
            icon={XCircle}
            tone="danger"
          />
        </div>
      )}

      {token && visible.length > 0 && (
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
              placeholder="Search by applicant or property..."
              aria-label="Search applications"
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
              <option value="PENDING">Pending</option>
              <option value="ACCEPTED">Accepted</option>
              <option value="REJECTED">Rejected</option>
              <option value="WITHDRAWN">Withdrawn</option>
            </select>
            {hasFilters && (
              <Button size="sm" variant="ghost" onClick={clearFilters}>
                <X className="h-4 w-4" aria-hidden="true" />
                Clear
              </Button>
            )}
          </div>
        </div>
      )}

      <DashboardSection
        title="Application queue"
        description="Statuses update directly from the RentSafe backend API."
      >
        {!token ? (
          <DashboardEmptyState
            icon={ClipboardList}
            title="Sign in to review applications"
            description="Authenticate with your landlord account to accept or reject tenant requests."
            action={
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Sign in
              </Link>
            }
          />
        ) : loadState === "error" ? (
          <p className="py-4 text-sm text-danger">{error}</p>
        ) : loadState === "idle" ? (
          <p className="py-6 text-sm text-muted">Loading applications…</p>
        ) : visible.length === 0 ? (
          <DashboardEmptyState
            icon={ClipboardList}
            title="No applications received yet"
            description="When tenants apply to your listings, their requests will appear here."
          />
        ) : filtered.length === 0 ? (
          <DashboardEmptyState
            icon={Search}
            title="No applications match your filters"
            description="Try adjusting your search or selecting All statuses."
            action={
              <Button size="sm" variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((app) => (
              <li
                key={app.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <Link
                    href={`/properties/${app.propertyId}`}
                    className="truncate text-sm font-semibold text-navy hover:text-primary"
                  >
                    {app.property?.title ?? `Property ${app.propertyId}`}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted">
                    {app.tenant?.fullName ?? "Tenant applicant"}
                    {app.tenant?.email ? ` · ${app.tenant.email}` : ""}
                    {app.createdAt
                      ? ` · Submitted ${new Date(app.createdAt).toLocaleDateString()}`
                      : ""}
                  </p>
                  {app.message && (
                    <p className="mt-1 text-xs text-foreground/80">
                      “{app.message}”
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <DashboardStatusBadge tone={statusTone(app.status)}>
                    {app.status}
                  </DashboardStatusBadge>
                  {app.status === "PENDING" && (
                    <>
                      <Button
                        size="sm"
                        disabled={actionId === app.id}
                        onClick={() => handleStatus(app.id, "ACCEPTED")}
                      >
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={actionId === app.id}
                        onClick={() => handleStatus(app.id, "REJECTED")}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>
    </div>
  );
}
