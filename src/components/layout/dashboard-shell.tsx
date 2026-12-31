"use client";

import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import {
  DashboardSidebar,
  type DashboardRole,
} from "@/components/layout/dashboard-sidebar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface DashboardShellProps {
  role: DashboardRole;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  initialActiveId?: string;
  className?: string;
}

export function DashboardShell({
  role,
  title,
  subtitle,
  actions,
  children,
  initialActiveId = "overview",
  className,
}: DashboardShellProps) {
  const [activeId, setActiveId] = useState(initialActiveId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-subtle)]",
        className,
      )}
    >
      <div className="flex min-h-[420px] flex-col lg:flex-row">
        <div className="hidden lg:flex">
          <DashboardSidebar
            role={role}
            activeId={activeId}
            onSelect={setActiveId}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3.5 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close sidebar menu" : "Open sidebar menu"}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border text-foreground hover:bg-background lg:hidden cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-base font-semibold text-navy sm:text-lg">
                    {title}
                  </h3>
                  <Badge variant="neutral">Preview</Badge>
                </div>
                {subtitle && (
                  <p className="truncate text-xs text-muted">{subtitle}</p>
                )}
              </div>
            </div>

            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>

          {mobileMenuOpen && (
            <div className="border-b border-border bg-surface lg:hidden">
              <DashboardSidebar
                role={role}
                activeId={activeId}
                onSelect={(id) => {
                  setActiveId(id);
                  setMobileMenuOpen(false);
                }}
              />
            </div>
          )}

          <div className="flex-1 p-4 sm:p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
