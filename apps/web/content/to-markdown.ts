// Renders landing.ts as Markdown. The one function behind /index.md, /llms-full.txt and
// Agent View, so the page humans see and the page agents read can never drift apart.

import { landing, type SectionId } from "./landing";
import { getSource, sources, type SourceId } from "./sources";

export type MarkdownDocument = {
  markdown: string;
  /** Zero-based line index of each section's heading, for keeping scroll position in Agent View. */
  anchors: Partial<Record<SectionId, number>>;
};

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const ref = (id: SourceId) => `[^${getSource(id).n}]`;
/** In-page anchors become root-relative, so they resolve from /index.md too. */
const href = (target: string) => (target.startsWith("#") ? `/${target}` : target);
const row = (cells: (string | number)[]) => `| ${cells.join(" | ")} |`;
const table = (head: string[], rows: (string | number)[][]) => [row(head), row(head.map(() => "---")), ...rows.map(row)];

export function toMarkdown(): MarkdownDocument {
  const lines: string[] = [];
  const anchors: MarkdownDocument["anchors"] = {};
  const L = landing;

  const blank = () => {
    if (lines.length > 0 && lines[lines.length - 1] !== "") lines.push("");
  };
  const block = (...content: string[]) => {
    blank();
    lines.push(...content);
  };
  const section = (id: SectionId, heading: string) => {
    blank();
    anchors[id] = lines.length;
    lines.push(heading);
  };

  // Hero
  lines.push(`# ${L.common.brand}`);
  block(`> ${L.meta.oneLine}`);
  block(`[${L.announcement.text}](${href(L.announcement.href)})`);

  section("hero", `## ${L.hero.title}`);
  block(L.hero.sub);
  block(`- [${L.hero.primaryCta.label}](${href(L.hero.primaryCta.href)})`, `- [${L.hero.secondaryCta.label}](${href(L.hero.secondaryCta.href)})`);
  block(L.hero.microcopy);

  const { panel } = L.hero;
  block(`### ${panel.title} (${L.markdown.illustrative})`);
  block(
    ...table(
      Object.values(panel.columns),
      panel.rows
        .slice(0, panel.visibleRows)
        .reverse()
        .map((r) => [r.time, `\`${r.agent}\``, r.surface, `\`${r.action}\``, r.status]),
    ),
  );
  block(...panel.kpis.map((kpi) => `- ${kpi.label}: ${kpi.value}`));
  block(`${panel.funnelTitle} (${L.markdown.illustrative}):`);
  block(...table([L.markdown.tableStep, L.markdown.tableAccounts], panel.funnel.map((step) => [step.label, fmt.format(step.value)])));

  section("agents", `${L.agents.label}: ${L.agents.items.map((item) => `\`${item}\``).join(", ")}.`);

  // The shift
  section("shift", `## ${L.shift.title}`);
  block(...L.shift.stats.map((stat) => `- **${stat.value}${stat.suffix}** ${stat.label}.${ref(stat.source)}`));
  const { chart } = L.shift;
  block(`### ${chart.title}`);
  block(`${chart.sourceLine}${ref(chart.source)} ${chart.threshold.label} above ${chart.threshold.value}%.`);
  block(
    ...table(
      [chart.table.industry, chart.table.start, chart.table.end],
      chart.rows.map((r) => [r.industry, `${fmt.format(r.start)}%`, `${fmt.format(r.end)}%`]),
    ),
  );

  // The problem
  const { problem } = L;
  section("problem", `## ${problem.title}`);
  block(problem.body);
  block(`**${problem.dashboard.title}:** ${problem.dashboard.value} (${problem.dashboard.metrics.join(" · ")})`);
  block(`**${problem.timeline.title}:**`);
  block(...problem.timeline.steps.map((step, i) => `${i + 1}. ${step}`));
  block(`**${problem.dashboard.lost.value}.** ${problem.dashboard.lost.sub}`);
  block(`_${problem.footnote}_`);

  section("insight", `## ${L.insight.text}`);
  block(L.insight.sub);

  // How it works
  const { how } = L;
  section("how", `## ${how.title}`);
  block(how.intro);
  for (const step of how.steps) {
    block(`### ${step.n} · ${step.title}`);
    block(step.body);
    block(`_${L.markdown.illustrative}: ${step.visualLabel}_`);
  }

  // Product
  const { product } = L;
  section("product", `## ${product.title}`);
  for (const card of Object.values(product.cards)) {
    block(`### ${card.title}`);
    block(card.body);
  }

  // Sample report
  const { report } = L;
  section("report", `## ${report.title}`);
  block(report.sub);
  block(`### ${report.label}`);
  for (const category of report.categories) {
    block(`#### ${category.label}`);
    block(
      ...table(
        [L.markdown.tableVendor, L.markdown.tableShare],
        [...category.vendors]
          .sort((a, b) => b.share - a.share)
          .map((v) => [v.you ? `${v.name} ${L.markdown.youMarker}` : v.name, `${v.share}%`]),
      ),
    );
    block(`**${report.skippedTitle}:**`);
    block(...category.reasons.map((reason) => `- ${reason.text}: ${reason.pct}% ${report.runsSuffix}`));
    block(`**${report.fixTitle}:** ${category.fix}`);
  }
  block(`[${report.cta.label}](${href(report.cta.href)})`);

  // Install
  const { install } = L;
  section("install", `## ${install.title}`);
  block(...install.steps.map((step, i) => `${i + 1}. ${step}`));
  block(install.note);
  for (const tab of install.tabs) {
    block(`#### ${tab.label}`);
    block(`\`\`\`${tab.lang === "ts" ? "ts" : "python"}`, ...tab.code.split("\n"), "```");
  }

  // Why now
  const { whyNow } = L;
  section("why-now", `## ${whyNow.title}`);
  for (const card of whyNow.cards) {
    block(`### ${card.title}: ${card.big}`);
    block(`${card.body}${card.sources.map(ref).join("")}`);
  }

  // For teams
  const { forTeams } = L;
  section("for-teams", `## ${forTeams.title}`);
  for (const tab of forTeams.tabs) {
    block(`### ${tab.label}`);
    block(tab.headline);
    if (tab.bullets.length > 0) block(...tab.bullets.map((bullet) => `- ${bullet}`));
  }

  // Trust
  const { trust } = L;
  section("trust", `## ${trust.title}`);
  block(...trust.items.map((item) => (item.line ? `- **${item.title}** ${item.line}` : `- **${item.title}**`)));

  // Pricing
  const { pricing } = L;
  section("pricing", `## ${pricing.title}`);
  block(`_${pricing.note}_`);
  block(
    ...table(
      [L.markdown.tableTier, L.markdown.tablePrice, L.markdown.tableFor, L.markdown.tableIncludes],
      pricing.tiers.map((tier) => [
        tier.featured ? `**${tier.name}** (${pricing.featuredLabel})` : tier.name,
        tier.price,
        tier.for,
        tier.includes.join(", "),
      ]),
    ),
  );

  section("manifesto", `## ${L.manifesto.lines.map((line) => line.text).join(" ")}`);

  // FAQ
  const { faq } = L;
  section("faq", `## ${faq.title}`);
  for (const item of faq.items) {
    block(`### ${item.q}`);
    block(item.a);
  }

  // Get the report
  const { getReport } = L;
  section("get-report", `## ${getReport.title}`);
  block(getReport.sub);
  block(`${L.markdown.fieldsTitle}:`);
  block(
    `- ${getReport.fields.email.label}`,
    `- ${getReport.fields.url.label}`,
    `- ${L.markdown.categoryPrefix}: ${getReport.fields.category.options.join(", ")}`,
  );
  block(`[${getReport.submit}](/#${getReport.id})`);
  block(`${getReport.legal.before}[${getReport.legal.link}](${getReport.legal.href})${getReport.legal.after}`);

  // Footer and sources
  const { footer } = L;
  section("footer", "---");
  block(`${L.common.brand}. ${footer.tagline}`);
  for (const column of footer.columns) {
    block(`**${column.title}:** ${column.links.map((link) => `[${link.label}](${href(link.href)})`).join(" · ")}`);
  }
  block(footer.agentLine.replace(/\s*↑$/, "."));
  block(...sources.map((source, i) => `[^${i + 1}]: ${source.publisher}, "${source.title}." ${source.url}`));

  return { markdown: `${lines.join("\n")}\n`, anchors };
}

export function markdownStats(markdown: string) {
  return {
    /** Rough token count: characters ÷ 4. */
    tokens: Math.round(markdown.length / 4),
    links: (markdown.match(/\]\(/g) ?? []).length + (markdown.match(/^\[\^\d+\]: .*https?:\/\//gm) ?? []).length,
  };
}

/** /llms.txt, in the llmstxt.org format. */
export function toLlmsTxt() {
  const L = landing;
  const item = (link: { label: string; href: string; note: string }) => `- [${link.label}](${link.href}): ${link.note}`;
  return [
    `# ${L.common.brand}`,
    "",
    `> ${L.meta.oneLine} ${L.hero.sub}`,
    "",
    L.hero.microcopy,
    "",
    `## ${L.llms.pagesTitle}`,
    "",
    ...L.llms.pages.map(item),
    "",
    `## ${L.llms.optionalTitle}`,
    "",
    ...L.llms.optional.map(item),
    "",
  ].join("\n");
}
