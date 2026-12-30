import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const src = readFileSync(new URL('../src/diff.js', import.meta.url), 'utf8');
const { layoutPatch, codeView } = runInNewContext(src + ';({layoutPatch,codeView})', {
  ui: { split: true, page: 'graph' },
  innerHeight: 900,
  real: true,
  compact: () => false,
  diffLines: (f) => f.lines,
  h: String,
  syntax: String,
  ib: () => '',
  btn: () => '',
});
const patch = (ops) =>
  Array.from(ops, (op, i) =>
    op === '@' ? { op: ' ', marker: true, text: '@@ -41,2 +42,3 @@' } : { op, text: 'test ' + i },
  );
test('split layout keeps every original row and pads replacement groups', () => {
  const input = patch(' --+++ @++ -- '),
    rows = layoutPatch(input, true);
  assert.equal(rows.length, 12);
  assert.equal(rows[1][0].index, 1);
  assert.equal(rows[1][1].index, 3);
  assert.equal(rows[3][0], undefined);
  assert.equal(rows[3][1].index, 5);
  assert.ok(rows[5].every((c) => c.marker));
  assert.equal(
    new Set(
      rows
        .flat()
        .filter(Boolean)
        .map((v) => v.index),
    ).size,
    input.length,
  );
});
test('one shared vertical viewport, two pinned horizontal controls, selectable hunk anchors', () => {
  const html = codeView({ lines: patch('---++@ +++'), range: '@@ -1,3 +1,2 @@' });
  assert.equal(html.match(/class="codearea /g).length, 1);
  assert.equal(html.match(/type="range"/g).length, 2);
  assert.match(html, /data-parts="0,3"/);
  assert.match(html, /aria-label="旧版横向滚动"/);
  assert.match(html, /aria-label="新版横向滚动"/);
  assert.equal(html.match(/data-row="3"/g).length, 2);
});

test('large views mount a bounded slice and retain paired line anchors', () => {
  const { patchPlan, codeView, rowMetrics } = runInNewContext(src + ';({patchPlan,codeView,rowMetrics})', {
    ui: { split: true, page: 'graph' },
    innerHeight: 900,
    real: true,
    compact: () => false,
    diffLines: (f) => f.lines,
    h: String,
    syntax: String,
    ib: () => '',
    btn: () => '',
  });
  const lines = patch('-'.repeat(2400) + '+'.repeat(2600) + '@' + ' '.repeat(300));
  const plan = patchPlan(lines, true);
  assert.equal(plan.byLine[2399], 2399);
  assert.equal(plan.byLine[4799], 2399);
  assert.equal(plan.byLine[4999], 2599);
  assert.equal(plan.starts[1], 2600);
  assert.equal(plan.rows.length, 2901);
  const cells = (codeView({ lines, range: '@@' }).match(/data-row=/g) || []).length;
  assert.ok(cells >= 20 && cells <= 48);
  assert.equal(cells % 2, 0);
  assert.equal(patchPlan(lines, true), plan);
  const dims = rowMetrics(2901, true);
  dims.measure(1500, 1502, [{ offsetHeight: 132 }, {}, { offsetHeight: 44 }, {}], true);
  assert.equal(dims.find(1500 * 22 + 131), 1500);
  assert.equal(dims.top(1502), 1500 * 22 + 176);
  assert.equal(dims.find(9999999), 2900);
});

test('one gutter text node preserves old, new, missing and large line numbers', () => {
  const { patchCell } = runInNewContext(src + ';({patchCell})', { h:String, syntax:String });
  const row = { index:2, a:65536, b:70001, op:' ', text:'alpha' };
  assert.match(patchCell(row,0,1,false), /aria-label="旧行 65536 新行 70001">65536 70001<\/div>/);
  assert.match(patchCell({...row,b:0,op:'-'},0,1,true), /旧行 65536 删除">65536<\/div>/);
  assert.match(patchCell({...row,a:0,op:'+'},1,1,true), /新行 70001 新增">70001<\/div>/);
  assert.doesNotMatch(patchCell(row,1,1,true), /<span>|<i>|旧行/);
});
