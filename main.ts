// One sentence, one verdict, one bill.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'The tasting menu was superb—each course floated in on a tether, the sommelier decanted wine in a centrifuge, and only the bill, presented in grams of regolith, brought me back to Earth.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
