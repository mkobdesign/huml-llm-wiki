"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { TypeBadge } from "@/components/type-badge";
import { cn } from "@/lib/utils";
import type { PageType } from "@/lib/wiki-types";

interface SearchResult {
  slug: string[];
  title: string;
  type: PageType;
  summary: string;
  tags: string[];
}

export function SearchFAB() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setResults([]);
      setActiveIndex(-1);
    }
  }, [open]);

  const search = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!q || q.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setResults(data);
        setActiveIndex(-1);
      } finally {
        setLoading(false);
      }
    }, 180);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    search(val);
  }

  function navigate(result: SearchResult) {
    router.push(`/wiki/${result.slug.join("/")}`);
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      navigate(results[activeIndex]);
    }
  }

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  // Global "/" shortcut to open
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "/" && !open && (e.target as HTMLElement).tagName !== "INPUT") {
        e.preventDefault();
        setOpen(true);
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div ref={containerRef} className="fixed top-4 right-4 z-50 flex items-start justify-end gap-2">
      {/* Search panel */}
      {open && (
        <div className="w-[min(24rem,calc(100vw-2rem))] rounded-xl border border-bg-border bg-bg-surface/95 backdrop-blur-md shadow-2xl overflow-hidden">
          {/* Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-bg-border">
            <Search size={16} className="text-text-muted shrink-0" />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="search-results"
              aria-autocomplete="list"
              aria-activedescendant={activeIndex >= 0 ? `result-${activeIndex}` : undefined}
              value={query}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Search wiki…"
              className="flex-1 bg-transparent text-base text-text-primary placeholder:text-text-dim outline-none"
            />
            {loading && (
              <span className="w-3.5 h-3.5 rounded-full border-2 border-brand-amber/40 border-t-brand-amber animate-spin shrink-0" />
            )}
          </div>

          {/* Results */}
          {results.length > 0 && (
            <ul id="search-results" role="listbox" aria-label="Search results" className="max-h-96 overflow-y-auto py-1">
              {results.map((r, i) => (
                <li key={r.slug.join("/")} role="option" id={`result-${i}`} aria-selected={i === activeIndex}>
                  <button
                    onClick={() => navigate(r)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={cn(
                      "w-full text-left px-3 py-2.5 transition-colors",
                      i === activeIndex ? "bg-brand-amber/10" : "hover:bg-bg-hover"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium text-text-primary truncate flex-1">
                        {highlightMatch(r.title, query)}
                      </span>
                      <TypeBadge type={r.type} />
                    </div>
                    <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                      {r.summary}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Empty state */}
          {!loading && query.length >= 2 && results.length === 0 && (
            <p className="px-3 py-4 text-xs text-text-muted text-center">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}

          {/* Hint */}
          {query.length < 2 && (
            <p className="px-3 py-3 text-xs text-text-dim text-center">
              Type at least 2 characters
            </p>
          )}
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "w-11 h-11 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 shrink-0",
          "border text-text-primary backdrop-blur-sm",
          open
            ? "bg-bg-hover border-bg-border"
            : "bg-brand-amber/90 hover:bg-brand-amber border-brand-amber-dim/50 text-white"
        )}
        aria-label={open ? "Close search" : "Search (/)"}
      >
        {open ? <X size={18} /> : <Search size={18} />}
      </button>
    </div>
  );
}

function highlightMatch(text: string, query: string) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-brand-amber/25 text-brand-amber-light rounded-sm">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}
