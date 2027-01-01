import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { TenantApplicationsClient } from "@/components/dashboard/tenant-applications-client";

export const metadata: Metadata = {
  title: "My Applications",
  description: "Track your RentSafe rental applications.",
  robots: { index: false, follow: false },
};

export default function TenantApplicationsPage() {
  return (
    <DashboardShellV2 role="tenant" activeId="applications">
      <TenantApplicationsClient />
    </DashboardShellV2>
  );
}
