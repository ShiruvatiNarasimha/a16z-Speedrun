import { Button } from "@ledgerline/ui/button";
import { Container } from "@ledgerline/ui/container";
import { Section } from "@ledgerline/ui/section";
import { ChevronDown } from "lucide-react";
import { landing } from "@/content/landing";
import { reveal } from "@/lib/motion";
import { SectionHeading, headingId } from "../section-heading";
import { SmartLink } from "../smart-link";

const { getReport } = landing;
const { fields } = getReport;

const FIELD =
  "h-12 w-full rounded-control border border-hairline-strong bg-surface px-4 text-base text-fg placeholder:text-fg-muted transition-colors duration-(--dur-micro) hover:border-fg/40";
const LABEL = "font-mono text-xs text-fg-secondary";

// Static form layout. The Server Action, validation and states arrive in Phase 6.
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
        <form className="flex flex-col gap-6 rounded-panel border border-hairline bg-raised p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="report-email" className={LABEL}>
              {fields.email.label}
            </label>
            <input
              id="report-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={fields.email.placeholder}
              className={FIELD}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="report-url" className={LABEL}>
              {fields.url.label}
            </label>
            <input
              id="report-url"
              name="url"
              type="url"
              required
              autoComplete="url"
              placeholder={fields.url.placeholder}
              className={FIELD}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="report-category" className={LABEL}>
              {fields.category.label}
            </label>
            <div className="relative">
              <select id="report-category" name="category" required defaultValue="" className={`${FIELD} appearance-none pr-10`}>
                <option value="" disabled>
                  {fields.category.placeholder}
                </option>
                {fields.category.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-fg-secondary"
              />
            </div>
          </div>
          {/* Honeypot: invisible to people, tempting to bots. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="report-website">{fields.honeypot.label}</label>
            <input id="report-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <Button type="submit" size="lg" className="w-full">
            {getReport.submit}
          </Button>
          <p className="text-sm leading-6 text-fg-muted">
            {getReport.legal.before}
            <SmartLink href={getReport.legal.href} className="text-fg underline underline-offset-4">
              {getReport.legal.link}
            </SmartLink>
            {getReport.legal.after}
          </p>
        </form>
        </div>
      </Container>
    </Section>
  );
}
