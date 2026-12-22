import type { Metadata } from "next";
import { JobCard } from "@/components/JobCard";
import { PageHeader } from "@/components/editorial/PageHeader";
import { JOBS } from "@/data/jobs";

export const metadata: Metadata = {
  title: "Jobs",
  description: "One starting program for each common nonprofit job, with the limit on that company's page.",
};

export default function UseCasesPage() {
  return (
    <main className="section-stack page-main">
      <PageHeader
        compact
        wash={false}
        title="Jobs by role"
        titleAccent="role"
        description="Each job names one program to start with and the limit printed on that company's page."
      />
      <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
        {JOBS.map((job) => (
          <JobCard key={job.slug} job={job} />
        ))}
      </div>
    </main>
  );
}
