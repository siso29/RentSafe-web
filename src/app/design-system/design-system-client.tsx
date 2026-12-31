"use client";

import { useState } from "react";
import { ArrowRight, Plus, Search, Trash2, User } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import type { DashboardRole } from "@/components/layout/dashboard-sidebar";
import { PropertyCard } from "@/components/marketplace/property-card";
import { SearchBar, type SearchQueryValues } from "@/components/marketplace/search-bar";
import { FilterPanel } from "@/components/marketplace/filter-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PropertyCardSkeleton, Skeleton } from "@/components/ui/skeleton";
import type { FilterValues, PropertyPreview } from "@/types/property";

const COLOR_TOKENS = [
  { name: "Primary", hex: "#2563EB", className: "bg-primary" },
  { name: "Primary hover", hex: "#1D4ED8", className: "bg-primary-hover" },
  { name: "Navy", hex: "#142B4A", className: "bg-navy" },
  { name: "Success", hex: "#10B981", className: "bg-success" },
  { name: "Background", hex: "#F5F7FA", className: "bg-background border border-border" },
  { name: "Surface", hex: "#FFFFFF", className: "bg-surface border border-border" },
  { name: "Border", hex: "#E2E8F0", className: "bg-border" },
  { name: "Foreground", hex: "#172033", className: "bg-foreground" },
  { name: "Muted", hex: "#64748B", className: "bg-muted" },
  { name: "Error", hex: "#DC2626", className: "bg-error" },
  { name: "Warning", hex: "#D97706", className: "bg-warning" },
];

const PREVIEW_PROPERTIES: PropertyPreview[] = [
  {
    id: "preview-1",
    title: "Modern Two-Bedroom Apartment",
    location: "Kefira, Dire Dawa (sample)",
    monthlyRent: 8500,
    currency: "ETB",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 78,
    availability: "available",
    verificationStatus: "unverified",
  },
  {
    id: "preview-2",
    title: "Family Compound House",
    location: "Sabian, Dire Dawa (sample)",
    monthlyRent: 12000,
    currency: "ETB",
    propertyType: "house",
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 140,
    availability: "available",
    verificationStatus: "pending",
  },
  {
    id: "preview-3",
    title: "Quiet Single Room",
    location: "Gende Kore, Dire Dawa (sample)",
    monthlyRent: 3500,
    currency: "ETB",
    propertyType: "room",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 26,
    availability: "rented",
    verificationStatus: "unverified",
  },
];

function SectionHeader({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div id={id} className="scroll-mt-24 border-b border-border pb-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy">
        {title}
      </h2>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </div>
  );
}

