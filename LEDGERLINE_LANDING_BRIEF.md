# Ledgerline Landing Page: Build Brief for Claude Code

> Put this file in the repo root. Kickoff message for Claude Code:

---

## 1. Your role and the bar

You are the founding design engineer at Ledgerline. Build the marketing site at the level of the best developer-infrastructure companies: calm, precise, fast, typographically confident, and obviously built by people who understand the product deeply.

The bar, in plain terms:

- **A visitor understands what Ledgerline does within 5 seconds of landing**, and why it matters now within 30 seconds of scrolling.
- **Every animation explains something.** Motion shows data moving, agents acting, failures happening and fixes landing. Nothing moves just to look busy.
- **It feels expensive because it is restrained.** Generous whitespace, hairline borders, real typography, one accent color, zero clichés.
- **It is fast.** Lighthouse mobile 95+ for performance, 100 for accessibility, best practices and SEO.
- **It practices what we sell.** The site itself is the most agent-readable product site on the internet (see section 9, "Agent View").

---

## 2. What Ledgerline is (product truth)

Use this as the single source of truth for all copy. Do not invent features beyond it.

**One line:** Ledgerline is analytics for software whose users are AI agents.

**What it does:** It shows a company how AI agents find, use and pay for its product, across docs, API, MCP server and signup. It explains why agents fail, and it proves each fix in a sandbox before it ships.

**How it works:** Two engines feed one diagnosis layer.

1. **Production pipeline.** It captures agent activity on every surface, identifies which agent made each request, stitches events into tasks, and labels agent-started accounts through to billing.
2. **Synthetic agent lab.** It runs real coding agents on realistic tasks in sandboxes, nightly, against the customer and its category. It grades whether the agent picked the product, whether the code works, and how many turns, tokens and minutes it took.
3. **Diagnose and fix.** Failures are clustered by cause and mapped to the doc page, error message or tool that caused them. Ledgerline opens a pull request and reruns the lab on the preview to show the lift.

**Who it is for first:** developer-tool and API companies (email, auth, databases, search APIs, observability) where coding agents now choose the vendor.

**Wedge:** a free Agent Report. It shows which agents pick you versus competitors, how often agents succeed when they use you, the top three failure causes, and one concrete fix.

**North-star idea:** the system of record for agent-sourced revenue.

### Facts you may use (with sources). Do not use any other statistics.

| Claim                                                                                                                                                                                                                                                                                                | Source                                                                                                               |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Agents made 66% of measured traffic on Mintlify-hosted docs in July 2026, up from 15.2% at the start of 2026                                                                                                                                                                                         | https://www.mintlify.com/blog/state-of-docs-traffic                                                                  |
| July 2026: 213 million agent requests vs 105 million human page loads on Mintlify-hosted docs                                                                                                                                                                                                        | same                                                                                                                 |
| Adding `llms.txt` cut agent 404s per docs lookup from 2.23 (HTML) and 1.42 (Markdown) to 0.11 in a 2,400-run benchmark of Claude Code and Codex on 20 docs sites                                                                                                                                     | same                                                                                                                 |
| Agent share of docs traffic by industry, Feb → Aug 2026: Fintech & payments 20.5 → 70; Crypto & web3 24.6 → 62.5; Agent platforms & AI tooling 13 → 47.3; AI coding tools 12.3 → 46.8; AI models & inference 9.1 → 41.4; Dev infrastructure & data 15.5 → 37.9; SaaS & business apps 14.4 → 34.4 (%) | https://www.mintlify.com/data                                                                                        |
| 70% of new Supabase databases are created by agents or AI-driven tools; Supabase adds 4M databases and 1M+ users a month                                                                                                                                                                             | https://www.prnewswire.com/news-releases/supabase-announces-150m-in-new-funding-and-turso-acquisition-302896752.html |
| Over 80% of databases provisioned on Neon were created by AI agents (Databricks, May 2025)                                                                                                                                                                                                           | https://techcrunch.com/?p=3007047                                                                                    |
| Microsoft defined Agent Experience (AX) by two measures: propensity (does the agent choose you) and efficacy (does it use you correctly), Oct 6, 2026                                                                                                                                                | https://developer.microsoft.com/blog/what-is-agent-experience-ax/                                                    |
| Netlify open-sourced AXIS, a framework for scoring agent experience                                                                                                                                                                                                                                  | https://github.com/netlify/axis                                                                                      |
| Cloudflare verifies signed agents cryptographically via Web Bot Auth (launched Aug 2025)                                                                                                                                                                                                             | https://blog.cloudflare.com/signed-agents/                                                                           |

---

## 3. Truth rules (non-negotiable)

1. **No fake social proof.** No customer logos, testimonials, quotes, case studies, "trusted by" rows or user counts unless I give you real ones with permission. Leave a commented-out `<SocialProof />` slot instead.
2. **Every statistic carries a visible source.** Use a numbered footnote that links to the URL in the table above.
3. **Illustrative product data is labeled.** Every product mockup gets a small mono label reading "Illustrative data".
4. **Competitor comparisons use fictional vendors.** Never put real company names next to invented pick rates or scores. Use invented names such as "Postbox", "Relaymail" and "Sendwell", and label the sample as fictional.
5. **Agent names appear as text, never logos.** Write `claude-code`, `codex`, `cursor`, `gemini-cli` in mono as identifiers. Do not use third-party logos or brand marks.
6. **No unverifiable security claims.** Do not write "SOC 2 certified" unless I confirm it. Use the placeholder `[SECURITY_STATUS]`.
7. Put every placeholder in `content/placeholders.ts` and list them in your final report.

---

## 4. Stack and monorepo

Check npm for the current stable version of each tool before installing. Do not pin versions from memory.

