"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, MapPinned, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Reveal } from "../decor/Reveal";
import { Shapes } from "../decor/Shapes";
import { Sparkles } from "../decor/Sparkles";
import { InstagramIcon, WhatsAppIcon } from "../ui/BrandIcons";
import { CandyButton } from "../ui/CandyButton";
import { SectionTitle } from "../ui/SectionTitle";
import { SITE } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";

function Row({ icon, color, label, children }: { icon: ReactNode; color: string; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="blob-2 grid h-11 w-11 shrink-0 place-items-center text-white" style={{ backgroundColor: color }}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-extrabold uppercase tracking-wider text-plum-soft/70">{label}</p>
        <div className="text-[clamp(0.95rem,0.9rem+0.25vw,1.1rem)] font-bold leading-snug text-plum">{children}</div>
      </div>
    </li>
  );
}

/** Illustrated (decorative) map. Real location opens in 2GIS by address search. */
function StoryMap() {
  const { t } = useLang();
  return (
    <a
      href={SITE.twoGis}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.contacts.twoGis}: ${t.contacts.address}`}
      className="group relative block h-full min-h-[clamp(300px,44svh,360px)] lg:min-h-0"
      style={{ filter: "drop-shadow(0 8px 0 rgba(73,54,93,0.1)) drop-shadow(0 16px 20px rgba(73,54,93,0.2))" }}
    >
      {/* Scalloped "biscuit" frame around the illustrated map */}
      <span aria-hidden className="mask-scallop absolute inset-0 bg-white" />
      <span className="mask-blob-photo absolute inset-[clamp(16px,2vw,26px)] overflow-hidden bg-[#DDF5EA]">
      <svg aria-hidden viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <rect width="600" height="460" fill="#DDF5EA" />
        <path d="M-20 360 C 120 300, 200 420, 340 350 S 560 280, 640 330" stroke="#BFE6F7" strokeWidth="46" fill="none" strokeLinecap="round" />
        <path d="M-20 360 C 120 300, 200 420, 340 350 S 560 280, 640 330" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="4" strokeDasharray="10 16" fill="none" />
        <path d="M60 -10 C 90 120, 40 220, 150 300 S 260 470, 250 480" stroke="#FFF9F3" strokeWidth="26" fill="none" strokeLinecap="round" />
        <path d="M-10 150 C 150 170, 300 110, 420 170 S 560 210, 620 180" stroke="#FFF9F3" strokeWidth="30" fill="none" strokeLinecap="round" />
        <path d="M420 170 C 430 260, 380 330, 470 470" stroke="#FFF9F3" strokeWidth="20" fill="none" strokeLinecap="round" />
        <path d="M-10 150 C 150 170, 300 110, 420 170 S 560 210, 620 180" stroke="#FFD3B6" strokeWidth="3" strokeDasharray="12 12" fill="none" />
        {[
          [120, 60, "#FFC4D9"],
          [500, 80, "#D9C9FA"],
          [520, 260, "#FFE58F"],
          [210, 230, "#FFD3B6"],
          [300, 420, "#BDF0DC"],
        ].map(([x, y, c], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${i * 25 - 40} 27 20)`}
            d="M6 8C16-4 40-3 50 8s6 30-10 35S8 44 2 32 0 15 6 8z"
            fill={c as string}
          />
        ))}
      </svg>

      <Float kind="sway" className="absolute left-[17%] top-[15%] w-[11%]" duration={8}>
        <Illo name="tree" className="w-full" />
      </Float>
      <Float kind="sway" className="absolute bottom-[10%] right-[11%] w-[10%]" duration={9} delay={1}>
        <Illo name="tree-2" className="w-full" />
      </Float>
      <Float kind="sway" className="absolute right-[16%] top-[15%] w-[12%]" duration={7}>
        <Illo name="elephant-blue" className="w-full" />
      </Float>

      {/* Pin */}
      <div className="absolute left-1/2 top-[47%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <motion.span
          className="relative mb-2 whitespace-nowrap rounded-full bg-plum px-4 py-1.5 text-sm font-extrabold text-white shadow-soft"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {t.contacts.mapCaption}
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-plum" />
        </motion.span>
        <div className="relative">
          <span aria-hidden className="anim-pulse-ring absolute inset-[-12%] rounded-full bg-pink/50" />
          <span className="relative grid h-[clamp(84px,10vw,120px)] w-[clamp(84px,10vw,120px)] place-items-center rounded-full bg-white p-2 shadow-soft ring-4 ring-pink transition-transform duration-300 group-hover:scale-110">
            <Illo name="candy-house" className="w-[86%]" />
          </span>
        </div>
        <span className="mt-2 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-plum-soft">{t.contacts.mapVillage}</span>
      </div>

      <span className="absolute bottom-[9%] left-[11%] inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs sm:bottom-[12%] sm:left-[13%] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm font-extrabold text-plum shadow-[0_4px_0_0_#A8E6CF] transition-transform group-hover:-translate-y-0.5">
        <MapPinned className="h-4.5 w-4.5 text-mint-deep" /> 2GIS
      </span>
      </span>
    </a>
  );
}

