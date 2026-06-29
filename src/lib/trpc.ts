import { createTRPCReact } from "@trpc/react-query";
import { httpBatchLink } from "@trpc/client";
import { QueryClient } from "@tanstack/react-query";
import superjson from "superjson";
import type { AppRouter } from "../../api/router";

export const trpc = createTRPCReact<AppRouter>();

export const queryClient = new QueryClient();

function getApiUrl() {
  if (
    typeof window !== "undefined" &&
    "__STUDY_API_URL__" in window &&
    typeof (window as unknown as Record<string, unknown>).__STUDY_API_URL__ ===
      "string"
  ) {
    return (window as unknown as Record<string, string>).__STUDY_API_URL__;
  }
  if (
    typeof window !== "undefined" &&
    window.location.protocol === "file:"
  ) {
    return "http://localhost:3000/api/trpc";
  }
  return "/api/trpc";
}

export const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: getApiUrl(),
      transformer: superjson,
      fetch(input, init) {
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
        });
      },
    }),
  ],
});
