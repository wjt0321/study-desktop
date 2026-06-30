import { describe, expect, it } from "vitest";
import net from "node:net";
import { findAvailablePort, isPortAvailable } from "./port";

describe("findAvailablePort", () => {
  it("returns a port >= the requested start port", async () => {
    const port = await findAvailablePort(3000);
    expect(port).toBeGreaterThanOrEqual(3000);
  });

  it("returns a port that can actually be bound", async () => {
    const port = await findAvailablePort(3000);
    expect(await isPortAvailable(port)).toBe(true);
  });

  it("skips ports that are already in use", async () => {
    const server = net.createServer();
    const preferredPort = await findAvailablePort(3000);

    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(preferredPort, "127.0.0.1", () => resolve());
    });

    try {
      const fallbackPort = await findAvailablePort(preferredPort);
      expect(fallbackPort).toBeGreaterThan(preferredPort);
      expect(await isPortAvailable(fallbackPort)).toBe(true);
    } finally {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });
});
