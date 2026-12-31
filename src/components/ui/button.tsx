import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover border border-transparent shadow-[var(--shadow-subtle)]",
  secondary:
    "bg-navy text-white hover:bg-navy/90 border border-transparent shadow-[var(--shadow-subtle)]",
  outline:
    "bg-surface text-foreground hover:bg-background border border-border-strong",
  ghost:
    "bg-transparent text-foreground hover:bg-slate-200/60 border border-transparent",
  destructive:
    "bg-error text-white hover:bg-error/90 border border-transparent shadow-[var(--shadow-subtle)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 text-sm rounded-[10px] gap-1.5",
  md: "min-h-11 px-4.5 text-sm rounded-[11px] gap-2",
  lg: "min-h-12 px-6 text-base rounded-[12px] gap-2.5",
  icon: "h-11 w-11 p-0 rounded-[11px] shrink-0",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-colors select-none cursor-pointer",
        "disabled:cursor-not-allowed disabled:opacity-55",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none shrink-0" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
}
