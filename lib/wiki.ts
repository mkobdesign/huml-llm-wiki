import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { WikiPage, PageType } from "./wiki-types";
export type { WikiPage, PageType } from "./wiki-types";
export { TYPE_LABELS, DIR_LABELS, DIR_ORDER } from "./wiki-types";

const WIKI_DIR = path.join(process.cwd(), "wiki");

// gray-matter parses YAML dates into Date objects — convert everything to JSON-safe primitives
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function sanitize(obj: any): any {
  if (obj instanceof Date) return obj.toISOString().split("T")[0];
  if (Array.isArray(obj)) return obj.map(sanitize);
  if (obj && typeof obj === "object") {
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, sanitize(v)]));
  }
  return obj;
}

function extractSummary(content: string): string {
  const summaryMatch = content.match(/##\s+Summary\s*\n+([\s\S]*?)(?=\n##|\s*$)/i);
  if (summaryMatch) {
    return summaryMatch[1].trim().split("\n")[0].replace(/^[-*]\s*/, "").slice(0, 160);
  }
  const firstParagraph = content.trim().split(/\n\n/)[0];
  return firstParagraph.replace(/^#+\s*/, "").slice(0, 160);
}

function extractTitle(content: string, filePath: string): string {
  const h1 = content.match(/^#\s+(.+)/m);
  if (h1) return h1[1].trim();
  return path.basename(filePath, ".md").replace(/-/g, " ");
}

function walkDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith(".")) {
      files.push(...walkDir(full));
    } else if (
      entry.isFile() &&
      entry.name.endsWith(".md") &&
      entry.name !== "index.md" &&
      entry.name !== "log.md"
    ) {
      files.push(full);
    }
  }
  return files;
}

function parsePage(filePath: string): WikiPage {
  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = matter(raw);
  const content = parsed.content;
  const data = sanitize(parsed.data);
  const rel = path.relative(WIKI_DIR, filePath).replace(/\.md$/, "");
  const slug = rel.split(path.sep);

  return {
    slug,
    title: extractTitle(content, filePath),
    type: (data.type as PageType) ?? "unknown",
    tags: Array.isArray(data.tags) ? data.tags : [],
    sources: Array.isArray(data.sources) ? data.sources : [],
    lastUpdated: String(data["last-updated"] ?? data.lastUpdated ?? ""),
    summary: extractSummary(content),
    content,
    rawContent: raw,
    filePath,
  };
}

export function getAllPages(): WikiPage[] {
  return walkDir(WIKI_DIR)
    .map((f) => parsePage(f))
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getPage(slugParts: string[]): WikiPage | null {
  const filePath = path.join(WIKI_DIR, slugParts.join("/") + ".md");
  if (!fs.existsSync(filePath)) return null;
  return parsePage(filePath);
}

export function getPageGroups(): Record<string, WikiPage[]> {
  const pages = getAllPages();
  const groups: Record<string, WikiPage[]> = {};
  for (const page of pages) {
    const dir = page.slug[0];
    if (!groups[dir]) groups[dir] = [];
    groups[dir].push(page);
  }
  return groups;
}
