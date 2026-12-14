"use client";

import { motion, useAnimationControls } from "framer-motion";
import { FileText, Info } from "lucide-react";
import { Cloud } from "../decor/Cloud";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Reveal } from "../decor/Reveal";
import { Shapes } from "../decor/Shapes";
import { Sparkles } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { CandyButton } from "../ui/CandyButton";
import { SectionTitle } from "../ui/SectionTitle";
import { DOCUMENTS_URL } from "@/config/documents";
import { useLang } from "@/i18n/LanguageProvider";

export function Documents() {
  const { t } = useLang();
  const hasLink = DOCUMENTS_URL.trim().length > 0;
  const bubble = useAnimationControls();

  return (
    <section id="docs" className="screen relative flex items-center overflow-hidden bg-sun-soft py-[clamp(3rem,7vh,5rem)]">
      <div aria-hidden className="dots-bg pointer-events-none absolute inset-0 opacity-60" />
      <Sparkles
        items={[
          { x: "10%", y: "12%", s: 16, c: "#FF91B8" },
          { x: "52%", y: "84%", s: 18, c: "#BDA2F5" },
          { x: "90%", y: "20%", s: 14, c: "#4FBF97" },
        ]}
      />
      <Shapes
        items={[
          { kind: "squiggle", color: "#FF91B8", right: "6%", y: "12%", size: 90, rotate: -6, opacity: 0.4, desktopOnly: true },
          { kind: "drop", color: "#BDA2F5", x: "4%", bottom: "14%", size: 36, rotate: 24, opacity: 0.45 },
          { kind: "ring", color: "#F2B91F", right: "16%", bottom: "8%", size: 76, opacity: 0.45, desktopOnly: true },
        ]}
      />
      <Float className="absolute left-[38%] top-[6%] hidden w-[130px] lg:block" duration={11}>
        <Cloud className="w-full" />
      </Float>

      <div className="relative z-20 mx-auto grid w-full max-w-[1180px] items-center gap-[clamp(1.5rem,4vw,4rem)] px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        {/* Text */}
        <div className="order-1 lg:order-2">
          <SectionTitle color="#E8AE10">{t.docs.title}</SectionTitle>
          <Reveal delay={0.1}>
            <p className="mt-[clamp(1rem,2.6vh,1.6rem)] max-w-[30rem] text-[clamp(1rem,0.92rem+0.35vw,1.2rem)] font-semibold leading-relaxed text-plum-soft">{t.docs.text}</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-[clamp(1.2rem,3vh,2rem)]">
            {hasLink ? (
              <CandyButton href={DOCUMENTS_URL} external tone="lilac" size="lg" stripes icon={<FileText className="h-5 w-5" />}>
                {t.docs.button}
              </CandyButton>
            ) : (
              <div className="flex flex-col items-start gap-4">
                <button
                  type="button"
                  aria-disabled="true"
                  aria-describedby="docs-soon"
                  onClick={() => bubble.start({ rotate: [0, -3, 3, -2, 0], scale: [1, 1.05, 1], transition: { duration: 0.5 } })}
                  className="relative inline-flex min-h-13 cursor-not-allowed items-center gap-2.5 overflow-hidden rounded-full bg-lilac-deep/55 px-6 text-base font-extrabold text-white shadow-[0_6px_0_0_rgba(111,80,192,0.4)] lg:min-h-14 lg:px-7 lg:text-lg"
                >
                  <span aria-hidden className="candy-stripes absolute inset-0 opacity-50" />
                  <FileText className="relative h-5 w-5" />
                  <span className="relative">{t.docs.button}</span>
                </button>
                <motion.p
                  id="docs-soon"
                  animate={bubble}
                  role="status"
                  className="relative inline-flex items-center gap-2 rounded-[1.4rem_1.4rem_1.4rem_0.4rem] bg-white px-4 py-3 text-[0.95rem] font-bold text-plum shadow-[0_5px_0_0_#FFE58F]"
                >
                  <Info className="h-5 w-5 shrink-0 text-[#E8AE10]" />
                  {t.docs.soon}
                </motion.p>
              </div>
            )}
          </Reveal>
        </div>

        {/* Illustration: folder, books, clouds */}
        <Reveal scale={0.85} className="relative order-2 mx-auto aspect-[1.15/1] w-full max-w-[min(88vw,32svh*1.15)] sm:max-w-[min(70vw,40svh*1.15)] lg:order-1 lg:max-w-[min(100%,calc((100dvh-var(--header-h)-10rem)*1.15))]">
          <div aria-hidden className="shape-arch absolute inset-[4%_14%_6%_14%] bg-gradient-to-b from-white to-[#FFEFB3] shadow-[inset_0_-12px_0_rgba(255,229,143,0.6),0_14px_30px_-18px_rgba(232,174,16,0.6)]" />
          <div aria-hidden className="shape-arch absolute inset-[1%_10%_3%_10%] border-[3px] border-dotted border-[#F2B91F]/50" />
          <Float className="absolute left-[-2%] top-[4%] w-[30%]" duration={10} distance={8}>
            <Cloud className="w-full" />
          </Float>
          <Float className="absolute right-[-4%] top-[16%] w-[26%]" duration={12} delay={2} distance={8}>
            <Cloud className="w-full" tint="#FFF7FB" />
          </Float>
          <Float className="absolute left-[22%] top-[16%] w-[54%]" duration={6} distance={10} rotate={-6}>
            <Illo name="folder" className="w-full drop-shadow-[0_14px_14px_rgba(73,54,93,0.2)]" />
          </Float>
          <div className="absolute bottom-[8%] left-[6%] w-[36%]">
            <Illo name="books" className="w-full" />
          </div>
          <div className="absolute bottom-[8%] right-[8%] w-[24%]">
            <Illo name="books-2" className="w-full" />
          </div>
          <Float kind="twinkle" className="absolute right-[24%] top-[6%] w-[10%]" delay={0.4}>
            <Illo name="star" className="w-full" />
          </Float>
          <Float kind="sway" className="absolute bottom-[6%] left-[44%] w-[12%]" duration={6}>
            <Illo name="lollipop-2" className="w-full" />
          </Float>
        </Reveal>
      </div>

      <Wave color="#E5F8EF" variant={3} flip />
    </section>
  );
}
