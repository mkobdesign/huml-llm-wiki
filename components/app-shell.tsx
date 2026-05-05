"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { cn } from "@/lib/utils";
import type { WikiPage } from "@/lib/wiki-types";

interface AppShellProps {
  groups: Record<string, WikiPage[]>;
  children: React.ReactNode;
}

export function AppShell({ groups, children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const sidebarAccessible = sidebarOpen || isDesktop;

  return (
    <div className="relative z-10 flex min-h-screen">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-bg-base/70 backdrop-blur-sm lg:hidden"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — slides in on mobile, always visible on desktop */}
      <div
        aria-hidden={sidebarAccessible ? undefined : true}
        className={cn(
          "fixed inset-y-0 left-0 z-40 transition-transform duration-200",
          "lg:relative lg:translate-x-0 lg:z-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <Sidebar groups={groups} />
      </div>

      {/* Content column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile-only header */}
        <header className="sticky top-0 z-20 flex items-center gap-3 px-4 h-12 border-b border-bg-border bg-bg-base/90 backdrop-blur-sm lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-hover transition-colors"
            aria-label="Open navigation"
            aria-expanded={sidebarOpen}
          >
            <Menu size={18} />
          </button>
          <span className="text-sm font-semibold text-text-primary">huml wiki</span>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
