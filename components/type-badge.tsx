import { cn } from "@/lib/utils";
import { TYPE_LABELS, type PageType } from "@/lib/wiki-types";

const TYPE_STYLES: Record<string, string> = {
  signal: "bg-teal-500/15 text-teal-300 border-teal-500/25",
  "user-role": "bg-amber-500/15 text-amber-300 border-amber-500/25",
  "product-surface": "bg-blue-500/15 text-blue-300 border-blue-500/25",
  "clinical-concept": "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  "analogous-product": "bg-pink-500/15 text-pink-300 border-pink-500/25",
  "research-finding": "bg-violet-500/15 text-violet-300 border-violet-500/25",
  "design-insight": "bg-purple-500/15 text-purple-300 border-purple-500/25",
  unknown: "bg-slate-500/15 text-slate-300 border-slate-500/25",
};

export function TypeBadge({ type, className }: { type: string; className?: string }) {
  const style = TYPE_STYLES[type] ?? TYPE_STYLES.unknown;
  const label = TYPE_LABELS[type] ?? type;
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border",
        style,
        className
      )}
    >
      {label}
    </span>
  );
}
