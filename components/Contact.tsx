"use client";

import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { useReducedMotion, motion } from "framer-motion";
import InkLine from "./InkLine";
import Reveal from "./Reveal";
import { headlineReveal, VIEWPORT } from "@/lib/motion";

const ADDRESS =
  "Kaya 2 İş Merkezi, Kemalpaşa, 105. Sokak No:3, İç Kapı No:201, 54050 Serdivan/Sakarya";

/* Query the plain address — including the business name yields an area view
   with no pin, since the studio is inside an office block. */
const MAPS_QUERY = encodeURIComponent(ADDRESS);
const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&hl=tr&z=16&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-baslik"
      className="relative scroll-mt-24 overflow-hidden bg-paper px-5 py-24 sm:px-8 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        {/* Heading */}
        <div className="text-center">
          <Reveal as="p" className="eyebrow">
            Randevu ile Çalışıyoruz
          </Reveal>

          <motion.h2
            id="iletisim-baslik"
            className="mt-7 font-display text-[34px] font-light leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-[58px]"
            variants={reduceMotion ? undefined : headlineReveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT}
          >
            Bir <span className="italic">başlangıç</span> yapalım.
          </motion.h2>

          <Reveal
            as="p"
            delay={0.15}
            className="measure mt-8 font-body text-[15px] font-light leading-loose text-taupe sm:text-base"
          >
            Ders saatleri kişiye özel ayarlandığı için önce kısa bir görüşme
            yapıyoruz. Arayın; hedefinizi konuşalım, size uygun saati birlikte
            belirleyelim.
          </Reveal>

          <InkLine
            variant="divider"
            draw={!reduceMotion}
            strokeWidth={1}
            className="mx-auto mt-12 w-full max-w-[420px] opacity-30"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:gap-16">
          {/* Contact block */}
          <div className="md:col-span-5">
            <Reveal>
              <address className="flex flex-col">
                {/* Phone — the primary action */}
                <a
                  href="tel:+905457677414"
                  aria-label="Cessfit'i telefonla arayın: 0545 767 74 14"
                  className="group flex items-start gap-5 border-b border-ink/15 pb-7"
                >
                  <Phone
                    aria-hidden="true"
                    strokeWidth={1}
                    className="mt-1.5 h-5 w-5 shrink-0 text-ink/60"
                  />
                  <span className="flex flex-col">
                    <span className="eyebrow">Telefon</span>
                    <span className="mt-2 font-display text-[26px] font-light leading-tight tracking-tight text-ink sm:text-3xl">
                      0545 767 74 14
                    </span>
                    <span className="relative mt-1 inline-block w-fit">
                      <span className="font-body text-[13px] font-light text-taupe">
                        Randevu için arayın
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-500 ease-out group-hover:scale-x-100"
                      />
                    </span>
                  </span>
                </a>

                {/* Address */}
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Stüdyo adresini Google Haritalar'da açın"
                  className="group flex items-start gap-5 border-b border-ink/15 py-7"
                >
                  <MapPin
                    aria-hidden="true"
                    strokeWidth={1}
                    className="mt-1 h-5 w-5 shrink-0 text-ink/60"
                  />
                  <span className="flex flex-col">
                    <span className="eyebrow">Adres</span>
                    <span className="mt-2.5 max-w-[34ch] font-body text-[15px] font-light leading-loose text-ink/85">
                      Kaya 2 İş Merkezi, Kemalpaşa,
                      <br />
                      105. Sokak No:3, İç Kapı No:201
                      <br />
                      54050 Serdivan / Sakarya
                    </span>
                  </span>
                </a>

                {/* Hours */}
                <div className="flex items-start gap-5 border-b border-ink/15 py-7">
                  <Clock
                    aria-hidden="true"
                    strokeWidth={1}
                    className="mt-1 h-5 w-5 shrink-0 text-ink/60"
                  />
                  <span className="flex flex-col">
                    <span className="eyebrow">Çalışma Saatleri</span>
                    <span className="mt-2.5 font-body text-[15px] font-light leading-loose text-ink/85">
                      22:00&apos;a kadar
                    </span>
                    <span className="font-body text-[13px] font-light text-taupe">
                      Randevu ile
                    </span>
                  </span>
                </div>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/cessfitpilates"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cessfit Instagram hesabını ziyaret edin"
                  className="group flex items-start gap-5 py-7"
                >
                  <Instagram
                    aria-hidden="true"
                    strokeWidth={1}
                    className="mt-1 h-5 w-5 shrink-0 text-ink/60"
                  />
                  <span className="flex flex-col">
                    {/* Pre-uppercased — lang="tr" would render this İNSTAGRAM */}
                    <span className="eyebrow">INSTAGRAM</span>
                    <span className="relative mt-2.5 inline-block w-fit font-body text-[15px] font-light text-ink/85">
                      @cessfitpilates
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-500 ease-out group-hover:scale-x-100"
                      />
                    </span>
                  </span>
                </a>
              </address>

              {/* Primary CTA */}
              <a
                href="tel:+905457677414"
                aria-label="Hemen arayarak randevu alın"
                className="mt-4 inline-block w-full rounded-full bg-ink px-10 py-4 text-center font-body text-[11px] uppercase tracking-nav text-paper transition-[background-color,color,transform,box-shadow] duration-500 ease-in-out hover:scale-[1.02] hover:bg-transparent hover:text-ink hover:shadow-[inset_0_0_0_1px_#1A1712] sm:w-auto"
              >
                Randevu Al
              </a>
            </Reveal>
          </div>

          {/* Map */}
          <div className="md:col-span-7">
            <Reveal delay={0.1} className="h-full">
              <div className="relative h-[340px] w-full overflow-hidden rounded-[28px] border border-ink/15 bg-greige sm:h-[440px] md:h-full md:min-h-[520px]">
                <iframe
                  src={MAPS_EMBED}
                  title="Cessfit stüdyo konumu — Serdivan, Sakarya"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                  /* Warm, low-saturation filter so the map sits inside the
                     paper palette instead of fighting it. */
                  style={{
                    filter:
                      "sepia(0.22) saturate(0.68) contrast(0.95) brightness(1.02)",
                  }}
                />
                {/* Warm cream veil to marry the map to the canvas */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-paper/10 mix-blend-multiply"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
