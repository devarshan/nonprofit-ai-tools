import Link from "next/link";
import type { JobGuide } from "@/lib/types";
import { getProgramById } from "@/data/programs";

export function JobCard({ job }: { job: JobGuide }) {
  const primary = getProgramById(job.primaryProgramId);
  return (
    <article className="min-w-0 space-y-0.5">
      <h3 className="type-card">
        <Link href={`/use-cases/${job.slug}`} className="text-ink no-underline hover:underline">
          {job.title}
        </Link>
      </h3>
      <p className="meta mt-2 text-xs leading-relaxed">{job.description}</p>
      <p className="meta mt-3 text-sm leading-relaxed">{job.why}</p>
      {primary ? (
        <p className="price mt-3 text-sm">
          <Link href={`/tools/${primary.slug}`} className="link-quiet no-underline hover:underline">
            {primary.name}
          </Link>
          <span className="meta font-sans"> · {primary.nonprofitPrice}</span>
        </p>
      ) : null}
    </article>
  );
}
