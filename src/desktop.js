// DSH loads this code as a normal, local sidebar component. Only the compiled plugin
// supplies markup. Git values stay escaped text and all DOM writes go through setHTML.
const panelCSS=/*__PANEL_CSS__*/'';
const shell=/*__SHELL__*/'';
const insertion={sanitizer:{removeElements:['a','iframe','object','embed','link','style','base','form','meta','img','video','audio','source']}};
let supported;
function canMountPanel(){
 if(supported!==undefined)return supported;
 try{
   const el=document.createElement('div');
   if(!el.attachShadow||!el.setHTML||!CSS.supports('container-type','size'))return supported=false;
   el.setHTML('<button data-do="test" style="height:1px"><svg><path d="M0 0"/></svg></button><input type="range"><dialog></dialog>',insertion);
   return supported=!!(el.querySelector('button[data-do] path')&&el.querySelector('input[type=range]')&&el.querySelector('dialog')&&el.firstChild.style.height);
 }catch{return supported=false}
}
// Large native scroll areas retain offscreen raster tiles. Paint the resting
// graph into its parent. Keep the actual scrollTop, hit targets and gutter.
function historyScroller(listen, delay = 1600) {
  if (matchMedia('(pointer:coarse)').matches) return {};
  let current, timer;
  function release() {
    clearTimeout(timer);
    current = null;
  }
  function bind(log) {
    release();
    if (!log || !log.clientHeight || log.scrollHeight <= log.clientHeight) return;
    const width = log.offsetWidth - log.clientWidth;
    current = log;
    let drag, atEdge = false;
    function park() {
      if (log !== current || !log.isConnected || drag || atEdge || log.matches(':focus-visible, :has(:focus-visible)')) return;
      const h = log.clientHeight, range = log.scrollHeight - h;
      if (!h || range <= 0) {
        log.removeAttribute('data-rest');
        return;
      }
      const thumb = Math.min(h,Math.max(16,Math.round(h*h/(h+range))));
      const top = Math.max(0,Math.min(log.scrollTop,range));
      log.style.setProperty('--track',width+'px');
      log.style.setProperty('--thumb',thumb+'px');
      log.style.setProperty('--pos',Math.round(top+top*(h-thumb)/range)+'px');
      log.toggleAttribute('data-rest',true);
      log.addEventListener('wheel',firstWheel,{passive:false});
    }
    function idle() {
      if (current !== log) return;
      clearTimeout(timer);
      timer = setTimeout(park,delay);
    }
    function wake() {
      log.removeEventListener('wheel',firstWheel);
      log.removeAttribute('data-rest');
      idle();
    }
    function firstWheel(event) {
      if (event.ctrlKey || event.defaultPrevented || !event.deltaY) return;
      // Chromium chooses the scroll target before dispatch. Simply changing
      // overflow loses the first delta. Consume it once and leave momentum
      // and all subsequent wheel events to native scrolling.
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? log.clientHeight : 1);
      wake();
      if (event.cancelable) {
        event.preventDefault();
        log.scrollTop += delta;
      }
    }
    function edge(next) {
      if (atEdge === next) return;
      atEdge = next;
      if (next) wake();
      else idle();
    }
    // A jump straight onto the parked thumb can start a drag before any
    // hover event. Keep this pointer until release. Native thumb hits do
    // not dispatch pointerdown to a parked DOM target.
    log.addEventListener('pointerdown', e => {
      if(!width || e.button!==0 || !log.hasAttribute('data-rest'))return;
      const rect=log.getBoundingClientRect();
      if(e.clientX < rect.right-width)return;
      const height=log.clientHeight, range=log.scrollHeight-height;
      const travel=height-Math.min(height,Math.max(16,Math.round(height*height/log.scrollHeight)));
      if(range<=0||travel<=0)return;
      const y=e.clientY-rect.top, start=log.scrollTop*travel/range;
      e.preventDefault();
      log.setPointerCapture(e.pointerId);
      wake();
      if(y<start||y>start+height-travel){
        log.scrollTop += y<start ? -height : height;
        return;
      }
      drag={id:e.pointerId,y:e.clientY,top:log.scrollTop,scale:range/travel};
    });
    log.addEventListener('pointermove',e=>{
      if(drag && e.pointerId===drag.id){
        log.scrollTop=drag.top+(e.clientY-drag.y)*drag.scale;
        return;
      }
      edge(e.clientX>=log.getBoundingClientRect().right-width-12);
    },{passive:true});
    log.addEventListener('pointerleave',()=>edge(false));
    // Selecting a commit with the pointer does not scroll the graph.
    // Keep it parked until an actual scroll, thumb hit or keyboard focus.
    log.addEventListener('focusin',event=>{
      if(event.target.matches(':focus-visible'))wake();
    });
    log.addEventListener('focusout',idle);
    log.addEventListener('scrollend',idle);
    log.finishDrag=()=>{if(drag){drag=null;idle()}};
    log.addEventListener('lostpointercapture',log.finishDrag);
    log.updateRail = () => { if (log.hasAttribute('data-rest')) park() };
    park();
  }
  listen(window,'pointerup',() => current?.finishDrag(),true);
  listen(window,'pointercancel',() => current?.finishDrag(),true);
  return {bind,release};
}
// Park extra horizontal scrollers on desktop. A real pan wakes its
// own side for the gesture. The first event may be non-cancelable.
function parkColumns(panes) {
  if (!panes.length || matchMedia('(any-pointer:coarse)').matches) return;
  const cleanup = panes.map(pane => {
    let timer;
    function park() {
      pane.toggleAttribute('data-rest', true);
      pane.addEventListener('wheel', start, {passive:false});
    }
    function idle() {
      if (pane.hasAttribute('data-rest')) return;
      clearTimeout(timer);
      timer = setTimeout(park, 600);
    }
    function start(e) {
      if (e.ctrlKey || e.defaultPrevented || !pane.hasAttribute('data-pan') || pane.matches(':focus-visible')) return;
      const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0);
      if (!dx || (!e.shiftKey && Math.abs(dx) < Math.abs(e.deltaY))) return;
      pane.removeEventListener('wheel', start);
      pane.removeAttribute('data-rest');
      if (e.cancelable) e.preventDefault();
      pane.scrollLeft += dx * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? pane.clientWidth : 1);
      idle();
    }
    pane.addEventListener('scroll', idle, {passive:true});
    park();
    return () => {
      clearTimeout(timer);
      pane.removeEventListener('wheel', start);
      pane.removeEventListener('scroll', idle);
    };
  });
  return () => cleanup.forEach(stop => stop());
}
// One immutable sheet per DSH window. No repository data or panel DOM is shared.
let panelSheet;
function applyPanelStyle(shadow,scope){
 if('adoptedStyleSheets' in shadow && typeof CSSStyleSheet!=='undefined' && typeof CSSStyleSheet.prototype.replaceSync==='function'){
   if(!panelSheet){
     const sheet=new CSSStyleSheet();
     sheet.replaceSync(panelCSS);
     panelSheet=sheet;
   }
   shadow.adoptedStyleSheets=[panelSheet];
   shadow.replaceChildren(scope);
 }else{
   const style=document.createElement('style');
   style.textContent=panelCSS;
   shadow.replaceChildren(style,scope);
 }
}
function mountPanel(host,connection){
 const shadow=host.shadowRoot||host.attachShadow({mode:'open'});
 const scope=document.createElement('div');
 scope.className='ggSurface';
 scope.setHTML(shell,insertion);
 applyPanelStyle(shadow,scope);
 const abort=new AbortController();
 const {signal}=abort;
 const listen=(target,name,handler,options)=>target.addEventListener(name,handler,
    typeof options==='boolean'?{capture:options,signal}:{...options,signal});
 const viewDocument={
   body:scope,documentElement:scope,
   querySelector:selector=>scope.querySelector(selector),
   querySelectorAll:selector=>scope.querySelectorAll(selector),
   createElement:name=>document.createElement(name),
   get activeElement(){return shadow.activeElement},
   get hidden(){return document.hidden},
   addEventListener(name,fn,options){
     if(name!=='visibilitychange')listen(scope,name,fn,options);
     // The owning tab already forwards visibility changes over the port.
   }
 };
 let resized;
 const viewWindow={
   get innerWidth(){return host.clientWidth},
   addEventListener(name,fn){
     if(name==='resize')resized=fn;
     else listen(window,name,fn);
   }
 };
 const observer=new ResizeObserver(()=>{
   if(!host.clientWidth||!host.clientHeight)return;
   resized?.(host.clientWidth,host.clientHeight);
 });
 const lists=historyScroller(listen);
 const code=historyScroller(listen,500);
 connection.bindList=lists.bind;
 connection.codeScroller=code;
 connection.parkColumns=parkColumns;
 const destroy=runPanel(viewDocument,viewWindow,host.clientWidth,host.clientHeight,connection);
 observer.observe(host);
 listen(document,'pointerdown',e=>{if(!e.composedPath().includes(host))destroy.closeMenu()},true);
 return ()=>{
   abort.abort();
   lists.release?.();
   code.release?.();
   observer.disconnect();
   destroy.release();
   connection.port.close();
   shadow.replaceChildren();
 };
}
function runPanel(document,window,innerWidth,innerHeight,graphConnection){
 'use strict';
 const writeHTML=(node,content)=>node.setHTML(content,insertion);
 function replaceHTML(node,content){
   const box=document.createElement('div');
   writeHTML(box,content);
   node.replaceWith(...box.childNodes);
 }
 const real=true;
 /*__PANEL_CODE__*/
 return {closeMenu(){closeMenu();if(snapshot)hideRepositories()},release(){
   hideRepositories();
   clearTimeout(timeout);clearTimeout(tipTimer);clearTimeout(searchTimer);clearTimeout(inspectorTimer);
   if(resizeFrame)cancelAnimationFrame(resizeFrame);
   stopPatchObserver();fileObserver?.disconnect();
   if(dialog.open)dialog.close();
   pending.clear();
 }};
}
