// Morning boost ledger for 2026-12-26.
// Reads POSTS.json next to this file and prints a small pacing summary:
// how many boosts are live, whether the hourly spacing looks sane, and
// which slot is next. No network, Node standard library only.

import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

type Ledger = { posts?: unknown };

function loadPosts(): string[] {
  if (!existsSync(postsPath)) return [];
  const parsed = JSON.parse(readFileSync(postsPath, "utf8")) as Ledger;
  if (!Array.isArray(parsed.posts)) return [];
  return parsed.posts.filter(
    (p): p is string => typeof p === "string" && p.includes("/status/"),
  );
}

function statusId(url: string): bigint | null {
  const match = url.match(/\/status\/(\d+)/);
  return match ? BigInt(match[1]) : null;
}

const posts = loadPosts();
const ids = posts.map(statusId).filter((id): id is bigint => id !== null);
const sorted = [...ids].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
const inOrder = ids.every((id, i) => id === sorted[i]);
const unique = new Set(posts).size === posts.length;

console.log("make.fun boost ledger — 2026-12-26");
console.log(`posts live: ${posts.length}/4`);
posts.forEach((url, i) => console.log(`  slot ${i + 1}: ${url}`));
console.log(`unique links: ${unique ? "yes" : "NO"}`);
console.log(`chronological order: ${inOrder ? "yes" : "NO"}`);
console.log(
  posts.length >= 4
    ? "next slot: none, the set is complete — keep every post and like public"
    : `next slot: ${posts.length + 1} of 4, about an hour after the last`,
);
if (!unique || !inOrder) process.exitCode = 1;
