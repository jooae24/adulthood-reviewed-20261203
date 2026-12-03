// adulthood-reviewed-20261203: a single funny, painfully honest sentence in
// the voice of an online store review of being an adult.
// Gate: 1-160 characters AND at most 25 words, one line, plain text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;
const MAX_WORDS = 25;
const ENTRY =
  "★☆☆☆☆ Adulthood: no manual, no refund, and the subscription renews every month whether you use it or not. Would not recommend.";

const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (words > MAX_WORDS) {
  throw new Error(`entry is ${words} words, over the ${MAX_WORDS} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not a review.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief rewards a specific adult experience named precisely.
if (!/subscription|manual|refund|bills|laundry/i.test(ENTRY)) {
  throw new Error("entry should name a specific adult experience");
}
if (!/Would not recommend/i.test(ENTRY)) {
  // The brief demands a store review's voice: the verdict must show.
  throw new Error("entry should read as a store review of adulthood");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `OK: ${chars}/${LIMIT} chars, ${words}/${MAX_WORDS} words written to ${join(outDir, "entry.txt")}`,
);
