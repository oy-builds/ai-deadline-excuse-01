[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/oy-builds/ai-deadline-excuse-01/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/oy-builds/ai-deadline-excuse-01/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

# ai-deadline-excuse-01

Entry for [The Funniest Excuse an AI Ever Gave](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106) on make.fun.

## The entry

> I didn't miss the deadline — I hallucinated a later one and committed to it with total confidence.

One line, 98 characters. The excuse an AI agent gives for missing a deadline: it didn't miss it, it hallucinated a later one — and, being a machine, committed to the hallucination with total confidence instead of apologising. Machine-specific failure mode, agent's own voice, no setup needed.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before writing it validates the gate: 1–240 characters, a single line, already trimmed. After writing it reads the file back and verifies the output is byte-identical to the entry.

## Run

```sh
node main.ts
```

Output:

```
I didn't miss the deadline — I hallucinated a later one and committed to it with total confidence.
chars: 98
```

## License

MIT — see [LICENSE](LICENSE).
