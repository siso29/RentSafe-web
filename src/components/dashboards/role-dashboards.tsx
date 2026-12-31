"use client";

import Link from "next/link";
import { Building2, ClipboardList, Heart, ShieldCheck } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { PropertyCard } from "@/components/marketplace/property-card";
import { useFavorites } from "@/components/providers/favorites-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { MOCK_PROPERTIES } from "@/lib/marketplace/mock-properties";

export function TenantDashboardView() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const savedProperties = MOCK_PROPERTIES.filter((p) =>
    favoriteIds.includes(p.id),
  );

  return (
    <DashboardShell
      role="tenant"
      title="Tenant Dashboard"
      subtitle="Preview workspace — connect to RentSafe API for live applications and account sync."
      actions={
        <Link
          href="/properties"
          className="inline-flex min-h-9 items-center justify-center rounded-[10px] bg-primary px-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Browse listings
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Saved properties (local)</CardDescription>
              <CardTitle className="text-2xl text-navy">
                {savedProperties.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Applications</CardDescription>
              <CardTitle className="text-sm font-medium text-muted">
                Connect API to view live status
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Account sync</CardDescription>
              <CardTitle className="pt-1">
                <Badge variant="warning">Preview mode</Badge>
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        <section className="space-y-4">
          <h4 className="text-base font-semibold text-navy">Saved properties</h4>
          {savedProperties.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="No saved properties yet"
              description="Save any listing from the marketplace to keep it handy here."
              action={
                <Link
                  href="/properties"
                  className="inline-flex min-h-9 items-center justify-center rounded-[10px] border border-border-strong bg-surface px-3.5 text-sm font-semibold text-foreground hover:bg-background"
                >
                  Explore properties
                </Link>
              }
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {savedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  href={`/properties/${property.id}`}
                  isSaved={isFavorite(property.id)}
                  onToggleSave={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}

export function LandlordDashboardView() {
  return (
    <DashboardShell
      role="landlord"
      title="Landlord Dashboard"
      subtitle="Preview workspace for managing listings, availability, and tenant applications."
      actions={
        <Button size="sm" disabled>
          New listing (API soon)
        </Button>
      }
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Listings</CardDescription>
              <CardTitle className="text-sm font-medium text-muted">
                Connected to backend in next unit
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Applications</CardDescription>
              <CardTitle className="text-sm font-medium text-muted">
                Pending API integration
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Verification</CardDescription>
              <CardTitle className="pt-1">
                <Badge variant="neutral">Not submitted</Badge>
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        <EmptyState
          icon={Building2}
          title="Landlord listings connect to rentsafe-api"
          description="Your created listings, availability toggles, and incoming rental applications will appear here once authenticated API integration is enabled."
        />
      </div>
    </DashboardShell>
  );
}

export function AdminDashboardView() {
  return (
    <DashboardShell
      role="admin"
      title="Admin Console"
      subtitle="Preview workspace for user management, property moderation, and verification review."
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Moderation queue</CardDescription>
              <CardTitle className="text-sm font-medium text-muted">
                No live queue connected
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Verification requests</CardDescription>
              <CardTitle className="text-sm font-medium text-muted">
                Pending backend module
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Listing reports</CardDescription>
              <CardTitle className="text-sm font-medium text-muted">
                Pending backend module
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Verification workflow
              </CardTitle>
              <CardDescription>
                Admin review queue for landlord and property documents.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted">
              No properties are marked verified without a completed review.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
                Audit logging
              </CardTitle>
              <CardDescription>
                All moderation and role changes will be recorded server-side.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted">
              Connected once admin API routes are enabled.
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
