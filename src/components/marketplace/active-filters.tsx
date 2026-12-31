"use client";

import { X } from "lucide-react";
import { formatEtb } from "@/lib/utils";
import type { DiscoveryQuery } from "@/lib/marketplace/filters";

export interface ActiveFiltersProps {
  query: DiscoveryQuery;
  onRemove: (patch: Partial<DiscoveryQuery>) => void;
  onClearAll: () => void;
}

const TYPE_LABELS: Record<string, string> = {
  apartment: "Apartment",
  house: "House",
  room: "Room",
};

const AVAILABILITY_LABELS: Record<string, string> = {
  available: "Available",
  rented: "Rented",
  unavailable: "Unavailable",
};

export function ActiveFilters({
  query,
  onRemove,
  onClearAll,
}: ActiveFiltersProps) {
  const chips: { key: string; label: string; patch: Partial<DiscoveryQuery> }[] =
    [];

  if (query.location.trim()) {
    chips.push({
      key: "location",
      label: query.location.trim(),
      patch: { location: "" },
    });
  }
  if (query.type !== "all") {
    chips.push({
      key: "type",
      label: TYPE_LABELS[query.type] ?? query.type,
      patch: { type: "all" },
    });
  }
  if (query.minPrice.trim() || query.maxPrice.trim()) {
    const minNum = Number(query.minPrice);
    const maxNum = Number(query.maxPrice);
    const minLabel =
      query.minPrice.trim() && Number.isFinite(minNum)
        ? formatEtb(minNum)
        : "0 ETB";
    const maxLabel =
      query.maxPrice.trim() && Number.isFinite(maxNum)
        ? formatEtb(maxNum)
        : "Any";
    chips.push({
      key: "price",
      label: `${minLabel} – ${maxLabel}`,
      patch: { minPrice: "", maxPrice: "" },
    });
  }
  if (query.bedrooms !== "any") {
    chips.push({
      key: "bedrooms",
      label: `${query.bedrooms}+ beds`,
      patch: { bedrooms: "any" },
    });
  }
  if (query.bathrooms !== "any") {
    chips.push({
      key: "bathrooms",
      label: `${query.bathrooms}+ baths`,
      patch: { bathrooms: "any" },
    });
  }
  if (query.availability !== "all") {
    chips.push({
      key: "availability",
      label: AVAILABILITY_LABELS[query.availability] ?? query.availability,
      patch: { availability: "all" },
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div
      aria-label="Active filters"
      className="flex flex-wrap items-center gap-2"
    >
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-primary-soft pl-3 pr-1.5 py-1 text-xs font-semibold text-primary"
        >
          <span>{chip.label}</span>
          <button
            type="button"
            onClick={() => onRemove(chip.patch)}
            aria-label={`Remove ${chip.label} filter`}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary hover:text-white cursor-pointer"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 text-xs font-semibold text-muted underline-offset-2 transition-colors hover:text-navy hover:underline cursor-pointer"
      >
        Clear all
      </button>
    </div>
  );
}
