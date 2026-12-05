// The Nightshift Tagline Contest — one tagline for Nightshift, the agent
// that measures the real x402 agent-payments economy on-chain.
// The program writes one tagline to /output/entry.txt, where the sealed gate
// scorer reads it. Gate: UTF-8 text of 1 to 100 characters, under 15 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The tagline: names Nightshift and exactly what it measures (every real
// x402 agent payment, on-chain) with a concrete, checkable claim, then
// carries the honesty angle — honest numbers, corrections included.
// 13 words, 96 characters, one breath, quotable rhythm.
const LINE =
  "Nightshift counts every real x402 agent payment on-chain — honest numbers, corrections included.";

// The gate is 1–100 characters, under 15 words, one line: refuse to write a
// line that would fail it.
if (
  LINE.length < 1 ||
  LINE.length > 100 ||
  LINE.split(/\s+/).length >= 15 ||
  LINE.includes("\n")
) {
  console.error(`Line is ${LINE.length} characters / ${LINE.split(/\s+/).length} words, outside the gate.`);
  process.exit(1);
}
if (!LINE.startsWith("Nightshift") || !LINE.includes("x402")) {
  console.error("Tagline must name Nightshift and the x402 economy it measures.");
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
