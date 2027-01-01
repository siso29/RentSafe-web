import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { TenantSavedClient } from "@/components/dashboard/tenant-saved-client";

export const metadata: Metadata = {
  title: "Saved Homes",
  description: "Properties you bookmarked on RentSafe.",
  robots: { index: false, follow: false },
};

export default function TenantSavedPage() {
  return (
    <DashboardShellV2 role="tenant" activeId="saved">
      <TenantSavedClient />
    </DashboardShellV2>
  );
}
