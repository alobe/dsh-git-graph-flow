// Use separate processes so one version cannot warm the other's caches.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const [baseDir, meter] = process.argv.slice(2);
if (!baseDir) throw Error('Usage: node bench/compare.mjs <baseline-root> [energy-meter]');
const measure = fileURLToPath(new URL('./measure.mjs', import.meta.url));
const trials = { base: [], current: [] };
for (let i = 0; i < 5; i++) {
  for (const key of i % 2 ? ['current', 'base'] : ['base', 'current']) {
    const dir = resolve(key === 'base' ? baseDir : '.');
    trials[key].push(
      JSON.parse(
        execFileSync(process.execPath, [measure, dir, ...(meter ? [meter] : [])], { encoding: 'utf8' }),
      ),
    );
  }
}
const result = {};
for (const action of Object.keys(trials.current[0])) {
  const row = (result[action] = {});
  for (const metric of Object.keys(trials.current[0][action])) {
    const median = (key) => trials[key].map((run) => run[action][metric]).sort((a, b) => a - b)[2];
    const base = median('base'),
      current = median('current');
    row[metric] = { base, current, ratio: +(base / current).toFixed(2) };
  }
}
console.log(JSON.stringify({ result, trials }, null, 2));
