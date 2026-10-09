import { Button } from "@ledgerline/ui/button";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ledgerline/ui/tabs";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";
import { ReportBars, ReportReasons } from "../visuals/report-bars";

const { report } = landing;

export function Report() {
  const first = report.categories[0]?.id;
  return (
    <Section id={report.id} theme="ink" aria-labelledby={headingId(report.id)}>
      <Container className="flex flex-col gap-14 lg:gap-16">
        <SectionHeading id={headingId(report.id)} eyebrow={report.eyebrow} title={report.title} intro={report.sub} />

        <div className="flex flex-col gap-10 rounded-panel border border-hairline bg-raised p-6 sm:p-8 lg:p-12">
          <Tabs defaultValue={first} className="gap-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <TabsList aria-label={report.tabsLabel} className="md:order-1">
                {report.categories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id}>
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <p className="font-mono text-xs text-fg-muted md:order-2 md:pb-3">{report.label}</p>
            </div>
            {report.categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <ReportBars category={category} />
                </div>
                <div className="lg:col-span-6">
                  <ReportReasons category={category} />
                </div>
              </TabsContent>
            ))}
          </Tabs>
          <div className="border-t border-hairline pt-8">
            <Button asChild size="lg">
              <a href={report.cta.href}>{report.cta.label}</a>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
