// Advance a foreground panel's clock without mouse, visibility or focus events.
// Exercise connectHost and the real checkChanges path with a constant repository token.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
const src = ['live', 'repos']
  .map((name) => readFileSync(resolve(process.argv[2] || '.', 'src/' + name + '.js'), 'utf8'))
  .join('\n');
let now = 0,
  checks = 0,
  listener;
const timers = [],
  events = {};
const bind = (action, fn) => (events[action] = fn);
const context = {
  parent: {},
  setTimeout,
  clearTimeout,
  compact: () => false,
  root: { clientWidth: 800 },
  dialog: { addEventListener() {} },
  setInterval: (fn, ms) => timers.push({ fn, ms }),
  performance: { now: () => now },
  matchMedia: () => ({ matches: false }),
  window: { addEventListener: bind },
  document: { addEventListener: bind, documentElement: { addEventListener: bind } },
  removeEventListener() {},
  addEventListener: (n, fn) => (listener = fn),
};
vm.runInNewContext(
  src +
    `
welcome=()=>{};chooseWorkspace=()=>{};snapshot={token:'unchanged'};connectHost();
`,
  context,
);
const port = {
  postMessage: ({ ticket, body }) => {
    if (body.action === 'check') checks++;
    port.onmessage({ data: { ticket, data: 'unchanged' } });
  },
};
listener({ source: context.parent, data: { visible: true, ready: 'git-graph-flow' }, ports: [port] });
for (now = 1000; now <= 3600000; now += 1000) {
  for (const { fn, ms } of timers) if (now % ms === 0) await fn();
}
const idleChecks = checks;
await events.focus?.();
await events.pointerenter?.();
await events.pointerdown?.({ target: { closest: () => null } });
console.log({ simulatedMinutes: 60, intervals: timers.length, idleChecks, returnBurst: checks - idleChecks });
