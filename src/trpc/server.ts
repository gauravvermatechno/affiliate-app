/**
 * tRPC Server-Side Caller
 * Use this to call tRPC procedures from Server Components
 */

import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { createCallerFactory, createTRPCContext } from "@/server/api/trpc";
import { appRouter } from "@/server/api/root";

/**
 * Create a cached context for server-side calls
 * This ensures context is reused within a single request
 */
const createContext = cache(async () => {
  const heads = await headers();
  return createTRPCContext({
    headers: heads,
  });
});

/**
 * Create a caller factory for the app router
 */
const createCaller = createCallerFactory(appRouter);

/**
 * Server-side tRPC caller
 * Use this in Server Components to call tRPC procedures directly
 *
 * @example
 * ```tsx
 * // In a Server Component
 * import { api } from "@/trpc/server";
 *
 * export default async function Page() {
 *   const posts = await api.example.getPosts();
 *   return <div>{posts.map(p => <div key={p.id}>{p.title}</div>)}</div>
 * }
 * ```
 */
export const api = createCaller(createContext);
