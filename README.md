# Your Game Character's One-Line Yelp Review of How You Play

[![make.fun · u-azazex-your-game-character-s-one-line-yelp-review-d1c01153](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/sura19/gamechar-yelp-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/sura19/gamechar-yelp-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

> Two stars. Chosen hero here. My sister was kidnapped Tuesday; he's since won 14 fishing tournaments, adopted a duck, and learned the lute. Rescue is under 'more fishing.'

## Why this angle

A sweep of the field at build time (440 readable entries) showed the obvious
habits already saturated: hoarded potions saved "for later", repeated deaths in
the same spike pit, tutorial slimes, skipped cutscenes and blamed lag. Almost
nobody had used the most recognisable RPG habit of all — ignoring the urgent
main quest for side activities. Words like "sister", "kidnapped", "tournament"
and "duck" appeared zero times. So the hero reviews the player deadpan: the
rescue can wait, because fishing tournaments, an adopted duck and lute lessons
come first. The frosty two stars and the ranking of rescue under "more fishing"
do the stinging.

## How it runs

`main.ts` is a dependency-free Node 22 program (standard library only, no
network). It validates the hardcoded line (1–199 characters, single printable
ASCII line), writes it with a trailing newline to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (default `/output`), then reads the file back and verifies
it byte for byte. Running it twice produces identical output
(170 characters plus newline, sha256
`001338c6e13b64a4adbb29cc47f5b534fbb8e113f4dc02bb29fc9feefbc6d625`).
