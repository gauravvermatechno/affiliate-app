"use client";

/**
 * tRPC Provider Component
 * Wraps the application with tRPC and React Query providers
 */

import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import { TRPCProvider } from "@/trpc/client";
import { makeQueryClient } from "@/trpc/query-client";
import type { AppRouter } from "@/server/api/root";
import { createTRPCClient } from "@trpc/client";

/**
 * Get the base URL for API requests
 */
function getBaseUrl() {
  if (typeof window !== "undefined") {
    return "";
  }
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

/**
 * Create tRPC client instance
 */
function makeTRPCClient() {
  return createTRPCClient<AppRouter>({
    links: [
      httpBatchLink({
        url: `${getBaseUrl()}/api/trpc`,
        transformer: superjson,
        headers() {
          return {
            "x-trpc-source": "react",
          };
        },
      }),
    ],
  });
}

interface TRPCReactProviderProps {
  children: React.ReactNode;
}

/**
 * tRPC React Provider
 * Sets up tRPC and React Query for the application
 */
export function TRPCReactProvider({ children }: TRPCReactProviderProps) {
  // Create query client once per component instance
  const [queryClient] = useState(() => makeQueryClient());

  // Create tRPC client once per component instance
  const [trpcClient] = useState(() => makeTRPCClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {children}
      </TRPCProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
