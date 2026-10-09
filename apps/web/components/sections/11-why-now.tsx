import { Card } from "@ledgerline/ui/card";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { Fragment } from "react";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";
import { SourceRef } from "../source-ref";

const { whyNow } = landing;

export function WhyNow() {
  return (
    <Section id={whyNow.id} aria-labelledby={headingId(whyNow.id)}>
      <Container className="flex flex-col gap-14 lg:gap-20">
        <SectionHeading id={headingId(whyNow.id)} eyebrow={whyNow.eyebrow} title={whyNow.title} />
        <ol className="grid gap-6 md:grid-cols-3">
          {whyNow.cards.map((card) => (
            <li key={card.title}>
              <Card className="flex h-full flex-col gap-10">
                <p className="type-h2 text-fg">{card.big}</p>
                <div className="flex flex-col gap-3">
                  <h3 className="type-h3 text-fg">{card.title}</h3>
                  <p className="type-body text-fg-secondary">
                    {card.body}
                    {card.sources.map((source, i) => (
                      <Fragment key={source}>
                        {i > 0 ? <sup className="relative top-[-0.55em] align-baseline font-mono text-[0.68em] text-fg-muted">,</sup> : null}
                        <SourceRef id={source} />
                      </Fragment>
                    ))}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
