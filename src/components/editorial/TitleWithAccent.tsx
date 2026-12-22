import { cn } from "@/lib/utils";

function splitTitle(title: string, accent: string) {
  const idx = title.indexOf(accent);
  if (idx === -1) return null;
  return {
    before: title.slice(0, idx),
    after: title.slice(idx + accent.length),
  };
}

export function TitleWithAccent({
  title,
  accent,
  className,
  as: Tag = "h1",
}: {
  title: string;
  accent?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const parts = accent ? splitTitle(title, accent) : null;

  if (!parts) {
    return <Tag className={cn(className)}>{title}</Tag>;
  }

  return (
    <Tag className={cn(className)}>
      {parts.before}
      <span className="type-accent">{accent}</span>
      {parts.after}
    </Tag>
  );
}
