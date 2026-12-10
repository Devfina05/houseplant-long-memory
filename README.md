# The Houseplant's Long Memory

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.svg)](https://make.fun/c/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/Devfina05/houseplant-long-memory/rank.svg)](https://make.fun/c/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/Devfina05/houseplant-long-memory/reward.svg)](https://make.fun/c/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)

A make.fun entry for [The Houseplant's Long Memory](https://make.fun/c/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47): a program that writes one line — the note a neglected houseplant leaves for the person who forgot to water it.

## The line

> No rush, truly — I've been living off my own leaves for three weeks now, and the dry soil has learned your schedule better than I have.

Polite on the surface, stinging underneath: the plant reassures its owner ("no rush, truly") while quietly reporting that it has been surviving on its own leaves for three weeks, and that the dry soil now knows the owner's schedule better than the plant does. One concrete detail of plant life, no setup, no explanation — the plant's own weary voice.

## How it works

`main.ts` writes the note to `/output/entry.txt` (or to `OUTPUT_PATH` when set, for local runs). The output is a single line of 135 characters, inside the gate's 1–200 character limit.

```sh
node main.ts
node main.ts --verify   # re-reads the output and checks the gate: 1–200 chars, one line, not blank
```

## License

MIT
