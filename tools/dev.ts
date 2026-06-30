import { createServer } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findAvailablePort } from "../api/lib/port";
import { registerShutdown } from "../api/boot";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  const port = await findAvailablePort(3000);

  const server = await createServer({
    configFile: path.resolve(__dirname, "../vite.config.ts"),
    server: {
      port,
      strictPort: true,
    },
  });

  registerShutdown(() => {
    server
      .close()
      .then(() => process.exit(0))
      .catch(() => process.exit(1));
  });

  await server.listen();
  server.printUrls();
}

main().catch((err) => {
  console.error("Failed to start dev server:", err);
  process.exit(1);
});
