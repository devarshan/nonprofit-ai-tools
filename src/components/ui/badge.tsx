import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.01em] shadow-[inset_0_1px_0_rgb(255_255_255/0.55)]",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#1c1612] text-[#fffaf5] shadow-none",
        secondary: "border-transparent bg-[#f3ece4] text-[#1c1612]",
        outline: "border-stone-200/90 bg-white text-stone-600",
        verified: "border-[#b8d4cb] bg-[#e8f2ef] font-mono text-[10px] text-[#1f4d45]",
        catch: "border-[#e7d3c3] bg-[#f8efe6] text-[#9a4318]",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
