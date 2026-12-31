import type {
  AvailabilityStatus,
  PropertyPreview,
  PropertyType,
} from "@/types/property";

export type SortOption = "default" | "price-asc" | "price-desc";

export interface DiscoveryQuery {
  location: string;
  type: PropertyType | "all";
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  bathrooms: string;
  availability: AvailabilityStatus | "all";
  sort: SortOption;
  page: number;
}

export const PAGE_SIZE = 6;
export const MAX_ALLOWED_RENT = 10_000_000;

export const DEFAULT_DISCOVERY_QUERY: DiscoveryQuery = {
  location: "",
  type: "all",
  minPrice: "",
  maxPrice: "",
  bedrooms: "any",
  bathrooms: "any",
  availability: "all",
  sort: "default",
  page: 1,
};

const VALID_TYPES = new Set<string>(["house", "apartment", "room"]);
const VALID_AVAILABILITY = new Set<string>(["available", "rented", "unavailable"]);
const VALID_SORTS = new Set<string>(["default", "price-asc", "price-desc"]);

function parsePositiveInt(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 0 || value > MAX_ALLOWED_RENT) {
    return null;
  }
  return value;
}

export function parseDiscoveryQuery(
  params: URLSearchParams | Readonly<URLSearchParams>,
): DiscoveryQuery {
  const rawLocation = params.get("location") ?? "";
  const rawType = (params.get("type") ?? "all").toLowerCase();
  const rawMinPrice = (params.get("minPrice") ?? "").trim();
  const rawMaxPrice = (params.get("maxPrice") ?? "").trim();
  const rawBedrooms = params.get("bedrooms") ?? "any";
  const rawBathrooms = params.get("bathrooms") ?? "any";
  const rawAvailability = (params.get("availability") ?? "all").toLowerCase();
  const rawSort = (params.get("sort") ?? "default").toLowerCase();
  const rawPage = Number(params.get("page") ?? "1");

  return {
    location: rawLocation.trim().slice(0, 80),
    type: VALID_TYPES.has(rawType) ? (rawType as PropertyType) : "all",
    minPrice: rawMinPrice,
    maxPrice: rawMaxPrice,
    bedrooms: /^[1-4]$/.test(rawBedrooms) ? rawBedrooms : "any",
    bathrooms: /^[1-4]$/.test(rawBathrooms) ? rawBathrooms : "any",
    availability: VALID_AVAILABILITY.has(rawAvailability)
      ? (rawAvailability as AvailabilityStatus)
      : "all",
    sort: VALID_SORTS.has(rawSort) ? (rawSort as SortOption) : "default",
    page: Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1,
  };
}

export function buildDiscoverySearchParams(query: DiscoveryQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.location.trim()) params.set("location", query.location.trim());
  if (query.type !== "all") params.set("type", query.type);
  if (query.minPrice.trim()) params.set("minPrice", query.minPrice.trim());
  if (query.maxPrice.trim()) params.set("maxPrice", query.maxPrice.trim());
  if (query.bedrooms !== "any") params.set("bedrooms", query.bedrooms);
  if (query.bathrooms !== "any") params.set("bathrooms", query.bathrooms);
  if (query.availability !== "all") params.set("availability", query.availability);
  if (query.sort !== "default") params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));
  return params;
}

export function validatePriceRange(
  minRaw: string,
  maxRaw: string,
): string | null {
  const minTrimmed = minRaw.trim();
  const maxTrimmed = maxRaw.trim();
  const minValue = minTrimmed ? parsePositiveInt(minTrimmed) : null;
  const maxValue = maxTrimmed ? parsePositiveInt(maxTrimmed) : null;

  if (minTrimmed && minValue === null) {
    return "Minimum price must be a non-negative whole number up to 10,000,000 ETB.";
  }
  if (maxTrimmed && maxValue === null) {
    return "Maximum price must be a non-negative whole number up to 10,000,000 ETB.";
  }
  if (minValue !== null && maxValue !== null && minValue > maxValue) {
    return "Minimum price cannot be greater than maximum price.";
  }
  return null;
}

export function filterAndSortProperties(
  properties: PropertyPreview[],
  query: DiscoveryQuery,
): {
  items: PropertyPreview[];
  total: number;
  totalPages: number;
  currentPage: number;
  validationError: string | null;
} {
  const validationError = validatePriceRange(query.minPrice, query.maxPrice);
  const normalizedLocation = query.location.trim().replace(/\s+/g, " ").toLowerCase();
  const minPrice = validationError ? null : parsePositiveInt(query.minPrice);
  const maxPrice = validationError ? null : parsePositiveInt(query.maxPrice);
  const minBeds = query.bedrooms === "any" ? null : Number(query.bedrooms);
  const minBaths = query.bathrooms === "any" ? null : Number(query.bathrooms);

  const filtered = properties.filter((property) => {
    const matchesLocation =
      normalizedLocation.length === 0 ||
      property.location.toLowerCase().includes(normalizedLocation) ||
      property.title.toLowerCase().includes(normalizedLocation);

    const matchesType = query.type === "all" || property.propertyType === query.type;
    const matchesMin = minPrice === null || property.monthlyRent >= minPrice;
    const matchesMax = maxPrice === null || property.monthlyRent <= maxPrice;
    const matchesBeds = minBeds === null || property.bedrooms >= minBeds;
    const matchesBaths = minBaths === null || property.bathrooms >= minBaths;
    const matchesAvailability =
      query.availability === "all" || property.availability === query.availability;

    return (
      matchesLocation &&
      matchesType &&
      matchesMin &&
      matchesMax &&
      matchesBeds &&
      matchesBaths &&
      matchesAvailability
    );
  });

  const sorted = [...filtered];
  if (query.sort === "price-asc") {
    sorted.sort((a, b) => a.monthlyRent - b.monthlyRent || a.id.localeCompare(b.id));
  } else if (query.sort === "price-desc") {
    sorted.sort((a, b) => b.monthlyRent - a.monthlyRent || a.id.localeCompare(b.id));
  }

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, query.page), totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;

  return {
    items: sorted.slice(start, start + PAGE_SIZE),
    total,
    totalPages,
    currentPage,
    validationError,
  };
}

export function countActiveFilters(query: DiscoveryQuery): number {
  let count = 0;
  if (query.location.trim()) count += 1;
  if (query.type !== "all") count += 1;
  if (query.minPrice.trim() || query.maxPrice.trim()) count += 1;
  if (query.bedrooms !== "any") count += 1;
  if (query.bathrooms !== "any") count += 1;
  if (query.availability !== "all") count += 1;
  return count;
}
