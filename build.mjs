import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const read = (file) => readFileSync(new URL('src/' + file, import.meta.url), 'utf8');
const shell = read('shell.html');
const styles = (real) => read('style.css') + read('diff.css') + (real ? read('live.css') + read('repos.css') : '');
// Compile the stateless parser and icon table once per DSH window.
// Keep layout caches, selection and every repository value inside runPanel.
const diff = read('diff.js');
const [parser, panel] = diff.split('/*__DIFF_PANEL__*/');
if (!panel) throw Error('Missing diff panel boundary');
const scripts = (real, native = false) =>
  [
    native ? '' : read('icons.js'),
    read(real ? 'live.js' : 'sample.js'),
    real ? read('repos.js') : '',
    read('view.js'),
    native ? panel : diff,
    read(real ? 'commands.js' : 'demo.js'),
    read('actions.js'),
  ].filter(Boolean).join('\n');
function build(real) {
  return shell
    .replace('/*css*/', () => styles(real))
    .replace('/*js*/', () =>
      [
        'const real=' + real + ';',
        'const writeHTML=(node,markup)=>{node.innerHTML=markup},replaceHTML=(node,markup)=>{node.outerHTML=markup};',
        scripts(real),
      ].join('\n'),
    );
}
// A DSH pane is sized by its splitter. Resolve the same breakpoints against the
// pane container, leaving pointer queries and the Diff's own containers intact.
const paneCSS =
  styles(true)
    .replace(/:root|\bbody\b/g, '.ggSurface')
    .replace(/@media\s*\(max-width/g, '@container gitgraph (max-width')
    .replace(/(\d)d?v([hw])\b/g, '$1cq$2') + read('desktop.css');
const component = read('desktop.js')
  .replace("/*__PANEL_CSS__*/''", () => JSON.stringify(paneCSS))
  .replace("/*__SHELL__*/''", () => JSON.stringify(shell.split('<body>')[1].split('<script>')[0].trim()))
  .replace('/*__PANEL_CODE__*/', () => scripts(true, true));
const desktop = [read('icons.js'), parser, component].join('\n');
mkdirSync(new URL('lib/', import.meta.url), { recursive: true });
writeFileSync(new URL('index.html', import.meta.url), build(false));
writeFileSync(
  new URL('lib/client.js', import.meta.url),
  read('client.js')
    .replace("/*__HTML__*/''", () => JSON.stringify(build(true)))
    .replace('/*__DESKTOP__*/', () => desktop),
);
