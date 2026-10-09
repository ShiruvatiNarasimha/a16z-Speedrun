// Stub. Phase 5 replaces this with the full Markdown.
export const dynamic = "force-static";

export function GET() {
  return new Response("# Ledgerline\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
