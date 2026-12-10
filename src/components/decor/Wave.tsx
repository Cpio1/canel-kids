/** Wavy divider between sections. Place at the bottom of a `relative` section. */
export function Wave({ color, variant = 1, flip = false, className = "" }: { color: string; variant?: 1 | 2 | 3; flip?: boolean; className?: string }) {
  const paths = {
    1: "M0 40c120 28 240 34 360 18S600 0 720 6s240 46 360 46 240-30 360-30v58H0z",
    2: "M0 30c90-24 200-30 320-8s210 50 360 44 250-56 400-52 230 30 360 22v62H0z",
    3: "M0 56c80 0 140-38 240-38s160 40 260 40 170-44 280-44 170 42 280 42 160-26 220-30 100 10 160 14v58H0z",
  } as const;
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-[-1px] z-10 leading-[0] ${flip ? "-scale-x-100" : ""} ${className}`}>
      <svg viewBox="0 0 1440 98" preserveAspectRatio="none" className="h-[clamp(28px,5vw,70px)] w-full">
        <path d={paths[variant]} fill={color} />
      </svg>
    </div>
  );
}
