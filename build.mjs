import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const read = (file) => readFileSync(new URL('src/' + file, import.meta.url), 'utf8');
const shell = read('shell.html');
const styles = (real) => read('style.css') + read('diff.css') + (real ? read('live.css') + read('repos.css') : '');
const scripts = (real) =>
  [
    read('icons.js'),
    read(real ? 'live.js' : 'sample.js'),
    real ? read('repos.js') : '',
    read('view.js'),
    read('diff.js'),
    read(real ? 'commands.js' : 'demo.js'),
    read('actions.js'),
  ].join('\n');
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
const desktop = read('desktop.js')
  .replace("/*__PANEL_CSS__*/''", () => JSON.stringify(paneCSS))
  .replace("/*__SHELL__*/''", () => JSON.stringify(shell.split('<body>')[1].split('<script>')[0].trim()))
  .replace('/*__PANEL_CODE__*/', () => scripts(true));
mkdirSync(new URL('lib/', import.meta.url), { recursive: true });
writeFileSync(new URL('index.html', import.meta.url), build(false));
writeFileSync(
  new URL('lib/client.js', import.meta.url),
  read('client.js')
    .replace("/*__HTML__*/''", () => JSON.stringify(build(true)))
    .replace('/*__DESKTOP__*/', () => desktop),
);
