"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Building2,
  ClipboardList,
  Flag,
  RefreshCw,
  ShieldCheck,
  Users,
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
  type ApiAdminOverview,
} from "@/lib/api/rentsafe-api";

export function AdminOverviewClient() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState<ApiAdminOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadOverview = useCallback(async (authToken: string) => {
    setRefreshing(true);
    setError(null);
    try {
      const data = await rentsafeApi.getAdminOverview(authToken);
      setStats(data);
    } catch (err: unknown) {
      setStats(null);
      setError(
        err instanceof Error
          ? err.message
          : "Could not load admin overview metrics.",
      );
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    let active = true;
    rentsafeApi
      .getAdminOverview(token)
      .then((data) => {
        if (active) {
          setStats(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setStats(null);
          setError(
            err instanceof Error
              ? err.message
              : "Could not load admin overview metrics.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [token]);

  const isLive = Boolean(token && stats);

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title="Overview"
        subtitle={
          user
            ? `Signed in as ${user.fullName} · Platform moderation & operations.`
            : "Platform moderation, property verification, and marketplace operations."
        }
        badge={
          <DashboardStatusBadge tone={isLive ? "success" : "warning"}>
            {isLive ? "Live API" : token ? "Unavailable" : "Sign in required"}
          </DashboardStatusBadge>
        }
        actions={
          token ? (
            <Button
              size="sm"
              variant="outline"
              disabled={refreshing}
              onClick={() => void loadOverview(token)}
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              Refresh
            </Button>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Admin sign in
            </Link>
          )
        }
      />

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Total properties"
          value={isLive ? String(stats!.totalProperties) : "—"}
          meta={
            isLive
              ? "From /api/admin/overview"
              : "Requires admin session"
          }
          icon={Building2}
          tone="primary"
        />
        <DashboardStatCard
          label="Registered users"
          value={isLive ? String(stats!.registeredUsers) : "—"}
          meta={
            isLive
              ? "From /api/admin/overview"
              : "Requires admin session"
          }
          icon={Users}
          tone="success"
        />
        <DashboardStatCard
          label="Pending applications"
          value={isLive ? String(stats!.pendingApplications) : "—"}
          meta={
            isLive
              ? "From /api/admin/overview"
              : "Requires admin session"
          }
          icon={ClipboardList}
          tone="warning"
        />
        <DashboardStatCard
          label="Open reports"
          value="—"
          meta="Endpoint not yet available"
          icon={Flag}
          tone="danger"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <DashboardSection
          title="Marketplace analytics"
          description="Historical trends will appear once telemetry endpoints are added."
        >
          <DashboardEmptyState
            icon={BarChart3}
            title="No historical trend data available"
            description="No fabricated charts are displayed. Connect a time-series analytics endpoint to populate trends."
          />
        </DashboardSection>

        <DashboardSection
          title="Recent platform activity"
          description="Audit events will stream here once available."
        >
          <DashboardEmptyState
            icon={Activity}
            title="No audit events loaded"
            description="Administrative events are not yet exposed by the backend API."
          />
        </DashboardSection>
      </div>

      <DashboardSection
        title="Property approval queue"
        description="Pending landlord listings requiring moderation review."
      >
        <DashboardEmptyState
          icon={ShieldCheck}
          title="Approval queue endpoint not connected"
          description="Backend moderation review endpoints are required before approving or rejecting listings here."
        />
      </DashboardSection>
    </div>
  );
}
