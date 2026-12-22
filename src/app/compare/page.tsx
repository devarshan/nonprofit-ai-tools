import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/editorial/PageHeader";
import { COMPARES } from "@/data/compares";

export const metadata: Metadata = {
  title: "Nonprofit AI comparisons",
  description: "Side-by-side nonprofit pricing comparisons with exclusions called out.",
};

export default function CompareIndexPage() {
  return (
    <main className="section-stack page-main">
      <PageHeader
        compact
        wash={false}
        eyebrow="Side by side"
        title="Side-by-side comparisons"
        titleAccent="comparisons"
        description="Nonprofit rates in one view, with the catch for each side before you pick a vendor."
      />
      <ul className="list-divider mt-10 sm:mt-12">
        {COMPARES.map((c) => (
          <li key={c.slug}>
            <Link href={`/compare/${c.slug}`} className="index-row block no-underline">
              <div>
                <span className="font-medium text-ink">{c.title}</span>
                <p className="meta mt-1">{c.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
