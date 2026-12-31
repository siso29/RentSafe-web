import { describe, expect, it } from "vitest";
import { getDashboardWorkspace } from "@/lib/dashboard/navigation";

describe("dashboard navigation configuration", () => {
  it("configures distinct themes and workspace labels per role", () => {
    const admin = getDashboardWorkspace("admin");
    const tenant = getDashboardWorkspace("tenant");
    const landlord = getDashboardWorkspace("landlord");

    expect(admin.theme).toBe("navy");
    expect(tenant.theme).toBe("light");
    expect(landlord.theme).toBe("light");
    expect(admin.workspaceLabel).toBe("Admin Console");
    expect(tenant.workspaceLabel).toBe("Tenant Workspace");
    expect(landlord.workspaceLabel).toBe("Landlord Workspace");
  });

  it("uses unique item ids and never exposes dead hash links", () => {
    for (const role of ["admin", "tenant", "landlord"] as const) {
      const workspace = getDashboardWorkspace(role);
      const items = workspace.groups.flatMap((g) => g.items);
      const ids = items.map((i) => i.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const item of items) {
        expect(item.href).not.toBe("#");
        if (item.available) {
          expect(item.href?.startsWith("/")).toBe(true);
        }
      }
    }
  });
});
