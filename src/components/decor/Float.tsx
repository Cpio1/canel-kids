import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** float | sway | twinkle */
  kind?: "float" | "sway" | "twinkle";
  duration?: number;
  delay?: number;
  distance?: number;
  rotate?: number;
};

/** Absolutely/relatively positioned wrapper with a gentle looping CSS animation. */
export function Float({ children, className = "", kind = "float", duration, delay = 0, distance, rotate }: Props) {
  const style = {
    "--dur": duration ? `${duration}s` : undefined,
    "--delay": `${delay}s`,
    "--float": distance !== undefined ? `${-distance}px` : undefined,
    "--r": rotate !== undefined ? `${rotate}deg` : undefined,
  } as CSSProperties;
  return (
    <div aria-hidden className={`anim-${kind} ${className}`} style={style}>
      {children}
    </div>
  );
}