- **Monorepo:** Turborepo + pnpm workspaces.
- **App:** Next.js (latest stable, App Router, React Server Components, TypeScript strict).
- **Styling:** Tailwind CSS v4 with CSS-first config. Design tokens live in one shared CSS file using `@theme`.
- **Motion:** `motion` (import from `motion/react`). Use `LazyMotion` with `domAnimation` and `m.*` components to keep the bundle small. Do not add GSAP, Lenis or any scroll-jacking library.
- **Primitives:** Radix UI (Tabs, Accordion, Dialog/Sheet, ToggleGroup), styled by us. Install only the shadcn/ui components we use, then restyle them to our tokens.
- **Icons:** `lucide-react`, used sparingly at 1.5px stroke.
- **Code highlighting:** Shiki, at build time on the server. No client-side highlighter.
- **Forms:** a Server Action with `zod` validation, a honeypot field and basic rate limiting.
- **Fonts:** `next/font/google` for Space Grotesk (display), IBM Plex Sans (text) and IBM Plex Mono (data and labels).
- **OG images:** `next/og`.
- **Testing:** Playwright for screenshots and smoke tests, `@axe-core/playwright` for accessibility.
- **Deploy target:** Vercel. Turbo remote cache is optional.

### Repo layout

```
ledgerline/
├─ apps/
│  └─ web/                         # marketing site (Next.js)
│     ├─ app/
│     │  ├─ layout.tsx
│     │  ├─ page.tsx               # composes sections in order
│     │  ├─ opengraph-image.tsx
│     │  ├─ robots.ts  sitemap.ts
│     │  ├─ index.md/route.ts      # markdown version of the page
│     │  ├─ llms.txt/route.ts
│     │  ├─ llms-full.txt/route.ts
│     │  └─ actions/request-report.ts
│     ├─ components/
│     │  ├─ sections/              # one file per section, in page order
│     │  ├─ visuals/               # AgentStream, ShiftChart, ProblemTimeline, StoryPanels, LabGrid, ReportBars, PRCard
│     │  └─ agent-view/            # AgentViewToggle, AgentViewDocument
│     ├─ content/
│     │  ├─ landing.ts             # ALL copy + data, typed
│     │  ├─ sources.ts             # footnote sources
│     │  ├─ placeholders.ts
│     │  └─ to-markdown.ts         # renders landing.ts as markdown
│     ├─ lib/ motion.ts  use-in-view-once.ts  format.ts
│     ├─ middleware.ts             # agent detection + markdown negotiation
│     └─ e2e/                      # Playwright
├─ packages/
│  ├─ ui/                          # Button, Container, Section, Eyebrow, Stat, Card, Badge, Tabs, Accordion, CodeBlock, Footnote
│  ├─ tokens/                      # tokens.css (@theme) + tokens.ts (for SVG charts)
│  ├─ eslint-config/
│  └─ typescript-config/
├─ turbo.json  pnpm-workspace.yaml  package.json
└─ CLAUDE.md                       # conventions (create it; see section 12, Phase 1)
```

**Rule:** components never hard-code copy. All words and numbers come from `content/landing.ts`. That file also feeds Agent View and `/index.md`, so the human page and the agent page can never drift apart.

---

## 5. Design system

### Direction

The look is an editorial data instrument. Think of a beautifully typeset financial ledger crossed with a terminal. The hero is dark ink and the body is warm paper. One signal-orange accent marks only what matters. All product visuals are built in code (SVG and HTML), never as stock images or 3D renders.

**Avoid:** gradient blobs, glassmorphism everywhere, purple-to-blue AI gradients, sparkle icons, emoji, stock photos, Inter or Roboto, drop shadows on everything, logo marquees, and confetti.

### Color tokens (`packages/tokens/tokens.css`)

| Token           | Hex                      | Use                                         |
| --------------- | ------------------------ | ------------------------------------------- |
| `ink`           | `#0F1A24`                | dark sections, headings on paper            |
| `ink-2`         | `#1E2A36`                | body text on paper, dark cards              |
| `paper`         | `#F6F4EF`                | page background                             |
| `card`          | `#FFFDF9`                | cards on paper                              |
| `line`          | `#E2DED5`                | hairlines on paper                          |
| `line-strong`   | `#CFC9BE`                | axes, table rules                           |
| `body`          | `#4A5563`                | secondary text on paper                     |
| `muted`         | `#5F6672`                | captions, footnotes (passes 4.5:1 on paper) |
| `data-grey`     | `#B8B3A8`                | non-highlighted data marks                  |
| `signal`        | `#D9622B`                | accent fills, the one highlighted mark      |
| `signal-text`   | `#B54E1D`                | accent text on paper (4.6:1)                |
| `signal-on-ink` | `#F08A4B`                | accent text on dark (7:1)                   |
| `mist`          | `#B9C4CF`                | secondary text on dark                      |
| `line-on-ink`   | `rgba(246,244,239,0.12)` | hairlines on dark                           |

Contrast rule: body text needs 4.5:1 or better, and text 32px or larger needs 3:1. Never put small text on `signal`.

### Typography

| Role            | Font              | Desktop | Mobile | Notes                                     |
| --------------- | ----------------- | ------- | ------ | ----------------------------------------- |
| Display (H1)    | Space Grotesk 600 | 88/92   | 48/52  | letter-spacing −0.03em                    |
| H2              | Space Grotesk 600 | 56/62   | 36/42  | −0.02em, max 18 words                     |
| H3              | Space Grotesk 600 | 28/34   | 22/28  |                                           |
| Big number      | Space Grotesk 600 | 96/96   | 64/64  | `tabular-nums`                            |
| Body L          | IBM Plex Sans 400 | 20/32   | 18/28  | max width 62ch                            |
| Body            | IBM Plex Sans 400 | 17/28   | 16/26  |                                           |
| Eyebrow / label | IBM Plex Mono 500 | 13/16   | 12/16  | uppercase, 0.14em tracking, `signal-text` |
| Data / code     | IBM Plex Mono 400 | 14/22   | 13/20  |                                           |

