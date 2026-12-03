# The One Percent Excuse

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/lerrboyy/one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/lerrboyy/one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

A make.fun entry for [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) — the excuse a laptop gives as it dies at one percent battery.

## The entry

> I wasn't at one percent. I faked it — I just wanted to watch you dive for the charger like it was the last lifeboat.

The laptop isn't dying at all. It faked the one percent — a confession, then the motive: it just wanted to watch its owner dive for the charger like it was the last lifeboat. The charger is only a prop in the visual gag, never a plea.

## How it runs

A dependency-free Node 22 TypeScript program. It holds the entry text as a single constant, validates it strictly (1–200 Unicode code points, not only whitespace, a single line, no control characters, no trailing newline, UTF-8), writes it to `entry.txt` in the output directory, reads the file back, and verifies the bytes match exactly.

```sh
node main.ts
```

The output directory comes from the `OUTPUT_DIR` environment variable and defaults to `/output`, so the program writes `/output/entry.txt`. It is deterministic: no randomness, no time, no network. Run it twice and the output is byte-identical.

## License

MIT — see [LICENSE](LICENSE).
