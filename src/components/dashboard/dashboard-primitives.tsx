import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { DashboardStatusTone } from "@/lib/dashboard/types";

const TONE_TO_BADGE: Record<DashboardStatusTone, BadgeVariant> = {
  neutral: "neutral",
  primary: "primary",
  success: "success",
  warning: "warning",
  danger: "error",
};

export function DashboardPageHeader({
  title,
  subtitle,
  actions,
  badge,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-[1.875rem]">
            {title}
          </h1>
          {badge}
        </div>
        {subtitle && (
          <p className="mt-1 text-sm text-muted sm:text-[0.9375rem]">
            {subtitle}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
      )}
    </div>
  );
}

export function DashboardStatCard({
  label,
  value,
  meta,
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string;
  meta?: string;
  icon: LucideIcon;
  tone?: DashboardStatusTone;
}) {
  const iconToneClass: Record<DashboardStatusTone, string> = {
    neutral: "bg-slate-100 text-muted",
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-emerald-700",
    warning: "bg-warning-soft text-amber-700",
    danger: "bg-error-soft text-error",
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-subtle)] transition-shadow duration-150 hover:shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          {label}
        </p>
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
            iconToneClass[tone],
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight text-navy">
        {value}
      </p>
      {meta && <p className="mt-1 text-xs text-muted">{meta}</p>}
    </div>
  );
}

export function DashboardSection({
  title,
  description,
  actions,
  children,
  className,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-subtle)] sm:p-6",
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-tight text-navy sm:text-lg">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-sm text-muted">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

export function DashboardStatusBadge({
  tone = "neutral",
  children,
}: {
  tone?: DashboardStatusTone;
  children: ReactNode;
}) {
  return <Badge variant={TONE_TO_BADGE[tone]}>{children}</Badge>;
}

export function DashboardEmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <EmptyState
      icon={icon}
      title={title}
      description={description}
      action={action}
      className="border-border bg-background/50"
    />
  );
}

export function DashboardLoadingState() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard content"
      className="space-y-5"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Skeleton className="h-64 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </div>
  );
}
