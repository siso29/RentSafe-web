"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Plus,
  ShieldCheck,
  TrendingUp,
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
import {
  rentsafeApi,
  type ApiLandlordApplication,
  type ApiProperty,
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

export function LandlordOverviewClient() {
  const { user, token } = useAuth();
  const [applications, setApplications] = useState<ApiLandlordApplication[]>([]);
  const [createdListings, setCreatedListings] = useState<ApiProperty[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [appsError, setAppsError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  const visibleApplications = token ? applications : [];
  const pendingCount = visibleApplications.filter(
    (app) => app.status === "PENDING",
  ).length;
  const publishedCount = createdListings.filter(
    (item) => item.status === "AVAILABLE",
  ).length;

  useEffect(() => {
    if (!token) return;
    let active = true;
    rentsafeApi
      .listLandlordApplications(token)
      .then((data) => {
        if (active) {
          setApplications(Array.isArray(data) ? data : []);
          setAppsError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setAppsError(
            err instanceof Error
              ? err.message
              : "Could not load incoming applications.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [token]);

  async function handleStatus(id: string, status: "ACCEPTED" | "REJECTED") {
    if (!token) return;
    setActionId(id);
    setAppsError(null);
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
      setAppsError(
        err instanceof Error
          ? err.message
          : "Could not update application status.",
      );
    } finally {
      setActionId(null);
    }
  }

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title={user ? `Welcome back, ${user.fullName}` : "Welcome back"}
        subtitle="Manage your property portfolio, review incoming applications, and monitor listing status."
        badge={
          <DashboardStatusBadge tone={token ? "success" : "warning"}>
            {token ? "Live API" : "UI Preview"}
          </DashboardStatusBadge>
        }
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/properties"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-navy transition-colors hover:bg-background"
            >
              View properties
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Button
              size="sm"
              className="h-10 shrink-0 px-4"
              disabled={!token}
              title={
                !token ? "Sign in as a landlord to create a listing" : undefined
              }
              onClick={() => setShowCreateForm((prev) => !prev)}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              {showCreateForm ? "Close form" : "Add property"}
            </Button>
          </div>
        }
      />

      {showCreateForm && token && (
        <CreatePropertyForm
          token={token}
          onCancel={() => setShowCreateForm(false)}
          onCreated={(property) => {
            setCreatedListings((prev) => [property, ...prev]);
            setShowCreateForm(false);
          }}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Total properties"
          value={createdListings.length > 0 ? String(createdListings.length) : "—"}
          meta={
            createdListings.length > 0
              ? "Created in this session"
              : "Awaiting portfolio endpoint"
          }
          icon={Building2}
          tone="primary"
        />
        <DashboardStatCard
          label="Published listings"
          value={createdListings.length > 0 ? String(publishedCount) : "—"}
          meta={
            createdListings.length > 0
              ? "Available in this session"
              : "Awaiting portfolio endpoint"
          }
          icon={ShieldCheck}
          tone="success"
        />
        <DashboardStatCard
          label="Pending approvals"
          value={token ? String(pendingCount) : "—"}
          meta={
            token ? "Applications awaiting review" : "Sign in to review requests"
          }
          icon={ClipboardList}
          tone="warning"
        />
        <DashboardStatCard
          label="Occupancy rate"
          value="—"
          meta="Not connected yet"
          icon={TrendingUp}
          tone="neutral"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <DashboardSection
          title="Property portfolio"
          description="Properties created in this session appear here immediately."
        >
          {createdListings.length === 0 ? (
            <DashboardEmptyState
              icon={Building2}
              title="No landlord listings loaded"
              description="Sign in as a landlord and click Add property above to publish a new listing."
              action={
                <Link
                  href="/properties"
                  className="inline-flex h-10 items-center justify-center rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-navy transition-colors hover:bg-background"
                >
                  Browse public marketplace
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-border">
              {createdListings.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted">
                      {item.area}, {item.city} · ETB {item.monthlyRent}/mo ·{" "}
                      {item.propertyType}
                    </p>
                  </div>
                  <DashboardStatusBadge tone="primary">
                    {item.status}
                  </DashboardStatusBadge>
                </li>
              ))}
            </ul>
          )}
        </DashboardSection>

        <DashboardSection
          title="Application activity"
          description="Incoming tenant requests synced from the RentSafe API."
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
          ) : appsError ? (
            <p className="py-4 text-sm text-danger">{appsError}</p>
          ) : visibleApplications.length === 0 ? (
            <DashboardEmptyState
              icon={ClipboardList}
              title="No applications to review"
              description="Applications submitted to your properties will appear in this queue."
            />
          ) : (
            <ul className="divide-y divide-border">
              {visibleApplications.map((app) => (
                <li
                  key={app.id}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">
                      {app.property?.title ?? `Property ${app.propertyId}`}
                    </p>
                    <p className="text-xs text-muted">
                      {app.tenant?.fullName ?? "Tenant applicant"}
                      {app.createdAt
                        ? ` · ${new Date(app.createdAt).toLocaleDateString()}`
                        : ""}
                    </p>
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
    </div>
  );
}
