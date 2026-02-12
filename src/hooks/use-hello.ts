/**
 * Hello Hook
 * Simple hook demonstrating tRPC query usage
 */

"use client";

import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

/**
 * Hook to fetch a greeting message
 */
export function useHello(name?: string) {
  const trpc = useTRPC();

  return useQuery(trpc.example.hello.queryOptions({ name }));
}
