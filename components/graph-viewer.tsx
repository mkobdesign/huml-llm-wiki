"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useCallback } from "react";
import type { GraphData, GraphNode } from "@/lib/graph";
import { GraphDrawer } from "./graph-drawer";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full text-text-muted text-sm">
      Loading graph…
    </div>
  ),
});

const LABEL_MIN_SCALE = 0.4;
const NODE_R = 5;

export function GraphViewer({ data }: { data: GraphData }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const graphRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const forcesApplied = useRef(false);

  // Reset cursor on unmount so it doesn't stay as pointer after navigating away
  useEffect(() => {
    return () => { document.body.style.cursor = "default"; };
  }, []);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const handleEngineStop = useCallback(() => {
    const fg = graphRef.current;
    if (!fg) return;

    if (!forcesApplied.current) {
      // First stop: apply real forces and reheat. Canvas stays hidden.
      forcesApplied.current = true;
      fg.d3Force("link")?.distance(280);
      fg.d3Force("charge")?.strength(-2500);
      fg.d3Force("center", null);
      fg.d3ReheatSimulation();
    } else if (!ready) {
      // Second stop: simulation has fully spread. Fit instantly then reveal.
      fg.zoomToFit(0, 80);
      setReady(true);
    }
  }, [ready]);

  const paintNode = useCallback(
    (node: GraphNode, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const r = Math.sqrt(Math.max(1, node.val)) * NODE_R * 0.75;
      const isHovered = node.id === hoveredId;

      ctx.save();
      ctx.shadowBlur = isHovered ? 24 : 12;
      ctx.shadowColor = node.color;
      ctx.beginPath();
      ctx.arc(node.x ?? 0, node.y ?? 0, r, 0, 2 * Math.PI);
      ctx.fillStyle = isHovered ? node.color : node.color + "cc";
      ctx.fill();
      ctx.restore();

      if (globalScale >= LABEL_MIN_SCALE) {
        const fontSize = Math.max(10, 12 / globalScale);
        ctx.font = `${fontSize}px Inter, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.shadowBlur = 6;
        ctx.shadowColor = "#100f0d";
        ctx.fillStyle = isHovered ? "rgba(255,255,255,0.95)" : "rgba(240,246,255,0.75)";
        ctx.fillText(node.title, node.x ?? 0, (node.y ?? 0) + r + 4);
        ctx.shadowBlur = 0;
      }
    },
    [hoveredId]
  );

  const handleNodeClick = useCallback((node: GraphNode) => {
    setSelectedNodeId(node.id);
  }, []);

  const handleNodeHover = useCallback((node: GraphNode | null) => {
    setHoveredId(node?.id ?? null);
    document.body.style.cursor = node ? "pointer" : "default";
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      role="img"
      aria-label={`Knowledge graph showing ${data.nodes.length} wiki pages and their connections`}
    >
      <GraphDrawer nodeId={selectedNodeId} onClose={() => setSelectedNodeId(null)} />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center text-text-muted text-sm pointer-events-none">
          Building graph…
        </div>
      )}
      {dimensions.width > 0 && (
        <div style={{ opacity: ready ? 1 : 0 }}>
        <ForceGraph2D
          ref={graphRef}
          graphData={data as never}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="#100f0d"
          linkColor={() => "rgba(46,42,34,0.8)"}
          linkWidth={1}
          nodeCanvasObject={paintNode as never}
          nodeCanvasObjectMode={() => "replace"}
          onNodeClick={handleNodeClick as never}
          onNodeHover={handleNodeHover as never}
          nodeLabel={() => ""}
          onEngineStop={handleEngineStop}
          cooldownTicks={150}
          d3AlphaDecay={0.02}
          d3VelocityDecay={0.4}
        />
        </div>
      )}
    </div>
  );
}
