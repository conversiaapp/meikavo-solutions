import type { Lang } from "./dict";
import type { Entry, Register, Model } from "./content";
import type { Member } from "./team";
import type { CareerRow, RecognitionRow, SkillRow } from "./queries";
import { entryId, registerId, skillId, careerId, recognitionId, modelId } from "./content-id";
import { teamId } from "./team-id";

/**
 * Lays the Indonesian translations over English content. English passes
 * straight through; anything without a translation stays English.
 */
export function lEntry(e: Entry, lang: Lang): Entry {
  if (lang === "en") return e;
  const o = entryId[e.slug];
  return o ? { ...e, ...o } : e;
}

export function lRegister(r: Register, lang: Lang): Register {
  if (lang === "en") return r;
  return { ...r, ...(registerId[r.id] ?? {}), entries: r.entries.map((e) => lEntry(e, lang)) };
}

export function lSkill<T extends Pick<SkillRow, "area" | "detail">>(s: T, lang: Lang): T {
  if (lang === "en") return s;
  return { ...s, ...(skillId[s.area] ?? {}) };
}

/** A service area's name, from its English name. */
export function lArea(area: string, lang: Lang) {
  return lang === "en" ? area : skillId[area]?.area ?? area;
}

export function lCareer(c: CareerRow, lang: Lang): CareerRow {
  if (lang === "en") return c;
  return { ...c, ...(careerId[`${c.role}|${c.org}`] ?? {}) };
}

export function lRecognition(r: RecognitionRow, lang: Lang): RecognitionRow {
  if (lang === "en") return r;
  return { ...r, ...(recognitionId[r.title] ?? {}) };
}

export function lModel(m: Model, lang: Lang): Model {
  if (lang === "en") return m;
  return { ...m, ...(modelId[m.slug] ?? {}) };
}

const LINK_LABELS: Record<string, string> = { Portfolio: "Portofolio", "Download CV": "Unduh CV" };

export function lMember(m: Member, lang: Lang): Member {
  if (lang === "en") return m;
  const merged = { ...m, ...(teamId[m.slug] ?? {}) };
  return {
    ...merged,
    links: merged.links.map((l) => ({ ...l, label: LINK_LABELS[l.label] ?? l.label })),
    portfolio: m.portfolio.map((r) => lRegister(r, lang)),
  };
}
