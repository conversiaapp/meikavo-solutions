import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getCompanyRegisters, getMemberRegisters } from "@/lib/queries";
import { TEAM } from "@/lib/team";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Every public page. Languages share one URL (the choice is a cookie), so
 * there are no hreflang alternates. /work/* only redirects and /admin is
 * private, so neither is listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });

  const caseStudies = getCompanyRegisters().flatMap((r) => r.entries.map((e) => page(`/portfolio/${e.slug}`, 0.8)));

  // A profile still marked pending is a placeholder; it joins once written.
  const members = TEAM.filter((m) => !m.pending).flatMap((m) => {
    const registers = [...getMemberRegisters(m.slug), ...m.portfolio];
    return [
      page(`/team/${m.slug}`, 0.6),
      ...registers.flatMap((r) => r.entries.map((e) => page(`/team/${m.slug}/${e.slug}`, 0.4, "yearly"))),
    ];
  });

  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    page("/portfolio", 0.9, "weekly"),
    page("/team", 0.7),
    page("/about", 0.7),
    page("/contact", 0.8),
    ...caseStudies,
    ...members,
  ];
}
