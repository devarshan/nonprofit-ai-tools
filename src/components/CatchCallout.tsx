"use client";

import { cn } from "@/lib/utils";

export function CatchCallout({
  items,
  className,
  compact = false,
  title = "Not included",
}: {
  items: string[];
  className?: string;
  compact?: boolean;
  title?: string;
  pulseOnce?: boolean;
}) {
  if (!items.length) return null;

  if (compact) {
    return (
      <aside className={cn("catch-inline", className)} role="note" aria-label={title}>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] catch-label">{title}: </span>
        <span className="catch-ink">{items[0]}</span>
        {items.length > 1 ? (
          <span className="catch-label"> · +{items.length - 1} more</span>
        ) : null}
      </aside>
    );
  }

  return (
    <aside className={cn("catch-block", className)} role="note" aria-label={title}>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] catch-label">{title}</p>
      <ul className="mt-2 space-y-1.5 text-sm catch-ink">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}
