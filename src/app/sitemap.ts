import type { MetadataRoute } from "next";
import { COMPARES } from "@/data/compares";
import { JOBS } from "@/data/jobs";
import { PROGRAMS } from "@/data/programs";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/directory", "/stacks", "/calculator", "/policy", "/about", "/contact", "/use-cases", "/compare"].map(
    (path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date("2026-12-01"),
    }),
  );

  const tools = PROGRAMS.map((p) => ({
    url: `${SITE.url}/tools/${p.slug}`,
    lastModified: new Date(p.verificationDate),
  }));

  const jobs = JOBS.map((j) => ({
    url: `${SITE.url}/use-cases/${j.slug}`,
    lastModified: new Date("2026-12-01"),
  }));

  const compares = COMPARES.map((c) => ({
    url: `${SITE.url}/compare/${c.slug}`,
    lastModified: new Date("2026-12-01"),
  }));

  return [...staticRoutes, ...tools, ...jobs, ...compares];
}
