/**
 * Light / dark theme.
 *
 * The user's choice ("light", "dark" or "system") is kept in localStorage; "system" (the default) follows the OS.
 * The resolved theme is written to <html data-theme="light|dark">, which globals.css uses to swap every colour
 * token. See docs/theming.md.
 */

export type TThemePreference = "light" | "dark" | "system";
export type TTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "socia.theme";
export const THEME_ATTRIBUTE = "data-theme";
/** Fired on window after the preference changes in this tab (other tabs get the native "storage" event). */
export const THEME_CHANGE_EVENT = "socia:theme-change";

/**
 * Runs in <head> before the first paint, so the page never flashes the wrong theme. It also keeps the theme in
 * sync afterwards: when the OS setting changes (for "system"), and when another tab changes the preference.
 * Static code, no user data.
 */
export const THEME_SCRIPT = `(function(){var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");function a(){var p=null;try{p=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}var t=p==="dark"||(p!=="light"&&m.matches)?"dark":"light";d.setAttribute("${THEME_ATTRIBUTE}",t)}a();m.addEventListener("change",a);window.addEventListener("storage",function(e){if(e.key==="${THEME_STORAGE_KEY}")a()});window.addEventListener("${THEME_CHANGE_EVENT}",a)})();`;
