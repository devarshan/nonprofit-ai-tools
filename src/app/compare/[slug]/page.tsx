import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARES, getCompareBySlug } from "@/data/compares";
import { getProgramById } from "@/data/programs";
import { PageHero } from "@/components/editorial/PageHero";
import { CatchCallout } from "@/components/CatchCallout";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getCompareBySlug(slug);
  if (!page) return { title: "Comparison not found" };
  return { title: page.title, description: page.description };
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getCompareBySlug(slug);
  if (!page) notFound();

  const left = getProgramById(page.leftId);
  const right = getProgramById(page.rightId);
  if (!left || !right) notFound();

  return (
    <main className="section-stack page-main">
      <PageHero
        wash={false}
        breadcrumb={
          <nav className="meta text-sm">
            <Link href="/compare" className="link-quiet">
              Comparisons
            </Link>
            <span aria-hidden> / </span>
            <span className="crumb-current">{page.title}</span>
          </nav>
        }
        title={page.title}
        titleAccent={page.title.endsWith("nonprofits") ? "nonprofits" : undefined}
        description={page.description}
        titleClassName="type-title"
      />

      <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-12">
        {[left, right].map((tool) => (
          <article key={tool.id} className="space-y-4 border-y border-stone-200/70 py-5">
            <div>
              <p className="eyebrow">{tool.company}</p>
              <h2 className="type-subsection mt-1">
                <Link href={`/tools/${tool.slug}`} className="link-quiet no-underline hover:underline">
                  {tool.name}
                </Link>
              </h2>
              <p className="price mt-2 text-lg">{tool.nonprofitPrice}</p>
            </div>
            <CatchCallout items={tool.theCatch.slice(0, 2)} pulseOnce={false} />
          </article>
        ))}
      </div>

      <section className="section-rule mt-12 pt-10">
        <h2 className="type-section">By the numbers</h2>
        <ul className="list-divider mt-6 md:hidden">
          {page.points.map((row) => (
            <li key={row.label} className="py-4">
              <p className="text-sm font-medium text-ink">{row.label}</p>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="meta text-[10px] font-medium uppercase tracking-wider">{left.name}</dt>
                  <dd className="mt-1 text-ink-faint">{row.left}</dd>
                </div>
                <div>
                  <dt className="meta text-[10px] font-medium uppercase tracking-wider">{right.name}</dt>
                  <dd className="mt-1 text-ink-faint">{row.right}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-6 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200/80 bg-[#fffaf5]/90">
                <th className="py-3 pr-4 eyebrow"> </th>
                <th className="py-3 pr-4 font-medium text-ink">{left.name}</th>
                <th className="py-3 pr-4 font-medium text-ink">{right.name}</th>
              </tr>
            </thead>
            <tbody>
              {page.points.map((row) => (
                <tr key={row.label} className="border-b border-stone-100 align-top last:border-0">
                  <th className="py-3 pr-4 font-medium text-ink-subtle">{row.label}</th>
                  <td className="py-3 pr-4 text-ink-faint">{row.left}</td>
                  <td className="py-3 pr-4 text-ink-faint">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-rule mt-12 max-w-3xl pt-10">
        <p className="eyebrow">Verdict</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-body">{page.verdict}</p>
      </section>
    </main>
  );
}
