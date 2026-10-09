import { Footnote } from "@ledgerline/ui/footnote";
import { landing } from "@/content/landing";
import { getSource, type SourceId } from "@/content/sources";

/** A numbered superscript that links to the source in the footer's sources list. */
export function SourceRef({ id }: { id: SourceId }) {
  const source = getSource(id);
  return (
    <Footnote
      n={source.n}
      href={`#${source.anchor}`}
      label={`${landing.common.sourcePrefix} ${source.n}: ${source.publisher}, ${source.title}`}
    />
  );
}
