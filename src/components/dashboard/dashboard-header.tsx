"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Search,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";

export interface DashboardHeaderProps {
  workspaceLabel: string;
  mobileMenuOpen?: boolean;
  onOpenMobileMenu: () => void;
}

export function DashboardHeader({
  workspaceLabel,
  mobileMenuOpen = false,
  onOpenMobileMenu,
}: DashboardHeaderProps) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-label="Open workspace navigation"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-border text-foreground transition-colors hover:bg-background lg:hidden cursor-pointer"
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
          title="Notifications are not connected yet"
          className="inline-flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-[10px] border border-border bg-background text-slate-400"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
        </button>

        <div ref={menuContainerRef} className="relative">
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label="Account menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-border bg-surface px-2.5 text-xs font-semibold text-navy transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft text-primary">
              <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="hidden max-w-[120px] truncate sm:inline">
              {user ? user.fullName : "Account"}
            </span>
            <ChevronDown
              className="h-3.5 w-3.5 text-muted"
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Workspace account options"
              className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-surface p-1.5 shadow-[var(--shadow-elevated)]"
            >
              <Link
                href="/properties"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-navy transition-colors hover:bg-background"
              >
                Explore marketplace
              </Link>
              <Link
                href="/design-system/dashboard"
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-navy transition-colors hover:bg-background"
              >
                Dashboard shell preview
              </Link>
              <div className="my-1 border-t border-border" />
              {user ? (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-medium text-danger transition-colors hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </button>
              ) : (
                <Link
                  href="/login"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-primary-soft"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Sign in
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
