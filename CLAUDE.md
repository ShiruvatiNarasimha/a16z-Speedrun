# Ledgerline marketing site

The full spec is `LEDGERLINE_LANDING_BRIEF.md`. Read its section 3 ("Truth rules") before touching any copy or data.

## Commands (run from the repo root)

- `pnpm dev`: run the web app on http://localhost:3000
- `pnpm build` · `pnpm lint` · `pnpm typecheck`
- `pnpm test:e2e`: builds, then runs Playwright against `next start` on port 3210

## Conventions

- **Copy only in `apps/web/content/`.** Components never hard-code words or numbers. `content/landing.ts` feeds the page, Agent View and `/index.md`, so they can't drift apart.
- **Tokens only from `packages/tokens`.** Use the Tailwind utilities generated from `tokens.css`, or `tokens.ts` in SVG and OG code. No raw hex values in components.
- **Motion only from `apps/web/lib/motion.ts`.** Durations, easings, springs and variants live there. The standard scroll reveal is CSS plus IntersectionObserver and reads the same timing values. Animate only `transform` and `opacity`, plus SVG attributes inside charts.
- **No new dependencies without asking.**
- **Conventional commits** (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).

## Truth rules (short version)

- No logos, testimonials, customer names or user counts. The `<SocialProof />` slot stays commented out.
- Every statistic links to a footnote in `content/sources.ts`. Use only the facts in the brief's table.
- Every product mockup shows "Illustrative data". Competitor samples use fictional vendors only.
- Agent names are mono text identifiers, never logos.
- Unconfirmed facts are `[PLACEHOLDER]` strings registered in `content/placeholders.ts`.

## Stack notes

- Next.js 16: the request hook is `apps/web/proxy.ts` (the new name for `middleware.ts`). It runs on the Node runtime.
- TypeScript is pinned to 6.0.x because typescript-eslint doesn't support 7 yet. ESLint is pinned to 9.x because the plugins inside eslint-config-next don't support 10 yet.
- `next lint` no longer exists, so each package runs `eslint .` with the flat configs in `packages/eslint-config`.
- `packages/ui` ships TypeScript source. Next compiles it through `transpilePackages`, and Tailwind scans it through `@source` in `app/globals.css`. Import components by subpath: `@ledgerline/ui/button`.
- pnpm 12 blocks dependency build scripts unless they're listed under `allowBuilds` in `pnpm-workspace.yaml`.
