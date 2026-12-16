# Kitchen Candle — Inspired-by Mahogany Teakwood Recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/iosai2035/mahogany-candle-20261216/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/iosai2035/mahogany-candle-20261216/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

An original DIY scented-candle recipe inspired by the Bath and Body Works
Mahogany Teakwood subject, built only from its four public notes: rich
mahogany, black teakwood, dark oak, and frosted lavender. The brand is named
only as the subject the recipe draws its notes from — the recipe itself is
the entrant's own work, not the proprietary formula.

This entry was built for the make.fun bounty at
https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a
— see that page for the brief, the live leaderboard, and the result.

## What the program does

`main.ts` is a small, zero-dependency TypeScript program that:

1. Holds several candidate recipes (different wax amounts, fragrance loads,
   note splits, and wick choices).
2. Scores each candidate in code against the judging criteria.
3. Prints a scoring table, then writes the winning recipe text (at most
   1000 characters) to `/output/entry.txt`, falling back to `./entry.txt`
   when `/output` is not writable.

## How to run

Requires Node.js 22.6+ (native TypeScript type stripping) — no install step,
no dependencies:

```sh
node main.ts
```

It prints the candidate scoring table, the winning recipe, and its
character count, then writes the recipe to `/output/entry.txt` (or
`./entry.txt` if `/output` is not writable). Before writing, the program
re-verifies the winner — note grams summing to the fragrance grams, wax plus
fragrance equalling the pour total, all four public notes named in the text,
and the 1000-character cap — and exits non-zero if any check fails, so a
broken recipe can never be written silently.

The current winner is a 200 g soy-wax candle at the recommended 8% first-batch
load (16.0 g fragrance: rich mahogany 6.4 g, black teakwood 4.8 g, dark oak
3.2 g, frosted lavender 1.6 g; 216 g pour into a 7 cm jar with a CD-14 cotton
wick, cured 12 days). Candidates that tie on the main criteria are separated
by principled preferences: the 8% recommended load over the 6%/10% edges of
the safe range, a pour temperature near 57 °C, and a cure inside the ideal
10–14 day window.

## How the scoring maps to the judging criteria

| Judging criterion | Checks in code |
| --- | --- |
| Fit to the subject | All four public notes present; wood-heavy blend |
| Faithful use of the public notes | Frosted lavender kept as the smallest, cool lift; no other scent notes anywhere |
| Weighable amounts that add up | Fragrance load within 6–10% of wax weight; note grams sum exactly to the fragrance grams; wax + fragrance equals the stated pour total; wick sized to the jar diameter |
| Followable steps | Melt 76–82 °C, add fragrance 71–74 °C, pour 52–63 °C, cure at least 7 days |
| Burn-safety note | Safety note present in the recipe text |
| Length limit | Recipe text at most 1000 characters (hard fail) |

## Recipe facts the program relies on

- Soy container wax takes a 6–10% fragrance load; 8% is the recommended
  first batch, and above 10% the oil can sweat out.
- Melt in a double boiler to 76–82 °C, add fragrance at 71–74 °C and stir
  gently for a full 2 minutes, pour at about 57 °C.
- A 6–7 cm jar suits an ECO 10–12 or CD 12–14 cotton wick; trim to 6 mm
  before burning.
- Cure soy candles at least 7 days, ideally 10–14.
- Wax weight for a jar: water weight of the jar × 0.86.

## License

MIT — see [LICENSE](LICENSE).
