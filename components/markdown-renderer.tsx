"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

interface Props {
  content: string;
  baseSlug?: string[];
}

function resolveWikiHref(href: string, baseSlug?: string[]): string {
  const clean = href.replace(/\.md$/, "");
  if (clean.startsWith("/wiki/")) return clean;
  if (clean.startsWith("/")) return clean;
  // Relative link — resolve against the page's directory
  const dir = baseSlug ? baseSlug.slice(0, -1) : [];
  const parts = clean.split("/");
  const resolved = [...dir];
  for (const part of parts) {
    if (part === "..") resolved.pop();
    else if (part !== ".") resolved.push(part);
  }
  return `/wiki/${resolved.join("/")}`;
}

export function MarkdownRenderer({ content, baseSlug }: Props) {
  return (
    <div className="prose prose-invert prose-sm max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href, children }) {
            if (!href) return <span>{children}</span>;
            const isInternal = !href.startsWith("http") && !href.startsWith("//");
            if (isInternal) {
              return (
                <Link
                  href={resolveWikiHref(href, baseSlug)}
                  className="text-brand-amber-light hover:text-brand-amber underline decoration-brand-amber/30 hover:decoration-brand-amber transition-colors"
                >
                  {children}
                </Link>
              );
            }
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-amber-light hover:text-brand-amber underline decoration-brand-amber/30 hover:decoration-brand-amber transition-colors"
              >
                {children}
              </a>
            );
          },
          h1({ children }) {
            return (
              <h1 className="font-serif text-3xl font-semibold text-text-primary mb-6 pb-3 border-b border-bg-border leading-snug">
                {children}
              </h1>
            );
          },
          h2({ children }) {
            return (
              <h2 className="font-serif text-xl font-semibold text-text-primary mt-8 mb-3 leading-snug">
                {children}
              </h2>
            );
          },
          h3({ children }) {
            return (
              <h3 className="text-base font-semibold text-text-secondary mt-6 mb-2">
                {children}
              </h3>
            );
          },
          code({ children, className }) {
            const isBlock = className?.includes("language-");
            if (isBlock) {
              return (
                <code className="block bg-bg-surface border border-bg-border rounded-lg px-4 py-3 text-xs font-mono text-brand-amber-light overflow-x-auto">
                  {children}
                </code>
              );
            }
            return (
              <code className="bg-bg-surface border border-bg-border rounded px-1.5 py-0.5 text-xs font-mono text-brand-amber-light">
                {children}
              </code>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="bg-brand-amber/5 border border-brand-amber/15 rounded-lg px-4 py-3 italic text-text-secondary">
                {children}
              </blockquote>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
