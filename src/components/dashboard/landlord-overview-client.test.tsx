import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LandlordOverviewClient } from "@/components/dashboard/landlord-overview-client";
import { AuthProvider } from "@/components/providers/auth-provider";

vi.mock("@/lib/api/rentsafe-api", () => ({
  rentsafeApi: {
    listLandlordApplications: vi.fn(() => Promise.resolve([])),
    updateApplicationStatus: vi.fn(),
    createProperty: vi.fn(),
  },
}));

describe("LandlordOverviewClient", () => {
  it("renders honest preview states when unauthenticated", () => {
    render(
      <AuthProvider>
        <LandlordOverviewClient />
      </AuthProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Welcome back" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("No landlord listings loaded"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sign in to review applications"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add property" })).toBeDisabled();
  });
});
