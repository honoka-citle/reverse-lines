# Strategy

## Goal

Read the single file in `/input`, reverse its line order byte-for-byte, preserve whether the input ends with a trailing newline, and write the result to `/output` using Node.js 22 with zero external dependencies.

## Design

### 1. Raw Byte Processing (No Encoding Conversion)
- Read the input directly as a `Buffer` via `fs.readFileSync` instead of decoding to UTF-8 strings.
- This preserves invalid UTF-8 sequences, `NUL` bytes (`0x00`), lone carriage returns (`0x0d`), and any other arbitrary byte sequences verbatim.

### 2. Single-Pass Backward Scan
- Allocate one output buffer of exact size `input.length` (`Buffer.allocUnsafe(len)`).
- Scan backward from the end of the input buffer using `input.lastIndexOf(0x0a, ...)` (native byte search).
- Copy each line slice directly into the output buffer via `input.copy(output, dst, lineStart, lineEnd)`.
- Avoids intermediate line arrays, `Buffer` slice objects, and string allocations, keeping GC overhead near zero.

### 3. Trailing Newline & Line Ending Handling
- **Input ends with LF (`0x0a`)**: Each line (including its trailing `0x0a`, and `0x0d` when preceded by CR) is copied intact in reverse order. This keeps every line's own LF/CRLF ending and guarantees a trailing newline in the output.
- **Input does not end with LF (`0x0a`)**: Line contents are reversed and separated by the original LF/CRLF delimiters scanned from the back, with no trailing newline appended.

### 4. Complexity
- **Time**: $O(n)$ (each byte is scanned once and copied once)
- **Space**: $O(n)$ (input buffer + one output buffer of identical length)

### 5. I/O & Runtime Compatibility
- Validates that `/input` contains exactly one file (regular file or symlink to a file).
- Writes to `/output/<input-filename>` when `/output` is an existing directory, or directly to `/output` otherwise.
- Supports `INPUT_DIR` and `OUTPUT_PATH` environment variables for local testing (defaulting to `/input` and `/output`).
- Uses only Node 22 erasable TypeScript syntax and `node:` built-in imports.

## Verification

Tested on Node `v26.15.1` (native TypeScript execution) across:
- Empty input, single line with/without trailing LF or CRLF, LF-only and CRLF-only files
- Multiple lines with LF, CRLF, and mixed endings (with trailing LF)
- Leading and middle blank lines (with and without trailing newline)
- Arbitrary non-UTF-8 bytes, `NUL` (`0x00`), and lone `CR` (`0x0d`)
- End-to-end CLI execution (`node main.ts`) for both directory output and file output paths

## Possible Future Improvements

- **Very large files**: If inputs can exceed Node's `Buffer` size limit or memory budget, switch to chunked backward reading with `fs.readSync` and buffered streaming writes.
- **Fixed output filename**: Adjust `resolveOutputFile` if a specific contest environment mandates a fixed filename under `/output`.
- **Node 22 verification**: Re-run the test suite directly under the pinned Node 22 runtime used by the grader.
