"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Persistent, quiet contact affordance for mobile.
 * The studio is appointment-only, so calling is the single conversion path —
 * it stays one thumb-reach away once the visitor is past the hero.
 * Sits below the mobile menu overlay (z-30) so it never fights it.
 */
export default function MobileCallBar() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduceMotion ? false : { y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-20 border-t border-ink/10 bg-paper/90 backdrop-blur-md md:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <a
              href="tel:+905457677414"
              aria-label="Cessfit'i ara: 0545 767 74 14"
              className="flex flex-1 items-center justify-center gap-2.5 rounded-full border border-ink/25 py-3.5 font-body text-[11px] uppercase tracking-nav text-ink"
            >
              <Phone aria-hidden="true" strokeWidth={1.2} className="h-4 w-4" />
              Ara
            </a>
            <a
              href="#iletisim"
              aria-label="Randevu almak için iletişim bölümüne git"
              className="flex-1 rounded-full bg-ink py-3.5 text-center font-body text-[11px] uppercase tracking-nav text-paper"
            >
              Randevu
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
