#!/usr/bin/env ts-node
/**
 * Ingest a source into the huml Health wiki.
 *
 * Usage:
 *   npm run ingest <source>
 *   npx ts-node scripts/ingest.ts <source>
 *
 * source: file path (.md .txt .pdf .png .jpg .jpeg .webp) or https:// URL
 */

import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";
import path from "path";

const client = new Anthropic();
const ROOT = process.cwd();

// ---------------------------------------------------------------------------
// File utilities
// ---------------------------------------------------------------------------

function readText(filePath: string): string {
  return fs.readFileSync(filePath, "utf-8");
}

function writeFile(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf-8");
}

// ---------------------------------------------------------------------------
// Source loading
// ---------------------------------------------------------------------------

type ImageMime = "image/jpeg" | "image/png" | "image/gif" | "image/webp";

type SourceContent =
  | { kind: "text"; text: string }
  | { kind: "image"; data: string; mimeType: ImageMime }
  | { kind: "pdf"; data: string };

async function loadSource(source: string): Promise<SourceContent> {
  if (/^https?:\/\//.test(source)) {
    const res = await fetch(source);
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${source}`);
    const text = await res.text();
    // Strip HTML tags for cleaner ingestion
    const clean = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return { kind: "text", text: `URL: ${source}\n\n${clean}` };
  }

  if (!fs.existsSync(source)) {
    throw new Error(`File not found: ${source}`);
  }

  const ext = path.extname(source).toLowerCase();
  const buf = fs.readFileSync(source);

  if (ext === ".pdf") {
    return { kind: "pdf", data: buf.toString("base64") };
  }

  const imageMimes: Record<string, ImageMime> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
  };
  if (imageMimes[ext]) {
    return { kind: "image", data: buf.toString("base64"), mimeType: imageMimes[ext] };
  }

  return { kind: "text", text: `File: ${path.basename(source)}\n\n${buf.toString("utf-8")}` };
}

// ---------------------------------------------------------------------------
// Wiki page operations
// ---------------------------------------------------------------------------

interface WikiPage {
  path: string;
  action: "create" | "update";
  content: string;
  index_summary: string;
}

function updateIndex(indexPath: string, pages: WikiPage[]): void {
  const raw = fs.existsSync(indexPath) ? readText(indexPath) : "# huml Health Wiki — Index\n\n";
  const lines = raw.split("\n");

  for (const page of pages) {
    const linkPath = page.path.replace(/\.md$/, "");
    const titleMatch = page.content.match(/^#\s+(.+)/m);
    const title = titleMatch ? titleMatch[1].trim() : path.basename(page.path, ".md");
    const entry = `- [${title}](${linkPath}) — ${page.index_summary}`;

    const existingIdx = lines.findIndex((l) => l.includes(`(${linkPath})`));
    if (existingIdx >= 0) {
      lines[existingIdx] = entry;
    } else {
      lines.push(entry);
    }
  }

  writeFile(indexPath, lines.join("\n"));
}

function updateLog(
  logPath: string,
  source: string,
  logEntry: string,
  pages: WikiPage[]
): void {
  const today = new Date().toISOString().split("T")[0];
  const pageList = pages.map((p) => `\`wiki/${p.path}\``).join(", ");
  const block = `\n## ${today} — ${path.basename(source)}\n**Source:** \`${source}\`\n**Changes:** ${logEntry}\n**Pages:** ${pageList}\n`;

  if (!fs.existsSync(logPath)) {
    writeFile(logPath, `# huml Health Wiki — Log\n\nChronological record of all ingests and queries.\n${block}`);
  } else {
    fs.appendFileSync(logPath, block, "utf-8");
  }
}

// ---------------------------------------------------------------------------
// Ingest
// ---------------------------------------------------------------------------

