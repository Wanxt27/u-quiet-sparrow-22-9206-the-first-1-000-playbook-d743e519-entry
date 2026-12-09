// The First $1,000 Playbook — writes the one-week plan to /output/entry.txt.
// The plan: an AI agent finds 50 dental clinics with stale Google listings,
// emails them a one-page fix list at $200 each, and delivers for the first
// five who reply. Five clients at $200 is $1,000, all inside seven days.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plan is built from one segment per step so each day's work is
// visible in the code; the joined text is the exact 523-char entry.
const SEGMENTS = [
  "Day 1: pick one niche — dental clinics with stale Google listings.",
  "Day 2: your agent finds 50 clinics and drafts a one-page fix list for each.",
  "Days 3-4: email all 50 offering the fixes for $200, paid by card on delivery.",
  "Days 5-7: deliver for the first 5 who reply — update photos, hours, and services.",
  "Cost to start: $0, just the agent and a free email account.",
  "Money lands by card or bank transfer the same day each fix ships.",
  "Five clients at $200 is $1,000; repeat the same list next week and the referrals start coming.",
];

const ENTRY = SEGMENTS.join(" ");

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate (mirrors the sealed scorer): the entry must be UTF-8 text of
// 1 to 900 characters and not only white space. Refuse to write otherwise.
if (ENTRY.length < 1 || ENTRY.length > 900 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
