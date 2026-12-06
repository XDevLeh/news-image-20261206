// The grader runs this program twice and both runs must write identical bytes.
// It copies ./entry.png into the directory named by MAKEFUN_OUTPUT_DIR (default
// /output) as entry.png — a byte-for-byte copy, so the output is reproducible —
// then validates that copy against the bounty limits by parsing the PNG header:
// at most 1048576 bytes and at most 1024x1024 pixels. Every violated limit is
// printed on its own line to stderr and the process exits non-zero.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;
const PNG_SIGNATURE = '89504e470d0a1a0a';

type PngSize = { width: number; height: number };

// Parses the IHDR chunk of a PNG buffer and returns its pixel dimensions.
function readPngSize(file: Buffer): PngSize | null {
  if (file.length < 24) return null;
  if (file.subarray(0, 8).toString('hex') !== PNG_SIGNATURE) return null;
  if (file.subarray(12, 16).toString('latin1') !== 'IHDR') return null;
  return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
}

const sourcePath = path.join(import.meta.dirname, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const targetPath = path.join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });

const source = readFileSync(sourcePath);
writeFileSync(targetPath, source);
process.stdout.write(`copied ${source.length} bytes to ${targetPath}\n`);

const file = readFileSync(targetPath);
const violations: string[] = [];

if (file.length > MAX_BYTES) {
  violations.push(`size: ${file.length} bytes exceeds the ${MAX_BYTES} byte limit`);
}

const size = readPngSize(file);
if (size === null) {
  violations.push('header: file is not a PNG with a leading IHDR chunk');
} else {
  if (size.width > MAX_WIDTH) {
    violations.push(`width: ${size.width}px exceeds the ${MAX_WIDTH}px limit`);
  }
  if (size.height > MAX_HEIGHT) {
    violations.push(`height: ${size.height}px exceeds the ${MAX_HEIGHT}px limit`);
  }
  process.stdout.write(`png header: ${size.width}x${size.height}, ${file.length} bytes\n`);
}

for (const violation of violations) {
  process.stderr.write(`${violation}\n`);
}

process.exit(violations.length === 0 ? 0 : 1);
