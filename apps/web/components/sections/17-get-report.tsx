import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { reveal } from "@/lib/motion";
import { GetReportForm } from "../get-report-form";
import { SectionHeading, headingId } from "../section-heading";

const { getReport } = landing;

export function GetReport() {
  return (
    <Section id={getReport.id} theme="ink" aria-labelledby={headingId(getReport.id)}>
      <Container className="grid items-start gap-x-6 gap-y-12 lg:grid-cols-12">
        <SectionHeading
          id={headingId(getReport.id)}
          title={getReport.title}
          intro={getReport.sub}
          className="lg:col-span-5"
        />
        <div {...reveal(1)} className="lg:col-span-6 lg:col-start-7">
          <GetReportForm />
        </div>
      </Container>
    </Section>
  );
}
