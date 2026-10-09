import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";
import { StoryPanel } from "../visuals/story-panels";

const { how } = landing;

export function How() {
  return (
    <Section id={how.id} aria-labelledby={headingId(how.id)}>
      <Container className="flex flex-col gap-16 lg:gap-24">
        <SectionHeading id={headingId(how.id)} eyebrow={how.eyebrow} title={how.title} intro={how.intro} />

        <ol className="flex flex-col gap-20 lg:gap-28">
          {how.steps.map((step) => (
            <li key={step.key} className="grid items-center gap-x-6 gap-y-8 lg:grid-cols-12">
              <div className="flex flex-col gap-4 lg:col-span-5 lg:pr-8">
                <span className="font-mono text-sm text-accent">{step.n}</span>
                <h3 className="type-h3 text-fg">{step.title}</h3>
                <p className="type-body max-w-[46ch] text-fg-secondary">{step.body}</p>
              </div>
              <div className="lg:col-span-7">
                <StoryPanel step={step} />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
