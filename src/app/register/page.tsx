import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create a RentSafe tenant or landlord account preview.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Choose whether you are searching for a home or listing properties."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
