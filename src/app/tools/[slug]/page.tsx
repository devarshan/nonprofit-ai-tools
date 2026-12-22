import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { CatchCallout } from "@/components/CatchCallout";
import { EligibilityBadges } from "@/components/EligibilityBadges";
import { ReportOutdated } from "@/components/ReportOutdated";
import { VerificationPill } from "@/components/VerificationPill";
import { PageHero } from "@/components/editorial/PageHero";
import { ToolDetailMotion } from "@/components/ToolDetailMotion";
import { CATEGORY_LABELS, getProgramBySlug, PROGRAMS } from "@/data/programs";
import { JOBS } from "@/data/jobs";
import { archiveUrlForProgram, verificationNote } from "@/lib/verification";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Tool not found" };
  return {
    title: `${program.name} nonprofit pricing`,
    description: `${program.nonprofitPrice}. ${program.summary}`,
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const relatedJobs = JOBS.filter(
    (j) =>
      j.primaryProgramId === program.id ||
      j.alternativeProgramIds.includes(program.id) ||
      program.relatedJobs.includes(j.slug),
  );
  const relatedTools = PROGRAMS.filter(
    (p) => p.category === program.category && p.id !== program.id,
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: program.name,
    applicationCategory: CATEGORY_LABELS[program.category],
    offers: {
      "@type": "Offer",
      price: program.nonprofitPrice,
      description: "Nonprofit rate as published on the vendor page",
    },
    provider: { "@type": "Organization", name: program.company },
  };

  return (
    <main className="section-stack page-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        wash={false}
        breadcrumb={
          <nav className="meta text-sm">
            <Link href="/directory" className="link-quiet">
              Directory
            </Link>
            <span aria-hidden> / </span>
            <span className="crumb-current">{program.name}</span>
          </nav>
        }
        eyebrow={
          <p className="eyebrow">
            {program.company} · {CATEGORY_LABELS[program.category]}
          </p>
        }
        title={program.name}
        aside={
          <VerificationPill date={program.verificationDate} verifiedFresh={program.verifiedFresh} />
        }
      />

      <ToolDetailMotion>
        <div className="price-strip mt-10 sm:mt-12">
          <div>
            <p className="eyebrow text-[10px] tracking-[0.14em]">Nonprofit rate</p>
            <p className="price mt-1 text-2xl">{program.nonprofitPrice}</p>
          </div>
          <div>
            <p className="eyebrow text-[10px] tracking-[0.14em]">Commercial reference</p>
            <p className="mt-1 font-mono text-2xl tabular-nums text-ink-subtle">
              {program.commercialPrice ?? "Not printed"}
            </p>
          </div>
        </div>

        <p className="meta mt-3 max-w-3xl text-sm leading-relaxed text-ink-body">
          {program.theCatch[0]}
          {!program.verifiedFresh
            ? " The nonprofit price on this row still needs a fresh read on the vendor page."
            : null}
        </p>

        <div className="mt-4">
          <EligibilityBadges badges={program.eligibilityBadges} />
        </div>

        <div className="measure mt-12 max-w-3xl space-y-12 sm:mt-14">
          <CatchCallout items={program.theCatch} title="The Catch" />

          <section>
            <h2 className="type-section">What the page says</h2>
            <p className="mt-2 text-pretty text-ink-body">{program.summary}</p>
          </section>

          <section>
            <h2 className="type-section">Who they will take</h2>
            <p className="mt-2 text-pretty text-ink-body">{program.eligibility}</p>
          </section>

          <section>
            <h2 className="type-section">How to claim</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-body">
              {program.howToClaim.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>

        <section className="section-rule mt-14 pt-10">
          <h2 className="type-section">Source and related</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <p className="meta text-xs font-medium">Source</p>
              <a
                href={program.sourceUrl}
                className="link-quiet mt-1 inline-flex items-center gap-1 font-medium"
                rel="noopener noreferrer"
              >
                {program.sourceLabel} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
              <p className="meta mt-3 max-w-xl text-xs leading-relaxed">
                {verificationNote(program.verifiedFresh, program.verificationDate)}
              </p>
              {(() => {
                const archive = archiveUrlForProgram(program);
                return (
                  <a
                    href={archive.href}
                    className="link-quiet mt-2 inline-flex items-center gap-1 text-xs"
                    rel="noopener noreferrer"
                  >
                    {archive.kind === "captured"
                      ? "Open the saved archive from this read"
                      : "Look up an archived copy of that page"}
                    <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                );
              })()}
            </li>
            <li>
              <p className="meta text-xs font-medium">Report a problem</p>
              <div className="mt-1">
                <ReportOutdated programName={program.name} programSlug={program.slug} />
              </div>
            </li>
            {relatedJobs.length > 0 ? (
              <li>
                <p className="meta text-xs font-medium">Related jobs</p>
                <ul className="mt-2 space-y-1">
                  {relatedJobs.map((job) => (
                    <li key={job.slug}>
                      <Link href={`/use-cases/${job.slug}`} className="link-quiet">
                        {job.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : null}
            {relatedTools.length > 0 ? (
              <li>
                <p className="meta text-xs font-medium">Related tools</p>
                <ul className="mt-2 space-y-1">
                  {relatedTools.map((tool) => (
                    <li key={tool.id}>
                      <Link href={`/tools/${tool.slug}`} className="link-quiet">
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : null}
          </ul>
        </section>
      </ToolDetailMotion>
    </main>
  );
}
