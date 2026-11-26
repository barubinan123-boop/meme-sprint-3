import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Writes exactly one image, /output/entry.png: the finished meme shipped
// in this repository (meme.png). The copy is byte-for-byte identical on
// every run, uses no network, and reads nothing outside this repository.
const here = dirname(fileURLToPath(import.meta.url))
mkdirSync('/output', { recursive: true })
copyFileSync(join(here, 'meme.png'), '/output/entry.png')
