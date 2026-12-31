"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Bath,
  BedDouble,
  Building2,
  Heart,
  Home,
  MapPin,
  Maximize2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatEtb } from "@/lib/utils";
import type { PropertyPreview, PropertyType } from "@/types/property";

export interface PropertyCardProps {
  property: PropertyPreview;
  href?: string;
  isSaved?: boolean;
  onToggleSave?: (propertyId: string) => void;
  onView?: (propertyId: string) => void;
  className?: string;
}

const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  house: "House",
  apartment: "Apartment",
  room: "Room",
};

export function PropertyCard({
  property,
  href,
  isSaved = false,
  onToggleSave,
  onView,
  className,
}: PropertyCardProps) {
  const PlaceholderIcon = property.propertyType === "apartment" ? Building2 : Home;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-subtle)] transition-shadow duration-200 hover:border-border-strong hover:shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {property.imageUrl ? (
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200/70 text-slate-400">
            <PlaceholderIcon className="h-9 w-9" aria-hidden="true" />
            <span className="text-xs font-medium text-muted">
              Illustrative preview
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {property.availability === "available" && (
            <Badge variant="success">Available</Badge>
          )}
          {property.availability === "rented" && (
            <Badge variant="neutral">Rented</Badge>
          )}
          {property.availability === "unavailable" && (
            <Badge variant="warning">Unavailable</Badge>
          )}
          <Badge variant="neutral">{PROPERTY_TYPE_LABELS[property.propertyType]}</Badge>
        </div>

        {onToggleSave && (
          <button
            type="button"
            onClick={() => onToggleSave(property.id)}
            aria-label={
              isSaved
                ? `Remove ${property.title} from favorites`
                : `Save ${property.title} to favorites`
            }
            aria-pressed={isSaved}
            className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-surface/95 text-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-surface cursor-pointer"
          >
            <Heart
              className={cn(
                "h-4.5 w-4.5 transition-colors",
                isSaved ? "fill-error text-error" : "text-foreground",
              )}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug text-navy line-clamp-1">
            {href ? (
              <Link
                href={href}
                className="transition-colors hover:text-primary"
              >
                {property.title}
              </Link>
            ) : onView ? (
              <button
                type="button"
                onClick={() => onView(property.id)}
                className="text-left transition-colors hover:text-primary cursor-pointer"
              >
                {property.title}
              </button>
            ) : (
              property.title
            )}
          </h3>
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <span className="truncate">{property.location}</span>
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3.5 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" aria-hidden="true" />
            {property.bedrooms} {property.bedrooms === 1 ? "bed" : "beds"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4" aria-hidden="true" />
            {property.bathrooms} {property.bathrooms === 1 ? "bath" : "baths"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            {property.areaSqm} m&sup2;
          </span>
        </div>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-4">
          <p className="text-lg font-bold tracking-tight text-primary">
            {formatEtb(property.monthlyRent, property.currency)}
            <span className="ml-1 text-xs font-medium text-muted">/ month</span>
          </p>
          {property.verificationStatus === "pending" && (
            <Badge variant="warning">Pending review</Badge>
          )}
        </div>
      </div>
    </article>
  );
}
