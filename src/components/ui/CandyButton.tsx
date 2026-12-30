import type { AnchorHTMLAttributes, ReactNode } from "react";

const tones = {
  pink: "bg-pink text-white shadow-[0_6px_0_0_#e0709a] hover:shadow-[0_8px_0_0_#e0709a]",
  lilac: "bg-lilac-deep text-white shadow-[0_6px_0_0_#6f50c0] hover:shadow-[0_8px_0_0_#6f50c0]",
  mint: "bg-mint-deep text-white shadow-[0_6px_0_0_#2f9e77] hover:shadow-[0_8px_0_0_#2f9e77]",
  whatsapp: "bg-whatsapp text-white shadow-[0_6px_0_0_#159a49] hover:shadow-[0_8px_0_0_#159a49]",
  white: "bg-white text-plum shadow-[0_6px_0_0_#e8dcef] hover:shadow-[0_8px_0_0_#e8dcef]",
  sun: "bg-sun text-plum shadow-[0_6px_0_0_#e9c552] hover:shadow-[0_8px_0_0_#e9c552]",
} as const;

export type Tone = keyof typeof tones;

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  tone?: Tone;
  icon?: ReactNode;
  size?: "md" | "lg" | "sm";
  external?: boolean;
  stripes?: boolean;
};

/** Rounded "candy" button rendered as a link. External links open safely. */
export function CandyButton({ tone = "pink", icon, size = "md", external, stripes, className = "", children, ...rest }: Props) {
  const sizes = {
    sm: "min-h-11 px-4 text-sm gap-2",
    md: "min-h-12 px-5 text-[0.95rem] gap-2.5",
    lg: "min-h-13 px-6 text-base gap-2.5 lg:min-h-14 lg:px-7 lg:text-lg",
  } as const;
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-extrabold transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-1 active:shadow-none ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {stripes && <span aria-hidden className="candy-stripes absolute inset-0 opacity-60" />}
      {icon && <span className="relative shrink-0 transition-transform duration-300 group-hover:rotate-[-10deg] group-hover:scale-110">{icon}</span>}
      <span className="relative text-center leading-tight">{children}</span>
    </a>
  );
}