### Layout

- 12-column grid, content max-width 1240px, 24px gutters, side padding 24px on mobile and 40px on desktop.
- Section vertical rhythm is 160px on desktop, 120px on tablet and 88px on mobile.
- Radii: 10px for controls, 16px for cards, 24px for large panels.
- Borders are 1px hairlines. Use at most one soft shadow per page section: `0 1px 0 rgba(15,26,36,.04), 0 12px 40px rgba(15,26,36,.06)`.
- The brand mark is four horizontal bars narrowing downward, like a funnel, with the last bar in `signal`. Build it as an inline SVG component.

### Components (`packages/ui`)

Build these primitives:

- `Button` with variants `primary` (signal fill, ink text), `secondary` (hairline outline) and `ghost`. Sizes are md and lg.
- `Container`, `Section` (handles rhythm and dark/light theme), `Eyebrow`, `Stat` (number, label, footnote), `Card`, `Badge` (mono pill), `Tabs`, `Accordion`, `CodeBlock` (Shiki output plus a copy button) and `Footnote` (superscript link to a sources list).

Every interactive element needs a visible focus ring: 2px `signal`, offset 2px.

---

## 6. Motion system

Put shared variants and tokens in `lib/motion.ts`. Wrap the app in `<MotionConfig reducedMotion="user">`.

| Token           | Value                                                         |
| --------------- | ------------------------------------------------------------- |
| `dur.micro`     | 150ms (hover, press)                                          |
| `dur.base`      | 300ms (UI state)                                              |
| `dur.reveal`    | 600ms (section entrances)                                     |
| `dur.story`     | 800ms (data animations)                                       |
| `ease.out`      | `cubic-bezier(0.22, 1, 0.36, 1)`                              |
| `ease.inOut`    | `cubic-bezier(0.65, 0, 0.35, 1)`                              |
| `spring.layout` | `{ type: "spring", stiffness: 400, damping: 40 }` (no bounce) |
| `stagger`       | 60ms between children, at most 6 staggered items              |

**Rules:**

1. Animate only `transform` and `opacity`. SVG chart animations may also animate SVG attributes such as `cx` and line endpoints. Never cause layout shift.
2. Use the standard reveal: `y: 16 → 0`, `opacity: 0 → 1`, `dur.reveal`, `ease.out`. It fires once, when the element is 15% into the viewport.
3. **Never animate the hero H1 in.** It must paint instantly because it is the LCP element.
4. No scroll-jacking. Scroll-linked sections use native scroll with `position: sticky` and Motion's `useScroll` / `useTransform`.
5. The only infinite animation is the hero agent stream. Pause it when the panel is off screen or the tab is hidden.
6. **Reduced motion:** remove all movement. Use 150ms opacity fades at most, render scroll-linked sections in their final state as normal stacked content, and show the stream as a static list.
7. Hover states: buttons lift 1px and their background shifts. Cards change border color only. Nothing grows.

---

## 7. Page map (in order)

| #   | Section id     | Theme       | Purpose                                |
| --- | -------------- | ----------- | -------------------------------------- |
| 0   | `announcement` | ink         | point to the free report               |
| 1   | `nav`          | adaptive    | navigation + Agent View toggle         |
| 2   | `hero`         | ink         | what we do, in 5 seconds               |
| 3   | `agents`       | ink         | the agents we see                      |
| 4   | `shift`        | paper       | proof: agents became the majority user |
| 5   | `problem`      | paper       | the blind spot, made visceral          |
| 6   | `insight`      | signal band | the one idea to remember               |
| 7   | `how`          | paper       | how it works, as a sticky story        |
| 8   | `product`      | paper       | capabilities, as a bento grid          |
| 9   | `report`       | ink         | an interactive sample Agent Report     |
| 10  | `install`      | paper       | live in an afternoon                   |
| 11  | `why-now`      | paper       | why this is possible now               |
| 12  | `for-teams`    | paper       | who it is for                          |
| 13  | `trust`        | paper       | neutrality and privacy                 |
| 14  | `pricing`      | paper       | start free                             |
| 15  | `manifesto`    | ink         | the category statement                 |
| 16  | `faq`          | paper       | objections, answered                   |
| 17  | `get-report`   | ink         | conversion                             |
| 18  | `footer`       | ink         | links and legal                        |

---

## 8. Section specs

Each section lists its **goal, copy, layout, visual, motion, build steps and acceptance criteria**. Copy goes in `content/landing.ts` exactly as written here. I'll edit wording there later.

### S0 · Announcement bar

- **Goal:** route warm visitors to the wedge.
- **Copy:** `New: the free Agent Report for developer tools. See which agents pick you →`
- **Layout:** one line, 40px tall, centered, mono 13px, `mist` text on `ink` with a `line-on-ink` bottom border. Links to `#get-report`.
- **Behavior:** dismissible with an × button. Store the dismissal in `localStorage` wrapped in try/catch. Reserve the height on the server so dismissing it causes no CLS on reload.
- **Motion:** the arrow nudges 3px right on hover (`dur.micro`). Nothing animates on load.
- **Done when:** it is keyboard dismissible and causes no layout shift.

### S1 · Navigation

- **Goal:** orient the visitor and put the CTA and the Agent View toggle always within reach.
- **Content:**
  - Left: brand mark and wordmark "Ledgerline".
  - Center: How it works · Product · Why now · Pricing · FAQ, as anchor links.
  - Right: an `Agent View` segmented toggle (Human | Agent), a "Sign in" link hidden behind a feature flag until it is real, and a primary button "Get free report".
