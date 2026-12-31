import { describe, expect, it } from "vitest";
import {
  DEFAULT_DISCOVERY_QUERY,
  filterAndSortProperties,
  parseDiscoveryQuery,
} from "@/lib/marketplace/filters";
import { MOCK_PROPERTIES } from "@/lib/marketplace/mock-properties";

describe("marketplace filters", () => {
  it("returns paginated default results when no filters are set", () => {
    const result = filterAndSortProperties(MOCK_PROPERTIES, DEFAULT_DISCOVERY_QUERY);
    expect(result.validationError).toBeNull();
    expect(result.total).toBe(12);
    expect(result.totalPages).toBe(2);
    expect(result.items).toHaveLength(6);
    expect(result.currentPage).toBe(1);
  });

  it("filters by location case-insensitively", () => {
    const result = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      location: "  sabian ",
    });
    expect(result.total).toBe(2);
    expect(result.items.every((p) => p.location.includes("Sabian"))).toBe(true);
  });

  it("filters by property type", () => {
    const result = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      type: "apartment",
    });
    expect(result.items.every((p) => p.propertyType === "apartment")).toBe(true);
  });

  it("filters by min and max price", () => {
    const result = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      minPrice: "5000",
      maxPrice: "12000",
    });
    expect(result.validationError).toBeNull();
    expect(
      result.items.every((p) => p.monthlyRent >= 5000 && p.monthlyRent <= 12000),
    ).toBe(true);
  });

  it("reports validation errors for invalid, negative, and inverted prices", () => {
    expect(
      filterAndSortProperties(MOCK_PROPERTIES, {
        ...DEFAULT_DISCOVERY_QUERY,
        minPrice: "abc",
      }).validationError,
    ).toBeTruthy();

    expect(
      filterAndSortProperties(MOCK_PROPERTIES, {
        ...DEFAULT_DISCOVERY_QUERY,
        minPrice: "-100",
      }).validationError,
    ).toBeTruthy();

    expect(
      filterAndSortProperties(MOCK_PROPERTIES, {
        ...DEFAULT_DISCOVERY_QUERY,
        minPrice: "20000",
        maxPrice: "5000",
      }).validationError,
    ).toBeTruthy();
  });

  it("filters by bedrooms, bathrooms, and availability", () => {
    const result = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      bedrooms: "3",
      bathrooms: "2",
      availability: "available",
    });
    expect(result.total).toBeGreaterThan(0);
    expect(
      result.items.every(
        (p) =>
          p.bedrooms >= 3 && p.bathrooms >= 2 && p.availability === "available",
      ),
    ).toBe(true);
  });

  it("sorts price ascending and descending deterministically", () => {
    const asc = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      sort: "price-asc",
    });
    expect(asc.items[0].monthlyRent).toBeLessThanOrEqual(asc.items[1].monthlyRent);

    const desc = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      sort: "price-desc",
    });
    expect(desc.items[0].monthlyRent).toBeGreaterThanOrEqual(desc.items[1].monthlyRent);
  });

  it("clamps page boundaries and handles malformed URL parameters", () => {
    const parsed = parseDiscoveryQuery(
      new URLSearchParams("page=-5&type=villa&bedrooms=99&sort=invalid"),
    );
    expect(parsed.page).toBe(1);
    expect(parsed.type).toBe("all");
    expect(parsed.bedrooms).toBe("any");
    expect(parsed.sort).toBe("default");

    const overflow = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      page: 99,
    });
    expect(overflow.currentPage).toBe(2);
  });

  it("returns empty results when nothing matches", () => {
    const result = filterAndSortProperties(MOCK_PROPERTIES, {
      ...DEFAULT_DISCOVERY_QUERY,
      location: "no-such-neighborhood",
    });
    expect(result.total).toBe(0);
    expect(result.items).toHaveLength(0);
  });
});
