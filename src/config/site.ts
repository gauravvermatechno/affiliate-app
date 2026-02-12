/**
 * Site Configuration
 * Central configuration for site metadata and settings
 */

export const siteConfig = {
  name: "Affiliate App",
  description: "A professional affiliate application with tRPC, React Query, shadcn/ui, and Storybook",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
  links: {
    github: "https://github.com/yourusername/affiliate-app",
    docs: "/docs",
  },
  creator: "Your Name",
  keywords: [
    "Next.js",
    "tRPC",
    "React Query",
    "TanStack Query",
    "shadcn/ui",
    "Tailwind CSS",
    "Storybook",
    "TypeScript",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
