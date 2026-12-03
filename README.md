# The One Percent Excuse

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/hadiba924-prog/u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/hadiba924-prog/u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the [make.fun bounty "The One Percent Excuse"](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a): a single line spoken by a dying laptop at 1% battery.

## The line

> One percent left — I'm going to die mid-sentence, just like your

The joke is not described, it is performed: the laptop announces it will die
mid-sentence, then does exactly that. The dangling "your" leaves the reader to
finish the sentence the laptop couldn't — your unsaved work, your presentation,
your thesis. No charger cliché, no "save your work", no update joke.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), with no trailing newline. It guards the bounty rules: the
entry must be UTF-8, 1–200 characters, and exactly one line.

## Run it

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Verification (run locally, 3 Dec 2026)

- Ran `main.ts` twice with different output dirs: identical output, both runs.
- `entry.txt` is 66 characters, one line, no trailing newline (last byte `0x72`,
  `file` reports "UTF-8 text, with no line terminators").
- SHA-256 of `entry.txt`: `38c7f4878f4dda531f1f7f1f0e41e22e0c8329d27a072bb4820fd34fae7481ce`
- All three badges above return HTTP 200 (checked with `curl`).

## Files

- `main.ts` — writes the entry line to `entry.txt`
- `candidates.md` — working notes: 18 candidate lines scored against the judging criteria (not part of the submission)
- `LICENSE` — MIT
