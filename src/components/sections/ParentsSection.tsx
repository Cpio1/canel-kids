"use client";

import { motion } from "framer-motion";
import {
  Backpack,
  CalendarClock,
  ChevronDown,
  Clock,
  Cookie,
  Footprints,
  Gem,
  HandHeart,
  Heart,
  HeartHandshake,
  House,
  ListChecks,
  MessageCircle,
  Moon,
  Pill,
  Puzzle,
  Scissors,
  Shirt,
  Smartphone,
  Sprout,
  Stethoscope,
  Sun,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Cloud } from "../decor/Cloud";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Reveal } from "../decor/Reveal";
import { Shapes } from "../decor/Shapes";
import { SparkStar, Sparkles } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { SectionTitle } from "../ui/SectionTitle";
import type { ImgKey } from "@/data/images";
import { useLang } from "@/i18n/LanguageProvider";

const TABS: { Icon: LucideIcon; color: string; shape: string }[] = [
  { Icon: Sprout, color: "#4FBF97", shape: "mask-cloud" },
  { Icon: Backpack, color: "#F0699C", shape: "shape-drop" },
  { Icon: ListChecks, color: "#8F6EE0", shape: "mask-flower" },
];

/** Adaptation pace shown as "weather": sunny, cloudy, rainbow after the rain. */
const PACES: { img: ImgKey; color: string; soft: string }[] = [
  { img: "sun", color: "#F2B91F", soft: "#FFF7D9" },
  { img: "cloud-smile", color: "#4FBF97", soft: "#E5F8EF" },
  { img: "rainbow", color: "#F0699C", soft: "#FFE6F0" },
];

const TOPICS: { Icon: LucideIcon; color: string }[] = [
  { Icon: Backpack, color: "#4FBF97" },
  { Icon: Footprints, color: "#FF9F68" },
  { Icon: HandHeart, color: "#F0699C" },
  { Icon: Heart, color: "#8F6EE0" },
  { Icon: TriangleAlert, color: "#E8AE10" },
  { Icon: CalendarClock, color: "#4FBF97" },
];

const HOME_ITEMS: { Icon: LucideIcon; color: string; shape: string }[] = [
  { Icon: Gem, color: "#8F6EE0", shape: "shape-egg" },
  { Icon: Puzzle, color: "#FF9F68", shape: "mask-flower" },
  { Icon: Scissors, color: "#F0699C", shape: "shape-drop" },
  { Icon: Pill, color: "#4FBF97", shape: "blob-4" },
  { Icon: Smartphone, color: "#8F6EE0", shape: "mask-sun" },
  { Icon: Cookie, color: "#E8AE10", shape: "shape-drop-r" },
];

const RULES: { Icon: LucideIcon; color: string; shape: string }[] = [
  { Icon: Sun, color: "#E8AE10", shape: "mask-sun" },
  { Icon: Moon, color: "#8F6EE0", shape: "blob-1" },
  { Icon: Shirt, color: "#F0699C", shape: "shape-drop" },
  { Icon: Stethoscope, color: "#4FBF97", shape: "mask-flower" },
  { Icon: MessageCircle, color: "#FF9F68", shape: "shape-drop-r" },
  { Icon: Clock, color: "#8F6EE0", shape: "blob-3" },
];

