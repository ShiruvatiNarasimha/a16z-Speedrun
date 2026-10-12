import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";
import { ProblemStory } from "../visuals/problem-timeline";

const { problem } = landing;

export function Problem() {
  return (
    <Section id={problem.id} aria-labelledby={headingId(problem.id)}>
      <Container className="flex flex-col gap-10 lg:gap-14">
        <SectionHeading id={headingId(problem.id)} title={problem.title} intro={problem.body} />
        <div {...reveal(2)} className="flex flex-col gap-3">
          <ProblemStory />
          <p className="type-label text-fg-muted">{problem.footnote}</p>
        </div>
      </Container>
    </Section>
  );
}
