"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Pill from "./Pill";
import { CountUp, RiseLines } from "./motion";
import { useLang } from "./LangProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The home page opens on what Meikavo does, in one sentence, with three real
 * screenshots of shipped work stacked on the right — the proof next to the
 * claim. The stack floats gently; everything is still under reduced motion.
 */
export default function Hero({
  stats,
  shots,
}: {
  stats: { value: string; label: string }[];
  shots: { src: string; name: string }[];
}) {
  const still = useReducedMotion();
  const { t } = useLang();
  const [l1, l2, l3] = t.hero.lines;
  const seq = still ? 0 : 1;

  return (
    <section className="relative overflow-hidden">
      {/* drifting accent light */}
      <span aria-hidden className="glow" style={{ width: 520, height: 520, right: "-6%", top: "-10%", background: "var(--accent)" }} />
      <span aria-hidden className="glow" style={{ width: 360, height: 360, left: "-8%", bottom: "0%", background: "color-mix(in srgb, var(--accent) 60%, white)", animationDelay: "-6s" }} />

      <div className="shell relative grid gap-14 pt-12 pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:pt-20 lg:pb-28">
        <div>
          <motion.p
            className="sounding mb-7 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
            style={{ color: "var(--fg)", fontSize: "0.82rem", border: "1px solid var(--rule)", background: "var(--bg)" }}
            initial={still ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 * seq, ease: EASE }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "var(--accent-ink)" }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "var(--accent-ink)" }} />
            </span>
            {t.hero.badge}
          </motion.p>

          <RiseLines
            as="h1"
            delay={0.1 * seq}
            style={{
              fontFamily: "var(--font-logo), var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(2.7rem, 6.6vw, 6.2rem)",
              letterSpacing: "-0.05em",
              lineHeight: 0.98,
            }}
            lines={[
              l1,
              l2,
              <span key="last">
                {l3}<span style={{ color: "var(--accent-ink)" }}>.</span>
              </span>,
            ]}
          />

          <motion.p
            className="prose mt-8"
            style={{ fontSize: "clamp(1.1rem, 1.6vw, 1.35rem)", lineHeight: 1.6, color: "var(--fg-soft)", maxWidth: "46ch" }}
            initial={still ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 * seq, delay: 0.5 * seq, ease: EASE }}
          >
            {t.hero.body}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={still ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 * seq, delay: 0.65 * seq, ease: EASE }}
          >
            <Pill href="/contact" arrow filled>
              {t.common.startProject}
            </Pill>
            <Pill href="/portfolio">{t.common.seeWork}</Pill>
          </motion.div>

          <motion.dl
            className="mt-14 grid max-w-2xl grid-cols-3 gap-6"
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 * seq, delay: 0.85 * seq }}
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse pt-4" style={{ borderTop: "2px solid var(--fg)" }}>
                <dt className="sounding mt-1.5" style={{ fontSize: "0.8rem" }}>
                  {s.label}
                </dt>
                <dd
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-logo), var(--font-display)",
                    fontWeight: 600,
                    fontSize: "clamp(2rem, 3.6vw, 3rem)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* The proof: three shipped sites, stacked and floating. */}
        <div className="relative hidden h-[36rem] lg:block" aria-hidden>
          {shots.slice(0, 3).map((shot, i) => {
            const place = [
              { top: "0%", left: "14%", rotate: -3, z: 1 },
              { top: "24%", left: "0%", rotate: 2, z: 2 },
              { top: "48%", left: "22%", rotate: -1.5, z: 3 },
            ][i];
            return (
              <motion.div
                key={shot.src}
                className="absolute w-[78%] overflow-hidden"
                style={{
                  top: place.top,
                  left: place.left,
                  zIndex: place.z,
                  aspectRatio: "16 / 10",
                  borderRadius: 10,
                  border: "1px solid var(--rule)",
                  background: "var(--fill)",
                  boxShadow: "0 30px 60px -20px rgba(15, 23, 42, 0.35)",
                }}
                initial={still ? false : { opacity: 0, y: 60, rotate: 0 }}
                animate={
                  still
                    ? { opacity: 1, rotate: place.rotate }
                    : { opacity: 1, y: [0, -10, 0], rotate: place.rotate }
                }
                transition={{
                  opacity: { duration: 0.9, delay: 0.3 + i * 0.18 },
                  rotate: { duration: 0.9, delay: 0.3 + i * 0.18, ease: EASE },
                  y: { duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: 1.2 + i * 0.4 },
                }}
              >
                <Image src={shot.src} alt="" fill sizes="40vw" className="object-cover object-left-top" priority={i === 0} />
                <span
                  className="ui absolute bottom-3 left-3 rounded-full px-3 py-1 text-[0.75rem] font-medium"
                  style={{ background: "var(--bg)", color: "var(--fg)", border: "1px solid var(--rule)" }}
                >
                  {shot.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
