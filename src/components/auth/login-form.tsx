"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AuthFormMessage } from "@/components/auth/auth-form-message";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateLoginForm } from "@/lib/auth/validation";
import type { LoginValues } from "@/lib/auth/types";

export function LoginForm() {
  const [values, setValues] = useState<LoginValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof LoginValues, string>>>({});
  const [backendNotice, setBackendNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBackendNotice(false);
    const nextErrors = validateLoginForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Frontend UI preview only: never fabricate a login session or token.
    setBackendNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AuthFormMessage variant="info">
        Preview UI only — secure sign-in will activate when the shared RentSafe
        backend authentication service is connected.
      </AuthFormMessage>

      {backendNotice && (
        <AuthFormMessage variant="error">
          Sign-in is not connected yet. Your credentials were validated locally
          and were not sent or stored anywhere.
        </AuthFormMessage>
      )}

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

      <Button type="submit" size="lg" className="w-full">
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
