import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import dynamic from "next/dynamic";
import { landing } from "@/content/landing";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";

const ProblemStory = dynamic(() => import("../visuals/problem-timeline").then((mod) => mod.ProblemStory));

const { problem } = landing;

export function Problem() {
  return (
    <Section id={problem.id} aria-labelledby={headingId(problem.id)}>
      <Container className="flex flex-col gap-14 lg:gap-20">
        <SectionHeading id={headingId(problem.id)} eyebrow={problem.eyebrow} title={problem.title} intro={problem.body} />
        <ProblemStory />
        <p {...reveal(0)} className="font-mono text-xs text-fg-muted">
          {problem.footnote}
        </p>
      </Container>
    </Section>
  );
}
