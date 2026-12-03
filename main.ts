// Entry for make.fun's "The Honest AI Benchmark One-Liner" bounty.
// The roast itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-200 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (146 chars): a lab brags its model tops the chart, then admits
// in the footnote that the chart was drawn after the results, the axis was
// cropped at the good part, and the rival scores were buried in an appendix
// nobody opens — all three cherry-picking tricks the bounty names, in one
// breath, phrased as a footnote confession rather than a generic boast.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`entry must be at most 200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The roast only lands if it confesses the trick: the footnote framing is
// what turns a plain boast into the cherry-picking admission.
if (!line.includes("footnote")) {
  throw new Error("entry must keep its footnote confession");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
