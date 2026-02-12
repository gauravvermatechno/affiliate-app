# Affiliate App

A professional affiliate application built with Next.js 15, tRPC 11, TanStack React Query, shadcn/ui, Tailwind CSS v4, and Storybook.

## Features

- **Next.js 15** - App Router with React Server Components
- **tRPC 11** - End-to-end typesafe APIs
- **TanStack React Query** - Powerful data synchronization
- **shadcn/ui** - Beautiful, accessible components
- **Tailwind CSS v4** - Utility-first CSS framework
- **Storybook 10** - Component development and documentation
- **TypeScript** - Full type safety
- **Zod** - Schema validation
- **ESLint** - Code linting

## Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Run Storybook
pnpm storybook

# Run tests
pnpm test
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   └── trpc/         # tRPC API handler
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # Shared components
│   └── ui/               # shadcn/ui components
├── config/               # App configuration
├── constants/            # Constant values
├── features/             # Feature-based modules
│   └── posts/           # Example feature
│       └── components/
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── providers/            # React context providers
├── server/               # Server-side code
│   └── api/             # tRPC server
│       ├── routers/     # tRPC routers
│       ├── root.ts      # Root router
│       └── trpc.ts      # tRPC initialization
├── services/             # External service integrations
├── trpc/                 # tRPC client configuration
│   ├── client.ts        # Client-side tRPC
│   ├── server.ts        # Server-side tRPC caller
│   └── query-client.ts  # React Query client
└── types/                # TypeScript types
```

## tRPC Usage

### Server Components (Server-side)

```tsx
import { api } from "@/trpc/server";

export default async function Page() {
  const posts = await api.example.getPosts();
  return <div>{posts.map(p => <div key={p.id}>{p.title}</div>)}</div>;
}
```

### Client Components (Client-side)

```tsx
"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

export function Posts() {
  const trpc = useTRPC();

  // Query
  const { data: posts, isLoading } = useQuery(
    trpc.example.getPosts.queryOptions()
  );

  // Mutation
  const createPost = useMutation(
    trpc.example.createPost.mutationOptions({
      onSuccess: () => {
        // Handle success
      },
    })
  );

  return (
    <div>
      {isLoading ? "Loading..." : posts?.map(p => <div key={p.id}>{p.title}</div>)}
      <button onClick={() => createPost.mutate({ title: "New", content: "Content" })}>
        Create Post
      </button>
    </div>
  );
}
```

### Creating a New Router

1. Create a new file in `src/server/api/routers/`:

```typescript
// src/server/api/routers/my-router.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";

export const myRouter = createTRPCRouter({
  myProcedure: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) => {
      return { id: input.id };
    }),
});
```

2. Add it to the root router in `src/server/api/root.ts`:

```typescript
import { myRouter } from "./routers/my-router";

export const appRouter = createTRPCRouter({
  // ... existing routers
  my: myRouter,
});
```

## Adding shadcn/ui Components

```bash
# Add a single component
pnpm dlx shadcn@latest add button

# Add multiple components
pnpm dlx shadcn@latest add dialog dropdown-menu
```

## Storybook

Run Storybook to develop and test components in isolation:

```bash
pnpm storybook
```

Stories are located alongside components with the `.stories.tsx` extension.

## Environment Variables

Create a `.env.local` file:

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database (example)
DATABASE_URL=postgresql://...
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm storybook` | Start Storybook |
| `pnpm build-storybook` | Build Storybook |
| `pnpm test` | Run tests |

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15 | React framework |
| tRPC | 11 | Type-safe API |
| TanStack Query | 5 | Data fetching |
| shadcn/ui | latest | UI components |
| Tailwind CSS | 4 | Styling |
| Storybook | 10 | Component dev |
| TypeScript | 5 | Type safety |
| Zod | 4 | Validation |

## License

MIT
