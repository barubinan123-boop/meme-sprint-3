import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Writes exactly one image, /output/entry.png: the finished meme shipped
// in this repository (meme.png). The copy is byte-for-byte identical on
// every run, uses no network, and reads nothing outside this repository.
// Deterministic output contract: the entry is a verbatim copy of meme.png,
// so running main.ts any number of times always produces the same
// 1024x1024 PNG bytes at /output/entry.png — no generation, no timestamps,
// no randomness.
const here = dirname(fileURLToPath(import.meta.url))
const INPUT_FILE = 'meme.png'
const OUTPUT_DIR = '/output'
const OUTPUT_FILE = 'entry.png'
mkdirSync(OUTPUT_DIR, { recursive: true })
copyFileSync(join(here, INPUT_FILE), join(OUTPUT_DIR, OUTPUT_FILE))
