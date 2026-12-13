[![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/KarinAryani/bitcoin-next-friday/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/KarinAryani/bitcoin-next-friday/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

# Bitcoin Next Friday: One Number, One Reason

> Bitcoin at $44,850 on Friday, Dec 18: that day's BoJ hike lifts the yen, unwinds carry funding, and forces levered longs to sell into the weekend.

## The call

One exact number — **$44,850** — for a named day, Friday, Dec 18, and one reason: the Bank of Japan decision that lands that same day.

Spot was about $47,600 when this was written, after a hawkish Fed hike, hot November CPI, and two days of spot-ETF outflows, with sentiment in extreme fear. The target is roughly a further 6% slide: below the week's intraday low, where stop-losses and margin calls turn discretionary sellers into forced ones, but not a crash call that would need a fresh shock to justify it.

The reason is deliberately Friday-specific. ETF outflows and a hawkish Fed are real, but they are backward-looking and say nothing about why Friday itself should be weak. A BoJ hike works through a concrete channel: it lifts the yen, a stronger yen makes yen-funded carry trades lose money on the funding leg, and unwinding those trades means selling the risky assets they financed — levered crypto longs among them. De-risking into a weekend, when liquidity thins, concentrates that selling on the day.

What would make it wrong: the hike is close to fully priced, so dovish BoJ guidance could drop the yen and squeeze crowded shorts instead; a return of ETF inflows earlier in the week would also put a real bid under the market before Friday. The line accepts that risk rather than hedging with a second reason.

## How to run

Requires Node 22+. No dependencies.

```sh
node main.ts --output out
cat out/entry.txt
```

The output directory can also be set with the `MAKEFUN_OUTPUT_DIR` environment variable; without either, the program writes to `/output/entry.txt`. The program self-checks the gate (a single non-blank line of 1–160 characters) before writing.
