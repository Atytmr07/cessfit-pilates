"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { fadeUp, VIEWPORT } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "article" | "header" | "figure" | "li" | "span" | "p";
}

/**
 * Shared entry-animation wrapper. Honours useReducedMotion() by rendering
 * the final state instantly rather than animating.
 */
export default function Reveal({
  children,
  className = "",
  variants = fadeUp,
  delay = 0,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
