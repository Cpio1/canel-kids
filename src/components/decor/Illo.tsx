import { IMG, type ImgKey } from "@/data/images";
import { asset } from "@/lib/asset";
import type { CSSProperties } from "react";

type Props = {
  name: ImgKey;
  className?: string;
  style?: CSSProperties;
  /** Empty alt = decorative (hidden from screen readers). */
  alt?: string;
  priority?: boolean;
};

/** Local cartoon illustration (pre-optimised WebP with transparency). */
export function Illo({ name, className, style, alt = "", priority }: Props) {
  const img = IMG[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(img.src)}
      width={img.w}
      height={img.h}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={`pointer-events-none select-none ${className ?? ""}`}
      style={style}
    />
  );
}
