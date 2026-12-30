# Strategy

## Goal

Read `/input/<id>.in` (the single file in the input directory), reverse its lines byte-for-byte using only `LF` (`0x0A`) as the line terminator, and write `/output/<id>.out` using Node.js 22 with zero external dependencies. Empty input produces empty output; every non-empty output ends with a single `LF`.

## Design

### 1. Raw Byte Processing (No Encoding Conversion)
- Read the input directly as a `Buffer` via `fs.readFileSync` instead of decoding to UTF-8 strings.
- Preserves `U+FEFF` (BOM), `CR` (`0x0D`), `NUL` (`0x00`), vertical tab, form feed, `U+0085`, `U+2028`, `U+2029`, spaces/tabs, combining marks, and astral-plane UTF-8 sequences verbatim.

### 2. Single-Pass Backward Scan
- Allocate one output buffer of exact size `hasTrailingLf ? input.length : input.length + 1` (`Buffer.allocUnsafe(outLen)`).
- Scan backward from the end of the input buffer using `input.lastIndexOf(0x0a, ...)` (native byte search).
- Copy each line slice directly into the output buffer via `input.copy(output, dst, lineStart, lineEnd)` followed by a single `0x0a`.
- Avoids recursion, intermediate line arrays, `Buffer` slice objects, and string allocations, keeping runtime linear and GC overhead near zero even on 1,000,000-line / 10,000,000-byte inputs.

### 3. Line Terminator & Trailing Newline Rules
- Only `0x0A` (`LF`) terminates a line; `0x0D` (`CR`) stays attached to its line (e.g., `a\r\nb` -> `b\na\r\n`).
- Empty input (`0` bytes) writes an empty `0`-byte output file.
- A trailing `LF` terminates the final line (does not add an extra blank line).
- A final line without a trailing `LF` still receives a trailing `LF` in the output.

### 4. Complexity
- **Time**: $O(n)$ (each byte is scanned once and copied once)
- **Space**: $O(n)$ (input buffer + one output buffer)

### 5. I/O & Runtime Compatibility
- Reads `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` when set, falling back to `/input` and `/output`.
- Validates that the input directory contains exactly one file (`<id>.in`) and writes `<id>.out` synchronously via `fs.writeFileSync` before exiting.
- Uses only Node 22 erasable TypeScript syntax and `node:` built-in imports.

## Verification

Verified against the competition kit's official dev examples via `makefun grade-local --driver process` (16/16 public examples, exact byte comparison, including `p2-largest`, `p3-empty-lines`, `p4-one-line`, `s5-corners`, `s7-windows`).
