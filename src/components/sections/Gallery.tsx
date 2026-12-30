"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Float } from "../decor/Float";
import { Illo } from "../decor/Illo";
import { Reveal } from "../decor/Reveal";
import { Shapes } from "../decor/Shapes";
import { Sparkles } from "../decor/Sparkles";
import { Wave } from "../decor/Wave";
import { SectionTitle } from "../ui/SectionTitle";
import { useLang } from "@/i18n/LanguageProvider";
import type { ImgKey } from "@/data/images";
import { asset } from "@/lib/asset";
import type { GalleryItem } from "@/lib/gallery";

const SWIPE = 60;
/** Thumbnails alternate between playful shapes. */
const THUMB_SHAPES = ["rounded-[50%]", "shape-drop", "mask-flower", "shape-arch", "blob-2", "mask-cloud"];

function Media({ item, full, alt }: { item: GalleryItem; full?: boolean; alt: string }) {
  if (item.type === "video") {
    return full ? (
      <video src={asset(item.src)} controls playsInline preload="metadata" className="max-h-full max-w-full rounded-2xl" />
    ) : (
      <>
        <video src={`${asset(item.src)}#t=0.1`} muted playsInline preload="metadata" className="h-full w-full object-cover" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-pink-deep shadow-soft">
            <Play className="ml-1 h-7 w-7" fill="currentColor" />
          </span>
        </span>
      </>
    );
  }
  if (full) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={asset(item.src)} alt={alt} decoding="async" draggable={false} className="max-h-full max-w-full rounded-2xl object-contain" />
    );
  }
  // Slide: the whole photo is visible (object-contain, nothing cropped — no cut-off faces);
  // a blurred copy fills the empty space behind it.
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(item.src)} alt="" aria-hidden loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(item.src)} alt={alt} loading="lazy" decoding="async" draggable={false} className="relative h-full w-full object-contain" />
    </>
  );
}

