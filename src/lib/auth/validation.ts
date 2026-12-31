import type {
  ForgotPasswordValues,
  LoginValues,
  RegisterValues,
  ResetPasswordValues,
} from "@/lib/auth/types";

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 128;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Accepts common Ethiopian mobile formats:
 * - 09xxxxxxxx
 * - 07xxxxxxxx
 * - +2519xxxxxxxx / +2517xxxxxxxx (spaces/dashes allowed)
 */
export function normalizeEthiopianPhone(raw: string): string {
  return raw.replace(/[\s-]/g, "").trim();
}

export function validateEthiopianPhone(raw: string): string | null {
  const normalized = normalizeEthiopianPhone(raw);
  if (!normalized) {
    return "Enter your phone number.";
  }
  if (!/^(\+251|0)(9|7)\d{8}$/.test(normalized)) {
    return "Use 09xxxxxxxx, 07xxxxxxxx, or +251 9xx xxx xxx.";
  }
  return null;
}

export function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Enter your email address.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Enter a valid email address.";
  }
  return null;
}

export function validateNewPassword(password: string): string | null {
  if (!password) {
    return "Create a password.";
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return `Use no more than ${MAX_PASSWORD_LENGTH} characters.`;
  }
  return null;
}

export function validateLoginForm(
  values: LoginValues,
): Partial<Record<keyof LoginValues, string>> {
  const errors: Partial<Record<keyof LoginValues, string>> = {};
  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;
  if (!values.password) errors.password = "Enter your password.";
  return errors;
}

export function validateRegisterForm(
  values: RegisterValues,
): Partial<Record<keyof RegisterValues, string>> {
  const errors: Partial<Record<keyof RegisterValues, string>> = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name is too short.";
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const phoneError = validateEthiopianPhone(values.phone);
  if (phoneError) errors.phone = phoneError;

  const passwordError = validateNewPassword(values.password);
  if (passwordError) errors.password = passwordError;

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = "Accept the terms preview notice to continue.";
  }

  return errors;
}

export function validateForgotPasswordForm(
  values: ForgotPasswordValues,
): Partial<Record<keyof ForgotPasswordValues, string>> {
  const errors: Partial<Record<keyof ForgotPasswordValues, string>> = {};
  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;
  return errors;
}

export function validateResetPasswordForm(
  values: ResetPasswordValues,
): Partial<Record<keyof ResetPasswordValues, string>> {
  const errors: Partial<Record<keyof ResetPasswordValues, string>> = {};
  const passwordError = validateNewPassword(values.password);
  if (passwordError) errors.password = passwordError;

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your new password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
