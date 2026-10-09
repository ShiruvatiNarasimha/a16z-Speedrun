"use client";

import { cn } from "@ledgerline/ui/lib/cn";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ledgerline/ui/tabs";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { landing, type ReportCategory } from "@/content/landing";
import { Inline } from "@/lib/inline";
import { dur, ease, transition } from "@/lib/motion";
import { AnimatedNumber } from "../motion/animated-number";

const { report } = landing;
const SWITCH_S = 0.4;

/**
 * Bars keep identity across tabs: "you" is one bar, the competitors are slots in rank order.
 * Switching tabs moves "you" to its new rank on the layout spring and resizes every bar.
 */
function ReportBars({ category, switched }: { category: ReportCategory; switched: boolean }) {
  const vendors = [...category.vendors].sort((a, b) => b.share - a.share);
  const max = Math.max(...vendors.map((vendor) => vendor.share));
  let other = 0;
  const keyed = vendors.map((vendor) => ({ ...vendor, key: vendor.you ? "you" : `other-${other++}` }));

  return (
    <div className="flex flex-col gap-5">
      <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{report.metricTitle}</h3>
      <ol className="flex flex-col gap-4">
        {keyed.map((vendor) => (
          <m.li
            key={vendor.key}
            layout="position"
            transition={transition.layout}
            className="grid grid-cols-[minmax(0,1fr)_48px] items-center gap-x-4 gap-y-2"
          >
            <m.span
              key={vendor.name}
              initial={switched ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: dur.base }}
              className={cn("col-span-2 text-[15px]", vendor.you ? "font-semibold text-fg" : "text-fg-secondary")}
            >
              {vendor.name}
              {vendor.you ? ` ${report.youSuffix}` : null}
            </m.span>
            <span aria-hidden className="h-6">
              <m.span
                className={cn("block h-full w-full origin-left rounded-r-[4px]", vendor.you ? "bg-signal" : "bg-data-grey/45")}
                initial={false}
                animate={{ scaleX: vendor.share / max }}
                transition={{ duration: SWITCH_S, ease: ease.out }}
              />
            </span>
            <span className="text-right font-mono text-sm text-fg tabular-nums">
              <AnimatedNumber value={vendor.share} suffix="%" mode="follow" duration={SWITCH_S} />
            </span>
          </m.li>
        ))}
      </ol>
    </div>
  );
}

function ReportReasons({ category, switched }: { category: ReportCategory; switched: boolean }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={category.id}
        initial={switched ? { opacity: 0 } : false}
        animate={{ opacity: 1, transition: { duration: dur.base / 2 } }}
        exit={{ opacity: 0, transition: { duration: dur.base / 2 } }}
        className="flex flex-col gap-10"
      >
        <div className="flex flex-col gap-5">
          <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{report.skippedTitle}</h3>
          <ol className="flex flex-col divide-y divide-hairline border-y border-hairline">
            {category.reasons.map((reason) => (
              <li key={reason.text} className="flex items-baseline justify-between gap-6 py-3.5">
                <span className="text-[15px] leading-6 text-fg">
                  <Inline text={reason.text} />
                </span>
                <span className="shrink-0 font-mono text-sm text-fg tabular-nums">
                  {reason.pct}% <span className="text-fg-muted">{report.runsSuffix}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-xs tracking-[0.04em] text-fg-secondary">{report.fixTitle}</h3>
          <p className="type-body-l border-l-2 border-signal pl-4 text-fg">
            <Inline text={category.fix} />
          </p>
        </div>
      </m.div>
    </AnimatePresence>
  );
}

export function ReportPanel() {
  const [active, setActive] = useState<string>(report.categories[0]?.id ?? "");
  const [switched, setSwitched] = useState(false);
  const category = report.categories.find((c) => c.id === active) ?? report.categories[0];
  if (!category) return null;

  return (
    <Tabs
      value={active}
      onValueChange={(value) => {
        setActive(value);
        setSwitched(true);
      }}
      className="gap-10"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <TabsList aria-label={report.tabsLabel} className="md:order-1">
          {report.categories.map((c) => (
            <TabsTrigger key={c.id} value={c.id}>
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {/* Always visible, whatever the tab. */}
        <p className="font-mono text-xs text-fg-muted md:order-2 md:pb-3">{report.label}</p>
      </div>
      {/* One panel that follows the active tab, so its bars animate between categories. */}
      <TabsContent value={active} className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ReportBars category={category} switched={switched} />
        </div>
        <div className="lg:col-span-6">
          <ReportReasons category={category} switched={switched} />
        </div>
      </TabsContent>
    </Tabs>
  );
}
