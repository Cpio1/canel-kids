"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Palette, Puzzle, UsersRound } from "lucide-react";
import { Cloud } from "../decor/Cloud";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Reveal } from "../decor/Reveal";
import { Shapes } from "../decor/Shapes";
import { Sparkles } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { SectionTitle } from "../ui/SectionTitle";
import { useLang } from "@/i18n/LanguageProvider";

const DIRS = [
  { Icon: HeartHandshake, bg: "#FFE6F0", ring: "#FF91B8", icon: "#F0699C", blob: "shape-drop", shift: "lg:translate-y-0", rot: -3 },
  { Icon: Puzzle, bg: "#FFF7D9", ring: "#FFE58F", icon: "#E8AE10", blob: "shape-arch", shift: "lg:translate-y-8", rot: 2 },
  { Icon: Palette, bg: "#EFE8FD", ring: "#BDA2F5", icon: "#8F6EE0", blob: "blob-2", shift: "lg:-translate-y-2", rot: 3 },
  { Icon: UsersRound, bg: "#FFF0E6", ring: "#FFD3B6", icon: "#FF8A4C", blob: "shape-egg", shift: "lg:translate-y-6", rot: -2 },
];

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="screen relative flex items-center overflow-hidden bg-mint-soft py-[clamp(3rem,7vh,5rem)]">
      <div aria-hidden className="dots-bg pointer-events-none absolute inset-0 opacity-50" />
      <Sparkles
        items={[
          { x: "48%", y: "8%", s: 16, c: "#FF91B8" },
          { x: "92%", y: "18%", s: 20, c: "#BDA2F5" },
          { x: "6%", y: "88%", s: 14, c: "#FFD447" },
        ]}
      />
      <Shapes
        items={[
          { kind: "halfsun", color: "#FFE58F", x: "3%", y: "7%", size: 92, opacity: 0.6, desktopOnly: true },
          { kind: "drop", color: "#BDA2F5", right: "3%", bottom: "16%", size: 40, rotate: 18, opacity: 0.35 },
          { kind: "ring", color: "#4FBF97", x: "40%", bottom: "6%", size: 80, opacity: 0.35, desktopOnly: true },
        ]}
      />
      <Float className="absolute right-[4%] top-[6%] hidden w-[120px] opacity-90 md:block" duration={9}>
        <Cloud className="w-full" />
      </Float>

      <div className="relative z-20 mx-auto grid w-full max-w-[1320px] items-center gap-[clamp(1.5rem,4vw,4rem)] px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        {/* Illustration: fairy house on a cloud island */}
        <Reveal scale={0.9} className="relative order-2 mx-auto aspect-square w-full max-w-[min(88vw,34svh)] sm:max-w-[min(70vw,44svh)] lg:order-1 lg:max-w-[min(100%,calc(100dvh-var(--header-h)-9rem))]">
          <div aria-hidden className="absolute inset-[4%_1%_5%_1%] drop-shadow-[0_14px_18px_rgba(143,110,224,0.18)]">
            <div className="mask-cloud h-full w-full bg-gradient-to-br from-white via-pink-soft to-lilac-soft" />
          </div>
          <div aria-hidden className="blob-1 absolute inset-[13%] border-4 border-dashed border-white/80" />
          <Float className="absolute left-[-4%] top-[6%] w-[34%]" duration={10} distance={8}>
            <Cloud className="w-full" />
          </Float>
          <Float className="absolute right-[-6%] top-[30%] w-[28%]" duration={12} delay={1.5} distance={10}>
            <Cloud className="w-full" tint="#FFF7FB" />
          </Float>
          <div aria-hidden className="absolute bottom-[8%] left-[12%] h-[12%] w-[76%] rounded-[50%] bg-mint/80" />
          <Illo name="stump-house" className="absolute bottom-[12%] left-[18%] w-[64%] drop-shadow-[0_14px_14px_rgba(73,54,93,0.18)]" />
          <Float kind="sway" className="absolute bottom-[6%] left-[2%] w-[24%]" duration={7}>
            <Illo name="bear" className="w-full" />
          </Float>
          <Float className="absolute right-[6%] top-[10%] w-[20%]" duration={6} distance={16} rotate={-8}>
            <Illo name="butterfly" className="w-full" />
          </Float>
          <Float kind="sway" className="absolute bottom-[8%] right-[4%] w-[16%]" duration={8} delay={0.8}>
            <Illo name="balloons-2" className="w-full" />
          </Float>
        </Reveal>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="pill-wobbly inline-block bg-white px-4 py-1.5 text-sm font-extrabold text-mint-deep ring-2 ring-mint">{t.about.eyebrow}</span>
          </Reveal>
          <SectionTitle className="mt-3" color="#4FBF97">
            {t.about.title}
          </SectionTitle>
          <Reveal delay={0.1}>
            <p className="relative mt-[clamp(1rem,2.6vh,1.6rem)] max-w-[40rem] text-[clamp(1rem,0.9rem+0.45vw,1.3rem)] font-semibold leading-relaxed text-plum">
              {t.about.text}
            </p>
          </Reveal>

          {/* Directions — candy bubbles on a dotted path */}
          <div className="relative mt-[clamp(1.4rem,4vh,2.6rem)]">
            <svg aria-hidden viewBox="0 0 600 120" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 hidden h-24 w-full -translate-y-1/2 lg:block">
              <path d="M10 60 C 120 0, 180 120, 300 60 S 480 0, 590 60" fill="none" stroke="#FF91B8" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
            </svg>
            <ul className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {t.about.directions.map((label, i) => {
                const d = DIRS[i];
                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 30, rotate: d.rot * 3 }}
                    whileInView={{ opacity: 1, y: 0, rotate: d.rot }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.1 + i * 0.1 }}
                    whileHover={{ scale: 1.06, rotate: 0 }}
                    className={`${d.blob} ${d.shift} flex flex-col items-center gap-2 px-3 py-4 text-center sm:py-5`}
                    style={{ background: d.bg, boxShadow: `0 6px 0 0 ${d.ring}` }}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-sm sm:h-13 sm:w-13" style={{ color: d.icon }}>
                      <d.Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} />
                    </span>
                    <span className="text-[0.86rem] font-extrabold leading-snug text-plum sm:text-[0.98rem]">{label}</span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <Wave color="#EFE8FD" variant={2} />
    </section>
  );
}
