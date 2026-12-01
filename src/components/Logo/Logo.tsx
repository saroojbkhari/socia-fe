import Link from "next/link";
import { routes, siteConfig } from "@/config/site";
import { cn } from "@/utils/common";

const BRAND = "#5048E5";

/**
 * Where the mark sits:
 * - "light": ink channel dots on a light background (default)
 * - "dark": white channel dots on ink (footer, final CTA, dark panels)
 * - "brand": reversed for brand-coloured backgrounds
 */
export type LogoTone = "light" | "dark" | "brand";

const TONES: Record<LogoTone, { dots: string; lineOpacity: number; tile: string; focus: string }> = {
  light: { dots: "currentColor", lineOpacity: 0.35, tile: BRAND, focus: "#FFFFFF" }, // ink in light mode, light in dark mode
  dark: { dots: "#FFFFFF", lineOpacity: 0.4, tile: BRAND, focus: "#FFFFFF" },
  brand: { dots: "#FFFFFF", lineOpacity: 0.5, tile: "#FFFFFF", focus: BRAND },
};

/**
 * Socia mark ("Converge"): four channels on the left flow into one workspace on the right.
 * The dot in the tile is the one thing in focus: the next post, the next reply.
 */
export function LogoMark({ size = 34, tone = "light", className }: { size?: number; tone?: LogoTone; className?: string }) {
  const t = TONES[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={cn("shrink-0", className)}>
      <path
        d="M5 6.5 17 16M5 12.5 17 16M5 19.5 17 16M5 25.5 17 16"
        fill="none"
        stroke={t.dots}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity={t.lineOpacity}
      />
      {[6.5, 12.5, 19.5, 25.5].map((cy) => (
        <circle key={cy} cx="5" cy={cy} r="2" fill={t.dots} />
      ))}
      <rect x="15.5" y="8.5" width="15" height="15" rx="4.5" fill={t.tile} />
      <circle cx="23" cy="16" r="2.4" fill={t.focus} />
    </svg>
  );
}

/** Mark + "Socia" wordmark (Space Grotesk), linking home. */
export default function Logo({
  className,
  tone = "light",
  href = routes.home,
  size = 34,
}: {
  className?: string;
  tone?: LogoTone;
  href?: string;
  size?: number;
}) {
  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex items-center gap-2.5 font-brand text-[24px] leading-none font-semibold tracking-[-0.04em]",
        tone === "light" ? "text-ink" : "text-white",
        className,
      )}
    >
      <LogoMark size={size} tone={tone} />
      {siteConfig.name}
    </Link>
  );
}
