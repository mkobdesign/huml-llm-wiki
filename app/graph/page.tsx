import type { Metadata } from "next";
import { buildGraphData } from "@/lib/graph";
import { GraphViewer } from "@/components/graph-viewer";
import { TYPE_LABELS } from "@/lib/wiki-types";

export const metadata: Metadata = {
  title: "Graph Viewer — huml wiki",
};

const LEGEND = [
  { type: "research-finding", color: "#8b5cf6" },
  { type: "design-insight", color: "#a78bfa" },
  { type: "product-surface", color: "#3b82f6" },
  { type: "signal", color: "#06b6d4" },
  { type: "user-role", color: "#f59e0b" },
  { type: "clinical-concept", color: "#10b981" },
  { type: "analogous-product", color: "#ec4899" },
];

export default function GraphPage() {
  const data = buildGraphData();

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Header overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-bg-base/80 to-transparent pointer-events-none">
        <div>
          <h1 className="text-sm font-semibold text-text-primary">Graph Viewer</h1>
          <p className="text-xs text-text-muted mt-0.5">
            {data.nodes.length} pages · {data.links.length} connections
          </p>
        </div>
      </div>

      {/* Legend overlay */}
      <div className="absolute bottom-6 left-6 z-10 flex flex-col gap-1.5 bg-bg-surface/80 backdrop-blur-sm rounded-xl border border-bg-border px-4 py-3">
        {LEGEND.map(({ type, color }) => (
          <div key={type} className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
            />
            <span className="text-xs text-text-secondary">
              {TYPE_LABELS[type] ?? type}
            </span>
          </div>
        ))}
      </div>

      {/* Graph canvas — fills full area */}
      <GraphViewer data={data} />
    </div>
  );
}
