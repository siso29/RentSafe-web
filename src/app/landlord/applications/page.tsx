import type { Metadata } from "next";
import { DashboardShellV2 } from "@/components/dashboard/dashboard-shell";
import { LandlordApplicationsClient } from "@/components/dashboard/landlord-applications-client";

export const metadata: Metadata = {
  title: "Applications",
  description: "Review and manage tenant rental applications on RentSafe.",
  robots: { index: false, follow: false },
};

export default function LandlordApplicationsPage() {
  return (
    <DashboardShellV2 role="landlord" activeId="applications">
      <LandlordApplicationsClient />
    </DashboardShellV2>
  );
}
