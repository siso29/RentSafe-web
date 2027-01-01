import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { LandlordPropertiesClient } from "@/components/dashboard/landlord-properties-client";

export const metadata: Metadata = {
  title: "My Properties",
  description: "Manage your RentSafe landlord property listings.",
  robots: { index: false, follow: false },
};

export default function LandlordPropertiesPage() {
  return (
    <DashboardShellV2 role="landlord" activeId="properties">
      <LandlordPropertiesClient />
    </DashboardShellV2>
  );
}
