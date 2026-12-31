/**
 * Temporary UI-only property model used by marketplace design-system components.
 * This is NOT the final database schema or backend API contract.
 */
export type PropertyType = "house" | "apartment" | "room";

export type AvailabilityStatus = "available" | "rented" | "unavailable";

export type VerificationStatus = "unverified" | "pending" | "reviewed";

export type PropertyAmenity =
  | "wifi"
  | "water"
  | "electricity"
  | "parking"
  | "security"
  | "air-conditioning"
  | "furnished"
  | "kitchen"
  | "private-bathroom"
  | "laundry";

export type FurnishedStatus = "furnished" | "semi-furnished" | "unfurnished";

export interface PropertyPreview {
  id: string;
  title: string;
  location: string;
  monthlyRent: number;
  currency: "ETB";
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  imageUrl?: string;
  images?: { url: string; alt: string }[];
  availability: AvailabilityStatus;
  verificationStatus: VerificationStatus;
  description?: string;
  amenities?: PropertyAmenity[];
  furnishedStatus?: FurnishedStatus;
  deposit?: number;
  minimumLease?: string;
  availabilityDate?: string;
  utilityTerms?: string;
  petPolicy?: string;
}

export interface FilterValues {
  minPrice: string;
  maxPrice: string;
  propertyType: PropertyType | "all";
  bedrooms: string;
  bathrooms: string;
  availability: AvailabilityStatus | "all";
}

export const DEFAULT_FILTER_VALUES: FilterValues = {
  minPrice: "",
  maxPrice: "",
  propertyType: "all",
  bedrooms: "any",
  bathrooms: "any",
  availability: "all",
};
