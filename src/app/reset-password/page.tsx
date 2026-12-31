import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Choose a new password for your RentSafe account preview.",
  robots: { index: false, follow: false },
};

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

async function ResetPasswordContent({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;
  const hasToken =
    typeof params.token === "string" && params.token.trim().length > 0;
  return <ResetPasswordForm hasToken={hasToken} />;
}

export default function ResetPasswordPage(props: ResetPasswordPageProps) {
  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="Enter and confirm your new password below."
    >
      <Suspense fallback={<ResetPasswordForm hasToken={false} />}>
        <ResetPasswordContent searchParams={props.searchParams} />
      </Suspense>
    </AuthLayout>
  );
}
