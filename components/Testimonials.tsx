"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";
import Reveal from "./Reveal";
import { headlineReveal, VIEWPORT } from "@/lib/motion";

/** Paraphrased from recurring themes in the studio's public reviews —
 *  reworded in full, never quoted verbatim. */
const TESTIMONIALS = [
  {
    quote:
      "Yıllardır birebir çalışıyoruz ve artık pilates benim için bir spordan çok bir yaşam alışkanlığı. Haftanın en iyi hissettiğim saatleri burada geçiyor.",
    author: "Uzun süreli öğrenci",
  },
  {
    quote:
      "Kendi hırsının peşinde koşan değil, sizi her derste bir adım öteye taşımayı dert edinen bir eğitmen. Fark tam olarak burada başlıyor.",
    author: "Reformer öğrencisi",
  },
  {
    quote:
      "Bedenimi benden daha iyi tanıyor. Nerede zorlanacağımı önceden biliyor ve programı ona göre kuruyor; hiçbir hareket rastgele değil.",
    author: "Birebir pilates öğrencisi",
  },
  {
    quote:
      "Disiplinli ama bir o kadar da içten bir ortam. Kapıdan girdiğim andan itibaren kendimi evimde hissediyorum; burası bir salondan çok bir atölye.",
    author: "Mat pilates öğrencisi",
  },
  {
    quote:
      "Sakatlığım sonrası yeniden hareket etmeye başlarken çok temkinliydim. Sabırla, adım adım ve hep kontrollü ilerledik; kendimi güvende hissettim.",
    author: "Toparlanma sürecindeki öğrenci",
  },
  {
    quote:
      "Herkesle tek tek, gerçekten ilgileniyor. İnsanın kendini özel hissetmesi ve gerçekten önemsendiğini bilmesi çok değerli.",
    author: "Yoga & pilates öğrencisi",
  },
] as const;

const INTERVAL = 7000;

export default function Testimonials() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);

  useEffect(() => {
    // No unattended motion when the visitor prefers reduced motion.
    if (paused || reduceMotion) {
      clear();
      return;
    }
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      INTERVAL
    );
    return clear;
  }, [paused, reduceMotion, clear]);

  return (
    <section
      id="yorumlar"
      aria-labelledby="yorumlar-baslik"
      className="relative scroll-mt-24 overflow-hidden bg-greige px-5 py-24 sm:px-8 md:py-36"
    >
      <div className="mx-auto w-full max-w-[860px] text-center">
        <InkLine
          variant="divider"
          draw={!reduceMotion}
          strokeWidth={1}
          className="mx-auto w-full max-w-[380px] opacity-30"
        />

        <Reveal as="p" className="eyebrow mt-12">
          Değerlendirmeler
        </Reveal>

        <motion.h2
          id="yorumlar-baslik"
          className="mt-7 font-display text-[34px] font-light leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-[58px]"
          variants={reduceMotion ? undefined : headlineReveal}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          Öğrenciler <span className="italic">anlatıyor</span>
        </motion.h2>

        {/* Rotating quote.
            All quotes share one grid cell so the block is sized by the longest
            entry — the layout never jumps between rotations. */}
        <div
          className="mt-16 md:mt-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="grid" aria-live="polite" aria-atomic="true">
            {TESTIMONIALS.map((item, i) => {
              const isActive = i === index;
              return (
                <motion.figure
                  key={item.quote}
                  className="col-start-1 row-start-1 flex flex-col items-center"
                  style={{ pointerEvents: isActive ? "auto" : "none" }}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.9,
                    ease: "easeInOut",
                  }}
                >
                  <blockquote className="mx-auto max-w-[40ch] font-display text-[22px] font-light italic leading-[1.45] tracking-tight text-ink sm:text-[28px] md:text-[34px]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-9 font-body text-[10px] uppercase tracking-label text-taupe">
                    {item.author}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>

          {/* Sage dot indicators */}
          <div
            className="mt-12 flex items-center justify-center gap-1"
            role="tablist"
            aria-label="Yorumlar arasında gezinin"
          >
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.author + i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`${i + 1}. yorumu göster`}
                onClick={() => setIndex(i)}
                className="group flex h-11 w-7 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-500 ease-in-out ${
                    i === index
                      ? "h-[6px] w-[6px] bg-sage"
                      : "h-[5px] w-[5px] bg-ink/20 group-hover:bg-ink/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Rating chip */}
        <Reveal className="mt-14 flex justify-center">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-6 py-3 font-body text-[10px] uppercase tracking-label text-taupe">
            <span className="text-ink">5.0</span>
            <span aria-hidden="true" className="text-sage">
              ★
            </span>
            <span>42 Google Değerlendirmesi</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
