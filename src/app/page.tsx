import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { JobCard } from "@/components/JobCard";
import { CatchCallout } from "@/components/CatchCallout";
import { JOBS } from "@/data/jobs";
import { FRESH_COUNT, PROGRAM_COUNT, PROGRAMS } from "@/data/programs";

export default function HomePage() {
  const featured = JOBS.slice(0, 2);
  const freshSample = PROGRAMS.filter((p) => p.verifiedFresh).slice(0, 3);

  return (
    <main>
      <HomeHero />

      <section className="section-stack section-y">
        <h2 className="type-section">Where to start</h2>
        <p className="measure meta mt-2 max-w-xl">
          A small staff can follow this order. Hospitals and universities are turned down by several programs on
          the directory.
        </p>
        <ol className="measure mt-8 max-w-xl space-y-3 text-sm leading-relaxed text-ink-body">
          <li>
            <span className="font-mono text-xs tabular-nums text-ink-subtle">1.</span> Write paste rules before
            anyone gets a login.{" "}
            <Link href="/policy" className="link-quiet">
              Policy builder
            </Link>
          </li>
          <li>
            <span className="font-mono text-xs tabular-nums text-ink-subtle">2.</span> Apply for Google Workspace
            if the organization qualifies, then buy one assistant. Do not buy two assistants in the first month.
          </li>
          <li>
            <span className="font-mono text-xs tabular-nums text-ink-subtle">3.</span> Add one tool for a job you
            can name this week.{" "}
            <Link href="/use-cases" className="link-quiet">
              Browse jobs
            </Link>
          </li>
        </ol>
        <div className="measure mt-8 max-w-xl">
          <CatchCallout
            title="Leave out at first"
            items={[
              "A second paid assistant in the same month.",
              "A personal Plus plan entered as the nonprofit price.",
              "A 12-month grant entered as $0 for every later year.",
            ]}
          />
        </div>
      </section>

      <section className="section-rule section-stack section-y">
        <h2 className="type-section">Jobs</h2>
        <p className="measure meta mt-2 max-w-xl">
          Each job names one program to start with and the limit on that company&apos;s page.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
          {featured.map((job) => (
            <JobCard key={job.slug} job={job} />
          ))}
        </div>
        <p className="measure meta mt-6 text-sm">
          <Link href="/use-cases" className="link-quiet">
            All jobs
          </Link>
          {" · "}
          <Link href="/stacks" className="link-quiet">
            Starter stacks
          </Link>
          {" · "}
          <Link href="/calculator" className="link-quiet">
            Year-one budget
          </Link>
          {" · "}
          <Link href="/compare" className="link-quiet">
            Compare assistants
          </Link>
        </p>
      </section>

      <section className="section-rule section-stack section-y">
        <h2 className="type-section">Recently checked</h2>
        <p className="measure meta mt-2 max-w-xl">
          {FRESH_COUNT} of {PROGRAM_COUNT} programs were opened on the company&apos;s own page this pass.
        </p>
        <ul className="list-divider measure mt-8 max-w-xl">
          {freshSample.map((p) => (
            <li key={p.id} className="index-row">
              <div>
                <Link href={`/tools/${p.slug}`} className="font-medium text-ink no-underline hover:underline">
                  {p.name}
                </Link>
                <p className="mt-0.5 text-sm text-ink-subtle">{p.company}</p>
              </div>
              <p className="price text-base">{p.nonprofitPrice}</p>
            </li>
          ))}
        </ul>
        <p className="measure meta mt-6 text-sm">
          <Link href="/directory" className="link-quiet">
            Open the full directory
          </Link>
          {" · "}
          <Link href="/about" className="link-quiet">
            How dates are checked
          </Link>
        </p>
      </section>
    </main>
  );
}
