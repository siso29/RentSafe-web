"use client";

import {
  Bell,
  Building2,
  ClipboardList,
  FileCheck2,
  Flag,
  Heart,
  Home,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type DashboardRole = "tenant" | "landlord" | "admin";

export interface SidebarItemConfig {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const ROLE_SIDEBAR_CONFIG: Record<
  DashboardRole,
  { label: string; items: SidebarItemConfig[] }
> = {
  tenant: {
    label: "Tenant workspace",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "favorites", label: "Favorites", icon: Heart },
      { id: "matches", label: "Matches", icon: Sparkles },
      { id: "applications", label: "Applications", icon: ClipboardList },
      { id: "maintenance", label: "Maintenance", icon: Wrench },
      { id: "notifications", label: "Notifications", icon: Bell },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
  landlord: {
    label: "Landlord workspace",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "properties", label: "Properties", icon: Home },
      { id: "applications", label: "Applications", icon: ClipboardList },
      { id: "maintenance", label: "Maintenance", icon: Wrench },
      { id: "verification", label: "Verification", icon: FileCheck2 },
      { id: "notifications", label: "Notifications", icon: Bell },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
  admin: {
    label: "Admin console",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "users", label: "Users", icon: Users },
      { id: "properties", label: "Properties", icon: Home },
      { id: "verification", label: "Verification", icon: ShieldCheck },
      { id: "reports", label: "Reports", icon: Flag },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
};

export interface DashboardSidebarProps {
  role: DashboardRole;
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function DashboardSidebar({
  role,
  activeId,
  onSelect,
  className,
}: DashboardSidebarProps) {
  const config = ROLE_SIDEBAR_CONFIG[role];

  return (
    <aside
      aria-label={config.label}
      className={cn(
        "flex w-full flex-col bg-surface lg:w-64 lg:border-r lg:border-border",
        className,
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-primary text-white">
          <Building2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-tight text-navy">RentSafe</p>
          <p className="truncate text-xs text-muted">{config.label}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {config.items.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeId;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-11 w-full items-center gap-3 rounded-[10px] px-3 text-left text-sm font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-primary-soft text-primary font-semibold"
                  : "text-muted hover:bg-background hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
