/**
 * Root Router
 * This is the main entry point for all tRPC routers.
 * All sub-routers should be merged here.
 */

import { createTRPCRouter } from "./trpc";
import { exampleRouter } from "./routers/example";
import { userRouter } from "./routers/user";

/**
 * Root router that combines all sub-routers
 * Add new routers here as your API grows
 */
export const appRouter = createTRPCRouter({
  example: exampleRouter,
  user: userRouter,
});

/**
 * Export type definition of API
 * This is used by the client to infer types
 */
export type AppRouter = typeof appRouter;
