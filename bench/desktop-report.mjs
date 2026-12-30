// Usage: node bench/desktop-report.mjs path.csv openTimesCSV [interactionTimesCSV] [lastActionTimesCSV]
// Times are Date.now() immediately before the Computer Use click or scroll.
// Supply one last action per opening to measure the still-open panel after interaction.
import { readFileSync } from 'node:fs';
const [path, times, actions, lastActions] = process.argv.slice(2);
const map = new Map();
for (const row of readFileSync(path, 'utf8').trim().split('\n').slice(1)) {
  const [time, id, role, bytes, cpu, energy] = row.split(',');
  if (!energy) continue;
  if (!map.has(+time)) map.set(+time, { time: +time, processes: {}, mib: 0 });
  const point = map.get(+time);
  point.processes[id] = { role, mib: bytes / 1048576, cpu: cpu / 1e6, mJ: energy / 1e6 };
  point.mib += bytes / 1048576;
}
const samples = [...map.values()];
const med = (a) => a.slice().sort((a, b) => a - b)[a.length >> 1];
const round = (x) => +x.toFixed(2);
function work(start, end, key) {
  return Object.entries(end.processes).reduce(
    (n, [id, p]) => n + p[key] - (start.processes[id]?.[key] || 0),
    0,
  );
}
function measure(t, open, lastAction) {
  const segment = (a, b) => samples.filter((p) => p.time >= t + a && p.time < t + b);
  const baseline = segment(-1800, -400);
  const stable = segment(5500, 6500);
  const active = segment(-100, open ? 4500 : 2500);
  if (baseline.length < 8 || !active.length || (open && stable.length < 7))
    throw Error('Missing samples at ' + t);
  const before = med(baseline.map((p) => p.mib)),
    start = active[0],
    end = active.at(-1);
  const out = { epoch: t, cpuMs: round(work(start, end, 'cpu')), energyMJ: round(work(start, end, 'mJ')) };
  if (!open) return out;
  const after = med(stable.map((p) => p.mib));
  if (lastAction !== undefined) {
    const settled = samples.filter(p => p.time >= lastAction + 5500 && p.time < lastAction + 6500);
    if (lastAction < t + 6500 || settled.length < 7)
      throw Error('Invalid or incomplete post-interaction window at ' + lastAction);
    out.settledDeltaMiB = round(med(settled.map(p => p.mib)) - before);
  }
  const group = (list, role) =>
    med(list.map((p) => Object.values(p.processes).reduce((n, v) => n + (v.role === role ? v.mib : 0), 0)));
  const deltas = Object.fromEntries(
    ['desktop', 'runtime', 'renderer', 'helper'].map((r) => [
      r,
      round(group(stable, r) - group(baseline, r)),
    ]),
  );
  // Approximate end of the opening burst, not a visual latency measurement.
  let busy = t;
  for (let i = 1; i < active.length; i++) {
    const p = active[i],
      q = active[i - 1];
    if (work(q, p, 'cpu') > 0.25 * (p.time - q.time)) busy = p.time;
  }
  // Stop at the first three consecutive low-CPU intervals after launch.
  // A later AX read can register a separate burst and should not extend it.
  const quiet = active.find(
    (p, i) =>
      p.time >= t + 400 &&
      i + 3 < active.length &&
      work(p, active[i + 3], 'cpu') < (active[i + 3].time - p.time) * 0.1,
  );
  return {
    ...out,
    firstQuietMs: quiet ? quiet.time - t : null,
    beforeMiB: round(before),
    afterMiB: round(after),
    deltaMiB: round(after - before),
    peakDeltaMiB: round(Math.max(...active.map((p) => p.mib)) - before),
    openWorkMs: busy - t,
    processes: [Object.keys(baseline.at(-1).processes).length, Object.keys(stable.at(-1).processes).length],
    deltaByRoleMiB: deltas,
  };
}
const openings = times.split(',').map(Number);
const ends = lastActions?.split(',').map(Number);
if (ends && (ends.length !== openings.length || ends.some((t,i) => t + 6500 > openings[i+1] - 1800)))
  throw Error('Expected one non-overlapping last action per opening');
const trials = openings.map((t,i) => measure(t, true, ends?.[i]));
const median = Object.fromEntries(
  Object.keys(trials[0])
    .filter((k) => k !== 'epoch' && typeof trials[0][k] === 'number')
    .map((k) => [k, med(trials.map((row) => row[k]))]),
);
console.log(
  JSON.stringify(
    { median, trials, interactions: actions?.split(',').map((s) => measure(+s, false)) || [] },
    null,
    2,
  ),
);