- **Behavior:**
  - Sticky, 64px tall.
  - Over the dark hero it is transparent with light text. After 24px of scroll it switches to `paper` at 85% opacity with a 12px backdrop blur, a hairline bottom border and dark text.
  - The active section's link gets an underline in `signal`, tracked with IntersectionObserver.
  - On mobile, the links move into a Radix Dialog sheet and the CTA stays visible.
- **Motion:** background and border transition over `dur.base`. The mobile sheet slides down 12px and fades in over 300ms. The active underline moves between links with a shared `layoutId`.
- **Done when:** every link reaches its section with the heading not hidden under the nav (`scroll-margin-top: 88px`), and Tab order is logical.

### S2 · Hero

- **Goal:** state exactly what Ledgerline does, and show it happening.
- **Copy:**
  - Eyebrow: `AGENT ANALYTICS`
  - H1: **"Your biggest users are AI agents. See what they do."**
    - A/B alternates, stored in content and not shown: "See the users that never see your UI." and "Your users are agents now. Can you see them?"
  - Sub: "Ledgerline shows how AI agents find, use and pay for your product, across docs, API, MCP and signup. Then it shows why they fail, and proves the fix before you ship."
  - Primary CTA: `Get your free Agent Report` → `#get-report`
  - Secondary CTA: `See how it works` → `#how`
  - Microcopy under the CTAs: "Free for developer tools. The report needs no integration."
- **Layout:**
  - Desktop splits 5/12 copy and 7/12 visual, with both columns top-aligned and the hero about 92vh tall.
  - Mobile stacks the copy and then the visual.
  - The background is `ink` with a static dot grid: a 1px dot every 28px at 6% opacity, made with a CSS radial gradient and faded out at the edges with a mask.
- **Visual: `AgentStream` panel** (built in HTML, labeled "Illustrative data").
  - Header row: `Live agent activity`, a pulsing 6px `signal` dot, and a mono label "Illustrative data".
  - Tabs: `Stream` | `Funnel`.
  - Stream rows use mono 13px with the columns time · agent · surface · action · status. The fixtures live in content. For example:
    - `14:02:11 · claude-code · docs · GET /docs/quickstart.md · 200`
    - `14:02:14 · codex · api · POST /v1/api-keys · 201`
    - `14:02:19 · cursor · api · POST /v1/send · 403`
    - `14:02:20 · cursor · api · POST /v1/send · 403 (retry 2)`
    - `14:02:31 · gemini-cli · mcp · tools/call send_email · ok`
  - Status pills: 2xx are grey outline, 4xx are `signal` outline with `signal-on-ink` text, and `ok` is grey.
  - A footer KPI strip shows three stats: "Agent share of signups 58%", "First working call 43%" and "Top failure: 403 on first send".
  - The Funnel tab shows four horizontal bars (Signed up 1,860 · API key 1,420 · First working call 610 · Paid 92), with the "First working call" bar in `signal`.
- **Motion:**
  - The eyebrow, sub, CTAs and panel use the standard reveal with a 60ms stagger. The H1 does not animate.
  - A new stream row enters every 1.1s. It slides down from `y: -8` with opacity, the list uses a `layout` spring, and at most 7 rows are kept. A 403 row flashes its border to `signal` once over 600ms.
  - KPI numbers tick when a 403 lands, for example 43% → 42% → 43%, a subtle and "live" movement.
  - Switching to the Funnel tab grows the bars from 0 width with a 60ms stagger.
  - Pause the stream when it is off screen or the tab is hidden. Under reduced motion, show 7 static rows.
- **Build steps:**
  1. Write the copy and fixtures in `content/landing.ts`.
  2. Build `AgentStream` as a client component, lazy-hydrated with dynamic import and `ssr: true` so the static rows render on the server.
  3. Put the dot grid on a background layer.
  4. Wire the CTAs to their anchors.
- **Done when:** LCP is the H1 text; the stream runs at 60fps; it is fully legible at 390px wide; and the "Illustrative data" label is visible.

### S3 · Agents strip

- **Goal:** show that we speak the language of agents.
- **Copy:** label "Built for the agents your users already run". Then the identifiers in mono: `claude-code` · `codex` · `cursor` · `gemini-cli` · `chatgpt-agent` · `any MCP client`. The final list comes from `content`, and I will confirm what we support at launch.
- **Layout:** one centered row with `mist` text, a 1px divider above and 48px padding.
- **Motion:** the items fade in with a 40ms stagger. Hovering an identifier brightens it to `paper`. There is no marquee.

### S4 · The shift (proof)

- **Goal:** prove with sourced data that agents are now the majority user.
- **Copy:**
  - Eyebrow `THE SHIFT`.
  - H2: "In 2026, agents became the majority user of developer software."
  - Three `Stat` cards:
    - **66%**: "of traffic on Mintlify-hosted docs came from agents in July 2026, up from 15% in January" [fn: Mintlify midyear report]
    - **70%**: "of new Supabase databases are created by agents or AI tools" [fn: Supabase]
    - **80%+**: "of Neon databases were provisioned by AI agents" [fn: Databricks/TechCrunch]
  - Chart title: "The shift took six months and reached every industry". The chart is followed by a source line.
- **Visual: `ShiftChart`**, a dumbbell chart in SVG with the 7 industries from the facts table, sorted by August value.
  - The February dot is `data-grey` and the August dot is `signal`.
  - A dashed vertical line at 50% is labeled "Agents outnumber humans".
  - Industry labels are HTML, not SVG text, so they stay crisp and accessible. The August values sit in a right-hand column.
  - Provide an accessible `<table>` fallback, visually hidden, holding the same data.
- **Motion:**
  - The stats count up from 0 over `dur.story` with `ease.out`, once, on entering view.
  - In the chart, all dots start at their February value. On entering view, each August dot travels to its August position while the connecting line grows with it (800ms, 70ms stagger, top row first), and the values count up.
  - Under reduced motion, everything shows in its final state.
