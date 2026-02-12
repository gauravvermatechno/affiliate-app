/**
 * Query Client Configuration
 * Shared React Query client configuration for tRPC
 */

import { QueryClient, defaultShouldDehydrateQuery } from "@tanstack/react-query";
import superjson from "superjson";

/**
 * Create a new Query Client with tRPC-optimized defaults
 */
export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Default stale time of 30 seconds
        staleTime: 30 * 1000,
        // Retry failed requests once
        retry: 1,
        // Don't refetch on window focus by default
        refetchOnWindowFocus: false,
      },
      dehydrate: {
        // Serialize data with superjson for proper Date/Map/Set handling
        serializeData: superjson.serialize,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
      hydrate: {
        // Deserialize data with superjson
        deserializeData: superjson.deserialize,
      },
    },
  });
}

/**
 * Browser-side query client singleton
 */
let browserQueryClient: QueryClient | undefined;

/**
 * Get the query client
 * Creates a new client on the server, reuses existing client in browser
 */
export function getQueryClient() {
  if (typeof window === "undefined") {
    // Server: always create a new query client
    return makeQueryClient();
  }

  // Browser: create client once and reuse
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }
  return browserQueryClient;
}
