import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchDirectory } from "@/components/SearchDirectory";
import { PageHeader } from "@/components/editorial/PageHeader";
import { PROGRAM_COUNT, PROGRAMS } from "@/data/programs";

export const metadata: Metadata = {
  title: "All nonprofit AI discounts",
  description:
    "Searchable index of nonprofit AI and software pricing, with eligibility gates and exclusions.",
};

export default function DirectoryPage() {
  return (
    <main className="section-stack page-main">
      <PageHeader compact wash={false} title={`${PROGRAM_COUNT} programs`} titleAccent="programs" />
      <Suspense fallback={<p className="meta mt-3">Loading…</p>}>
        <SearchDirectory programs={PROGRAMS} />
      </Suspense>
    </main>
  );
}
