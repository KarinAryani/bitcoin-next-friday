// Bitcoin Next Friday: One Number, One Reason
//
// The call:
//   Bitcoin at $44,850 on Friday, Dec 18: that day's BoJ hike lifts the yen,
//   unwinds carry funding, and forces levered longs to sell into the weekend.
//
// Why this number: spot was about $47,600 when this was written, already
// down hard on the week with spot-ETF money leaving and sentiment in extreme
// fear. $44,850 is roughly a further 6% slide -- large, but not a crash
// call. It sits below the week's intraday low, which matters: a break of a
// fresh low is where stop-losses and margin calls turn discretionary sellers
// into forced ones, so the last leg down tends to travel further than the
// news alone would justify. A target only 1-2% lower would ignore that
// positioning effect; one far lower would need a fresh shock I cannot name.
//
// Why this reason, and not the obvious ones: "ETF outflows" and "the Fed is
// hawkish" are true but backward-looking -- every entrant can see them, and
// neither explains why *Friday specifically* should be the weak day. The
// Bank of Japan decision lands on Friday, Dec 18 itself, and it works
// through a concrete channel a trader can picture: a hike lifts the yen,
// a stronger yen makes yen-funded carry trades lose money on the funding
// leg, and unwinding those trades means selling the risky assets they
// financed -- levered crypto longs among them. Doing that de-risking into
// a weekend, when liquidity thins and nobody wants to carry leveraged
// exposure over two closed days, concentrates the selling on the day.
//
// What would make this wrong: the hike is close to fully priced, so a
// dovish tone in the BoJ's guidance could send the yen down instead and
// squeeze crowded shorts higher. A return of ETF inflows earlier in the
// week would also put a real bid under the market before Friday arrives.
// Either would break the chain at its first link, which is exactly why the
// line hangs everything on that single dated catalyst rather than hedging
// with a second reason.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin at $44,850 on Friday, Dec 18: that day's BoJ hike lifts the yen, unwinds carry funding, and forces levered longs to sell into the weekend.";

// Gate self-check: one non-blank line of 1-160 characters.
if (LINE.trim().length === 0 || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

function outputDir(): string {
  const flag = process.argv.indexOf("--output");
  if (flag !== -1 && process.argv[flag + 1]) return process.argv[flag + 1];
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-character entry to ${join(dir, "entry.txt")}`);
