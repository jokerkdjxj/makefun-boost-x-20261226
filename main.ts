// Round log printer for the 26 Dec 2026 Boost X entry.
// Reads the post list sitting next to this file and prints each link
// with its position, so a reviewer can check the four quotes quickly.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);
const posts: unknown =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : parsed;

if (!Array.isArray(posts)) {
  console.error("POSTS.json should hold a posts array of URLs");
  process.exit(1);
}

console.log(`Boost X round of 26 Dec 2026 — ${posts.length} post(s) logged:`);
posts.forEach((url, i) => {
  console.log(`${i + 1}. ${String(url)}`);
});
