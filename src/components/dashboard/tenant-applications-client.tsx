"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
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
import {
  rentsafeApi,
  type ApiTenantApplication,
} from "@/lib/api/rentsafe-api";

function statusTone(status: ApiTenantApplication["status"]) {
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

export function TenantApplicationsClient() {
  const { token } = useAuth();
  const [applications, setApplications] = useState<ApiTenantApplication[]>([]);
  const [status, setStatus] = useState<"idle" | "ready" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const visible = token ? applications : [];
  const pendingCount = visible.filter((a) => a.status === "PENDING").length;
  const acceptedCount = visible.filter((a) => a.status === "ACCEPTED").length;
  const rejectedCount = visible.filter((a) => a.status === "REJECTED").length;

  useEffect(() => {
    if (!token) return;
    let active = true;
    rentsafeApi
      .listTenantApplications(token)
      .then((data) => {
        if (active) {
          setApplications(Array.isArray(data) ? data : []);
          setError(null);
          setStatus("ready");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load your applications.",
          );
          setStatus("error");
        }
      });
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="My applications"
        subtitle="Track rental applications submitted to landlords."
        badge={
          <DashboardStatusBadge tone={token ? "success" : "warning"}>
            {token ? "Live API" : "Sign in required"}
          </DashboardStatusBadge>
        }
        actions={
          <Link
            href="/properties"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Browse listings
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {token && status === "ready" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardStatCard
            label="Total"
            value={String(visible.length)}
            icon={ClipboardList}
            tone="primary"
          />
          <DashboardStatCard
            label="Pending"
            value={String(pendingCount)}
            icon={Clock}
            tone="warning"
          />
          <DashboardStatCard
            label="Accepted"
            value={String(acceptedCount)}
            icon={CheckCircle2}
            tone="success"
          />
          <DashboardStatCard
            label="Rejected"
            value={String(rejectedCount)}
            icon={XCircle}
            tone="danger"
          />
        </div>
      )}

      <DashboardSection
        title="Submitted applications"
        description="Statuses are loaded directly from the RentSafe backend API."
      >
        {!token ? (
          <DashboardEmptyState
            icon={ClipboardList}
            title="Sign in to view your applications"
            description="Authenticate with your tenant account to track application statuses."
            action={
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Sign in
              </Link>
            }
          />
        ) : status === "error" ? (
          <p className="py-4 text-sm text-danger">{error}</p>
        ) : status === "idle" ? (
          <p className="py-6 text-sm text-muted">Loading applications…</p>
        ) : visible.length === 0 ? (
          <DashboardEmptyState
            icon={ClipboardList}
            title="No applications submitted yet"
            description="Once you apply to a listing, its review status will appear here."
            action={
              <Link
                href="/properties"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Explore properties
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((app) => (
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
                    {app.property
                      ? `${app.property.area}, ${app.property.city}`
                      : "Location unavailable"}
                    {app.createdAt
                      ? ` · Submitted ${new Date(app.createdAt).toLocaleDateString()}`
                      : ""}
                  </p>
                </div>
                <DashboardStatusBadge tone={statusTone(app.status)}>
                  {app.status}
                </DashboardStatusBadge>
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>
    </div>
  );
}
