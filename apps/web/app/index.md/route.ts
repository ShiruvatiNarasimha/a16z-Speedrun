// Stub. Phase 5 replaces this with the full page rendered from content/landing.ts.
export const dynamic = "force-static";

export function GET() {
  return new Response("# Ledgerline\n", {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
