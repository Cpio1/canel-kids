import type { CSSProperties } from "react";

/** Soft fluffy cloud used as a background layer. */
export function Cloud({ className = "", style, tint = "#ffffff" }: { className?: string; style?: CSSProperties; tint?: string }) {
  return (
    <svg viewBox="0 0 220 110" className={className} style={style} aria-hidden focusable="false">
      <defs>
        <linearGradient id="cloud-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#49365D" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path
        d="M38 96c-20 0-32-13-32-29 0-17 14-30 31-29 4-19 21-33 41-31 13-16 40-17 55-1 6-3 13-4 20-3 21 3 35 22 32 42 15 2 27 14 27 27 0 15-12 24-28 24H38z"
        fill={tint}
      />
      <path
        d="M38 96c-20 0-32-13-32-29 0-17 14-30 31-29 4-19 21-33 41-31 13-16 40-17 55-1 6-3 13-4 20-3 21 3 35 22 32 42 15 2 27 14 27 27 0 15-12 24-28 24H38z"
        fill="url(#cloud-shade)"
      />
    </svg>
  );
}

/** Clouds slowly drifting across a section. */
export function DriftingClouds({ count = 3, top = ["8%", "22%", "60%"], className = "" }: { count?: number; top?: string[]; className?: string }) {
  const sizes = [150, 110, 190, 90];
  const durs = [85, 110, 140, 95];
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="anim-drift absolute left-0 opacity-90"
          style={{ top: top[i % top.length], width: sizes[i % 4], ["--dur" as string]: `${durs[i % 4]}s`, ["--delay" as string]: `${-i * 31}s` }}
        >
          <Cloud className="w-full drop-shadow-[0_8px_14px_rgba(73,54,93,0.08)]" />
        </div>
      ))}
    </div>
  );
}
