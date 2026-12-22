"use client";

import { FadeIn } from "@/components/motion/FadeIn";

export function ToolDetailMotion({ children }: { children: React.ReactNode }) {
  return <FadeIn as="div">{children}</FadeIn>;
}
