// ALL words and numbers on the landing page. Components never hard-code copy.
// This file also feeds Agent View, /index.md and /llms-full.txt (via to-markdown.ts).
//
// Inline formatting in strings: **bold** and `code`. Nothing else.
// Product numbers below are illustrative or fictional and are labeled as such on the page.
// Sourced statistics carry a `source` that resolves through sources.ts.

import { P } from "./placeholders";
import type { SourceId } from "./sources";

export type Link = { label: string; href: string };

export type SectionId =
  | "announcement"
  | "nav"
  | "hero"
  | "agents"
  | "shift"
  | "problem"
  | "insight"
  | "how"
  | "product"
  | "report"
  | "install"
  | "why-now"
  | "for-teams"
  | "trust"
  | "pricing"
  | "manifesto"
  | "faq"
  | "get-report"
  | "footer";

export type StreamRow = {
  time: string;
  agent: string;
  surface: "docs" | "api" | "mcp" | "signup";
  action: string;
  status: string;
};

export type FunnelStep = { label: string; value: number };

export type ReportCategory = {
  id: string;
  label: string;
  vendors: readonly { name: string; share: number; you?: boolean }[];
  reasons: readonly { text: string; pct: number }[];
  fix: string;
};

const brand = "Ledgerline";

export const landing = {
  meta: {
    title: "Ledgerline · Analytics for software whose users are AI agents",
    description:
      "See how AI agents find, use and pay for your product. Find out why they fail, and prove the fix before you ship.",
    oneLine: "Ledgerline is analytics for software whose users are AI agents.",
  },

  common: {
    brand,
    illustrative: "Illustrative data",
    copyCode: "Copy code",
    copied: "Copied",
    skipToContent: "Skip to content",
    sourcesTitle: "Sources",
    sourcePrefix: "Source",
  },

  agentView: {
    header:
      "This is what an AI agent reads on our site. Most product sites look like noise here. Ours is built to be read.",
    tokensLabel: "tokens",
    linksLabel: "links",
    servedAs: "served as text/markdown",
    request: "GET /index.md",
    documentLabel: "The page as Markdown, exactly as AI agents receive it",
    announceAgent: "Agent View on. Showing the Markdown an AI agent reads.",
    announceHuman: "Human view on.",
  },

  // /llms.txt (llmstxt.org format). Link targets are relative so they resolve on any host.
  llms: {
    pagesTitle: "Pages",
    pages: [
      { label: "Home page as Markdown", href: "/index.md", note: "The full landing page, including how it works, pricing and the FAQ." },
      { label: "Pricing", href: "/#pricing", note: "Start with a free report. Pricing is in beta." },
      { label: "FAQ", href: "/#faq", note: "Questions, answered." },
      { label: "Free Agent Report", href: "/#get-report", note: "Request a report for your product." },
    ],
    optionalTitle: "Optional",
    optional: [{ label: "Full text", href: "/llms-full.txt", note: "The same page as one Markdown file." }],
  },

  // Labels used only in the Markdown rendering of the page.
  markdown: {
    illustrative: "Illustrative data",
    fictional: "Fictional sample",
    youMarker: "(you)",
    tableShare: "Share of agent picks",
    tableVendor: "Vendor",
    tableStep: "Step",
    tableAccounts: "Accounts",
    tableTier: "Tier",
    tablePrice: "Price",
    tableFor: "For",
    tableIncludes: "Includes",
    fieldsTitle: "The form asks for",
    categoryPrefix: "Category, one of",
  },

  announcement: {
    id: "announcement",
    text: "New: the free Agent Report for developer tools. See which agents pick you →",
    href: "#get-report",
    dismiss: "Dismiss announcement",
  },

  nav: {
    id: "nav",
    homeLabel: `${brand} home`,
    label: "Main",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Product", href: "#product" },
      { label: "Why now", href: "#why-now" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    agentView: {
      label: "Agent View",
      options: [
        { value: "human", label: "Human" },
        { value: "agent", label: "Agent" },
      ],
    },
    signIn: { label: "Sign in", href: P.SIGN_IN_URL },
    cta: { label: "Get free report", href: "#get-report" },
    menu: { open: "Open menu", close: "Close menu", title: "Menu" },
  },

  hero: {
    id: "hero",
    eyebrow: "AGENT ANALYTICS",
    title: "Your biggest users are AI agents. See what they do.",
    // A/B alternates. Stored, not shown.
    titleAlternates: ["See the users that never see your UI.", "Your users are agents now. Can you see them?"],
    sub: "Ledgerline shows how AI agents find, use and pay for your product, across docs, API, MCP and signup. Then it shows why they fail, and proves the fix before you ship.",
    primaryCta: { label: "Get your free Agent Report", href: "#get-report" },
    secondaryCta: { label: "See how it works", href: "#how" },
    microcopy: "Free for developer tools. The report needs no integration.",
    panel: {
      title: "Live agent activity",
      ariaLabel: "Illustrative live feed of agent requests to a developer product, with signup and activation figures.",
      tabs: { stream: "Stream", funnel: "Funnel" },
      columns: { time: "Time", agent: "Agent", surface: "Surface", action: "Action", status: "Status" },
      // Chronological. The stream shows the newest seven, newest first.
      rows: [
        { time: "14:02:11", agent: "claude-code", surface: "docs", action: "GET /docs/quickstart.md", status: "200" },
        { time: "14:02:14", agent: "codex", surface: "api", action: "POST /v1/api-keys", status: "201" },
        { time: "14:02:19", agent: "cursor", surface: "api", action: "POST /v1/send", status: "403" },
        { time: "14:02:20", agent: "cursor", surface: "api", action: "POST /v1/send", status: "403 (retry 2)" },
        { time: "14:02:31", agent: "gemini-cli", surface: "mcp", action: "tools/call send_email", status: "ok" },
        { time: "14:02:37", agent: "claude-code", surface: "signup", action: "POST /signup", status: "201" },
        { time: "14:02:42", agent: "codex", surface: "docs", action: "GET /llms.txt", status: "200" },
        { time: "14:02:48", agent: "claude-code", surface: "api", action: "POST /v1/domains", status: "201" },
        { time: "14:02:53", agent: "cursor", surface: "docs", action: "GET /docs/errors/403.md", status: "200" },
        { time: "14:02:58", agent: "gemini-cli", surface: "api", action: "POST /v1/send", status: "202" },
        { time: "14:03:04", agent: "codex", surface: "mcp", action: "tools/list", status: "ok" },
        { time: "14:03:09", agent: "claude-code", surface: "api", action: "POST /v1/send", status: "403" },
      ] satisfies readonly StreamRow[],
      visibleRows: 7,
      kpis: [
        { label: "Agent share of signups", value: "58%" },
        // Ticks to tickValue for a moment whenever a 403 lands in the stream.
        { label: "First working call", value: "43%", tickValue: "42%" },
        { label: "Top failure", value: "403 on first send" },
      ],
      funnelTitle: "Agent-started accounts, last 30 days",
      funnel: [
        { label: "Signed up", value: 1860 },
        { label: "API key", value: 1420 },
        { label: "First working call", value: 610 },
        { label: "Paid", value: 92 },
      ] satisfies readonly FunnelStep[],
      funnelHighlight: "First working call",
    },
  },

  agents: {
    id: "agents",
    label: "Built for the agents your users already run",
    // Final list is confirmed at launch: see SUPPORTED_AGENTS in placeholders.ts.
    items: ["claude-code", "codex", "cursor", "gemini-cli", "chatgpt-agent", "any MCP client"],
  },

  shift: {
    id: "shift",
    eyebrow: "THE SHIFT",
    title: "In 2026, agents became the majority user of developer software.",
    stats: [
      {
        value: 66,
        suffix: "%",
        label: "of traffic on Mintlify-hosted docs came from agents in July 2026, up from 15% in January",
        source: "mintlify-docs-traffic",
      },
      {
        value: 70,
        suffix: "%",
        label: "of new Supabase databases are created by agents or AI tools",
        source: "supabase-funding",
      },
      {
        value: 80,
        suffix: "%+",
        label: "of Neon databases were provisioned by AI agents",
        source: "techcrunch-neon",
      },
    ] satisfies readonly { value: number; suffix: string; label: string; source: SourceId }[],
    chart: {
      title: "The shift took six months and reached every industry",
      ariaLabel:
        "Dumbbell chart of agent share of docs traffic by industry, February to August 2026. Every industry rose; fintech and payments rose from 20.5% to 70%.",
      legend: { start: "February 2026", end: "August 2026" },
      threshold: { value: 50, label: "Agents outnumber humans" },
      ticks: [0, 25, 50, 75, 100],
      sourceLine: "Agent share of docs traffic on Mintlify-hosted docs, by industry, February to August 2026.",
      source: "mintlify-data" as SourceId,
      table: {
        caption: "Agent share of docs traffic by industry, February and August 2026, in percent",
        industry: "Industry",
        start: "February 2026",
        end: "August 2026",
      },
      // Sorted by August value.
      rows: [
        { industry: "Fintech & payments", start: 20.5, end: 70 },
        { industry: "Crypto & web3", start: 24.6, end: 62.5 },
        { industry: "Agent platforms & AI tooling", start: 13, end: 47.3 },
        { industry: "AI coding tools", start: 12.3, end: 46.8 },
        { industry: "AI models & inference", start: 9.1, end: 41.4 },
        { industry: "Dev infrastructure & data", start: 15.5, end: 37.9 },
        { industry: "SaaS & business apps", start: 14.4, end: 34.4 },
      ],
    },
  },

  problem: {
    id: "problem",
    eyebrow: "THE PROBLEM",
    title: "Your analytics can't see your fastest-growing users.",
    body: "Agents don't click, scroll or file tickets. They read your docs as text, call your API, hit an error, and quietly switch to a competitor. Your dashboard records one healthy signup.",
    dashboard: {
      title: "What your dashboard shows",
      value: "1 new signup",
      metrics: ["0 page views", "0 clicks", "0 support tickets", "0 churn events"],
      lost: { value: "1 customer lost", sub: "Your dashboard still says: healthy." },
    },
    timeline: {
      title: "What the agent actually did",
      steps: [
        "Reads four docs pages as Markdown",
        "Creates an account through your API",
        "First call returns `403 Forbidden`",
        "Retries four times, same error",
        "**Installs a competitor instead**",
        'Tells its user: "Done."',
      ],
      // Zero-based index of the step where the customer is lost.
      lostStep: 4,
    },
    footnote: "Illustrative session.",
  },

  insight: {
    id: "insight",
    text: "Agents are invisible in production, but perfectly testable in a sandbox.",
    sub: "Ledgerline joins the two.",
  },

  how: {
    id: "how",
    eyebrow: "HOW IT WORKS",
    title: "Two engines. One answer.",
    intro: "Production data shows what agents did. Our agent lab shows why, and proves each fix before it ships.",
    progressLabel: "Steps",
    steps: [
      {
        n: "01",
        key: "capture",
        title: "Capture",
        body: "Add a few lines to your docs edge, API gateway, MCP server and signup flow. Every agent touchpoint lands in one stream.",
        visualLabel: "Five surfaces, docs, API, MCP, CLI and SDKs, and signup and billing, feed one event stream.",
      },
      {
        n: "02",
        key: "identify",
        title: "Identify",
        body: "Signed agents, MCP client names, declared user agents and SDK tags tell us which agent made each request, and how sure we are.",
        visualLabel: "A single request expands into an identity card: claude-code, signature verified, confidence 0.94.",
      },
      {
        n: "03",
        key: "journey",
        title: "Follow the account",
        body: "We stitch docs reads, signups, keys and calls into one journey, and keep the account's agent attribution all the way through billing.",
        visualLabel: "Docs read, signup, API key and first call connect into one path that ends at a paid account.",
      },
      {
        n: "04",
        key: "lab",
        title: "Test in the lab",
        body: "Real coding agents run realistic tasks in sandboxes every night, against you and your category.",
        visualLabel: "A grid of five agents by eight tasks. Most cells pass; the send task fails for four of five agents.",
      },
      {
        n: "05",
        key: "diagnose",
        title: "Diagnose",
        body: "Failures cluster by cause and map to the doc page, error message or tool that triggered them.",
        visualLabel: "Failures group into three causes. The largest is 403 on first send, at 38% of failures.",
      },
      {
        n: "06",
        key: "fix",
        title: "Fix and verify",
        body: "Ledgerline opens a pull request, reruns the lab on your preview, and shows the lift before you merge.",
        visualLabel: "A pull request rewrites the 403 error message. The lab success rate rises from 72% to 90%.",
      },
    ],
    visuals: {
      capture: {
        sources: ["Docs", "API", "MCP", "CLI & SDKs", "Signup & billing"],
        stream: "One stream",
      },
      identify: {
        row: { time: "14:02:14", agent: "claude-code", surface: "api", action: "POST /v1/api-keys", status: "201" },
        fields: [
          { label: "Agent", value: "claude-code" },
          { label: "Harness", value: "terminal" },
          { label: "Surface", value: "api" },
          { label: "Signature", value: "verified ✓" },
        ],
        confidenceLabel: "Confidence",
        confidence: 0.94,
      },
      journey: {
        events: ["Docs read", "Signup", "API key", "First call"],
        paid: "Paid",
        revenue: "$480/mo · agent-sourced",
      },
      lab: {
        agents: ["claude-code", "codex", "cursor", "gemini-cli", "chatgpt-agent"],
        tasks: ["install", "auth", "send", "domain", "webhook", "template", "retry", "billing"],
        // [agent][task]: true = pass. Failures cluster on the task, not the agent.
        results: [
          [true, true, false, true, true, true, true, true],
          [true, true, false, true, false, true, true, true],
          [true, true, false, true, true, true, false, true],
          [true, true, false, true, true, true, true, true],
          [true, true, true, true, true, true, true, false],
        ],
        legend: { pass: "Pass", fail: "Fail" },
      },
      diagnose: {
        clusters: [
          { label: "403 on first send", pct: 38 },
          { label: "Deprecated SDK call", pct: 24 },
          { label: "MCP schema mismatch", pct: 14 },
        ],
      },
      fix: {
        pr: {
          number: "#214",
          title: "Name the missing scope in 403 errors",
          file: "src/errors.ts",
          removed: 'throw new ApiError(403, "Forbidden");',
          added: 'throw new ApiError(403, "This key can\'t send email. Add the send:email scope at /settings/keys.");',
          status: "Lab rerun on preview",
        },
        metric: "Lab success rate",
        before: 72,
        after: 90,
      },
    },
  },

  product: {
    id: "product",
    eyebrow: "PRODUCT",
    title: "One place for every agent that touches your product.",
    cards: {
      funnel: {
        title: "Agent funnel",
        body: "Docs read → signup → API key → first working call → paid, split by agent.",
        filters: ["All agents", "claude-code", "codex", "cursor", "gemini-cli"],
        steps: [
          { label: "Docs read", value: 4210 },
          { label: "Signup", value: 1860 },
          { label: "API key", value: 1420 },
          { label: "First working call", value: 610 },
          { label: "Paid", value: 92 },
        ] satisfies readonly FunnelStep[],
        highlight: "First working call",
      },
      picks: {
        title: "Share of agent picks",
        body: "When a task doesn't name a vendor, how often do agents choose you, and who do they choose instead?",
        sample: "Fictional vendors",
        youLabel: "You",
        // Matches the Email APIs tab of the sample report.
        segments: [
          { name: "Postbox (you)", share: 18, you: true },
          { name: "Relaymail", share: 41 },
          { name: "Sendwell", share: 27 },
          { name: "Letterkit", share: 14 },
        ],
      },
      clusters: {
        title: "Failure clusters",
        body: "Every failure grouped by cause, linked to the exact page, error or tool.",
        items: [
          { label: "403 on first send", count: 412 },
          { label: "Deprecated SDK call", count: 268 },
          { label: "MCP schema mismatch", count: 151 },
        ],
      },
      fixes: {
        title: "Verified fixes",
        body: "Pull requests for docs, errors and MCP schemas, each proven in the lab first.",
        pr: { number: "#214", title: "Name the missing scope in 403 errors", check: "Lab verified", lift: "+18 pts" },
      },
      alerts: {
        title: "Model-release alerts",
        body: "A new model ships overnight. By morning you know if agents still succeed with you.",
        toast: { kind: "Model release", time: "06:12", text: "coding-agent vNext: efficacy −12 pts on /v1/send" },
      },
      warehouse: {
        title: "Warehouse export",
        body: "Agent events and revenue land in Snowflake or BigQuery next to your own data.",
        table: "agent_events",
        columns: [
          { name: "ts", type: "timestamp" },
          { name: "agent", type: "string" },
          { name: "surface", type: "string" },
          { name: "account_id", type: "string" },
          { name: "revenue_usd", type: "numeric" },
        ],
      },
    },
  },

  report: {
    id: "report",
    eyebrow: "THE AGENT REPORT",
    title: "Find out if agents pick you.",
    sub: "We run real coding agents on 50 tasks in your category, in five popular stacks, and show you who they choose and why.",
    label: "Sample report · fictional vendors and numbers",
    tabsLabel: "Report category",
    metricTitle: "Share of agent picks",
    youSuffix: "(you)",
    skippedTitle: "Why agents skipped you",
    runsSuffix: "of runs",
    fixTitle: "The fix that would move you most",
    cta: { label: "Get your real report", href: "#get-report" },
    categories: [
      {
        id: "email",
        label: "Email APIs",
        vendors: [
          { name: "Relaymail", share: 41 },
          { name: "Sendwell", share: 27 },
          { name: "Postbox", share: 18, you: true },
          { name: "Letterkit", share: 14 },
        ],
        reasons: [
          { text: "Quickstart calls a deprecated `send()` signature", pct: 34 },
          { text: "`403` on first send with the default key scope", pct: 29 },
          { text: "Docs served as HTML only, so agents ran out of context", pct: 18 },
        ],
        fix: "Return a 403 that names the missing scope and links to the fix. Lab rerun: +9 pts pick share.",
      },
      {
        id: "auth",
        label: "Auth",
        vendors: [
          { name: "Gatewise", share: 38 },
          { name: "Passlane", share: 29, you: true },
          { name: "Tokenhaus", share: 21 },
          { name: "Keyward", share: 12 },
        ],
        reasons: [
          { text: "Next.js example targets the old Pages Router", pct: 31 },
          { text: "Callback URL error doesn't say which URL is wrong", pct: 22 },
          { text: "No MCP tool to create a test user", pct: 14 },
        ],
        fix: "Update the Next.js quickstart to the App Router. Lab rerun: +7 pts pick share.",
      },
      {
        id: "databases",
        label: "Databases",
        vendors: [
          { name: "Rowstack", share: 36, you: true },
          { name: "Tablefin", share: 33 },
          { name: "Shardly", share: 19 },
          { name: "Datavale", share: 12 },
        ],
        reasons: [
          { text: "Connection string format in the docs is out of date", pct: 26 },
          { text: "Free-tier limits aren't stated in the docs", pct: 19 },
          { text: "CLI login needs a browser, so agents stall", pct: 15 },
        ],
        fix: "Add a non-interactive `--token` flag to `rowstack login`. Lab rerun: +6 pts pick share.",
      },
    ] satisfies readonly ReportCategory[],
  },

  install: {
    id: "install",
    eyebrow: "INSTALL",
    title: "Live in an afternoon.",
    steps: ["Add the edge snippet to your docs and API.", "Wrap your MCP server.", "Connect billing to see revenue."],
    note: "We see requests to your product. Never the conversation between a person and their agent.",
    tabsLabel: "Integration",
    // Package names and API shapes are placeholders: see SDK_SNIPPETS in placeholders.ts.
    tabs: [
      {
        id: "next",
        label: "Next.js middleware",
        file: "middleware.ts",
        lang: "ts",
        code: `// middleware.ts
import { ledgerline } from "@ledgerline/next";

export default ledgerline({ key: process.env.LEDGERLINE_KEY });`,
      },
      {
        id: "cloudflare",
        label: "Cloudflare Worker",
        file: "worker.ts",
        lang: "ts",
        code: `// worker.ts
import { withLedgerline } from "@ledgerline/cloudflare";
import app from "./app";

export default withLedgerline(app, { keyBinding: "LEDGERLINE_KEY" });`,
      },
      {
        id: "mcp",
        label: "MCP server (TypeScript)",
        file: "mcp-server.ts",
        lang: "ts",
        code: `// mcp-server.ts
import { withLedgerline } from "@ledgerline/mcp";

const server = withLedgerline(createServer(), {
  key: process.env.LEDGERLINE_KEY,
});`,
      },
      {
        id: "fastapi",
        label: "Python (FastAPI)",
        file: "main.py",
        lang: "python",
        code: `# main.py
import os

from fastapi import FastAPI
from ledgerline.fastapi import LedgerlineMiddleware

app = FastAPI()
app.add_middleware(LedgerlineMiddleware, key=os.environ["LEDGERLINE_KEY"])`,
      },
    ] as const,
  },

  whyNow: {
    id: "why-now",
    eyebrow: "WHY NOW",
    title: "Three things became true in the last 18 months.",
    cards: [
      {
        big: "15% → 66%",
        count: { from: 15, to: 66, suffix: "%" },
        title: "Agents became the majority",
        body: "Agent share of traffic on Mintlify-hosted docs, January to July 2026.",
        sources: ["mintlify-docs-traffic"],
      },
      {
        big: "Verified",
        title: "Agents became identifiable",
        body: "Signed agents (Web Bot Auth), MCP client names and declared user agents make agent traffic attributable.",
        sources: ["cloudflare-signed-agents"],
      },
      {
        big: "AX",
        title: "Agent experience became a discipline",
        body: "Microsoft defined AX metrics. Netlify open-sourced AXIS. The practice now has owners and budgets.",
        sources: ["microsoft-ax", "netlify-axis"],
      },
    ] satisfies readonly { big: string; count?: { from: number; to: number; suffix: string }; title: string; body: string; sources: readonly SourceId[] }[],
  },

  forTeams: {
    id: "for-teams",
    eyebrow: "FOR TEAMS",
    title: "Built for the people who own your growth.",
    tabsLabel: "Team",
    tabs: [
      {
        id: "devrel",
        label: "Developer relations",
        headline: "Know which agents pick you, and why they don't.",
        bullets: [
          "Pick-rate by agent and stack",
          "The docs pages agents fail on",
          "Proof your docs work moved revenue",
        ],
      },
      {
        id: "growth",
        label: "Growth",
        headline: "Treat agents as a channel.",
        bullets: ["The agent funnel", "Attribution through billing", "Agent vs human cohorts"],
      },
      {
        id: "product",
        label: "Product & engineering",
        headline: "Fix what breaks agents before it costs you.",
        bullets: ["Failure clusters", "Error-message rewrites", "Regression alerts on every model release"],
      },
      {
        id: "leadership",
        label: "Leadership",
        headline: "One number for the board: agent-sourced revenue.",
        bullets: [],
      },
    ],
  },

  trust: {
    id: "trust",
    eyebrow: "TRUST",
    title: "Neutral by design. Private by default.",
    items: [
      { icon: "scale", title: "Not owned by any model provider.", line: "Every agent is measured the same way." },
      { icon: "eye-off", title: "No prompts, ever.", line: "We see requests to your product, not the conversation behind them." },
      { icon: "eraser", title: "PII redacted at ingest.", line: "You control retention." },
      { icon: "lock", title: P.SECURITY_STATUS, line: "" },
    ] as const,
  },

  pricing: {
    id: "pricing",
    eyebrow: "PRICING",
    title: "Start with a free report.",
    note: "Pricing is in beta.",
    featuredLabel: "Most teams start here",
    forLabel: "For",
    includesLabel: "Includes",
    tiers: [
      {
        name: "Free",
        price: "$0",
        for: "Seeing where you stand",
        includes: ["Monthly Agent Report for one category"],
        cta: { label: "Get free report", href: "#get-report" },
        featured: false,
      },
      {
        name: "Growth",
        price: `from ${P.GROWTH_PRICE}/mo`,
        for: "Teams with live agent traffic",
        includes: ["Production telemetry", "Weekly lab runs", "Alerts"],
        // Points at the form until CONTACT_EMAIL exists.
        cta: { label: "Talk to us", href: "#get-report" },
        featured: true,
      },
      {
        name: "Scale",
        price: "Custom",
        for: "Companies where agents drive revenue",
        includes: ["Nightly lab", "Benchmarks", "Fix pull requests", "Warehouse export"],
        cta: { label: "Talk to us", href: "#get-report" },
        featured: false,
      },
      {
        name: "Enterprise",
        price: "Custom",
        for: "Multiple products",
        includes: ["Custom task suites", "SSO", "Data residency"],
        cta: { label: "Talk to us", href: "#get-report" },
        featured: false,
      },
    ],
  },

  manifesto: {
    id: "manifesto",
    label: "Manifesto",
    lines: [
      { text: "Web analytics measured the web.", emphasis: false },
      { text: "Attribution measured mobile.", emphasis: false },
      { text: "Ledgerline measures the agent era.", emphasis: true },
    ],
  },

  faq: {
    id: "faq",
    title: "Questions, answered.",
    items: [
      {
        q: "Is this SEO or GEO?",
        a: "No. GEO tools measure what chatbots say about your brand. Ledgerline measures whether agents can actually use your product, and what that is worth.",
      },
      {
        q: "How do you know a request came from an agent?",
        a: "We combine cryptographic signatures, declared clients, MCP client names, SDK tags and behavior, give every label a confidence score, and attribute at the account level.",
      },
      {
        q: "Do you see my users' prompts?",
        a: "No. We see requests to your product, never the conversation between a person and their agent.",
      },
      {
        q: "Which agents do you support?",
        a: `${P.SUPPORTED_AGENTS}. Coding agents first, then browser agents and any MCP client.`,
      },
      {
        q: "How is this different from LangSmith or PostHog?",
        a: "Those observe agents you build, or humans in your UI. Ledgerline measures outside agents using your product.",
      },
      {
        q: "Do I need to change my product?",
        a: "Usually not. Most fixes land in docs, error messages and MCP tool descriptions.",
      },
      {
        q: "What's in the free report?",
        a: "Your pick rate against your category, your success rate when named, your top three failure causes, and one concrete fix.",
      },
      {
        q: "Will you show agents different content than humans?",
        a: "No. We improve the content both read. We never cloak.",
      },
    ],
  },

  getReport: {
    id: "get-report",
    title: "See your product the way agents do.",
    sub: "Tell us where to look. We'll run the agents and send your report.",
    fields: {
      email: { label: "Work email", placeholder: "you@company.com" },
      url: { label: "Product or docs URL", placeholder: "https://docs.example.com" },
      category: {
        label: "Category",
        placeholder: "Choose a category",
        options: ["Email & messaging", "Auth", "Databases & backend", "Search & data APIs", "Observability", "Other"],
      },
      honeypot: { label: "Leave this field empty" },
    },
    submit: "Get my free Agent Report",
    pending: "Sending",
    legal: { before: "By requesting a report you agree to our ", link: "privacy policy", href: P.PRIVACY_URL, after: "." },
    success: { title: "Report queued.", body: `We'll email you within ${P.REPORT_SLA}.` },
    errors: {
      summary: "Check the highlighted fields.",
      email: "Enter a work email, like you@company.com.",
      url: "Enter your product or docs URL, starting with https://.",
      category: "Choose a category.",
      rateLimited: "Too many requests from your network. Try again in a few minutes.",
      server: "We couldn't queue your report. Try again, or email us.",
    },
  },

  footer: {
    id: "footer",
    tagline: "Analytics for software whose users are AI agents.",
    navLabel: "Footer",
    columns: [
      {
        title: "Product",
        links: [
          { label: "How it works", href: "#how" },
          { label: "Agent Report", href: "#report" },
          { label: "Pricing", href: "#pricing" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: P.ABOUT_URL },
          { label: "Careers", href: P.CAREERS_URL },
          { label: "Contact", href: `mailto:${P.CONTACT_EMAIL}` },
        ],
      },
      {
        title: "For agents",
        links: [
          { label: "/llms.txt", href: "/llms.txt" },
          { label: "/index.md", href: "/index.md" },
        ],
      },
    ] satisfies readonly { title: string; links: readonly Link[] }[],
    legal: [
      { label: "Privacy", href: P.PRIVACY_URL },
      { label: "Terms", href: P.TERMS_URL },
    ] satisfies readonly Link[],
    agentLine: "This site is built to be read by agents. Try Agent View ↑",
  },
} as const;

export type Landing = typeof landing;
