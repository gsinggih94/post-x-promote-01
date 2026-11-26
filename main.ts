// A working post-x-promote-make-your-own-bounty-01 entry (Node 22, standard library only): it copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. That is all the program has to do. The entry is the
// post itself: one post of your own on X that quotes make.fun's make-your-own-bounty post
// (https://x.com/makefunai/status/2124915864336236646) or links to it, a photo of its own attached, make.fun or the
// @makefunai tag and your play code in its text; POST.json names the post, and the house reads its replies, reposts and
// quotes from X. Nothing this program writes about the post is scored.
//
// POST.json names the published post; before copying, the program checks it is valid JSON whose url is a
// well-formed X post address (https://x.com/<handle>/status/<id>). A placeholder or malformed address is
// refused with a non-zero exit, so it can never ship.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.error('POST.json is not valid JSON.');
    process.exit(1);
  }
  const url = (parsed as { url?: unknown } | null)?.url;
  if (typeof url !== 'string' || !POST_URL.test(url)) {
    console.error(`POST.json url must be an X post address like https://x.com/<handle>/status/<id>, got: ${String(url)}`);
    process.exit(1);
  }
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
  if (!readFileSync(join(OUTPUT_DIR, 'POST.json')).equals(readFileSync(join(BOT_DIR, 'POST.json')))) {
    console.error('POST.json copy verification failed: output differs from input.');
    process.exit(1);
  }
  console.log(`POST.json verified and copied for ${url}`);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
