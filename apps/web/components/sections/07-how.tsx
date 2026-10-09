import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import dynamic from "next/dynamic";
import { landing } from "@/content/landing";
import { SectionHeading, headingId } from "../section-heading";

const HowStory = dynamic(() => import("../visuals/story-panels").then((mod) => mod.HowStory));

const { how } = landing;

export function How() {
  return (
    <Section id={how.id} aria-labelledby={headingId(how.id)}>
      <Container className="flex flex-col gap-16 lg:gap-24 js:motion-safe:xl:gap-8">
        <SectionHeading id={headingId(how.id)} eyebrow={how.eyebrow} title={how.title} intro={how.intro} />
        <HowStory />
      </Container>
    </Section>
  );
}
