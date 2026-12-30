import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apply } from '../host/index.js';
import { readFileSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';

test('uses owner-scoped DSH fetch routes and chooses workspace by the active session', async () => {
  let route;
  const host = {
    workspaceRegistry: { list: () => [{ id: 'r', path: '/fixture', title: 'App', sessionIds: ['s'] }] },
    effect: (f) => f(),
    connection: { fetch: { register: (r) => (route = r) } },
  };
  apply({ inject: (deps, f) => f(host) });
  assert.equal(route.path, '/api/git-graph-flow');
  assert.deepEqual(route.methods, ['POST']);
  const request = (type) =>
    route.fetch(
      new Request('http://localhost' + route.path, {
        method: 'POST',
        headers: { 'content-type': type },
        body: JSON.stringify({ action: 'list', session: 's' }),
      }),
    );
  assert.equal((await request('text/plain')).status, 415);
  const response = await request('application/json');
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal((await response.json()).data[0].active, true);
});

test('the distributable client mounts one sidebar entry, excludes mock data and custom hotkeys', () => {
  const code = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');
  let plugin, tab, body;
  runInNewContext(code, { window: { __ModuleLoader__: { load: (m) => (plugin = m) } } });
  assert.equal(plugin.id, 'dsh-git-graph-flow');
  const React = {
    createElement: (type, props) => ({ type, props }),
    useRef: (value) => ({ current: value }),
    useState: (value) => [value, () => {}],
    useEffect: () => {},
  };
  const ctx = {
    inject: (deps, f) => f(ctx),
    effect: (f) => f(),
    sidebarRightTabs: { register: (def) => (tab = def) },
    slots: {
      inject: (key, f) => f(),
      register: (options, component) => {
        assert.equal(options.key, tab.id);
        body = component;
      },
    },
  };
  plugin.factory(() => React).apply(ctx);
  assert.equal(tab.keepMounted, true);
  const frame = body({ useTabInfo: () => ({ tab: { visible: true } }) });
  assert.equal(frame.props.sandbox, 'allow-scripts');
  assert.doesNotMatch(frame.props.srcDoc, /orbit-web|makeHistory\(|keydown|keyup|快捷键/);
  new Script(frame.props.srcDoc.match(/<script>([\s\S]+)<\/script>/)[1]);
});

test('hidden panels reject stale park replies, release the frame and restore state only to its session', async () => {
  let plugin, Panel, ref, parked, visibility, timer, channel;
  const messages = [];
  const document = {
    hidden: false,
    documentElement: { matches: () => false },
    addEventListener: (e, fn) => (visibility = fn),
    removeEventListener() {},
  };
  const signals = [];
  const env = {
    document,
    window: { __ModuleLoader__: { load: (m) => (plugin = m) } },
    setTimeout(fn, ms) {
      assert.equal(ms, 15000);
      return (timer = fn);
    },
    clearTimeout() {
      timer = null;
    },
    AbortController,
    fetch: async (url, options) => {
      signals.push(options.signal);
      return Response.json({ data: [] });
    },
    MessageChannel: class {
      constructor() {
        channel = this.port1 = {
          postMessage: (m) => messages.push(m),
          close() {
            this.closed = true;
          },
        };
        this.port2 = {};
      }
    },
  };
  runInNewContext(readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), env);
  const React = {
    createElement: (type, props) => props,
    useRef: (initial) => (ref ??= { current: initial }),
    useState: (value) => [(parked ??= value), (change) => (parked = change)],
    useEffect: (callback, deps) => {
      if (deps.length) callback();
    },
  };
  const ctx = {
    inject: (_, f) => f(ctx),
    effect: () => {},
    slots: { inject: (_, f) => f(), register: (_, p) => (Panel = p) },
  };
  plugin.factory(() => React).apply(ctx);
  const render = (sessionId, visible = true) =>
    Panel({ sessionId, useTabInfo: () => ({ tab: { visible } }) });
  const load = (frame) =>
    frame.onLoad({ currentTarget: { contentWindow: { postMessage: (m) => messages.push(m) } } });
  load(render('qa'));
  assert.equal(timer, null);
  document.hidden = true;
  visibility();
  timer();
  const stale = messages.at(-1).park;
  assert.ok(stale);
  document.hidden = false;
  visibility();
  await channel.onmessage({ data: { parkedAt: stale, view: { draft: 'early' } } });
  assert.equal(parked, false);
  assert.ok(!channel.closed);
  for (const action of ['files', 'mutate'])
    await channel.onmessage({ data: { ticket: 7, body: { action } } });
  assert.equal(signals[0].aborted, false);
  assert.equal(signals[1], undefined);
  async function hide() {
    render('qa', false);
    timer();
    const parkedAt = messages.at(-1).park;
    await channel.onmessage({ data: { parkedAt, view: { draft: 'preserve' } } });
    assert.equal(parked, true);
    assert.ok(channel.closed);
    assert.equal(render('qa', false), null);
  }
  await hide();
  assert.equal(signals[0].aborted, true);
  render('qa');
  load(render('qa'));
  assert.equal(messages.at(-1).resume.draft, 'preserve');
  await hide();
  render('other');
  load(render('other'));
  assert.equal(messages.at(-1).hasView, false);
});

test('native sidebar uses scoped sanitized markup and falls back without setHTML', () => {
  const source = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');
  let plugin, Panel;
  const env = {
    window: { __ModuleLoader__: { load: (m) => (plugin = m) } },
    CSS: { supports: () => true },
    document: {
      createElement: () => ({
        attachShadow() {},
        setHTML() {},
        querySelector() {
          return true;
        },
        firstChild: { style: { height: '1px' } },
      }),
    },
  };
  runInNewContext(source, env);
  const React = {
    useRef: (current) => ({ current }),
    useState: (x) => [x, () => {}],
    useEffect: () => {},
    createElement: (type, props) => ({ type, props }),
  };
  const ctx = {
    inject: (_, f) => f(ctx),
    effect: () => {},
    slots: { inject: (_, f) => f(), register: (_, p) => (Panel = p) },
  };
  plugin.factory(() => React).apply(ctx);
  const el = Panel({ useTabInfo: () => ({ tab: { visible: true } }) });
  assert.equal(el.type, 'div');
  assert.equal(el.props['aria-label'], 'Git Graph');
  const script = source.slice(source.indexOf('function runPanel('), source.indexOf('function GraphIcon('));
  assert.match(script, /node\.setHTML\(/);
  assert.doesNotMatch(script, /\.(?:outerHTML|innerHTML)\s*=|\.insertAdjacentHTML|\beval\(/);
  assert.match(source, /@container gitgraph/);
});

test('resting history retains a gutter and applies the first wheel delta exactly once', () => {
  const script = readFileSync(new URL('../src/desktop.js', import.meta.url), 'utf8');
  let timer;
  const listeners = new Map(), sizes = new Map(), attributes = new Set();
  const log = {
    offsetWidth: 611, clientWidth: 600, clientHeight: 300, scrollHeight: 3000,
    scrollTop: 0, isConnected: true, matches: () => false,
    style: { setProperty: (k, value) => sizes.set(k, value) },
    addEventListener: (k, fn) => listeners.set(k, fn),
    removeEventListener: (k, fn) => { if (listeners.get(k) === fn) listeners.delete(k) },
    toggleAttribute: (k, on) => on ? attributes.add(k) : attributes.delete(k),
    hasAttribute: k => attributes.has(k),
    removeAttribute: k => attributes.delete(k),
    getBoundingClientRect: () => ({ right: 611 }),
  };
  const api = runInNewContext(script + '\nhistoryScroller(()=>{})', {
    window: {}, matchMedia: () => ({ matches: false }),
    setTimeout: fn => (timer=fn), clearTimeout: () => {timer=null},
  });
  api.bind(log);
  assert.equal(sizes.get('--track'),'11px');
  assert.equal(sizes.get('--thumb'),'30px');
  listeners.get('focusin')({target:{matches:selector=>selector!==':focus-visible'}});
  assert.ok(attributes.has('data-rest'));
  listeners.get('focusin')({target:{matches:selector=>selector===':focus-visible'}});
  assert.ok(!attributes.has('data-rest'));
  timer();
  let consumed=0;
  const wheel = (deltaY,deltaMode=0,ctrlKey=false) =>
    listeners.get('wheel')?.({deltaY,deltaMode,ctrlKey,cancelable:true,preventDefault:()=>consumed++});
  wheel(42,0,true);
  assert.equal(consumed,0);
  wheel(42);
  assert.equal(log.scrollTop,42);
  assert.equal(consumed,1);
  assert.equal(listeners.has('wheel'),false);
  assert.equal(attributes.has('data-rest'),false);
  timer();
  assert.equal(log.scrollTop,42);
  assert.equal(sizes.get('--pos'),'46px');
  wheel(-1,1);
  assert.equal(log.scrollTop,26);
  timer();
  wheel(1,2);
  assert.equal(log.scrollTop,326);
  timer();
  listeners.get('pointermove')({clientX:608});
  assert.equal(attributes.has('data-rest'),false);
  timer();
  assert.equal(attributes.has('data-rest'),false);
  listeners.get('pointerleave')();
  timer();
  assert.equal(attributes.has('data-rest'),true);
  api.release();
  assert.equal(timer,null);
});

test('coarse pointers retain the platform scroller with no wheel interception', () => {
  const script = readFileSync(new URL('../src/desktop.js', import.meta.url), 'utf8');
  assert.equal(runInNewContext(script + '\nhistoryScroller(()=>{}).bind', {
    matchMedia: () => ({ matches:true })
  }), undefined);
});

test('the first press on a resting graph thumb can drag without a prior hover', () => {
  const script = readFileSync(new URL('../src/desktop.js', import.meta.url), 'utf8');
  let parked = false, captured, consumed = false;
  const handlers = {};
  const log = {
    offsetWidth:610, clientWidth:600, clientHeight:300, scrollHeight:3000,
    scrollTop:0, isConnected:true, matches:()=>false, style:{setProperty(){}},
    addEventListener:(k,fn)=>handlers[k]=fn, removeEventListener:k=>delete handlers[k],
    toggleAttribute:()=>{parked=true}, removeAttribute:()=>{parked=false},
    hasAttribute:()=>parked, getBoundingClientRect:()=>({right:610,top:20}),
    setPointerCapture:id=>{captured=id},
  };
  const api=runInNewContext(script+'\nhistoryScroller(()=>{})',{
    window:{},matchMedia:()=>({matches:false}),clearTimeout(){},setTimeout(){}
  });
  api.bind(log);
  handlers.pointerdown({button:0,pointerId:1,clientX:605,clientY:32,preventDefault(){consumed=true}});
  assert.ok(consumed);
  assert.equal(captured,1);
  handlers.pointermove({pointerId:1,clientX:605,clientY:102});
  assert.equal(log.scrollTop,700);
  handlers.lostpointercapture();
  handlers.pointermove({pointerId:1,clientX:500,clientY:115});
  assert.equal(log.scrollTop,700);
  api.release();
});

test('a window reuses its parsed panel styles without retaining prior scopes', () => {
  const code = readFileSync(new URL('../src/desktop.js', import.meta.url), 'utf8');
  let parses=0;
  const apply = runInNewContext(code+'\napplyPanelStyle',{
    CSSStyleSheet:class {replaceSync(){parses++}}
  });
  const mount = () => ({adoptedStyleSheets:[],replaceChildren(...nodes){this.nodes=nodes}});
  const first=mount(), second=mount();
  apply(first, 'first');
  apply(second, 'second');
  assert.equal(parses,1);
  assert.equal(first.adoptedStyleSheets[0],second.adoptedStyleSheets[0]);
  assert.deepEqual(second.nodes,['second']);
});

test('idle horizontal layers preserve vertical wheels, first pan, peer position and disposal', () => {
  const src = readFileSync(new URL('../src/desktop.js', import.meta.url),'utf8');
  let timer;
  const install = runInNewContext(src+'\nparkColumns',{
    matchMedia:()=>({matches:false}), setTimeout:fn=>(timer=fn), clearTimeout:()=>{timer=null}
  });
  function column(){
    const attrs=new Set(['data-pan']), events=new Map();
    return {
      attrs, events, matches:()=>false, scrollLeft:100, clientWidth:300,
      addEventListener:(key,fn)=>events.set(key,fn), removeEventListener:key=>events.delete(key),
      toggleAttribute:key=>attrs.add(key), removeAttribute:key=>attrs.delete(key), hasAttribute:key=>attrs.has(key)
    };
  }
  const left=column(), right=column(), cleanup=install([left,right]);
  let prevented=0;
  const wheel=(deltaX,deltaY,extra={})=>right.events.get('wheel')?.({
    deltaX,deltaY,cancelable:true,...extra,preventDefault:()=>prevented++
  });
  wheel(1,30);
  wheel(5,0,{ctrlKey:true});
  assert.equal(prevented,0);
  wheel(35,0);
  assert.equal(prevented,1);
  assert.equal(right.scrollLeft,135);
  assert.equal(left.scrollLeft,100);
  assert.ok(!right.events.has('wheel'));
  assert.ok(left.attrs.has('data-rest'));
  right.events.get('scroll')();
  timer();
  assert.ok(right.attrs.has('data-rest'));
  wheel(0,-2,{shiftKey:true,deltaMode:1});
  assert.equal(right.scrollLeft,103);
  timer();
  wheel(1,0,{deltaMode:2,cancelable:false});
  assert.equal(right.scrollLeft,403);
  assert.equal(prevented,2);
  cleanup();
  assert.equal(timer,null);
  assert.equal(right.events.size+left.events.size,0);
});
