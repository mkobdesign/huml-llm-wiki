import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getPage, getAllPages, DIR_LABELS } from "@/lib/wiki";
import { TypeBadge } from "@/components/type-badge";
import { MarkdownRenderer } from "@/components/markdown-renderer";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const pages = getAllPages();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return { title: "Not found" };
  return { title: `${page.title} — huml wiki` };
}

export default async function WikiPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  const [dir, ...rest] = slug;

  return (
    <div className="max-w-3xl mx-auto px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-text-muted mb-8">
        <Link href="/" className="hover:text-text-secondary transition-colors">
          Home
        </Link>
        <ChevronRight size={12} />
        <span className="text-text-secondary">{DIR_LABELS[dir] ?? dir}</span>
        {rest.length > 0 && (
          <>
            <ChevronRight size={12} />
            <span className="text-text-primary">{page.title}</span>
          </>
        )}
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <TypeBadge type={page.type} />
          {page.lastUpdated && (
            <span className="text-xs text-text-muted">Updated {page.lastUpdated}</span>
          )}
        </div>

        {page.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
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
      </header>

      {/* Content */}
      <div className="rounded-xl border border-bg-border bg-bg-card px-8 py-8">
        <MarkdownRenderer content={page.content} baseSlug={page.slug} />
      </div>

      {/* Sources */}
      {page.sources.length > 0 && (
        <div className="mt-6 rounded-xl border border-bg-border bg-bg-surface px-6 py-4">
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
    </div>
  );
}
