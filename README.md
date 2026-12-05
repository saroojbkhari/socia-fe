# Socia — frontend

**All Your Socials. One Workspace.**

Socia is an all-in-one social media management platform that enables businesses and teams to connect their social accounts, create and schedule content, manage customer conversations, and collaborate from one centralized workspace.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · Redux Toolkit · axios · react-hook-form + Zod.

```bash
npm install
npm run dev      # http://localhost:3001
npm run build && npm start
npm run lint
```

Copy `.env.example` to `.env.local`: `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, Open Graph) and `NEXT_PUBLIC_API_URL` (the backend, e.g. `http://localhost:3000`). The browser calls the backend directly; its CORS allows `http://localhost:3001`.

## Pages

| URL | What |
| --- | --- |
| `/` | Marketing landing page (static, SEO-optimised) |
| `/login`, `/signup`, `/verify-email?token=…`, `/forgot-password`, `/reset-password?token=…` | Auth, calling the backend's `/auth/*` endpoints (see `docs/auth-explained.md`) |

| `/publishing` | Signed-in home: "Create post" (guarded on the server by `src/proxy.ts` and in the browser by `containers/AuthRoute`). Full-page month view; "Create post" or clicking a day opens the composer (platforms, caption with per-platform limits, media, publish now / schedule). No posts API exists yet, so a valid post is **not** saved or sent and the composer says so |

| `/publishing/scheduled`, `/drafts`, `/analytics` | Scheduled posts, Drafts and Analytics pages (shared layout `app/(app)/publishing/layout.tsx`, which holds the one composer). Empty states until the posts API and account connections exist |

The app nav is a slim icon rail (`components/Sidebar`): **Create post**, **Scheduled**, **Drafts**, **Analytics**, then **Inbox** (disabled, "Soon"), with the theme toggle and account menu at the bottom; the logo links to the app home. Create post is the signed-in home (`routes.app`): login lands there, and old `/dashboard` links redirect to it (`next.config.ts`).

Social integrations must use each platform's official API and OAuth. Never show fake connected accounts or pretend a post was published: until a backend endpoint exists, screens show empty states.

## Structure

Follows the same layout as our other React projects:

```
src/
  app/                 Next.js routes only (thin page.tsx/layout.tsx files that render a view)
    (auth)/            login, signup, verify-email, forgot-password, reset-password
    (app)/             signed-in app (layout = sidebar shell + AuthRoute, noindex)
  views/<Page>/        one folder per page: <Page>.tsx, index.ts, components/ (page-only parts)
                       (`views`, not `pages`: Next.js reserves src/pages for its Pages Router)
  components/<Name>/   shared components: <Name>.tsx + index.ts (default export)
    ui/                shadcn/ui primitives only (generated, then themed)
  state/               Redux Toolkit + RTK Query: store.ts, baseQuery.ts (createApi),
                       <feature>/<feature>Query.ts (endpoints), <feature>/slice.ts (client state)
  hooks/<feature>/     one hook per feature action, wraps the RTK Query hooks, e.g. hooks/auth/useRegister.ts
  hooks/common/        typed useDispatch / useSelector
  middlewares/         Redux middleware + error classes (errorHandler.ts)
  containers/          StoreProvider (Redux), SessionProvider (startup refresh, cross-tab logout), AuthRoute / GuestRoute (guards)
  typings/             TypeScript interfaces (I-prefix) and enums (E-prefix)
  constants/           routes-independent constants: storage keys, network, platforms, page content
  utils/               fetch.ts (axios + interceptors), request.ts, storage.ts (session: access token in memory, refresh token in localStorage), validation.ts (Zod), formHelper.ts, common.ts
  mock/                development placeholders until the backend has the endpoint (never fake connections)
  config/site.ts       site name, URLs, routes
  proxy.ts             server-side guard for app pages (session flag cookie)
```

### Calling an API

`component → hook (hooks/<feature>) → RTK Query endpoint (state/<feature>/<feature>Query.ts) → baseQuery.ts → utils/fetch.ts (axios + token refresh) → backend`

