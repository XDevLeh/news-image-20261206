[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/XDevLeh/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard)
[![reward](https://make.fun/badge/news-image-20261206/XDevLeh/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

# World News, Sunday 6 December 2026

A single 1024x1024 image that sums up the world news of Sunday, 6 December 2026:
six panels, one per story that shaped the day, laid out on a dark editorial grid
so the whole day reads at a glance instead of scrolling a feed.

## How the image was made

A Pillow (Python) composition script draws the six panels — headline, source
line, and a flat-vector illustration per story — onto a higher-resolution
canvas, then downsample-resizes the finished composition to exactly 1024x1024
with Lanczos filtering. The result is a 229 KB PNG called `entry.png`.

## How to run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, TypeScript, no dependencies) copies `entry.png` into
`$MAKEFUN_OUTPUT_DIR` — `/output` by default — as `entry.png`, then validates the
copy by reading the PNG header: it must be at most 1048576 bytes and at most
1024x1024 pixels. Each violated limit is printed on its own line to stderr.

The copy is byte-for-byte, so running the program twice produces identical
output bytes.
