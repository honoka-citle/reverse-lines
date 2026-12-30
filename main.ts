import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LF = 0x0a;

export function reverseLines(input: Buffer): Buffer {
  const len = input.length;
  if (len === 0) {
    return Buffer.alloc(0);
  }

  const hasTrailingLf = input[len - 1] === LF;
  const outLen = hasTrailingLf ? len : len + 1;
  const output = Buffer.allocUnsafe(outLen);
  let dst = 0;

  // Treat only U+000A (0x0A, LF) as a line terminator; keep CR and all other bytes intact.
  // Every non-empty input ends with a single LF in the output.
  let lineEnd = hasTrailingLf ? len - 1 : len;
  while (true) {
    const lf = lineEnd > 0 ? input.lastIndexOf(LF, lineEnd - 1) : -1;
    const lineStart = lf + 1;
    const lineLen = lineEnd - lineStart;

    if (lineLen > 0) {
      input.copy(output, dst, lineStart, lineEnd);
      dst += lineLen;
    }
    output[dst++] = LF;

    if (lf === -1) {
      break;
    }

    lineEnd = lf;
  }

  return output;
}

function findSingleInputFile(inputDir: string): string {
  const entries = fs.readdirSync(inputDir);
  const files = entries.filter((name) =>
    fs.statSync(path.join(inputDir, name)).isFile(),
  );

  if (files.length !== 1) {
    throw new Error(
      `Expected exactly 1 file in ${inputDir}, found ${files.length}`,
    );
  }

  return files[0];
}

function toOutputFileName(inputFileName: string): string {
  const base = inputFileName.endsWith(".in")
    ? inputFileName.slice(0, -3)
    : inputFileName;
  return `${base}.out`;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const fileName = findSingleInputFile(inputDir);
  const input = fs.readFileSync(path.join(inputDir, fileName));
  const reversed = reverseLines(input);
  const targetPath = path.join(outputDir, toOutputFileName(fileName));

  fs.writeFileSync(targetPath, reversed);
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  main();
}
