// One immutable text buffer plus offsets instead of thousands of strings and row objects.
// Git output is bounded to 6000 lines on the host. File line numbers can be much larger.
function readPatch(raw) {
  let capacity = 1;
  for (let i = raw.indexOf('\n'); i >= 0; i = raw.indexOf('\n', i + 1)) capacity++;
  if (capacity > 65535) throw Error('超出差异行数上限');
  const offsets = new Uint32Array(capacity);
  let oldNo = new Uint16Array(capacity),
    newNo = new Uint16Array(capacity);
  const sections = [0];
  const widths = [0, 0],
    wide = /[\t\u1100-\uffff]/;
  const mayBeWide = wide.test(raw);
  let length = 0,
    plus = 0,
    range = '',
    a = 0,
    b = 0;
  for (let pos = 0; pos < raw.length;) {
    const start = pos;
    const nl = raw.indexOf('\n', start);
    const end = nl < 0 ? raw.length : nl;
    pos = end + 1;
    if (end === start) continue;
    const op = raw[start];
    if (op === '@') {
      const match = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(raw.slice(start, end));
      if (!match) continue;
      a = Number(match[1]);
      b = Number(match[2]);
      if (a + capacity > 65535 && oldNo.BYTES_PER_ELEMENT === 2) oldNo = new Uint32Array(oldNo);
      if (b + capacity > 65535 && newNo.BYTES_PER_ELEMENT === 2) newNo = new Uint32Array(newNo);
      if (!range) {
        range = match[0].split('').join('');
        continue;
      }
      sections.push(length);
    } else if (!range || !' +-\\'.includes(op)) continue;
    offsets[length] = start;
    if (op !== '@' && op !== '\\') {
      let cols = end - start - 1;
      if (mayBeWide && wide.test(raw.slice(start + 1, end))) {
        const text = raw.slice(start + 1, end);
        cols = 0;
        for (const char of text)
          cols += char === '\t' ? 2 - (cols % 2) : char.codePointAt(0) >= 0x1100 ? 2 : 1;
      }
      if (op !== '+') {
        oldNo[length] = a++;
        if (cols > widths[0]) widths[0] = cols;
      } else plus++;
      if (op !== '-') {
        newNo[length] = b++;
        if (cols > widths[1]) widths[1] = cols;
      }
    }
    length++;
  }
  const data = { raw, length, range, offsets, oldNo, newNo, widths, plus, sections };
  if (length >= 512 && raw.length >= 65536) packText(data);
  if (data.raw.length < 65536) data.offsets = new Uint16Array(offsets.subarray(0, length));
  data.cost =
    data.raw.length * 2 +
    sections.length * 8 +
    data.offsets.byteLength +
    oldNo.byteLength +
    newNo.byteLength +
    length * 6 +
    (data.shared?.byteLength || 0);
  return data;
}
// Store repeated line prefixes/suffixes against one literal every 16 lines.
// Each lookup needs at most two slices of that literal, even on a random jump.
function packText(data) {
  const { raw, length, offsets } = data;
  const shared = new Uint16Array(length);
  let saved = 0,
    base = 0,
    baseEnd = 0;
  for (let i = 0; i < length; i++) {
    const start = offsets[i] + 1,
      nl = raw.indexOf('\n', start),
      end = nl < 0 ? raw.length : nl;
    if (!(i & 15)) {
      base = start;
      baseEnd = end;
      continue;
    }
    const max = end - start < baseEnd - base ? end - start : baseEnd - base;
    let pre = 0,
      suf = 0;
    while (pre < max && pre < 255 && raw.charCodeAt(base + pre) === raw.charCodeAt(start + pre)) pre++;
    while (
      suf < max - pre &&
      suf < 255 &&
      raw.charCodeAt(baseEnd - 1 - suf) === raw.charCodeAt(end - 1 - suf)
    )
      suf++;
    shared[i] = (pre << 8) | suf;
    saved += pre + suf;
    if (i === 255 && saved < (end - offsets[0]) / 6) return;
  }
  if (saved < raw.length / 4) return;
  const parts = new Array(length * 3);
  let size = 0;
  for (let i = 0; i < length; i++) {
    const pos = offsets[i],
      nl = raw.indexOf('\n', pos),
      end = nl < 0 ? raw.length : nl;
    const middle = raw.slice(pos + 1 + (shared[i] >> 8), end - (shared[i] & 255));
    parts[i * 3] = raw[pos];
    parts[i * 3 + 1] = middle;
    parts[i * 3 + 2] = '\n';
    offsets[i] = size;
    size += middle.length + 2;
  }
  data.shared = shared;
  data.raw = parts.join('');
}
function patchText(data, index, marker) {
  const { raw, offsets, shared } = data;
  const pos = offsets[index],
    end = raw.indexOf('\n', pos);
  const code = shared?.[index] || 0;
  if (!code) return raw.slice(pos + (marker ? 0 : 1), end < 0 ? raw.length : end);
  const start = offsets[index & ~15] + 1,
    stop = raw.indexOf('\n', start);
  return (
    (marker ? raw[pos] : '') +
    raw.slice(start, start + (code >> 8)) +
    raw.slice(pos + 1, end) +
    raw.slice(stop - (code & 255), stop)
  );
}
function packedPlan(data, split) {
  const { raw, offsets, length, widths } = data;
  if (!split) {
    const rows = { data, length };
    return { rows, starts: data.sections, byLine: null, widths: [Math.max(...widths)] };
  }
  const starts = [0];
  // Zero is reserved for the missing side of an uneven replacement.
  const left = new Uint16Array(length), right = new Uint16Array(length);
  const byLine = new Uint16Array(length);
  let old = 0,
    fresh = 0;
  for (let i = 0; i < length; i++) {
    const op = raw[offsets[i]];
    if (op === '-') {
      byLine[i] = old;
      left[old++] = i + 1;
    } else if (op === '+') {
      byLine[i] = fresh;
      right[fresh++] = i + 1;
    } else {
      const row = old > fresh ? old : fresh;
      if (op === '@') starts.push(row);
      byLine[i] = row;
      left[row] = right[row] = i + 1;
      old = fresh = row + 1;
    }
  }
  const rows = { data, left, right, length: Math.max(old, fresh) };
  return { rows, starts, byLine, widths };
}
function rowItem(rows, i, side) {
  if (!rows.data) return rows[i][side];
  const index = rows.left ? (side ? rows.right : rows.left)[i] - 1 : i;
  if (index < 0) return;
  const { raw, offsets, oldNo, newNo } = rows.data;
  const pos = offsets[index],
    op = raw[pos],
    marker = op === '@' || op === '\\';
  return {
    index,
    op: marker ? ' ' : op,
    marker,
    text: patchText(rows.data, index, marker),
    a: oldNo[index] || null,
    b: newNo[index] || null,
  };
}
function rowAnchor(rows, i) {
  if (!rows.data) return (rows[i][0] || rows[i][1]).index;
  return rows.left ? (rows.left[i] || rows.right[i]) - 1 : i;
}
/*__DIFF_PANEL__*/
// Keep Git line identities across unified, split and wrapped views.
const layouts = new WeakMap();
function layoutPatch(lines, split) {
  const rows = [];
  const identify = (l, index) =>
    l.index === index ? l : { a: l.a, b: l.b, op: l.op, text: l.text, marker: l.marker, index };
  for (let i = 0; i < lines.length;) {
    const l = lines[i];
    if (!split || l.marker || l.op === ' ') {
      const item = identify(l, i++);
      rows.push(split ? [item, item] : [item]);
      continue;
    }
    // Fill both halves in place without allocating temporary replacement arrays.
    let old = rows.length,
      fresh = old;
    while (i < lines.length && !lines[i].marker && lines[i].op !== ' ') {
      const side = lines[i].op === '-' ? 0 : 1;
      const at = side ? fresh++ : old++;
      if (at === rows.length) rows.push([undefined, undefined]);
      rows[at][side] = identify(lines[i], i++);
    }
  }
  return rows;
}
function patchPlan(lines, split) {
  let plans = layouts.get(lines);
  if (!plans) layouts.set(lines, (plans = []));
  if (plans[+split]) return plans[+split];
  if (lines.offsets) return (plans[+split] = packedPlan(lines, split));
  const rows = layoutPatch(lines, split),
    starts = [0],
    byLine = new Int32Array(lines.length);
  const widths = [0, 0],
    wide = /[\t\u1100-\uffff]/;
  for (let i = 0; i < rows.length; i++) {
    const pair = rows[i];
    if (pair[0]?.marker && pair[0].text.startsWith('@@ ')) starts.push(i);
    for (let j = 0; j < pair.length; j++) {
      const item = pair[j];
      if (!item) continue;
      byLine[item.index] = i;
      if (item.marker) continue;
      // The widest line need not be in the rendered slice. Count CJK and tab stops.
      const text = item.text;
      let columns = text.length;
      if (wide.test(text)) {
        columns = 0;
        for (const c of text) columns += c === '\t' ? 2 - (columns % 2) : c.codePointAt(0) >= 0x1100 ? 2 : 1;
      }
      if (columns > widths[j]) widths[j] = columns;
    }
  }
  return (plans[+split] = { rows, starts, byLine, widths });
}
const rowHeight = 22;
function locate(v, locations) {
  let i = 0,
    hi = locations.length;
  while (i + 1 < hi) {
    const mid = (i + hi) >> 1;
    if (locations[mid] <= v) i = mid;
    else hi = mid;
  }
  return i;
}
// One text node for the gutter. Keep both numbers aligned in unified mode,
// while leaving large original line numbers intact.
function gutterText(l, side, split) {
  if (split) return String((side ? l.b : l.a) || '');
  return String(l.a || '') + ' ' + String(l.b || '').padStart(5);
}
function patchCell(l, side, i, split, run) {
  const count = run?.length || 1;
  const meta = ' data-row="' + i + '"' + (count > 1
    ? ' style="height:' + count * rowHeight + 'px"'
    : l ? ' data-line="' + l.index + '"' : '');
  if (!l) return '<div class="line blank"' + meta + '></div>';
  if (l.marker) return '<div class="hunk"' + meta + '>' + h(l.text) + '</div>';
  const added = l.op === '+', removed = l.op === '-';
  const last = run?.at(-1);
  const label = (l.a && side !== 1 ? '旧行 ' + l.a + (last ? ' 至 ' + last.a : '') : '') +
    (l.b && (!split || side === 1) ? ' 新行 ' + l.b + (last ? ' 至 ' + last.b : '') : '') +
    (added ? ' 新增' : removed ? ' 删除' : '');
  const signs = run && (added || removed)
    ? ' data-signs="' + Array(count).fill(added ? '+' : '−').join('&#10;') + '"' : '';
  const numbers = run ? run.map(row => gutterText(row, side, split)).join('\n') : gutterText(l, side, split);
  const code = run ? h(run.map(row => row.text).join('\n')) : syntax(l.text);
  return '<div class="line ' + (added ? 'added' : removed ? 'removed' : '') + '"' + meta +
    '><div class="numbers" role="img" aria-label="' + label + '"' + signs + '>' +
    numbers + '</div><code>' + code + '</code></div>';
}
// A fixed-height run has one sticky gutter and one selectable text node.
// Keep hunk headers, very long lines and wrapped row pairs independent.
function fixedRows({ rows, start, end, split }, side) {
  let out = '', i = start;
  let item = rowItem(rows, i, side);
  while (i < end) {
    const first = item, from = i;
    let run;
    item = ++i < end ? rowItem(rows, i, side) : undefined;
    if (!first || (!first.marker && first.text.length <= 2000)) {
      while (i < end && i - from < 24 && first?.op === item?.op &&
             (!item || (!item.marker && item.text.length <= 2000))) {
        (run ??= [first]).push(item);
        item = ++i < end ? rowItem(rows, i, side) : undefined;
      }
    }
    out += patchCell(first, side, from, split, run);
  }
  return out;
}
function sliceRows(model, side) {
  const { start, end, rows, split, wrapped } = model;
  if (model.virtual && !wrapped && typeof nativeSyntax !== 'undefined' && nativeSyntax)
    return fixedRows(model, side);
  let out = '';
  for (let i = start; i < end; i++) {
    out += patchCell(rowItem(rows, i, side), side, i, split);
    if (split && wrapped) out += patchCell(rowItem(rows, i, 1), 1, i, true);
  }
  return out;
}
let nextPatch;
function codeView(f, previous) {
  if (real && !f.lines) return patchBody(f);
  const split = ui.split && !compact(),
    lines = diffLines(f),
    wrapped = !!ui.wrap;
  const range = real
    ? f.range
    : '@@ -' +
      (f.before == null ? 0 : 1) +
      ',' +
      lines.filter((l) => l.a).length +
      ' +' +
      (f.after == null ? 0 : 1) +
      ',' +
      lines.filter((l) => l.b).length +
      ' @@';
  const plan = patchPlan(lines, split);
  const { rows, starts, widths } = plan;
  // Avoid building a full-page slice in a short inspector. paint() corrects
  // the estimate for user-resized panels and measures wrapped lines in pairs.
  const height = typeof innerHeight === 'number' ? innerHeight : 900;
  const docked = ui.page === 'graph' && !ui.expanded && !ui.focusCode;
  const viewport = docked ? Math.min(520, Math.max(265, height * 0.35)) - 118 : height - 110;
  const count = Math.max(8, Math.ceil(viewport / rowHeight) + 3);
  const virtual = rows.length > count;
  // Map the original Git line before mounting, even when the new side
  // maps to a much earlier row. Avoid drawing row zero just to discard it.
  const line = previous?.anchor;
  const target = !wrapped && virtual && line != null && line < lines.length
    ? (plan.byLine ? plan.byLine[line] : line) : 0;
  const start = Math.max(0, Math.min(target, rows.length - count) - 5);
  const end = Math.min(rows.length, target + count);
  const model = (nextPatch = { ...plan, wrapped, split, start, end, target, range, virtual });
  const sides = split ? ['旧版', '新版'] : ['代码'];
  const content = wrapped
    ? sliceRows(model, 0)
    : sides
        .map(
          (label, side) =>
            '<div class="half" tabindex="0" role="region" aria-label="' +
            label +
            '内容"><div class="codeLines"' +
            (virtual ? ' style="--code-width:' + widths[side] + 'ch"' : '') +
            '>' +
            sliceRows(model, side) +
            '</div></div>',
        )
        .join('');
  const rails = wrapped
    ? ''
    : '<div class="diffRails" hidden>' +
      sides
        .map(
          (label) =>
            '<div class="rail"><input type="range" min="0" max="0" value="0" step="1" aria-label="' +
            label +
            '横向滚动"></div>',
        )
        .join('') +
      '</div>';
  const pager =
    starts.length > 1
      ? ib('upChunk', 'ChevronUp', '上一处差异') +
        '<span class="part"></span>' +
        ib('downChunk', 'ChevronDown', '下一处差异')
      : '';
  return (
    '<div class="patchTools"><span class="patchRange truncate">' +
    h(range) +
    '</span><span class="spacer"></span>' +
    '<span class="position"></span>' +
    pager +
    btn('wrap', '自动换行', 'wrapBtn ' + (wrapped ? 'on' : ''), '', 'aria-pressed="' + wrapped + '"') +
    '</div>' +
    '<div class="codearea ' +
    (split ? 'split ' : '') +
    (wrapped ? 'wrapped ' : '') +
    (virtual ? 'virtual' : '') +
    '" data-parts="' +
    starts.join(',') +
    '" tabindex="0" role="region" aria-label="代码差异">' +
    '<div class="codeLines" style="padding-top:' + start * rowHeight + 'px;padding-bottom:' +
    (rows.length - end) * rowHeight +
    'px">' +
    content +
    '</div></div>' +
    rails
  );
}

