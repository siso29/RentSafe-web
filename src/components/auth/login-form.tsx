"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthFormMessage } from "@/components/auth/auth-form-message";
import { PasswordInput } from "@/components/auth/password-input";
import {
  dashboardPathForRole,
  useAuth,
} from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api/client";
import { validateLoginForm } from "@/lib/auth/validation";
import type { LoginValues } from "@/lib/auth/types";

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [values, setValues] = useState<LoginValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginValues, string>>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApiError(null);
    const nextErrors = validateLoginForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await login(values.email.trim(), values.password);
      router.push(dashboardPathForRole(res.user.role));
    } catch (error) {
      setApiError(
        error instanceof ApiError
          ? error.message
          : "Unable to reach the RentSafe API. Make sure rentsafe-api is running.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {apiError && <AuthFormMessage variant="error">{apiError}</AuthFormMessage>}

      <Input
        label="Email address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="name@example.com"
        value={values.email}
        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
        error={errors.email}
      />

      <div className="space-y-1.5">
        <PasswordInput
          label="Password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, password: e.target.value }))
          }
          error={errors.password}
        />
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-primary hover:text-primary-hover"
          >
            Forgot password?
          </Link>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
        Sign in
      </Button>

      <p className="pt-2 text-center text-sm text-muted">
        New to RentSafe?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
