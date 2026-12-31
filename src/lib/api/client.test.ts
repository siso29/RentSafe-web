import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiFetch } from "@/lib/api/client";

describe("apiFetch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sends Authorization header and parses JSON response", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ status: "ok" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );

    const data = await apiFetch<{ status: string }>("/health", {
      token: "test-token",
    });

    expect(data).toEqual({ status: "ok" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    expect((init?.headers as Headers).get("Authorization")).toBe(
      "Bearer test-token",
    );
  });

  it("throws ApiError with backend message on error response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          statusCode: 401,
          message: "Invalid email or password",
          error: "Unauthorized",
        }),
        { status: 401, headers: { "content-type": "application/json" } },
      ),
    );

    await expect(apiFetch("/auth/login", { method: "POST" })).rejects.toThrow(
      ApiError,
    );
  });
});
