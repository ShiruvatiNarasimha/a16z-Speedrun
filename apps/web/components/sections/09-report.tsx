import { Button } from "@ledgerline/ui/button";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import dynamic from "next/dynamic";
import { landing } from "@/content/landing";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";

const ReportPanel = dynamic(() => import("../visuals/report-bars").then((mod) => mod.ReportPanel));

const { report } = landing;

export function Report() {
  return (
    <Section id={report.id} theme="ink" aria-labelledby={headingId(report.id)}>
      <Container className="flex flex-col gap-14 lg:gap-16">
        <SectionHeading id={headingId(report.id)} eyebrow={report.eyebrow} title={report.title} intro={report.sub} />
        <div {...reveal(0)}>
          <div className="flex flex-col gap-10 rounded-panel border border-hairline bg-raised p-6 sm:p-8 lg:p-12">
            <ReportPanel />
            <div className="border-t border-hairline pt-8">
              <Button asChild size="lg">
                <a href={report.cta.href}>{report.cta.label}</a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
