"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { SparkStar } from "./decor/Sparkles";
import { WhatsAppIcon } from "./ui/BrandIcons";

function isCompact() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
}

/** Candy-style floating WhatsApp button (bottom-right). */
export function FloatingWhatsApp() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [contactsInView, setContactsInView] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);

  // On phones/tablets the contacts section already has a WhatsApp button —
  // hide the floating one there so it never covers the contact buttons.
  useEffect(() => {
    const el = document.getElementById("contacts");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setContactsInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      // Phones: hide while reading (scrolling down) so it never covers content; return on scroll up.
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) {
        setScrollingDown(y > lastY);
        lastY = y;
      }
      setVisible(window.scrollY > window.innerHeight * 0.5);
      const doc = document.documentElement;
      setNearFooter(window.scrollY + window.innerHeight > doc.scrollHeight - 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && !((contactsInView || scrollingDown) && isCompact()) && (
        <motion.a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.whatsapp}
          title={t.floating.whatsapp}
          initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
          animate={{ opacity: 1, scale: nearFooter ? 0.85 : 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.4 }}
          whileHover={{ scale: 1.1, rotate: -6 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.9rem,env(safe-area-inset-right))] z-40 sm:bottom-6 sm:right-6"
        >
          <span aria-hidden className="anim-pulse-ring absolute inset-0 rounded-full bg-whatsapp/50" />
          <span aria-hidden className="anim-pulse-ring absolute inset-0 rounded-full bg-pink/40" style={{ animationDelay: "1.2s" }} />
          <span className="relative grid h-14 w-14 place-items-center rounded-[46%_54%_50%_50%/55%_50%_50%_45%] bg-gradient-to-br from-[#4BE38A] to-[#1FB85A] text-white shadow-[0_6px_0_0_#159a49,0_14px_28px_-8px_rgba(21,154,73,0.6)] ring-4 ring-white sm:h-16 sm:w-16">
            <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
          </span>
          <span aria-hidden className="anim-twinkle absolute -left-2 -top-1 h-4 w-4"><SparkStar color="#FFD447" /></span>
          <span aria-hidden className="anim-twinkle absolute -right-1 top-[-10px] h-3 w-3" style={{ animationDelay: "0.8s" }}><SparkStar color="#FF91B8" /></span>
          <span aria-hidden className="anim-twinkle absolute -bottom-1 -left-3 h-3 w-3" style={{ animationDelay: "1.5s" }}><SparkStar color="#BDA2F5" /></span>
          <span className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-extrabold text-plum opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100 md:block">
            {t.floating.whatsapp}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