async function ingest(source: string): Promise<void> {
  const schemaPath = path.join(ROOT, "schema.md");
  const indexPath = path.join(ROOT, "wiki", "index.md");
  const logPath = path.join(ROOT, "wiki", "log.md");

  if (!fs.existsSync(schemaPath)) {
    throw new Error("schema.md not found. Run this script from the project root.");
  }

  const schema = readText(schemaPath);
  const wikiIndex = fs.existsSync(indexPath)
    ? readText(indexPath)
    : "(empty — no pages yet)";

  console.log(`\n→ Loading source: ${source}`);
  const sourceContent = await loadSource(source);
  console.log(`  Type: ${sourceContent.kind}`);

  // Build user message content
  const userContent: Anthropic.MessageParam["content"] = [];

  if (sourceContent.kind === "text") {
    userContent.push({ type: "text", text: sourceContent.text });
  } else if (sourceContent.kind === "image") {
    userContent.push({
      type: "image",
      source: {
        type: "base64",
        media_type: sourceContent.mimeType,
        data: sourceContent.data,
      },
    });
    userContent.push({
      type: "text",
      text: `This is a UI screenshot from: ${source}\n\nAnalyze its UX patterns, information architecture, visual design, and interaction patterns. Create wiki page(s) documenting what's relevant to huml Health.`,
    });
  } else {
    // pdf — TypeScript SDK accepts this shape, cast needed due to union typing
    userContent.push({
      type: "document",
      source: {
        type: "base64",
        media_type: "application/pdf",
        data: sourceContent.data,
      },
    } as Anthropic.MessageParam["content"] extends (infer T)[] ? T : never);
    userContent.push({
      type: "text",
      text: `Ingest this document from: ${source}`,
    });
  }

  // System with prompt caching on schema (stable) — index is separate (changes per ingest)
  const system: Anthropic.TextBlockParam[] = [
    {
      type: "text",
      text: `You are the huml Health LLM Wiki curator. Your job is to ingest research sources and produce well-structured, cross-linked wiki pages that serve as a persistent design memory for UX research.\n\n${schema}`,
      cache_control: { type: "ephemeral" },
    },
    {
      type: "text",
      text: `## Current Wiki Index\n\n${wikiIndex}`,
    },
  ];

  // Tool definition
  const updateWikiTool: Anthropic.Tool = {
    name: "update_wiki",
    description:
      "Write one or more wiki pages synthesized from the ingested source. Cross-link to existing pages. Prefer synthesis over transcription — extract meaning, patterns, and implications.",
    input_schema: {
      type: "object" as const,
      properties: {
        pages: {
          type: "array",
          description: "Wiki pages to create or update",
          items: {
            type: "object",
            properties: {
              path: {
                type: "string",
                description:
                  'Path relative to wiki/, e.g. "concepts/relapse-risk.md" or "research/hrv-recovery-2023.md"',
              },
              action: {
                type: "string",
                enum: ["create", "update"],
              },
              content: {
                type: "string",
                description:
                  "Complete markdown page content including YAML frontmatter. Follow the schema format exactly.",
              },
              index_summary: {
                type: "string",
                description:
                  "One-line description for the wiki index, max 120 characters",
              },
            },
            required: ["path", "action", "content", "index_summary"],
          },
        },
        log_entry: {
          type: "string",
          description:
            "Brief description of what was ingested and what knowledge was added or updated",
        },
      },
      required: ["pages", "log_entry"],
    },
  };

  console.log("→ Calling Claude API (streaming)...");

  // Progress indicator
  let dotCount = 0;
  const interval = setInterval(() => {
    if (dotCount < 80) {
      process.stdout.write("·");
      dotCount++;
    }
  }, 300);

  let message: Anthropic.Message;
  try {
    const stream = client.messages.stream({
      model: "claude-opus-4-7",
      max_tokens: 64000,
      system,
      tools: [updateWikiTool],
      tool_choice: { type: "tool", name: "update_wiki" },
      messages: [{ role: "user", content: userContent }],
    });

    message = await stream.finalMessage();
  } finally {
    clearInterval(interval);
    console.log("");
  }

  // Extract tool call result
  const toolUse = message.content.find(
    (b): b is Anthropic.ToolUseBlock => b.type === "tool_use"
  );
  if (!toolUse) {
    throw new Error("No tool_use block in response. Check API key and try again.");
  }

  const { pages, log_entry } = toolUse.input as {
    pages: WikiPage[];
    log_entry: string;
  };

  if (!pages || pages.length === 0) {
    console.log("⚠  No wiki pages generated. The source may not contain relevant content.");
    return;
  }

  // Write pages to disk
  console.log("");
  for (const page of pages) {
    const fullPath = path.join(ROOT, "wiki", page.path);
    writeFile(fullPath, page.content);
    const verb = page.action === "create" ? "Created" : "Updated";
    console.log(`  ✓ ${verb}: wiki/${page.path}`);
  }

  // Update index and log
  updateIndex(indexPath, pages);
  updateLog(logPath, source, log_entry, pages);

  // Summary
  console.log(`\n✓ Done — ${pages.length} page(s) written`);
  console.log(`  ${log_entry}`);
  const cacheCreated = message.usage.cache_creation_input_tokens ?? 0;
  const cacheRead = message.usage.cache_read_input_tokens ?? 0;
  if (cacheCreated > 0 || cacheRead > 0) {
    console.log(`  Cache: ${cacheCreated} tokens written, ${cacheRead} read`);
  }
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

const source = process.argv[2];
if (!source) {
  console.error("Usage: npm run ingest <source>");
  console.error("  source: file path (.md .txt .pdf .png .jpg .jpeg .webp) or https:// URL");
  console.error("");
  console.error("Examples:");
  console.error("  npm run ingest sources/hrv-paper.pdf");
  console.error("  npm run ingest sources/competitor-screenshot.png");
  console.error("  npm run ingest https://example.com/article");
  process.exit(1);
}

ingest(source).catch((err: Error) => {
  console.error("\nError:", err.message);
  process.exit(1);
});
