import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PropertyDiscoveryClient } from "@/components/marketplace/property-discovery-client";
import { Container } from "@/components/ui/container";
import { PropertyCardSkeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Explore Properties",
  description:
    "Search and filter illustrative rental properties in Dire Dawa, Ethiopia by location, type, price, bedrooms, and availability.",
};

function DiscoveryFallback() {
  return (
    <Container className="py-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
        <PropertyCardSkeleton />
      </div>
    </Container>
  );
}

export default function PropertiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<DiscoveryFallback />}>
          <PropertyDiscoveryClient />
        </Suspense>
      </main>
      <SiteFooter year={2026} />
    </div>
  );
}
