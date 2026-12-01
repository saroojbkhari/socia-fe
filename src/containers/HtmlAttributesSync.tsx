"use client";

import { useLayoutEffect } from "react";
import { SESSION_ATTRIBUTE, SESSION_COOKIE } from "@/constants/storage";
import { THEME_CHANGE_EVENT } from "@/constants/theme";

/**
 * Re-applies the <html> attributes the <head> scripts set (data-theme, data-session).
 * In development, React's Strict Mode remount resets <html> to the attributes it renders itself, which would
 * drop them. In production this is a no-op (the values are already there). Runs before paint.
 */
export default function HtmlAttributesSync() {
  useLayoutEffect(() => {
    // The theme script listens for this event and re-applies the stored / system theme.
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    if (document.cookie.split("; ").includes(`${SESSION_COOKIE}=1`)) document.documentElement.setAttribute(SESSION_ATTRIBUTE, "");
  }, []);
  return null;
}
