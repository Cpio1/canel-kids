import type { CSSProperties } from "react";

/**
 * Soft, low-contrast decorative shapes for section backgrounds
 * (flowers, rings, squiggles, half-suns, drops, dotted arcs).
 * Purely decorative: aria-hidden, no pointer events, never wider than the section.
 */

type ShapeKind = "flower" | "ring" | "squiggle" | "halfsun" | "drop" | "dots" | "heart" | "arc";

type Item = {
  kind: ShapeKind;
  color: string;
  /** position (CSS values) */
  x?: string;
  y?: string;
  right?: string;
  bottom?: string;
  /** size in px (clamped on small screens by `mobile`) */
  size: number;
  rotate?: number;
  opacity?: number;
  /** hide on phones (< 640px) */
  desktopOnly?: boolean;
};

function Shape({ kind, color }: { kind: ShapeKind; color: string }) {
  switch (kind) {
    case "flower":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="50" cy="26" rx="15" ry="22" fill={color} transform={`rotate(${a} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="13" fill="#FFF9F3" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="7" strokeDasharray="2 13" strokeLinecap="round" />
        </svg>
      );
    case "squiggle":
      return (
        <svg viewBox="0 0 120 40" className="h-full w-full">
          <path d="M4 20c10-14 20-14 28 0s18 14 28 0 18-14 28 0 18 14 28 0" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case "halfsun":
      return (
        <svg viewBox="0 0 100 60" className="h-full w-full">
          {[...Array(9)].map((_, i) => {
            const a = Math.PI + (i / 8) * Math.PI;
            return (
              <line
                key={i}
                x1={50 + 30 * Math.cos(a)}
                y1={56 + 30 * Math.sin(a)}
                x2={50 + 44 * Math.cos(a)}
                y2={56 + 44 * Math.sin(a)}
                stroke={color}
                strokeWidth="5"
                strokeLinecap="round"
              />
            );
          })}
          <path d="M26 56a24 24 0 0 1 48 0z" fill={color} />
        </svg>
      );
    case "drop":
      return (
        <svg viewBox="0 0 60 80" className="h-full w-full">
          <path d="M30 2C40 22 56 36 56 52a26 26 0 0 1-52 0C4 36 20 22 30 2z" fill={color} />
        </svg>
      );
    case "dots":
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full">
          {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={10 + c * 20} cy={10 + r * 20} r="4" fill={color} />))}
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 100 90" className="h-full w-full">
          <path d="M50 86C20 64 4 46 4 28 4 14 15 4 28 4c9 0 17 5 22 13C55 9 63 4 72 4c13 0 24 10 24 24 0 18-16 36-46 58z" fill={color} />
        </svg>
      );
    case "arc":
      return (
        <svg viewBox="0 0 120 60" className="h-full w-full">
          <path d="M8 56a52 52 0 0 1 104 0" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
          <path d="M26 56a34 34 0 0 1 68 0" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
  }
}

export function Shapes({ items, className = "" }: { items: Item[]; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((it, i) => {
        const style: CSSProperties = {
          left: it.x,
          top: it.y,
          right: it.right,
          bottom: it.bottom,
          width: `clamp(${Math.round(it.size * 0.6)}px, ${(it.size / 14).toFixed(2)}vw, ${it.size}px)`,
          aspectRatio: it.kind === "squiggle" ? "3 / 1" : it.kind === "halfsun" ? "5 / 3" : it.kind === "arc" ? "2 / 1" : it.kind === "drop" ? "3 / 4" : "1 / 1",
          transform: it.rotate ? `rotate(${it.rotate}deg)` : undefined,
          opacity: it.opacity ?? 0.5,
        };
        return (
          <div key={i} className={`absolute ${it.desktopOnly ? "hidden sm:block" : ""}`} style={style}>
            <Shape kind={it.kind} color={it.color} />
          </div>
        );
      })}
    </div>
  );
}
