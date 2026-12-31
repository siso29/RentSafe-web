import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AdminDashboardView } from "@/components/dashboards/role-dashboards";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Preview of the RentSafe administrator console.",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-8 sm:py-12">
        <Container>
          <AdminDashboardView />
        </Container>
      </main>
      <SiteFooter year={2026} />
    </div>
  );
}
