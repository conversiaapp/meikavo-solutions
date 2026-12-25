import { Reveal } from "./motion";
import { getT } from "@/lib/i18n";
import RailHint from "./RailHint";

/**
 * How an engagement runs. Four steps on one rail, so the sequence reads left
 * to right on a wide screen and top to bottom on a phone.
 */

export default async function ProcessSteps() {
  const { t } = await getT();
  const STEPS = t.steps.items;
  return (
    <>
    <ol
      className="rail rail-narrow grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      {STEPS.map((step, i) => (
        <Reveal as="li" key={step.name} delay={i * 0.12} className="relative border-t-2 border-[var(--fg)] pt-7">
          <span
            aria-hidden
            className="absolute -top-[7px] left-0 block h-3 w-3 rounded-full"
            style={{ background: "var(--accent-ink)", boxShadow: "0 0 0 4px var(--bg)" }}
          />
          <div className="sounding">
            {t.steps.label(i + 1, step.time)}
          </div>
          <h3
            className="expanded mt-3"
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}
          >
            {step.name}
          </h3>
          <p className="prose mt-4" style={{ fontSize: "1rem", maxWidth: "36ch" }}>
            {step.detail}
          </p>
        </Reveal>
      ))}
    </ol>
    <RailHint />
    </>
  );
}
