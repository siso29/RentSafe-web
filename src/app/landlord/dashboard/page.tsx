import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { LandlordOverviewClient } from "@/components/dashboard/landlord-overview-client";

export const metadata: Metadata = {
  title: "Landlord Dashboard",
  description: "Preview of the RentSafe landlord workspace.",
  robots: { index: false, follow: false },
};

export default function LandlordDashboardPage() {
  return (
    <DashboardShellV2 role="landlord" activeId="overview">
      <LandlordOverviewClient />
    </DashboardShellV2>
  );
}
