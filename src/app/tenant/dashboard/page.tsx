import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { TenantOverviewClient } from "@/components/dashboard/tenant-overview-client";

export const metadata: Metadata = {
  title: "Tenant Dashboard",
  description: "Preview of the RentSafe tenant workspace.",
  robots: { index: false, follow: false },
};

export default function TenantDashboardPage() {
  return (
    <DashboardShellV2 role="tenant" activeId="overview">
      <TenantOverviewClient />
    </DashboardShellV2>
  );
}
