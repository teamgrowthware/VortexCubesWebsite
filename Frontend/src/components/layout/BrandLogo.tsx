import { cn } from "@/lib/utils";
import { SITE } from "@/content/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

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
        height={compact ? 20 : 26}
        viewBox="424 872 426 253"
        aria-hidden="true"
        className="shrink-0"
      >
        <path fill="#FF741F" d="M424.5 881.2H470.6L547.7 1020.3L524.5 1062.2Z M536.3 1082.6L619.9 933.4V1015.5L559.6 1124.6Z" />
        <path fill={ink} d="M638.2 1004.8V923.5A124 124 0 0 1 848.5 941.8H801.8A84.2 84.2 0 0 0 670.5 946.5Z M638.2 1069.7L660.3 1029.6A84.2 84.2 0 0 0 803 1049.6H849.6A124 124 0 0 1 638.2 1069.7Z" />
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

