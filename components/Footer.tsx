"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";

const LINKS = [
  { label: "Hakkında", href: "#hakkinda" },
  { label: "Dersler", href: "#dersler" },
  { label: "Cess", href: "#cess" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export default function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-paper px-5 pb-32 pt-16 sm:px-8 md:pb-20 md:pt-24">
      <div className="mx-auto w-full max-w-[1120px]">
        <InkLine
          variant="divider"
          draw={!reduceMotion}
          strokeWidth={1}
          className="mx-auto w-full max-w-[560px] opacity-25"
        />

        <div className="mt-14 flex flex-col items-center gap-10 md:mt-16 md:flex-row md:items-start md:justify-between md:gap-12">
          {/* Wordmark + line */}
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/logo.png"
              alt="Cessfit"
              width={160}
              height={52}
              className="h-14 w-auto object-contain"
            />
            <p className="mt-5 max-w-[30ch] text-center font-body text-[13px] font-light leading-loose text-taupe md:text-left">
              Serdivan, Sakarya&apos;da birebir Pilates, Yoga ve kişisel
              antrenman atölyesi.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Alt Navigasyon">
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 md:justify-start">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={`${link.label} bölümüne git`}
                    className="group relative block font-body text-[10px] uppercase tracking-label text-taupe transition-colors duration-300 hover:text-ink"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className="flex flex-col items-center gap-2 md:items-end">
            <span className="eyebrow">Randevu</span>
            <a
              href="tel:+905457677414"
              aria-label="Cessfit'i ara: 0545 767 74 14"
              className="font-display text-xl font-light tracking-tight text-ink"
            >
              0545 767 74 14
            </a>
            <a
              href="https://www.instagram.com/cessfitpilates"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cessfit Instagram hesabını ziyaret edin"
              className="font-body text-[13px] font-light text-taupe transition-colors duration-300 hover:text-ink"
            >
              @cessfitpilates
            </a>
          </address>
        </div>

        {/* Baseline */}
        <div className="mt-14 flex flex-col items-center gap-3 border-t border-ink/10 pt-8 md:flex-row md:justify-between">
          <p className="font-body text-[11px] font-light tracking-wide text-taupe">
            © {new Date().getFullYear()} Cessfit · Serdivan / Sakarya
          </p>
          <p className="flex items-center gap-2.5 font-body text-[10px] uppercase tracking-label text-taupe">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sage" />
            Tüm hakları saklıdır
          </p>
        </div>
      </div>
    </footer>
  );
}
