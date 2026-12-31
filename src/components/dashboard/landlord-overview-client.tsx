"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  ClipboardList,
  Plus,
  ShieldCheck,
  Wrench,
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
import { CreatePropertyForm } from "@/components/dashboard/create-property-form";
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

  async function handleStatus(
    id: string,
    status: "ACCEPTED" | "REJECTED",
  ) {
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
        title={user ? `${user.fullName}'s Portfolio` : "Landlord Overview"}
        subtitle="Manage property listings, review tenant applications, and track maintenance."
        badge={
          <DashboardStatusBadge tone={token ? "success" : "warning"}>
            {token ? "Live API" : "UI Preview"}
          </DashboardStatusBadge>
        }
        actions={
          <Button
            size="sm"
            disabled={!token}
            title={!token ? "Sign in as a landlord to create a listing" : undefined}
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
            setCreatedListings((prev) => [property, ...prev]);
            setShowCreateForm(false);
          }}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Active listings"
          value="—"
          meta="Awaiting portfolio endpoint"
          icon={Building2}
          tone="primary"
        />
        <DashboardStatCard
          label="Pending applications"
          value={token ? String(pendingCount) : "—"}
          meta={
            token ? "Synced with RentSafe API" : "Sign in to review requests"
          }
          icon={ClipboardList}
          tone="success"
        />
        <DashboardStatCard
          label="Open maintenance"
          value="—"
          meta="Awaiting API connection"
          icon={Wrench}
          tone="warning"
        />
        <DashboardStatCard
          label="Verification status"
          value="—"
          meta="Review workflow pending"
          icon={ShieldCheck}
          tone="neutral"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <DashboardSection
          title="Recent applications"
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
                      {app.tenant?.email ? ` · ${app.tenant.email}` : ""}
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

        <DashboardSection
          title="Your listings"
          description="Properties created in this session appear here immediately."
        >
          {createdListings.length === 0 ? (
            <DashboardEmptyState
              icon={Building2}
              title="No landlord listings loaded"
              description="Click Add property above when signed in as a landlord to publish a new listing."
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
                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted">
                      {item.area}, {item.city} · ETB {item.monthlyRent}/mo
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
      </div>
    </div>
  );
}
