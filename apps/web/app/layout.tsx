import type { Metadata } from "next";
import type { ReactNode } from "react";
import { landing } from "@/content/landing";
import { announcementScript } from "@/lib/announcement";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: landing.meta.title,
  description: landing.meta.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The head script may set data-announcement before hydration.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: announcementScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-control bg-signal px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {landing.common.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
