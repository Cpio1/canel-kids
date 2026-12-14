"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Languages, Baby } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DriftingClouds } from "../decor/Cloud";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Shapes } from "../decor/Shapes";
import { Sparkles, SparkStar } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { SectionTitle } from "../ui/SectionTitle";
import { useLang } from "@/i18n/LanguageProvider";
import type { ImgKey } from "@/data/images";

type House = { img: ImgKey; color: string; deep: string; blob: string; lift: string; width: string };

const HOUSES: House[] = [
  { img: "house-1", color: "#FFD3B6", deep: "#FF9F68", blob: "mask-cloud", lift: "lg:mb-10", width: "w-[88%]" },
  { img: "house-2", color: "#FFC4D9", deep: "#F0699C", blob: "shape-arch", lift: "lg:mb-24", width: "w-[62%]" },
  { img: "house-3", color: "#FFE58F", deep: "#E8AE10", blob: "mask-sun", lift: "lg:mb-4", width: "w-[86%]" },
  { img: "house-4", color: "#D9C9FA", deep: "#8F6EE0", blob: "shape-drop-r", lift: "lg:mb-20", width: "w-[84%]" },
  { img: "house-5", color: "#BDF0DC", deep: "#4FBF97", blob: "mask-flower", lift: "lg:mb-8", width: "w-[88%]" },
];

