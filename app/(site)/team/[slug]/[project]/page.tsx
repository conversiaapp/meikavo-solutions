import { notFound } from "next/navigation";
import type { Metadata } from "next";
import EntryDetail from "@/components/EntryDetail";
import { getMemberRegisters } from "@/lib/queries";
import { TEAM, memberBySlug } from "@/lib/team";
import { getT, type Lang } from "@/lib/i18n";
import { lMember, lRegister } from "@/lib/localize";

/** A project from a team member's personal portfolio. */
/** Database registers (Marco) and the ones written in lib/team.ts. */
function registersOf(slug: string, lang: Lang = "en") {
  return [...getMemberRegisters(slug), ...(memberBySlug(slug)?.portfolio ?? [])].map((r) => lRegister(r, lang));
}

function find(member: string, project: string, lang: Lang) {
  for (const register of registersOf(member, lang)) {
    const i = register.entries.findIndex((e) => e.slug === project);
    if (i >= 0) {
      return {
        entry: register.entries[i],
        register,
        next: register.entries[(i + 1) % register.entries.length],
      };
    }
  }
  return null;
}

export function generateStaticParams() {
  return TEAM.flatMap((m) =>
    registersOf(m.slug).flatMap((r) => r.entries.map((e) => ({ slug: m.slug, project: e.slug })))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; project: string }>;
}): Promise<Metadata> {
  const { slug, project } = await params;
  const { lang, t } = await getT();
  const found = find(slug, project, lang);
  const base = memberBySlug(slug);
  const member = base && lMember(base, lang);
  if (!found || !member) return {};
  return {
    title: `${found.entry.name} — ${member.short}`,
    alternates: { canonical: `/team/${slug}/${project}` },
    description: found.entry.line,
    openGraph: {
      title: `${found.entry.name} — ${member.name}`,
      description: found.entry.line,
      images: found.entry.image ? [found.entry.image] : undefined,
    },
  };
}

export default async function MemberProject({
  params,
}: {
  params: Promise<{ slug: string; project: string }>;
}) {
  const { slug, project } = await params;
  const { lang, t } = await getT();
  const base = memberBySlug(slug);
  const member = base && lMember(base, lang);
  const found = find(slug, project, lang);
  if (!member || !found) notFound();

  return (
    <EntryDetail
      {...found}
      back={{ href: `/team/${member.slug}#portfolio`, label: t.detail.back(member.short, found.register.title) }}
      base={`/team/${member.slug}`}
    />
  );
}
