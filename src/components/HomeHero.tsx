import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TitleWithAccent } from "@/components/editorial/TitleWithAccent";
import { PROGRAM_COUNT } from "@/data/programs";
import { SITE } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="hero-wash border-b border-stone-200/50">
      <div className="section-stack py-16 sm:py-20 lg:py-24">
        <TitleWithAccent
          as="h1"
          title={SITE.headline}
          accent="software."
          className="type-display max-w-3xl"
        />
        <p className="type-lede mt-5 max-w-lg sm:max-w-xl">
          Each listing gives the price on the company&apos;s nonprofit page, who can apply, and what the
          discount does not include.
        </p>
        <p className="meta mt-4 font-mono text-xs tracking-[0.06em] text-ink-subtle">
          {PROGRAM_COUNT} programs on the index · vendor pages read through {SITE.lastAudited}
        </p>
        <form action="/directory" className="mt-8 flex max-w-lg flex-col gap-3 sm:mt-9 sm:max-w-xl sm:flex-row sm:gap-4" role="search">
          <label htmlFor="home-q" className="sr-only">Search programs</label>
          <Input
            id="home-q"
            name="q"
            type="search"
            placeholder="Claude, Canva, grant writing"
            className="h-11 border-stone-200/80 bg-white px-4 shadow-none"
          />
          <Button type="submit" size="lg" className="shrink-0">
            Search {PROGRAM_COUNT}
          </Button>
        </form>
      </div>
    </section>
  );
}
