"use client";

import { useState, type FormEvent } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  DEFAULT_FILTER_VALUES,
  type AvailabilityStatus,
  type FilterValues,
  type PropertyType,
} from "@/types/property";

export interface FilterPanelProps {
  initialValues?: FilterValues;
  onApply?: (values: FilterValues) => void;
  onReset?: () => void;
  layout?: "grid" | "vertical";
  className?: string;
}

export function FilterPanel({
  initialValues = DEFAULT_FILTER_VALUES,
  onApply,
  onReset,
  layout = "grid",
  className,
}: FilterPanelProps) {
  const [values, setValues] = useState<FilterValues>(initialValues);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply?.(values);
  }

  function handleReset() {
    setValues(DEFAULT_FILTER_VALUES);
    onReset?.();
  }

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
        <CardTitle>Filter properties</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div
            className={
              layout === "vertical"
                ? "grid gap-3.5"
                : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            <Input
              label="Minimum price (ETB)"
              type="number"
              min={0}
              placeholder="e.g. 3000"
              value={values.minPrice}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, minPrice: e.target.value }))
              }
            />
            <Input
              label="Maximum price (ETB)"
              type="number"
              min={0}
              placeholder="e.g. 15000"
              value={values.maxPrice}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, maxPrice: e.target.value }))
              }
            />
            <Select
              label="Property type"
              value={values.propertyType}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  propertyType: e.target.value as PropertyType | "all",
                }))
              }
              options={[
                { value: "all", label: "All types" },
                { value: "house", label: "House" },
                { value: "apartment", label: "Apartment" },
                { value: "room", label: "Room" },
              ]}
            />
            <Select
              label="Bedrooms"
              value={values.bedrooms}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, bedrooms: e.target.value }))
              }
              options={[
                { value: "any", label: "Any" },
                { value: "1", label: "1+ bedroom" },
                { value: "2", label: "2+ bedrooms" },
                { value: "3", label: "3+ bedrooms" },
              ]}
            />
            <Select
              label="Bathrooms"
              value={values.bathrooms}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, bathrooms: e.target.value }))
              }
              options={[
                { value: "any", label: "Any" },
                { value: "1", label: "1+ bathroom" },
                { value: "2", label: "2+ bathrooms" },
              ]}
            />
            <Select
              label="Availability"
              value={values.availability}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  availability: e.target.value as AvailabilityStatus | "all",
                }))
              }
              options={[
                { value: "all", label: "All statuses" },
                { value: "available", label: "Available" },
                { value: "rented", label: "Rented" },
                { value: "unavailable", label: "Unavailable" },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={handleReset}>
              Reset filters
            </Button>
            <Button type="submit">Apply filters</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
