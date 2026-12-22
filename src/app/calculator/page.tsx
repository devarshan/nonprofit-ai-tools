import type { Metadata } from "next";
import { Suspense } from "react";
import { Calculator } from "@/components/Calculator";
import { PageHeader } from "@/components/editorial/PageHeader";

export const metadata: Metadata = {
  title: "1-year nonprofit AI budget calculator",
  description:
    "Estimate a year of nonprofit AI and office tooling by headcount, with commercial comparison and board export.",
};

export default function CalculatorPage() {
  return (
    <main className="section-stack page-main">
      <PageHeader
        wash={false}
        title="What one year comes to"
        titleAccent="to"
        description="Pick a headcount and a short stack. The total is published rates for a year, before tax, and only if they approve you. A zero still needs an application."
      />
      <div className="mt-10">
        <Suspense fallback={null}>
          <Calculator />
        </Suspense>
      </div>
    </main>
  );
}
