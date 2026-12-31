"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AuthFormMessage } from "@/components/auth/auth-form-message";
import { PasswordInput } from "@/components/auth/password-input";
import { RoleSelector } from "@/components/auth/role-selector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MIN_PASSWORD_LENGTH,
  validateRegisterForm,
} from "@/lib/auth/validation";
import type { RegisterValues } from "@/lib/auth/types";

export function RegisterForm() {
  const [values, setValues] = useState<RegisterValues>({
    role: "tenant",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof RegisterValues, string>>
  >({});
  const [backendNotice, setBackendNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBackendNotice(false);
    const nextErrors = validateRegisterForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Frontend UI preview only: never fabricate account creation or tokens.
    setBackendNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AuthFormMessage variant="info">
        Preview UI only — account creation is not connected to the backend yet.
        Admin accounts cannot be self-registered.
      </AuthFormMessage>

      {backendNotice && (
        <AuthFormMessage variant="error">
          Account registration is not connected yet. Your details were validated
          locally and were not submitted or stored.
        </AuthFormMessage>
      )}

      <RoleSelector
        value={values.role}
        onChange={(role) => setValues((prev) => ({ ...prev, role }))}
      />

      <Input
        label="Full name"
        name="fullName"
        autoComplete="name"
        placeholder="Enter your full name"
        value={values.fullName}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, fullName: e.target.value }))
        }
        error={errors.fullName}
      />

      <Input
        label="Email address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="name@example.com"
        value={values.email}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, email: e.target.value }))
        }
        error={errors.email}
      />

      <Input
        label="Phone number"
        type="tel"
        name="phone"
        autoComplete="tel"
        placeholder="09XX XXX XXX"
        hint="Accepts 09xxxxxxxx, 07xxxxxxxx, or +251 9xx xxx xxx."
        value={values.phone}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, phone: e.target.value }))
        }
        error={errors.phone}
      />

      <PasswordInput
        label="Password"
        name="password"
        autoComplete="new-password"
        placeholder="Create a password"
        hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
        value={values.password}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, password: e.target.value }))
        }
        error={errors.password}
      />

      <PasswordInput
        label="Confirm password"
        name="confirmPassword"
        autoComplete="new-password"
        placeholder="Re-enter your password"
        value={values.confirmPassword}
        onChange={(e) =>
          setValues((prev) => ({ ...prev, confirmPassword: e.target.value }))
        }
        error={errors.confirmPassword}
      />

      <div>
        <label className="flex min-h-10 cursor-pointer items-start gap-2.5 text-sm text-muted">
          <input
            type="checkbox"
            checked={values.acceptedTerms}
            onChange={(e) =>
              setValues((prev) => ({
                ...prev,
                acceptedTerms: e.target.checked,
              }))
            }
            aria-invalid={errors.acceptedTerms ? true : undefined}
            className="mt-1 h-4 w-4 rounded border-border accent-primary"
          />
          <span>
            I understand this registration form is a UI preview and does not
            create a live account yet.
          </span>
        </label>
        {errors.acceptedTerms && (
          <p role="alert" className="mt-1 text-xs font-medium text-error">
            {errors.acceptedTerms}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full">
        Create account
      </Button>

      <p className="pt-2 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
