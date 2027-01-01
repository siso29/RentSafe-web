import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandlordPropertiesClient } from "@/components/dashboard/landlord-properties-client";
import { AuthProvider } from "@/components/providers/auth-provider";

describe("LandlordPropertiesClient", () => {
  it("renders honest sign-in prompt and disabled Add property when unauthenticated", () => {
    render(
      <AuthProvider>
        <LandlordPropertiesClient />
      </AuthProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "My properties" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sign in to manage your properties"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add property" })).toBeDisabled();
  });
});
