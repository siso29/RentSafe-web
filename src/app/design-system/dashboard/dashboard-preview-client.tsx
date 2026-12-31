"use client";

import { useState } from "react";
import { Building2, ClipboardList, Heart, ShieldCheck } from "lucide-react";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import {
  DashboardEmptyState,
  DashboardLoadingState,
  DashboardPageHeader,
  DashboardSection,
  DashboardStatCard,
  DashboardStatusBadge,
} from "@/components/dashboard/dashboard-primitives";
import { Button } from "@/components/ui/button";
import type { DashboardRole } from "@/lib/dashboard/types";

const ROLE_LABELS: Record<DashboardRole, string> = {
  admin: "Admin (Stripe × Vercel)",
  tenant: "Tenant (Airbnb × Linear)",
  landlord: "Landlord (Stripe × Host)",
};

export function DashboardPreviewClient() {
  const [role, setRole] = useState<DashboardRole>("admin");
  const [showSkeleton, setShowSkeleton] = useState(false);

  return (
    <DashboardShellV2 role={role} activeId="overview">
      <div className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-surface p-3 shadow-[var(--shadow-subtle)]">
          <span className="w-full px-1 text-xs font-semibold uppercase tracking-wide text-muted sm:w-auto sm:px-2">
            Preview role:
          </span>
          {(["admin", "tenant", "landlord"] as const).map((item) => (
            <Button
              key={item}
              size="sm"
              variant={role === item ? "primary" : "outline"}
              className="max-w-full whitespace-normal text-left sm:whitespace-nowrap"
              onClick={() => setRole(item)}
            >
              {ROLE_LABELS[item]}
            </Button>
          ))}
          <Button
            size="sm"
            variant="ghost"
            className="sm:ml-auto"
            onClick={() => setShowSkeleton((prev) => !prev)}
          >
            {showSkeleton ? "Show content" : "Show loading state"}
          </Button>
        </div>

        <DashboardPageHeader
          title={
            role === "admin"
              ? "Admin Overview"
              : role === "tenant"
                ? "Tenant Overview"
                : "Landlord Overview"
          }
          subtitle="Unit 08A shared dashboard foundation preview — no live auth or fabricated metrics."
          badge={<DashboardStatusBadge tone="warning">UI Preview</DashboardStatusBadge>}
        />

        {showSkeleton ? (
          <DashboardLoadingState />
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <DashboardStatCard
                label="Properties"
                value="—"
                meta="Awaiting API connection"
                icon={Building2}
                tone="primary"
              />
              <DashboardStatCard
                label="Applications"
                value="—"
                meta="Awaiting API connection"
                icon={ClipboardList}
                tone="success"
              />
              <DashboardStatCard
                label="Saved homes"
                value="—"
                meta="Awaiting session sync"
                icon={Heart}
                tone="neutral"
              />
              <DashboardStatCard
                label="Verification"
                value="—"
                meta="Review workflow pending"
                icon={ShieldCheck}
                tone="warning"
              />
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
              <DashboardSection
                title="Main workspace section"
                description="Consistent card surface, radius, border, and typography shared across all three roles."
              >
                <DashboardEmptyState
                  icon={Building2}
                  title="Role overview content arrives in Units 08B–10C"
                  description="This internal route verifies the shared sidebar, header, stat cards, and responsive shell before building full role pages."
                />
              </DashboardSection>

              <DashboardSection
                title="Status badge tokens"
                description="Shared semantic tones used across tables and cards."
              >
                <div className="flex flex-wrap gap-2">
                  <DashboardStatusBadge tone="neutral">Draft</DashboardStatusBadge>
                  <DashboardStatusBadge tone="primary">In review</DashboardStatusBadge>
                  <DashboardStatusBadge tone="success">Available</DashboardStatusBadge>
                  <DashboardStatusBadge tone="warning">Pending</DashboardStatusBadge>
                  <DashboardStatusBadge tone="danger">Rejected</DashboardStatusBadge>
                </div>
              </DashboardSection>
            </div>
          </>
        )}
      </div>
    </DashboardShellV2>
  );
}
