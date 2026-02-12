/**
 * tRPC Server Configuration
 * This file initializes tRPC and exports reusable router and procedure helpers.
 */

import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";

/**
 * Context type definition
 * Add your session, database, or other context properties here
 */
export interface CreateContextOptions {
  headers: Headers;
}

/**
 * Creates context for incoming requests
 * This is called for each request and provides context to all procedures
 */
export const createTRPCContext = async (opts: CreateContextOptions) => {
  return {
    headers: opts.headers,
    // Add database client, session, etc. here
    // db: prisma,
    // session: await getServerSession(),
  };
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;

/**
 * Initialize tRPC with context, transformer, and error formatting
 */
const t = initTRPC.context<Context>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

/**
 * Create a server-side caller for server components
 */
export const createCallerFactory = t.createCallerFactory;

/**
 * Router factory - use this to create new routers
 */
export const createTRPCRouter = t.router;

/**
 * Middleware for timing procedure execution (development)
 */
const timingMiddleware = t.middleware(async ({ next, path }) => {
  const start = Date.now();

  if (process.env.NODE_ENV === "development") {
    // Artificial delay for development to test loading states
    const waitMs = Math.floor(Math.random() * 100) + 100;
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }

  const result = await next();
  const end = Date.now();

  console.log(`[TRPC] ${path} took ${end - start}ms`);
  return result;
});

/**
 * Public procedure - no authentication required
 * Use this for endpoints that should be accessible to everyone
 */
export const publicProcedure = t.procedure.use(timingMiddleware);

/**
 * Protected procedure - requires authentication
 * Use this for endpoints that require a logged-in user
 *
 * TODO: Implement actual authentication check
 */
export const protectedProcedure = t.procedure.use(timingMiddleware).use(async ({ ctx, next }) => {
  // Example: Check for authentication
  // if (!ctx.session?.user) {
  //   throw new TRPCError({ code: "UNAUTHORIZED" });
  // }

  return next({
    ctx: {
      ...ctx,
      // Add user to context after authentication
      // user: ctx.session.user,
    },
  });
});
