@AGENTS.md

## UI rules

- **Every UI must work in light and dark mode.** Use the colour tokens from `src/app/globals.css`
  (`bg-card`, `text-ink`, `text-brand-fg`, `border-line`…), never raw `bg-white` / hex colours for surfaces or text.
  Read `docs/theming.md` before building or changing UI, and check both themes before calling it done.
- Never show fake successes: no "connected", "scheduled" or "published" states the backend hasn't confirmed.
