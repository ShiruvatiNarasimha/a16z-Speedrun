import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { landing } from "@/content/landing";
import { headScript } from "@/lib/head-script";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: landing.meta.title,
  description: landing.meta.description,
  alternates: { types: { "text/markdown": "/index.md" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The head script sets classes and data attributes on <html> before hydration.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-control bg-signal px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {landing.common.skipToContent}
        </a>
        <MotionProvider>{children}</MotionProvider>
        <RevealObserver />
        <div aria-hidden className="agent-scanline" />
      </body>
    </html>
  );
}
