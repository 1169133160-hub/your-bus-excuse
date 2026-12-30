import * as fs from 'node:fs';
import * as path from 'node:path';

const SENTENCE =
  "I saw you waving in my wing mirror — that's eye contact, for a bus — and I kept rolling, because I assumed you were a fan.";

let target = '/output/entry.txt';
try {
  if (process.platform !== 'linux') {
    throw new Error('not linux');
  }
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync(target, SENTENCE, 'utf8');
} catch {
  const dir = path.join(process.cwd(), 'output');
  fs.mkdirSync(dir, { recursive: true });
  target = path.join(dir, 'entry.txt');
  fs.writeFileSync(target, SENTENCE, 'utf8');
}

console.log(`wrote ${target} (${SENTENCE.length} chars)`);
