import type { ReactNode } from "react";
import { Reveal } from "@/components/decor/Reveal";

/** Section heading with a hand-drawn squiggle underline. */
export function SectionTitle({
  children,
  sub,
  align = "left",
  color = "#FF91B8",
  className = "",
}: {
  children: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  color?: string;
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "text-center" : ""} ${className}`}>
      <h2 className="h-section text-plum">
        <span className="relative inline-block">
          {children}
          <svg
            aria-hidden
            viewBox="0 0 200 16"
            preserveAspectRatio="none"
            className={`absolute -bottom-2 h-3 w-[86%] ${align === "center" ? "left-[7%]" : "left-0"}`}
          >
            <path d="M3 10c20-7 34 5 52-1s32-7 50 0 34 4 50-2 28-4 42 1" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
          </svg>
        </span>
      </h2>
      {sub && <p className="mt-4 text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-semibold text-plum-soft">{sub}</p>}
    </Reveal>
  );
}
