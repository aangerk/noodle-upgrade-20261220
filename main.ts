// One Packet, One Genius Upgrade — one sentence, at most 180
// characters, naming the single best real upgrade that turns instant
// noodles restaurant-grade. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
//
// The upgrade is technique, not another topping: bloom the seasoning
// packet in hot sesame oil before any water goes in, the way a ramen
// shop blooms its tare — the fat carries the toasted spice through
// every strand instead of leaving it thin and dusty in the broth.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bloom the powder in 1 tbsp toasted sesame oil over low heat 45 seconds until it smells of fried scallion, then add hot water: broth turns nutty, glossy and restaurant-deep.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-180 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 180) throw new Error(`gate: ${chars} chars, need 1-179`);
  if (!text.trim()) throw new Error("gate: whitespace only");

  // One sentence: exactly one full stop, at the very end.
  const stops = [...text].filter((c) => c === ".").length;
  if (stops !== 1 || !text.endsWith(".")) throw new Error("must be one sentence");

  // Concrete amount and timing, and the sensory payoff, must survive edits.
  const required = ["1 tbsp toasted sesame oil", "45 seconds", "fried scallion", "restaurant-deep"];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
