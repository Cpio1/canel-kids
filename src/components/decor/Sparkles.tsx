type Spark = { x: string; y: string; s: number; c: string; d?: number };

function Star({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
      <path d="M12 0c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12C6.5 11 11 6.5 12 0z" fill={color} />
    </svg>
  );
}

/** Little twinkling 4-point stars sprinkled over a section. */
export function Sparkles({ items, className = "" }: { items: Spark[]; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* On phones only stars near the top / bottom edge stay, so they never sit on text */}
      {items.map((p, i) => (
        <div
          key={i}
          className={`anim-twinkle absolute ${parseFloat(p.y) > 8 && parseFloat(p.y) < 84 ? "hidden sm:block" : ""}`}
          style={{ left: p.x, top: p.y, width: p.s, height: p.s, ["--delay" as string]: `${p.d ?? i * 0.45}s` }}
        >
          <Star color={p.c} />
        </div>
      ))}
    </div>
  );
}

export { Star as SparkStar };
