// One Packet, One Genius Upgrade — make.fun bounty entry.
//
// Writes one vivid sentence to /output/entry.txt: the single best
// real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl.
//
// Deterministic: no input, no randomness, no network, no model calls.
// The output is a fixed string written verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Simmer a parmesan rind in the broth until it melts into salty silk, then finish with cracked black pepper and a knob of cold butter swirled in off the heat.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
