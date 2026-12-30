import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LF = 0x0a;
const CR = 0x0d;

export function reverseLines(input: Buffer): Buffer {
  const len = input.length;
  if (len === 0) {
    return Buffer.alloc(0);
  }

  const output = Buffer.allocUnsafe(len);
  let dst = 0;

  if (input[len - 1] === LF) {
    // Each line ends with LF (including CRLF if preceded by CR); keep each line's own bytes intact.
    let lineEnd = len;
    while (lineEnd > 0) {
      const prevLf = lineEnd >= 2 ? input.lastIndexOf(LF, lineEnd - 2) : -1;
      const lineStart = prevLf + 1;
      input.copy(output, dst, lineStart, lineEnd);
      dst += lineEnd - lineStart;
      lineEnd = prevLf + 1;
    }
    return output;
  }

  // No trailing newline: reverse line contents while keeping original LF/CRLF separators between them.
  let lineEnd = len;
  while (true) {
    const lf = lineEnd > 0 ? input.lastIndexOf(LF, lineEnd - 1) : -1;
    const lineStart = lf + 1;
    if (lineEnd > lineStart) {
      input.copy(output, dst, lineStart, lineEnd);
      dst += lineEnd - lineStart;
    }

    if (lf === -1) {
      break;
    }

    if (lf > 0 && input[lf - 1] === CR) {
      output[dst++] = CR;
      output[dst++] = LF;
      lineEnd = lf - 1;
    } else {
      output[dst++] = LF;
      lineEnd = lf;
    }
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

function resolveOutputFile(outputPath: string, inputFileName: string): string {
  try {
    if (fs.statSync(outputPath).isDirectory()) {
      return path.join(outputPath, inputFileName);
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      throw err;
    }
  }
  return outputPath;
}

function main(): void {
  const inputDir = process.env.INPUT_DIR || "/input";
  const outputPath = process.env.OUTPUT_PATH || "/output";

  const fileName = findSingleInputFile(inputDir);
  const input = fs.readFileSync(path.join(inputDir, fileName));
  const reversed = reverseLines(input);
  const targetPath = resolveOutputFile(outputPath, fileName);

  fs.writeFileSync(targetPath, reversed);
}

const isEntrypoint =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  main();
}
