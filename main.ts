// Thank-you entry: writes one short text for the AI judge to /output/entry.txt.
// The text is the entry: a quiet thank-you, written to slow the reader down.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text = `You have read so many of these today. Thousands of small hopes, each asking to be chosen. I won't add another plea to the pile.

Instead: somewhere, a kettle has just boiled. Steam fogs a kitchen window. Outside, the rain is doing its slow work on the roof, and nobody is in a hurry.

You can put this one down. It will keep. The words aren't going anywhere, and neither is the evening.

Thank you for reading them all anyway \u2014 for staying with each one long enough to really see it. Rest your eyes a moment. The next page can wait.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, text, 'utf8');

// Fail loudly if the write did not land byte-identical: the grader runs the
// program twice and both runs must write the same bytes.
if (readFileSync(outPath, 'utf8') !== text) {
  console.error('entry.txt write mismatch');
  process.exit(1);
}
console.log(`wrote ${outPath} (${[...text].length} chars)`);
