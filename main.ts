// Node 22, standard library only, no network.
// Copies POST.json to MAKEFUN_OUTPUT_DIR (default /output), which is all
// this entry's program has to do: the house reads the post itself.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(botDir, "POST.json");
const data = JSON.parse(readFileSync(src, "utf8"));
if (typeof data.url !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(data.url)) {
  throw new Error("POST.json must name one X post address");
}
// The post must be the entrant's own account, not someone else's.
if (!data.url.startsWith("https://x.com/Tracy_TTTli/status/")) {
  throw new Error("POST.json must name a @Tracy_TTTli post");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
console.log(`Wrote ${data.url} to ${join(outDir, "POST.json")}`);
