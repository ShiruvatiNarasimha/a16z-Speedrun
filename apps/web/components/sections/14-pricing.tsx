import { Button } from "@ledgerline/ui/button";
import { Card } from "@ledgerline/ui/card";
import { Container } from "@ledgerline/ui/container";
import { cn } from "@ledgerline/ui/lib/cn";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";

const { pricing } = landing;

export function Pricing() {
  return (
    <Section id={pricing.id} aria-labelledby={headingId(pricing.id)}>
      <Container className="flex flex-col gap-14 lg:gap-20">
        <div className="flex flex-col gap-5">
          <SectionHeading id={headingId(pricing.id)} eyebrow={pricing.eyebrow} title={pricing.title} />
          <p {...reveal(3)} className="font-mono text-xs text-fg-muted">
            {pricing.note}
          </p>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pricing.tiers.map((tier, i) => (
            <li key={tier.name} {...reveal(i)}>
              <Card
                interactive
                className={cn("relative flex h-full flex-col gap-8 overflow-hidden", tier.featured && "border-t-transparent")}
              >
                {tier.featured ? <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-signal" /> : null}
                <div className="flex flex-col gap-4">
                  <div className="flex min-h-5 items-center justify-between gap-3">
                    <h3 className="font-mono text-sm font-medium text-fg">{tier.name}</h3>
                    {tier.featured ? <p className="font-mono text-[11px] text-accent">{pricing.featuredLabel}</p> : null}
                  </div>
                  <p className="type-h3 wrap-anywhere text-fg">{tier.price}</p>
                  <p className="type-body text-fg-secondary">
                    <span className="sr-only">{pricing.forLabel}: </span>
                    {tier.for}
                  </p>
                </div>
                <div className="flex flex-col gap-3 border-t border-hairline pt-6">
                  <p className="sr-only">{pricing.includesLabel}</p>
                  <ul className="flex flex-col gap-2.5">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-baseline gap-3 text-[15px] leading-6 text-fg">
                        <span aria-hidden className="h-px w-3 shrink-0 translate-y-[-4px] bg-fg-muted" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button asChild variant={tier.featured ? "primary" : "secondary"} className="mt-auto w-full">
                  <a href={tier.cta.href}>{tier.cta.label}</a>
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
