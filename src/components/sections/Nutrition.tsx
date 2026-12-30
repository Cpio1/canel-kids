"use client";

import { motion } from "framer-motion";
import { Apple, Croissant, Soup, Sunrise } from "lucide-react";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Reveal } from "../decor/Reveal";
import { Shapes } from "../decor/Shapes";
import { Sparkles } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { SectionTitle } from "../ui/SectionTitle";
import { useLang } from "@/i18n/LanguageProvider";
import { IMG, type ImgKey } from "@/data/images";
import { asset } from "@/lib/asset";

const MEALS: { img: ImgKey; Icon: typeof Sunrise; color: string; blob: string; rot: number; offset: string }[] = [
  { img: "food/breakfast", Icon: Sunrise, color: "#FF9F68", blob: "rounded-[50%]", rot: -4, offset: "lg:translate-y-0" },
  { img: "food/second-breakfast", Icon: Apple, color: "#4FBF97", blob: "mask-flower", rot: 3, offset: "lg:translate-y-6" },
  { img: "food/lunch", Icon: Soup, color: "#8F6EE0", blob: "mask-cloud", rot: 2, offset: "lg:translate-y-3" },
  { img: "food/snack", Icon: Croissant, color: "#F0699C", blob: "shape-drop", rot: -3, offset: "lg:translate-y-10" },
];

export function Nutrition() {
  const { t } = useLang();
  return (
    <section id="food" className="screen relative flex items-center overflow-hidden bg-peach-soft py-[clamp(3rem,7vh,5rem)]">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-10 h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,rgb(255_229_143/0.5),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -left-16 bottom-0 h-[26rem] w-[26rem] bg-[radial-gradient(closest-side,rgb(168_230_207/0.5),transparent)]" />
      <Shapes
        items={[
          { kind: "drop", color: "#A8E6CF", x: "34%", y: "8%", size: 34, rotate: -20, opacity: 0.6, desktopOnly: true },
          { kind: "dots", color: "#FFB27D", x: "2%", bottom: "10%", size: 64, opacity: 0.45 },
          { kind: "flower", color: "#FFC4D9", x: "52%", bottom: "4%", size: 54, rotate: 10, opacity: 0.5, desktopOnly: true },
        ]}
      />
      <Sparkles
        items={[
          { x: "4%", y: "12%", s: 16, c: "#4FBF97" },
          { x: "46%", y: "6%", s: 14, c: "#FF91B8" },
          { x: "96%", y: "82%", s: 18, c: "#FFD447" },
        ]}
      />

      <div className="relative z-20 mx-auto grid w-full max-w-[1320px] items-center gap-[clamp(1.2rem,3vw,3.5rem)] px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        {/* Text + chef */}
        <div className="relative">
          <SectionTitle color="#FF9F68">{t.food.title}</SectionTitle>
          <Reveal delay={0.1} className="mt-[clamp(1rem,2.6vh,1.6rem)] flex items-center gap-3">
            <span className="blob-2 grid h-[clamp(3.6rem,6vw,5rem)] w-[clamp(3.6rem,6vw,5rem)] shrink-0 place-items-center bg-gradient-to-br from-[#FFB27D] to-[#FF8A4C] font-display text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-white shadow-[0_5px_0_0_#e5783e]">
              4
            </span>
            <span className="font-display text-[clamp(1.2rem,1rem+0.9vw,1.75rem)] font-bold leading-tight text-plum">{t.food.subtitle}</span>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-3 max-w-[28rem] text-[clamp(1rem,0.92rem+0.3vw,1.15rem)] font-semibold leading-relaxed text-plum-soft">{t.food.text}</p>
          </Reveal>

          <div className="relative mt-2 hidden h-[clamp(150px,26vh,260px)] lg:block">
            <Reveal delay={0.2} scale={0.8} className="absolute bottom-0 left-0 w-[clamp(180px,17vw,260px)]">
              <Illo name="chef-kid" className="w-full drop-shadow-[0_10px_12px_rgba(73,54,93,0.18)]" />
            </Reveal>
            <Float className="absolute bottom-[30%] left-[clamp(200px,19vw,290px)] w-[clamp(60px,5vw,80px)]" duration={5} distance={12} rotate={-8}>
              <Illo name="apple" className="w-full" />
            </Float>
            <Float className="absolute bottom-[4%] left-[clamp(260px,24vw,370px)] w-[clamp(70px,6vw,96px)]" duration={6} delay={0.8} distance={10} rotate={6}>
              <Illo name="kiwi" className="w-full" />
            </Float>
          </div>
          <p className="mt-3 hidden text-xs font-semibold text-plum-soft/70 lg:block">* {t.food.note}</p>
        </div>

        {/* Photo plates */}
        <div className="relative">
          <ul className="grid grid-cols-2 gap-x-[clamp(0.75rem,2vw,2rem)] gap-y-[clamp(1rem,2.4vh,2rem)]">
            {MEALS.map((m, i) => {
              const img = IMG[m.img];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, scale: 0.7, rotate: m.rot * 4, y: 40 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: m.rot, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: "spring", stiffness: 140, damping: 14, delay: i * 0.12 }}
                  whileHover={{ rotate: 0, scale: 1.04 }}
                  className={`relative ${m.offset}`}
                >
                  {/* Organic "plate": each meal photo has its own shape (oval plate, flower, cloud, drop).
                      Masks clip box-shadow, so the shadow is a drop-shadow filter on the wrapper. */}
                  <div
                    className="relative mx-auto aspect-[1.25/1] w-full max-w-[min(100%,calc((100dvh-var(--header-h)-10rem)*0.6))]"
                    style={{ filter: `drop-shadow(0 6px 0 ${m.color}66) drop-shadow(0 14px 14px rgba(73,54,93,0.22))` }}
                  >
                    <div className={`${m.blob} h-full w-full bg-white p-[clamp(5px,0.7vw,9px)]`}>
                      <div className={`${m.blob} relative h-full w-full overflow-hidden`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset(img.src)}
                          width={img.w}
                          height={img.h}
                          alt={t.food.meals[i]}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                        />
                        {i === 0 && <span aria-hidden className="pointer-events-none absolute inset-[6%] rounded-[50%] border-2 border-dashed border-white/80" />}
                      </div>
                    </div>
                  </div>
                  <span
                    className="pill-wobbly absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap bg-white px-3 py-1.5 text-[clamp(0.78rem,0.7rem+0.35vw,1rem)] font-extrabold text-plum"
                    style={{ boxShadow: `0 4px 0 0 ${m.color}` }}
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full text-white" style={{ backgroundColor: m.color }}>
                      <m.Icon className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                    {t.food.meals[i]}
                  </span>
                </motion.li>
              );
            })}
          </ul>
          <Float className="absolute -top-8 right-[-1%] w-[clamp(54px,6vw,90px)]" duration={6} distance={12}>
            <Illo name="fruits-dancing" className="w-full" />
          </Float>
          <div className="mt-8 flex items-end justify-between lg:hidden">
            <p className="max-w-[60%] text-xs font-semibold text-plum-soft/70">* {t.food.note}</p>
            <Illo name="chef-kid" className="w-[34%] max-w-[150px]" />
          </div>
        </div>
      </div>

      <Wave color="#FFE6F0" variant={1} flip />
    </section>
  );
}
