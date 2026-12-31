import { AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AuthFormMessageProps {
  variant: "info" | "error";
  children: React.ReactNode;
  className?: string;
}

export function AuthFormMessage({
  variant,
  children,
  className,
}: AuthFormMessageProps) {
  const Icon = variant === "error" ? AlertCircle : Info;

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed",
        variant === "error"
          ? "border-red-200 bg-error-soft text-red-800"
          : "border-blue-200 bg-primary-soft text-navy",
        className,
      )}
    >
      <Icon
        className={cn(
          "mt-0.5 h-4 w-4 shrink-0",
          variant === "error" ? "text-error" : "text-primary",
        )}
        aria-hidden="true"
      />
      <div>{children}</div>
    </div>
  );
}
