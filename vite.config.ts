import devServer from "@hono/vite-dev-server"
import path from "path"
const __dirname = import.meta.dirname
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    devServer({ entry: "api/boot.ts", exclude: [/^\/(?!api\/).*$/] }),
    inspectAttr(), react()],
  server: {
    port: 3000,
  },
  optimizeDeps: {
    entries: ["index.html"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@contracts": path.resolve(__dirname, "./contracts"),
      "@db": path.resolve(__dirname, "./db"),
      "db": path.resolve(__dirname, "./db"),
    },
  },
  envDir: path.resolve(__dirname),
  base: './',
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return

          // Charts library is large; keep it isolated for lazy routes.
          if (id.includes("recharts") || id.includes("d3-")) return "charts"

          // Radix primitives are used across many shadcn/ui components.
          if (id.includes("@radix-ui")) return "ui-radix"

          // Data fetching stack.
          if (
            id.includes("@tanstack") ||
            id.includes("@trpc") ||
            id.includes("superjson")
          )
            return "data"

          // Icons are numerous but not critical for first paint.
          if (id.includes("lucide-react")) return "icons"

          // Animation library used for page transitions.
          if (id.includes("framer-motion")) return "motion"

          // Date utilities.
          if (id.includes("date-fns")) return "date"

          // Core React framework.
          if (
            id.includes("react-router") ||
            id.includes("react-dom") ||
            id.includes("react/") ||
            id.includes("scheduler") ||
            id.includes("use-sync-external-store")
          )
            return "framework"

          // Remaining large vendors grouped together to avoid fragmentation.
          return "vendor"
        },
      },
    },
  },
});
