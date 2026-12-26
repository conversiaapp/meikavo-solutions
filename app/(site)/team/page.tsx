import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import TeamGrid from "@/components/TeamGrid";
import Pill from "@/components/Pill";
import { Reveal } from "@/components/motion";
import { TEAM } from "@/lib/team";
import { getT } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.nav.team, description: t.team.metaDescription, alternates: { canonical: "/team" } };
}

export default async function TeamPage() {
  const { t } = await getT();
  return (
    <div className="shell pt-10 sm:pt-16">
      <SectionHead
        as="h1"
        eyebrow={t.team.eyebrow(TEAM.length)}
        title={t.team.title}
        blurb={t.team.blurb}
      />
      <TeamGrid />
      <Reveal className="mt-20 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="prose" style={{ fontSize: "1.2rem", color: "var(--fg)", maxWidth: "40ch" }}>
          {t.team.cta}
        </p>
        <Pill href="/contact" arrow filled>
          {t.team.workWithUs}
        </Pill>
      </Reveal>
    </div>
  );
}
