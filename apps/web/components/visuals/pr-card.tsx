import { cn } from "@ledgerline/ui/lib/cn";
import { GitPullRequest } from "lucide-react";
import { landing } from "@/content/landing";

const { pr } = landing.how.visuals.fix;

export function PRCard({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-hairline-strong bg-card", className)}>
      <div className="flex items-start gap-3 border-b border-hairline px-4 py-3.5">
        <GitPullRequest aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-signal-text" />
        <p className="text-sm leading-5 font-medium text-fg">
          {pr.title} <span className="font-mono font-normal text-fg-muted">{pr.number}</span>
        </p>
      </div>
      <div className="flex flex-col gap-px px-4 py-3 font-mono text-xs leading-5">
        <span className="pb-1.5 text-fg-muted">{pr.file}</span>
        <span className="rounded-[4px] bg-ink/[0.05] px-2 py-1 break-words text-fg-secondary">
          <span aria-hidden className="mr-2 select-none">−</span>
          {pr.removed}
        </span>
        <span className="rounded-[4px] bg-signal/[0.12] px-2 py-1 break-words text-fg">
          <span aria-hidden className="mr-2 select-none">+</span>
          {pr.added}
        </span>
      </div>
      <div className="flex items-center gap-2 border-t border-hairline px-4 py-2.5 font-mono text-[11px] text-fg-secondary">
        <span aria-hidden className="size-1.5 rounded-full bg-signal" />
        {pr.status}
      </div>
    </div>
  );
}
