# reverse-lines

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/honoka-citle/reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/honoka-citle/reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> Byte-exact line reversal in Node.js 22 TypeScript (`main.ts`) for the make.fun competition.

## Overview

Reads `/input/<id>.in` (the single file in the input directory), reverses the order of lines separated strictly by `LF` (`0x0A`) while keeping every byte of each line (including `CR`, `BOM`, `NUL`, whitespace, and multi-byte UTF-8) unchanged, and writes `/output/<id>.out`. Empty input produces empty output; every non-empty input produces output ending with a single `LF`.

- Zero external dependencies
- Node 22 erasable TypeScript syntax (runs directly via `node main.ts` / `node --experimental-strip-types main.ts`)
- Single-pass raw `Buffer` implementation (see [STRATEGY.md](./STRATEGY.md) for details)

## Usage

```bash
node main.ts
```

By default:
- Reads `/input/<id>.in` (the only file in `/input`)
- Writes `/output/<id>.out`

Respects `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` when set (falling back to `/input` and `/output`), matching make.fun's `grade-local --driver process`.

```bash
MAKEFUN_INPUT_DIR=./sample-in MAKEFUN_OUTPUT_DIR=./sample-out node main.ts
```

## Files

- `main.ts` — Entrypoint and `reverseLines(input: Buffer): Buffer` implementation
- `STRATEGY.md` — Algorithm, edge cases, performance considerations, and verification notes
- `.makefun/owner.json` — make.fun wallet ownership record
- `LICENSE` — MIT License

## License

MIT — see [LICENSE](./LICENSE).
