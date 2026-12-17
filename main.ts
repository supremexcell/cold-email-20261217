// Cold Email Formula Any Sales Team Can Send — entry program.
// Writes one reusable cold-email formula to <output>/entry.txt (UTF-8).
// Output dir: argv[2], else MAKEFUN_OUTPUT_DIR, else OUTPUT_DIR, else /output.
// Deterministic: no network, no randomness, no input read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = `SUBJECT (pick one):
1. [Name], quick idea for [Company]
2. Saw [Company] [trigger: hiring / launched X] — one thought
3. [Outcome: e.g. 20% fewer X] for [Company]?
4. Who owns [area] at [Company]?

OPENER:
Hi [Name] — saw [Company] [trigger: launched X / hiring Y / posted Z]. Most [role]s tell us [pain: e.g. X eats hours each week] is the bottleneck.

BODY:
We help [similar companies] [outcome] by [mechanism: e.g. automating X]. [Customer type] got [result: e.g. cut X 20% in 30 days] — I can show the exact steps, numbers included.

CTA:
Reply "yes" and I'll send a 2-minute breakdown for [Company] today. No call, no pitch deck.

— [Your name], [Title, Company]

FOLLOW-UP (Day 3, same thread):
Hi [Name] — since my last note I added [new proof: e.g. a 1-page checklist]. Reply "send" and I'll share it, or "close" and I'll close the loop. Thanks either way.

— [Your name]`;

const EXPECTED_SHA256 =
  "f532214d7b140cf7fae31e9c5d080cd3a0b905b69f1e077bbec1350b9b3c5c51";

function fail(message) {
  console.error(`guard failed: ${message}`);
  process.exit(1);
}

// Gate guard: 1–1000 Unicode code points, not only whitespace.
const codePoints = [...ENTRY].length;
if (codePoints < 1 || codePoints > 1000) {
  fail(`entry is ${codePoints} code points, outside 1-1000`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is whitespace-only");
}

// Section guards: the formula must keep every judged piece.
const subjectLines = ENTRY.match(/^\d+\. .+$/gm) ?? [];
if (!ENTRY.includes("SUBJECT") || subjectLines.length < 3) {
  fail(`need >=3 subject variants, found ${subjectLines.length}`);
}
const opener = ENTRY.split("OPENER:")[1]?.split("BODY:")[0] ?? "";
if (!opener.includes("[") || !opener.includes("]")) {
  fail("opener has no bracket placeholder");
}
if (!ENTRY.includes("CTA:") || !ENTRY.includes('Reply "yes"')) {
  fail("CTA section or its reply instruction is missing");
}
if (!ENTRY.includes("FOLLOW-UP")) {
  fail("follow-up section is missing");
}
// Revision guard: subject variants must be distinct, placeholders must
// use single brackets only (no leftover template syntax), and the
// entry must not carry a trailing newline the gate would count.
if (new Set(subjectLines).size !== subjectLines.length) {
  fail("subject variants are not distinct");
}
if (ENTRY.includes("{{") || ENTRY.includes("}}")) {
  fail("entry contains leftover template braces");
}
if (ENTRY.endsWith("\n")) {
  fail("entry has a trailing newline");
}

// Output-path guard: never write inside the repo directory.
const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(
  process.argv[2] ??
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output",
);
if (outDir === repoDir || outDir.startsWith(repoDir + sep)) {
  fail(`output dir ${outDir} is inside the repo dir ${repoDir}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Read back and verify byte-for-byte against the expected hash.
const actual = createHash("sha256").update(readFileSync(target)).digest("hex");
if (actual !== EXPECTED_SHA256) {
  fail(`entry.txt sha256 ${actual} != expected ${EXPECTED_SHA256}`);
}
console.log(`wrote ${target} (${codePoints} code points, sha256 ${actual})`);
