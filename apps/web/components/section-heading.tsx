import { cn } from "@ledgerline/ui/lib/cn";
import { Eyebrow } from "@ledgerline/ui/eyebrow";
import { Inline } from "@/lib/inline";
import { reveal } from "@/lib/motion";

type SectionHeadingProps = {
  /** Id of the h2, referenced by the section's aria-labelledby. */
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, intro, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {eyebrow ? <Eyebrow {...reveal(0)}>{eyebrow}</Eyebrow> : null}
      <h2 {...reveal(1)} id={id} className="type-h2 max-w-[22ch] text-fg">
        {title}
      </h2>
      {intro ? (
        <p {...reveal(2)} className="type-body-l max-w-[62ch] text-fg-secondary">
          <Inline text={intro} />
        </p>
      ) : null}
    </div>
  );
}

/** Heading ids follow one pattern so sections, nav and Agent View can find them. */
export function headingId(sectionId: string) {
  return `${sectionId}-title`;
}
