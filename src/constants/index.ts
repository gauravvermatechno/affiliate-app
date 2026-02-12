/**
 * Application Constants
 * Centralized constant values used across the application
 */

/**
 * Application metadata
 */
export const APP_NAME = "Affiliate App";
export const APP_DESCRIPTION = "A professional affiliate application with tRPC, React Query, and shadcn/ui";

/**
 * API configuration
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

/**
 * Query configuration
 */
export const QUERY_CONFIG = {
  staleTime: 30 * 1000, // 30 seconds
  cacheTime: 5 * 60 * 1000, // 5 minutes
  retryCount: 1,
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION = {
  defaultPage: 1,
  defaultLimit: 10,
  maxLimit: 100,
} as const;

/**
 * Theme constants
 */
export const THEMES = {
  light: "light",
  dark: "dark",
  system: "system",
} as const;

/**
 * Route paths
 */
export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  settings: "/settings",
  profile: "/profile",
} as const;
