import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TenantOverviewClient } from "@/components/dashboard/tenant-overview-client";
import { AuthProvider } from "@/components/providers/auth-provider";
import { FavoritesProvider } from "@/components/providers/favorites-provider";

const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

vi.mock("@/lib/api/rentsafe-api", () => ({
  rentsafeApi: {
    listProperties: vi.fn(() => new Promise(() => {})),
    listTenantApplications: vi.fn(() => Promise.resolve([])),
  },
}));

function renderOverview() {
  render(
    <AuthProvider>
      <FavoritesProvider>
        <TenantOverviewClient />
      </FavoritesProvider>
    </AuthProvider>,
  );
}

describe("TenantOverviewClient", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  it("renders honest preview empty states when unauthenticated", () => {
    renderOverview();

    expect(
      screen.getByRole("heading", { name: "Welcome to your workspace" }),
    ).toBeInTheDocument();
    expect(screen.getByText("No saved properties yet")).toBeInTheDocument();
    expect(
      screen.getByText("Sign in to track your applications"),
    ).toBeInTheDocument();
  });

  it("submits search filters to /properties", () => {
    renderOverview();

    fireEvent.change(screen.getByLabelText("Search location"), {
      target: { value: "Sabian" },
    });
    fireEvent.change(screen.getByLabelText("Monthly budget"), {
      target: { value: "15000" },
    });
    fireEvent.change(screen.getByLabelText("Property type"), {
      target: { value: "apartment" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(pushMock).toHaveBeenCalledWith(
      "/properties?q=Sabian&maxPrice=15000&type=apartment",
    );
  });
});
