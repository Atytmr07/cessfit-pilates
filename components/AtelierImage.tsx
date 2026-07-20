"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";
import { imageReveal, VIEWPORT } from "@/lib/motion";

type Shape = "arch" | "circle" | "rounded";

interface AtelierImageProps {
  /**
   * Real photo path, e.g. "/images/studio-01.jpg".
   * Leave undefined to render the on-brand placeholder — swapping in the real
   * photograph later is a one-prop change, nothing else moves.
   */
  src?: string;
  alt: string;
  shape?: Shape;
  className?: string;
  /** Faint label shown inside the placeholder so the client knows what goes here. */
  placeholderLabel?: string;
  priority?: boolean;
  /** Line-art motif drawn inside the placeholder. */
  motif?: "figure" | "arc" | "breath";
  /** "dark" inverts the placeholder for the ink block, where ink-on-ink vanishes. */
  tone?: "light" | "dark";
}

const SHAPE_CLASS: Record<Shape, string> = {
  arch: "rounded-t-full rounded-b-[28px]",
  circle: "rounded-full",
  rounded: "rounded-[28px]",
};

export default function AtelierImage({
  src,
  alt,
  shape = "arch",
  className = "",
  placeholderLabel,
  priority = false,
  motif = "figure",
  tone = "light",
}: AtelierImageProps) {
  const reduceMotion = useReducedMotion();
  const shapeClass = SHAPE_CLASS[shape];
  const isDark = tone === "dark";

  return (
    <motion.figure
      className={`relative overflow-hidden ${
        isDark ? "bg-[#2C2721]" : "bg-greige"
      } ${shapeClass} ${className}`}
      variants={reduceMotion ? undefined : imageReveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={VIEWPORT}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw"
          className="object-cover"
        />
      ) : (
        /* Placeholder: quiet greige plate with a hand-drawn line motif.
           Reads as intentional art direction, not a missing asset. */
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6"
          role="img"
          aria-label={alt}
        >
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${
              isDark ? "opacity-100" : "opacity-[0.35] mix-blend-multiply"
            }`}
            style={{
              backgroundImage: isDark
                ? "radial-gradient(120% 90% at 50% 8%, rgba(243,238,230,0.07) 0%, rgba(243,238,230,0) 62%)"
                : "radial-gradient(120% 90% at 50% 8%, rgba(251,248,243,0.9) 0%, rgba(231,224,213,0) 60%)",
            }}
          />
          <InkLine
            variant={motif}
            stroke={isDark ? "#F3EEE6" : "#1A1712"}
            strokeWidth={1}
            className={`relative ${
              motif === "figure" ? "h-[46%] w-auto" : "w-[58%]"
            } ${isDark ? "opacity-[0.3]" : "opacity-[0.22]"}`}
          />
          {placeholderLabel && (
            <figcaption
              className={`eyebrow relative text-center ${
                isDark ? "!text-paper/40" : "text-ink/35"
              }`}
            >
              {placeholderLabel}
            </figcaption>
          )}
        </div>
      )}

      {/* Hairline frame — editorial, in place of a shadow or border box */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border ${
          isDark ? "border-paper/12" : "border-ink/10"
        } ${shapeClass}`}
      />
    </motion.figure>
  );
}
