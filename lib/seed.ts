import { db, setSetting, getSetting } from "./db";
import {
  registers as seedRegisters,
  models as seedModels,
  career as seedCareer,
  recognition as seedRecognition,
  skills as seedSkills,
  stackList as seedStack,
  profile as seedProfile,
} from "./content";

/**
 * Copies the hand-written content into the database, so nothing is lost in
 * the move from a TypeScript file to a CMS. After that the database is the
 * source of truth.
 *
 * CONTENT_VERSION decides when that happens. The seed runs when the stored
 * version differs from this one, and then REPLACES the seeded tables —
 * entries, career, placings, services, models and stack. Bump it only when
 * the structure of the site changes, and remember that it overwrites edits
 * made in the admin. Profile settings (name, email, GitHub) are kept.
 */
export const CONTENT_VERSION = "meikavo-4";

export function seedIfEmpty() {
  const d = db();
  if (getSetting("content_version") === CONTENT_VERSION) return;

  const insertEntry = d.prepare(`
    INSERT INTO entries
      (slug, register, name, line, body, year, role, status,
       stack, links, facts, gallery, image, casestudy, sort, published)
    VALUES
      (@slug, @register, @name, @line, @body, @year, @role, @status,
       @stack, @links, @facts, @gallery, @image, @casestudy, @sort, 1)
    ON CONFLICT(slug) DO NOTHING
  `);
  const insertCareer = d.prepare(
    "INSERT INTO career (year, role, org, detail, sort) VALUES (?, ?, ?, ?, ?)"
  );
  const insertRecognition = d.prepare(
    `INSERT INTO recognition (year, title, note, issuer, url, image, sort)
     VALUES (?, ?, ?, '', '', '', ?)`
  );
  const insertSkill = d.prepare("INSERT INTO skills (area, detail, sort) VALUES (?, ?, ?)");
  const insertModel = d.prepare(
    `INSERT INTO models (slug, title, tagline, category, model, params, sort)
     VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(slug) DO NOTHING`
  );
  const insertTech = d.prepare(
    "INSERT INTO tech (name, sort) VALUES (?, ?) ON CONFLICT(name) DO NOTHING"
  );

  const run = d.transaction(() => {
    // Re-checked inside the write transaction, so parallel build workers
    // cannot both seed.
    if (getSetting("content_version") === CONTENT_VERSION) return;

    for (const table of ["entries", "career", "recognition", "skills", "models", "tech"]) {
      d.prepare(`DELETE FROM ${table}`).run();
    }

    for (const register of seedRegisters) {
      register.entries.forEach((entry, i) => {
        insertEntry.run({
          slug: entry.slug,
          register: register.id,
          name: entry.name,
          line: entry.line,
          body: JSON.stringify(entry.body ?? []),
          year: entry.year,
          role: entry.role,
          status: entry.status ?? null,
          stack: JSON.stringify(entry.stack ?? []),
          links: JSON.stringify(entry.links ?? []),
          facts: JSON.stringify(entry.facts ?? []),
          gallery: JSON.stringify(entry.gallery ?? []),
          image: entry.image ?? null,
          casestudy: JSON.stringify({
            client: entry.client,
            sector: entry.sector,
            services: entry.services,
            sections: entry.sections,
            highlights: entry.highlights,
          }),
          sort: i,
        });
      });
    }

    seedCareer.forEach((c, i) => insertCareer.run(c.year, c.role, c.org, c.detail, i));
    seedRecognition.forEach((r, i) => insertRecognition.run(r.year, r.title, r.note, i));
    seedSkills.forEach((s, i) => insertSkill.run(s.area, s.detail, i));
    seedModels.forEach((m, i) =>
      insertModel.run(m.slug, m.title, m.tagline, m.category, m.model, m.params, i)
    );
    seedStack.forEach((t, i) => insertTech.run(t, i));

    if (!getSetting("profile.name")) setSetting("profile.name", seedProfile.name);
    if (!getSetting("profile.email")) setSetting("profile.email", seedProfile.email);
    if (!getSetting("profile.github")) setSetting("profile.github", seedProfile.github);
    setSetting("seeded", "1");
    setSetting("content_version", CONTENT_VERSION);
  });

  run.immediate();
}
