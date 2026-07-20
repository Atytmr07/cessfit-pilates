"use client";

import { motion, useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";
import Reveal from "./Reveal";
import { headlineReveal, scriptReveal, VIEWPORT } from "@/lib/motion";

const PRINCIPLES = [
  {
    title: "Birebir ilgi",
    copy: "Herkesle ayrı ayrı, detaylı biçimde ilgilenilen bir alan. Ders boyunca dikkat tek bir yerde: sizde.",
  },
  {
    title: "Sıcak ve samimi ortam",
    copy: "Disiplinli ama içten. Kapıdan girdiğiniz andan itibaren kendinizi evinizde hissedeceğiniz bir stüdyo.",
  },
  {
    title: "Size özel program",
    copy: "Bedeninizi tanıyıp ona göre kurgulanan, gerçek bir emek. Hazır şablonlar değil; sizin ritminiz.",
  },
] as const;

export default function Philosophy() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hakkinda"
      aria-labelledby="hakkinda-baslik"
      className="relative scroll-mt-24 overflow-hidden bg-paper px-5 py-24 sm:px-8 md:py-36"
    >
      {/* Faint watermark behind the heading */}
      <InkLine
        variant="arc"
        draw={!reduceMotion}
        strokeWidth={1}
        className="pointer-events-none absolute left-1/2 top-16 w-[130%] max-w-[720px] -translate-x-1/2 opacity-[0.06]"
      />

      <div className="relative mx-auto w-full max-w-[760px] text-center">
        <Reveal as="p" className="eyebrow">
          Atölyenin Ruhu
        </Reveal>

        <motion.h2
          id="hakkinda-baslik"
          className="mt-7 font-display text-[34px] font-light leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-[58px]"
          variants={reduceMotion ? undefined : headlineReveal}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          Kendi evinizin
          <span className="block italic">konforunda.</span>
        </motion.h2>

        <Reveal
          as="p"
          delay={0.15}
          className="measure mt-9 font-body text-[15px] font-light leading-loose text-taupe sm:text-base"
        >
          Cessfit bir salon değil, bir atölye. Aynı anda tek bir kişiyle
          çalışıldığı için ders saatiniz gerçekten size ait; acele yok, sıra yok,
          kalabalık yok.
        </Reveal>

        {/* Principles, separated by hand-drawn breath arcs */}
        <ul className="mt-20 flex flex-col">
          {PRINCIPLES.map((principle, i) => (
            <li key={principle.title}>
              {i > 0 && (
                <InkLine
                  variant="breath"
                  draw={!reduceMotion}
                  strokeWidth={1}
                  className="mx-auto my-12 w-[128px] opacity-25 md:my-16"
                />
              )}

              <Reveal className="flex flex-col items-center">
                <h3 className="font-display text-[27px] font-light italic leading-tight tracking-tight text-ink sm:text-4xl">
                  {principle.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-px w-9 bg-sage"
                />
                <p className="mt-5 max-w-[42ch] font-body text-[15px] font-light leading-loose text-taupe">
                  {principle.copy}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* The final script moment on the page */}
        <motion.p
          className="mt-20 font-script text-4xl leading-none text-sage sm:text-5xl"
          variants={reduceMotion ? undefined : scriptReveal}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          nefes al
        </motion.p>
      </div>
    </section>
  );
}
