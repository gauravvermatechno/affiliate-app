"use client";

/**
 * Root Providers Component
 * Combines all providers in the correct order
 */

import { TRPCReactProvider } from "./trpc-provider";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "@/components/ui/sonner";

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Root Providers
 * Wraps the application with all necessary providers
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <TRPCReactProvider>
      <ThemeProvider>
        {children}
        <Toaster />
      </ThemeProvider>
    </TRPCReactProvider>
  );
}
