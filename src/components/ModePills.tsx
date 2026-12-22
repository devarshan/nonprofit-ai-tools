import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROGRAM_COUNT } from "@/data/programs";

const MODES = [
  { href: "/stacks", label: "Starter stacks", detail: "Three first-year shapes" },
  { href: "/directory", label: "All programs", detail: `${PROGRAM_COUNT} programs` },
  { href: "/calculator", label: "Yearly cost", detail: "12 months at published prices" },
] as const;

export function ModePills() {
  return (
    <div className="frame divide-y divide-stone-100 overflow-hidden">
      {MODES.map((mode) => (
        <Link
          key={mode.href}
          href={mode.href}
          className="group flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[#fffaf5]"
        >
          <span>
            <span className="block text-sm font-semibold text-[#1c1612]">{mode.label}</span>
            <span className="meta mt-0.5 block">{mode.detail}</span>
          </span>
          <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1c1612]" />
        </Link>
      ))}
    </div>
  );
}
