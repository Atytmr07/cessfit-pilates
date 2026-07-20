"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import InkLine from "./InkLine";
import { EASE } from "@/lib/motion";

const LINKS = [
  { label: "Hakkında", href: "#hakkinda" },
  { label: "Dersler", href: "#dersler" },
  { label: "Cess", href: "#cess" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
] as const;

const PHONE = "0545 767 74 14";
const PHONE_HREF = "tel:+905457677414";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const reduceMotion = useReducedMotion();

  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pendingHash = useRef<string | null>(null);

  /* ---- Navbar surface state on scroll ---- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- Scroll-spy for the sage active dot ---- */
  useEffect(() => {
    const sections = LINKS.map((l) =>
      document.querySelector<HTMLElement>(l.href)
    ).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* ---- Body scroll lock while the mobile overlay is open ----
     Uses the position:fixed technique so iOS Safari cannot rubber-band
     the page underneath the overlay. Scroll position is restored on close. */
  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const { body } = document;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      // Restore instantly; a pending in-page jump is handled separately below.
      window.scrollTo({ top: scrollY, behavior: "instant" as ScrollBehavior });
    };
  }, [open]);

  /* ---- Close on Escape, and keep focus inside the overlay ---- */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusables?.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /* ---- Auto-close if the viewport grows past the mobile breakpoint ---- */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* ---- Perform a deferred in-page jump after the scroll lock releases ----
     Anchor navigation cannot happen while the body is position:fixed, so the
     target is stashed on click and scrolled to once the lock is torn down. */
  useEffect(() => {
    if (open || !pendingHash.current) return;
    const hash = pendingHash.current;
    pendingHash.current = null;

    const frame = requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      history.replaceState(null, "", hash);
    });
    return () => cancelAnimationFrame(frame);
  }, [open, reduceMotion]);

  const handleMobileNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      pendingHash.current = href;
      setOpen(false);
    },
    []
  );

  return (
    <>
      <nav
        aria-label="Ana Navigasyon"
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-500 ease-in-out ${
          scrolled && !open
            ? "border-b border-ink/10 bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Wordmark */}
          <a
            href="#top"
            aria-label="Cessfit — sayfa başına dön"
            className="relative z-10 -m-2 flex shrink-0 items-center p-2"
          >
            <Image
              src="/logo.png"
              alt="Cessfit"
              width={140}
              height={44}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 md:flex lg:gap-11">
            {LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={`${link.label} bölümüne git`}
                    aria-current={isActive ? "true" : undefined}
                    className="group relative block py-2 font-body text-[11px] uppercase tracking-nav text-ink/80 transition-colors duration-300 hover:text-ink"
                  >
                    {link.label}
                    {/* Fine sage hairline draws in on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-sage transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                    {/* Active dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sage transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <a
            href="#iletisim"
            aria-label="Randevu almak için iletişim bölümüne git"
            className="hidden rounded-full border border-ink px-7 py-3 font-body text-[11px] uppercase tracking-nav text-ink transition-[background-color,color,transform] duration-500 ease-in-out hover:scale-[1.02] hover:bg-ink hover:text-paper md:inline-block"
          >
            Randevu
          </a>

          {/* Mobile toggle — thin stroke, 44px tap target */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            aria-controls="mobil-menu"
            className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="relative block h-[14px] w-[26px]">
              <span
                aria-hidden="true"
                className={`absolute left-0 block h-px w-full bg-ink transition-all duration-500 ease-in-out ${
                  open ? "top-[6px] rotate-45" : "top-0 rotate-0"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 block h-px bg-ink transition-all duration-500 ease-in-out ${
                  open
                    ? "top-[6px] w-full -rotate-45 opacity-100"
                    : "top-[13px] w-2/3 rotate-0 opacity-100"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Full-screen mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobil-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menü"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-30 flex h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain bg-paper md:hidden"
          >
            {/* Faint InkLine motif behind the links */}
            <InkLine
              variant="figure"
              draw={!reduceMotion}
              strokeWidth={1}
              className="pointer-events-none absolute right-[-14%] top-1/2 h-[62%] w-auto -translate-y-1/2 opacity-[0.07]"
            />

            <div className="relative flex min-h-full flex-col justify-between px-8 pb-12 pt-[104px]">
              <ul className="flex flex-col gap-1">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      ease: EASE,
                      delay: reduceMotion ? 0 : 0.14 + i * 0.07,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleMobileNav(e, link.href)}
                      aria-label={`${link.label} bölümüne git`}
                      className="block border-b border-ink/10 py-5 font-display text-[34px] font-light leading-none tracking-tight text-ink"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  ease: EASE,
                  delay: reduceMotion ? 0 : 0.5,
                }}
                className="mt-14 flex flex-col gap-7"
              >
                <a
                  href="#iletisim"
                  onClick={(e) => handleMobileNav(e, "#iletisim")}
                  aria-label="Randevu almak için iletişim bölümüne git"
                  className="rounded-full bg-ink px-8 py-4 text-center font-body text-[11px] uppercase tracking-nav text-paper"
                >
                  Randevu Al
                </a>

                <div className="flex flex-col gap-2">
                  <span className="eyebrow">Telefon</span>
                  <a
                    href={PHONE_HREF}
                    aria-label={`Cessfit'i ara: ${PHONE}`}
                    className="font-display text-2xl font-light tracking-tight text-ink"
                  >
                    {PHONE}
                  </a>
                  <span className="mt-1 font-body text-[13px] leading-relaxed text-taupe">
                    Serdivan / Sakarya · Randevu ile
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
