"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";
import Reveal from "./Reveal";
import {
  drawUnderline,
  EASE,
  headlineReveal,
  scriptReveal,
} from "@/lib/motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <header
      id="top"
      className="relative isolate overflow-hidden bg-paper px-5 pb-24 pt-32 sm:px-8 md:pb-36 md:pt-52"
    >
      {/* Faint InkLine motifs drifting behind the composition */}
      <InkLine
        variant="arc"
        draw={!reduceMotion}
        strokeWidth={1}
        className="pointer-events-none absolute left-1/2 top-[18%] -z-10 w-[150%] max-w-[900px] -translate-x-1/2 opacity-[0.07] sm:w-[110%]"
      />
      <InkLine
        variant="figure"
        draw={!reduceMotion}
        strokeWidth={1}
        delay={0.4}
        className="pointer-events-none absolute -left-[12%] bottom-[6%] -z-10 hidden h-[46%] w-auto opacity-[0.09] lg:block"
      />
      <InkLine
        variant="figure"
        draw={!reduceMotion}
        strokeWidth={1}
        delay={0.7}
        className="pointer-events-none absolute -right-[10%] top-[16%] -z-10 hidden h-[52%] w-auto -scale-x-100 opacity-[0.09] lg:block"
      />

      <div className="relative mx-auto flex w-full max-w-[900px] flex-col items-center text-center">
        {/* Logo */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Image
            src="/logo.png"
            alt="Cessfit — Serdivan Sakarya Pilates & Yoga Atölyesi"
            width={420}
            height={140}
            priority
            className="mx-auto h-24 w-auto object-contain sm:h-28 md:h-36"
          />
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="eyebrow mt-12 leading-[2.4] !tracking-[0.24em] sm:mt-14 sm:!tracking-label"
        >
          {/* Pre-uppercased: lang="tr" maps a lowercase i to İ under
              text-transform, which would corrupt "TRAINING". */}
          PILATES · YOGA · PERSONAL TRAINING
          <span className="mt-1 block sm:mt-0 sm:inline">
            <span aria-hidden="true" className="hidden sm:inline">
              {" — "}
            </span>
            SERDİVAN
          </span>
        </motion.p>

        {/* Headline */}
        <h1 className="mt-7 font-display text-[42px] font-light leading-[1.04] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-[92px]">
          <motion.span
            className="block"
            variants={reduceMotion ? undefined : headlineReveal}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            transition={{ delay: 0.4 }}
          >
            Bedeninizi
          </motion.span>
          <motion.span
            className="mt-1 block italic"
            variants={reduceMotion ? undefined : headlineReveal}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            transition={{ delay: 0.55 }}
          >
            {/* "yeniden" carries the fine sage hairline */}
            <span className="relative inline-block">
              yeniden
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-full origin-left bg-sage sm:-bottom-2"
                variants={reduceMotion ? undefined : drawUnderline}
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
              />
            </span>{" "}
            tanıyın.
          </motion.span>
        </h1>

        {/* Script echo */}
        <motion.p
          className="mt-8 font-script text-4xl leading-none text-ink/70 sm:text-5xl"
          variants={reduceMotion ? undefined : scriptReveal}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          transition={{ delay: 0.9 }}
        >
          Cessfit
        </motion.p>

        {/* Sub-copy */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.05 }}
          className="mx-auto mt-10 max-w-[46ch] font-body text-[15px] font-light leading-loose text-taupe sm:text-base"
        >
          Birebir Pilates, Yoga ve kişisel antrenman. Kalabalık değil; yalnızca
          siz, size özel bir program ve gerçek bir ilgi. Sakin bir atölyede,
          kendi ritminizde.
        </motion.p>

        {/* Single CTA — restraint */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          className="mt-12"
        >
          <a
            href="#iletisim"
            aria-label="Randevu al — iletişim bölümüne git"
            className="inline-block rounded-full bg-ink px-10 py-4 font-body text-[11px] uppercase tracking-nav text-paper transition-[background-color,color,transform,box-shadow] duration-500 ease-in-out hover:scale-[1.02] hover:bg-transparent hover:text-ink hover:shadow-[inset_0_0_0_1px_#1A1712] sm:px-12"
          >
            Randevu Al
          </a>
        </motion.div>

        {/* Trust line */}
        <Reveal
          delay={1.35}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 font-body text-[11px] uppercase tracking-[0.22em] text-taupe"
        >
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="text-ink">
              5.0
            </span>
            <span aria-hidden="true" className="tracking-[0.15em] text-ink">
              ★★★★★
            </span>
            <span className="sr-only">
              5.0 üzerinden 5 yıldız ortalama puan
            </span>
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sage" />
          <span>42 Değerlendirme</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sage" />
          <span>SAÜ Spor Bilimleri</span>
        </Reveal>
      </div>

      {/* Closing hairline into the next section */}
      <InkLine
        variant="divider"
        draw={!reduceMotion}
        strokeWidth={1}
        className="mx-auto mt-24 w-full max-w-[560px] opacity-30 md:mt-32"
      />
    </header>
  );
}