- **Done when:** every number has a footnote link that resolves; the chart is readable at 390px (the label column stacks above each track); and screen readers get the table.

### S5 · The problem

- **Goal:** make the blind spot visceral: the dashboard says "1 new signup" while the customer is gone.
- **Copy:**
  - Eyebrow `THE PROBLEM`.
  - H2: "Your analytics can't see your fastest-growing users."
  - Body: "Agents don't click, scroll or file tickets. They read your docs as text, call your API, hit an error, and quietly switch to a competitor. Your dashboard records one healthy signup."
  - Left card (`ink`), titled "What your dashboard shows": big **"1 new signup"**, then "0 page views · 0 clicks · 0 support tickets · 0 churn events".
  - Right column, titled "What the agent actually did":
    1. Reads four docs pages as Markdown
    2. Creates an account through your API
    3. First call returns `403 Forbidden`
    4. Retries four times, same error
    5. **Installs a competitor instead**
    6. Tells its user: "Done."
  - Footnote: "Illustrative session."
- **Layout:**
  - Desktop: the section is 220vh tall, with a sticky inner frame that is 100vh tall and holds both columns.
  - Mobile: no sticky frame; the steps reveal one by one as each enters the viewport.
- **Motion (scroll-linked, desktop):**
  - Section scroll progress from 0 to 1 maps to steps 1 through 6. Each step's number circle fills and its text darkens as it activates. A thin vertical progress line draws down beside the steps.
  - At step 5 the line and step text turn `signal`, and the left card's "1 new signup" crossfades to **"1 customer lost"** with the subline "Your dashboard still says: healthy." That crossfade is the emotional beat of the page.
  - At step 6 the left card fades back to "1 new signup", the irony landing.
  - Under reduced motion, show everything in its final state with step 5 highlighted.
- **Done when:** the beat at step 5 is unmistakable, and nothing jitters during fast scrolling (use `useTransform` with clamping and no React state per frame where avoidable).

### S6 · Insight band

- **Goal:** the one sentence a visitor should repeat.
- **Copy:** big text "Agents are invisible in production, but perfectly testable in a sandbox." Smaller line: "Ledgerline joins the two."
- **Layout:** a full-bleed `signal` background with `ink` text at display size (64–72px on desktop), left-aligned in the container, with 140px of padding.
- **Motion:** a scroll-linked word reveal. Each word's opacity runs from 0.2 to 1 as the band crosses the middle of the viewport. Under reduced motion, show it static at full opacity.

### S7 · How it works (signature sticky story)

- **Goal:** explain the whole system in six steps that a CTO and a head of developer relations both understand.
- **Copy:**
  - Eyebrow `HOW IT WORKS`.
  - H2: "Two engines. One answer."
  - Intro: "Production data shows what agents did. Our agent lab shows why, and proves each fix before it ships."
- **Steps** (left column: number, title, body; right side: a sticky visual panel):

| #   | Title              | Body                                                                                                                                    | Right-panel visual                                                                                                          |
| --- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 01  | Capture            | "Add a few lines to your docs edge, API gateway, MCP server and signup flow. Every agent touchpoint lands in one stream."               | Five source chips (Docs, API, MCP, CLI & SDKs, Signup & billing) send pulses along lines into one stream bar                |
| 02  | Identify           | "Signed agents, MCP client names, declared user agents and SDK tags tell us which agent made each request, and how sure we are."        | One stream row expands into an identity card (agent, harness, surface, signature ✓) with a confidence meter filling to 0.94 |
| 03  | Follow the account | "We stitch docs reads, signups, keys and calls into one journey, and keep the account's agent attribution all the way through billing." | Dots for events connect into a path that ends at a "Paid" node with a revenue tag                                           |
| 04  | Test in the lab    | "Real coding agents run realistic tasks in sandboxes every night, against you and your category."                                       | A grid of 5 harnesses × 8 tasks; cells fill pass (grey) or fail (`signal`) in a sweep                                       |
| 05  | Diagnose           | "Failures cluster by cause and map to the doc page, error message or tool that triggered them."                                         | Scattered failure dots drift together into three labeled clusters; the biggest reads "403 on first send · 38%"              |
| 06  | Fix and verify     | "Ledgerline opens a pull request, reruns the lab on your preview, and shows the lift before you merge."                                 | A pull-request card with a diff snippet (an error message rewrite), then a result bar animating from "72%" to "90%"         |

- **Layout:**
  - Desktop: the left column (5/12) scrolls, with each step about 70vh tall. The right panel (7/12) is sticky and vertically centered. A thin progress rail with six dots sits at the far left.
  - Mobile: each step stacks with its own visual under it.
- **Motion:**
  - The active step is set by IntersectionObserver on the step blocks (threshold 0.5). Inactive steps sit at 40% opacity.
  - The right panel crossfades between visuals (`dur.base`) and runs each visual's own animation (`dur.story`) on activation.
  - Each visual is built once, and its internal animation replays when its step becomes active again.
  - Under reduced motion, every step shows its final visual state, stacked.
- **Done when:**
  - Reading only the six titles tells the whole story.
  - The panel never covers text.
  - Each visual carries an `aria-label` describing its point.

### S8 · Product (bento grid)

- **Goal:** show the concrete capabilities as product, not prose.
- **Copy:** Eyebrow `PRODUCT`. H2: "One place for every agent that touches your product."
- **Cards** (a 3-column bento on desktop where the first card spans 2 columns; one column on mobile):

