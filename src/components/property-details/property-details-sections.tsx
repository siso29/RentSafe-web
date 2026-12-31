import {
  AirVent,
  Bath,
  BedDouble,
  Building2,
  Car,
  Home,
  Info,
  MapPin,
  Maximize2,
  Shield,
  Sofa,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
  Zap,
  Droplets,
  DoorClosed,
  type LucideIcon,
} from "lucide-react";
import { PropertyCard } from "@/components/marketplace/property-card";
import { PropertyActions } from "@/components/property-details/property-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  formatPropertyPrice,
  getPropertyAvailabilityLabel,
} from "@/lib/marketplace/mock-properties";
import { formatEtb } from "@/lib/utils";
import type {
  FurnishedStatus,
  PropertyAmenity,
  PropertyPreview,
  PropertyType,
} from "@/types/property";

const TYPE_LABELS: Record<PropertyType, string> = {
  apartment: "Apartment",
  house: "House",
  room: "Room",
};

const FURNISHED_LABELS: Record<FurnishedStatus, string> = {
  furnished: "Furnished",
  "semi-furnished": "Semi-furnished",
  unfurnished: "Unfurnished",
};

const AMENITY_META: Record<PropertyAmenity, { label: string; icon: LucideIcon }> = {
  wifi: { label: "Wi-Fi", icon: Wifi },
  water: { label: "Water supply", icon: Droplets },
  electricity: { label: "Electricity", icon: Zap },
  parking: { label: "Parking", icon: Car },
  security: { label: "Security", icon: Shield },
  "air-conditioning": { label: "Air conditioning", icon: AirVent },
  furnished: { label: "Furnished", icon: Sofa },
  kitchen: { label: "Kitchen", icon: UtensilsCrossed },
  "private-bathroom": { label: "Private bathroom", icon: DoorClosed },
  laundry: { label: "Laundry", icon: WashingMachine },
};

export function PropertyOverview({ property }: { property: PropertyPreview }) {
  const TypeIcon = property.propertyType === "apartment" ? Building2 : Home;

  const stats = [
    { label: "Bedrooms", value: `${property.bedrooms}`, icon: BedDouble },
    { label: "Bathrooms", value: `${property.bathrooms}`, icon: Bath },
    { label: "Property type", value: TYPE_LABELS[property.propertyType], icon: TypeIcon },
    { label: "Size", value: `${property.areaSqm} m²`, icon: Maximize2 },
    {
      label: "Furnishing",
      value: property.furnishedStatus
        ? FURNISHED_LABELS[property.furnishedStatus]
        : "Not specified",
      icon: Sofa,
    },
  ];

  return (
    <section aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-lg font-semibold text-navy">
        Property overview
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted">{label}</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-navy">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PropertyDescription({ property }: { property: PropertyPreview }) {
  return (
    <section aria-labelledby="description-heading" className="border-t border-border pt-8">
      <h2 id="description-heading" className="text-lg font-semibold text-navy">
        Description
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
        {property.description ?? "Property description not specified."}
      </p>
    </section>
  );
}

export function PropertyAmenities({ property }: { property: PropertyPreview }) {
  const amenities = property.amenities ?? [];

  return (
    <section aria-labelledby="amenities-heading" className="border-t border-border pt-8">
      <h2 id="amenities-heading" className="text-lg font-semibold text-navy">
        Amenities
      </h2>
      {amenities.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Amenities not specified.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {amenities.map((key) => {
            const meta = AMENITY_META[key];
            const Icon = meta.icon;
            return (
              <li
                key={key}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-3 text-sm font-medium text-foreground"
              >
                <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{meta.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export function PropertyRentalTerms({ property }: { property: PropertyPreview }) {
  const terms = [
    { label: "Monthly rent", value: `${formatPropertyPrice(property)} / month` },
    {
      label: "Security deposit",
      value: property.deposit !== undefined ? formatEtb(property.deposit, property.currency) : "Not specified",
    },
    { label: "Minimum lease", value: property.minimumLease ?? "Not specified" },
    { label: "Availability date", value: property.availabilityDate ?? "Not specified" },
    { label: "Utilities", value: property.utilityTerms ?? "Not specified" },
    {
      label: "Furnishing",
      value: property.furnishedStatus
        ? FURNISHED_LABELS[property.furnishedStatus]
        : "Not specified",
    },
    { label: "Pet policy", value: property.petPolicy ?? "Not specified" },
  ];

  return (
    <section aria-labelledby="terms-heading" className="border-t border-border pt-8">
      <h2 id="terms-heading" className="text-lg font-semibold text-navy">
        Rental terms
      </h2>
      <dl className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
        {terms.map((term) => (
          <div
            key={term.label}
            className="flex flex-col justify-between gap-1 px-5 py-3.5 sm:flex-row sm:items-center"
          >
            <dt className="text-sm text-muted">{term.label}</dt>
            <dd className="text-sm font-semibold text-navy">{term.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function PropertyLocation({ property }: { property: PropertyPreview }) {
  return (
    <section aria-labelledby="location-heading" className="border-t border-border pt-8">
      <h2 id="location-heading" className="text-lg font-semibold text-navy">
        Location
      </h2>
      <div className="mt-4 flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-navy">
            {property.location}, Ethiopia
          </p>
          <p className="mt-1 text-sm text-muted">
            Exact street address, map pin, and coordinates are not included in
            this illustrative preview. Detailed location data will be supported
            when real property listings and backend services are connected.
          </p>
        </div>
      </div>
    </section>
  );
}

export function PropertySummaryCard({ property }: { property: PropertyPreview }) {
  const availabilityLabel = getPropertyAvailabilityLabel(property);

  return (
    <Card className="lg:sticky lg:top-24 shadow-[var(--shadow-card)]">
      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge
            variant={
              property.availability === "available"
                ? "success"
                : property.availability === "unavailable"
                  ? "warning"
                  : "neutral"
            }
          >
            {availabilityLabel}
          </Badge>
          <Badge variant="warning">Illustrative</Badge>
        </div>

        <div>
          <CardTitle className="text-2xl font-bold text-primary">
            {formatPropertyPrice(property)}
            <span className="ml-1.5 text-sm font-medium text-muted">/ month</span>
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <dl className="space-y-2.5 border-y border-border py-4 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted">Property type</dt>
            <dd className="font-semibold text-navy">
              {TYPE_LABELS[property.propertyType]}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted">Security deposit</dt>
            <dd className="font-semibold text-navy">
              {property.deposit !== undefined
                ? formatEtb(property.deposit, property.currency)
                : "Not specified"}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted">Minimum lease</dt>
            <dd className="font-semibold text-navy">
              {property.minimumLease ?? "Not specified"}
            </dd>
          </div>
        </dl>

        <PropertyActions propertyId={property.id} propertyTitle={property.title} fullWidth />

        <div className="flex items-start gap-2.5 rounded-xl border border-border bg-background p-3.5 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            Rental inquiries and online applications are not yet connected.
            This page demonstrates the browsing experience using illustrative
            data. Favorites are session-only and not synced to an account.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function RelatedProperties({
  properties,
}: {
  properties: PropertyPreview[];
}) {
  if (properties.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-heading"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="mb-6">
        <h2 id="related-heading" className="text-2xl font-bold tracking-tight text-navy">
          Similar properties
        </h2>
        <p className="mt-1 text-sm text-muted">
          Matched deterministically from the illustrative dataset by type, price, and bedrooms.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((item) => (
          <PropertyCard
            key={item.id}
            property={item}
            href={`/properties/${item.id}`}
          />
        ))}
      </div>
    </section>
  );
}
