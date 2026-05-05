import Link from "next/link";
import { TypeBadge } from "@/components/type-badge";
import { getAllPages, DIR_LABELS, DIR_ORDER } from "@/lib/wiki";

export default function Home() {
  const pages = getAllPages();

  const byDir = pages.reduce(
    (acc, page) => {
      const dir = page.slug[0];
      if (!acc[dir]) acc[dir] = [];
      acc[dir].push(page);
      return acc;
    },
    {} as Record<string, typeof pages>
  );

  const orderedDirs = [
    ...DIR_ORDER.filter((d) => byDir[d]),
    ...Object.keys(byDir).filter((d) => !DIR_ORDER.includes(d)),
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-12">
      {/* Hero */}
      <div className="mb-14">
        <h1 className="text-5xl font-bold tracking-tight text-text-primary leading-none mb-3">
          huml <span className="text-brand-amber-light">health</span>
        </h1>
        <p className="font-mono text-m uppercase tracking-widest text-text-muted mb-6">
          research wiki
        </p>
        <p className="text-text-secondary leading-relaxed max-w-lg">
          A living knowledge base synthesized from user research, clinical literature, and product
          exploration. Ingest a source to grow it.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-10">
        {orderedDirs.map((dir) => (
          <section key={dir}>
            <div className="flex items-baseline gap-3 mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
                {DIR_LABELS[dir] ?? dir}
              </h2>
              <span className="text-xs text-text-dim tabular-nums">{byDir[dir].length}</span>
              <div className="flex-1 h-px bg-bg-border" />
            </div>

            <div>
              {byDir[dir].map((page) => (
                <Link
                  key={page.slug.join("/")}
                  href={`/wiki/${page.slug.join("/")}`}
                  className="group flex items-center gap-3 py-3 border-b border-bg-border/50 last:border-0 -mx-2 px-2 rounded transition-colors duration-150 hover:bg-bg-hover"
                >
                  <TypeBadge type={page.type} />
                  <span className="flex-1 text-base sm:text-sm text-text-secondary group-hover:text-text-primary transition-colors truncate min-w-0">
                    {page.title}
                  </span>
                  {page.lastUpdated && (
                    <span className="text-xs text-text-dim shrink-0 tabular-nums">
                      {page.lastUpdated}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      {pages.length === 0 && (
        <div className="text-center py-24 text-text-muted">
          <p className="text-lg mb-2">No pages yet</p>
          <p className="text-sm">
            Run{" "}
            <code className="font-mono text-brand-amber-light">
              npm run ingest &lt;source&gt;
            </code>{" "}
            to get started.
          </p>
        </div>
      )}
    </div>
  );
}
