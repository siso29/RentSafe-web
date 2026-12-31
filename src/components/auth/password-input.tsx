"use client";

import { useId, useState, type InputHTMLAttributes, type KeyboardEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
  error?: string;
}

export function PasswordInput({
  label,
  hint,
  error,
  id,
  className,
  disabled,
  onKeyUp,
  ...props
}: PasswordInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const [visible, setVisible] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);

  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  function handleKeyUp(event: KeyboardEvent<HTMLInputElement>) {
    setCapsLockOn(event.getModifierState("CapsLock"));
    onKeyUp?.(event);
  }

  return (
    <div className="w-full min-w-0">
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          type={visible ? "text" : "password"}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onKeyUp={handleKeyUp}
          className={cn(
            "min-h-11 w-full rounded-[11px] border bg-surface pl-3.5 pr-12 text-sm text-foreground placeholder:text-muted/80 transition-colors",
            "hover:border-border-strong focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:bg-background disabled:text-muted",
            error
              ? "border-error focus:border-error focus:ring-error/20"
              : "border-border",
            className,
          )}
          {...props}
        />
        <button
          type="button"
          disabled={disabled}
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="absolute inset-y-0 right-1 inline-flex w-10 items-center justify-center rounded-lg text-muted transition-colors hover:text-navy disabled:cursor-not-allowed cursor-pointer"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {capsLockOn && !error && (
        <p className="mt-1.5 text-xs font-medium text-warning">
          Caps Lock is on.
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-error">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
