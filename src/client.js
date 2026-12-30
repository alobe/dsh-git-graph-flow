window.__ModuleLoader__.load({
  id:'dsh-git-graph-flow',
  factory(require){
    const React=require('react');
    const html=/*__HTML__*/'';
    /*__DESKTOP__*/
    const id='git-graph-flow';
    const storageKey='dsh-git-graph-flow.repositories.v1';
    function storedRepos(){
      try{return JSON.parse(localStorage.getItem(storageKey))||{}}catch{return {}}
    }
    async function decodePreview(body, data) {
      if ((body.action === 'open'||body.action==='selectRepo') && data?.firstFiles) {
        data.firstFiles = await decodePreview({action:'files'},data.firstFiles);
        return data;
      }
      const patch = body.action === 'files' ? data?.preview : data;
      if (!patch?.gzip) return data;
      let compressed;
      if (Uint8Array.fromBase64) compressed = Uint8Array.fromBase64(patch.gzip);
      else {
        const bytes = atob(patch.gzip);
        compressed = new Uint8Array(bytes.length);
        for (let i = 0; i < bytes.length; i++) compressed[i] = bytes.charCodeAt(i);
      }
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
      const raw = await new Response(stream).text();
      return body.action === 'files' ? { ...data, preview: { raw } } : { raw };
    }
    function GraphIcon(){
      return React.createElement('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8},
        React.createElement('path',{d:'M6 8v8m0 0c0-7 12-3 12-8'}),
        ...[[6,5],[18,5],[6,19]].map(([cx,cy])=>React.createElement('circle',{key:cx+'-'+cy,cx,cy,r:2.7})));
    }
    // DSH retains the outer React tab. Park its view, with a short grace
    // period so a quick tab switch neither reloads Git nor rebuilds the panel.
    function Panel(props){
      const {tab}=props.useTabInfo();
      const state=React.useRef({port:null,generation:0,active:tab.visible!==false}).current;
      const [parked,setParked]=React.useState(tab.visible===false);
      const native=canMountPanel();
      const host=React.useRef(null);
      function disconnect(){
        state.dispose?.();
        state.dispose=null;
        state.port?.close();
        state.port=null;
        state.reads?.abort();
        state.reads=null;
      }
      React.useEffect(()=>()=>disconnect(),[]);
      React.useEffect(()=>{
        let timer;
        function sync(){
          clearTimeout(timer);
          const generation=++state.generation;
          state.active=tab.visible!==false&&!document.hidden;
          state.port?.postMessage({visible:state.active});
          if(state.active)setParked(false);
          else timer=setTimeout(()=>state.port?.postMessage({park:generation}),15000);
        }
        document.addEventListener('visibilitychange',sync);
        sync();
        return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',sync)};
      },[tab.visible]);
      function connect(event){
        disconnect();
        const {port1,port2}=new MessageChannel();
        const reads=state.reads=new AbortController();
        state.port=port1;
        // The local component can use the response directly. Keep the private
        // channel for lifecycle messages and for all sandboxed iframe requests.
        async function request(body){
          if(state.port!==port1)throw Error('视图已关闭');
          if(body.action==='copyText'){
            await navigator.clipboard.writeText(body.value);
            return true;
          }
          if(body.action==='saveRepos'){
            try{localStorage.setItem(storageKey,JSON.stringify(body.value));return true}catch{return false}
          }
          const read=['open','snapshot','list','files','check','patch','selectRepo','catalog','summary','scan'].includes(body.action);
          const compressed=(body.action==='patch'||((body.action==='files'||body.action==='open'||body.action==='selectRepo')&&body.withPreview))&&
            typeof DecompressionStream==='function'&&typeof atob==='function';
          const response=await fetch('api/git-graph-flow',{method:'POST',cache:'no-store',
            signal:read?reads.signal:undefined,
            headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,session:props.sessionId,patchEncoding:compressed?'gzip':undefined})});
          if(!response.headers.get('content-type')?.includes('json'))throw Error('DSH 没有返回插件数据，HTTP '+response.status+'。请检查插件是否已经加载。');
          const reply=await response.json();
          if(state.port!==port1)throw Error('视图已关闭');
          if(reply.error)throw Error(reply.error);
          if(!compressed)return reply.data;
          const data=await decodePreview(body,reply.data);
          if(state.port!==port1)throw Error('视图已关闭');
          return data;
        }
        port1.onmessage=async({data:{ticket,body,parkedAt,view}})=>{
          if(state.port!==port1)return;
          if(parkedAt!==undefined){
            if(!state.active&&state.generation===parkedAt){
              state.saved={session:props.sessionId,view};
              disconnect();
              setParked(true);
            }
            return;
          }
          try{
            const data=await request(body);
            if(state.port===port1)port1.postMessage({ticket,data});
          }catch(e){if(state.port===port1)port1.postMessage({ticket,error:e.message})}
        };
        const resume=state.saved?.session===props.sessionId?state.saved?.view:undefined;
        state.saved=null;
        const initial={ready:id,repositoryPrefs:storedRepos(),visible:state.active,hasView:!!resume,dark:document.documentElement.matches('[data-theme=dark],.dark')};
        if(native)state.dispose=mountPanel(host.current,{port:port2,initial,request,signal:reads.signal});
        else event.currentTarget.contentWindow.postMessage(initial,'*',[port2]);
        if(resume)port1.postMessage({resume});
      }
      (React.useLayoutEffect||React.useEffect)(()=>{
        if(!native||parked||!host.current)return;
        connect();
        return disconnect;
      },[parked,props.sessionId]);
      if(parked)return null;
      if(native)return React.createElement('div',{ref:host,role:'region','aria-label':'Git Graph',
        style:{display:'block',width:'100%',height:'100%',minWidth:0,minHeight:0,flex:1}});
      return React.createElement('iframe',{title:'Git Graph',srcDoc:html,sandbox:'allow-scripts',onLoad:connect,
        style:{width:'100%',height:'100%',minWidth:0,minHeight:0,display:'block',border:0,flex:1}});
    }
    return {apply(ctx){
      ctx.inject(['slots','sidebarRightTabs'],scope=>{
        scope.effect(()=>scope.sidebarRightTabs.register({
          id,kind:id,priority:'extension',title:()=>'Git Graph',keepMounted:true,
          guide:[{id:'graph',order:28,title:()=>'Git Graph',description:()=>'查看提交图谱、文件差异与 Git Flow',icon:GraphIcon}]
        }),'Git Graph · sidebar');
        scope.slots.inject('sidebar.right.pane.tab',()=>scope.slots.register({name:'sidebar.right.pane.tab',key:id},Panel));
      });
    }};
  }
});
