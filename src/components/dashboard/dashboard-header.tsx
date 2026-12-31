"use client";

import { Bell, Menu, Search, UserRound } from "lucide-react";

export interface DashboardHeaderProps {
  workspaceLabel: string;
  onOpenMobileMenu: () => void;
}

export function DashboardHeader({
  workspaceLabel,
  onOpenMobileMenu,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open workspace navigation"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border text-foreground transition-colors hover:bg-background lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <span className="truncate text-sm font-semibold text-navy">
          {workspaceLabel}
        </span>

        <div className="relative ml-4 hidden w-64 md:block lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            disabled
            aria-label="Workspace search (coming soon)"
            placeholder="Search coming soon..."
            className="h-9 w-full cursor-not-allowed rounded-[10px] border border-border bg-background pl-9 pr-3 text-xs text-muted placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled
          aria-label="Notifications unavailable in UI preview"
          title="Notifications arrive in a later unit"
          className="inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-[10px] border border-border bg-background text-slate-400"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          aria-label="Preview account menu"
          className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-border bg-surface px-2.5 text-xs font-semibold text-navy"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft text-primary">
            <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">Preview user</span>
        </div>
      </div>
    </header>
  );
}
