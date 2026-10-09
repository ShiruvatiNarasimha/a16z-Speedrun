import { Container } from "@ledgerline/ui/container";
import { cn } from "@ledgerline/ui/lib/cn";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { headingId } from "../section-heading";

const { manifesto } = landing;

export function Manifesto() {
  return (
    <Section id={manifesto.id} theme="ink" aria-labelledby={headingId(manifesto.id)}>
      <Container>
        {/* One heading, three lines: it reads as a single statement in the outline. */}
        <h2 id={headingId(manifesto.id)} className="type-display flex max-w-[20ch] flex-col gap-4 lg:gap-6">
          {manifesto.lines.map((line) => (
            <span key={line.text} className={cn("block", line.emphasis ? "text-accent" : "text-fg")}>
              {line.text}
            </span>
          ))}
        </h2>
      </Container>
    </Section>
  );
}
