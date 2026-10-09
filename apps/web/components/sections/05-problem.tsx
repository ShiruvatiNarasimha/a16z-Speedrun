import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";
import { DashboardCard, ProblemTimeline } from "../visuals/problem-timeline";

const { problem } = landing;

export function Problem() {
  return (
    <Section id={problem.id} aria-labelledby={headingId(problem.id)}>
      <Container className="flex flex-col gap-14 lg:gap-20">
        <SectionHeading id={headingId(problem.id)} eyebrow={problem.eyebrow} title={problem.title} intro={problem.body} />

        <div className="grid items-start gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <DashboardCard />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProblemTimeline />
          </div>
        </div>

        <p className="font-mono text-xs text-fg-muted">{problem.footnote}</p>
      </Container>
    </Section>
  );
}
