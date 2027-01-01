"use client";

import Link from "next/link";
import { Building2, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DashboardWorkspaceConfig } from "@/lib/dashboard/types";

export interface DashboardSidebarProps {
  config: DashboardWorkspaceConfig;
  activeId: string;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
}

export function DashboardSidebar({
  config,
  activeId,
  collapsed = false,
  onToggleCollapse,
  onNavigate,
}: DashboardSidebarProps) {
  const isNavy = config.theme === "navy";

  return (
    <aside
      aria-label={`${config.workspaceLabel} navigation`}
      className={cn(
        "flex h-full flex-col transition-[width] duration-200 motion-reduce:transition-none",
        collapsed ? "w-[76px]" : "w-[280px]",
        isNavy
          ? "bg-navy text-slate-200 border-r border-navy"
          : "bg-surface text-foreground border-r border-border",
      )}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center justify-between gap-2 px-4",
          isNavy ? "border-b border-white/10" : "border-b border-border",
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex min-w-0 items-center gap-2.5 rounded-lg font-bold tracking-tight",
            isNavy ? "text-white" : "text-navy",
          )}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-primary text-white">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          {!collapsed && (
            <span className="min-w-0">
              <span className="block text-sm leading-tight">RentSafe</span>
              <span
                className={cn(
                  "block truncate text-[11px] font-medium",
                  isNavy ? "text-slate-300" : "text-muted",
                )}
              >
                {config.workspaceLabel}
              </span>
            </span>
          )}
        </Link>

        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors lg:inline-flex cursor-pointer",
              isNavy
                ? "text-slate-300 hover:bg-white/10 hover:text-white"
                : "text-muted hover:bg-background hover:text-navy",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {config.groups.map((group) => (
          <div key={group.id}>
            {!collapsed && (
              <p
                className={cn(
                  "mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider",
                  isNavy ? "text-slate-400" : "text-slate-400",
                )}
              >
                {group.label}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeId;
                const baseClasses = cn(
                  "flex min-h-10 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium transition-colors duration-150",
                  collapsed && "justify-center px-0",
                );

                if (item.available && item.href) {
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        title={collapsed ? item.label : undefined}
                        className={cn(
                          baseClasses,
                          isActive
                            ? isNavy
                              ? "bg-primary text-white font-semibold"
                              : "bg-primary-soft text-primary font-semibold"
                            : isNavy
                              ? "text-slate-200 hover:bg-white/10 hover:text-white"
                              : "text-muted hover:bg-background hover:text-navy",
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {!collapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <span
                      aria-disabled="true"
                      title={
                        collapsed
                          ? `${item.label} (coming soon)`
                          : "Available in a later unit"
                      }
                      className={cn(
                        baseClasses,
                        "cursor-not-allowed opacity-55",
                        isNavy ? "text-slate-300" : "text-muted",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {!collapsed && (
                        <>
                          <span className="min-w-0 truncate">{item.label}</span>
                          <span
                            className={cn(
                              "ml-auto shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                              isNavy
                                ? "bg-white/10 text-slate-300"
                                : "bg-slate-100 text-slate-500",
                            )}
                          >
                            Soon
                          </span>
                        </>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
