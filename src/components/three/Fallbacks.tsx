import type { GlobalMarket } from "@/content/site";
export function VortexCoreFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full bg-vortex/18 blur-[80px]" />
      <svg
        viewBox="0 0 400 400"
        className="relative h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="vcCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF741F" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#FF741F" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="180" fill="url(#vcCoreGlow)" />
        <ellipse
          cx="200"
          cy="200"
          rx="162"
          ry="62"
          fill="none"
          stroke="rgba(255,116,31,0.35)"
          strokeWidth="1"
          transform="rotate(-18 200 200)"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="178"
          ry="74"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
          transform="rotate(24 200 200)"
        />
        {/* Isometric modular cube cluster SVG */}
        {[
          [200, 118], [156, 144], [244, 144],
          [112, 170], [200, 170], [288, 170],
          [156, 196], [244, 196], [200, 222],
          [156, 248], [244, 248], [200, 274],
        ].map(([cx, cy], i) => {
          const glowing = i === 4 || i === 2 || i === 6;
          return (
            <g key={i} transform={`translate(${cx},${cy})`}>
              <polygon
                points="0,-24 22,-12 0,0 -22,-12"
                fill={glowing ? "rgba(255,116,31,0.32)" : "#1b1b21"}
                stroke={glowing ? "#FF9A4D" : "rgba(255,255,255,0.18)"}
                strokeWidth="0.9"
              />
              <polygon
                points="-22,-12 0,0 0,24 -22,12"
                fill={glowing ? "rgba(255,116,31,0.18)" : "#111115"}
                stroke={glowing ? "rgba(255,116,31,0.5)" : "rgba(255,255,255,0.1)"}
                strokeWidth="0.9"
              />
              <polygon
                points="22,-12 0,0 0,24 22,12"
                fill={glowing ? "rgba(255,154,77,0.22)" : "#15151a"}
                stroke={glowing ? "rgba(255,154,77,0.5)" : "rgba(255,255,255,0.1)"}
                strokeWidth="0.9"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
export function GlobeFallback({ activeMarket }: { activeMarket: GlobalMarket }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-64 w-64 rounded-full bg-vortex/15 blur-[90px]" />
      <svg viewBox="0 0 420 420" className="h-full max-h-[420px] w-full" aria-hidden="true">
        <circle cx="210" cy="210" r="158" fill="#0d0d11" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <ellipse cx="210" cy="210" rx="158" ry="60" fill="none" stroke="rgba(255,255,255,0.08)" />
        <ellipse cx="210" cy="210" rx="68" ry="158" fill="none" stroke="rgba(255,255,255,0.08)" />
        <ellipse cx="210" cy="210" rx="120" ry="158" fill="none" stroke="rgba(255,255,255,0.05)" />
        {/* Arc paths radiating from Indore */}
        {[
          "M 248 205 Q 165 110 105 162",
          "M 248 205 Q 208 115 182 146",
          "M 248 205 Q 230 185 215 196",
          "M 248 205 Q 290 250 322 288",
          "M 248 205 Q 170 88 122 142",
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#FF741F" strokeWidth="1.5" strokeOpacity="0.65" />
        ))}
        <circle cx="248" cy="205" r="7" fill="#FF741F" />
        <circle cx="248" cy="205" r="16" fill="#FF741F" fillOpacity="0.2" />
        <text x="248" y="230" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">
          Indore · {activeMarket.code}
        </text>
      </svg>
    </div>
  );
}
export function InnovationNexusFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-44 w-44 rounded-full bg-vortex/20 blur-[60px]" />
    </div>
  );
}
