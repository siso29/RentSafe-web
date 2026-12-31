import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LandlordDashboardView } from "@/components/dashboards/role-dashboards";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Landlord Dashboard",
  description: "Preview of the RentSafe landlord workspace.",
  robots: { index: false, follow: false },
};

export default function LandlordDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-8 sm:py-12">
        <Container>
          <LandlordDashboardView />
        </Container>
      </main>
      <SiteFooter year={2026} />
    </div>
  );
}
