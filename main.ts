// SPDX-License-Identifier: MIT
// Entry program for a make.fun video-on-X bounty (Node 22, standard library only).
// The entry itself is the X post: the house reads POST.json from /output and
// then reads the post's views and interactions from X. All this program does
// is copy POST.json from the repository root into the output directory.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success and exits non-zero if POST.json cannot be read.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

if (!existsSync(source)) {
  console.error(`POST.json not found in ${BOT_DIR}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);

// Verify the copy landed byte for byte: the gate reads /output/POST.json,
// so a partial or stale copy must fail loudly here instead of passing silently.
if (!readFileSync(source).equals(readFileSync(target))) {
  console.error(`POST.json copy to ${OUTPUT_DIR} does not match ${source}`);
  process.exit(1);
}