Same pattern as the reference's Journeys feature (`src copy/state/journey/journeyQuery.ts` + `hooks/journey/useJourney.ts`):

1. Types in `src/typings/<feature>.ts`.
2. Endpoints in `src/state/<feature>/<feature>Query.ts` with `baseApi.injectEndpoints`: `build.query` for reads (with `providesTags`), `build.mutation` for writes (with `invalidatesTags`). Add new tag names to `tagTypes` in `state/baseQuery.ts`. Public endpoints pass `skipAuth: true`.
3. A hook in `src/hooks/<feature>/` that wraps the generated `use…Query` / `use…Mutation` hooks; mutations return `toRequestResult(...)` → `{ ok }` / `{ ok: false, error }`.
4. In the component: `const res = await doThing(values); if (!res.ok) applyApiError(form, res.error);`

Full walkthrough: [docs/auth-explained.md](docs/auth-explained.md).

### UI: shadcn/ui

- Add a component: `npx shadcn@latest add <name>` (config in `components.json`). Files land in `src/components/ui/`.
- Theme lives in `src/app/globals.css`: shadcn tokens (`--primary`, `--muted-foreground`, …) are mapped to the Socia palette; brand tokens are utilities: `ink`, `subtle`, `faint` (text), `brand`, `brand-soft`, `brand-line` (indigo accent), `surface`, `chip`, `line`, `edge`, `hair` (surfaces and borders), `success`/`warning`/`danger` (+ `-soft`).
- Type: Space Grotesk for the wordmark only (`font-brand`), Inter Tight for headings (`font-display`), Inter for UI (`font-sans`), Geist Mono for platform codes (`font-mono`). Loaded in `app/layout.tsx`.
- Logo: `components/Logo` (`<Logo tone="light|dark|brand" />`, `<LogoMark />`), the "Converge" mark from the brand design.
- `Button` has extra brand variants: `dark`, `night` (outline on dark backgrounds) and size `xl`. For links use `<Button asChild><Link href="…">…</Link></Button>`.
- Use `text-muted-foreground` for secondary text (not `text-muted`, which is a background colour in shadcn).

### Light and dark mode

Every screen supports both (Light / Dark / System, saved per browser; sun/moon toggle in the landing header, auth pages and the app sidebar). Colours are tokens that switch with `<html data-theme>`: use `bg-card`, `text-ink`, `text-brand-fg`, `border-line`… and never `bg-white` or hex colours for surfaces and text. **Read [docs/theming.md](docs/theming.md) before building UI**, and check new screens in both themes.

### Forms: react-hook-form + Zod

- Schemas in `utils/validation.ts`; `useForm({ resolver: zodResolver(schema), defaultValues, mode: "onTouched" })`.
- Text inputs: `<TextFormField control={form.control} name="email" label="Email" />` (add `revealable` for passwords). Other controls: `Controller` + shadcn `Field`, `FieldLabel`, `FieldError` (see the terms checkbox in `views/Signup`).
- API errors: `applyApiError(form, res.error)` (`utils/formHelper.ts`) puts field errors under inputs and the rest in `errors.root`, shown in a destructive `Alert`.

### Adding an app screen

1. Create `src/app/(app)/<route>/page.tsx` (server component, export `metadata = { title }`).
2. Put the page in `src/views/<Page>/<Page>.tsx` (+ `index.ts`, page-only parts in `components/`), API calls as above.
3. Set `ready: true` on its entry in `NAV` in `src/components/Sidebar/Sidebar.tsx` (its route is in `config/site.ts` and its path already in `matcher` in `src/proxy.ts`). (The `app/(app)/` layout's `AuthRoute` guards it in the browser either way.)

### Sign-up and the user object

Sign-up asks for three things only: **Email**, **Password** and **Company** (sent as `workspaceName`, which becomes the workspace's name). The person's name isn't asked at sign-up, so `user.name` is `null` until they set it; the account menu shows their email meanwhile. Roles are `owner`, `admin`, `manager`, `editor` and `support_agent` (see `typings/auth.ts`).
