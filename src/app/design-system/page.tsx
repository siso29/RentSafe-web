import type { Metadata } from "next";
import { DesignSystemClient } from "./design-system-client";

export const metadata: Metadata = {
  title: "Design System Preview",
  description: "Internal development preview of RentSafe UI primitives and layout components.",
};

export default function DesignSystemPage() {
  return <DesignSystemClient />;
}
