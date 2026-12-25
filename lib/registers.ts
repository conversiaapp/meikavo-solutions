/**
 * Register metadata is structure, not content: the page layout is written
 * against these ids, so they stay in code rather than the database. Kept in
 * its own module with no server-only import, so client components can read
 * it too.
 *
 * A register without an `owner` is company work and appears on the home page
 * and /portfolio. A register with an `owner` is that team member's personal
 * portfolio and appears only on /team/<owner>.
 */
export type RegisterMeta = {
  id: string;
  title: string;
  blurb: string;
  owner?: string;
};

export const REGISTERS: RegisterMeta[] = [
  {
    id: "clients",
    title: "Client work",
    blurb:
      "Systems and sites we designed, built and run for clients — a fishing port, a food and beverage group, a clinic, a wellness studio and a trading desk.",
  },
  {
    id: "products",
    title: "Our products",
    blurb: "Software Meikavo owns and operates: AI avatars, indoor 3D maps, a cloud ERP and an event platform.",
  },

  /* Marco's personal portfolio */
  {
    id: "marco-platforms",
    title: "Platforms",
    blurb: "Products built and run end to end.",
    owner: "marco",
  },
  {
    id: "marco-websites",
    title: "Websites",
    blurb: "Sites for retailers, operators and non-profits, and a few experiments.",
    owner: "marco",
  },
  {
    id: "marco-ai",
    title: "AI",
    blurb: "Models pulled apart and made runnable — documented down to the memory they need.",
    owner: "marco",
  },
  {
    id: "marco-systems",
    title: "Organisation systems",
    blurb: "Platforms running competitions, intakes and correspondence for a student organisation of hundreds.",
    owner: "marco",
  },
  {
    id: "marco-prototypes",
    title: "Hackathons",
    blurb: "What got built under a deadline, and where it placed.",
    owner: "marco",
  },
];

export const REGISTER_IDS = REGISTERS.map((r) => r.id);

/** Company registers, in page order. */
export const COMPANY_IDS = REGISTERS.filter((r) => !r.owner).map((r) => r.id);

export function registerOwner(id: string): string | undefined {
  return REGISTERS.find((r) => r.id === id)?.owner;
}

/** Where an entry's detail page lives. */
export function entryHref(registerId: string, slug: string): string {
  const owner = registerOwner(registerId);
  return owner ? `/team/${owner}/${slug}` : `/portfolio/${slug}`;
}
