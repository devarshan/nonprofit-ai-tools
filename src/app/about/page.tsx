import type { Metadata } from "next";
import Link from "next/link";
import { FRESH_COUNT, PRIOR_COUNT, PROGRAM_COUNT } from "@/data/programs";
import { PageHeader } from "@/components/editorial/PageHeader";
import { SITE } from "@/lib/site";
import { VERIFICATION_CADENCE } from "@/lib/verification";
import { VERIFICATION_LOG } from "@/data/verification-log";

export const metadata: Metadata = {
  title: "How we verify",
  description:
    "What the two verification dates mean, why MissionStack stays independent, and how to report an outdated price.",
};

export default function AboutPage() {
  return (
    <main className="section-stack page-main">
      <div className="page-column-narrow">
        <PageHeader title="How we verify" titleAccent="verify" />
        <div className="prose-ms mt-8">
        <p>
          {SITE.name} is an independent index of nonprofit AI and software pricing. It is not a logo
          directory and it does not take affiliate fees. The point is the rate, who qualifies, and what the
          discount leaves out.
        </p>
        <h2>How often rows are re-read</h2>
        <p>
          MissionStack re-opens vendor nonprofit pages {VERIFICATION_CADENCE.intervalLabel}.{" "}
          {VERIFICATION_CADENCE.method} The next full pass is aimed at{" "}
          {VERIFICATION_CADENCE.nextPassLabel}. When a row still shows an older date, the directory marks it
          amber until that pass lands.
        </p>
        <p>
          Each tool page links a saved Wayback capture when the monthly pass stored one. If no capture was stored yet,
          the page falls back to a Wayback lookup for that date. MissionStack does not host screenshots. If neither
          archive works, open the live vendor page and use Report outdated price.
        </p>
        <h2>What the two dates mean</h2>
        <p>
          <strong>1 Dec 2026</strong> and{" "}
          <strong>3 Dec 2026</strong> mean the vendor&apos;s own page was
          open that day. Where the page only supports part of a sentence, the row says which part.{" "}
          {FRESH_COUNT} of {PROGRAM_COUNT} programs carry a fresh vendor reading.
        </p>
        <p>
          <strong>25 Nov 2026</strong> means the figure is from an
          earlier reading that day, or the live page could not be fully confirmed without a login.{" "}
          {PRIOR_COUNT} programs still need that re-check and are marked amber.
        </p>
        <p>
          The checkout page wins an argument with this one. Hospitals, schools, houses of worship, and private
          foundations are turned away often enough that a 501(c)(3) letter is not a key to every program.
        </p>
                <h2 id="monthly-pass">Monthly pass checklist</h2>
        <p>
          Each monthly pass opens every amber row first, then samples the fresh rows that move prices often.
          For every re-read, MissionStack writes the price, eligibility, and catch from the vendor page, requests a
          Wayback capture of that URL, and stores the capture link when the archive returns one. The next full pass
          is aimed at {VERIFICATION_CADENCE.nextPassLabel}.
        </p>
        <h2>Verification log</h2>
        <ul>
          {VERIFICATION_LOG.map((entry) => (
            <li key={`${entry.date}-${entry.title}`}>
              <strong>{entry.date}</strong>. {entry.title}. {entry.detail}
            </li>
          ))}
        </ul>
        <h2>Independence</h2>
        <p>
          There is no account, no newsletter signup wall, and no affiliate link. MissionStack is not
          affiliated with any company in the list. It is a{" "}
          <a href={SITE.parent.url} rel="noopener noreferrer">
            {SITE.parent.name}
          </a>{" "}
          project.
        </p>
        <h2>Report outdated prices</h2>
        <p>
          If a row is wrong, use the <strong>Report outdated price</strong>{" "}
          control on any tool page (or in the footer). It opens a pre-filled email with the vendor URL and
          date. GitHub issues remain available at{" "}
          <a href={SITE.reportIssue} rel="noopener noreferrer">
            the repo
          </a>{" "}
          if you prefer them.
        </p>
        <p className="mt-8">
          <Link href="/directory">Browse the directory →</Link>
        </p>
        </div>
      </div>
    </main>
  );
}
