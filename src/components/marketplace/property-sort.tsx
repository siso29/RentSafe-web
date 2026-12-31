"use client";

import { Select } from "@/components/ui/select";
import type { SortOption } from "@/lib/marketplace/filters";

export interface PropertySortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function PropertySort({ value, onChange }: PropertySortProps) {
  return (
    <div className="w-full sm:w-52">
      <Select
        label="Sort properties"
        hideLabel
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        options={[
          { value: "default", label: "Sort: Default order" },
          { value: "price-asc", label: "Price: Low to high" },
          { value: "price-desc", label: "Price: High to low" },
        ]}
      />
    </div>
  );
}