function Lightbox({ items, index, onClose, onIndex }: { items: GalleryItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  const prev = useCallback(() => onIndex((index - 1 + n) % n), [index, n, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % n), [index, n, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, prev, next]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE) next();
    else if (info.offset.x > SWIPE) prev();
  };
  const item = items[index];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.title}
      className="fixed inset-0 z-[100] flex flex-col bg-plum/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between p-3 text-white sm:p-5">
        <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">
          {index + 1} / {n}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.gallery.close} className="grid h-12 w-12 place-items-center rounded-full bg-white/15 transition hover:bg-pink">
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.src}
            className="flex h-full w-full items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            drag={n > 1 && item.type === "image" ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={onDragEnd}
          >
            <Media item={item} full alt={`${t.gallery.title} ${index + 1}`} />
          </motion.div>
        </AnimatePresence>
        {n > 1 && (
          <>
            <button type="button" onClick={prev} aria-label={t.gallery.prev} className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum shadow-soft transition hover:scale-110 sm:left-5">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={next} aria-label={t.gallery.next} className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum shadow-soft transition hover:scale-110 sm:right-5">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}

/** Empty "photo frames" of different shapes shown until real photos are added. */
const FRAMES: { img: ImgKey; shape: string; bg: string; edge: string; size: string; rot: number; pic: string }[] = [
  { img: "giraffe", shape: "shape-egg", bg: "#FFF0C2", edge: "#FFE58F", size: "w-[24%]", rot: -7, pic: "h-[80%]" },
  { img: "toys", shape: "mask-cloud", bg: "#FFE0EC", edge: "#FF91B8", size: "w-[42%]", rot: 1, pic: "mt-[14%] w-[66%]" },
  { img: "lollipops", shape: "mask-flower", bg: "#D9F5E9", edge: "#A8E6CF", size: "w-[27%]", rot: 7, pic: "w-[50%]" },
];

function Placeholder() {
  const { t } = useLang();
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-[clamp(0.75rem,2.6vh,1.6rem)] overflow-hidden bg-gradient-to-br from-white via-pink-soft to-lilac-soft px-4 text-center">
      <div aria-hidden className="dots-bg absolute inset-0 opacity-70" />
      <Float kind="twinkle" className="absolute left-[7%] top-[10%] w-[clamp(28px,5%,54px)]" duration={4}>
        <Illo name="star" className="w-full" />
      </Float>
      <div aria-hidden className="relative flex w-full max-w-[min(660px,70svh)] items-center justify-center gap-[2%]">
        {FRAMES.map((f) => (
          <div key={f.img} className={f.size} style={{ transform: `rotate(${f.rot}deg)`, filter: `drop-shadow(0 5px 0 ${f.edge}) drop-shadow(0 10px 10px rgba(73,54,93,0.14))` }}>
            <div className={`${f.shape} aspect-square bg-white p-[5%]`}>
              <div className={`${f.shape} grid h-full w-full place-items-center overflow-hidden`} style={{ backgroundColor: f.bg }}>
                <Illo name={f.img} className={`${f.pic} object-contain`} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="relative">
        <p className="font-display text-[clamp(1.25rem,1rem+1.3vw,2.1rem)] font-bold text-plum">{t.gallery.placeholder}</p>
        <p className="mt-1 text-[clamp(0.9rem,0.85rem+0.3vw,1.1rem)] font-semibold text-plum-soft">{t.gallery.placeholderSub}</p>
      </div>
    </div>
  );
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const n = items.length;

  const goTo = useCallback(
    (i: number) => {
      if (!n) return;
      const nextIdx = (i + n) % n;
      setDir(nextIdx > index ? 1 : -1);
      setIndex(nextIdx);
    },
    [index, n],
  );

  useEffect(() => {
    const th = thumbsRef.current?.children[index] as HTMLElement | undefined;
    th?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [index]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setTimeout(() => (dragged.current = false), 0);
    if (info.offset.x < -SWIPE) goTo(index + 1);
    else if (info.offset.x > SWIPE) goTo(index - 1);
  };

  return (
    <section id="gallery" className="screen relative flex items-center overflow-hidden bg-pink-soft py-[clamp(3rem,7vh,5rem)]">
      <Sparkles
        items={[
          { x: "5%", y: "16%", s: 18, c: "#BDA2F5" },
          { x: "94%", y: "12%", s: 16, c: "#FFD447" },
          { x: "90%", y: "86%", s: 14, c: "#4FBF97" },
        ]}
      />
      <Shapes
        items={[
          { kind: "heart", color: "#FF91B8", x: "44%", y: "6%", size: 36, rotate: 10, opacity: 0.4, desktopOnly: true },
          { kind: "arc", color: "#BDA2F5", right: "4%", bottom: "4%", size: 110, opacity: 0.35 },
          { kind: "flower", color: "#FFE58F", x: "2%", bottom: "8%", size: 56, rotate: -8, opacity: 0.55, desktopOnly: true },
        ]}
      />
      <Float kind="sway" className="absolute left-[1.5%] top-[42%] hidden w-[clamp(60px,5vw,90px)] xl:block" duration={8}>
        <Illo name="balloons-2" className="w-full" />
      </Float>
      <Float className="absolute right-[1.5%] top-[46%] hidden w-[clamp(60px,5vw,90px)] xl:block" duration={6} distance={14}>
        <Illo name="lollipop" className="w-full" />
      </Float>

      <div className="relative z-20 mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionTitle color="#F0699C" sub={t.gallery.subtitle}>
            {t.gallery.title}
          </SectionTitle>
          {n > 0 && (
            <span className="pill-wobbly inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-extrabold text-plum shadow-[0_4px_0_0_#ffc4d9]">
              <Camera className="h-4 w-4 text-pink-deep" /> {index + 1} / {n}
            </span>
          )}
        </div>

        <Reveal delay={0.1} className="mt-[clamp(1rem,3vh,2rem)]">
          {/* Candy frame: scalloped outer edge + organic asymmetric viewport */}
          <div className="relative" style={{ filter: "drop-shadow(0 8px 0 rgba(73,54,93,0.12)) drop-shadow(0 18px 22px rgba(73,54,93,0.22))" }}>
          <div className="mask-scallop relative bg-gradient-to-br from-pink via-[#D79AE8] to-lilac p-[clamp(20px,2.4vw,34px)]">
            <div aria-hidden className="pointer-events-none absolute inset-[clamp(12px,1.5vw,22px)] rounded-[2.6rem_4.6rem_2.8rem_5rem/3.6rem_2.6rem_4.6rem_2.8rem] border-[3px] border-dashed border-white/70" />
            <div
              className="relative mx-auto w-full overflow-hidden rounded-[2.2rem_4.2rem_2.4rem_4.6rem/3.2rem_2.2rem_4.2rem_2.4rem] bg-white"
              style={{ height: n > 1 ? "clamp(240px, calc(100svh - var(--header-h) - 25.5rem), 560px)" : "clamp(240px, calc(100svh - var(--header-h) - 20rem), 600px)" }}
            >
              {n === 0 ? (
                <Placeholder />
              ) : (
                <>
                  <AnimatePresence initial={false} custom={dir} mode="popLayout">
                    <motion.button
                      key={items[index].src}
                      type="button"
                      custom={dir}
                      onClick={() => !dragged.current && setOpen(true)}
                      onDragStart={() => (dragged.current = true)}
                      aria-label={t.gallery.open}
                      className="absolute inset-0 block h-full w-full cursor-zoom-in"
                      initial={{ x: `${dir * 100}%`, opacity: 0.4 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: `${-dir * 100}%`, opacity: 0.4 }}
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                      drag={n > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.5}
                      onDragEnd={onDragEnd}
                    >
                      <Media item={items[index]} alt={`${t.gallery.title} ${index + 1}`} />
                    </motion.button>
                  </AnimatePresence>
                  <span aria-hidden className="pointer-events-none absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-plum shadow-soft">
                    <Expand className="h-5 w-5" />
                  </span>
                  {n > 1 && (
                    <>
                      <button type="button" onClick={() => goTo(index - 1)} aria-label={t.gallery.prev} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum shadow-soft transition hover:scale-110 hover:bg-white">
                        <ChevronLeft className="h-6 w-6" />
                      </button>
                      <button type="button" onClick={() => goTo(index + 1)} aria-label={t.gallery.next} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum shadow-soft transition hover:scale-110 hover:bg-white">
                        <ChevronRight className="h-6 w-6" />
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
          </div>

          {/* Thumbnails — single fixed-height row, scrolls horizontally */}
          {n > 1 && (
            <div ref={thumbsRef} className="no-scrollbar mt-4 flex h-[clamp(64px,9.5vh,92px)] gap-3 overflow-x-auto px-1 pb-3 pt-1">
              {items.map((it, i) => (
                <button
                  key={it.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${it.type === "video" ? t.gallery.video : t.gallery.photo} ${i + 1}`}
                  aria-current={i === index}
                  className={`relative aspect-[4/3] h-full shrink-0 transition-all ${i === index ? "scale-105" : "opacity-60 hover:opacity-100"}`}
                >
                  <span className={`absolute inset-0 overflow-hidden ${THUMB_SHAPES[i % THUMB_SHAPES.length]}`}>
                  {it.type === "video" ? (
                    <span className="grid h-full w-full place-items-center bg-lilac text-white">
                      <Play className="h-5 w-5" fill="currentColor" />
                    </span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(it.src)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  )}
                  </span>
                  {i === index && <span aria-hidden className="absolute -bottom-2.5 left-1/2 h-2 w-5 -translate-x-1/2 rounded-full bg-pink-deep" />}
                </button>
              ))}
            </div>
          )}
        </Reveal>
      </div>

      <AnimatePresence>{open && n > 0 && <Lightbox items={items} index={index} onClose={() => setOpen(false)} onIndex={setIndex} />}</AnimatePresence>

      <Wave color="#EFE8FD" variant={2} />
    </section>
  );
}
