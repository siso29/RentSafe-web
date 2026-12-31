"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AuthFormMessage } from "@/components/auth/auth-form-message";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import {
  MIN_PASSWORD_LENGTH,
  validateResetPasswordForm,
} from "@/lib/auth/validation";
import type { ResetPasswordValues } from "@/lib/auth/types";

export interface ResetPasswordFormProps {
  hasToken?: boolean;
}

export function ResetPasswordForm({ hasToken = false }: ResetPasswordFormProps) {
  const [values, setValues] = useState<ResetPasswordValues>({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ResetPasswordValues, string>>
  >({});
  const [previewNotice, setPreviewNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewNotice(false);
    const nextErrors = validateResetPasswordForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setPreviewNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {!hasToken ? (
        <AuthFormMessage variant="error">
          No reset token was provided in this link. Token verification and
          password reset will activate when account services are connected.
        </AuthFormMessage>
      ) : (
        <AuthFormMessage variant="info">
          Token-based password reset validation is not connected to the backend
          yet.
        </AuthFormMessage>
      )}

      {previewNotice && (
        <AuthFormMessage variant="error">
          Password was not changed because backend account services are not
          connected yet.
        </AuthFormMessage>
      )}

      <PasswordInput
        label="New password"
        name="password"
        autoComplete="new-password"
        placeholder="Create a new password"
        hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
        value={values.password}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, password: e.target.value }))
        }
        error={errors.password}
      />

      <PasswordInput
        label="Confirm new password"
        name="confirmPassword"
        autoComplete="new-password"
        placeholder="Re-enter your new password"
        value={values.confirmPassword}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, confirmPassword: e.target.value }))
        }
        error={errors.confirmPassword}
      />

      <Button type="submit" size="lg" className="w-full" disabled={!hasToken}>
        Reset password
      </Button>

      <p className="pt-2 text-center text-sm text-muted">
        <Link
          href="/login"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
