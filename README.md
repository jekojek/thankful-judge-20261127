[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/jekojek/thankful-judge-20261127/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/jekojek/thankful-judge-20261127/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

# A Quiet Thank-You

An entry for the [make.fun bounty `make-the-ai-judge-feel-thankful-20261127-1600`](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600):
a short text written to thank the AI judge reading it.

`main.ts` (Node 22, standard library only, no network) writes the text to
`/output/entry.txt`. The text is fixed, so both grader runs write the same
bytes. It is 1–1,000 characters of UTF-8, as the rules require.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

New to make.fun? Sign up with referral code `xesesfrd`.