/** Accessible tabs: roving focus, arrow keys, Home / End. */
function useTabs(prefix: string, count: number) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: KeyboardEvent) => {
    const next = {
      ArrowRight: (active + 1) % count,
      ArrowLeft: (active - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };
  return {
    active,
    tab: (i: number) => ({
      ref: (el: HTMLButtonElement | null) => {
        refs.current[i] = el;
      },
      type: "button" as const,
      role: "tab",
      id: `${prefix}-tab-${i}`,
      "aria-selected": active === i,
      "aria-controls": `${prefix}-panel-${i}`,
      tabIndex: active === i ? 0 : -1,
      onClick: () => setActive(i),
      onKeyDown,
    }),
    panel: (i: number) => ({
      role: "tabpanel",
      id: `${prefix}-panel-${i}`,
      "aria-labelledby": `${prefix}-tab-${i}`,
    }),
  };
}

function IconBlob({ Icon, color, shape, className }: { Icon: LucideIcon; color: string; shape: string; className: string }) {
  return (
    <span aria-hidden className={`${shape} grid shrink-0 place-items-center text-white ${className}`} style={{ backgroundColor: color }}>
      <Icon className="h-[46%] w-[46%]" strokeWidth={2.4} />
    </span>
  );
}

function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-sm font-semibold leading-snug text-plum-soft ${className}`}>
      <HeartHandshake aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-pink-deep" />
      {children}
    </p>
  );
}

function Adaptation() {
  const t = useLang().t.parents.adaptation;
  const paces = useTabs("parents-pace", PACES.length);
  const [open, setOpen] = useState<number | null>(0);
  const pace = PACES[paces.active];

  return (
    <div className="grid items-start gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-[0.95fr_1.05fr]">
      {/* Pace picker */}
      <div>
        <h3 className="font-display text-[clamp(1.1rem,1rem+0.4vw,1.35rem)] font-bold text-plum">{t.paceTitle}</h3>
        <div role="tablist" aria-label={t.paceTitle} className="mt-2 grid grid-cols-3">
          {PACES.map((p, i) => {
            const on = paces.active === i;
            return (
              <button key={p.img} {...paces.tab(i)} className="group flex cursor-pointer flex-col items-center px-1 pb-3 pt-1">
                <span className="relative grid h-[clamp(4rem,10vh,5.5rem)] w-full lg:h-[clamp(3.2rem,7.5vh,5.5rem)] place-items-center">
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 w-[78%] lg:w-[60%] transition-all duration-200 ${["blob-1", "blob-2", "blob-4"][i]} ${on ? "scale-100 opacity-100" : "scale-75 opacity-0 group-hover:scale-90 group-hover:opacity-60"}`}
                    style={{ backgroundColor: `${p.color}40` }}
                  />
                  <Illo
                    name={p.img}
                    className={`absolute left-[18%] top-[11%] h-[78%] w-[64%] object-contain transition-all duration-200 ${on ? "scale-105" : "scale-90 opacity-65 group-hover:opacity-100"}`}
                  />
                </span>
                <span className={`mt-1 text-[clamp(0.9rem,0.84rem+0.2vw,1.02rem)] font-extrabold transition-colors ${on ? "text-plum" : "text-plum-soft"}`}>
                  {t.paces[i].name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Speech bubble with a pointer that follows the chosen pace */}
        <div
          className="relative rounded-[2.6rem_1.7rem_3rem_1.5rem/1.7rem_2.6rem_1.5rem_3rem] px-5 py-4 transition-colors duration-200 sm:px-6"
          style={{ backgroundColor: pace.soft, boxShadow: `0 5px 0 0 ${pace.color}66` }}
        >
          <span
            aria-hidden
            className="absolute -top-2 h-5 w-5 -translate-x-1/2 rotate-45 rounded-tl-lg transition-all duration-200"
            style={{ left: `${(paces.active * 2 + 1) * (100 / 6)}%`, backgroundColor: pace.soft }}
          />
          <div className="grid">
            {t.paces.map((p, i) => (
              <div
                key={i}
                {...paces.panel(i)}
                className={`col-start-1 row-start-1 ${paces.active === i ? "anim-panel-in" : "invisible"}`}
              >
                <h4 className="font-display text-lg font-bold text-plum">{p.title}</h4>
                <p className="mt-1 font-semibold leading-snug text-plum-soft">{p.text}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {p.tips.map((tip) => (
                    <li key={tip} className="flex gap-2.5 text-[0.97rem] font-semibold leading-snug text-plum">
                      <span aria-hidden className="mt-1 h-3.5 w-3.5 shrink-0">
                        <SparkStar color={PACES[i].color} />
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Note className="mt-3.5">{t.note}</Note>
      </div>

      {/* Expandable advice */}
      <div>
        <h3 className="font-display text-[clamp(1.1rem,1rem+0.4vw,1.35rem)] font-bold text-plum">{t.topicsTitle}</h3>
        <ul className="mt-2">
          {t.topics.map((topic, i) => {
            const { Icon, color } = TOPICS[i];
            const on = open === i;
            return (
              <li key={i} className={i ? "border-t-2 border-dotted border-lilac/50" : ""}>
                <h4>
                  <button
                    type="button"
                    id={`parents-topic-${i}`}
                    aria-expanded={on}
                    aria-controls={`parents-topic-text-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex min-h-12 w-full cursor-pointer items-center gap-3 py-1.5 lg:min-h-11 lg:py-1 text-left font-extrabold leading-snug text-plum"
                  >
                    <span
                      aria-hidden
                      className={`grid h-9 w-9 shrink-0 place-items-center transition-all duration-200 ${["blob-1", "blob-4", "blob-2"][i % 3]} ${on ? "rotate-6 text-white" : "group-hover:rotate-6"}`}
                      style={on ? { backgroundColor: color } : { backgroundColor: `${color}2e`, color }}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={2.4} />
                    </span>
                    <span className="flex-1">{topic.title}</span>
                    <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 text-lilac-deep transition-transform duration-200 ${on ? "rotate-180" : ""}`} />
                  </button>
                </h4>
                <div
                  id={`parents-topic-text-${i}`}
                  role="region"
                  aria-labelledby={`parents-topic-${i}`}
                  className={`grid transition-all duration-250 ease-out ${on ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
                >
                  <p className="overflow-hidden pl-12 pr-6 font-semibold leading-snug text-plum-soft">
                    <span className="block pb-3">{topic.text}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function LeaveAtHome() {
  const t = useLang().t.parents.home;
  return (
    <div className="grid items-center gap-x-[clamp(1rem,2.5vw,2.5rem)] gap-y-5 lg:grid-cols-[1fr_clamp(220px,22vw,300px)_1fr]">
      {/* The cosy house all these things stay in */}
      <div className="flex items-center gap-4 lg:col-start-2 lg:row-start-1 lg:flex-col lg:text-center">
        <div className="relative w-[34%] max-w-[150px] shrink-0 lg:w-full lg:max-w-none">
          <div aria-hidden className="mask-cloud absolute inset-[-4%_-4%_-2%] bg-sun/60" />
          <Illo name="house-3" className="relative mx-auto w-[82%] drop-shadow-[0_10px_10px_rgba(73,54,93,0.18)]" />
        </div>
        <p className="font-semibold leading-snug text-plum-soft">{t.intro}</p>
      </div>

      {[0, 3].map((from) => (
        <ul key={from} className={`space-y-[clamp(1rem,2.8vh,1.8rem)] lg:row-start-1 ${from ? "lg:col-start-3" : "lg:col-start-1"}`}>
          {t.items.slice(from, from + 3).map((item, k) => (
            <li
              key={item.title}
              className={`flex items-start gap-4 ${k === 1 ? (from ? "lg:translate-x-5" : "lg:-translate-x-5") : ""} ${from ? "" : "lg:flex-row-reverse lg:text-right"}`}
            >
              <IconBlob {...HOME_ITEMS[from + k]} className="h-14 w-14 lg:h-16 lg:w-16" />
              <div>
                <h3 className="font-extrabold leading-snug text-plum">{item.title}</h3>
                <p className="mt-0.5 font-semibold leading-snug text-plum-soft">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      ))}
      <Note className="lg:col-span-3 lg:justify-center">{t.note}</Note>
    </div>
  );
}

function DailyRules() {
  const t = useLang().t.parents.rules;
  return (
    <div className="relative">
      {/* Winding path: one long wave on wide screens, a dotted trail on phones */}
      <svg aria-hidden viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-6 hidden h-[110px] w-full xl:block">
        <path
          d="M10 30 C60 30 60 30 100 30 C200 30 200 90 300 90 S400 30 500 30 S600 90 700 90 S800 30 900 30 S1000 90 1100 90 C1140 90 1150 90 1190 90"
          fill="none"
          stroke="#BDA2F5"
          strokeWidth="6"
          strokeDasharray="1 16"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span aria-hidden className="absolute bottom-16 left-[30px] top-6 border-l-[5px] border-dotted border-lilac/70 md:hidden" />
      <ol className="relative grid gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-8 xl:grid-cols-6 xl:gap-x-3">
        {t.items.map((rule, i) => (
          <li key={rule.title} className={`flex items-start gap-4 xl:flex-col xl:items-center xl:gap-3 xl:text-center ${i % 2 ? "xl:pt-14" : ""}`}>
            <span className="relative shrink-0">
              <IconBlob {...RULES[i]} className="h-16 w-16 xl:h-20 xl:w-20" />
              <span
                aria-hidden
                className="blob-2 absolute -right-1.5 -top-1.5 grid h-7 w-7 place-items-center bg-sun font-display text-sm font-bold text-plum ring-3 ring-white"
              >
                {i + 1}
              </span>
            </span>
            <div className="xl:px-1">
              <h3 className="font-extrabold leading-snug text-plum">{rule.title}</h3>
              <p className="mt-1 font-semibold leading-snug text-plum-soft">{rule.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Note className="mt-6 xl:justify-center">{t.note}</Note>
    </div>
  );
}

const PANELS = [Adaptation, LeaveAtHome, DailyRules];

export function ParentsSection() {
  const { t } = useLang();
  const tabs = useTabs("parents", TABS.length);

  return (
    <section id="parents" className="screen relative overflow-hidden bg-lilac-soft pb-[clamp(3.5rem,9vh,6.5rem)] pt-[clamp(1.75rem,calc((100svh-760px)*0.35),6rem)]">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-pink/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-mint/40 blur-3xl" />
      <Float className="absolute left-[60%] top-[5%] hidden w-[120px] lg:block" duration={11} distance={8}>
        <Cloud className="w-full" />
      </Float>
      <Shapes
        items={[
          { kind: "arc", color: "#FF91B8", x: "46%", y: "4%", size: 84, rotate: -8, opacity: 0.35, desktopOnly: true },
          { kind: "flower", color: "#FFE58F", x: "1.5%", bottom: "12%", size: 56, rotate: 14, opacity: 0.7, desktopOnly: true },
          { kind: "drop", color: "#A8E6CF", right: "2%", y: "46%", size: 34, rotate: 18, opacity: 0.7, desktopOnly: true },
        ]}
      />
      <Sparkles
        items={[
          { x: "56%", y: "4%", s: 16, c: "#FF91B8" },
          { x: "95%", y: "32%", s: 14, c: "#FFD447" },
          { x: "2%", y: "38%", s: 14, c: "#4FBF97" },
        ]}
      />

      <div className="relative z-20 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle color="#F0699C" sub={t.parents.subtitle}>
            {t.parents.title}
          </SectionTitle>
          <Float kind="sway" className="hidden w-[clamp(56px,5vw,76px)] shrink-0 sm:block" duration={8}>
            <Illo name="elephant-pink" className="w-full" />
          </Float>
        </div>

        {/* Category tabs */}
        <Reveal delay={0.1} className="mt-[clamp(0.9rem,2.2vh,1.6rem)]">
          <div role="tablist" aria-label={t.parents.title} className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:flex lg:gap-4">
            {TABS.map((tab, i) => {
              const on = tabs.active === i;
              return (
                <button
                  key={i}
                  {...tabs.tab(i)}
                  className="group relative flex min-h-14 cursor-pointer flex-col items-center gap-1.5 px-1.5 py-2.5 text-center lg:flex-row lg:gap-3 lg:px-5 lg:py-2 lg:text-left"
                >
                  {on && (
                    <motion.span
                      layoutId="parents-tab"
                      aria-hidden
                      className="pill-wobbly absolute inset-0 bg-white"
                      style={{ boxShadow: `0 5px 0 0 ${tab.color}` }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className={`relative transition-transform duration-200 ${on ? "scale-110" : "group-hover:-rotate-6 group-hover:scale-105"}`}>
                    <IconBlob {...tab} className="h-11 w-11" />
                  </span>
                  <span
                    className={`relative text-[clamp(0.84rem,0.78rem+0.3vw,1.08rem)] font-extrabold leading-tight transition-colors ${on ? "text-plum" : "text-plum-soft group-hover:text-plum"}`}
                  >
                    {t.parents.tabs[i]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* On desktop the panels share one grid cell, so switching never moves the page */}
        <Reveal delay={0.15} className="relative mt-[clamp(1rem,2.4vh,2rem)]" viewport={{ once: true, amount: 0.05 }}>
          <div
            aria-hidden
            className="absolute inset-0 rounded-[3.5rem_2rem_4rem_2.2rem/2.4rem_3.6rem_2.2rem_3.8rem] bg-white/80 shadow-soft lg:rounded-[7rem_3rem_8rem_3.5rem/3.5rem_6rem_3rem_7rem]"
          />
          <div className="relative grid px-4 py-6 sm:px-8 lg:px-[clamp(2rem,4vw,3.5rem)] lg:py-[clamp(1.25rem,2.8vh,2.4rem)]">
            {PANELS.map((Panel, i) => (
              <div
                key={i}
                {...tabs.panel(i)}
                className={`col-start-1 row-start-1 min-w-0 self-center ${tabs.active === i ? "anim-panel-in" : "hidden lg:invisible lg:block"}`}
              >
                <Panel />
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Wave color="#FFF7D9" variant={2} />
    </section>
  );
}
