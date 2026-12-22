import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/editorial/PageHero";
import { CatchCallout } from "@/components/CatchCallout";
import { VerificationPill } from "@/components/VerificationPill";
import { getJobBySlug, JOBS } from "@/data/jobs";
import { getProgramById } from "@/data/programs";

export const dynamicParams = false;

export function generateStaticParams() {
  return JOBS.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: "Use case not found" };
  return {
    title: `${job.title} AI for nonprofits`,
    description: job.description,
  };
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const primary = getProgramById(job.primaryProgramId);
  const alts = job.alternativeProgramIds
    .map((id) => getProgramById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="section-stack page-main">
      <PageHero
        wash={false}
        breadcrumb={
          <nav className="meta text-sm">
            <Link href="/use-cases" className="link-quiet">
              Find by job
            </Link>
            <span aria-hidden> / </span>
            <span className="crumb-current">{job.shortTitle}</span>
          </nav>
        }
        title={job.title}
        description={job.description}
        titleClassName="type-title"
      />

      {primary && (
        <section className="mt-8 border-y border-stone-200/70 py-6">
            <p className="eyebrow">Primary recommendation</p>
            <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="type-subsection">
                  <Link href={`/tools/${primary.slug}`} className="link-quiet no-underline hover:underline">
                    {primary.name}
                  </Link>
                </h2>
                <p className="meta mt-1">{job.why}</p>
                <p className="price mt-2 text-lg">{primary.nonprofitPrice}</p>
              </div>
              <VerificationPill date={primary.verificationDate} verifiedFresh={primary.verifiedFresh} />
            </div>
          <div className="mt-6 space-y-4">
            <p className="lede max-w-3xl text-sm text-pretty">{primary.summary}</p>
            <CatchCallout items={[job.miss, ...primary.theCatch.slice(0, 2)]} pulseOnce={false} />
            <Link href={`/tools/${primary.slug}`} className="link-quiet text-sm font-medium">
              Full tool page →
            </Link>
          </div>
        </section>
      )}

      {alts.length > 0 && (
        <section className="mt-10">
          <h2 className="type-section">Alternatives</h2>
          <ul className="list-divider mt-4">
            {alts.map((tool) => (
              <li key={tool.id} className="index-row flex-col items-start sm:flex-row">
                <div className="min-w-0">
                  <Link href={`/tools/${tool.slug}`} className="link-quiet font-medium">
                    {tool.name}
                  </Link>
                  <p className="mt-1 text-sm catch-label">{tool.theCatch[0]}</p>
                </div>
                <span className="price">{tool.nonprofitPrice}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
