import type { LucideIcon } from "lucide-react";

export type DashboardRole = "tenant" | "landlord" | "admin";

export type DashboardStatusTone =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger";

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href?: string;
  available: boolean;
}

export interface DashboardNavGroup {
  id: string;
  label: string;
  items: DashboardNavItem[];
}

export interface DashboardWorkspaceConfig {
  role: DashboardRole;
  workspaceLabel: string;
  theme: "light" | "navy";
  groups: DashboardNavGroup[];
}
