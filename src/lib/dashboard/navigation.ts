import {
  BarChart3,
  Bell,
  Building2,
  CalendarCheck,
  ClipboardList,
  Compass,
  Flag,
  Heart,
  Home,
  LayoutDashboard,
  PlusSquare,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  Wrench,
} from "lucide-react";
import type {
  DashboardRole,
  DashboardWorkspaceConfig,
} from "@/lib/dashboard/types";

export const DASHBOARD_WORKSPACES: Record<
  DashboardRole,
  DashboardWorkspaceConfig
> = {
  admin: {
    role: "admin",
    workspaceLabel: "Admin Console",
    theme: "navy",
    groups: [
      {
        id: "admin-core",
        label: "Operations",
        items: [
          {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
            href: "/admin/dashboard",
            available: true,
          },
          {
            id: "properties",
            label: "Properties",
            icon: Home,
            href: "/admin/properties",
            available: true,
          },
          {
            id: "approvals",
            label: "Property approvals",
            icon: ShieldCheck,
            available: false,
          },
          { id: "users", label: "Users", icon: Users, available: false },
          { id: "landlords", label: "Landlords", icon: Building2, available: false },
        ],
      },
      {
        id: "admin-insights",
        label: "Moderation & Insights",
        items: [
          {
            id: "applications",
            label: "Applications",
            icon: ClipboardList,
            available: false,
          },
          { id: "reports", label: "Reports", icon: Flag, available: false },
          { id: "analytics", label: "Analytics", icon: BarChart3, available: false },
          {
            id: "notifications",
            label: "Notifications",
            icon: Bell,
            available: false,
          },
          { id: "settings", label: "Settings", icon: Settings, available: false },
        ],
      },
    ],
  },
  tenant: {
    role: "tenant",
    workspaceLabel: "Tenant Workspace",
    theme: "light",
    groups: [
      {
        id: "tenant-discover",
        label: "Discover",
        items: [
          {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
            href: "/tenant/dashboard",
            available: true,
          },
          {
            id: "explore",
            label: "Explore properties",
            icon: Compass,
            href: "/properties",
            available: true,
          },
          {
            id: "saved",
            label: "Saved homes",
            icon: Heart,
            href: "/tenant/saved",
            available: true,
          },
          {
            id: "recommended",
            label: "Recommended homes",
            icon: Sparkles,
            available: false,
          },
        ],
      },
      {
        id: "tenant-manage",
        label: "My Rental",
        items: [
          {
            id: "applications",
            label: "My applications",
            icon: ClipboardList,
            href: "/tenant/applications",
            available: true,
          },
          {
            id: "maintenance",
            label: "Maintenance",
            icon: Wrench,
            available: false,
          },
          {
            id: "notifications",
            label: "Notifications",
            icon: Bell,
            available: false,
          },
          { id: "profile", label: "Profile", icon: User, available: false },
          { id: "settings", label: "Settings", icon: Settings, available: false },
        ],
      },
    ],
  },
  landlord: {
    role: "landlord",
    workspaceLabel: "Landlord Workspace",
    theme: "light",
    groups: [
      {
        id: "landlord-portfolio",
        label: "Portfolio",
        items: [
          {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
            href: "/landlord/dashboard",
            available: true,
          },
          {
            id: "properties",
            label: "My properties",
            icon: Home,
            href: "/landlord/properties",
            available: true,
          },
          {
            id: "add-property",
            label: "Add property",
            icon: PlusSquare,
            available: false,
          },
          {
            id: "availability",
            label: "Availability",
            icon: CalendarCheck,
            available: false,
          },
        ],
      },
      {
        id: "landlord-ops",
        label: "Management",
        items: [
          {
            id: "applications",
            label: "Applications",
            icon: ClipboardList,
            href: "/landlord/applications",
            available: true,
          },
          { id: "tenants", label: "Tenants", icon: Users, available: false },
          {
            id: "maintenance",
            label: "Maintenance",
            icon: Wrench,
            available: false,
          },
          { id: "analytics", label: "Analytics", icon: BarChart3, available: false },
          {
            id: "notifications",
            label: "Notifications",
            icon: Bell,
            available: false,
          },
          { id: "settings", label: "Settings", icon: Settings, available: false },
        ],
      },
    ],
  },
};

export function getDashboardWorkspace(
  role: DashboardRole,
): DashboardWorkspaceConfig {
  return DASHBOARD_WORKSPACES[role];
}
