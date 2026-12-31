"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  BarChart3,
  Building2,
  Flag,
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
import { rentsafeApi } from "@/lib/api/rentsafe-api";

export function AdminOverviewClient() {
  const { user } = useAuth();
  const [totalProperties, setTotalProperties] = useState<number | null>(null);
  const isLive = totalProperties !== null;

  useEffect(() => {
    let active = true;
    rentsafeApi
      .listProperties(new URLSearchParams({ limit: "1" }))
      .then((res) => {
        if (active) setTotalProperties(res.meta.total);
      })
      .catch(() => {
        if (active) setTotalProperties(null);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title={user ? `Admin Console — ${user.fullName}` : "Admin Overview"}
        subtitle="Platform moderation, property verification queues, and marketplace operations."
        badge={
          <DashboardStatusBadge tone={isLive ? "success" : "warning"}>
            {isLive ? "Live API" : "UI Preview"}
          </DashboardStatusBadge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Total properties"
          value={isLive ? String(totalProperties) : "—"}
          meta={isLive ? "Fetched from RentSafe API" : "Awaiting API connection"}
          icon={Building2}
          tone="primary"
        />
        <DashboardStatCard
          label="Pending approvals"
          value="—"
          meta="Moderation queue pending"
          icon={ShieldCheck}
          tone="warning"
        />
        <DashboardStatCard
          label="Registered users"
          value="—"
          meta="Admin users endpoint pending"
          icon={Users}
          tone="success"
        />
        <DashboardStatCard
          label="Open reports"
          value="—"
          meta="Moderation workflow pending"
          icon={Flag}
          tone="danger"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <DashboardSection
          title="Marketplace analytics"
          description="Live listing volume and application trends will appear once connected to backend telemetry."
        >
          <DashboardEmptyState
            icon={BarChart3}
            title="Analytics unavailable in preview mode"
            description="No fabricated charts or sample metrics are shown. Connect the admin analytics endpoint to populate live data."
          />
        </DashboardSection>

        <DashboardSection
          title="Recent platform activity"
          description="Moderation events and audit logs will stream here."
        >
          <DashboardEmptyState
            icon={Activity}
            title="No audit events loaded"
            description="Administrative actions will be recorded and displayed here once connected."
          />
        </DashboardSection>
      </div>

      <DashboardSection
        title="Property approval queue"
        description="Pending landlord listings requiring review before appearing as verified."
      >
        <DashboardEmptyState
          icon={ShieldCheck}
          title="Approval queue is not connected yet"
          description="Connect the NestJS moderation endpoints to review, approve, or reject submitted listings."
        />
      </DashboardSection>
    </div>
  );
}
