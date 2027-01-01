"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Clock,
  Heart,
  Search,
  Sparkles,
} from "lucide-react";
import {
  DashboardEmptyState,
  DashboardPageHeader,
  DashboardSection,
  DashboardStatCard,
  DashboardStatusBadge,
} from "@/components/dashboard/dashboard-primitives";
import { PropertyCard } from "@/components/marketplace/property-card";
import { useAuth } from "@/components/providers/auth-provider";
import { useFavorites } from "@/components/providers/favorites-provider";
import { Button } from "@/components/ui/button";
import {
  rentsafeApi,
  type ApiTenantApplication,
} from "@/lib/api/rentsafe-api";
import { MOCK_PROPERTIES } from "@/lib/marketplace/mock-properties";

function applicationTone(status: ApiTenantApplication["status"]) {
  switch (status) {
    case "ACCEPTED":
      return "success" as const;
    case "REJECTED":
      return "danger" as const;
    case "PENDING":
      return "warning" as const;
    default:
      return "neutral" as const;
  }
}

export function TenantOverviewClient() {
  const router = useRouter();
  const { user, token } = useAuth();
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [apiTotalListings, setApiTotalListings] = useState<number | null>(null);
  const [applications, setApplications] = useState<ApiTenantApplication[]>([]);
  const [appsStatus, setAppsStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [appsError, setAppsError] = useState<string | null>(null);

  const savedProperties = MOCK_PROPERTIES.filter((p) =>
    favoriteIds.includes(p.id),
  );
  const recommendedHomes = MOCK_PROPERTIES.slice(0, 3);
  const savedCount = favoriteIds.length;
  const isLive = apiTotalListings !== null;
  const visibleApplications = token ? applications : [];
  const pendingCount = visibleApplications.filter(
    (app) => app.status === "PENDING",
  ).length;
  const appsLoading = Boolean(token) && appsStatus === "loading";

  useEffect(() => {
    let active = true;
    rentsafeApi
      .listProperties(new URLSearchParams({ limit: "3" }))
      .then((res) => {
        if (active) setApiTotalListings(res.meta.total);
      })
      .catch(() => {
        if (active) setApiTotalListings(null);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!token) return;

    let active = true;
    rentsafeApi
      .listTenantApplications(token)
      .then((data) => {
        if (active) {
          setApplications(Array.isArray(data) ? data : []);
          setAppsError(null);
          setAppsStatus("ready");
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setAppsError(
            err instanceof Error
              ? err.message
              : "Could not load applications.",
          );
          setAppsStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (propertyType) params.set("type", propertyType);
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <div className="min-w-0 space-y-6">
      <DashboardPageHeader
        title={user ? `Welcome, ${user.fullName}` : "Welcome to your workspace"}
        subtitle="Discover rentals in Dire Dawa, track saved homes, and manage applications."
        badge={
          <DashboardStatusBadge tone={isLive ? "success" : "warning"}>
            {isLive ? "Live API" : "UI Preview"}
          </DashboardStatusBadge>
        }
        actions={
          <Link
            href="/properties"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Explore properties
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section
        aria-label="Quick property discovery"
        className="overflow-hidden rounded-2xl bg-navy p-5 text-white shadow-[var(--shadow-subtle)] sm:p-7"
      >
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
            Find your next home
          </p>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            Search rental listings in Dire Dawa
          </h2>
          <p className="text-sm text-slate-300">
            Filter by location, monthly budget, and property type.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]"
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Location or neighborhood..."
              aria-label="Search location"
              className="h-11 w-full rounded-[10px] border border-white/15 bg-white/10 pl-10 pr-4 text-sm text-white placeholder:text-slate-300 focus:border-primary focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <select
            aria-label="Monthly budget"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            className="h-11 w-full rounded-[10px] border border-white/15 bg-white/10 px-3 text-sm text-white focus:border-primary focus:bg-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <option value="" className="text-navy">
              Any budget
            </option>
            <option value="8000" className="text-navy">
              Up to ETB 8,000
            </option>
            <option value="15000" className="text-navy">
              Up to ETB 15,000
            </option>
            <option value="25000" className="text-navy">
              Up to ETB 25,000
            </option>
            <option value="40000" className="text-navy">
              Up to ETB 40,000
            </option>
          </select>

          <select
            aria-label="Property type"
            value={propertyType}
            onChange={(event) => setPropertyType(event.target.value)}
            className="h-11 w-full rounded-[10px] border border-white/15 bg-white/10 px-3 text-sm text-white focus:border-primary focus:bg-navy focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <option value="" className="text-navy">
              All types
            </option>
            <option value="apartment" className="text-navy">
              Apartment
            </option>
            <option value="house" className="text-navy">
              House
            </option>
            <option value="room" className="text-navy">
              Room
            </option>
          </select>

          <Button type="submit" size="md" className="h-11 shrink-0 px-6">
            Search
          </Button>
        </form>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardStatCard
          label="Saved properties"
          value={String(savedCount)}
          meta={
            savedCount === 0
              ? "Save listings while browsing"
              : "Stored in this browser"
          }
          icon={Heart}
          tone="primary"
        />
        <DashboardStatCard
          label="Active applications"
          value={token ? String(visibleApplications.length) : "—"}
          meta={
            token ? "Synced with RentSafe API" : "Sign in to view applications"
          }
          icon={ClipboardList}
          tone="success"
        />
        <DashboardStatCard
          label="Pending responses"
          value={token ? String(pendingCount) : "—"}
          meta={token ? "Awaiting landlord review" : "Sign in to track status"}
          icon={Clock}
          tone="warning"
        />
        <DashboardStatCard
          label={isLive ? "Live listings" : "Sample listings"}
          value={String(apiTotalListings ?? MOCK_PROPERTIES.length)}
          meta={
            isLive
              ? "Fetched from RentSafe API"
              : "Illustrative Dire Dawa dataset"
          }
          icon={Sparkles}
          tone="neutral"
        />
      </div>

      <DashboardSection
        title="Saved properties"
        description="Listings you bookmarked in this browser."
      >
        {savedProperties.length === 0 ? (
          <DashboardEmptyState
            icon={Heart}
            title="No saved properties yet"
            description="Tap the heart icon on any listing to keep track of homes you like."
            action={
              <Link
                href="/properties"
                className="inline-flex h-10 items-center justify-center rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-navy transition-colors hover:bg-background"
              >
                Browse properties
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
      </DashboardSection>

      <DashboardSection
        title="Recommended homes"
        description="Illustrative sample listings from the local preview dataset — browse the marketplace for live listings."
        actions={
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
          >
            Explore more
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recommendedHomes.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              href={`/properties/${property.id}`}
              isSaved={isFavorite(property.id)}
              onToggleSave={toggleFavorite}
            />
          ))}
        </div>
      </DashboardSection>

      <DashboardSection
        title="Application activity"
        description="Track rental applications synced directly from the RentSafe backend API."
      >
        {!token ? (
          <DashboardEmptyState
            icon={ClipboardList}
            title="Sign in to track your applications"
            description="Authenticate with your tenant account to view submitted rental applications and their review status."
            action={
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Sign in
              </Link>
            }
          />
        ) : appsLoading ? (
          <p className="py-6 text-sm text-muted">Loading applications…</p>
        ) : appsError ? (
          <p className="py-4 text-sm text-danger">{appsError}</p>
        ) : visibleApplications.length === 0 ? (
          <DashboardEmptyState
            icon={ClipboardList}
            title="No applications submitted yet"
            description="When you apply for a rental property, its review status will appear here."
            action={
              <Link
                href="/properties"
                className="inline-flex h-10 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Explore properties
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {visibleApplications.map((app) => (
              <li
                key={app.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-navy">
                    {app.property?.title ?? `Property ${app.propertyId}`}
                  </p>
                  {app.property && (
                    <p className="text-xs text-muted">
                      {app.property.area}, {app.property.city}
                    </p>
                  )}
                </div>
                <DashboardStatusBadge tone={applicationTone(app.status)}>
                  {app.status}
                </DashboardStatusBadge>
              </li>
            ))}
          </ul>
        )}
      </DashboardSection>
    </div>
  );
}
