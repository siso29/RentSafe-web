"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export interface SearchQueryValues {
  location: string;
  propertyType: string;
  budget: string;
}

export interface SearchBarProps {
  initialValues?: Partial<SearchQueryValues>;
  onSearch?: (values: SearchQueryValues) => void;
  className?: string;
}

export function SearchBar({
  initialValues,
  onSearch,
  className,
}: SearchBarProps) {
  const [location, setLocation] = useState(initialValues?.location ?? "");
  const [propertyType, setPropertyType] = useState(
    initialValues?.propertyType ?? "all",
  );
  const [budget, setBudget] = useState(initialValues?.budget ?? "any");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.({ location: location.trim(), propertyType, budget });
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search rental properties"
      className={
        className ??
        "rounded-2xl border border-border bg-surface p-3 shadow-[var(--shadow-card)] sm:p-4"
      }
    >
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
        <Input
          label="Location"
          placeholder="e.g. Sabian, Kefira, Magala"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          leftIcon={<MapPin className="h-4 w-4" />}
        />

        <Select
          label="Property type"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          options={[
            { value: "all", label: "All types" },
            { value: "house", label: "Houses" },
            { value: "apartment", label: "Apartments" },
            { value: "room", label: "Rooms" },
          ]}
        />

        <Select
          label="Max budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          options={[
            { value: "any", label: "Any budget" },
            { value: "5000", label: "Up to 5,000 ETB" },
            { value: "10000", label: "Up to 10,000 ETB" },
            { value: "15000", label: "Up to 15,000 ETB" },
            { value: "25000", label: "Up to 25,000 ETB" },
          ]}
        />

        <Button
          type="submit"
          size="md"
          className="w-full md:w-auto"
          leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
        >
          Search
        </Button>
      </div>
    </form>
  );
}