| Card     | Title                | Body                                                                                                 | Micro-visual                                                |
| -------- | -------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| A (wide) | Agent funnel         | "Docs read → signup → API key → first working call → paid, split by agent."                          | Horizontal funnel bars with an agent filter chip row        |
| B        | Share of agent picks | "When a task doesn't name a vendor, how often do agents choose you, and who do they choose instead?" | A donut-free stacked bar showing "you vs category"          |
| C        | Failure clusters     | "Every failure grouped by cause, linked to the exact page, error or tool."                           | Three cluster pills with counts                             |
| D        | Verified fixes       | "Pull requests for docs, errors and MCP schemas, each proven in the lab first."                      | A mini PR card with a green check                           |
| E        | Model-release alerts | "A new model ships overnight. By morning you know if agents still succeed with you."                 | An alert toast: "codex vNext: efficacy −12 pts on /v1/send" |
| F        | Warehouse export     | "Agent events and revenue land in Snowflake or BigQuery next to your own data."                      | A table schema snippet in mono                              |

- **Motion:** the cards reveal with a 60ms stagger. On hover (desktop), each card's micro-visual plays one short loop (≤1.2s) and the border shifts to `line-strong`. Nothing scales.
- **Done when:** each card is understandable without hovering, since touch devices can't hover.

### S9 · Sample Agent Report (interactive)

- **Goal:** let visitors feel the wedge, which is seeing who agents pick, before handing over an email.
- **Copy:**
  - Eyebrow `THE AGENT REPORT`.
  - H2: "Find out if agents pick you."
  - Sub: "We run real coding agents on 50 tasks in your category, in five popular stacks, and show you who they choose and why."
  - Label: "Sample report · fictional vendors and numbers".
- **Layout:** an `ink` section holding a large panel.
  - Left side: category tabs (Email APIs · Auth · Databases), then horizontal bars showing "Share of agent picks" for 4 fictional vendors, with "Postbox (you)" highlighted in `signal`.
  - Right side: "Why agents skipped you" with three reasons and the percent of runs for each, then "The fix that would move you most" with one line.
  - Bottom: CTA `Get your real report`.
- **Fixtures:** fictional vendor names and numbers per tab, kept in content.
- **Motion:** switching tabs reorders and resizes the bars with a `layout` spring, and the numbers count to their new values over 400ms. The reasons list crossfades.
- **Done when:** it is fully keyboard operable with Radix Tabs and arrow keys, and the fictional-data label is always visible.

### S10 · Install

- **Goal:** prove it is easy, and speak to engineers.
- **Copy:**
  - Eyebrow `INSTALL`.
  - H2: "Live in an afternoon."
  - Three steps: 1 "Add the edge snippet to your docs and API." · 2 "Wrap your MCP server." · 3 "Connect billing to see revenue."
  - Note: "We see requests to your product. Never the conversation between a person and their agent."
- **Code tabs:** Next.js middleware · Cloudflare Worker · MCP server (TypeScript) · Python (FastAPI). Example shape:

```ts
// middleware.ts
import { ledgerline } from "@ledgerline/next";
export default ledgerline({ key: process.env.LEDGERLINE_KEY });
```

```ts
// mcp-server.ts
import { withLedgerline } from "@ledgerline/mcp";
const server = withLedgerline(createServer(), {
  key: process.env.LEDGERLINE_KEY,
});
```

The package names and API shape are placeholders. List them in `placeholders.ts`, since they must match the real SDK before launch.

- **Motion:** switching tabs crossfades over 200ms with a fixed block height so nothing shifts. The copy button morphs its icon to a check for 1.5s.
- **Done when:** code is highlighted at build time, nothing shifts on tab change, and copying works on mobile.

### S11 · Why now

- **Copy:** Eyebrow `WHY NOW`. H2: "Three things became true in the last 18 months."

| Card | Big text  | Title                                | Body                                                                                                       | Footnote           |
| ---- | --------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------- | ------------------ |
| 1    | 15% → 66% | Agents became the majority           | "Agent share of traffic on Mintlify-hosted docs, January to July 2026."                                    | Mintlify           |
| 2    | Verified  | Agents became identifiable           | "Signed agents (Web Bot Auth), MCP client names and declared user agents make agent traffic attributable." | Cloudflare         |
| 3    | AX        | Agent experience became a discipline | "Microsoft defined AX metrics. Netlify open-sourced AXIS. The practice now has owners and budgets."        | Microsoft, Netlify |

- **Motion:** standard reveal with stagger. In card 1, "15%" counts up to "66%".

### S12 · Who it's for

- **Copy:** Eyebrow `FOR TEAMS`. H2: "Built for the people who own your growth."
- **Tabs:**
  - **Developer relations:** "Know which agents pick you, and why they don't." Three bullets: pick-rate by agent and stack · the docs pages agents fail on · proof your docs work moved revenue.
  - **Growth:** "Treat agents as a channel." Bullets: the agent funnel · attribution through billing · agent vs human cohorts.
  - **Product & engineering:** "Fix what breaks agents before it costs you." Bullets: failure clusters · error-message rewrites · regression alerts on every model release.
  - **Leadership:** "One number for the board: agent-sourced revenue."
- **Motion:** the tab indicator slides with a shared `layoutId`. Content crossfades over 200ms.

### S13 · Trust and neutrality

- **Copy:** Eyebrow `TRUST`. H2: "Neutral by design. Private by default."
- **Four items:**
  - "Not owned by any model provider. Every agent is measured the same way."
  - "No prompts, ever. We see requests to your product, not the conversation behind them."
  - "PII redacted at ingest. You control retention."
  - "`[SECURITY_STATUS]`"
- **Layout:** a 4-column grid on desktop and 2 on tablet. Each item has an icon, a title and one line.
- **Motion:** standard reveal only.

### S14 · Pricing

- **Copy:** Eyebrow `PRICING`. H2: "Start with a free report." Note: "Pricing is in beta."

