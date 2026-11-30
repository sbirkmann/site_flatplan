import fs from "node:fs";
import { resolveImage } from "@/lib/posts";

const types: Record<string, string> = { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", avif: "image/avif" };

export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const file = resolveImage(name);
  if (!file) return new Response("Not found", { status: 404 });
  const ext = name.split(".").pop()!.toLowerCase();
  return new Response(fs.readFileSync(file), {
    headers: { "Content-Type": types[ext] ?? "application/octet-stream", "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
