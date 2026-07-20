"use client";

import { useReducedMotion, motion } from "framer-motion";
import InkLine from "./InkLine";
import Reveal from "./Reveal";
import AtelierImage from "./AtelierImage";
import { headlineReveal, VIEWPORT } from "@/lib/motion";

const PRACTICES = [
  {
    tag: "Reformer & Mat",
    title: "Reformer & Mat Pilates",
    copy: "Kontrollü güç, dik bir duruş ve gerçek esneklik. Her beden farklı çalışır; ilerleme sizin bedeninize göre kurgulanır, adım adım.",
    placeholder: "Reformer alanı",
    motif: "figure" as const,
  },
  {
    tag: "Nefes & Denge",
    title: "Yoga",
    copy: "Nefes, denge ve zihin-beden bütünlüğü. Zorlamadan, kendi sınırınızı tanıyarak ilerlediğiniz sakin bir akış.",
    placeholder: "Yoga alanı",
    motif: "breath" as const,
  },
  {
    tag: "Birebir Program",
    title: "Kişisel Antrenman",
    copy: "Hedefinize göre kurgulanan birebir program. Güçlenmek, form tutmak ya da yeniden hareket etmeye başlamak — plan size göre yazılır.",
    placeholder: "Antrenman alanı",
    motif: "figure" as const,
  },
  {
    tag: "Nazik & Kademeli",
    title: "Yeniden Hareket & Toparlanma Desteği",
    copy: "Sakatlık sonrası döneminizde, uzman eşliğinde nazik ve kademeli hareket çalışması. Doktorunuzun yönlendirmesiyle birlikte ilerleyen, tedavi yerine geçmeyen destekleyici bir program.",
    placeholder: "Stüdyo detayı",
    motif: "arc" as const,
  },
] as const;

export default function Practices() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="dersler"
      aria-labelledby="dersler-baslik"
      className="relative scroll-mt-24 overflow-hidden bg-surface px-5 py-24 sm:px-8 md:py-36"
    >
      {/* Heading */}
      <div className="relative mx-auto w-full max-w-[760px] text-center">
        <InkLine
          variant="arc"
          draw={!reduceMotion}
          strokeWidth={1}
          className="pointer-events-none absolute left-1/2 top-2 w-[125%] max-w-[640px] -translate-x-1/2 opacity-[0.06]"
        />

        <Reveal as="p" className="eyebrow relative">
          Uygulamalar
        </Reveal>

        <motion.h2
          id="dersler-baslik"
          className="relative mt-7 font-display text-[34px] font-light leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-[58px]"
          variants={reduceMotion ? undefined : headlineReveal}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          Atölyede <span className="italic">neler var?</span>
        </motion.h2>

        <Reveal
          as="p"
          delay={0.15}
          className="measure relative mt-8 font-body text-[15px] font-light leading-loose text-taupe sm:text-base"
        >
          Dört çalışma alanı, tek bir yaklaşım: önce bedeninizi tanımak, sonra
          ona göre ilerlemek.
        </Reveal>
      </div>

      {/* Editorial stacked entries */}
      <div className="mx-auto mt-20 w-full max-w-[1120px] md:mt-28">
        {PRACTICES.map((practice, i) => {
          const imageFirst = i % 2 === 1;

          return (
            <article key={practice.title} className="relative">
              {i > 0 && (
                <div className="flex items-center gap-6 py-14 md:py-20">
                  <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
                  <InkLine
                    variant="glyph"
                    draw={!reduceMotion}
                    strokeWidth={1}
                    className="w-[76px] shrink-0 opacity-45"
                  />
                  <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
                </div>
              )}

              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
                {/* Photo */}
                <div
                  className={`md:col-span-5 ${
                    imageFirst ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <AtelierImage
                    alt={`${practice.title} — Cessfit stüdyo görseli`}
                    shape="arch"
                    motif={practice.motif}
                    placeholderLabel={practice.placeholder}
                    className="mx-auto aspect-[4/5] w-full max-w-[300px] md:max-w-none"
                  />
                </div>

                {/* Text */}
                <div
                  className={`md:col-span-7 ${
                    imageFirst ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <Reveal className="text-center md:text-left">
                    <p className="font-body text-[10px] uppercase tracking-label text-sage">
                      {practice.tag}
                    </p>

                    <h3 className="mt-5 font-display text-[28px] font-light leading-[1.15] tracking-tight text-ink sm:text-4xl md:text-[42px]">
                      {practice.title}
                    </h3>

                    <span
                      aria-hidden="true"
                      className="mx-auto mt-6 block h-px w-10 bg-ink/25 md:mx-0"
                    />

                    <p className="mx-auto mt-6 max-w-[46ch] font-body text-[15px] font-light leading-loose text-taupe md:mx-0 sm:text-base">
                      {practice.copy}
                    </p>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Gentle, non-clinical framing note */}
      <Reveal className="mx-auto mt-20 max-w-[52ch] px-2 text-center md:mt-24">
        <p className="font-body text-[12px] font-light leading-loose text-taupe/80">
          Cessfit bir sağlık kuruluşu değildir; çalışmalar tıbbi teşhis ya da
          tedavi yerine geçmez. Bir rahatsızlığınız varsa lütfen önce
          hekiminize danışın.
        </p>
      </Reveal>
    </section>
  );
}
