"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  rentsafeApi,
  type ApiCreatePropertyPayload,
  type ApiProperty,
  type ApiPropertyType,
} from "@/lib/api/rentsafe-api";

export interface CreatePropertyFormProps {
  token: string;
  onCreated: (property: ApiProperty) => void;
  onCancel: () => void;
}

export function CreatePropertyForm({
  token,
  onCreated,
  onCancel,
}: CreatePropertyFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] =
    useState<ApiPropertyType>("APARTMENT");
  const [monthlyRent, setMonthlyRent] = useState("");
  const [city, setCity] = useState("Dire Dawa");
  const [area, setArea] = useState("");
  const [bedrooms, setBedrooms] = useState("1");
  const [bathrooms, setBathrooms] = useState("1");
  const [furnished, setFurnished] =
    useState<ApiCreatePropertyPayload["furnished"]>("UNFURNISHED");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsedRent = Number(monthlyRent);
    if (!title.trim() || !area.trim() || !Number.isFinite(parsedRent) || parsedRent <= 0) {
      setError("Please enter a valid title, neighborhood/area, and monthly rent.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await rentsafeApi.createProperty(
        {
          title: title.trim(),
          description: description.trim() || title.trim(),
          propertyType,
          monthlyRent: parsedRent,
          city: city.trim() || "Dire Dawa",
          area: area.trim(),
          bedrooms: Math.max(0, Number(bedrooms) || 0),
          bathrooms: Math.max(0, Number(bathrooms) || 0),
          furnished,
        },
        token,
      );
      onCreated(created);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Could not create property.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-subtle)]"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-navy">Add a new property</h2>
        <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Modern 2BR Apartment in Sabian"
        />
        <Input
          label="Monthly rent (ETB)"
          type="number"
          min="1"
          required
          value={monthlyRent}
          onChange={(e) => setMonthlyRent(e.target.value)}
          placeholder="12000"
        />
        <Input
          label="City"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Input
          label="Area / Neighborhood"
          required
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Sabian, Kezira, Megala..."
        />
        <Select
          label="Property type"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value as ApiPropertyType)}
          options={[
            { value: "APARTMENT", label: "Apartment" },
            { value: "HOUSE", label: "House" },
            { value: "ROOM", label: "Room" },
            { value: "STUDIO", label: "Studio" },
          ]}
        />
        <Select
          label="Furnishing"
          value={furnished}
          onChange={(e) =>
            setFurnished(
              e.target.value as ApiCreatePropertyPayload["furnished"],
            )
          }
          options={[
            { value: "UNFURNISHED", label: "Unfurnished" },
            { value: "SEMI_FURNISHED", label: "Semi-furnished" },
            { value: "FURNISHED", label: "Furnished" },
          ]}
        />
        <Input
          label="Bedrooms"
          type="number"
          min="0"
          value={bedrooms}
          onChange={(e) => setBedrooms(e.target.value)}
        />
        <Input
          label="Bathrooms"
          type="number"
          min="0"
          value={bathrooms}
          onChange={(e) => setBathrooms(e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-navy">
          Description
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the layout, amenities, utilities, and nearby landmarks..."
          className="w-full rounded-[10px] border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Publishing…" : "Create property"}
        </Button>
      </div>
    </form>
  );
}
