"use client";

import { BrandMark } from "@ledgerline/ui/brand-mark";
import { Button } from "@ledgerline/ui/button";
import { cn } from "@ledgerline/ui/lib/cn";
import { SegmentedToggle } from "@ledgerline/ui/segmented-toggle";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@ledgerline/ui/sheet";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { landing } from "@/content/landing";
import { flags } from "@/lib/flags";

const { nav, common } = landing;
const SCROLL_THRESHOLD = 24;

type View = (typeof nav.agentView.options)[number]["value"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  // Wired to Agent View in Phase 5.
  const [view, setView] = useState<View>("human");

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
                  className="rounded-[4px] text-[15px] font-medium text-fg-secondary transition-colors duration-(--dur-micro) hover:text-fg"
                >
                  {link.label}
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
