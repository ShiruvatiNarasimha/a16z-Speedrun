import { BrandMark } from "@ledgerline/ui/brand-mark";
import { Container } from "@ledgerline/ui/container";
import { landing } from "@/content/landing";
import { sources } from "@/content/sources";
import { TryAgentView } from "../agent-view/agent-view-toggle";
import { SmartLink } from "../smart-link";

const { footer, common } = landing;
const LINK = "rounded-[4px] text-[15px] text-fg-secondary transition-colors duration-(--dur-micro) hover:text-fg";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id={footer.id} data-surface="ink" className="bg-surface text-fg-body">
      <Container className="flex flex-col gap-16 pb-10">
        <div className="border-t border-hairline" />
        <div className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-fg">
              <BrandMark />
              <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">{common.brand}</span>
            </div>
            <p className="max-w-[36ch] text-[15px] leading-6 text-fg-secondary">{footer.tagline}</p>
          </div>
          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            {footer.columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                <p className="font-mono text-xs tracking-[0.04em] text-fg-muted">{column.title}</p>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <SmartLink href={link.href} className={LINK}>
                        {link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <section aria-labelledby="sources-title" className="flex flex-col gap-4 border-t border-hairline pt-10">
          <h2 id="sources-title" className="font-mono text-xs tracking-[0.04em] text-fg-muted">
            {common.sourcesTitle}
          </h2>
          <ol className="gap-x-10 lg:columns-2">
            {sources.map((source, i) => (
              <li key={source.id} id={`source-${source.id}`} className="flex break-inside-avoid gap-3 pb-2.5 text-sm leading-6 text-fg-secondary">
                <span className="w-4 shrink-0 font-mono text-fg-muted tabular-nums">{i + 1}</span>
                <span>
                  {source.publisher},{" "}
                  <a href={source.url} className="text-fg underline decoration-hairline-strong underline-offset-4 hover:decoration-fg">
                    {source.title}
                  </a>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-4 border-t border-hairline pt-6 text-sm text-fg-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              © {year} {common.brand}
            </span>
            {footer.legal.map((link) => (
              <SmartLink key={link.label} href={link.href} className={LINK}>
                {link.label}
              </SmartLink>
            ))}
          </div>
          <TryAgentView
            text={footer.agentLine}
            className="rounded-[4px] text-left font-mono text-xs transition-colors duration-(--dur-micro) hover:text-fg"
          />
        </div>
      </Container>
    </footer>
  );
}