export function DesignSystemClient() {
  const [savedIds, setSavedIds] = useState<string[]>(["preview-1"]);
  const [role, setRole] = useState<DashboardRole>("tenant");
  const [lastSearch, setLastSearch] = useState<SearchQueryValues | null>(null);
  const [lastFilter, setLastFilter] = useState<FilterValues | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  function toggleSave(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteHeader previewNote="Internal preview" />

      <main className="py-10 sm:py-14">
        <Container className="space-y-14">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-[var(--shadow-subtle)] sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">Internal Development Preview</Badge>
              <Badge variant="warning">Illustrative UI Data Only</Badge>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              RentSafe Design System
            </h1>
            <p className="mt-2 max-w-2xl text-base text-muted">
              Foundational tokens, accessible primitives, layout shells, and
              marketplace components shared across the public site and tenant,
              landlord, and admin dashboards.
            </p>
          </div>

          <section className="space-y-6">
            <SectionHeader
              id="typography-preview"
              eyebrow="01 · Foundations"
              title="Typography & Color Tokens"
              description="Inter font scale and the approved RentSafe blue, white, and navy palette."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Type Scale (Inter)</CardTitle>
                  <CardDescription>
                    Semantic hierarchy for marketplace headings and body text.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-xs text-muted">Display / H1 · 36px Bold</p>
                    <p className="text-4xl font-bold tracking-tight text-navy">
                      Find your next home
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Heading / H2 · 24px Bold</p>
                    <p className="text-2xl font-bold tracking-tight text-navy">
                      Featured rentals in Dire Dawa
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Title / H3 · 16px Semibold</p>
                    <p className="text-base font-semibold text-navy">
                      Modern Two-Bedroom Apartment
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Body · 14px Regular</p>
                    <p className="text-sm leading-relaxed text-muted">
                      Clear rental terms, direct application tracking, and
                      structured listing details without visual clutter.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Color Tokens</CardTitle>
                  <CardDescription>
                    Defined in Tailwind v4 CSS-first theme variables.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {COLOR_TOKENS.map((token) => (
                      <div
                        key={token.name}
                        className="overflow-hidden rounded-xl border border-border bg-surface"
                      >
                        <div className={`h-12 w-full ${token.className}`} />
                        <div className="p-2.5">
                          <p className="text-xs font-semibold text-foreground">
                            {token.name}
                          </p>
                          <p className="font-mono text-[11px] text-muted">
                            {token.hex}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeader
              id="buttons-preview"
              eyebrow="02 · Actions"
              title="Buttons & Badges"
              description="Accessible button variants, sizes, loading states, and semantic status badges."
            />

            <Card>
              <CardContent className="space-y-6 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="primary" isLoading>
                    Loading
                  </Button>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  <Button size="sm" leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}>
                    Small
                  </Button>
                  <Button size="md" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
                    Medium
                  </Button>
                  <Button size="lg">Large action</Button>
                  <Button variant="outline" size="icon" aria-label="Search properties">
                    <Search className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="destructive" size="icon" aria-label="Delete item">
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="primary">Primary</Badge>
                  <Badge variant="success">Available</Badge>
                  <Badge variant="warning">Pending review</Badge>
                  <Badge variant="error">Declined</Badge>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
            <SectionHeader
              id="forms-preview"
              eyebrow="03 · Forms"
              title="Inputs, Selects & Validation"
              description="Native accessible form controls with explicit labels, hints, and error states."
            />

            <Card>
              <CardContent className="grid gap-5 pt-6 md:grid-cols-2">
                <Input
                  label="Full name"
                  placeholder="Enter your full name"
                  hint="Shown to landlords when submitting an application."
                  leftIcon={<User className="h-4 w-4" />}
                />
                <Input
                  label="Monthly rent (ETB)"
                  type="number"
                  defaultValue="-500"
                  error="Monthly rent must be a positive amount."
                />
                <Select
                  label="Property category"
                  defaultValue="apartment"
                  options={[
                    { value: "house", label: "House" },
                    { value: "apartment", label: "Apartment" },
                    { value: "room", label: "Room" },
                  ]}
                  hint="Choose the listing category."
                />
                <Input
                  label="Disabled field"
                  value="Dire Dawa"
                  disabled
                  readOnly
                />
              </CardContent>
            </Card>
          </section>

          <section className="space-y-6">
            <SectionHeader
              id="marketplace-preview"
              eyebrow="04 · Marketplace"
              title="Search Bar, Filter Panel & Property Cards"
              description="Reusable discovery components with illustrative sample data (not real listings)."
            />

            <SearchBar onSearch={(values) => setLastSearch(values)} />
            {lastSearch && (
              <p className="text-xs text-muted">
                Preview search submitted: location &ldquo;{lastSearch.location || "any"}&rdquo;, type &ldquo;{lastSearch.propertyType}&rdquo;, budget &ldquo;{lastSearch.budget}&rdquo;.
              </p>
            )}

            <FilterPanel
              onApply={(values) => setLastFilter(values)}
              onReset={() => setLastFilter(null)}
            />
            {lastFilter && (
              <p className="text-xs text-muted">
                Preview filters applied: {lastFilter.propertyType}, min &ldquo;{lastFilter.minPrice || "0"}&rdquo;, max &ldquo;{lastFilter.maxPrice || "any"}&rdquo;, availability &ldquo;{lastFilter.availability}&rdquo;.
              </p>
            )}

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PREVIEW_PROPERTIES.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isSaved={savedIds.includes(property.id)}
                  onToggleSave={toggleSave}
                  onView={() => undefined}
                />
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeader
              id="feedback-preview"
              eyebrow="05 · States & Feedback"
              title="Cards, Skeletons, Empty & Error States"
              description="Consistent loading, empty, and recoverable error patterns."
            />

            <div className="grid gap-6 md:grid-cols-3">
              <Card interactive>
                <CardHeader>
                  <CardTitle>Interactive card</CardTitle>
                  <CardDescription>
                    Subtle border and shadow elevation on hover.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted">
                  Uses surface white, 16px border radius, and restrained Navy-tinted shadow.
                </CardContent>
                <CardFooter>
                  <span className="text-xs text-muted">Standard footer</span>
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </CardFooter>
              </Card>

              <PropertyCardSkeleton />

              <Card>
                <CardHeader>
                  <CardTitle>Inline skeletons</CardTitle>
                  <CardDescription>Respects prefers-reduced-motion.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-9 w-32 rounded-[10px]" />
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <EmptyState
                icon={Search}
                title="No matching properties"
                description="Try expanding your budget or clearing one of your selected filters."
                action={<Button variant="outline" size="sm">Reset filters</Button>}
              />
              <ErrorState
                message="Unable to load listings right now. Check your connection and try again."
                onRetry={() => setRetryCount((count) => count + 1)}
                retryLabel={retryCount > 0 ? `Retry (${retryCount})` : "Try again"}
              />
            </div>
          </section>

          <section className="space-y-6">
            <SectionHeader
              id="dashboard-preview"
              eyebrow="06 · Workspace Shell"
              title="Role-Configured Dashboard Shell"
              description="One reusable sidebar and shell configured for tenant, landlord, and admin workspaces."
            />

            <div className="flex flex-wrap gap-2">
              {(["tenant", "landlord", "admin"] as const).map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={role === item ? "primary" : "outline"}
                  onClick={() => setRole(item)}
                  className="capitalize"
                >
                  {item} view
                </Button>
              ))}
            </div>

            <DashboardShell
              role={role}
              title={
                role === "tenant"
                  ? "Tenant Dashboard"
                  : role === "landlord"
                    ? "Landlord Dashboard"
                    : "Admin Console"
              }
              subtitle="Layout shell preview — no live auth or backend data connected."
              actions={<Button size="sm">Primary action</Button>}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Content area</CardTitle>
                    <CardDescription>
                      Responsive workspace panel for tables, cards, and forms.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted">
                    Sidebar collapses cleanly to a mobile toggle below the `lg` breakpoint.
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Secondary panel</CardTitle>
                    <CardDescription>
                      Uses identical border, radius, and typography tokens.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted">
                    No fabricated statistics are displayed in this shell preview.
                  </CardContent>
                </Card>
              </div>
            </DashboardShell>
          </section>

          <section id="layout-preview" className="scroll-mt-24 space-y-2 text-sm text-muted">
            <p className="font-semibold text-navy">Preview notes</p>
            <p>
              Header and footer components appear at the top and bottom of this internal route using safe local anchor links. Production routes will be wired in upcoming units.
            </p>
          </section>
        </Container>
      </main>

      <SiteFooter />
    </div>
  );
}
