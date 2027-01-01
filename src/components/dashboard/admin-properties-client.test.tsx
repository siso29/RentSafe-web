import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AdminPropertiesClient } from "@/components/dashboard/admin-properties-client";
import { AuthProvider } from "@/components/providers/auth-provider";

vi.mock("@/lib/api/rentsafe-api", () => ({
  rentsafeApi: {
    listProperties: vi.fn(() =>
      Promise.resolve({
        data: [],
        meta: { page: 1, limit: 50, total: 0, totalPages: 1 },
      }),
    ),
  },
}));

describe("AdminPropertiesClient", () => {
  it("renders Property Approvals heading and honest empty state", async () => {
    render(
      <AuthProvider>
        <AdminPropertiesClient />
      </AuthProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Property Approvals" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText("No properties returned"),
    ).toBeInTheDocument();
  });
});
