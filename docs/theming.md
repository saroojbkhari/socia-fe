# Light and dark mode

Every screen supports a light and a dark theme. New UI must too. This page is the rulebook.

## How it works

- The user picks **Light**, **Dark** or **System** (default, follows the OS). The choice is saved in
  `localStorage` (`socia.theme`).
- A tiny script in `<head>` (`THEME_SCRIPT` in `src/constants/theme.ts`) sets `<html data-theme="light|dark">`
  **before the first paint**, so there's never a flash of the wrong theme. It also follows OS changes and
  changes made in other tabs.
- `src/app/globals.css` defines every colour as a **token**. The `[data-theme="dark"]` block gives each token
  its dark value. Components use tokens, so they switch automatically.
- Controls: `ThemeToggle` (sun/moon button: landing header, auth pages, app sidebar and mobile top bar) in
  `src/components/ThemeToggle`, using `useTheme()` (`src/hooks/useTheme.ts`). `ThemeSwitcher` (Light/Dark/System)
  is there too, unused for now (meant for a future Settings page); until then "System" is simply the default
  for anyone who hasn't toggled.

## Rules for new UI

1. **Use tokens, never raw colours.** No `bg-white`, `text-black`, `bg-gray-*` or `[#hex]` for UI.

   | Need                               | Use                                              |
   | ---------------------------------- | ------------------------------------------------ |
   | Page background                    | `bg-background` (landing) / `bg-surface` (app)   |
   | Card, panel, input, popover        | `bg-card`                                        |
   | Alternate / sunken area            | `bg-surface`, `bg-surface-2`                     |
   | Neutral chip, segmented control    | `bg-chip`                                        |
   | Text: primary / body / secondary / meta | `text-ink` / `text-body` / `text-subtle` / `text-faint` |
   | Borders and dividers               | `border-line`, `border-edge`, `border-hair`, `border-line-strong` |
   | Brand fill (buttons, selected)     | `bg-brand` with `text-white`, hover `bg-brand-600` |
   | Brand-coloured **text or icon**    | `text-brand-fg` (never `text-brand`: too dark on dark backgrounds) |
   | Soft brand background / border     | `bg-brand-soft`, `bg-brand-tint`, `border-brand-line` |
   | Inverted chip/button (dark on light, light on dark) | `bg-ink text-on-ink`            |
   | Status                             | `text-success` / `bg-success-soft` / `border-success-line` (also `warning`, `danger`) |

2. **White is not a surface.** `bg-white` / `text-white` only on something that is coloured in *both* themes:
   text on a brand fill, the white button on the indigo header, dots over a photo.
3. **Always-dark areas** (footer, auth side panel, overlays, badges over photos) use `bg-night` and the
   `night-*` tokens, which don't change with the theme.
4. **One-off exceptions** use the `dark:` variant, e.g. a third-party brand colour:
   `text-[#0a66c2] dark:text-[#71b7fb]`. Pastel pairs flip: `bg-[#F3E8FF] text-[#7E22CE] dark:bg-[#7E22CE]/35 dark:text-[#F3E8FF]`.
5. **Theme-dependent icons or images:** switch them with CSS (`dark:hidden` / `hidden dark:block`), not with
   `useTheme()`, so the first paint is right.
6. **Black brand logos** (TikTok, X, Threads) use `currentColor` (see `PlatformIcon`), so they turn white in dark mode.
7. **Check both themes** before calling UI done: switch with the header toggle or the account menu.
   New token values must keep WCAG AA contrast (4.5:1 for text) in both themes.

## Adding a token

Add it to `@theme` in `globals.css` (light value) **and** to the `[data-theme="dark"]` block (dark value).
A token without a dark value is a bug.
