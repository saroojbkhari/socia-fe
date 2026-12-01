import { useCallback, useSyncExternalStore } from "react";
import { THEME_ATTRIBUTE, THEME_CHANGE_EVENT, THEME_STORAGE_KEY, type TTheme, type TThemePreference } from "@/constants/theme";

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  // The <head> script (constants/theme.ts) updates <html data-theme>; watch that attribute so every
  // change is seen, whatever caused it (this tab, another tab, or the OS).
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [THEME_ATTRIBUTE] });
  const onStorage = (e: StorageEvent) => e.key === THEME_STORAGE_KEY && onChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    media.removeEventListener("change", onChange);
  };
}

function readPreference(): TThemePreference {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system"; // storage blocked (private mode, policy): follow the OS
  }
}

const readTheme = (): TTheme => (document.documentElement.getAttribute(THEME_ATTRIBUTE) === "dark" ? "dark" : "light");

/**
 * The theme preference ("light" | "dark" | "system") and the theme actually shown.
 * On the server both report the defaults; the real values arrive right after hydration.
 * For icons or styles that depend on the theme, prefer CSS (`dark:` variant) so there's no flash.
 */
export default function useTheme() {
  const preference = useSyncExternalStore(subscribe, readPreference, () => "system" as const);
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as const);

  const setPreference = useCallback((next: TThemePreference) => {
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Not persisted, but still applied below for this page.
      document.documentElement.setAttribute(
        THEME_ATTRIBUTE,
        next === "dark" || (next === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light",
      );
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  /** Flip between light and dark (an explicit choice, so it stops following the OS). */
  const toggle = useCallback(() => setPreference(readTheme() === "dark" ? "light" : "dark"), [setPreference]);

  return { preference, theme, setPreference, toggle };
}
