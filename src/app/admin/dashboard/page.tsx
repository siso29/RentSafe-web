import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { AdminOverviewClient } from "@/components/dashboard/admin-overview-client";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Preview of the RentSafe admin control center.",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return (
    <DashboardShellV2 role="admin" activeId="overview">
      <AdminOverviewClient />
    </DashboardShellV2>
  );
}
