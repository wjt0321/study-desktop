import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import type { HttpBindings } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";
import { env } from "./lib/env";
import { createOAuthCallbackHandler } from "./kimi/auth";
import { findAvailablePort } from "./lib/port";
import { Paths } from "@contracts/constants";

const app = new Hono<{ Bindings: HttpBindings }>();

let shutdownHandler: (() => void) | null = null;

export function registerShutdown(handler: () => void) {
  shutdownHandler = handler;
}

// Lightweight exit endpoint that should not be wrapped in body-limit middleware.
app.post("/api/exit", (c) => {
  // Respond first, then trigger shutdown so the browser receives the response.
  setTimeout(() => {
    if (shutdownHandler) {
      shutdownHandler();
    } else if (process.env.NODE_ENV !== "test") {
      process.exit(0);
    }
  }, 100);
  return c.json({ ok: true });
});

app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));
app.use("*", async (c, next) => {
  c.res.headers.set("Access-Control-Allow-Origin", "*");
  c.res.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  c.res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  if (c.req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: c.res.headers });
  }
  await next();
});
app.get(Paths.oauthCallback, createOAuthCallbackHandler());
app.use("/api/trpc/*", async (c) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});

app.all("/api/*", (c) => c.json({ error: "Not Found" }, 404));

export default app;

if (env.isProduction) {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app);

  const preferredPort = parseInt(process.env.PORT || "3000", 10);
  const port = await findAvailablePort(preferredPort);
  const server = serve({ fetch: app.fetch, port }, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });

  registerShutdown(() => {
    server.close(() => {
      process.exit(0);
    });
  });
}
