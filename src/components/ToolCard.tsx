"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Program } from "@/lib/types";
import { CATEGORY_LABELS } from "@/data/programs";
import { CatchCallout } from "./CatchCallout";
import { EligibilityBadges } from "./EligibilityBadges";
import { VerificationPill } from "./VerificationPill";

export function ToolCard({
  program,
  compact = false,
}: {
  program: Program;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  if (compact) {
    return (
      <article className="directory-row group">
        <div className="min-w-0">
          <h3>
            <Link
              href={`/tools/${program.slug}`}
              className="directory-row-title inline text-ink no-underline group-hover:underline"
            >
              {program.name}
            </Link>
          </h3>
          <p className="meta mt-1 text-xs leading-relaxed">
            {program.company} · {CATEGORY_LABELS[program.category]}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end sm:text-right">
          <p className="price text-base leading-snug">{program.nonprofitPrice}</p>
          <div className="w-fit sm:ml-auto">
            <VerificationPill date={program.verificationDate} verifiedFresh={program.verifiedFresh} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="frame mb-4 p-5 sm:mb-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="eyebrow text-[10px] tracking-[0.14em]">
            {program.company} · {CATEGORY_LABELS[program.category]}
          </p>
          <h3 className="type-card mt-1 text-xl">
            <Link href={`/tools/${program.slug}`} className="link-quiet no-underline hover:underline">
              {program.name}
            </Link>
          </h3>
        </div>
        <VerificationPill date={program.verificationDate} verifiedFresh={program.verifiedFresh} />
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="eyebrow text-[10px] tracking-[0.14em]">Nonprofit</dt>
          <dd className="price mt-0.5 text-lg">{program.nonprofitPrice}</dd>
        </div>
        <div>
          <dt className="eyebrow text-[10px] tracking-[0.14em]">Commercial</dt>
          <dd className="mt-0.5 font-mono text-lg tabular-nums text-ink-subtle">
            {program.commercialPrice ?? "—"}
          </dd>
        </div>
      </dl>

      <motion.div layout={false} className="mt-4 space-y-3">
        <EligibilityBadges badges={program.eligibilityBadges} />
        <p className="measure mt-0 text-sm text-ink-body">{program.summary}</p>
        <CatchCallout items={program.theCatch} pulseOnce={false} />

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="font-mono text-xs font-medium text-ink underline-offset-2 hover:underline"
          aria-expanded={open}
        >
          {open ? "Hide claim steps" : "Show claim steps"}
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ol
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={reduced ? undefined : { height: "auto", opacity: 1 }}
              exit={reduced ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="list-decimal space-y-1 overflow-hidden pl-5 text-sm text-ink-body"
            >
              {program.howToClaim.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>

        <p className="text-sm">
          <Link href={`/tools/${program.slug}`} className="link-quiet font-medium">
            Open full entry
          </Link>
        </p>
      </motion.div>
    </article>
  );
}
