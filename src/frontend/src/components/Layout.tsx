import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useState } from "react";
import type React from "react";
import { useDemoAuth } from "../contexts/DemoAuthContext";
import AMAAssistant from "./AMAAssistant";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function Layout({ children, className }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDemoMode } = useDemoAuth();

  if (!isDemoMode) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar — fixed width, full height */}
      <div className="hidden md:flex shrink-0 w-64">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setMobileOpen(false);
            }}
            role="button"
            tabIndex={0}
            aria-label="Close menu"
          />
          <div className="relative z-10 w-72 max-h-screen overflow-hidden">
            <Sidebar mobile onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile header */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-border/50 bg-card shrink-0">
          <div className="flex items-center">
            <img
              src="/assets/images/inqxn-logo.png"
              alt="INQXN"
              className="h-8 w-auto object-contain"
              style={{ filter: "drop-shadow(0 0 6px rgba(0,201,167,0.3))" }}
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            data-ocid="nav.mobile_menu.button"
            className="p-2 rounded-lg hover:bg-muted transition-smooth text-muted-foreground"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {/* Page content */}
        <main className={cn("flex-1 overflow-y-auto", className)}>
          {children}
        </main>
      </div>

      {/* Global AMA Assistant — floats above all content */}
      <AMAAssistant />
    </div>
  );
}
