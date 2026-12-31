import type { Metadata } from "next";
import { DashboardPreviewClient } from "./dashboard-preview-client";

export const metadata: Metadata = {
  title: "Dashboard Foundation Preview",
  description: "Internal preview of the shared RentSafe dashboard foundation.",
  robots: { index: false, follow: false },
};

export default function DashboardDesignSystemPage() {
  return <DashboardPreviewClient />;
}
