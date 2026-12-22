import type { Metadata } from "next";
import Link from "next/link";
import { CatchCallout } from "@/components/CatchCallout";
import { PageHeader } from "@/components/editorial/PageHeader";
import { CURATED_STACKS } from "@/data/stacks";
import { getProgramById } from "@/data/programs";

export const metadata: Metadata = {
  title: "Starter stacks",
  description:
    "Three small nonprofit software stacks with published rates, what to leave out, and a link into the yearly cost calculator.",
};

export default function StacksPage() {
  return (
    <main className="section-stack page-main">
      <PageHeader
        title="Three stacks that fit a first year"
        titleAccent="year"
        description="Each stack names a few programs, the role each one plays, and what to leave out of the first purchase. Open a tool page for eligibility and the catch."
      />

      <div className="mt-14 space-y-16 sm:mt-16 sm:space-y-20 lg:space-y-24">
        {CURATED_STACKS.map((stack) => (
          <section key={stack.slug} id={stack.slug} className="section-rule scroll-mt-28 pt-12 first:border-t-0 first:pt-0 sm:pt-14">
            <h2 className="type-section text-2xl">{stack.title}</h2>
            <p className="measure meta mt-2 max-w-2xl">{stack.audience}</p>
            <p className="measure mt-4 max-w-2xl text-ink-body">{stack.summary}</p>

            <ul className="mt-8 divide-y divide-stone-200/80 border-y border-stone-200/80">
              {stack.tools.map((tool) => {
                const program = getProgramById(tool.programId);
                if (!program) return null;
                return (
                  <li key={tool.programId} className="grid gap-3 py-5 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8 sm:py-6">
                    <div>
                      <p className="text-sm font-medium text-ink">{tool.role}</p>
                      <Link href={`/tools/${program.slug}`} className="link-quiet text-sm">
                        {program.name}
                      </Link>
                    </div>
                    <p className="text-sm text-ink-body">{tool.annualNote}</p>
                    <p className="price text-sm sm:text-right">{program.nonprofitPrice}</p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 max-w-2xl">
              <CatchCallout title="Leave out of the first purchase" items={stack.reject} pulseOnce={false} />
            </div>

            <p className="mt-6 text-sm">
              <Link
                href={`/calculator?preset=${stack.calculatorPresetId}`}
                className="link-quiet font-medium"
              >
                Open this shape in the yearly cost calculator
              </Link>
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
