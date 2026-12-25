"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. `delay` staggers siblings; everything is static under reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
}) {
  const still = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={still ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/**
 * A headline whose lines rise out of a mask one after another.
 * Pass each line as a separate child string or node.
 */
export function RiseLines({
  lines,
  className,
  style,
  delay = 0,
  as = "h1",
}: {
  lines: React.ReactNode[];
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  as?: "h1" | "h2" | "p";
}) {
  const still = useReducedMotion();
  const Tag = as;
  return (
    <Tag className={className} style={style}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden" style={{ paddingBottom: "0.06em" }}>
          <motion.span
            className="block"
            initial={still ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: delay + i * 0.12, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** A hairline that draws itself across when it enters the viewport. */
export function DrawLine({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const still = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={className}
      style={{ display: "block", transformOrigin: "left", ...style }}
      initial={still ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}

/**
 * Counts up to a number when it scrolls into view. Non-numeric parts of the
 * value ("40,000+", "24/7", "1981") are kept: only a leading number animates,
 * and values that should not count (years, ratios) are shown as written.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const still = useReducedMotion();
  const match = /^([\d,]+)(.*)$/.exec(value);
  const target = match ? Number(match[1].replace(/,/g, "")) : NaN;
  // Years, ratios, decimals and ranges read wrong while counting, so leave them alone.
  const suffix = match ? match[2] : "";
  const counts = !!match && !/^[./–-]/.test(suffix) && !(target >= 1900 && target <= 2100);
  const [shown, setShown] = useState(counts ? "0" + suffix : value);

  useEffect(() => {
    if (!counts) return;
    if (still) {
      setShown(value);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setShown(Math.round(v).toLocaleString("en-US") + suffix),
    });
    return () => controls.stop();
  }, [counts, still, inView, target, suffix, value]);

  return <span ref={ref}>{shown}</span>;
}