function HouseCard({ h, name, index }: { h: House; name: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, delay: index * 0.1 }}
      whileHover="hover"
      whileTap="hover"
      className="group relative flex cursor-default flex-col items-center"
    >
      {/* sparkle burst on hover */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-2 left-1/2 z-20 flex w-full -translate-x-1/2 justify-between px-[8%]"
        initial={{ opacity: 0 }}
        variants={{ hover: { opacity: 1 } }}
      >
        {[0, 1, 2].map((k) => (
          <motion.span
            key={k}
            className="block h-4 w-4"
            initial={{ y: 10, scale: 0 }}
            variants={{ hover: { y: [-2, -14, -6][k], scale: 1, rotate: 45 } }}
            transition={{ type: "spring", stiffness: 300, damping: 12, delay: k * 0.04 }}
          >
            <SparkStar color={[h.deep, "#FFD447", "#FF91B8"][k]} />
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        className="relative z-10 flex aspect-[1/0.9] w-full items-end justify-center"
        variants={{ hover: { y: -12, scale: 1.06, rotate: index % 2 ? 2 : -2 } }}
        transition={{ type: "spring", stiffness: 300, damping: 14 }}
      >
        <div aria-hidden className={`absolute inset-x-[4%] bottom-[2%] top-[14%] ${h.blob} opacity-80 transition-opacity group-hover:opacity-100`} style={{ background: h.color }} />
        <Illo name={h.img} alt="" className={`relative ${h.width} drop-shadow-[0_10px_10px_rgba(73,54,93,0.2)]`} />
      </motion.div>

      {/* Candy sign */}
      <motion.div
        className="relative z-10 -mt-3 flex flex-col items-center"
        variants={{ hover: { rotate: [0, -6, 5, 0] } }}
        transition={{ duration: 0.6 }}
      >
        <span
          className="pill-wobbly candy-stripes px-4 py-1.5 font-display text-[clamp(0.95rem,0.8rem+0.5vw,1.2rem)] font-bold text-white"
          style={{ backgroundColor: h.deep, boxShadow: `0 4px 0 0 rgba(73,54,93,0.18)` }}
        >
          {name}
        </span>
        <span aria-hidden className="h-4 w-1.5 rounded-b-full" style={{ backgroundColor: h.deep, opacity: 0.6 }} />
      </motion.div>
    </motion.div>
  );
}

export function Groups() {
  const { t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth : 1;
      setCurrent(Math.round(el.scrollLeft / (w + 12)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.max(0, Math.min(HOUSES.length - 1, i));
    const child = el.children[idx] as HTMLElement | undefined;
    if (child) el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <section id="groups" className="screen relative flex flex-col justify-center overflow-hidden bg-lilac-soft py-[clamp(3rem,7vh,5rem)]">
      <DriftingClouds count={3} top={["6%", "18%", "40%"]} />
      <Shapes
        items={[
          { kind: "flower", color: "#FFE58F", x: "44%", y: "5%", size: 58, rotate: 20, opacity: 0.55, desktopOnly: true },
          { kind: "heart", color: "#FFC4D9", x: "3%", y: "34%", size: 38, rotate: -12, opacity: 0.6 },
          { kind: "squiggle", color: "#4FBF97", right: "14%", y: "30%", size: 80, opacity: 0.35, desktopOnly: true },
        ]}
      />
      <Sparkles
        items={[
          { x: "8%", y: "14%", s: 18, c: "#FF91B8" },
          { x: "88%", y: "10%", s: 14, c: "#FFD447" },
          { x: "70%", y: "30%", s: 12, c: "#8F6EE0" },
        ]}
      />
      <Float kind="sway" className="absolute right-[2%] top-[8%] hidden w-[clamp(70px,7vw,110px)] lg:block" duration={8}>
        <Illo name="balloons" className="w-full" />
      </Float>

      <div className="relative z-20 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle color="#8F6EE0" sub={t.groups.subtitle}>
            {t.groups.title}
          </SectionTitle>
          <div className="flex flex-wrap gap-2.5">
            <span className="pill-wobbly inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-extrabold text-plum shadow-[0_4px_0_0_#d9c9fa]">
              <Baby className="h-4.5 w-4.5 text-pink-deep" /> {t.groups.ages}
            </span>
            <span className="pill-wobbly inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-extrabold text-plum shadow-[0_4px_0_0_#d9c9fa]">
              <Languages className="h-4.5 w-4.5 text-lilac-deep" /> {t.groups.languages}
            </span>
          </div>
        </div>

        {/* Desktop: a fairy village on a winding hill */}
        <div className="relative mt-[clamp(1rem,3vh,2rem)] hidden lg:block">
          <svg aria-hidden viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-2%] h-[46%] w-full">
            <path d="M0 120 C 150 40, 260 180, 420 120 S 700 30, 860 110 S 1100 170, 1200 90 V220 H0z" fill="#CFEFE2" />
            <path d="M0 160 C 200 100, 330 210, 520 160 S 820 90, 1000 150 S 1150 180, 1200 150 V220 H0z" fill="#A8E6CF" />
            <path d="M40 190 C 240 120, 380 220, 600 170 S 940 120, 1160 180" fill="none" stroke="#FFF9F3" strokeWidth="10" strokeDasharray="1 22" strokeLinecap="round" />
          </svg>
          <div className="relative grid grid-cols-5 items-end gap-[clamp(0.5rem,1.4vw,1.5rem)] px-2" style={{ height: "clamp(260px, calc(100dvh - var(--header-h) - 16rem), 420px)" }}>
            {HOUSES.map((h, i) => (
              <div key={i} className={`mx-auto w-full max-w-[min(100%,calc((100dvh-var(--header-h)-16rem)*0.95))] ${h.lift}`}>
                <HouseCard h={h} name={t.groups.names[i]} index={i} />
              </div>
            ))}
          </div>
          <Float kind="sway" className="absolute -bottom-2 -left-6 w-[clamp(70px,6.5vw,100px)]" duration={7}>
            <Illo name="giraffe" className="w-full" />
          </Float>
        </div>

        {/* Mobile / tablet: compact snap carousel */}
        <div className="relative mt-5 lg:hidden">
          <div aria-hidden className="absolute inset-x-[-1rem] bottom-6 h-24 rounded-[50%_50%_0_0/100%_100%_0_0] bg-mint/70" />
          <div
            ref={trackRef}
            className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[18%] pb-2 sm:px-[28%]"
            role="region"
            aria-roledescription="carousel"
            aria-label={t.groups.title}
          >
            {HOUSES.map((h, i) => (
              <div key={i} className="w-[64%] shrink-0 snap-center sm:w-[44%]" style={{ maxWidth: "min(300px, 34svh)" }}>
                <HouseCard h={h} name={t.groups.names[i]} index={0} />
              </div>
            ))}
          </div>
          <div className="relative mt-3 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label={t.groups.prev} className="grid h-11 w-11 place-items-center rounded-full bg-white text-plum shadow-[0_4px_0_0_#d9c9fa] transition disabled:opacity-40">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {HOUSES.map((h, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={t.groups.names[i]}
                  className="grid h-6 w-6 place-items-center"
                >
                  <span className={`block rounded-full transition-all ${current === i ? "h-3 w-6" : "h-2.5 w-2.5 opacity-50"}`} style={{ backgroundColor: h.deep }} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(current + 1)} disabled={current === HOUSES.length - 1} aria-label={t.groups.next} className="grid h-11 w-11 place-items-center rounded-full bg-white text-plum shadow-[0_4px_0_0_#d9c9fa] transition disabled:opacity-40">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <Wave color="#FFF0E6" variant={3} />
    </section>
  );
}
