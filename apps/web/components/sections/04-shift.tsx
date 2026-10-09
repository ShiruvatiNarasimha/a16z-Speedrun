import { Card } from "@ledgerline/ui/card";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { Stat } from "@ledgerline/ui/stat";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";
import { SourceRef } from "../source-ref";
import { ShiftChart } from "../visuals/shift-chart";

const { shift } = landing;

export function Shift() {
  return (
    <Section id={shift.id} aria-labelledby={headingId(shift.id)}>
      <Container className="flex flex-col gap-16 lg:gap-20">
        <SectionHeading id={headingId(shift.id)} eyebrow={shift.eyebrow} title={shift.title} />

        <div className="grid gap-6 md:grid-cols-3">
          {shift.stats.map((stat) => (
            <Card key={stat.source}>
              <Stat
                value={`${stat.value}${stat.suffix}`}
                label={stat.label}
                footnote={<SourceRef id={stat.source} />}
              />
            </Card>
          ))}
        </div>

        <ShiftChart />
      </Container>
    </Section>
  );
}
