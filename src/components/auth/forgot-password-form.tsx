"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AuthFormMessage } from "@/components/auth/auth-form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateForgotPasswordForm } from "@/lib/auth/validation";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [previewNotice, setPreviewNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewNotice(false);
    const errors = validateForgotPasswordForm({ email });
    setError(errors.email);
    if (errors.email) return;

    // Neutral privacy-preserving preview notice: no email is actually sent.
    setPreviewNotice(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AuthFormMessage variant="info">
        Password recovery will be available when secure account services are
        connected.
      </AuthFormMessage>

      {previewNotice && (
        <AuthFormMessage variant="error">
          No reset email was sent because backend email services are not
          connected yet.
        </AuthFormMessage>
      )}

      <Input
        label="Email address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="name@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={error}
      />

      <Button type="submit" size="lg" className="w-full">
        Send reset link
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
