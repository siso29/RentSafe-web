import { formatEtb } from "@/lib/utils";
import type { PropertyPreview } from "@/types/property";

/**
 * Illustrative development-only dataset for marketplace UI preview.
 * These are NOT real or currently available rental listings.
 * No landlord names, phone numbers, coordinates, or verification statuses are fabricated.
 * Future backend API records should represent monetary values using Decimal-safe types.
 */
export const MOCK_PROPERTIES: PropertyPreview[] = [
  {
    id: "sample-1",
    title: "Modern Two-Bedroom Apartment",
    location: "Kefira, Dire Dawa",
    monthlyRent: 8500,
    currency: "ETB",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 78,
    imageUrl: "/images/sample-apartment.jpg",
    availability: "available",
    verificationStatus: "unverified",
    description:
      "Illustrative two-bedroom apartment layout with a sunlit living room, tiled floors, and natural ventilation.",
    amenities: ["water", "electricity", "kitchen", "wifi"],
    furnishedStatus: "unfurnished",
  },
  {
    id: "sample-2",
    title: "Family Compound House",
    location: "Sabian, Dire Dawa",
    monthlyRent: 12000,
    currency: "ETB",
    propertyType: "house",
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 140,
    imageUrl: "/images/sample-house.jpg",
    availability: "available",
    verificationStatus: "unverified",
    description:
      "Illustrative single-family compound house layout with a gated courtyard and three bedrooms.",
    amenities: ["water", "electricity", "parking", "security", "kitchen"],
    furnishedStatus: "unfurnished",
  },
  {
    id: "sample-3",
    title: "Sunlit Single Room",
    location: "Gende Kore, Dire Dawa",
    monthlyRent: 3500,
    currency: "ETB",
    propertyType: "room",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 26,
    imageUrl: "/images/sample-room.jpg",
    availability: "available",
    verificationStatus: "unverified",
    description:
      "Illustrative furnished single-room layout suitable for demonstrating compact student or individual rentals.",
    amenities: ["water", "electricity", "furnished", "private-bathroom"],
    furnishedStatus: "furnished",
  },
  {
    id: "sample-4",
    title: "Compact One-Bedroom Apartment",
    location: "Magala, Dire Dawa",
    monthlyRent: 6500,
    currency: "ETB",
    propertyType: "apartment",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 54,
    imageUrl: "/images/sample-apartment.jpg",
    availability: "available",
    verificationStatus: "unverified",
    description:
      "Illustrative one-bedroom apartment layout designed for single occupants or couples.",
    amenities: ["water", "electricity", "kitchen"],
    furnishedStatus: "unfurnished",
  },
  {
    id: "sample-5",
    title: "Spacious Four-Bedroom Residence",
    location: "Kezira, Dire Dawa",
    monthlyRent: 22000,
    currency: "ETB",
    propertyType: "house",
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 210,
    imageUrl: "/images/sample-house.jpg",
    availability: "available",
    verificationStatus: "unverified",
    description:
      "Illustrative four-bedroom residential layout demonstrating larger household property listings.",
    amenities: ["water", "electricity", "parking", "security", "kitchen", "laundry"],
    furnishedStatus: "semi-furnished",
  },
  {
    id: "sample-6",
    title: "Quiet Private Room",
    location: "Melka Jebdu, Dire Dawa",
    monthlyRent: 3000,
    currency: "ETB",
    propertyType: "room",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 22,
    imageUrl: "/images/sample-room.jpg",
    availability: "available",
    verificationStatus: "unverified",
    amenities: ["water", "electricity"],
    furnishedStatus: "unfurnished",
  },
  {
    id: "sample-7",
    title: "Three-Bedroom Family Apartment",
    location: "Sabian, Dire Dawa",
    monthlyRent: 14500,
    currency: "ETB",
    propertyType: "apartment",
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 112,
    availability: "available",
    verificationStatus: "unverified",
  },
  {
    id: "sample-8",
    title: "Two-Bedroom Courtyard House",
    location: "Dechatu, Dire Dawa",
    monthlyRent: 9500,
    currency: "ETB",
    propertyType: "house",
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 96,
    availability: "unavailable",
    verificationStatus: "unverified",
    description:
      "Illustrative two-bedroom courtyard house currently marked unavailable in the sample dataset.",
    amenities: ["water", "electricity", "parking"],
  },
  {
    id: "sample-9",
    title: "Bright Corner Apartment",
    location: "Kezira, Dire Dawa",
    monthlyRent: 11000,
    currency: "ETB",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 88,
    availability: "available",
    verificationStatus: "unverified",
    amenities: ["water", "electricity", "kitchen", "air-conditioning"],
    furnishedStatus: "semi-furnished",
  },
  {
    id: "sample-10",
    title: "Single Room Near Transit",
    location: "Kefira, Dire Dawa",
    monthlyRent: 4200,
    currency: "ETB",
    propertyType: "room",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 24,
    availability: "rented",
    verificationStatus: "unverified",
  },
  {
    id: "sample-11",
    title: "Three-Bedroom Garden House",
    location: "Magala, Dire Dawa",
    monthlyRent: 16500,
    currency: "ETB",
    propertyType: "house",
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 158,
    availability: "available",
    verificationStatus: "unverified",
    description:
      "Illustrative three-bedroom house layout demonstrating placeholder photography on the details page.",
    amenities: ["water", "electricity", "parking", "kitchen"],
  },
  {
    id: "sample-12",
    title: "Two-Bedroom Standard Apartment",
    location: "Gende Kore, Dire Dawa",
    monthlyRent: 7800,
    currency: "ETB",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 72,
    availability: "available",
    verificationStatus: "unverified",
    amenities: ["water", "electricity", "kitchen"],
    furnishedStatus: "unfurnished",
  },
];

export const FEATURED_HOME_PROPERTIES: PropertyPreview[] = MOCK_PROPERTIES.slice(0, 3);

export function getPropertyById(id: string): PropertyPreview | undefined {
  return MOCK_PROPERTIES.find((property) => property.id === id);
}

/**
 * Deterministic related-property ranking:
 * 1. Same property type
 * 2. Closest monthly rent
 * 3. Closest bedroom count
 * 4. Stable ID tie-breaker
 */
export function getRelatedProperties(
  current: PropertyPreview,
  limit = 3,
): PropertyPreview[] {
  return MOCK_PROPERTIES.filter((item) => item.id !== current.id)
    .sort((a, b) => {
      const typeA = a.propertyType === current.propertyType ? 0 : 1;
      const typeB = b.propertyType === current.propertyType ? 0 : 1;
      if (typeA !== typeB) return typeA - typeB;

      const rentDiffA = Math.abs(a.monthlyRent - current.monthlyRent);
      const rentDiffB = Math.abs(b.monthlyRent - current.monthlyRent);
      if (rentDiffA !== rentDiffB) return rentDiffA - rentDiffB;

      const bedDiffA = Math.abs(a.bedrooms - current.bedrooms);
      const bedDiffB = Math.abs(b.bedrooms - current.bedrooms);
      if (bedDiffA !== bedDiffB) return bedDiffA - bedDiffB;

      return a.id.localeCompare(b.id);
    })
    .slice(0, limit);
}

export function getPropertyAvailabilityLabel(property: PropertyPreview): string {
  switch (property.availability) {
    case "available":
      return "Available";
    case "rented":
      return "Rented";
    case "unavailable":
      return "Unavailable";
  }
}

export function formatPropertyPrice(property: PropertyPreview): string {
  return formatEtb(property.monthlyRent, property.currency);
}
