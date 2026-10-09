# Ledgerline marketing site

The full spec is `LEDGERLINE_LANDING_BRIEF.md`. Read its section 3 ("Truth rules") before touching any copy or data.

## Commands (run from the repo root)

- `pnpm dev`: run the web app on http://localhost:3000
- `pnpm build` · `pnpm lint` · `pnpm typecheck`
- `pnpm test:e2e`: builds, then runs Playwright against `next start` on port 3210
- `pnpm --filter @ledgerline/web screenshots`: checkpoint screenshots into `apps/web/screenshots/` (gitignored; run `pnpm build` first)

## Conventions

- **Copy only in `apps/web/content/`.** Components never hard-code words or numbers. `content/landing.ts` feeds the page, Agent View and `/index.md`, so they can't drift apart.
- **Content strings support two inline marks:** `**bold**` and backtick-wrapped `code`, rendered by `lib/inline.tsx`. Statistics cite `content/sources.ts` through `<SourceRef />`. Unconfirmed values come from `P.*` in `content/placeholders.ts` and render literally. `<SmartLink />` refuses to link to a placeholder URL.
- **Copy exemption:** the `/dev/*` gallery holds scaffolding text. It's noindex and returns 404 in production.
- **Tokens only from `packages/tokens`.** Use the Tailwind utilities generated from `tokens.css`, or `tokens.ts` in SVG and OG code. No raw hex values in components.
- **Use surface-aware colors.** `Section theme="paper|ink|signal"` sets `data-surface`. Inside it, use `bg-surface`, `bg-raised`, `text-fg`, `text-fg-body`, `text-fg-secondary`, `text-fg-muted`, `border-hairline`, `border-hairline-strong` and `text-accent`, so one component works on every surface. Use raw palette names (`bg-signal`, `text-ink`) only when a color must not adapt.
- **Use the type scale.** `type-display`, `type-h2`, `type-h3`, `type-number`, `type-body-l`, `type-body`, `type-eyebrow`, `type-data`. They're fluid between 390px and 1280px.
- **Motion only from `apps/web/lib/motion.ts`.** Durations, easings, springs and variants live there. The standard scroll reveal is CSS plus IntersectionObserver and reads the same timing values. Animate only `transform` and `opacity`, plus SVG attributes inside charts.
- **No new dependencies without asking.**
- **Conventional commits** (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).

## Truth rules (short version)

- No logos, testimonials, customer names or user counts. The `<SocialProof />` slot stays commented out.
- Every statistic links to a footnote in `content/sources.ts`. Use only the facts in the brief's table.
- Every product mockup shows "Illustrative data". Competitor samples use fictional vendors only.
- Agent names are mono text identifiers, never logos.
- Unconfirmed facts are `[PLACEHOLDER]` strings registered in `content/placeholders.ts`.

## Agent layer

- `content/to-markdown.ts` renders `landing.ts` as Markdown. It is the only source for `/index.md`, `/llms-full.txt` and Agent View. Add new content there too, or the e2e test that checks every H2 appears in the Markdown fails.
- `proxy.ts` rewrites `/` to `/index.md` when Accept prefers `text/markdown`, rewrites `/?view=agent` to the static `/agent-view` route, and logs known AI agents (`lib/known-agents.ts`) as JSON lines.
- Agent View swaps the page body via `AgentViewProvider`. Section ids map to `#md-<id>` lines to keep scroll position.

## Stack notes

- Next.js 16: the request hook is `apps/web/proxy.ts` (the new name for `middleware.ts`). It runs on the Node runtime.
- TypeScript is pinned to 6.0.x because typescript-eslint doesn't support 7 yet. ESLint is pinned to 9.x because the plugins inside eslint-config-next don't support 10 yet.
- `next lint` no longer exists, so each package runs `eslint .` with the flat configs in `packages/eslint-config`.
- `packages/ui` ships TypeScript source. Next compiles it through `transpilePackages`, and Tailwind scans it through `@source` in `app/globals.css`. Import components by subpath: `@ledgerline/ui/button`.
- pnpm 12 blocks dependency build scripts unless they're listed under `allowBuilds` in `pnpm-workspace.yaml`.
