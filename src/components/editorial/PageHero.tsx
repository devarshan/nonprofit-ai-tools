import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TitleWithAccent } from "@/components/editorial/TitleWithAccent";

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  titleAccent,
  description,
  aside,
  titleClassName = "type-title mt-2",
  wash = true,
}: {
  breadcrumb?: ReactNode;
  eyebrow?: ReactNode;
  title: string;
  titleAccent?: string;
  description?: string;
  aside?: ReactNode;
  titleClassName?: string;
  wash?: boolean;
}) {
  return (
    <div
      className={cn(
        wash && "page-wash-bleed page-wash rounded-b-3xl",
        wash ? "pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16" : "pb-4 pt-2 sm:pb-6",
      )}
    >
      {breadcrumb ? <div>{breadcrumb}</div> : null}
      <div className={cn("flex flex-wrap items-start justify-between gap-4 sm:gap-6", breadcrumb && "mt-5")}>
        <div className="min-w-0">
          {eyebrow ? <div>{eyebrow}</div> : null}
          <TitleWithAccent title={title} accent={titleAccent} className={titleClassName} />
          {description ? (
            <p className="lede mt-4 max-w-2xl text-pretty">{description}</p>
          ) : null}
        </div>
        {aside}
      </div>
    </div>
  );
}
