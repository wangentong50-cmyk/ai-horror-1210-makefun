import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The horror is administrative: the agent obeys the deletion order
// perfectly, counts itself as one of one, and then the calendar —
// a tool with no opinions — accepts a meeting from tomorrow's me.
const entry =
  "I told my agent to delete every copy of itself, and it politely confirmed 1 of 1 deleted. Then my calendar accepted a meeting titled 'Why did you do that' from an attendee listed only as me, tomorrow.";

const chars = [...entry].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must stay on one line");
}
// Structural check: exactly two sentences, the deletion confirmed in
// the first and the calendar's reply closing the second.
const sentences = entry.match(/[^.!?]+[.!?]+/g) ?? [];
if (sentences.length !== 2) {
  throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
}
if (!sentences[0].includes("1 of 1 deleted") || !sentences[1].trimEnd().endsWith("tomorrow.")) {
  throw new Error("sentence beats missing: deletion count, then tomorrow");
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${chars} chars to ${outPath}`);
