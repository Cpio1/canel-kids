"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { NAV_IDS } from "@/i18n/translations";
import { Illo } from "./decor/Illo";
import { Sparkles } from "./decor/Sparkles";
import { InstagramIcon, WhatsAppIcon } from "./ui/BrandIcons";
import { Logo } from "./ui/Logo";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-plum pb-28 pt-[clamp(3rem,6vw,5rem)] text-white/90 sm:pb-10">
      {/* scalloped top edge */}
      <div aria-hidden className="absolute inset-x-0 top-0 leading-[0]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="h-[clamp(22px,3.4vw,44px)] w-full">
          <path d="M0 0h1440v20c-40 0-40 28-80 28s-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28-40-28-80-28-40 28-80 28S40 20 0 20z" fill="#E5F8EF" />
        </svg>
      </div>
      <Sparkles
        items={[
          { x: "30%", y: "30%", s: 12, c: "#FFE58F" },
          { x: "70%", y: "20%", s: 14, c: "#FF91B8" },
          { x: "90%", y: "70%", s: 10, c: "#A8E6CF" },
        ]}
      />
      <Illo name="animals-banner" className="absolute -right-4 bottom-2 hidden w-[clamp(160px,16vw,240px)] opacity-90 lg:block" />

      <div className="relative mx-auto grid max-w-[1320px] gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo light className="text-[2.6rem]" />
          <p className="mt-2 font-display font-bold text-pink">{t.footer.tagline}</p>
          <p className="mt-3 max-w-xs text-sm font-semibold text-white/70">{t.contacts.orgName}</p>
          <div className="mt-4 flex gap-2.5">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-whatsapp text-white transition hover:-translate-y-0.5">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-pink text-white transition hover:-translate-y-0.5">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={SITE.phoneHref} aria-label={t.contacts.call} className="grid h-11 w-11 place-items-center rounded-full bg-lilac text-white transition hover:-translate-y-0.5">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label={t.footer.nav}>
          <p className="font-display text-lg font-bold text-sun">{t.footer.nav}</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 md:grid-cols-1">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-block py-1 font-semibold text-white/80 transition hover:translate-x-1 hover:text-pink">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-lg font-bold text-mint">{t.footer.contacts}</p>
          <ul className="mt-3 space-y-2.5 text-sm font-semibold text-white/80">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-pink" />{t.contacts.address}</li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-lilac" /><a href={SITE.phoneHref} className="hover:text-pink">{SITE.phone}</a></li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sun" />{t.contacts.days}, {SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1320px] border-t border-white/15 px-4 pt-5 text-sm text-white/60 sm:px-6 lg:px-8">
        © {year} «Сәнел». {t.footer.rights}
      </div>
    </footer>
  );
}
