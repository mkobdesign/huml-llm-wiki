import { WikiCard } from "@/components/wiki-card";
import { getAllPages, DIR_LABELS, DIR_ORDER } from "@/lib/wiki";
import { BookOpen, Zap, FileText, Layers } from "lucide-react";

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

  const stats = [
    { label: "Total pages", value: pages.length, icon: <FileText size={16} /> },
    { label: "Sections", value: Object.keys(byDir).length, icon: <Layers size={16} /> },
    { label: "Research notes", value: byDir["research"]?.length ?? 0, icon: <BookOpen size={16} /> },
    { label: "Signals", value: byDir["signals"]?.length ?? 0, icon: <Zap size={16} /> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      {/* Hero */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-xs text-brand-blue-light mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse-slow" />
          Design memory — continuously updated
        </div>

        <h1 className="text-4xl font-bold mb-4">
          <span className="gradient-text">huml health</span>
          <br />
          <span className="text-text-secondary font-normal text-3xl">research wiki</span>
        </h1>

        <p className="text-text-secondary max-w-xl leading-relaxed">
          A living knowledge base synthesized from user research, clinical literature, and product
          exploration. Ingest a source to grow it.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-12">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-bg-border bg-bg-card px-4 py-4"
          >
            <div className="flex items-center gap-2 text-text-muted mb-2">
              {stat.icon}
              <span className="text-xs">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-10">
        {orderedDirs.map((dir) => (
          <section key={dir}>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-text-muted">
                {DIR_LABELS[dir] ?? dir}
              </h2>
              <div className="flex-1 h-px bg-bg-border" />
              <span className="text-xs text-text-dim">{byDir[dir].length}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {byDir[dir].map((page) => (
                <WikiCard key={page.slug.join("/")} page={page} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {pages.length === 0 && (
        <div className="text-center py-24 text-text-muted">
          <p className="text-lg mb-2">No pages yet</p>
          <p className="text-sm">Run <code className="text-brand-purple-light">npm run ingest &lt;source&gt;</code> to get started</p>
        </div>
      )}
    </div>
  );
}
