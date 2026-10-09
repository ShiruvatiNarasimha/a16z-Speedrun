// Stub. Phase 5 replaces this with the summary and links.
export const dynamic = "force-static";

export function GET() {
  return new Response("# Ledgerline\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
