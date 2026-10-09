import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ledgerline/ui/tabs";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";

const { forTeams } = landing;

export function ForTeams() {
  return (
    <Section id={forTeams.id} aria-labelledby={headingId(forTeams.id)}>
      <Container className="flex flex-col gap-14 lg:gap-16">
        <SectionHeading id={headingId(forTeams.id)} eyebrow={forTeams.eyebrow} title={forTeams.title} />
        <Tabs defaultValue={forTeams.tabs[0]?.id} className="gap-10">
          <TabsList aria-label={forTeams.tabsLabel}>
            {forTeams.tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {forTeams.tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="grid min-h-[220px] gap-x-6 gap-y-8 lg:grid-cols-12">
              <h3 className="type-h2 max-w-[18ch] text-fg lg:col-span-6">{tab.headline}</h3>
              {tab.bullets.length > 0 ? (
                <ul className="flex flex-col border-t border-hairline lg:col-span-5 lg:col-start-8">
                  {tab.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-4 border-b border-hairline py-4">
                      <span aria-hidden className="h-px w-4 shrink-0 bg-signal" />
                      <span className="type-body-l text-fg">{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </Section>
  );
}
