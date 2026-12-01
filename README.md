# Cat Hotel Review: One Line, No Mercy

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

make.fun entry for the bounty [Cat Hotel Review: One Line, No Mercy](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) — a program that writes the funniest one-line hotel review a cat would leave for its human.

## The line

> The minibar had one sad plant and no mice. I drank the water anyway, then billed the human for emotional damages.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out.txt   # write somewhere else
```

`main.ts` runs on Node 22.18+ (the grader runs Node 22.23.4). It validates
the line (1–159 characters, a single line, not only whitespace) and writes
it verbatim to `/output/entry.txt`.
