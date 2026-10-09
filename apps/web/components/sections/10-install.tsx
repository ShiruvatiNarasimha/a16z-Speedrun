import { CodeBlock } from "@ledgerline/ui/code-block";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ledgerline/ui/tabs";
import { ShieldCheck } from "lucide-react";
import { landing } from "@/content/landing";
import { highlight } from "@/lib/highlight";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";

const { install, common } = landing;

// Every tab gets the height of the longest snippet, so switching tabs never shifts the page.
const maxLines = Math.max(...install.tabs.map((tab) => tab.code.split("\n").length));
const codeMinHeight = `calc(2.75rem + 2.5rem + ${maxLines} * 1.375rem)`;

export async function Install() {
  const highlighted = await Promise.all(install.tabs.map((tab) => highlight(tab.code, tab.lang)));
  return (
    <Section id={install.id} aria-labelledby={headingId(install.id)}>
      <Container className="grid items-start gap-x-6 gap-y-14 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading id={headingId(install.id)} eyebrow={install.eyebrow} title={install.title} />
          <ol className="flex flex-col gap-4">
            {install.steps.map((step, i) => (
              <li key={step} {...reveal(i)} className="flex items-baseline gap-4">
                <span className="font-mono text-sm text-accent tabular-nums">{i + 1}</span>
                <span className="type-body-l text-fg">{step}</span>
              </li>
            ))}
          </ol>
          <p {...reveal(3)} className="flex items-start gap-3 border-t border-hairline pt-6 text-[15px] leading-6 text-fg-secondary">
            <ShieldCheck aria-hidden strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-fg" />
            {install.note}
          </p>
        </div>

        <div {...reveal(1)} className="min-w-0 lg:col-span-7">
          <Tabs defaultValue={install.tabs[0]?.id}>
            <TabsList aria-label={install.tabsLabel}>
              {install.tabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {install.tabs.map((tab, i) => (
              <TabsContent
                key={tab.id}
                value={tab.id}
                // Crossfade in over 200ms inside a fixed-height block, so nothing shifts.
                className="rounded-card motion-safe:animate-[fade-only_200ms_var(--ease-out)]"
              >
                <CodeBlock
                  html={highlighted[i] ?? ""}
                  code={tab.code}
                  label={tab.file}
                  copyLabel={common.copyCode}
                  copiedLabel={common.copied}
                  className="flex flex-col"
                  style={{ minHeight: codeMinHeight }}
                />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </Container>
    </Section>
  );
}