| Tier       | Price                    | For                                  | Includes                                                     | CTA             |
| ---------- | ------------------------ | ------------------------------------ | ------------------------------------------------------------ | --------------- |
| Free       | $0                       | Seeing where you stand               | Monthly Agent Report for one category                        | Get free report |
| Growth     | from `[GROWTH_PRICE]`/mo | Teams with live agent traffic        | Production telemetry, weekly lab runs, alerts                | Talk to us      |
| Scale      | Custom                   | Companies where agents drive revenue | Nightly lab, benchmarks, fix pull requests, warehouse export | Talk to us      |
| Enterprise | Custom                   | Multiple products                    | Custom task suites, SSO, data residency                      | Talk to us      |

- **Layout:** four columns, with Growth highlighted by a `signal` top border and a "Most teams start here" mono label.
- **Motion:** standard reveal. On hover, a card's border shifts. No scaling.

### S15 · Manifesto

- **Copy** (three lines, display size, on `ink`):
  - "Web analytics measured the web."
  - "Attribution measured mobile."
  - "**Ledgerline measures the agent era.**" (the last line in `signal-on-ink`)
- **Motion:** each line reveals as it reaches mid-viewport (opacity 0.15 → 1, `y: 24 → 0`), and the third line holds a beat longer. Under reduced motion, show it static.

### S16 · FAQ

- **Copy:** H2 "Questions, answered." Use a Radix Accordion that allows only one item open at a time.

1. **Is this SEO or GEO?** No. GEO tools measure what chatbots say about your brand. Ledgerline measures whether agents can actually use your product, and what that is worth.
2. **How do you know a request came from an agent?** We combine cryptographic signatures, declared clients, MCP client names, SDK tags and behavior, give every label a confidence score, and attribute at the account level.
3. **Do you see my users' prompts?** No. We see requests to your product, never the conversation between a person and their agent.
4. **Which agents do you support?** `[SUPPORTED_AGENTS]`. Coding agents first, then browser agents and any MCP client.
5. **How is this different from LangSmith or PostHog?** Those observe agents you build, or humans in your UI. Ledgerline measures outside agents using your product.
6. **Do I need to change my product?** Usually not. Most fixes land in docs, error messages and MCP tool descriptions.
7. **What's in the free report?** Your pick rate against your category, your success rate when named, your top three failure causes, and one concrete fix.
8. **Will you show agents different content than humans?** No. We improve the content both read. We never cloak.

- **Motion:** opening an item animates its height via the Radix CSS variable over 250ms with `ease.out`, and the chevron rotates.

### S17 · Get the report (conversion)

- **Copy:**
  - H2: "See your product the way agents do."
  - Sub: "Tell us where to look. We'll run the agents and send your report."
  - Fields: Work email · Product or docs URL · Category (select: Email & messaging, Auth, Databases & backend, Search & data APIs, Observability, Other).
  - Button: `Get my free Agent Report`.
  - Legal microcopy with a link to `[PRIVACY_URL]`.
- **Behavior:** a Server Action validates with zod, rejects honeypot submissions, rate-limits by IP, and POSTs JSON to `process.env.REPORT_WEBHOOK_URL`. It shows inline errors. Success state: "Report queued. We'll email you within `[REPORT_SLA]`."
- **Motion:** while pending, the button shows a 3-dot mono loader. On success, the form height animates to the success card, and a single `signal` funnel-mark draws in with an SVG path-length animation over 600ms.
- **Done when:** it works without JavaScript (progressive enhancement), errors are announced through `aria-live`, and no third-party script loads.

### S18 · Footer

- **Layout:** `ink` background.
  - Brand mark and wordmark, with the line "Analytics for software whose users are AI agents."
  - Link columns: Product (How it works, Agent Report, Pricing) · Company (About `[PLACEHOLDER]`, Careers `[PLACEHOLDER]`, Contact) · For agents (`/llms.txt`, `/index.md`).
  - Bottom row: © year Ledgerline, Privacy, Terms, plus the mono line "This site is built to be read by agents. Try Agent View ↑".

---

## 9. Signature feature: Agent View

This is the detail people will screenshot. It proves we understand the problem better than anyone.

- **What it is:** the Human | Agent toggle in the nav. Switching to **Agent** replaces the page body with the exact Markdown an AI agent receives from `/index.md`. It renders in IBM Plex Mono on `ink`, with line numbers, inside a terminal-style frame.
- **Header inside Agent View:** "This is what an AI agent reads on our site. Most product sites look like noise here. Ours is built to be read." Below it, mono stats: `≈ [N] tokens · [N] links · served as text/markdown`. Compute the token count as characters ÷ 4 and prefix it with ≈.
- **Single source:** `content/to-markdown.ts` renders `landing.ts` to Markdown. The same function feeds `/index.md`, `/llms-full.txt` and Agent View, so they can never drift.
- **URL state:** `?view=agent` makes the view shareable.
- **Motion:** use the View Transitions API (`document.startViewTransition`) where supported, as a 350ms crossfade plus a single 1px `signal` scanline that sweeps top to bottom. Fall back to a simple crossfade. Under reduced motion, switch instantly.
- **Done when:** toggling preserves scroll position as closely as possible by mapping section ids to markdown headings, and the toggle is announced to screen readers.

---

## 10. Agent-readable and SEO layer (dogfood)

1. **`/index.md`** returns the full page as Markdown (`text/markdown; charset=utf-8`).
2. **`/llms.txt`** lists a short summary and links to `/index.md`, the pricing anchor and the FAQ. **`/llms-full.txt`** returns the full Markdown.
3. **Content negotiation in `middleware.ts`:** if a request's `Accept` header prefers `text/markdown`, rewrite `/` to `/index.md`. Also log requests from known agent user agents (`ChatGPT-User`, `Claude-User`, `PerplexityBot` and others) to a structured server log. Our own site is customer zero.
4. **`robots.ts`** allows AI agents and crawlers. **`sitemap.ts`** lists `/`, `/index.md` and `/llms.txt`.
5. Add `<link rel="alternate" type="text/markdown" href="/index.md">` in the head.
6. **JSON-LD:** `Organization` and `SoftwareApplication`, with no fake ratings.
7. **Metadata:**
   - Title: "Ledgerline · Analytics for software whose users are AI agents"
   - Description (≤155 characters): "See how AI agents find, use and pay for your product. Find out why they fail, and prove the fix before you ship."
