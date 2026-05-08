"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronRight, Microscope, Palette, Box, Users, Activity, BookOpen, Layers, Home, Network, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { DIR_LABELS, DIR_ORDER } from "@/lib/wiki-types";
import type { WikiPage } from "@/lib/wiki-types";

const DIR_ICONS: Record<string, React.ReactNode> = {
  research: <Microscope size={14} />,
  design: <Palette size={14} />,
  product: <Box size={14} />,
  entities: <Users size={14} />,
  signals: <Activity size={14} />,
  concepts: <BookOpen size={14} />,
  analogous: <Layers size={14} />,
};

interface SidebarProps {
  groups: Record<string, WikiPage[]>;
}

function SidebarSection({
  dir,
  pages,
  currentPath,
}: {
  dir: string;
  pages: WikiPage[];
  currentPath: string;
}) {
  const hasActive = pages.some((p) => currentPath === `/wiki/${p.slug.join("/")}`);
  const [open, setOpen] = useState(dir === "research");
  useEffect(() => {
    if (hasActive) setOpen(true);
  }, [hasActive]);

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-text-muted hover:text-text-secondary hover:bg-bg-hover transition-colors"
      >
        <span className="text-text-muted">{DIR_ICONS[dir] ?? <Layers size={14} />}</span>
        <span className="flex-1 text-left">{DIR_LABELS[dir] ?? dir}</span>
        <ChevronRight
          size={12}
          className={cn("transition-transform duration-200", open && "rotate-90")}
        />
      </button>

      {open && (
        <div className="ml-2 mt-0.5 space-y-0.5">
          {pages.map((page) => {
            const href = `/wiki/${page.slug.join("/")}`;
            const active = currentPath === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "block px-3 py-1.5 rounded-lg text-xs transition-all duration-150 truncate",
                  active
                    ? "bg-brand-amber/12 text-brand-amber-light border border-brand-amber/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                )}
              >
                {page.title}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Sidebar({ groups }: SidebarProps) {
  const pathname = usePathname();

  const orderedDirs = [
    ...DIR_ORDER.filter((d) => groups[d]),
    ...Object.keys(groups).filter((d) => !DIR_ORDER.includes(d)),
  ];

  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 flex flex-col border-r border-bg-border bg-bg-surface overflow-hidden">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-bg-border">
        <Link href="/" className="flex items-center gap-2.5 group">
          <img src="/logo.webp" alt="" aria-hidden="true" width={28} height={28} className="object-contain" />
          <div>
            <div className="text-sm font-bold text-text-primary group-hover:text-brand-amber-light transition-colors">
              huml wiki
            </div>
            <div className="text-xs text-text-muted">design memory</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors mb-2",
            pathname === "/"
              ? "bg-brand-amber/12 text-brand-amber-light border border-brand-amber/20"
              : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
          )}
        >
          <Home size={14} />
          <span>Home</span>
        </Link>

        {orderedDirs.map((dir) => (
          <SidebarSection
            key={dir}
            dir={dir}
            pages={groups[dir]}
            currentPath={pathname}
          />
        ))}

        <div className="pt-2 mt-2 border-t border-bg-border flex flex-col gap-0.5">
          <Link
            href="/graph"
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
              pathname === "/graph"
                ? "bg-brand-amber/12 text-brand-amber-light border border-brand-amber/20"
                : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
            )}
          >
            <Network size={14} />
            <span>Graph Viewer</span>
          </Link>
          <div className="my-1 border-t border-bg-border/60" />
          <Link
            href="/feature-analysis"
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
              pathname === "/feature-analysis"
                ? "bg-brand-amber/12 text-brand-amber-light border border-brand-amber/20"
                : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
            )}
          >
            <BarChart2 size={14} />
            <span>Feature Analysis</span>
          </Link>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-bg-border">
        <div className="text-xs text-text-dim">
          {Object.values(groups).flat().length} pages
        </div>
      </div>
    </aside>
  );
}
