/**
 * Public registration only allows Tenant and Landlord roles.
 * Admin accounts are never publicly self-registered.
 */
export type PublicUserRole = "tenant" | "landlord";

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  role: PublicUserRole;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export interface ForgotPasswordValues {
  email: string;
}

export interface ResetPasswordValues {
  password: string;
  confirmPassword: string;
}
