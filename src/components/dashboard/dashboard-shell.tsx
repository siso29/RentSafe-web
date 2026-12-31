"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { getDashboardWorkspace } from "@/lib/dashboard/navigation";
import type { DashboardRole } from "@/lib/dashboard/types";

export interface DashboardShellV2Props {
  role: DashboardRole;
  activeId?: string;
  children: ReactNode;
}

export function DashboardShellV2({
  role,
  activeId = "overview",
  children,
}: DashboardShellV2Props) {
  const config = getDashboardWorkspace(role);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previous?.focus();
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-background text-foreground">
      <div className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:shrink-0">
        <DashboardSidebar
          config={config}
          activeId={activeId}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />
      </div>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${config.workspaceLabel} mobile navigation`}
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-navy/45 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative flex h-full w-64 max-w-[82vw] flex-col shadow-[var(--shadow-elevated)]">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close workspace navigation"
              className="absolute right-2 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-navy shadow-sm cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <DashboardSidebar
              config={config}
              activeId={activeId}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          workspaceLabel={config.workspaceLabel}
          mobileMenuOpen={mobileOpen}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
