import { NextRequest, NextResponse } from "next/server";
import { getAllPages } from "@/lib/wiki";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (!q || q.length < 2) return NextResponse.json([]);

  const pages = getAllPages();

  const scored = pages
    .map((page) => {
      let score = 0;
      const titleLower = page.title.toLowerCase();
      const summaryLower = page.summary.toLowerCase();
      const tagsLower = page.tags.map((t) => t.toLowerCase());
      const contentLower = page.content.toLowerCase();

      if (titleLower.includes(q)) score += 10;
      if (titleLower.startsWith(q)) score += 5;
      if (tagsLower.some((t) => t.includes(q))) score += 6;
      if (summaryLower.includes(q)) score += 3;
      if (contentLower.includes(q)) score += 1;

      return { page, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ page }) => ({
      slug: page.slug,
      title: page.title,
      type: page.type,
      summary: page.summary,
      tags: page.tags.slice(0, 3),
    }));

  return NextResponse.json(scored);
}
