import Link from "next/link";
import { TypeBadge } from "./type-badge";
import { cn } from "@/lib/utils";
import type { WikiPage } from "@/lib/wiki-types";

export function WikiCard({ page, className }: { page: WikiPage; className?: string }) {
  const href = `/wiki/${page.slug.join("/")}`;

  return (
    <Link href={href} className={cn("block group", className)}>
      <div className="relative h-full rounded-xl border border-bg-border bg-bg-card p-5 transition-all duration-200 hover:border-brand-amber/30 hover:bg-bg-hover hover:shadow-lg hover:shadow-brand-amber/5">
        {/* Subtle warm tint on hover */}
        <div className="absolute inset-0 rounded-xl bg-gradient-card opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-events-none" />

        <div className="relative">
          <div className="flex items-start justify-between gap-3 mb-3">
            <TypeBadge type={page.type} />
            {page.lastUpdated && (
              <span className="text-xs text-text-muted shrink-0">{page.lastUpdated}</span>
            )}
          </div>

          <h3 className="text-sm font-semibold text-text-primary mb-2 line-clamp-2 group-hover:text-brand-amber-light transition-colors">
            {page.title}
          </h3>

          {page.summary && (
            <p className="text-xs text-text-secondary line-clamp-3 leading-relaxed">
              {page.summary}
            </p>
          )}

          {page.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {page.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-1.5 py-0.5 rounded bg-bg-surface text-text-muted border border-bg-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
