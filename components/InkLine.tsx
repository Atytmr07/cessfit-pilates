"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * InkLine — the brand's atomic decorative unit.
 *
 * A thin, continuous single-stroke line drawing echoing the Cessfit logo's
 * linework. Every variant is drawn with one unbroken path so the `draw`
 * animation reads as a hand moving across the paper.
 */

export type InkLineVariant =
  | "figure" // continuous-line figure — hero accent & founder seam
  | "divider" // long horizontal wave — section separator
  | "glyph" // tiny flourish — between stacked entries
  | "arc" // wide open arc — behind headings
  | "breath" // concentric breath arcs — philosophy dividers
  | "leaf"; // single sage leaf stroke — micro cue

interface InkLineProps {
  variant?: InkLineVariant;
  className?: string;
  /** Animate pathLength 0 → 1 on viewport entry, as if drawn by hand. */
  draw?: boolean;
  /** Stroke colour. Defaults to ink; pass cream on the dark block. */
  stroke?: string;
  strokeWidth?: number;
  /** Seconds to delay the draw-on. */
  delay?: number;
}

const PATHS: Record<InkLineVariant, { viewBox: string; d: string[] }> = {
  // An abstracted continuous-stroke body: head, narrow torso, sweeping limbs.
  // Drawn as separate strokes so the figure stays legible rather than
  // collapsing into a bulb when scaled down.
  figure: {
    viewBox: "0 0 200 268",
    d: [
      // head
      "M100 24c11 0 20 9 20 20s-9 20-20 20-20-9-20-20 9-20 20-20z",
      // left flank into the trailing leg
      "M100 66c-13 6-21 19-23 35-2 15 1 29 1 43 0 21-8 39-23 53",
      // right flank into the leading leg
      "M100 66c13 6 21 19 23 35 2 15-1 29-1 43 0 21 8 39 23 53",
      // arms sweeping across the torso
      "M63 108c11 9 24 14 37 14s26-5 37-14",
    ],
  },
  // A long, unhurried horizontal wave — the primary section separator.
  divider: {
    viewBox: "0 0 600 40",
    d: ["M0 20c60 0 90-14 150-14s90 28 150 28 90-28 150-28 90 14 150 14"],
  },
  // A small flourish with a settling tail — punctuates stacked entries.
  glyph: {
    viewBox: "0 0 80 24",
    d: ["M2 12c10 0 14-8 22-8s12 16 22 16 12-8 20-8 10 2 12 4"],
  },
  // A wide, open arc — sits faint behind headings as a watermark.
  arc: {
    viewBox: "0 0 400 220",
    d: ["M8 212C8 100 94 12 200 12s192 88 192 200"],
  },
  // Concentric breath arcs — expanding, like an inhale.
  breath: {
    viewBox: "0 0 240 80",
    d: [
      "M20 70c0-33 45-60 100-60s100 27 100 60",
      "M56 70c0-20 29-36 64-36s64 16 64 36",
    ],
  },
  // A single leaf stroke — the sage micro cue.
  leaf: {
    viewBox: "0 0 40 40",
    d: ["M20 36C20 20 26 8 38 4c2 14-6 28-18 32-8 3-14-2-14-8 0-5 4-8 8-8"],
  },
};

const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (delay: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.8, ease: "easeInOut", delay },
      opacity: { duration: 0.4, delay },
    },
  }),
};

export default function InkLine({
  variant = "divider",
  className = "",
  draw = true,
  stroke = "#1A1712",
  strokeWidth = 1.2,
  delay = 0,
}: InkLineProps) {
  const reduceMotion = useReducedMotion();
  const { viewBox, d } = PATHS[variant];
  const shouldAnimate = draw && !reduceMotion;

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={className}
    >
      {d.map((path, i) => (
        <motion.path
          key={i}
          d={path}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          variants={shouldAnimate ? drawVariants : undefined}
          custom={delay + i * 0.25}
          initial={shouldAnimate ? "hidden" : false}
          whileInView={shouldAnimate ? "visible" : undefined}
          viewport={{ once: true, margin: "-60px" }}
        />
      ))}
    </svg>
  );
}
