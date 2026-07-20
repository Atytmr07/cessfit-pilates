import type { Variants, Transition } from "framer-motion";

/** The house easing — slow, refined, no snap or bounce anywhere on this site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT = { once: true, margin: "-100px" } as const;

/** Default entry: y 30 → 0 with a soft fade. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: EASE },
  },
};

/** Headline reveal — the words gently "arrive" as tracking settles. */
export const headlineReveal: Variants = {
  hidden: { opacity: 0, y: 24, letterSpacing: "0.05em" },
  visible: {
    opacity: 1,
    y: 0,
    letterSpacing: "0em",
    transition: { duration: 1.2, ease: EASE },
  },
};

/** Parisienne wordmark — soft opacity + slight y. Never a stroke animation. */
export const scriptReveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.4, ease: EASE },
  },
};

/** Masked photo uncover — slow settle from a slight overscale. */
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.4, ease: EASE },
  },
};

/** Sage hairline underlines and accent rules. */
export const drawUnderline: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.0, ease: EASE, delay: 0.5 },
  },
};

/** Stagger container for lists of quiet entries. */
export const stagger = (staggerChildren = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

/** Quiet CTA inversion — no glow, no spring. */
export const ctaTransition: Transition = { duration: 0.5, ease: "easeInOut" };
