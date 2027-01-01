import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AdminOverviewClient } from "@/components/dashboard/admin-overview-client";
import { AuthProvider } from "@/components/providers/auth-provider";

vi.mock("@/lib/api/rentsafe-api", () => ({
  rentsafeApi: {
    getAdminOverview: vi.fn(() =>
      Promise.resolve({
        totalProperties: 12,
        registeredUsers: 34,
        pendingApplications: 5,
      }),
    ),
  },
}));

describe("AdminOverviewClient", () => {
  it("renders honest unauthenticated state without fabricated counts", () => {
    render(
      <AuthProvider>
        <AdminOverviewClient />
      </AuthProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "Overview" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sign in required")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Admin sign in" }),
    ).toHaveAttribute("href", "/login");
    expect(
      screen.getByText("No historical trend data available"),
    ).toBeInTheDocument();
  });
});
