"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import useTheme from "@/hooks/useTheme";
import type { TThemePreference } from "@/constants/theme";
import { cn } from "@/utils/common";

/**
 * Sun / moon button that flips between light and dark. The icon is picked with CSS (`dark:`), so it's right
 * on the first paint. `onBrand` styles it for the indigo landing header.
 */
export function ThemeToggle({ onBrand = false, className }: { onBrand?: boolean; className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      title="Toggle dark mode"
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-[11px] transition-colors",
        onBrand ? "text-white/85 hover:bg-white/12 hover:text-white focus-visible:outline-white" : "border border-line bg-card text-subtle hover:bg-surface hover:text-ink",
        className,
      )}
    >
      <Moon size={18} className="dark:hidden" />
      <Sun size={18} className="hidden dark:block" />
    </button>
  );
}

const OPTIONS: { value: TThemePreference; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

/** Light / Dark / System switch (radio group), for menus and settings. */
export function ThemeSwitcher({ className }: { className?: string }) {
  const { preference, setPreference } = useTheme();
  return (
    <div role="radiogroup" aria-label="Theme" className={cn("flex gap-0.5 rounded-[10px] bg-chip p-[3px]", className)}>
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const checked = preference === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={label}
            title={label}
            onClick={() => setPreference(value)}
            className={cn(
              "inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-[8px] text-[12.5px] transition-colors",
              checked ? "bg-card font-semibold text-ink shadow-xs" : "font-medium text-subtle hover:text-ink",
            )}
          >
            <Icon size={14} />
          </button>
        );
      })}
    </div>
  );
}
