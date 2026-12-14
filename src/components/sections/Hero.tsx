"use client";

import { motion } from "framer-motion";
import { MessageCircleHeart, Sparkles as SparkIcon } from "lucide-react";
import { Cloud, DriftingClouds } from "../decor/Cloud";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Shapes } from "../decor/Shapes";
import { Sparkles } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { CandyButton } from "../ui/CandyButton";
import { useLang } from "@/i18n/LanguageProvider";

const STAT_STYLES = [
  { bg: "bg-pink", shadow: "#e0709a", blob: "blob-1", rot: "-rotate-3" },
  { bg: "bg-lilac", shadow: "#9f84dc", blob: "blob-2", rot: "rotate-2" },
  { bg: "bg-mint", shadow: "#7fcfb2", blob: "blob-3", rot: "-rotate-2" },
  { bg: "bg-sun", shadow: "#e9c552", blob: "blob-4", rot: "rotate-3" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLang();
  const lines = [t.hero.titleTop, t.hero.titleBottom];

  return (
    <section
      id="top"
      className="screen relative flex items-center overflow-hidden bg-[radial-gradient(120%_90%_at_80%_10%,#FFE6F0_0%,#FFF4EC_45%,#FFF9F3_75%)] pt-[var(--header-h)]"
      style={{ minHeight: "100svh" }}
    >
      {/* Background layers */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-lilac/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-10 bottom-10 h-80 w-80 rounded-full bg-mint/30 blur-3xl" />
      <DriftingClouds count={3} top={["14%", "34%", "6%"]} />
      <Shapes
        items={[
          { kind: "flower", color: "#FFC4D9", x: "-1.5rem", bottom: "14%", size: 96, rotate: 12, opacity: 0.45, desktopOnly: true },
          { kind: "squiggle", color: "#BDA2F5", x: "38%", y: "calc(var(--header-h) + 1.2rem)", size: 90, opacity: 0.5, desktopOnly: true },
          { kind: "dots", color: "#FFD3B6", right: "2%", bottom: "12%", size: 70, opacity: 0.7 },
          { kind: "heart", color: "#FF91B8", x: "46%", bottom: "16%", size: 34, rotate: -14, opacity: 0.45, desktopOnly: true },
        ]}
      />
      <Sparkles
        items={[
          { x: "6%", y: "20%", s: 18, c: "#FF91B8" },
          { x: "44%", y: "14%", s: 14, c: "#BDA2F5" },
          { x: "40%", y: "78%", s: 20, c: "#FFD447" },
          { x: "3%", y: "70%", s: 12, c: "#A8E6CF" },
          { x: "93%", y: "60%", s: 16, c: "#FF91B8" },
        ]}
      />

      <div className="relative z-20 mx-auto grid w-full max-w-[1320px] items-center gap-4 px-4 pb-14 pt-4 sm:px-6 lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:px-8 lg:pb-[clamp(3rem,7vh,5rem)] lg:pt-[clamp(0.5rem,2vh,2rem)]">
        {/* Text */}
        <div className="relative max-w-[620px]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="pill-wobbly inline-flex items-center gap-2 bg-white/85 px-4 py-2 text-sm font-extrabold text-pink-deep shadow-[0_4px_0_0_rgba(255,145,184,0.35)] ring-2 ring-pink/30 sm:text-base"
          >
            <SparkIcon className="h-4 w-4 text-sun" fill="#FFD447" strokeWidth={1.5} />
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            key={t.htmlLang}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-[clamp(0.8rem,2vh,1.4rem)] font-display font-bold leading-[1.02] text-plum"
          >
            {lines.map((line, i) => {
              const isName = line.includes("Сәнел");
              return (
                <span
                  key={i}
                  className={`block ${
                    isName
                      ? "bg-gradient-to-r from-pink-deep via-[#C77DDB] to-lilac-deep bg-clip-text py-1 text-[clamp(3rem,1.6rem+5.4vw,6.2rem)] text-transparent drop-shadow-[0_4px_0_rgba(255,255,255,0.9)]"
                      : "text-[clamp(1.7rem,1.05rem+2.4vw,3.15rem)]"
                  }`}
                >
                  {line}
                </span>
              );
            })}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className="mt-[clamp(0.7rem,2vh,1.3rem)] max-w-[34rem] text-[clamp(1rem,0.92rem+0.35vw,1.22rem)] font-semibold leading-relaxed text-plum-soft"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease }}
            className="mt-[clamp(1rem,3vh,1.8rem)] flex flex-wrap gap-3"
          >
            <CandyButton href="#contacts" tone="pink" size="lg" stripes icon={<MessageCircleHeart className="h-5 w-5" />}>
              {t.hero.ctaContact}
            </CandyButton>
            <CandyButton href="#about" tone="white" size="lg" className="ring-2 ring-lilac/50">
              {t.hero.ctaAbout}
            </CandyButton>
          </motion.div>

          {/* Info candies */}
          <ul className="mt-[clamp(1.2rem,3.4vh,2.2rem)] grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            {t.hero.stats.map((s, i) => {
              const st = STAT_STYLES[i];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.4 + i * 0.09 }}
                  whileHover={{ y: -6, rotate: i % 2 ? 4 : -4 }}
                  className={`${st.bg} ${st.blob} ${st.rot} relative flex min-h-[4.6rem] flex-col items-center justify-center px-1.5 py-2 text-center text-plum sm:min-h-0 sm:min-w-[7.2rem] sm:px-4 sm:py-3`}
                  style={{ boxShadow: `0 5px 0 0 ${st.shadow}` }}
                >
                  <span className="font-display text-[clamp(1.05rem,0.8rem+1.1vw,1.6rem)] font-bold leading-none">{s.big}</span>
                  <span className="mt-1 text-[0.68rem] font-extrabold leading-tight sm:text-[0.82rem]">{s.small}</span>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Fairy-tale candy land composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="relative mx-auto aspect-[1/0.92] w-full max-w-[min(100%,44svh)] sm:max-w-[min(100%,52svh)] lg:max-w-[min(100%,calc(100dvh-var(--header-h)-6rem))]"
          aria-hidden
        >
          {/* Scalloped sun-disc backdrop + dotted orbit */}
          <div className="mask-sun absolute inset-[-3%_-1%_8%_-1%] bg-gradient-to-br from-[#FFEFB0] via-[#FFF6F0] to-[#FFD0E2] opacity-80" />
          <div className="absolute inset-[3%_5%_14%_5%] rounded-[50%] border-[3px] border-dashed border-white/90" />
          {/* Hill */}
          <div className="absolute inset-x-[2%] bottom-[2%] h-[30%] rounded-[50%_50%_44%_56%/70%_70%_30%_30%] bg-gradient-to-b from-mint to-[#8fdcc0]" />
          <div className="absolute bottom-[1%] left-[30%] h-[16%] w-[66%] rounded-[50%] bg-[#93dfc3]" />
          {/* Rainbow & sun */}
          <Illo name="rainbow" priority className="absolute left-[6%] top-[2%] w-[86%] opacity-95" />
          <Float className="absolute right-[0%] top-[-2%] w-[19%]" duration={9} distance={8}>
            <Illo name="sun" priority className="w-full" />
          </Float>
          {/* Trees */}
          <Float kind="sway" className="absolute bottom-[18%] left-[0%] w-[22%]" duration={8}>
            <Illo name="tree" priority className="w-full" />
          </Float>
          <Float kind="sway" className="absolute bottom-[20%] right-[1%] w-[14%]" duration={9} delay={1.2}>
            <Illo name="tree-2" priority className="w-full" />
          </Float>
          {/* Candy house */}
          <div className="absolute bottom-[12%] left-[22%] w-[54%] drop-shadow-[0_18px_18px_rgba(73,54,93,0.18)]">
            <Illo name="candy-house" priority className="w-full" />
          </div>
          {/* Lollipops */}
          <Float kind="sway" className="absolute bottom-[10%] left-[17%] w-[7%]" duration={6}>
            <Illo name="lollipop" priority className="w-full" />
          </Float>
          <Float kind="sway" className="absolute bottom-[13%] right-[16%] w-[6%]" duration={7} delay={0.6}>
            <Illo name="lollipop-2" priority className="w-full" />
          </Float>
          {/* Characters */}
          <div className="absolute bottom-[1%] right-[2%] w-[17%]">
            <Illo name="bunny" priority className="w-full" />
          </div>
          {/* Balloons */}
          <Float kind="sway" className="absolute left-[-3%] top-[16%] w-[18%]" duration={7}>
            <Illo name="elephant-pink" priority className="w-full" />
          </Float>
          <Float kind="sway" className="absolute right-[3%] top-[22%] w-[16%]" duration={8} delay={1}>
            <Illo name="elephant-blue" priority className="w-full" />
          </Float>
          <Float className="absolute left-[34%] top-[-1%] w-[24%]" duration={10} distance={10}>
            <Illo name="cloud-smile" priority className="w-full" />
          </Float>
          <Float className="absolute left-[18%] top-[6%] w-[16%] opacity-90" duration={12} delay={2} distance={8}>
            <Cloud className="w-full" />
          </Float>
          <Float kind="twinkle" className="absolute right-[24%] top-[12%] w-[8%]" delay={0.6}>
            <Illo name="star" priority className="w-full" />
          </Float>
        </motion.div>
      </div>

      <Wave color="#E5F8EF" variant={1} />
    </section>
  );
}
