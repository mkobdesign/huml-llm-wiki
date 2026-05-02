import { getAllPages } from "./wiki";
import type { WikiPage } from "./wiki-types";

export interface GraphNode {
  id: string;
  title: string;
  type: string;
  val: number;
  color: string;
  x?: number;
  y?: number;
}

export interface GraphLink {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

const TYPE_COLORS: Record<string, string> = {
  "research-finding": "#8b5cf6",
  "design-insight": "#a78bfa",
  "product-surface": "#3b82f6",
  signal: "#06b6d4",
  "user-role": "#f59e0b",
  "clinical-concept": "#10b981",
  "analogous-product": "#ec4899",
  unknown: "#475569",
};

function extractLinkTargets(page: WikiPage, all: WikiPage[]): string[] {
  const linkRegex = /\[([^\]]+)\]\(([^)#\s]+)\)/g;
  const targets = new Set<string>();
  let match;

  while ((match = linkRegex.exec(page.content)) !== null) {
    const href = match[2].trim();
    if (href.startsWith("http") || href.startsWith("//")) continue;

    // Resolve relative to the page's directory
    const sourceDir = page.slug.slice(0, -1);
    const parts = href.replace(/\.md$/, "").split("/");
    const resolved = [...sourceDir];

    for (const part of parts) {
      if (part === "..") resolved.pop();
      else if (part !== ".") resolved.push(part);
    }

    const resolvedId = resolved.join("/");
    const target = all.find((p) => p.slug.join("/") === resolvedId);
    if (target && target.slug.join("/") !== page.slug.join("/")) {
      targets.add(target.slug.join("/"));
    }
  }

  return [...targets];
}

export function buildGraphData(): GraphData {
  const pages = getAllPages();

  const nodes: GraphNode[] = pages.map((p) => ({
    id: p.slug.join("/"),
    title: p.title,
    type: p.type,
    val: 1,
    color: TYPE_COLORS[p.type] ?? TYPE_COLORS.unknown,
  }));

  const links: GraphLink[] = [];
  const seen = new Set<string>();

  for (const page of pages) {
    const targets = extractLinkTargets(page, pages);
    for (const target of targets) {
      const key = [page.slug.join("/"), target].sort().join("||");
      if (!seen.has(key)) {
        seen.add(key);
        links.push({ source: page.slug.join("/"), target });
      }
    }
  }

  // Node size = number of connections
  for (const link of links) {
    const src = nodes.find((n) => n.id === link.source);
    const tgt = nodes.find((n) => n.id === link.target);
    if (src) src.val += 1;
    if (tgt) tgt.val += 1;
  }

  return { nodes, links };
}
