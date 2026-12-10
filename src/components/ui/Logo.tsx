/** Stylised text logo «Сәнел» with a candy star. */
export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  const letters = ["С", "ә", "н", "е", "л"];
  const colors = light ? ["#FFB3CF", "#D4C2FA", "#BDF0DC", "#FFE0CB", "#FFEFAF"] : ["#FF7EAC", "#9F7EEA", "#4FBF97", "#FF9F68", "#F2B91F"];
  return (
    <span className={`inline-flex items-end font-display font-bold leading-none tracking-tight ${className}`} aria-label="Сәнел">
      {letters.map((l, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block"
          style={{
            color: colors[i],
            transform: `translateY(${i % 2 ? -2 : 1}px) rotate(${i % 2 ? 4 : -4}deg)`,
            textShadow: light ? "none" : "0 2px 0 rgba(73,54,93,0.15)",
          }}
        >
          {l}
        </span>
      ))}
      <svg aria-hidden viewBox="0 0 24 24" className="mb-[0.55em] ml-0.5 h-[0.45em] w-[0.45em]">
        <path d="M12 0c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12C6.5 11 11 6.5 12 0z" fill="#FFD447" />
      </svg>
    </span>
  );
}
