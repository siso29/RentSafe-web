import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { AdminPropertiesClient } from "@/components/dashboard/admin-properties-client";

export const metadata: Metadata = {
  title: "Property Approvals",
  description: "Review RentSafe marketplace property listings.",
  robots: { index: false, follow: false },
};

export default function AdminPropertiesPage() {
  return (
    <DashboardShellV2 role="admin" activeId="properties">
      <AdminPropertiesClient />
    </DashboardShellV2>
  );
}
