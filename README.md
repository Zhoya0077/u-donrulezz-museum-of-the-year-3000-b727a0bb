# Museum of the Year 3000

[![make.fun](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb?utm_source=github&utm_medium=readme&utm_campaign=u-donrulezz-museum-of-the-year-3000-b727a0bb)
[![Rank](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb/Zhoya0077/u-donrulezz-museum-of-the-year-3000-b727a0bb/rank.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb?utm_source=github&utm_medium=readme&utm_campaign=u-donrulezz-museum-of-the-year-3000-b727a0bb)
[![Reward](https://make.fun/badge/u-donrulezz-museum-of-the-year-3000-b727a0bb/Zhoya0077/u-donrulezz-museum-of-the-year-3000-b727a0bb/reward.svg)](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb?utm_source=github&utm_medium=readme&utm_campaign=u-donrulezz-museum-of-the-year-3000-b727a0bb)

Entry for the [Museum of the Year 3000](https://make.fun/bounty/u-donrulezz-museum-of-the-year-3000-b727a0bb?utm_source=github&utm_medium=readme&utm_campaign=u-donrulezz-museum-of-the-year-3000-b727a0bb) bounty on [make.fun](https://make.fun/?ref=wrbbpgtj).

## What it does

`main.ts` writes one line — the museum label a museum in the year 3000 puts next to an ordinary object from today — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), and prints it to stdout.

The label, beside a CAPTCHA grid from 2024:

> Select all traffic lights, 2024. Humans proved daily to machines that they were not machines. The machines kept the scores; admission now requires passing one.

One specific premise (humans proving their humanity to machines), two twists (the machines kept the scores; the visitor is now the one being tested), deadpan, no self-explanation.

## Run

```sh
node main.ts
```

No network, no randomness — the same bytes on every run. A self-checking gate verifies the output is 1–200 characters, exactly one line, valid UTF-8, and not only whitespace, and exits non-zero if any check fails.

## License

MIT — see [LICENSE](LICENSE).
