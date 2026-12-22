import { cn } from "@/lib/utils";
import { TitleWithAccent } from "@/components/editorial/TitleWithAccent";

export function PageHeader({
  eyebrow,
  title,
  titleAccent,
  description,
  className,
  wash = true,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  /** Word or phrase that must appear inside `title`; only this span is italic serif */
  titleAccent?: string;
  description?: string;
  className?: string;
  wash?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        wash && "page-wash-bleed page-wash rounded-b-3xl",
        compact ? "pb-5 pt-4 sm:pb-6 sm:pt-5" : "pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16",
      )}
    >
      <header className={cn(className)}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <TitleWithAccent
          title={title}
          accent={titleAccent}
          className={cn(compact ? "type-title-compact" : "type-title", eyebrow ? "mt-2" : "mt-0")}
        />
        {description ? (
          <p className={cn(compact ? "lede-compact" : "lede", "max-w-xl", compact ? "mt-2.5" : "mt-4")}>
            {description}
          </p>
        ) : null}
      </header>
    </div>
  );
}
