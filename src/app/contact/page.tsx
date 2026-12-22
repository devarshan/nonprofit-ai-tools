import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/editorial/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Working together",
  description: "Help choosing a small nonprofit AI stack at the real nonprofit rate.",
};

export default function ContactPage() {
  return (
    <main className="section-stack page-main">
      <div className="page-column-narrow">
        <PageHeader wash={false} title="If you want help choosing the stack" titleAccent="stack" />
        <div className="mt-8 space-y-4 text-ink-faint">
        <p>
          {SITE.parent.name} reads the vendor pages and helps a registered nonprofit pick a small set: one
          assistant, the free suite they actually qualify for, and one tool for a job they can name this week.
          The point is the same outcome at the nonprofit rate, with the exclusion written down before anyone
          buys.
        </p>
        <p>There is no account on this site, no newsletter, and no affiliate fee.</p>
        </div>
        <Button asChild className="mt-8">
          <a href={SITE.parent.url} rel="noopener noreferrer">
            Visit {SITE.parent.name}
          </a>
        </Button>
      </div>
    </main>
  );
}
