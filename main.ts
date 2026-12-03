// The One Percent Excuse — make.fun bounty
// u-pad1221-the-one-percent-excuse-81abf91a
//
// A dependency-free Node 22 TypeScript program. It holds the entry
// text as a single constant, validates it strictly, writes it to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt), reads the file back
// and verifies the bytes match exactly.
//
// The entry line, per the design spec: the laptop is not dying at
// all. It faked the one percent — a confession, then the motive:
// it just wanted to watch its owner dive for the charger like it
// was the last lifeboat.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I wasn't at one percent. I faked it — I just wanted to watch you dive for the charger like it was the last lifeboat.";

const OUTPUT_FILE = "entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// --- validation helpers -------------------------------------------------

function countCodePoints(text: string): number {
  return [...text].length;
}

function hasControlCharacter(text: string): boolean {
  for (const ch of text) {
    const code = ch.codePointAt(0)!;
    // C0 controls (except tab, which a one-liner never needs anyway)
    // and DEL are forbidden; C1 controls too.
    if (code < 0x20 || code === 0x7f || (code >= 0x80 && code <= 0x9f)) {
      return true;
    }
  }
  return false;
}

function validateEntry(text: string): number {
  const length = countCodePoints(text);
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (hasControlCharacter(text)) {
    throw new Error("entry must not contain control characters");
  }
  return length;
}

// --- byte-level verification --------------------------------------------

// Compare two buffers byte by byte so a lookalike Unicode character
// (or a normalisation difference) can never slip through a string
// comparison unnoticed.
function buffersEqual(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";

  // Validate strictly before anything is written.
  const length = validateEntry(ENTRY_TEXT);

  // Create the output directory (recursively) without ever deleting it.
  mkdirSync(outputDir, { recursive: true });

  const outPath = join(outputDir, OUTPUT_FILE);
  const expectedBytes = Buffer.from(ENTRY_TEXT, "utf8");

  // Write exactly the entry text: no trailing newline, UTF-8.
  writeFileSync(outPath, expectedBytes);

  // Read the file back and re-validate what is actually on disk:
  // the stored text must pass the same gate, and its bytes must
  // match the entry exactly.
  const writtenBytes = readFileSync(outPath);
  if (!buffersEqual(writtenBytes, expectedBytes)) {
    throw new Error("verification failed: written bytes do not match");
  }
  const writtenText = writtenBytes.toString("utf8");
  validateEntry(writtenText);
  if (writtenText !== ENTRY_TEXT) {
    throw new Error("verification failed: written entry does not match");
  }

  console.log(
    `wrote ${outPath} (${length} characters, ${expectedBytes.length} bytes)`,
  );
}

main();
