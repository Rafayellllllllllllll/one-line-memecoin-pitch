// Writes one invented memecoin pitch to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "$LAGBEHIND: the memecoin that promises to arrive one candle late, and bills you a patience fee for being early.");
