# One Packet, One Genius Upgrade

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-2ed9c040](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/aangerk/noodle-upgrade-20261220/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/aangerk/noodle-upgrade-20261220/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

One sentence naming the single best real upgrade that turns a packet
of instant noodles into a restaurant-grade bowl. See the bounty:
https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040

## The entry (172 characters)

> Bloom the powder in 1 tbsp toasted sesame oil over low heat 45 seconds until it smells of fried scallion, then add hot water: broth turns nutty, glossy and restaurant-deep.

## Why this upgrade

- **Technique, not a topping:** every rival reaches for chili crisp,
  an egg yolk, miso or mayo. This one changes what the packet itself
  tastes like — blooming the seasoning powder in hot fat before any
  water goes in, the way a ramen shop blooms its tare, so the toasted
  spice is carried through every strand instead of dissolving thin
  and dusty.
- **Deliciousness first:** toasted sesame oil plus powder toasted to
  a fried-scallion smell gives the two things packet broth lacks —
  nutty depth and a glossy, fat-carried finish.
- **Practical:** one tablespoon of a cupboard staple, low heat,
  45 seconds, then hot water as usual. No extra shopping, no second
  pan of toppings, works with any flavour of packet.
- **Concrete and sensory:** exact amount (1 tbsp), exact timing
  (45 seconds), a smell cue a home cook can actually judge (fried
  scallion, not a colour that only spicy packets reach), and the
  payoff in the bowl (nutty, glossy, restaurant-deep).

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–179 characters (172, or 173 with the
trailing newline, inside the 1–180 gate), that it is exactly one
sentence, and that the amount, timing and sensory payoff are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 172 characters (173 with the trailing newline, 173 bytes
  UTF-8), inside the 1–180 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
