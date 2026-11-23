import type { ArtVariant } from "@/lib/projects";

// Brand-coloured illustration used where the developer hasn't supplied renders yet.
export default function Art({
  variant,
  label,
  className = "",
  dark = true,
}: {
  variant: ArtVariant;
  label?: string;
  className?: string;
  dark?: boolean;
}) {
  const bg = dark ? "#1d2225" : "#e6dccb";
  const line = dark ? "#d6b37c" : "#7a5a34";
  const id = `g-${variant}-${dark ? "d" : "l"}`;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={line} stopOpacity="0.05" />
            <stop offset="1" stopColor={line} stopOpacity="0.32" />
          </linearGradient>
        </defs>
        {(variant === "lagoon" || variant === "residence") &&
          Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d={`M-20 ${150 + i * 13} C 80 ${130 + i * 13}, 160 ${175 + i * 13}, 260 ${150 + i * 13} S 420 ${140 + i * 13}, 440 ${150 + i * 13}`}
              fill="none"
              stroke={line}
              strokeOpacity={0.12 + i * 0.03}
              strokeWidth="1"
            />
          ))}
        {variant === "residence" &&
          [60, 120, 180, 240, 300].map((x, i) => (
            <rect key={x} x={x} y={70 + (i % 2) * 18} width="44" height={90 - (i % 2) * 18} fill={`url(#${id})`} stroke={line} strokeOpacity="0.45" />
          ))}
        {variant === "lagoon" && <ellipse cx="200" cy="215" rx="170" ry="38" fill={line} fillOpacity="0.12" />}
        {(variant === "tower" || variant === "launch") && (
          <g stroke={line} strokeOpacity="0.55" fill={`url(#${id})`}>
            <polygon points="150,300 150,90 185,40 205,300" />
            <polygon points="205,300 215,70 250,110 255,300" />
            <polygon points="110,300 112,140 140,120 150,300" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={i} x1="150" x2="205" y1={110 + i * 12} y2={110 + i * 12} strokeOpacity="0.18" />
            ))}
          </g>
        )}
        {variant === "mall" && (
          <g stroke={line} strokeOpacity="0.5" fill={`url(#${id})`}>
            <rect x="60" y="150" width="280" height="110" />
            <path d="M60 150 L200 95 L340 150" fill="none" />
            {[90, 150, 210, 270].map((x) => (
              <rect key={x} x={x} y="190" width="40" height="70" strokeOpacity="0.35" />
            ))}
            <line x1="60" x2="340" y1="180" y2="180" strokeOpacity="0.3" />
          </g>
        )}
        <line x1="0" x2="400" y1="260" y2="260" stroke={line} strokeOpacity="0.25" />
      </svg>
      {label && (
        <span className={`latin absolute bottom-4 right-5 text-sm ${dark ? "text-gold/90" : "text-accent"}`}>{label}</span>
      )}
    </div>
  );
}
