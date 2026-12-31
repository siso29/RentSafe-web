import { describe, expect, it } from "vitest";
import {
  validateEthiopianPhone,
  validateForgotPasswordForm,
  validateLoginForm,
  validateRegisterForm,
  validateResetPasswordForm,
} from "@/lib/auth/validation";

describe("auth validation", () => {
  it("accepts common Ethiopian mobile formats and rejects invalid ones", () => {
    expect(validateEthiopianPhone("0912345678")).toBeNull();
    expect(validateEthiopianPhone("0712345678")).toBeNull();
    expect(validateEthiopianPhone("+251 912 345 678")).toBeNull();
    expect(validateEthiopianPhone("12345")).toBeTruthy();
    expect(validateEthiopianPhone("")).toBeTruthy();
  });

  it("validates login form inputs", () => {
    expect(validateLoginForm({ email: "", password: "" })).toMatchObject({
      email: expect.any(String),
      password: expect.any(String),
    });
    expect(
      validateLoginForm({ email: "user@example.com", password: "a".repeat(12) }),
    ).toEqual({});
  });

  it("validates registration form including password policy and terms", () => {
    const invalid = validateRegisterForm({
      role: "tenant",
      fullName: "A",
      email: "bad-email",
      phone: "0212345678",
      password: "short",
      confirmPassword: "different",
      acceptedTerms: false,
    });
    expect(invalid.fullName).toBeTruthy();
    expect(invalid.email).toBeTruthy();
    expect(invalid.phone).toBeTruthy();
    expect(invalid.password).toBeTruthy();
    expect(invalid.confirmPassword).toBeTruthy();
    expect(invalid.acceptedTerms).toBeTruthy();

    const valid = validateRegisterForm({
      role: "landlord",
      fullName: "Test User",
      email: "user@example.com",
      phone: "0912345678",
      password: "secure-password-123",
      confirmPassword: "secure-password-123",
      acceptedTerms: true,
    });
    expect(valid).toEqual({});
  });

  it("validates forgot and reset password forms", () => {
    expect(validateForgotPasswordForm({ email: "invalid" }).email).toBeTruthy();
    expect(validateForgotPasswordForm({ email: "user@example.com" })).toEqual({});

    expect(
      validateResetPasswordForm({ password: "short", confirmPassword: "short" })
        .password,
    ).toBeTruthy();
    expect(
      validateResetPasswordForm({
        password: "secure-password-123",
        confirmPassword: "mismatch-password",
      }).confirmPassword,
    ).toBeTruthy();
  });
});
