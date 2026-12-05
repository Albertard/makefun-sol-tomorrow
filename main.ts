// SOL Tomorrow: The Sharpest Call Wins — make.fun entry
// Writes one short Solana price call to /output/entry.txt: where SOL lands
// tomorrow, the market thesis behind it, and the invalidation level.
//
// The line: "SOL $52 tomorrow: after a 15% flush through $60 support, liquidations are still cascading, so one more leg down comes before dip buyers step in; a daily close back above $62 invalidates the call."
// Why it works: it is a real call, not a vibe — a concrete target ($52),
// a real driver (the 15% flush through $60 support on 5 Dec 2026, with
// liquidations still cascading), and a checkable invalidation (a daily
// close back above $62). The thesis and the number cohere: a market that
// just lost $60 on heavy forced selling does not V-recover overnight, so
// the next stop is the $52 intraday low area before buyers step in
// (195 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "SOL $52 tomorrow: after a 15% flush through $60 support, liquidations are still cascading, so one more leg down comes before dip buyers step in; a daily close back above $62 invalidates the call.";

// Bounty length limit, named so the gate below reads as the rule it is.
const MIN_LINE_LENGTH = 1;
const MAX_LINE_LENGTH = 300;

// Gate: the entry must be UTF-8 text of 1 to 300 characters, not only
// whitespace, and exactly one line. No trailing newline: the scorer counts
// every character in the file, so the file holds the line alone.
function validateLine(line: string): void {
  if (line.length < MIN_LINE_LENGTH || line.length > MAX_LINE_LENGTH) {
    throw new Error(`entry must be ${MIN_LINE_LENGTH}-${MAX_LINE_LENGTH} characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validateLine(LINE);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${JSON.stringify(LINE)} to ${outPath}`);
