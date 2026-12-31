import { describe, expect, it } from "vitest";
import {
  formatPropertyPrice,
  getPropertyById,
  getRelatedProperties,
} from "@/lib/marketplace/mock-properties";

describe("mock-properties helpers", () => {
  it("returns an existing property by id and undefined for unknown id", () => {
    expect(getPropertyById("sample-1")?.title).toBe("Modern Two-Bedroom Apartment");
    expect(getPropertyById("nonexistent-id")).toBeUndefined();
  });

  it("returns deterministic related properties excluding current record", () => {
    const current = getPropertyById("sample-1")!;
    const first = getRelatedProperties(current, 3);
    const second = getRelatedProperties(current, 3);

    expect(first).toHaveLength(3);
    expect(first.some((p) => p.id === current.id)).toBe(false);
    expect(first.map((p) => p.id)).toEqual(second.map((p) => p.id));
  });

  it("formats property prices in ETB consistently", () => {
    const current = getPropertyById("sample-2")!;
    expect(formatPropertyPrice(current)).toBe("12,000 ETB");
  });

  it("preserves missing optional fields on sparse records", () => {
    const sparse = getPropertyById("sample-7")!;
    expect(sparse.description).toBeUndefined();
    expect(sparse.amenities).toBeUndefined();
    expect(sparse.deposit).toBeUndefined();
  });
});
