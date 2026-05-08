"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { TypeBadge } from "./type-badge";
import { MarkdownRenderer } from "./markdown-renderer";
import type { WikiPage } from "@/lib/wiki-types";

interface Props {
  nodeId: string | null;
  onClose: () => void;
}

export function GraphDrawer({ nodeId, onClose }: Props) {
  const [page, setPage] = useState<WikiPage | null>(null);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  // Fetch page content whenever nodeId changes
  useEffect(() => {
    if (!nodeId) {
      setVisible(false);
      // Delay clearing content until slide-out finishes
      const t = setTimeout(() => setPage(null), 300);
      return () => clearTimeout(t);
    }

    setVisible(true);
    setLoading(true);
    fetch(`/api/wiki/${nodeId}`)
      .then((r) => r.json())
      .then((data) => setPage(data))
      .finally(() => setLoading(false));
  }, [nodeId]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop — clicking it closes the drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 transition-opacity duration-300",
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-[480px] max-w-[90vw] flex flex-col",
          "border-l border-bg-border bg-bg-surface/95 backdrop-blur-md shadow-2xl shadow-black/50",
          "transform transition-transform duration-300 ease-in-out",
          visible ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-bg-border shrink-0">
          <div className="flex items-center gap-3">
            {page && <TypeBadge type={page.type} />}
            {page?.lastUpdated && (
              <span className="text-xs text-text-muted">{page.lastUpdated}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {page && (
              <Link
                href={`/wiki/${page.slug.join("/")}`}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
              >
                <ExternalLink size={12} />
                Open page
              </Link>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-hover transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {loading && (
            <div className="flex items-center justify-center h-32 text-text-muted text-sm">
              Loading…
            </div>
          )}

          {!loading && page && (
            <>
              {page.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {page.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-md bg-bg-card border border-bg-border text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <MarkdownRenderer content={page.content} baseSlug={page.slug} />

              {page.sources.length > 0 && (
                <div className="mt-8 pt-6 border-t border-bg-border">
                  <div className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Sources
                  </div>
                  <ul className="space-y-1">
                    {page.sources.map((src) => (
                      <li key={src} className="text-xs text-text-secondary font-mono">
                        {src}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
