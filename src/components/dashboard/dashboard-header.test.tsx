import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { AuthProvider } from "@/components/providers/auth-provider";

function renderHeader() {
  const onOpenMobileMenu = vi.fn();
  render(
    <AuthProvider>
      <DashboardHeader
        workspaceLabel="Admin Console"
        mobileMenuOpen={false}
        onOpenMobileMenu={onOpenMobileMenu}
      />
    </AuthProvider>,
  );
  return { onOpenMobileMenu };
}

describe("DashboardHeader", () => {
  it("opens and closes the account menu with click and Escape", () => {
    renderHeader();

    const trigger = screen.getByRole("button", { name: "Account menu" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes the account menu when clicking outside", () => {
    renderHeader();

    const trigger = screen.getByRole("button", { name: "Account menu" });
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
