import { cn } from "@/lib/utils";
import { SITE } from "@/content/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

/**
 * Vector recreation faithfully matched to Vortexcubes' official uploaded VC logo
 * (dominant brand orange #FF741F, sharp geometric V + C monogram).
 */
export function BrandLogo({
  variant = "dark",
  compact = false,
  showTagline = false,
  className,
}: BrandLogoProps) {
  const ink = variant === "dark" ? "#FFFFFF" : "#111113";
  const mutedInk = variant === "dark" ? "rgba(255,255,255,0.68)" : "rgba(17,17,19,0.68)";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={compact ? 34 : 44}
        height={compact ? 22 : 28}
        viewBox="0 0 88 52"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Sharp V in official Vortex Orange #FF741F */}
        <path
          d="M2 6L22.5 47L33 25.5L26.5 14L22.5 23L13.2 6H2Z"
          fill="#FF741F"
        />
        <path
          d="M26 39L41 8L34.5 6L21.5 32.5L26 39Z"
          fill="#FF741F"
        />
        {/* Crisp open C */}
        <path
          d="M78.5 15.8C74.7 9.8 68.1 6 60.6 6C48.8 6 39.2 14.9 39.2 26C39.2 37.1 48.8 46 60.6 46C68.2 46 74.9 42.1 78.7 35.9L69.9 31.8C67.8 35.1 64.5 37.2 60.6 37.2C54.3 37.2 49.1 32.2 49.1 26C49.1 19.8 54.3 14.8 60.6 14.8C64.4 14.8 67.6 16.8 69.7 20L78.5 15.8Z"
          fill={ink}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-bold tracking-[0.06em]",
            compact ? "text-[14px]" : "text-[17px]"
          )}
        >
          <span style={{ color: ink }}>{SITE.wordmarkTop}</span>
          <span className="text-vortex">{SITE.wordmarkAccent}</span>
        </span>
        {showTagline && (
          <>
            <span className="mt-1 h-[1.5px] w-full bg-gradient-to-r from-transparent via-vortex to-transparent" />
            <span
              className="mt-1 text-[10px] font-medium tracking-[0.03em]"
              style={{ color: mutedInk }}
            >
              {SITE.tagline}
            </span>
          </>
        )}
      </span>
    </span>
  );
}

