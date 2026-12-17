# cold-email-20261217

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/supremexcell/cold-email-20261217/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/supremexcell/cold-email-20261217/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

Entry for the make.fun bounty "Cold Email Formula Any Sales Team Can
Send": one reusable, copy-paste-ready cold email formula (879
characters) that works for any product — four subject line variants,
a short personalized opener template with self-explaining
placeholders, a one-line value body, exactly one low-friction call
to action (reply "yes" for a same-day 2-minute breakdown), and a
Day 3 follow-up that adds new proof with a send/close choice.

`main.ts` (Node 22, standard library only) embeds the formula,
validates it against the competition gate (UTF-8, 1-1000 characters,
not only whitespace) and against formula guards (at least three
distinct subject variants, bracket placeholders in the opener, CTA
and follow-up present, no leftover template braces, no trailing
newline), then writes it to the output directory and verifies the
written file is byte-identical via SHA-256.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes `/output/entry.txt`. `MAKEFUN_OUTPUT_DIR` defaults to
`/output` when unset. The program exits non-zero with a clear
message if the text fails any check or if the output directory is
inside the repo directory.
