"use client";

import { Building2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PublicUserRole } from "@/lib/auth/types";

export interface RoleSelectorProps {
  value: PublicUserRole;
  onChange: (role: PublicUserRole) => void;
}

const ROLE_OPTIONS: {
  value: PublicUserRole;
  title: string;
  description: string;
  icon: typeof Search;
}[] = [
  {
    value: "tenant",
    title: "Tenant",
    description: "Find homes and track applications",
    icon: Search,
  },
  {
    value: "landlord",
    title: "Landlord",
    description: "List and manage rental properties",
    icon: Building2,
  },
];

export function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-foreground">
        Account type
      </legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {ROLE_OPTIONS.map(({ value: roleValue, title, description, icon: Icon }) => {
          const selected = value === roleValue;
          return (
            <label
              key={roleValue}
              className={cn(
                "relative flex min-h-16 cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                selected
                  ? "border-primary bg-primary-soft/70"
                  : "border-border bg-surface hover:border-border-strong",
              )}
            >
              <input
                type="radio"
                name="role"
                value={roleValue}
                checked={selected}
                onChange={() => onChange(roleValue)}
                className="sr-only"
              />
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  selected
                    ? "bg-primary text-white"
                    : "bg-background text-muted",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-navy">
                  {title}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {description}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