// Offscreen rows start at one line. Wrapped heights are measured in pairs, then the
// leading row's screen position is restored when the estimate above it changes.
function rowMetrics(n, wrapped) {
  const heights = wrapped ? new Uint32Array(n).fill(rowHeight) : null;
  const offsets = wrapped ? Uint32Array.from({ length: n + 1 }, (_, i) => i * rowHeight) : null;
  return {
    top: (i) => (offsets ? offsets[i] : i * rowHeight),
    find: (y) => Math.min(n - 1, Math.max(0, offsets ? locate(y, offsets) : Math.floor(y / rowHeight))),
    measure(start, end, children, split) {
      if (!wrapped) return;
      let first = end;
      for (let i = start; i < end; i++) {
        const height = children[(i - start) * (split ? 2 : 1)].offsetHeight;
        if (height && heights[i] !== height) {
          heights[i] = height;
          first = Math.min(first, i);
        }
      }
      if (first < end) for (let i = first; i < n; i++) offsets[i + 1] = offsets[i] + heights[i];
    },
  };
}
let stopPatchObserver = () => {};
function bindPatch() {
  stopPatchObserver();
  stopPatchObserver = () => {};
  const area = $('.codearea'),
    model = nextPatch;
  nextPatch = null;
  if (!area || !model || !area.clientWidth) return;
  const { rows, starts, wrapped, split, byLine, range, virtual } = model,
    n = rows.length;
  if (!n) return;
  const box = area.firstElementChild,
    halves = [...box.querySelectorAll('.half')];
  const tools = $('.patchTools'),
    rails = $('.diffRails'),
    sliders = $$('.rail input');
  const badge = tools.querySelector('.position'),
    counter = tools.querySelector('.part');
  const prev = tools.querySelector('[data-do=upChunk]'),
    next = tools.querySelector('[data-do=downChunk]');
  const label = tools.querySelector('.patchRange');
  const anchorRow = (line) =>
    line == null ? undefined : byLine ? byLine[line] : line < n ? line : undefined;
  let metrics = rowMetrics(n, wrapped),
    lastPart = -1,
    oldWidth = 0,
    oldHeight = 0;
  if (model.target) area.scrollTop = model.target * rowHeight;
  let clearColors;
  function paint(first, last, resize) {
    const change =
      virtual && ((model.start > 0 && first < model.start + 3) || (model.end < n && last >= model.end - 2));
    if (!change && !resize) return;
    const y = area.scrollTop - metrics.top(first);
    if (change) {
      clearColors?.();
      // Keep more rows in the direction of travel. A large jump needs
      // only a small margin on either side of its destination.
      const forward = first > model.start + 2;
      const jump = first >= model.end || last < model.start;
      const margin = jump && !wrapped ? 3 : 5;
      model.start = Math.max(0, first - (forward || jump ? margin : 10));
      model.end = Math.min(n, last + (forward && !jump ? 11 : margin + 1));
      if (wrapped) writeHTML(box, sliceRows(model, 0));
      else
        halves.forEach((pane, j) => {
          writeHTML(pane.firstElementChild, sliceRows(model, j));
        });
      clearColors = colorViewport(box);
    }
    metrics.measure(model.start, model.end, box.children, split);
    box.style.paddingTop = metrics.top(model.start) + 'px';
    box.style.paddingBottom = metrics.top(n) - metrics.top(model.end) + 'px';
    if (wrapped) area.scrollTop = metrics.top(first) + y;
  }
  function update(resize = false) {
    let top = area.scrollTop;
    const height = area.clientHeight;
    let first = metrics.find(top), last = metrics.find(top + height - 1);
    paint(first, last, resize);
    // Fixed-height row replacement keeps the exact scroll range. Avoid
    // forcing synchronous layout after every virtual slice replacement.
    if (wrapped || resize) {
      top = area.scrollTop;
      first = metrics.find(top);
      last = metrics.find(top + area.clientHeight - 1);
    }
    const text = first + 1 + '–' + (last + 1) + ' / ' + n;
    if (badge.textContent !== text) badge.textContent = text;
    if (resize || area.hasAttribute('data-rest')) area.updateRail?.();
    // Preserve the new side's identity on unified → split → unified round trips.
    if (anchorRow(area.anchor) !== first) area.anchor = rowAnchor(rows, first);
    area.lineOffset = top - metrics.top(first);
    if (starts.length < 2) return;
    const pinned = area.pinnedPart;
    if (pinned && Math.abs(top - pinned.y) > 1) area.pinnedPart = null;
    const index = area.pinnedPart?.index ?? locate(first !== 0 && last === n - 1 ? last : first, starts);
    if (index === lastPart) return;
    lastPart = index;
    counter.textContent = index + 1 + ' / ' + starts.length;
    prev.disabled = index === 0;
    next.disabled = index === starts.length - 1;
    prev.dataset.target = starts[index - 1] ?? 0;
    next.dataset.target = starts[index + 1] ?? 0;
    label.textContent = index ? rowItem(rows, starts[index], 0).text.split(' @@')[0] + ' @@' : range;
  }
  area.restoreLine = (line, y, offset) => {
    const i = anchorRow(line);
    if (i != null) area.anchor = line;
    area.scrollTop =
      i == null ? y : metrics.top(i) + Math.min(offset, metrics.top(i + 1) - metrics.top(i) - 1);
    update();
  };
  area.jump = (i) => {
    area.scrollTop = metrics.top(i);
    area.pinnedPart = { index: locate(i, starts), y: area.scrollTop };
    update();
    if (area.pinnedPart) area.pinnedPart.y = area.scrollTop;
  };
  function size() {
    const width = area.clientWidth, height = area.clientHeight;
    if (!width || (width === oldWidth && height === oldHeight)) return;
    if (wrapped && oldWidth && oldWidth !== width) {
      const row = metrics.find(area.scrollTop);
      metrics = rowMetrics(n, true);
      area.scrollTop = metrics.top(row);
    }
    oldWidth = width;
    oldHeight = height;
    if (rails) {
      const dims = halves.map((pane) => [pane.clientWidth, pane.scrollWidth, pane.scrollLeft]);
      let any = false;
      dims.forEach(([w, full, x], j) => {
        const max = Math.max(0, full - w),
          slider = sliders[j];
        halves[j].toggleAttribute('data-pan',max>0);
        slider.max = String(max);
        slider.value = String(x);
        slider.disabled = !max;
        any ||= !!max;
        slider.style.setProperty(
          '--thumb-size',
          Math.max(36, Math.floor(((w - 12) * w) / Math.max(1, full))) + 'px',
        );
      });
      rails.hidden = !any;
    }
    update(true);
  }
  halves.forEach((pane, j) => {
    const slider = sliders[j];
    function sync() {
      slider.value = String(pane.scrollLeft);
      slider.setAttribute(
        'aria-valuetext',
        Math.round((pane.scrollLeft / Math.max(1, +slider.max)) * 100) + '%',
      );
    }
    slider.addEventListener('input', () => {
      pane.scrollLeft = Number(slider.value);
      sync();
    });
    pane.addEventListener('scroll', sync, { passive: true });
  });
  area.addEventListener('scroll', () => update(), { passive: true });
  const observer = new ResizeObserver(size);
  observer.observe(area);
  const desktop = virtual && typeof graphConnection !== 'undefined' ? graphConnection : undefined;
  const releaseColumns = desktop?.parkColumns?.(halves);
  stopPatchObserver = () => {
    observer.disconnect();
    desktop?.codeScroller?.release?.();
    releaseColumns?.();
    clearColors?.();
  };
  size();
  clearColors ??= colorViewport(box);
  if (!wrapped) desktop?.codeScroller?.bind?.(area);
}
function jumpChunk(button) {
  $('.codearea')?.jump?.(+button.dataset.target);
}
