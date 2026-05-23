"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { ThemeProvider } from "../contexts/ThemeContext";
import { DemoAuthProvider } from "../contexts/DemoAuthContext";
import { Toaster } from "@/components/ui/sonner";
import { Layout } from "../components/Layout";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 30 * 1000,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <InternetIdentityProvider>
        <ThemeProvider>
          <DemoAuthProvider>
            <Layout>{children}</Layout>
            <Toaster richColors position="top-right" />
          </DemoAuthProvider>
        </ThemeProvider>
      </InternetIdentityProvider>
    </QueryClientProvider>
  );
}
