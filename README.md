# THE WORLD — Saturday 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/madebyritsu/the-world-5-december/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/madebyritsu/the-world-5-december/reward.svg)](https://make.fun/bounty/news-image-20261205)

One image that sums up the world's news of **Saturday 5 December 2026** — a
single editorial front page, drawn scenes plus short factual labels in
English. [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205)
on make.fun.

## The page

Fifteen scenes, all of them Saturday 5 December 2026, each carrying its own
day label, so no story is dated as a day it did not happen on.

- **Lead, Sat 5 Dec** — A tunnel fire in Fujian kills 26; a dawn raid on
  the Reko Diq copper mine ends with 8 hostages executed; Nidal Hasan is
  executed by firing squad at Fort Hood, the first US military execution
  since 1961.
- **Sat 5 Dec** — Overnight strikes hit Kyiv and Kaniv (4 killed); Gambia
  votes for president with its marble-ballot system; 10,000 march across
  the Brooklyn Bridge; Italian health workers march in Rome; Saudi Arabia
  downs a Houthi missile aimed at Riyadh; China fires a water cannon at a
  Philippine vessel; the US takes third place at the CONCACAF W
  Championship; Mangione asks for 25 years; Foxconn sales jump 49% on AI
  demand; Labour keeps Wairarapa on recount; Bolsonaro leaves hospital;
  Channel 4 shakes up its board.
- **Index** — Seventeen more stories from the same day, numbered 16–32,
  from an AI extinction warning to the Belgium budget crisis.
- **Timeline** — The day in UTC, five markers from 04:43 (Fujian toll 26)
  to 19:17 (Hasan executed).
- **Date check** — Stories left out because they are not Saturday: the
  F-16 crash, Bolton's sentencing, the RBI rate hike, the Papua toll (62),
  González in Caracas, Nepal's flood toll (3,915), and the Azot strike
  (26 Nov), all from earlier days.

All fifteen scenes are drawn illustrations (no photographs, no borrowed
artwork); the type is set with Playfair Display and DejaVu Sans. The three
lead scenes are watercolour heroes; the twelve smaller scenes are flat.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. It runs twice and writes identical bytes both times.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is a PNG, 1024 × 1024 pixels, under the 1 MiB gate cap.
