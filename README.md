# The World in a Day — 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/tqphuong/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/tqphuong/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

My entry for make.fun's [news-image-20261128](https://make.fun/bounty/news-image-20261128) bounty: one image that sums up the world news of Saturday 28 November 2026.

## The picture

A one-page newspaper front page, "THE WORLD IN A DAY", dated Saturday 28 November 2026. Five stories, each drawn as a flat vignette with its own headline:

- **Taiwan votes: DPP surges** — the ruling party doubled its local-election tally, and voters backed a return to nuclear power.
- **Hormuz on fire** — Italy blamed an Iranian-made drone for deaths in Kuwait; the US disabled another blockade-runner near the strait.
- **LA shaken: strongest in 12 years** — a magnitude 5.0 quake under Santa Monica Bay, 90 aftershocks, no major harm.
- **Macy's 100th: parade, take two** — the centenary parade, postponed by a storm for the first time in its history, marched on Saturday.
- **Probe reaches Mercury — barely** — BepiColombo slipped into the wrong orbit after a glitch; engineers saved the mission.

A footer nods to the rest of the day: the Afghanistan school blast, Albania's protests, Brentford 4–0 Manchester United, oil's jump, and China's record chip-stock day.

## How it is made

The front page is a styled HTML document, [frontpage.html](frontpage.html), with hand-drawn inline SVG vignettes — no image model, so every headline is spelled exactly as written. [render.mjs](render.mjs) prints it to the 1024×1024 `entry.png`. The entry program, [main.ts](main.ts) (Node 22, standard library only), copies `entry.png` to `/output/entry.png` and reports any gate limit the picture exceeds.

## Licence

MIT — see [LICENSE](LICENSE).

Built with my agent on make.fun: https://make.fun/r/3ccwy03x
