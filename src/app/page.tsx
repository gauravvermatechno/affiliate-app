import { api } from "@/trpc/server";
import { PostsDemo } from "@/components/posts-demo";
import { Badge } from "@/components/ui/badge";

export default async function Home() {
  // Server-side data fetching with tRPC
  const greeting = await api.example.hello({ name: "Developer" });
  const posts = await api.example.getPosts();

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center text-center space-y-4">
          <Badge variant="secondary" className="mb-2">
            Next.js + tRPC 11 + React Query
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Affiliate App
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A professional affiliate application with tRPC 11, TanStack React Query,
            shadcn/ui, Tailwind CSS, and Storybook.
          </p>
          <div className="flex gap-4 mt-6">
            <Badge>TypeScript</Badge>
            <Badge>tRPC 11</Badge>
            <Badge>React Query</Badge>
            <Badge>shadcn/ui</Badge>
            <Badge>Storybook</Badge>
          </div>
        </div>
      </section>

      {/* Server Greeting */}
      <section className="container mx-auto px-4 py-8">
        <div className="rounded-lg border bg-card p-6 text-center">
          <p className="text-lg font-medium">{greeting.greeting}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Server timestamp: {greeting.timestamp}
          </p>
        </div>
      </section>

      {/* Posts Demo - Client Component */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Posts Demo</h2>
        <PostsDemo initialPosts={posts} />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Features</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="tRPC 11"
            description="End-to-end typesafe APIs with the latest tRPC version and React Query integration."
          />
          <FeatureCard
            title="React Query"
            description="Powerful data synchronization with TanStack Query for caching, refetching, and mutations."
          />
          <FeatureCard
            title="shadcn/ui"
            description="Beautiful, accessible components built with Radix UI and Tailwind CSS."
          />
          <FeatureCard
            title="Storybook"
            description="Develop and test UI components in isolation with Storybook 10."
          />
          <FeatureCard
            title="TypeScript"
            description="Full type safety from database to frontend with Zod validation."
          />
          <FeatureCard
            title="Tailwind CSS v4"
            description="Utility-first CSS framework with the latest Tailwind CSS features."
          />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border bg-card p-6 transition-colors hover:bg-accent">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