export function Contacts() {
  const { t } = useLang();
  return (
    <section id="contacts" className="screen relative flex items-center overflow-hidden bg-mint-soft pb-[clamp(3rem,6vh,4.5rem)] pt-[clamp(2.5rem,6vh,4.5rem)]">
      <Sparkles
        items={[
          { x: "4%", y: "10%", s: 16, c: "#FF91B8" },
          { x: "50%", y: "4%", s: 14, c: "#FFD447" },
          { x: "96%", y: "40%", s: 18, c: "#BDA2F5" },
        ]}
      />
      <Shapes
        items={[
          { kind: "halfsun", color: "#FFD3B6", right: "3%", y: "4%", size: 96, opacity: 0.55, desktopOnly: true },
          { kind: "heart", color: "#FFC4D9", x: "40%", y: "8%", size: 34, rotate: -10, opacity: 0.55, desktopOnly: true },
          { kind: "dots", color: "#A8E6CF", x: "2%", y: "38%", size: 60, opacity: 0.7 },
        ]}
      />
      <Float kind="sway" className="absolute bottom-[8%] left-[1%] hidden w-[clamp(60px,5vw,90px)] xl:block" duration={8}>
        <Illo name="balloons" className="w-full" />
      </Float>

      <div className="relative z-20 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionTitle color="#4FBF97" sub={t.contacts.subtitle}>
          {t.contacts.title}
        </SectionTitle>

        <div className="mt-[clamp(1rem,3vh,2rem)] grid gap-[clamp(1rem,2.5vw,2.5rem)] lg:grid-cols-[1fr_1.05fr]">
          <Reveal className="relative">
            <div className="relative rounded-[3rem_2rem_3.4rem_2.2rem/2.4rem_3rem_2rem_3.2rem] bg-white p-[clamp(1.1rem,2.4vw,2rem)] pt-[clamp(1.6rem,3vw,2.4rem)] shadow-candy">
              {/* Bunting: little colourful flags along the top edge */}
              <svg aria-hidden viewBox="0 0 220 26" className="pointer-events-none absolute left-[8%] top-1.5 h-[clamp(14px,1.6vw,20px)] w-[clamp(150px,40%,240px)]">
                <path d="M2 4 Q110 16 218 4" fill="none" stroke="#E8DCEF" strokeWidth="2" />
                {["#FF91B8", "#FFE58F", "#A8E6CF", "#BDA2F5", "#FFD3B6", "#FF91B8", "#FFE58F"].map((c, i) => {
                  const x = 14 + i * 30;
                  const y = 4 + 12 * (1 - ((x - 110) / 108) ** 2);
                  return <path key={i} d={`M${x - 9} ${y} L${x + 9} ${y} L${x} ${y + 14}Z`} fill={c} />;
                })}
              </svg>
              <Illo name="kids-stick" className="absolute bottom-[calc(100%-0.75rem)] right-4 hidden h-[clamp(3rem,5vw,4.25rem)] w-auto sm:block" />
              <p className="pill-wobbly inline-block bg-pink-soft px-4 py-2 font-display text-[clamp(1rem,0.9rem+0.5vw,1.3rem)] font-bold text-plum">{t.contacts.orgName}</p>
              <ul className="mt-[clamp(1rem,2.4vh,1.5rem)] space-y-[clamp(0.7rem,1.8vh,1.1rem)]">
                <Row icon={<MapPin className="h-5 w-5" />} color="#FF91B8" label={t.contacts.addressLabel}>
                  {t.contacts.address}
                </Row>
                <Row icon={<Phone className="h-5 w-5" />} color="#8F6EE0" label={t.contacts.phoneLabel}>
                  <a href={SITE.phoneHref} className="underline decoration-lilac decoration-2 underline-offset-4 hover:text-lilac-deep">
                    {SITE.phone}
                  </a>
                </Row>
                <Row icon={<Clock className="h-5 w-5" />} color="#FF9F68" label={t.contacts.scheduleLabel}>
                  {t.contacts.days}
                  <span className="ml-2 inline-block rounded-full bg-sun px-2.5 py-0.5 text-[0.9em]">{SITE.hours}</span>
                </Row>
                <Row icon={<InstagramIcon className="h-5 w-5" />} color="#4FBF97" label="Instagram">
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="underline decoration-mint-deep decoration-2 underline-offset-4 hover:text-mint-deep">
                    {SITE.instagramHandle}
                  </a>
                </Row>
              </ul>

              <div className="mt-[clamp(1.1rem,2.6vh,1.6rem)] grid grid-cols-2 gap-2.5 sm:gap-3">
                <CandyButton href={SITE.whatsapp} external tone="whatsapp" size="sm" className="sm:min-h-12 sm:text-[0.95rem]" icon={<WhatsAppIcon className="h-5 w-5" />}>
                  {t.contacts.whatsapp}
                </CandyButton>
                <CandyButton href={SITE.phoneHref} tone="lilac" size="sm" className="sm:min-h-12 sm:text-[0.95rem]" icon={<Phone className="h-5 w-5" />}>
                  {t.contacts.call}
                </CandyButton>
                <CandyButton href={SITE.instagram} external tone="pink" size="sm" className="sm:min-h-12 sm:text-[0.95rem]" icon={<InstagramIcon className="h-5 w-5" />}>
                  {t.contacts.instagram}
                </CandyButton>
                <CandyButton href={SITE.twoGis} external tone="mint" size="sm" className="sm:min-h-12 sm:text-[0.95rem]" icon={<MapPinned className="h-5 w-5" />}>
                  {t.contacts.twoGis}
                </CandyButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative min-h-[clamp(300px,44svh,360px)] lg:min-h-[clamp(220px,32svh,320px)]">
            <StoryMap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
