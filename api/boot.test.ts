import { describe, expect, it, vi } from "vitest";
import app, { registerShutdown } from "./boot";

describe("POST /api/exit", () => {
  it("returns ok and invokes the registered shutdown handler", async () => {
    const shutdown = vi.fn();
    registerShutdown(shutdown);

    const res = await app.request("/api/exit", { method: "POST" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });

    await vi.waitFor(() => expect(shutdown).toHaveBeenCalledTimes(1), {
      timeout: 500,
    });
  });
});
