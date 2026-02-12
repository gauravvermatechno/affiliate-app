# Contributing Guide

Thank you for your interest in contributing to this project!

## Development Setup

### Prerequisites

- Node.js 20.19+ or 22.12+
- pnpm 9+

### Getting Started

1. Clone the repository:
```bash
git clone https://github.com/yourusername/affiliate-app.git
cd affiliate-app
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Start Storybook (optional):
```bash
pnpm storybook
```

## Project Structure

```
src/
├── app/                    # Next.js pages and API routes
├── components/             # Shared React components
│   └── ui/                # shadcn/ui components
├── config/                # Configuration files
├── constants/             # Constant values
├── features/              # Feature modules
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
├── providers/             # React context providers
├── server/                # Server-side code
│   └── api/              # tRPC API
├── services/              # External service integrations
├── trpc/                  # tRPC client setup
└── types/                 # TypeScript type definitions
```

## Code Style

### TypeScript

- Use TypeScript for all new code
- Enable strict mode
- Prefer interfaces over types for object shapes
- Use Zod for runtime validation

### React

- Use functional components with hooks
- Use `"use client"` directive for client components
- Prefer server components when possible
- Keep components small and focused

### Naming Conventions

- **Files**: `kebab-case.ts` or `kebab-case.tsx`
- **Components**: `PascalCase`
- **Functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`

### File Organization

- One component per file
- Co-locate related files (component, stories, tests)
- Export from index files for cleaner imports

## Adding Features

### New tRPC Router

1. Create the router file:
```typescript
// src/server/api/routers/my-feature.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";

export const myFeatureRouter = createTRPCRouter({
  // procedures
});
```

2. Register in root router:
```typescript
// src/server/api/root.ts
import { myFeatureRouter } from "./routers/my-feature";

export const appRouter = createTRPCRouter({
  myFeature: myFeatureRouter,
});
```

### New UI Component

1. Add shadcn component if available:
```bash
pnpm dlx shadcn@latest add [component]
```

2. Or create custom component in `src/components/`

3. Add Storybook story:
```typescript
// src/components/my-component.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "./my-component";

const meta: Meta<typeof MyComponent> = {
  title: "Components/MyComponent",
  component: MyComponent,
};

export default meta;
```

### New Feature Module

1. Create feature directory:
```
src/features/my-feature/
├── components/
│   └── my-component.tsx
├── hooks/
│   └── use-my-feature.ts
└── index.ts
```

2. Export from index:
```typescript
// src/features/my-feature/index.ts
export * from "./components/my-component";
export * from "./hooks/use-my-feature";
```

## Pull Request Process

1. Create a feature branch:
```bash
git checkout -b feature/my-feature
```

2. Make your changes and commit:
```bash
git add .
git commit -m "feat: add my feature"
```

3. Push and create PR:
```bash
git push origin feature/my-feature
```

4. Fill out the PR template with:
   - Description of changes
   - Screenshots (if UI changes)
   - Testing instructions

## Commit Messages

Follow conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Build/tool changes

Examples:
```
feat: add user authentication
fix: resolve hydration error in posts list
docs: update README with tRPC examples
```

## Testing

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run Storybook for visual testing
pnpm storybook
```

### Writing Tests

- Write unit tests for utilities and hooks
- Use Storybook for component testing
- Test tRPC procedures with integration tests

## Code Review

All PRs require:
- Passing CI checks
- At least one approval
- No unresolved comments

## Questions?

Open an issue or start a discussion!
