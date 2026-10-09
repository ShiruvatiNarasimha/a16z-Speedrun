import { Button } from "@ledgerline/ui/button";
import { Container } from "@ledgerline/ui/container";
import { Eyebrow } from "@ledgerline/ui/eyebrow";
import dynamic from "next/dynamic";
import { landing } from "@/content/landing";
import { heroReveal } from "@/lib/motion";

// Code-split, still server-rendered: the static rows paint with the HTML.
const AgentStream = dynamic(() => import("../visuals/agent-stream").then((mod) => mod.AgentStream));

const { hero } = landing;

export function Hero() {
  return (
    <section
      id={hero.id}
      data-surface="ink"
      aria-labelledby="hero-title"
      // Pulled up under the transparent sticky nav so the dot grid runs behind it.
      className="relative -mt-16 overflow-hidden bg-surface pt-16 text-fg-body lg:min-h-[92vh]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(color-mix(in_oklab,var(--color-paper)_6%,transparent)_1px,transparent_1px)] bg-size-[28px_28px] mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black_30%,transparent_85%)]"
      />
      <Container className="relative grid items-start gap-x-6 gap-y-14 pt-14 pb-22 lg:grid-cols-12 lg:pt-20 lg:pb-28">
        <div className="flex flex-col lg:col-span-6">
          <Eyebrow {...heroReveal(0)}>{hero.eyebrow}</Eyebrow>
          {/* The LCP element. It paints instantly and never animates. */}
          <h1 id="hero-title" className="type-display mt-6 text-fg">
            {hero.title}
          </h1>
          <p {...heroReveal(1)} className="type-body-l mt-6 max-w-[62ch] text-fg-secondary">
            {hero.sub}
          </p>
          <div {...heroReveal(2)} className="mt-10 flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
              </Button>
            </div>
            <p className="text-sm text-fg-muted">{hero.microcopy}</p>
          </div>
        </div>
        <div {...heroReveal(3)} className="lg:col-span-6">
          <AgentStream />
        </div>
      </Container>
    </section>
  );
}
