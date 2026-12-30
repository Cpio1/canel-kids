"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { LANGS, NAV_IDS, type NavId } from "@/i18n/translations";
import { Illo } from "./decor/Illo";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { Logo } from "./ui/Logo";

const NAV_COLORS: Record<NavId, string> = {
  about: "#4FBF97",
  groups: "#9F7EEA",
  food: "#FF9F68",
  gallery: "#FF7EAC",
  parents: "#8F6EE0",
  docs: "#E8AE10",
  contacts: "#4FBF97",
};

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.header.language} className={`relative flex rounded-full bg-lilac-soft p-1 ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`relative z-10 min-h-9 min-w-11 rounded-full px-3 text-sm font-extrabold transition-colors ${lang === l.code ? "text-white" : "text-plum-soft hover:text-plum"}`}
        >
          {lang === l.code && (
            <motion.span
              layoutId={`lang-pill-${className.includes("mobile") ? "m" : "d"}`}
              className="absolute inset-0 -z-10 rounded-full bg-lilac-deep shadow-[0_3px_0_0_#6f50c0]"
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
          )}
          {l.label}
        </button>
      ))}
    </div>
  );
}

function scrollToTop(e: React.MouseEvent) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

export function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<NavId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const els = NAV_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id as NavId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative flex h-[var(--header-h)] items-center border-b transition-all duration-300 ${
          scrolled || open ? "border-pink/25 bg-cream/80 shadow-[0_8px_30px_-18px_rgba(73,54,93,0.45)] backdrop-blur-xl" : "border-transparent bg-cream/55 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1320px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#top" onClick={(e) => { setOpen(false); scrollToTop(e); }} aria-label={t.header.logoHome} className="hover-wiggle shrink-0 rounded-2xl">
            <Logo className="text-[1.9rem] lg:text-[2.2rem]" />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1.5">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group relative block whitespace-nowrap rounded-full px-2 py-2 text-[0.88rem] font-bold text-plum transition-colors hover:text-plum xl:px-3.5 xl:text-[0.95rem]"
                  >
                    <span
                      className={`absolute inset-0 -z-10 scale-75 rounded-full opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 ${active === id ? "scale-100 opacity-100" : ""}`}
                      style={{ backgroundColor: `${NAV_COLORS[id]}26` }}
                    />
                    {t.nav[id]}
                    <span
                      className={`absolute bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full transition-all ${active === id ? "opacity-100" : "opacity-0"}`}
                      style={{ backgroundColor: NAV_COLORS[id] }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <LangSwitch className="hidden sm:flex" />
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.header.whatsapp}
              className="hidden min-h-10 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-extrabold text-white shadow-[0_4px_0_0_#159a49] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 md:inline-flex lg:px-2.5 xl:px-4"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="lg:hidden xl:inline">{t.header.whatsapp}</span>
            </a>

            {/* Burger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.header.closeMenu : t.header.openMenu}
              className="relative grid h-11 w-11 place-items-center rounded-2xl bg-pink text-white shadow-[0_4px_0_0_#e0709a] transition-transform active:translate-y-0.5 lg:hidden"
            >
              <span className="relative block h-4 w-5">
                <motion.span className="absolute left-0 top-0 h-[3px] w-5 rounded-full bg-white" animate={open ? { top: 6.5, rotate: 45 } : { top: 0, rotate: 0 }} />
                <motion.span className="absolute left-0 top-[6.5px] h-[3px] w-5 rounded-full bg-white" animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} />
                <motion.span className="absolute left-0 top-[13px] h-[3px] w-5 rounded-full bg-white" animate={open ? { top: 6.5, rotate: -45 } : { top: 13, rotate: 0 }} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 top-[var(--header-h)] bg-plum/25 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              className="absolute inset-x-3 top-[calc(var(--header-h)+8px)] max-h-[calc(100dvh-var(--header-h)-20px)] overflow-y-auto rounded-[2rem] bg-cream p-5 shadow-soft ring-4 ring-pink/30 lg:hidden"
              initial={{ opacity: 0, y: -24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            >
              <div aria-hidden className="dots-bg pointer-events-none absolute inset-0 rounded-[2rem] opacity-60" />
              <Illo name="balloons-2" className="pointer-events-none absolute right-3 top-3 w-11 rotate-6 opacity-90" />
              <Illo name="bunny" className="pointer-events-none absolute bottom-24 right-4 w-16" />
              <nav aria-label="Mobile" className="relative">
                <ul className="flex flex-col gap-1.5 pr-16">
                  {NAV_IDS.map((id, i) => (
                    <motion.li key={id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-12 items-center gap-3 rounded-2xl px-3 text-lg font-extrabold text-plum transition-colors active:bg-pink-soft"
                      >
                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: NAV_COLORS[id] }} />
                        {t.nav[id]}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="relative mt-4 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-pink/30 pt-4">
                <LangSwitch className="mobile" />
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 font-extrabold text-white shadow-[0_4px_0_0_#159a49]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.header.whatsapp}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