8. **OG image:** generated with `next/og`. Use an `ink` background, the brand mark, the H1 and a small funnel motif. Size 1200×630.
9. Use semantic HTML throughout: one `h1`, landmarks, section `id`s and an `aria-labelledby` on each section.

---

## 11. Performance, accessibility and quality budgets

- **Lighthouse (mobile):** Performance ≥ 95; Accessibility, Best Practices and SEO = 100.
- **Core Web Vitals:** LCP ≤ 2.0s on simulated mobile 4G, CLS ≤ 0.02, INP ≤ 150ms.
- **JavaScript:** keep initial route JS as small as possible. Lazy-load the client visuals below the fold (S5, S7, S8, S9, S10) with `next/dynamic`, and use `LazyMotion`.
- **Fonts:** subset Latin with `display: swap`. Preload only the display weight used in the H1.
- **Images:** none needed. Everything is SVG or HTML. If any image is added, use AVIF and give it explicit dimensions.
- **Accessibility:** meet WCAG 2.2 AA, keep everything keyboard reachable with visible focus, use `aria-live` for the form, give charts table fallbacks, and honor `prefers-reduced-motion`.
- **Responsive breakpoints to verify:** 390, 768, 1024, 1280, 1440, 1920.
- **Console:** zero errors and zero hydration warnings.

---

## 12. Build plan (work in phases; commit after each)

**Phase 0: Plan (no code).**

- Reply with the file tree, the component list, any version choices you found on npm, and your open questions. Wait for my go.

**Phase 1: Scaffold.**

- Create the Turborepo with pnpm and the layout from section 4. Set up `turbo.json` pipelines for `dev`, `build`, `lint`, `typecheck` and `test:e2e`.
- Create `CLAUDE.md` with our conventions:
  - copy only in `content/`;
  - tokens only from `packages/tokens`;
  - motion variants only from `lib/motion.ts`;
  - no new dependencies without asking;
  - conventional commits.
- **Checkpoint:** `pnpm build` passes.

**Phase 2: Tokens and primitives.**

- Write `tokens.css` (`@theme`) and `tokens.ts`.
- Build the fonts and the `packages/ui` primitives.
- Build a `/dev/ui` route, hidden from the sitemap, that shows every primitive in every state.
- **Checkpoint:** take Playwright screenshots of `/dev/ui`.

**Phase 3: Content and static sections.**

- Write all of `content/landing.ts`, `sources.ts` and `placeholders.ts`.
- Build sections S0–S18 with no motion, at full fidelity of layout and copy.
- **Checkpoint:** take full-page screenshots at 390, 1280 and 1440. Review them yourself against this brief and fix anything off-spec before moving on.

**Phase 4: Motion.**

- Add `lib/motion.ts` and `MotionConfig`.
- Implement motion section by section in this priority order: S2 hero stream, S5 problem beat, S7 sticky story, S4 shift chart, S9 report, then the rest.
- **Checkpoint:** record a short Playwright video scroll-through; run a reduced-motion pass and screenshot it.

**Phase 5: Agent View and agent layer.**

- Build `to-markdown.ts`, the `/index.md`, `/llms.txt` and `/llms-full.txt` routes, the middleware negotiation, and the toggle with view transitions.
- **Checkpoint:** `curl -H "Accept: text/markdown" localhost:3000/` returns Markdown.

**Phase 6: Conversion, SEO and analytics.**

- Build the Server Action form, metadata, JSON-LD, the OG image, robots and sitemap.
- **Checkpoint:** submitting the form against a local mock webhook succeeds, and errors display correctly.

**Phase 7: QA and polish.**

- Run Lighthouse (mobile and desktop), the axe scan, a keyboard-only pass, checks of every source link, and the 6-breakpoint screenshots.
- Fix every issue found. Then produce `QA_REPORT.md` with scores, screenshots and the full placeholder list.

---

## 13. Definition of done

- [ ] A first-time visitor can say what Ledgerline does after reading only the hero.
- [ ] Reading only the H2s tells the full story: shift → problem → insight → how → product → proof → install → why now → trust → pricing → CTA.
- [ ] Every statistic has a working source link; every mockup says "Illustrative data"; the competitor sample uses fictional vendors.
- [ ] There are no fake logos, testimonials, ratings or security claims.
- [ ] The hero H1 is the LCP element and does not animate.
- [ ] The S5 step-5 beat ("1 customer lost") lands clearly on desktop and mobile.
- [ ] The S7 sticky story works at 1280px and above, and stacks cleanly below that.
- [ ] Agent View, `/index.md`, `/llms.txt` and markdown negotiation all work and match the page.
- [ ] Reduced motion leaves no movement and nothing missing.
- [ ] Lighthouse and Web Vitals budgets are met; there are zero console errors.
- [ ] `QA_REPORT.md` lists all placeholders and any deviations from this brief, with reasons.

---

## 14. Open items for the founders (keep as placeholders)

- Domain, contact email and `[PRIVACY_URL]`.
- `[REPORT_WEBHOOK_URL]` (where form submissions go) and `[REPORT_SLA]`.
- `[SUPPORTED_AGENTS]` at launch.
- `[SECURITY_STATUS]`: state only what is true.
- `[GROWTH_PRICE]`.
- The SDK package names and code shape shown in S10.
- Real customer logos or quotes, only with written permission. The `<SocialProof />` slot stays hidden until then.
- Team and About page content.
