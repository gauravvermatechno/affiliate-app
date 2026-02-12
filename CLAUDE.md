# CLAUDE.md - AI Assistant Guidelines

This file provides context and guidelines for AI assistants (like Claude) working with this codebase.

## Project Overview

This is a **Next.js 15** project with:
- **tRPC 11** for type-safe APIs
- **TanStack React Query** for data fetching
- **shadcn/ui** for UI components
- **Tailwind CSS v4** for styling
- **Storybook 10** for component development

## Key Architecture Decisions

### tRPC Setup (v11 with TanStack React Query)

The tRPC integration uses the new v11 pattern with `@trpc/tanstack-react-query`:

```typescript
// Client-side: Use hooks from @tanstack/react-query with tRPC options
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

const trpc = useTRPC();
const { data } = useQuery(trpc.example.getPosts.queryOptions());
```

**Important:** This project does NOT use the old `trpc.useQuery()` pattern. Always use TanStack Query hooks with tRPC options.

### Server vs Client Components

- **Server Components** (default in `app/`): Use `api` from `@/trpc/server` for direct calls
- **Client Components** (`"use client"`): Use `useTRPC()` hook with React Query

### File Organization

```
src/
├── server/api/          # tRPC server code (routers, procedures)
├── trpc/                # tRPC client configuration
├── features/            # Feature-based modules (posts, users, etc.)
├── components/ui/       # shadcn/ui components
├── hooks/               # Custom React hooks
└── providers/           # React context providers
```

## Common Tasks

### Adding a New tRPC Router

1. Create router in `src/server/api/routers/`:
```typescript
import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../trpc";

export const newRouter = createTRPCRouter({
  getAll: publicProcedure.query(() => { /* ... */ }),
  create: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(({ input }) => { /* ... */ }),
});
```

2. Register in `src/server/api/root.ts`:
```typescript
export const appRouter = createTRPCRouter({
  new: newRouter,
});
```

### Adding a New Feature

1. Create feature directory: `src/features/[feature-name]/`
2. Add components: `src/features/[feature-name]/components/`
3. Create hooks if needed: `src/hooks/use-[feature].ts`
4. Export from index: `src/features/[feature-name]/index.ts`

### Adding shadcn/ui Components

```bash
pnpm dlx shadcn@latest add [component-name]
```

Components are added to `src/components/ui/`.

### Creating Storybook Stories

Create `.stories.tsx` files alongside components:

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "./my-component";

const meta: Meta<typeof MyComponent> = {
  title: "Features/MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
  args: { /* props */ },
};
```

## Code Patterns

### tRPC Query Pattern (Client)

```typescript
"use client";

import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

export function MyComponent() {
  const trpc = useTRPC();
  const { data, isLoading, error } = useQuery(
    trpc.example.getData.queryOptions({ id: "123" })
  );
  // ...
}
```

### tRPC Mutation Pattern (Client)

```typescript
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";

export function MyComponent() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const mutation = useMutation(
    trpc.example.create.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [["example", "getAll"]] });
        toast.success("Created successfully!");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    })
  );

  return <button onClick={() => mutation.mutate({ name: "test" })}>Create</button>;
}
```

### Server Component Pattern

```typescript
import { api } from "@/trpc/server";

export default async function Page() {
  const data = await api.example.getData({ id: "123" });
  return <div>{data.name}</div>;
}
```

## Important Files

| File | Purpose |
|------|---------|
| `src/server/api/trpc.ts` | tRPC initialization, procedures |
| `src/server/api/root.ts` | Root router, type exports |
| `src/trpc/client.ts` | Client-side tRPC setup |
| `src/trpc/server.ts` | Server-side tRPC caller |
| `src/providers/index.tsx` | All providers combined |
| `src/app/api/trpc/[trpc]/route.ts` | tRPC API handler |

## Type Safety

- All API inputs are validated with Zod schemas
- Types are automatically inferred from tRPC routers
- Use `z.infer<typeof schema>` to extract types from Zod schemas

## Testing

```bash
# Run Vitest tests
pnpm test

# Run Storybook for visual testing
pnpm storybook
```

## Common Issues

### "Cannot find module" errors
- Ensure `@/` alias is working (check `tsconfig.json`)
- Run `pnpm install` to install dependencies

### tRPC type errors
- Make sure you're importing from correct locations
- Server code: `@/server/api/trpc`
- Client code: `@/trpc/client`

### Hydration errors
- Ensure client components have `"use client"` directive
- Don't mix server-only code in client components

## Commands Reference

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm storybook    # Start Storybook
pnpm lint         # Run ESLint
pnpm test         # Run tests
```
