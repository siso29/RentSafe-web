import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LandlordApplicationsClient } from "@/components/dashboard/landlord-applications-client";
import { AuthProvider } from "@/components/providers/auth-provider";

vi.mock("@/lib/api/rentsafe-api", () => ({
  rentsafeApi: {
    listLandlordApplications: vi.fn(() => Promise.resolve([])),
    updateApplicationStatus: vi.fn(),
  },
}));

describe("LandlordApplicationsClient", () => {
  it("renders honest sign-in prompt when unauthenticated", () => {
    render(
      <AuthProvider>
        <LandlordApplicationsClient />
      </AuthProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Applications" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sign in to review applications"),
    ).toBeInTheDocument();
  });
});
