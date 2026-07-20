"use client";

import { motion, useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";
import Reveal from "./Reveal";
import AtelierImage from "./AtelierImage";
import { headlineReveal, scriptReveal, stagger, fadeUp, VIEWPORT } from "@/lib/motion";

/* English terms are written pre-uppercased: the page is lang="tr", where
   text-transform:uppercase maps i → İ and would render "INSTRUCTOR" as
   "İNSTRUCTOR". Turkish strings are left cased so they uppercase correctly. */
const CREDENTIALS = [
  "SAÜ Spor Bilimleri",
  "PILATES INSTRUCTOR",
  "PERSONAL TRAINER",
] as const;

export default function Founder() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="cess"
      aria-labelledby="cess-baslik"
      className="relative scroll-mt-24 overflow-hidden bg-inkblock px-5 py-24 text-paper sm:px-8 md:py-40"
    >
      {/* Cream InkLine drawing across the seam */}
      <InkLine
        variant="divider"
        draw={!reduceMotion}
        stroke="#F3EEE6"
        strokeWidth={1}
        className="pointer-events-none absolute left-1/2 top-1/2 hidden w-[120%] max-w-[1500px] -translate-x-1/2 -translate-y-1/2 opacity-[0.12] lg:block"
      />

      <div className="relative mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-20">
        {/* Portrait */}
        <div className="md:col-span-5">
          <div className="relative mx-auto w-full max-w-[320px] md:max-w-none">
            <AtelierImage
              alt="Cess — Cessfit kurucusu, sertifikalı Pilates eğitmeni ve kişisel antrenör"
              shape="arch"
              motif="figure"
              tone="dark"
              placeholderLabel="Cess portresi"
              className="aspect-[4/5] w-full"
            />
            {/* Sage breath cue at the base of the portrait */}
            <span
              aria-hidden="true"
              className="absolute -bottom-5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-sage"
            />
          </div>
        </div>

        {/* Editorial text */}
        <div className="md:col-span-7">
          <Reveal as="p" className="eyebrow !text-paper/45">
            Atölyenin Kalbi
          </Reveal>

          <motion.h2
            id="cess-baslik"
            className="mt-6 font-display text-[46px] font-light leading-[1] tracking-tight text-paper sm:text-6xl md:text-[76px]"
            variants={reduceMotion ? undefined : headlineReveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT}
          >
            Cess
          </motion.h2>

          <motion.p
            className="mt-3 font-script text-[28px] leading-none text-paper/40 sm:text-3xl"
            variants={reduceMotion ? undefined : scriptReveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT}
          >
            Cessfit
          </motion.p>

          <InkLine
            variant="glyph"
            draw={!reduceMotion}
            stroke="#8A9A82"
            strokeWidth={1.2}
            className="mt-8 w-[84px] opacity-80"
          />

          <Reveal
            as="p"
            delay={0.1}
            className="mt-8 max-w-[52ch] font-body text-[15px] font-light leading-loose text-paper/75 sm:text-base"
          >
            SAÜ Spor Bilimleri mezunu, sertifikalı Pilates eğitmeni ve kişisel
            antrenör. Her öğrencisinin bedenini ayrı ayrı tanıyan, disiplinli
            ama bir o kadar sıcak yaklaşımıyla pilatesi bir spordan çok bir
            yaşam alışkanlığına dönüştürüyor.
          </Reveal>

          <Reveal
            as="p"
            delay={0.2}
            className="mt-6 max-w-[52ch] font-display text-[19px] font-light italic leading-relaxed tracking-tight text-paper/90 sm:text-[22px]"
          >
            “Kişisel hırslar değil; sizi her seferinde bir üst seviyeye taşımak
            önceliği.”
          </Reveal>

          {/* Credential chips */}
          <motion.ul
            className="mt-11 flex flex-wrap gap-3"
            variants={reduceMotion ? undefined : stagger(0.1, 0.2)}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {CREDENTIALS.map((credential) => (
              <motion.li
                key={credential}
                variants={reduceMotion ? undefined : fadeUp}
                className="rounded-full border border-paper/25 px-5 py-2.5 font-body text-[10px] uppercase tracking-label text-paper/70"
              >
                {credential}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
