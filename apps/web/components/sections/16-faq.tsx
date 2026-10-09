import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ledgerline/ui/accordion";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { landing } from "@/content/landing";
import { Inline } from "@/lib/inline";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";

const { faq } = landing;

export function Faq() {
  return (
    <Section id={faq.id} aria-labelledby={headingId(faq.id)}>
      <Container className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
        <SectionHeading id={headingId(faq.id)} title={faq.title} className="lg:col-span-4" />
        <div {...reveal(1)} className="lg:col-span-8">
        <Accordion type="single" collapsible className="border-t border-hairline">
          {faq.items.map((item, i) => (
            <AccordionItem key={item.q} value={`q${i + 1}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>
                <Inline text={item.a} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        </div>
      </Container>
    </Section>
  );
}
