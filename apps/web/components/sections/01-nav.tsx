"use client";

import { BrandMark } from "@ledgerline/ui/brand-mark";
import { Button } from "@ledgerline/ui/button";
import { cn } from "@ledgerline/ui/lib/cn";
import { SegmentedToggle } from "@ledgerline/ui/segmented-toggle";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@ledgerline/ui/sheet";
import { Menu } from "lucide-react";
import { m } from "motion/react";
import { useEffect, useState } from "react";
import { landing } from "@/content/landing";
import { flags } from "@/lib/flags";
import { transition } from "@/lib/motion";

const { nav, common } = landing;
const SCROLL_THRESHOLD = 24;
const SECTION_IDS = nav.links.map((link) => link.href.slice(1));

type View = (typeof nav.agentView.options)[number]["value"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  // Wired to Agent View in Phase 5.
  const [view, setView] = useState<View>("human");

  // The section crossing the middle of the viewport owns the underline.
  const [activeSection, setActiveSection] = useState<string | null>(null);
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActiveSection(SECTION_IDS.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const toggle = (
    <SegmentedToggle label={nav.agentView.label} value={view} onValueChange={setView} options={nav.agentView.options} />
  );

  return (
    <header
      id={nav.id}
      data-surface={scrolled ? "paper" : "ink"}
      className={cn(
        "sticky top-0 z-40 h-16 border-b transition-[background-color,border-color] duration-(--dur-base) ease-out",
        scrolled ? "border-hairline bg-paper/85 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-page items-center gap-6 px-6 lg:px-10">
        <a href="#top" aria-label={nav.homeLabel} className="flex shrink-0 items-center gap-2.5 rounded-[6px] text-fg">
          <BrandMark />
          <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">{common.brand}</span>
        </a>

        <nav aria-label={nav.label} className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-7">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "relative rounded-[4px] text-[15px] font-medium transition-colors duration-(--dur-micro) hover:text-fg",
                    activeSection === link.href.slice(1) ? "text-fg" : "text-fg-secondary",
                  )}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) ? (
                    <m.span
                      layoutId="nav-active"
                      aria-hidden
                      transition={transition.layout}
                      className="absolute inset-x-0 -bottom-1.5 h-0.5 bg-signal"
                    />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <div className="hidden lg:block">{toggle}</div>
          {flags.signIn ? (
            <Button asChild variant="ghost" className="hidden lg:inline-flex">
              <a href={nav.signIn.href}>{nav.signIn.label}</a>
            </Button>
          ) : null}
          <Button asChild>
            <a href={nav.cta.href}>{nav.cta.label}</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="size-10 px-0 lg:hidden" aria-label={nav.menu.open}>
                <Menu aria-hidden strokeWidth={1.5} className="size-5!" />
              </Button>
            </SheetTrigger>
            <SheetContent closeLabel={nav.menu.close} aria-describedby={undefined}>
              <div className="flex flex-col gap-6 px-6 pt-5 pb-8">
                <SheetTitle>{nav.menu.title}</SheetTitle>
                <nav aria-label={nav.label}>
                  <ul className="flex flex-col">
                    {nav.links.map((link) => (
                      <li key={link.href}>
                        <SheetClose asChild>
                          <a href={link.href} className="type-h3 block border-b border-hairline py-3 text-fg">
                            {link.label}
                          </a>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-fg-secondary">{nav.agentView.label}</span>
                  {toggle}
                </div>
                <SheetClose asChild>
                  <Button asChild size="lg">
                    <a href={nav.cta.href}>{nav.cta.label}</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
