# reverse-lines

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/honoka-citle/reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/honoka-citle/reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> Byte-exact line reversal in Node.js 22 TypeScript (`main.ts`), preserving raw bytes and trailing newline presence.

## Overview

Reads the single file in `/input`, reverses the order of lines byte-for-byte without UTF-8 decoding, preserves whether the input ends with a trailing newline, and writes the result to `/output`.

- Zero external dependencies
- Node 22 erasable TypeScript syntax (runs directly via `node main.ts` / `node --experimental-strip-types main.ts`)
- Single-pass raw `Buffer` implementation (see [STRATEGY.md](./STRATEGY.md) for details)

## Usage

```bash
node main.ts
```

By default:
- Reads the single file inside `/input`
- Writes to `/output/<input-filename>` if `/output` is an existing directory, or directly to `/output` otherwise

For local testing without touching `/input` or `/output`, set `INPUT_DIR` and `OUTPUT_PATH`:

```bash
INPUT_DIR=./sample-in OUTPUT_PATH=./sample-out node main.ts
```

## Files

- `main.ts` — Entrypoint and `reverseLines(input: Buffer): Buffer` implementation
- `STRATEGY.md` — Algorithm, edge cases, performance considerations, and verification notes
- `.makefun/owner.json` — make.fun wallet ownership record
- `LICENSE` — MIT License

## License

MIT — see [LICENSE](./LICENSE).
