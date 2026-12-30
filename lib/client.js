window.__ModuleLoader__.load({
  id:'dsh-git-graph-flow',
  factory(require){
    const React=require('react');
    const html="<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>提交图谱 · Git Graph for DeepSeek Harness</title>\n<style>:root{\n  font:14px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;\n  --mono:\"SFMono-Regular\",Consolas,\"Liberation Mono\",monospace;\n  --paper:#fff;--text:#242b39;--title:#151d2e;--muted:#59677c;--soft:#606d80;--border:#e1e5ed;\n  --shade:#f7f9fc;--sidebar:#f7f9fc;--hair:#eef1f5;--hover:#f3f6fa;--selected:#eaf2ff;--accent:#3067e8;--accentInk:#205bd9;\n  --badge:#e9edf3;--plus:#0b7749;--minus:#bf303f;--plusBg:#e5f8ed;--minusBg:#ffedee;\n  --kw:#a8327b;--fn:#5e4ace;--str:#127956;--type:#1261ab;--hunk:#f2f6fe;--pop:0 10px 28px #172c5419,0 2px 6px #152d4d0a;\n  --side:clamp(212px,16.2vw,254px);--top:60px;--bottom:29px;--detail:clamp(265px,35vh,520px);--gutter:22px;\n}\n:root[data-theme=\"dark\"]{color-scheme:dark;--paper:#171a21;--text:#d8dfeb;--title:#f4f6fc;--muted:#a4afc1;--soft:#98a6bb;--border:#303641;--shade:#1d212b;--sidebar:#1c2029;--hair:#262b36;--hover:#232a36;--selected:#203256;--accentInk:#90b3ff;--badge:#2c3340;--plus:#5dd8a1;--minus:#ff858e;--plusBg:#14372d;--minusBg:#41232a;--kw:#f590cf;--fn:#bfafff;--str:#70d9ad;--type:#7fc5fa;--hunk:#1b293f;--pop:0 12px 36px #0006}\n*{box-sizing:border-box}\nbody,h1,h2,h3,p,ol,ul{margin:0;padding:0}\nbody,dialog,#menu{background:var(--paper);color:var(--text)}\nbody{font-size:13px;-webkit-font-smoothing:antialiased}\nbutton,input,textarea,select{font:inherit;color:inherit}\nbutton{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;min-height:28px;padding:0 9px;background:none;border:0;border-radius:6px;cursor:pointer;font-weight:500}\nbutton:hover{background:var(--hover);color:var(--title)}\nbutton:active{background:var(--badge)}\nbutton:disabled{cursor:default;opacity:.48}\n:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\nbutton .icon,svg,.ts,.stat,.badge{flex:none}\nh1,h2,h3,strong,b{font-weight:600;color:var(--title)}\nh1{font-size:18px;letter-spacing:-.45px}\nh2{font-size:16px}\nh3{font-size:13px}\nsmall{color:var(--muted);font-size:12px}\n.spacer{flex:1}\n.truncate,.filename{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.vline{flex:none;height:17px;width:1px;background:var(--border);margin:0 7px}\n.sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n.ico{min-width:28px;min-height:28px;flex:none;padding:0;color:var(--muted)}\n.ico:hover{background:var(--badge)}\n.primary,.outline{min-height:32px;padding:0 11px;font-weight:500;border-radius:7px}\n.primary{background:var(--accent);color:white;box-shadow:inset 0 1px 0 #ffffff24,0 1px 2px #1644a218}\n.primary:hover:not(:disabled){background:#2055d6;color:white}\n.outline{background:var(--paper);border:1px solid var(--border);box-shadow:0 1px 2px #0f1b3d06}\n.outline:hover{border-color:var(--soft)}\n.outline.on,.link{color:var(--accentInk)}\n.outline.on{border-color:var(--accent)}\n.mini{min-height:26px;font-size:12px;padding:0 8px}\n.blue{--line:#3877f6;--tint:#245ed8;--bg:#e7f0ff}\n.green{--line:#13b087;--tint:#087a5f;--bg:#e1f7ef}\n.purple{--line:#945bf3;--tint:#7239cd;--bg:#f1eafe}\n.amber{--line:#f39936;--tint:#985907;--bg:#fff2d9}\n.pink{--line:#e8558e;--tint:#bc3468;--bg:#ffe8f0}\n[data-theme=dark] :is(.green,.purple,.blue,.pink,.amber){--bg:color-mix(in srgb,var(--line) 19%,var(--paper));--tint:color-mix(in srgb,var(--line) 52%,white)}\n.tint{display:inline-flex;color:var(--tint)}\n#app{height:100vh;height:100dvh;display:grid;grid-template-columns:var(--side) minmax(0,1fr);grid-template-rows:var(--top) minmax(0,1fr) var(--bottom);grid-template-areas:\"bar bar\" \"aside main\" \"footer footer\";overflow:clip}\nheader,.toolbar,.brand,.sync,.tracking,footer,footer>span,.groupTop,.ref,.sidebarBottom,.columns,search,.searchbox,.detailTitle,.fileHeader,.diffTitle,.file,.pageBar,.stashTools,.commitLine,.stashRow,.sub,.hunk,.dir{display:flex;align-items:center}\nheader{grid-area:bar;border-bottom:1px solid var(--border);background:var(--paper);position:relative;z-index:4}\n.brand{width:var(--side);padding:0 14px 0 20px;justify-content:space-between;flex:none}\n.brandHome{gap:10px;padding:0}\n.brandHome:hover{background:transparent}\n.brand .ico{margin-left:8px}\n.brand .ico svg{width:17px;height:17px}\n.toolbar{padding:0 16px 0 12px;gap:4px;flex:1;min-width:0}\n.repo{font-size:14px;font-weight:600;gap:9px}\n.repo svg,.branchPicker svg,.sync svg{color:var(--muted)}\n.branchPicker{min-width:0;max-width:250px;font-weight:500}\n.tracking{color:var(--muted);gap:1px;font-size:12px;font-variant-numeric:tabular-nums}\n.tracking svg+svg{margin-left:4px}\n.sync{gap:3px}\n.sync button{gap:5px;height:32px}\n.flow{margin-left:12px;gap:7px;min-height:34px;padding-inline:13px;font-weight:600}\n.end{height:21px;margin:0 10px}\n.more svg{width:19px;height:19px}\n.sidebar{grid-area:aside;display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--sidebar);border-right:1px solid var(--border)}\n.leftScroll,.fileScroll,.scroller,.codearea,.stashList{min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--border) transparent;overscroll-behavior:contain}\n.leftScroll,.fileScroll,.scroller,.codearea{flex:1}\n.leftScroll{padding:15px 12px}\nnav{display:grid;gap:4px;padding-bottom:15px}\n.navItem{justify-content:flex-start;gap:10px;padding:0 12px;min-height:37px;font-size:14px}\n.navItem .icon,.refmore,.sidebarBottom svg{color:var(--muted)}\n.navItem:hover,.ref:hover,.sidebarBottom button:hover{background:var(--badge)}\n.active,.active:hover{background:color-mix(in srgb,var(--accent) 11%,var(--paper));color:var(--accentInk);font-weight:600}\n.active .icon{color:inherit}\n.en{margin-left:-6px;font-size:13px}\n.count{display:inline-flex;justify-content:center;align-items:center;background:var(--badge);color:var(--muted);border-radius:6px;font-size:11.5px;min-width:20px;height:19px;padding:0 5px;font-weight:600}\n.navItem:nth-child(2) .count{color:var(--accentInk);background:color-mix(in srgb,var(--accent) 14%,var(--paper))}\n.group{border-top:1px solid var(--border);padding:10px 0 13px}\n.groupTop{justify-content:space-between;margin:0 4px 5px 0}\n.group h2{display:flex;font-size:12px;color:var(--muted)}\n.group h2 button{padding-left:6px;font-weight:600;gap:6px}\n.groupTop>.ico svg{width:15px}\n.ref{min-height:33px;position:relative;border-radius:6px}\n.refName,.refName:hover{flex:1;min-width:0;justify-content:flex-start;gap:9px;padding:0 8px 0 15px;background:none;min-height:33px}\n.refName>.icon{margin-left:auto}\n.ref.head .refName{color:var(--accentInk);font-weight:600}\n.ref.chosen{background:var(--badge)}\n.refmore,.rowmore{position:absolute;right:2px;opacity:0;pointer-events:none}\n.ref:hover .refmore,.ref:focus-within .refmore,.rowmore:focus-visible{pointer-events:auto;opacity:1;background:var(--badge)}\n.ref:hover .refName,.ref:focus-within .refName{padding-right:30px}\n.ref:hover .refName>.icon,.ref:focus-within .refName>.icon{display:none}\n.sidebarBottom{height:51px;border-top:1px solid var(--border);padding:0 15px;justify-content:space-between}\n.sidebarBottom button{gap:10px;color:var(--muted)}\nmain{grid-area:main;display:flex;flex-direction:column;min-width:0;min-height:0;position:relative}\n.history,.inspector,.filePane,.diff,.pageBody{display:flex;flex-direction:column;min-width:0;min-height:0}\n.history,.pageBody{flex:1}\nsearch{min-height:59px;padding:0 var(--gutter);gap:10px}\n.refs{max-width:28%}\n.locate{margin-left:2px}\n.searchbox{width:clamp(220px,22vw,360px);height:33px;padding:0 9px;gap:7px;border:1px solid var(--border);border-radius:7px;color:var(--muted)}\n.searchbox:focus-within{border-color:var(--accent);box-shadow:0 0 0 2px var(--selected)}\n.searchbox input{min-width:0;flex:1;border:0;outline:0;background:none;color:var(--text);padding:0}\ninput::placeholder,textarea::placeholder{color:var(--soft)}\n.compare{padding:0;min-width:33px}\n.history{--cols:112px minmax(0,1fr) clamp(130px,12vw,210px) clamp(114px,10vw,176px) clamp(96px,8vw,142px)}\n.columns,.row{display:grid;grid-template-columns:var(--cols);align-items:center;text-align:left}\n.columns{flex:none;min-height:34px;background:var(--shade);color:var(--muted);font-size:12px;font-weight:500;border-block:1px solid var(--border)}\n.columns span:first-child{padding-left:var(--gutter)}\n.historyList,.entry{position:relative}\nol{list-style:none}\n.row{height:var(--rh);width:100%;border-radius:0;padding:0;gap:0;box-shadow:inset 0 -1px var(--hair);font-weight:400}\n.rowText{display:contents}\n.row:before{content:\"\"}\n.row:hover,.file:hover,.stashRow:hover{background:var(--hover)}\n.selected .row,.selected .row:hover,.file.picked,.stashRow.selected{background:var(--selected)}\n.selected .row,.base .row,.stashRow.selected{box-shadow:inset 3px 0 var(--accent)}\n.base .row:not(:hover){background:var(--shade)}\n.rowmore{right:7px;top:calc(var(--rh)/2 - 14px)}\n.entry:hover .rowmore{opacity:1;pointer-events:auto;background:var(--hover)}\n.entry.selected:hover .rowmore{background:var(--selected)}\n.dag{position:absolute;top:0;left:0;pointer-events:none}\n.msg,.badge,.author,.stat,.avatar{display:inline-flex;align-items:center}\n.msg{min-width:0;gap:8px;padding-right:25px;font-size:13.5px}\n.badge{gap:4px;max-width:45%;color:var(--tint);background:var(--bg);border:1px solid color-mix(in srgb,var(--line) 20%,transparent);line-height:19px;border-radius:5px;padding:0 6px;font-size:11.5px;font-weight:550;overflow:hidden}\n.selected .blue.badge{background:color-mix(in srgb,var(--line) 15%,var(--paper))}\n.author{gap:8px;font-size:12.5px}\n.avatar{justify-content:center;background:var(--bg);color:var(--tint);width:23px;height:23px;font-size:10px;font-weight:650;border-radius:50%}\n.when,.sha{color:var(--muted);font-size:12.5px}\n.sha{font:12.5px var(--mono);letter-spacing:.1px}\n.selected .sha,.copy{color:var(--accentInk)}\n.inspector{position:relative;flex:none;height:min(var(--detail),calc(100% - 152px));border-top:1px solid var(--border);box-shadow:0 -2px 7px #1c3d6c05;z-index:1}\n.handle{position:absolute;height:8px;top:-5px;width:100%;z-index:1;cursor:row-resize;touch-action:none}\n.handle:after{content:\"\";display:block;margin:3px auto;width:36px;border-radius:9px;height:3px;background:var(--border)}\n.handle:hover:after{background:var(--accent)}\n.detailTitle,.pageBar{padding:0 16px 0 var(--gutter);gap:8px;min-height:48px;border-bottom:1px solid var(--border)}\n.detailTitle strong{font-size:14px;letter-spacing:.02px}\n.commitIcon{display:flex;color:var(--accentInk)}\n.detailTitle .copy{font-size:12px;gap:6px;background:var(--selected);min-height:23px;padding:0 7px;border-radius:5px}\n.plain{color:var(--muted);font-size:12.5px}\n.detailBody{display:grid;grid-template-columns:clamp(282px,24.2vw,420px) minmax(0,1fr);flex:1;min-height:0;min-width:0}\n.filePane{border-right:1px solid var(--border)}\n.fileHeader,.diffTitle{min-height:41px;border-bottom:1px solid var(--hair);padding:0 13px 0 18px;gap:9px}\n.fileHeader{padding-left:var(--gutter)}\n.diffTitle{background:var(--shade);font-size:12.5px}\n.stat{gap:8px;font:12px var(--mono);font-weight:500;white-space:nowrap}\n.stat b{color:var(--plus);font-weight:inherit}\n.stat i{color:var(--minus);font-style:normal}\n.fileHeader .stat{margin-left:4px}\n.fileScroll{padding:6px 8px}\n.file{min-height:33px;border-radius:5px;padding-right:6px}\n.fileBtn{justify-content:flex-start;min-height:33px;padding:0 4px 0 13px;flex:1;min-width:0;gap:8px;font-weight:400}\n.fileBtn:hover{background:none}\n.file.picked .filename{color:var(--accentInk);font-weight:500}\n.fileBtn small{font-size:11.5px}\n.filename{flex:0 0 auto;max-width:72%}\n.ts{font:bold 9px/15px Arial;text-align:center;width:15px;border-radius:2px;background:#2d72bb;color:white}\n.letter{flex:none;min-width:14px;text-align:center;margin-left:auto;font-size:12px;font-weight:600}\n.M{color:#995a0b}\n[data-theme=dark] .M{color:#ffc66a}\n.A,.U{color:var(--plus)}.D{color:var(--minus)}\n.dir{color:var(--muted);gap:8px;height:32px;font-size:12px;padding-left:12px}\n.nested .fileBtn{padding-left:32px}\n.path{font-family:var(--mono);font-size:12.5px}\n.toggle{display:flex;align-items:center;gap:2px;padding:2px;background:var(--badge);border-radius:6px}\n.toggle button{min-height:23px;min-width:27px}\n.toggle svg{width:14px;height:14px}\n.pressed,.pressed:hover{color:var(--accentInk);background:var(--paper);box-shadow:0 1px 2px #213d5b12}\n.hunk{gap:16px;padding:0 0 0 16px;min-height:27px;background:var(--hunk);font:12px var(--mono);color:var(--muted)}\n.codearea,.codeLines{font:12.5px/22px var(--mono);tab-size:2}\n.codeLines{min-width:max-content}\n.line{display:flex;align-items:stretch;min-height:22px;white-space:pre}\n.line code{font:inherit;padding-left:5px;padding-right:20px}\n.added{background:var(--plusBg)}\n.removed{background:var(--minusBg)}\n.blank{background:var(--shade)}\n.kw{color:var(--kw)}.fn{color:var(--fn)}.str{color:var(--str)}.type{color:var(--type)}.comment{color:var(--muted)}\n.split>.codeLines{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));min-width:0}\n.half+.half{border-left:1px solid var(--border)}\nfooter{grid-area:footer;padding:0 16px 0 21px;font-size:11.5px;gap:9px;background:var(--shade);border-top:1px solid var(--border);color:var(--muted)}\nfooter .vline{height:12px;margin:0 3px}\nfooter button{font-size:inherit;min-height:24px;gap:5px}\n.led{height:7px;width:7px;border-radius:50%;background:#20b582;margin-right:8px}\n.empty{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:120px;height:100%;color:var(--muted)}\n.pageBar{min-height:59px;gap:12px}\n.pageBody .detailBody{grid-template-columns:clamp(332px,28vw,445px) minmax(0,1fr)}\n.pageBody .diffTitle,.pageBody .fileHeader{min-height:48px}\n.edit .group{padding:8px 0;border-top:0}\n.edit .group h2{font-size:13px;color:var(--title)}\n.edit .fileScroll{padding:5px 10px}\n.edit .file{min-height:36px}\n.link,.dangerText{font-size:12px}\n.dangerText{color:var(--minus)}\n.commitForm{padding:16px;border-top:1px solid var(--border)}\n.commitForm label,.field label{font-weight:600;display:block;margin-bottom:7px}\ntextarea,.field input,.field select{width:100%;background:var(--paper);padding:9px 11px;border-radius:7px;border:1px solid var(--border)}\ntextarea{min-height:88px;resize:vertical;max-height:22vh}\n.commitLine{margin-top:9px;gap:9px}\n.commitLine .primary{flex:1}\n.stashList{max-height:27vh;flex:none;padding-block:6px}\n.stashRow{width:100%;gap:18px;height:42px;padding:0 var(--gutter);border-radius:0}\n.stashRow .sha{color:var(--accentInk)}\n.stashRow small{width:95px;text-align:right}\n.sub{gap:6px;color:var(--muted)}\n.stashTools{padding:9px var(--gutter);gap:8px;border-block:1px solid var(--border)}\n.stashTools button{min-height:29px}\ndialog,#menu{border:1px solid var(--border);box-shadow:var(--pop);padding:0}\n#menu{position:fixed;inset:auto;margin:0;padding:5px;min-width:185px;max-width:min(370px,96vw);max-height:75vh;overflow:auto;border-radius:10px}\n#menu button{width:100%;justify-content:flex-start;gap:10px;min-height:33px;padding:0 11px;display:flex}\n#menu button .icon{color:var(--muted)}\n#menu .menuLabel{padding:6px 10px 5px;font-size:12px;color:var(--muted);overflow-wrap:anywhere}\nhr{border:0;border-top:1px solid var(--border);margin:5px 0}\ndialog{border-radius:14px;width:min(460px,94vw);max-height:92dvh;box-shadow:0 20px 70px #10234028}\ndialog:modal{overscroll-behavior:contain}\ndialog::backdrop{background:#10182c4d;overflow:hidden;overscroll-behavior:contain}\n.modalHead,.modalFoot,.pair,.checkRow,.step{display:flex;align-items:center;gap:9px}\n.modalHead{padding:18px 22px 3px}\n.modalHead h1{font-size:17px}\n.modalHead>.icon{color:var(--accentInk)}\n.modalBody{padding:13px 22px 20px;line-height:1.7;overflow-wrap:anywhere}\n.modalBody p,.hint{color:var(--muted)}\n.modalBody strong,.modalBody p{white-space:pre-line}\n.modalFoot{border-top:1px solid var(--border);padding:14px 22px;justify-content:flex-end}\n.modalFoot small{margin-right:auto;font-size:11.5px}\n.modalFoot button{min-height:33px;padding:0 14px}\n.field+.field,.field+p,.checkRow,.plan,.note,.field+.hint,p+.field,.field+.plan{margin-top:14px}\n.field input,.field select{padding:8px 9px;min-height:37px}\ninput[type=checkbox]{accent-color:var(--accent);margin:0}\n.checkRow{cursor:pointer}\n.hint{font-size:12px}\n.plan,.note{border-radius:8px;background:var(--shade);padding:10px 14px}\n.note{background:var(--hunk);color:var(--accentInk);font-size:12.5px}\n.step{min-height:32px}\n.step i{font:12px var(--mono);text-align:center;color:var(--accentInk);background:var(--selected);border-radius:50%;padding:3px 6px}\n.pair{justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--hair)}\n.error{color:var(--minus);margin-top:6px}\n.destructive{background:#c63746;color:white}\n.destructive:hover{background:#b12734;color:white}\n#toast{position:fixed;left:50%;bottom:48px;max-width:92vw;color:var(--paper);background:var(--title);box-shadow:var(--pop);transform:translateX(-50%);padding:9px 17px;z-index:9;border-radius:9px;pointer-events:none}\n#toast:empty{display:none}\n#tooltip{position:fixed;z-index:20;pointer-events:none;background:var(--title);color:var(--paper);border-radius:5px;padding:4px 8px;font-size:12px;max-width:85vw}\n.back,.backfiles{display:none}\n#app.hideSide{grid-template-columns:0 minmax(0,1fr)}\n.hideSide .sidebar,.expanded .history,.focusCode .history,.focusCode .filePane,.focusCode .detailTitle,.focusCode .handle,.focusCode .stashList,.focusCode .stashTools,.focusCode .pageBar,.expanded .handle{display:none}\n.expanded .inspector,.focusCode .inspector{height:100%;border:0}\n.focusCode .detailBody{grid-template-columns:minmax(0,1fr)}\n@media(max-width:1170px){\n :root{--side:200px;--gutter:16px}\n .history{--cols:100px minmax(0,1fr) 112px 104px 89px}\n .msg{font-size:13px;padding-right:12px;gap:6px}\n .tracking,.end{display:none}\n .toolbar{padding-inline:5px 12px;gap:2px}\n .refName{padding-left:10px}\n .sync{gap:0}\n .flow{margin-inline:6px}\n .branchPicker{max-width:180px}\n .searchbox{width:228px}\n}\n@media(max-width:1020px){\n #app,#app.hideSide{grid-template-columns:0 minmax(0,1fr)}\n .sidebar{display:none}\n .drawer .sidebar{display:flex;position:fixed;left:0;top:var(--top);width:240px;bottom:0;z-index:6}\n .curtain{position:fixed;inset:var(--top) 0 0 0;background:#10182c4d;z-index:5}\n .brand{width:auto;padding:0 8px 0 14px}\n .sync,.refresh{display:none}\n .branchPicker{max-width:26vw}\n .toolbar{gap:4px}\n .tracking{display:flex}\n}\n@media(max-width:760px){\n :root{--top:52px;--gutter:13px;--bottom:28px}\n .brandHome h1,.tracking,.repo,.toolbar>.vline,.authors,.columns span:nth-child(n+3),.rowText>.author,.rowText>.when,.rowText>.sha,.host,.compareDetail,.expand,.xclose,.toggle,.zoom,.statusText,footer .vline,.stashRow small,.stashRow .sub,.rowmore{display:none}\n .logo{width:27px;height:27px}\n .brand{padding-left:11px;padding-right:0}\n .branchPicker{max-width:40vw;gap:4px;padding:0 4px}\n .flow{min-height:30px;padding-inline:8px;gap:5px;margin:0}\n .more{min-width:25px}\n .toolbar{padding:0 8px 0 3px}\n search{gap:6px;min-height:50px}\n .searchbox{flex:1;width:auto;min-width:68px}\n search .spacer{display:none}\n .refs{min-width:0;max-width:38%;padding-inline:7px;gap:4px}\n .history{--cols:82px minmax(0,1fr)}\n .dag{transform:scaleX(.78);transform-origin:0 0}\n .msg{font-size:12.5px;gap:5px}\n .badge{font-size:10.5px;max-width:43%;padding:0 4px}\n .entry:hover .rowmore{display:none}\n .showDetail.smallDetail .history,.inspector,.handle,.diff,.smallDetail:not(.graph) .pageBar,.smallDetail:not(.graph) .stashList,.smallDetail:not(.graph) .stashTools{display:none}\n .showDetail.smallDetail .inspector{display:flex;height:100%;border:0}\n .detailBody,.pageBody .detailBody{grid-template-columns:minmax(0,1fr)}\n .filePane{border:0}\n .back,.backfiles{display:inline-flex}\n .smallDetail .diff{display:none}\n .focusCode .diff{display:flex}\n .focusCode .detailTitle{display:none}\n .diffTitle,.detailTitle{padding-inline:8px;gap:5px}\n .diffTitle .ts,.diffTitle .stat{display:none}\n .backfiles{padding-inline:4px;gap:0}\n .stashRow{gap:10px}\n .stashRow b{flex:1;text-align:left}\n .stashTools{gap:5px}\n .stashTools button{padding-inline:7px}\n .fileScroll{padding:6px}\n footer{padding:0 10px}\n .codearea:not(.split) .numbers{min-width:77px;padding-left:2px;font-size:10.5px}\n .codearea .numbers::after{width:16px;margin-left:3px}\n .codearea,.codeLines{font-size:12px}\n .diffTitle{min-height:46px}\n}\n@media(max-width:425px){\n .locate,.msg .badge+.badge,.brand .ico{display:none}\n .branchPicker{max-width:36vw}\n .msg{flex-direction:column;align-items:start;justify-content:center;gap:2px}\n .msg .truncate{max-width:100%}\n .badge{line-height:16px;max-width:90%}\n .refs .icon:first-child{display:none}\n .badge+.truncate{flex:none}\n .msg:has(.badge) .truncate{font-size:12px}\n .codearea{font-size:11.5px}\n}\n@media(pointer:coarse){.ico{min-height:32px;min-width:32px}.fileBtn,.refName{min-height:39px}.refmore{opacity:1;pointer-events:auto}.refName{padding-right:35px}.refName>.icon{display:none}}\n.brand h1{display:flex}.brandHome{font-weight:650;letter-spacing:-.4px}\n@media(max-width:760px){.brandHome>span{display:none}}\n.range{flex:none;font:11.5px var(--mono);color:var(--muted);margin-right:5px}\n.compactInfo{display:none}\n.slimNav{display:flex;flex:none;align-items:center;justify-content:center;gap:4px;min-height:42px;padding:4px 8px;border-bottom:1px solid var(--border)}\n.slimNav button{flex:1;min-height:30px;gap:6px;padding:0 6px}\n.slimNav .count{font-size:11px;min-width:16px;height:16px;padding:0 4px}\n.slimNav .active .count{background:var(--paper);color:var(--accentInk)}\n.modalBody .plan + .hint{margin-top:7px}\n#dialog:has(.error:empty) .error{display:none}\n.diffTitle .path{flex-shrink:1}\n@media(max-width:1260px){.range{display:none}.focusCode .range{display:inline}}\n@media(max-width:760px){\n .smallDetail .slimNav,.focusCode .slimNav,.focusCode .range,.detailTitle .copy{display:none}\n .compactInfo{display:flex;align-items:center;gap:12px;padding:10px 14px;font-size:12px;color:var(--muted);border-bottom:1px solid var(--border)}\n .focusCode .compactInfo{display:none}\n .detailTitle strong.truncate{white-space:normal;overflow-wrap:anywhere;padding:6px 0}\n .detailTitle .commitIcon{display:none}\n .detailTitle>.vline{display:none}\n .graph .detailTitle{gap:4px}\n .pageBody .detailBody{min-height:0}\n .backfiles,.back{min-width:24px}\n}\n@media(max-width:370px){\n .slimNav button{gap:5px;padding:0 4px}\n .pageBar{gap:7px}\n .detailTitle strong{font-size:12px}\n .detailTitle .sha{font-size:11px;padding-inline:5px}\n .detailTitle .plain{padding:0 3px;font-size:12px}\n}\n.travel{display:flex;align-items:center;margin-right:6px;gap:1px}\n.travel .ico:disabled{opacity:.38}\n.pending{position:relative;color:var(--muted);box-shadow:inset 0 -1px var(--border);background:var(--paper);font-weight:500}\n.pending:before{display:none}\n.pending .msg{font-size:13px}\n.pending .msg small{font-weight:400;margin-left:4px}\n.wipLine{position:relative;display:flex;padding-left:16px;align-items:center;height:100%}\n.wipLine:after{content:\"\";position:absolute;top:calc(50% + 9px);height:calc(var(--rh) - 17px);left:23px;border-left:2px dashed var(--soft)}\n.wipOpen,.liveBranch{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)}\n.wipOpen{grid-column:3/6;justify-self:end;padding-right:var(--gutter)}\n.liveBranch{margin-left:5px}\n.live{background:var(--selected);color:var(--accentInk);box-shadow:inset 3px 0 var(--accent)}\n.working .group{padding:0 0 6px}\n.working .groupTop{margin:0}\n.working .edit .file{min-height:31px}\n.working .edit .fileBtn{min-height:31px}\n.working .edit .fileScroll{padding:4px 8px}\n@media(max-width:1100px){.travel{margin:0}.travel .ico{min-width:24px}}\n@media(max-width:850px){.tracking{display:none}}\n@media(max-width:760px){\n .travel,.liveBranch,.wipOpen,.pending .msg small{display:none}\n .wipLine{padding-left:11px}.wipLine:after{left:18px}\n .pending .msg{flex-direction:row;align-items:center;justify-content:flex-start;gap:8px}\n .working .detailTitle{padding:0 8px;gap:6px}\n .working .detailTitle .mini{min-height:30px}\n .working .detailTitle .truncate{white-space:nowrap}\n .working .fileBtn,.working .edit .fileBtn{min-height:37px}\n}\n.graphSlice{position:absolute;left:0;right:0}\n#log{overflow-anchor:none}\n\n.fileScroll{position:relative;overflow-anchor:none}\n.fileWindow{--step:33px;position:relative;height:calc(var(--items)*var(--step))}\n.edit .fileWindow{--step:36px}\n.working .edit .fileWindow{--step:31px}\n@media(max-width:425px){.working .edit .fileWindow{--step:37px}}\n@media(pointer:coarse){.fileWindow,.edit .fileWindow,.working .edit .fileWindow{--step:39px}}\n.fileWindow>div{position:absolute;inset-inline:0}\n.fileWindow .file,.fileWindow .dir{height:var(--step)}\n.fileWindow .fileBtn{overflow:hidden}\n.patchTools,\n.diffRails,\n.rail,\n.numbers {\n  display: flex;\n  align-items: center;\n}\n.patchTools {\n  flex: none;\n  gap: 4px;\n  background: var(--hunk);\n  min-height: 30px;\n  color: var(--muted);\n  font-size: 11.5px;\n  padding: 1px 8px 1px 14px;\n  min-width: 0;\n}\n.patchRange,\n.patchTools .position,\n.patchTools .part {\n  font: 11.5px var(--mono);\n}\n.patchTools .part,\n.patchTools .position {\n  white-space: nowrap;\n  flex: none;\n  font-variant-numeric: tabular-nums;\n}\n.patchTools .position {\n  padding-inline: 4px 8px;\n}\n.patchTools button {\n  min-height: 24px;\n  padding: 0 7px;\n  border-radius: 4px;\n}\n.patchTools button.ico {\n  min-width: 24px;\n  padding: 0;\n}\n.patchTools .wrapBtn {\n  margin-left: 3px;\n  color: var(--accentInk);\n}\n.patchTools .wrapBtn.on {\n  background: var(--selected);\n  box-shadow: inset 0 0 0 1px var(--accentInk);\n}\n.codearea {\n  position: relative;\n  overflow-x: hidden;\n  overflow-y: auto;\n  min-width: 0;\n  scrollbar-width: auto;\n  scrollbar-color: auto;\n  overscroll-behavior: contain;\n  overflow-anchor: none;\n}\n.codearea::-webkit-scrollbar {\n  width: 12px;\n}\n.codearea::-webkit-scrollbar-track {\n  background: var(--shade);\n}\n.codearea::-webkit-scrollbar-thumb {\n  border: 2px solid var(--shade);\n  background: color-mix(in srgb, var(--muted) 62%, var(--shade));\n  border-radius: 7px;\n}\n.codearea::-webkit-scrollbar-thumb:hover {\n  background: var(--muted);\n}\n.codearea > .codeLines {\n  min-width: 0;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n}\n.codearea.split > .codeLines {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.codearea .half {\n  min-width: 0;\n  overflow-x: auto;\n  overflow-y: hidden;\n  overscroll-behavior: auto;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n}\n.codearea .half::-webkit-scrollbar {\n  display: none;\n}\n.numbers {\n  position: sticky;\n  left: 0;\n  align-self: stretch;\n  flex: none;\n  align-items: flex-start;\n  background: var(--paper);\n  border-right: 1px solid var(--hair);\n  user-select: none;\n}\n.added .numbers {\n  background: var(--plusBg);\n}\n.removed .numbers {\n  background: var(--minusBg);\n}\n.numbers {\n  color: var(--muted);\n  font-size: 11.5px;\n  white-space: pre;\n  padding-left: 5px;\n  text-align: right;\n  justify-content: flex-end;\n  min-width: 97px;\n}\n.split .numbers { min-width: 61px; }\n.numbers::after {\n  content: '';\n  margin-left: 9px;\n  width: 24px;\n  text-align: center;\n  font-size: 12.5px;\n}\n.added .numbers::after { content: '+'; color: var(--plus); }\n.removed .numbers::after { content: '−'; color: var(--minus); }\n.line .numbers[data-signs]::after { content: attr(data-signs); }\n.patchBody { display: contents; }\n.line code {\n  flex: 1;\n  padding-left: 9px;\n}\n.wrapped .line {\n  min-width: 0;\n  white-space: pre-wrap;\n}\n.wrapped code {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  padding-right: 6px;\n}\n.wrapped.split [data-row]:nth-child(even) {\n  border-left: 1px solid var(--border);\n}\n.codeLines .hunk {\n  min-width: 0;\n  white-space: pre;\n  overflow: hidden;\n}\n.diffRails {\n  flex: none;\n  min-width: 0;\n  min-height: 19px;\n  background: var(--shade);\n  border-top: 1px solid var(--border);\n  padding-right: 12px;\n}\n.diffRails[hidden] {\n  display: none;\n}\n.rail {\n  flex: 1;\n  padding-inline: 6px;\n  min-width: 0;\n}\n.rail + .rail {\n  border-left: 1px solid var(--border);\n}\n.rail input {\n  width: 100%;\n  height: 18px;\n  cursor: ew-resize;\n  appearance: none;\n  margin: 0;\n  padding: 0;\n  background: none;\n  min-width: 0;\n}\n.rail input:disabled {\n  visibility: hidden;\n}\n.rail input::-webkit-slider-runnable-track {\n  height: 9px;\n  border-radius: 8px;\n  background: var(--badge);\n}\n.rail input::-webkit-slider-thumb {\n  appearance: none;\n  width: var(--thumb-size);\n  height: 9px;\n  border-radius: 7px;\n  background: color-mix(in srgb, var(--muted) 80%, var(--shade));\n}\n.rail input:hover::-webkit-slider-thumb,\n.rail input:active::-webkit-slider-thumb {\n  background: var(--accent);\n}\n.rail input::-moz-range-track {\n  height: 9px;\n  background: var(--badge);\n  border-radius: 5px;\n}\n.rail input::-moz-range-thumb {\n  width: var(--thumb-size);\n  height: 9px;\n  border: none;\n  background: var(--muted);\n  border-radius: 5px;\n}\n.diff {\n  container-type: inline-size;\n}\n@container (max-width:460px) {\n  .patchTools {\n    gap: 1px;\n    padding-inline: 5px;\n  }\n  .patchTools .position {\n    font-size: 10px;\n    padding-right: 4px;\n  }\n  .patchRange {\n    font-size: 10px;\n  }\n  .diffTitle .stat,\n  .diffTitle .range {\n    display: none;\n  }\n}\n@container (max-width:330px) {\n  .patchTools .patchRange {\n    display: none;\n  }\n}\n.codearea .codeLines .hunk {\n  height: 22px;\n  min-height: 22px;\n}\n.codearea:not(.wrapped) .line {\n  height: 22px;\n}\n.virtual .half > .codeLines {\n  width: max-content;\n  min-width: max(100%, calc(var(--code-width) + 125px));\n}\n.virtual.split .half > .codeLines {\n  min-width: max(100%, calc(var(--code-width) + 89px));\n}\n#app.welcome {\n  display: grid;\n  grid-template: 1fr / minmax(0, 1fr);\n  place-items: center;\n  padding: 18px;\n  overflow: auto;\n}\n.selectRepo {\n  width: min(390px, 100%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n}\n.selectRepo p,\n.empty p {\n  max-width: 100%;\n  overflow-wrap: anywhere;\n  color: var(--muted);\n  white-space: pre-wrap;\n  text-align: center;\n}\n.selectRepo .outline {\n  width: 100%;\n  justify-content: start;\n  min-height: 38px;\n}\n.selectRepo .link {\n  margin-block: 10px;\n}\n[data-busy] #app,\n[data-busy] dialog {\n  pointer-events: none;\n}\n[data-busy] {\n  cursor: progress;\n}\n[data-busy]::after {\n  content: '';\n  position: fixed;\n  top: 0;\n  width: 100%;\n  height: 2px;\n  background: var(--accent);\n  z-index: 100;\n}\n.error {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.modalFoot small,\n.author,\n.badge,\n.authors,\n.repo,\n.workspaceBtn,\n.pair strong {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.modalFoot small,\n.author,\n.badge {\n  white-space: nowrap;\n}\n.author {\n  padding-right: 8px;\n}\n.authors,\n.repo {\n  max-width: 165px;\n}\n.workspaceBtn {\n  max-width: 45%;\n  padding-inline: 0;\n  gap: 0;\n}\n.older {\n  display: flex;\n  width: 100%;\n  padding: 12px;\n  justify-content: center;\n}\n.hunk {\n  white-space: pre;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.codeLines .hunk {\n  height: 27px;\n}\n.badge {\n  max-width: 32%;\n}\n.msg > .badge:nth-child(n + 4) {\n  display: none;\n}\n.empty {\n  padding: 12px;\n}\nfooter .ico {\n  min-height: 22px;\n}\n@media (max-width: 760px) {\n  .workspaceBtn {\n    max-width: 39%;\n  }\n  .badge {\n    max-width: 46%;\n  }\n  .msg > .badge:nth-child(n + 2) {\n    display: none;\n  }\n  .modalFoot small {\n    display: none;\n  }\n}\n@media (max-width: 425px) {\n  .msg .badge {\n    max-width: 90%;\n  }\n}\n.badge[data-ref]:hover {\n  box-shadow: inset 0 0 0 1px currentColor;\n}\n\n.wipLine::after {height:calc(var(--rh) / 2 - 9px)}\n.repoFinder {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  width: min(460px, 100%);\n  height: min(520px, 100%);\n  overflow: hidden;\n  background: var(--paper);\n  color: var(--text);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n}\n#app.repoWelcome {\n  padding: 10px;\n  background: var(--shade);\n}\n.repoFinder.standalone {\n  width: min(560px, 100%);\n  height: min(640px, 100%);\n  box-shadow: none;\n}\n.repoFinder.floating {\n  position: absolute;\n  z-index: 34;\n  width: min(460px, calc(100% - 12px));\n  height: min(520px, calc(100% - 76px));\n  box-shadow: 0 4px 12px #0002;\n}\n.repoHeading,\n.repoSearch,\n.repoGroup,\n.repoRow,\n.repoControls,\n.repoMeta,\n.repoBranch,\n.repoControls label {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n}\n.repoHeading {\n  flex: none;\n  padding: 10px 12px 9px 16px;\n  gap: 9px;\n  color: var(--accentInk);\n}\n.repoHeading h2 {\n  font-size: 14px;\n}\n.repoSearch {\n  flex: none;\n  margin: 0 12px 8px;\n  height: 34px;\n  gap: 8px;\n  border-radius: 7px;\n  padding: 0 10px;\n  background: var(--shade);\n  border: 1px solid var(--border);\n  color: var(--muted);\n}\n.repoSearch:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px var(--selected);\n}\n.repoQuery {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  outline: 0;\n  background: none;\n  color: var(--text);\n}\n.repoResults {\n  overflow: auto;\n  overscroll-behavior: contain;\n  min-height: 0;\n  flex: 1;\n  scrollbar-width: thin;\n  padding: 0 7px 6px;\n}\n.repoGroup,\n.repoSection {\n  min-height: 32px;\n  color: var(--muted);\n  font-size: 12px;\n  margin: 4px 0 1px;\n}\n.repoGroup {\n  gap: 6px;\n  justify-content: space-between;\n}\n.repoSection {\n  padding: 8px 10px 4px;\n}\n.repoFold {\n  flex: 1;\n  justify-content: flex-start;\n  min-width: 0;\n  font-weight: 600;\n}\n.repoFold small,\n.repoType {\n  font-size: 10.5px;\n  padding: 1px 5px;\n  border-radius: 4px;\n  background: var(--badge);\n}\n.repoScanOne,\n.repoMore {\n  font-size: 12px;\n  color: var(--accentInk);\n  gap: 4px;\n}\n.repoMore {\n  width: 100%;\n}\n.repoRow {\n  border-radius: 7px;\n  padding-right: 6px;\n}\n.repoRow:hover {\n  background: var(--hover);\n}\n.repoRow.active {\n  background: var(--selected);\n  color: var(--accentInk);\n}\n.repoRow.active strong,\n.repoRow.active small {\n  color: inherit;\n}\n.repoChoice {\n  flex: 1;\n  gap: 9px;\n  min-width: 0;\n  text-align: left;\n  padding: 6px 7px 6px 12px;\n  min-height: 48px;\n  justify-content: start;\n}\n.repoChoice:hover {\n  background: none;\n}\n.repoDesc {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.repoDesc strong {\n  font-size: 13px;\n}\n.repoDesc small {\n  font-size: 11.5px;\n  font-weight: 400;\n}\n.repoMeta {\n  max-width: 40%;\n  gap: 6px;\n}\n.repoMeta:empty {\n  display: none;\n}\n.repoBranch {\n  font-size: 12px;\n  gap: 4px;\n  color: var(--muted);\n}\n.repoStar {\n  color: var(--soft);\n}\n.repoStar[aria-pressed='true'] svg {\n  fill: var(--accentInk);\n  color: var(--accentInk);\n}\n.repoHint,\n.repoEmpty {\n  font-size: 12px;\n  color: var(--muted);\n  padding: 8px 14px;\n  overflow-wrap: anywhere;\n}\n.repoHint {\n  flex: none;\n  max-height: 65px;\n  overflow: auto;\n  border-top: 1px solid var(--border);\n}\n.repoControls {\n  padding: 0 12px 11px;\n  gap: 7px;\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n.repoControls label {\n  gap: 5px;\n  color: var(--muted);\n}\n.repoControls .repoDepth {\n  width: auto;\n  background: var(--shade);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  color: var(--text);\n  padding: 4px;\n}\n.repoControls button {\n  min-height: 30px;\n}\n@media (max-width: 405px) {\n  .repoControls {\n    padding-inline: 8px;\n    gap: 4px;\n  }\n  .repoControls button {\n    padding-inline: 6px;\n  }\n  .repoControls label {\n    font-size: 0;\n    gap: 0;\n  }\n  .repoControls .repoDepth {\n    font-size: 12px;\n  }\n  .repoType,\n  .repoFold small {\n    display: none;\n  }\n  .repoMeta {\n    max-width: 33%;\n  }\n}\n</style>\n</head>\n<body>\n<div id=\"app\"></div>\n<div id=\"menu\" popover=\"manual\"></div>\n<dialog id=\"dialog\" aria-labelledby=\"modal-title\"></dialog>\n<div role=\"status\" id=\"toast\"></div>\n<script>\n'use strict';\nconst real=true;\nconst writeHTML=(node,markup)=>{node.innerHTML=markup},replaceHTML=(node,markup)=>{node.outerHTML=markup};\n/* Icons • Lucide 0.468.0\nISC License\n\nCopyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.\n\nPermission to use, copy, modify, and/or distribute this software for any\npurpose with or without fee is hereby granted, provided that the above\ncopyright notice and this permission notice appear in all copies.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\" AND THE AUTHOR DISCLAIMS ALL WARRANTIES\nWITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF\nMERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR\nANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES\nWHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN\nACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF\nOR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n*/\nconst icons = {\n  \"GitGraph\": \"<circle cx=\\\"5\\\" cy=\\\"6\\\" r=\\\"3\\\"/><path d=\\\"M5 9v6\\\"/><circle cx=\\\"5\\\" cy=\\\"18\\\" r=\\\"3\\\"/><path d=\\\"M12 3v18\\\"/><circle cx=\\\"19\\\" cy=\\\"6\\\" r=\\\"3\\\"/><path d=\\\"M16 15.7A9 9 0 0 0 19 9\\\"/>\",\n  \"GitCommitHorizontal\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"3\\\"/><line x1=\\\"3\\\" x2=\\\"9\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"15\\\" x2=\\\"21\\\" y1=\\\"12\\\" y2=\\\"12\\\"/>\",\n  \"GitFork\": \"<circle cx=\\\"12\\\" cy=\\\"18\\\" r=\\\"3\\\"/><circle cx=\\\"6\\\" cy=\\\"6\\\" r=\\\"3\\\"/><circle cx=\\\"18\\\" cy=\\\"6\\\" r=\\\"3\\\"/><path d=\\\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\\\"/><path d=\\\"M12 12v3\\\"/>\",\n  \"GitBranch\": \"<line x1=\\\"6\\\" x2=\\\"6\\\" y1=\\\"3\\\" y2=\\\"15\\\"/><circle cx=\\\"18\\\" cy=\\\"6\\\" r=\\\"3\\\"/><circle cx=\\\"6\\\" cy=\\\"18\\\" r=\\\"3\\\"/><path d=\\\"M18 9a9 9 0 0 1-9 9\\\"/>\",\n  \"GitPullRequest\": \"<circle cx=\\\"18\\\" cy=\\\"18\\\" r=\\\"3\\\"/><circle cx=\\\"6\\\" cy=\\\"6\\\" r=\\\"3\\\"/><path d=\\\"M13 6h3a2 2 0 0 1 2 2v7\\\"/><line x1=\\\"6\\\" x2=\\\"6\\\" y1=\\\"9\\\" y2=\\\"21\\\"/>\",\n  \"GitMerge\": \"<circle cx=\\\"18\\\" cy=\\\"18\\\" r=\\\"3\\\"/><circle cx=\\\"6\\\" cy=\\\"6\\\" r=\\\"3\\\"/><path d=\\\"M6 21V9a9 9 0 0 0 9 9\\\"/>\",\n  \"FileDiff\": \"<path d=\\\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\\\"/><path d=\\\"M9 10h6\\\"/><path d=\\\"M12 13V7\\\"/><path d=\\\"M9 17h6\\\"/>\",\n  \"FolderGit2\": \"<path d=\\\"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5\\\"/><circle cx=\\\"13\\\" cy=\\\"12\\\" r=\\\"2\\\"/><path d=\\\"M18 19c-2.8 0-5-2.2-5-5v8\\\"/><circle cx=\\\"20\\\" cy=\\\"19\\\" r=\\\"2\\\"/>\",\n  \"Folder\": \"<path d=\\\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\\\"/>\",\n  \"TreePine\": \"<path d=\\\"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z\\\"/><path d=\\\"M12 22v-3\\\"/>\",\n  \"FolderOpen\": \"<path d=\\\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\\\"/>\",\n  \"PanelsTopLeft\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M3 9h18\\\"/><path d=\\\"M9 21V9\\\"/>\",\n  \"ListTree\": \"<path d=\\\"M21 12h-8\\\"/><path d=\\\"M21 6H8\\\"/><path d=\\\"M21 18h-8\\\"/><path d=\\\"M3 6v4c0 1.1.9 2 2 2h3\\\"/><path d=\\\"M3 10v6c0 1.1.9 2 2 2h3\\\"/>\",\n  \"List\": \"<path d=\\\"M3 12h.01\\\"/><path d=\\\"M3 18h.01\\\"/><path d=\\\"M3 6h.01\\\"/><path d=\\\"M8 12h13\\\"/><path d=\\\"M8 18h13\\\"/><path d=\\\"M8 6h13\\\"/>\",\n  \"Filter\": \"<polygon points=\\\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\\\"/>\",\n  \"Search\": \"<circle cx=\\\"11\\\" cy=\\\"11\\\" r=\\\"8\\\"/><path d=\\\"m21 21-4.3-4.3\\\"/>\",\n  \"SlidersHorizontal\": \"<line x1=\\\"21\\\" x2=\\\"14\\\" y1=\\\"4\\\" y2=\\\"4\\\"/><line x1=\\\"10\\\" x2=\\\"3\\\" y1=\\\"4\\\" y2=\\\"4\\\"/><line x1=\\\"21\\\" x2=\\\"12\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"8\\\" x2=\\\"3\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"21\\\" x2=\\\"16\\\" y1=\\\"20\\\" y2=\\\"20\\\"/><line x1=\\\"12\\\" x2=\\\"3\\\" y1=\\\"20\\\" y2=\\\"20\\\"/><line x1=\\\"14\\\" x2=\\\"14\\\" y1=\\\"2\\\" y2=\\\"6\\\"/><line x1=\\\"8\\\" x2=\\\"8\\\" y1=\\\"10\\\" y2=\\\"14\\\"/><line x1=\\\"16\\\" x2=\\\"16\\\" y1=\\\"18\\\" y2=\\\"22\\\"/>\",\n  \"ChevronDown\": \"<path d=\\\"m6 9 6 6 6-6\\\"/>\",\n  \"ChevronUp\": \"<path d=\\\"m18 15-6-6-6 6\\\"/>\",\n  \"ChevronLeft\": \"<path d=\\\"m15 18-6-6 6-6\\\"/>\",\n  \"ChevronRight\": \"<path d=\\\"m9 18 6-6-6-6\\\"/>\",\n  \"Ellipsis\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"1\\\"/><circle cx=\\\"19\\\" cy=\\\"12\\\" r=\\\"1\\\"/><circle cx=\\\"5\\\" cy=\\\"12\\\" r=\\\"1\\\"/>\",\n  \"Plus\": \"<path d=\\\"M5 12h14\\\"/><path d=\\\"M12 5v14\\\"/>\",\n  \"Minus\": \"<path d=\\\"M5 12h14\\\"/>\",\n  \"Check\": \"<path d=\\\"M20 6 9 17l-5-5\\\"/>\",\n  \"X\": \"<path d=\\\"M18 6 6 18\\\"/><path d=\\\"m6 6 12 12\\\"/>\",\n  \"Archive\": \"<rect width=\\\"20\\\" height=\\\"5\\\" x=\\\"2\\\" y=\\\"3\\\" rx=\\\"1\\\"/><path d=\\\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\\\"/><path d=\\\"M10 12h4\\\"/>\",\n  \"PackageOpen\": \"<path d=\\\"M12 22v-9\\\"/><path d=\\\"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z\\\"/><path d=\\\"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13\\\"/><path d=\\\"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z\\\"/>\",\n  \"ArchiveRestore\": \"<rect width=\\\"20\\\" height=\\\"5\\\" x=\\\"2\\\" y=\\\"3\\\" rx=\\\"1\\\"/><path d=\\\"M4 8v11a2 2 0 0 0 2 2h2\\\"/><path d=\\\"M20 8v11a2 2 0 0 1-2 2h-2\\\"/><path d=\\\"m9 15 3-3 3 3\\\"/><path d=\\\"M12 12v9\\\"/>\",\n  \"RefreshCw\": \"<path d=\\\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\\\"/><path d=\\\"M21 3v5h-5\\\"/><path d=\\\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\\\"/><path d=\\\"M8 16H3v5\\\"/>\",\n  \"ArrowDown\": \"<path d=\\\"M12 5v14\\\"/><path d=\\\"m19 12-7 7-7-7\\\"/>\",\n  \"ArrowUp\": \"<path d=\\\"m5 12 7-7 7 7\\\"/><path d=\\\"M12 19V5\\\"/>\",\n  \"ArrowLeft\": \"<path d=\\\"m12 19-7-7 7-7\\\"/><path d=\\\"M19 12H5\\\"/>\",\n  \"ArrowRight\": \"<path d=\\\"M5 12h14\\\"/><path d=\\\"m12 5 7 7-7 7\\\"/>\",\n  \"ArrowLeftRight\": \"<path d=\\\"M8 3 4 7l4 4\\\"/><path d=\\\"M4 7h16\\\"/><path d=\\\"m16 21 4-4-4-4\\\"/><path d=\\\"M20 17H4\\\"/>\",\n  \"ArrowUpDown\": \"<path d=\\\"m21 16-4 4-4-4\\\"/><path d=\\\"M17 20V4\\\"/><path d=\\\"m3 8 4-4 4 4\\\"/><path d=\\\"M7 4v16\\\"/>\",\n  \"MoveRight\": \"<path d=\\\"M18 8L22 12L18 16\\\"/><path d=\\\"M2 12H22\\\"/>\",\n  \"CircleDot\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"1\\\"/>\",\n  \"CircleCheck\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><path d=\\\"m9 12 2 2 4-4\\\"/>\",\n  \"CircleAlert\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"8\\\" y2=\\\"12\\\"/><line x1=\\\"12\\\" x2=\\\"12.01\\\" y1=\\\"16\\\" y2=\\\"16\\\"/>\",\n  \"CircleHelp\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><path d=\\\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\\\"/><path d=\\\"M12 17h.01\\\"/>\",\n  \"Cloud\": \"<path d=\\\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\\\"/>\",\n  \"CloudDownload\": \"<path d=\\\"M12 13v8l-4-4\\\"/><path d=\\\"m12 21 4-4\\\"/><path d=\\\"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284\\\"/>\",\n  \"CloudUpload\": \"<path d=\\\"M12 13v8\\\"/><path d=\\\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\\\"/><path d=\\\"m8 17 4-4 4 4\\\"/>\",\n  \"Download\": \"<path d=\\\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\\"/><polyline points=\\\"7 10 12 15 17 10\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"15\\\" y2=\\\"3\\\"/>\",\n  \"Upload\": \"<path d=\\\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\\"/><polyline points=\\\"17 8 12 3 7 8\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"3\\\" y2=\\\"15\\\"/>\",\n  \"ChevronsUpDown\": \"<path d=\\\"m7 15 5 5 5-5\\\"/><path d=\\\"m7 9 5-5 5 5\\\"/>\",\n  \"ChevronsRight\": \"<path d=\\\"m6 17 5-5-5-5\\\"/><path d=\\\"m13 17 5-5-5-5\\\"/>\",\n  \"UserRound\": \"<circle cx=\\\"12\\\" cy=\\\"8\\\" r=\\\"5\\\"/><path d=\\\"M20 21a8 8 0 0 0-16 0\\\"/>\",\n  \"Users\": \"<path d=\\\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\\\"/><circle cx=\\\"9\\\" cy=\\\"7\\\" r=\\\"4\\\"/><path d=\\\"M22 21v-2a4 4 0 0 0-3-3.87\\\"/><path d=\\\"M16 3.13a4 4 0 0 1 0 7.75\\\"/>\",\n  \"Tag\": \"<path d=\\\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\\\"/><circle cx=\\\"7.5\\\" cy=\\\"7.5\\\" r=\\\".5\\\" fill=\\\"currentColor\\\"/>\",\n  \"Tags\": \"<path d=\\\"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19\\\"/><path d=\\\"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z\\\"/><circle cx=\\\"6.5\\\" cy=\\\"9.5\\\" r=\\\".5\\\" fill=\\\"currentColor\\\"/>\",\n  \"File\": \"<path d=\\\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\\\"/><path d=\\\"M14 2v4a2 2 0 0 0 2 2h4\\\"/>\",\n  \"FileCode2\": \"<path d=\\\"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4\\\"/><path d=\\\"M14 2v4a2 2 0 0 0 2 2h4\\\"/><path d=\\\"m5 12-3 3 3 3\\\"/><path d=\\\"m9 18 3-3-3-3\\\"/>\",\n  \"FilePlus2\": \"<path d=\\\"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4\\\"/><path d=\\\"M14 2v4a2 2 0 0 0 2 2h4\\\"/><path d=\\\"M3 15h6\\\"/><path d=\\\"M6 12v6\\\"/>\",\n  \"FileText\": \"<path d=\\\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\\\"/><path d=\\\"M14 2v4a2 2 0 0 0 2 2h4\\\"/><path d=\\\"M10 9H8\\\"/><path d=\\\"M16 13H8\\\"/><path d=\\\"M16 17H8\\\"/>\",\n  \"FileJson\": \"<path d=\\\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\\\"/><path d=\\\"M14 2v4a2 2 0 0 0 2 2h4\\\"/><path d=\\\"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1\\\"/><path d=\\\"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1\\\"/>\",\n  \"History\": \"<path d=\\\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\\\"/><path d=\\\"M3 3v5h5\\\"/><path d=\\\"M12 7v5l4 2\\\"/>\",\n  \"Clipboard\": \"<rect width=\\\"8\\\" height=\\\"4\\\" x=\\\"8\\\" y=\\\"2\\\" rx=\\\"1\\\" ry=\\\"1\\\"/><path d=\\\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\\\"/>\",\n  \"Copy\": \"<rect width=\\\"14\\\" height=\\\"14\\\" x=\\\"8\\\" y=\\\"8\\\" rx=\\\"2\\\" ry=\\\"2\\\"/><path d=\\\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\\\"/>\",\n  \"House\": \"<path d=\\\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\\\"/><path d=\\\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\\\"/>\",\n  \"CodeXml\": \"<path d=\\\"m18 16 4-4-4-4\\\"/><path d=\\\"m6 8-4 4 4 4\\\"/><path d=\\\"m14.5 4-5 16\\\"/>\",\n  \"Eye\": \"<path d=\\\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\\\"/><circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"3\\\"/>\",\n  \"ExternalLink\": \"<path d=\\\"M15 3h6v6\\\"/><path d=\\\"M10 14 21 3\\\"/><path d=\\\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\\\"/>\",\n  \"Trash2\": \"<path d=\\\"M3 6h18\\\"/><path d=\\\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\\\"/><path d=\\\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\\\"/><line x1=\\\"10\\\" x2=\\\"10\\\" y1=\\\"11\\\" y2=\\\"17\\\"/><line x1=\\\"14\\\" x2=\\\"14\\\" y1=\\\"11\\\" y2=\\\"17\\\"/>\",\n  \"Undo2\": \"<path d=\\\"M9 14 4 9l5-5\\\"/><path d=\\\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\\\"/>\",\n  \"Redo2\": \"<path d=\\\"m15 14 5-5-5-5\\\"/><path d=\\\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\\\"/>\",\n  \"RotateCcw\": \"<path d=\\\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\\\"/><path d=\\\"M3 3v5h5\\\"/>\",\n  \"Settings\": \"<path d=\\\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\\\"/><circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"3\\\"/>\",\n  \"Settings2\": \"<path d=\\\"M20 7h-9\\\"/><path d=\\\"M14 17H5\\\"/><circle cx=\\\"17\\\" cy=\\\"17\\\" r=\\\"3\\\"/><circle cx=\\\"7\\\" cy=\\\"7\\\" r=\\\"3\\\"/>\",\n  \"Moon\": \"<path d=\\\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\\\"/>\",\n  \"Sun\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"4\\\"/><path d=\\\"M12 2v2\\\"/><path d=\\\"M12 20v2\\\"/><path d=\\\"m4.93 4.93 1.41 1.41\\\"/><path d=\\\"m17.66 17.66 1.41 1.41\\\"/><path d=\\\"M2 12h2\\\"/><path d=\\\"M20 12h2\\\"/><path d=\\\"m6.34 17.66-1.41 1.41\\\"/><path d=\\\"m19.07 4.93-1.41 1.41\\\"/>\",\n  \"PanelLeft\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M9 3v18\\\"/>\",\n  \"PanelLeftClose\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M9 3v18\\\"/><path d=\\\"m16 15-3-3 3-3\\\"/>\",\n  \"PanelRight\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M15 3v18\\\"/>\",\n  \"PanelBottom\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M3 15h18\\\"/>\",\n  \"PanelRightClose\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M15 3v18\\\"/><path d=\\\"m8 9 3 3-3 3\\\"/>\",\n  \"PanelLeftOpen\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M9 3v18\\\"/><path d=\\\"m14 9 3 3-3 3\\\"/>\",\n  \"Maximize2\": \"<polyline points=\\\"15 3 21 3 21 9\\\"/><polyline points=\\\"9 21 3 21 3 15\\\"/><line x1=\\\"21\\\" x2=\\\"14\\\" y1=\\\"3\\\" y2=\\\"10\\\"/><line x1=\\\"3\\\" x2=\\\"10\\\" y1=\\\"21\\\" y2=\\\"14\\\"/>\",\n  \"Minimize2\": \"<polyline points=\\\"4 14 10 14 10 20\\\"/><polyline points=\\\"20 10 14 10 14 4\\\"/><line x1=\\\"14\\\" x2=\\\"21\\\" y1=\\\"10\\\" y2=\\\"3\\\"/><line x1=\\\"3\\\" x2=\\\"10\\\" y1=\\\"21\\\" y2=\\\"14\\\"/>\",\n  \"Columns2\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M12 3v18\\\"/>\",\n  \"Rows2\": \"<rect width=\\\"18\\\" height=\\\"18\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M3 12h18\\\"/>\",\n  \"Combine\": \"<path d=\\\"M10 18H5a3 3 0 0 1-3-3v-1\\\"/><path d=\\\"M14 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2\\\"/><path d=\\\"M20 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2\\\"/><path d=\\\"m7 21 3-3-3-3\\\"/><rect x=\\\"14\\\" y=\\\"14\\\" width=\\\"8\\\" height=\\\"8\\\" rx=\\\"2\\\"/><rect x=\\\"2\\\" y=\\\"2\\\" width=\\\"8\\\" height=\\\"8\\\" rx=\\\"2\\\"/>\",\n  \"ScanLine\": \"<path d=\\\"M3 7V5a2 2 0 0 1 2-2h2\\\"/><path d=\\\"M17 3h2a2 2 0 0 1 2 2v2\\\"/><path d=\\\"M21 17v2a2 2 0 0 1-2 2h-2\\\"/><path d=\\\"M7 21H5a2 2 0 0 1-2-2v-2\\\"/><path d=\\\"M7 12h10\\\"/>\",\n  \"Crosshair\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><line x1=\\\"22\\\" x2=\\\"18\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"6\\\" x2=\\\"2\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"6\\\" y2=\\\"2\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"22\\\" y2=\\\"18\\\"/>\",\n  \"LocateFixed\": \"<line x1=\\\"2\\\" x2=\\\"5\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"19\\\" x2=\\\"22\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"2\\\" y2=\\\"5\\\"/><line x1=\\\"12\\\" x2=\\\"12\\\" y1=\\\"19\\\" y2=\\\"22\\\"/><circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"7\\\"/><circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"3\\\"/>\",\n  \"Waypoints\": \"<circle cx=\\\"12\\\" cy=\\\"4.5\\\" r=\\\"2.5\\\"/><path d=\\\"m10.2 6.3-3.9 3.9\\\"/><circle cx=\\\"4.5\\\" cy=\\\"12\\\" r=\\\"2.5\\\"/><path d=\\\"M7 12h10\\\"/><circle cx=\\\"19.5\\\" cy=\\\"12\\\" r=\\\"2.5\\\"/><path d=\\\"m13.8 17.7 3.9-3.9\\\"/><circle cx=\\\"12\\\" cy=\\\"19.5\\\" r=\\\"2.5\\\"/>\",\n  \"Boxes\": \"<path d=\\\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z\\\"/><path d=\\\"m7 16.5-4.74-2.85\\\"/><path d=\\\"m7 16.5 5-3\\\"/><path d=\\\"M7 16.5v5.17\\\"/><path d=\\\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z\\\"/><path d=\\\"m17 16.5-5-3\\\"/><path d=\\\"m17 16.5 4.74-2.85\\\"/><path d=\\\"M17 16.5v5.17\\\"/><path d=\\\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z\\\"/><path d=\\\"M12 8 7.26 5.15\\\"/><path d=\\\"m12 8 4.74-2.85\\\"/><path d=\\\"M12 13.5V8\\\"/>\",\n  \"Info\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><path d=\\\"M12 16v-4\\\"/><path d=\\\"M12 8h.01\\\"/>\",\n  \"ListFilter\": \"<path d=\\\"M3 6h18\\\"/><path d=\\\"M7 12h10\\\"/><path d=\\\"M10 18h4\\\"/>\",\n  \"Network\": \"<rect x=\\\"16\\\" y=\\\"16\\\" width=\\\"6\\\" height=\\\"6\\\" rx=\\\"1\\\"/><rect x=\\\"2\\\" y=\\\"16\\\" width=\\\"6\\\" height=\\\"6\\\" rx=\\\"1\\\"/><rect x=\\\"9\\\" y=\\\"2\\\" width=\\\"6\\\" height=\\\"6\\\" rx=\\\"1\\\"/><path d=\\\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\\\"/><path d=\\\"M12 12V8\\\"/>\",\n  \"Sparkles\": \"<path d=\\\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\\\"/><path d=\\\"M20 3v4\\\"/><path d=\\\"M22 5h-4\\\"/><path d=\\\"M4 17v2\\\"/><path d=\\\"M5 18H3\\\"/>\",\n  \"SquarePen\": \"<path d=\\\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\\\"/><path d=\\\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\\\"/>\",\n  \"PenLine\": \"<path d=\\\"M12 20h9\\\"/><path d=\\\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\\\"/>\",\n  \"Box\": \"<path d=\\\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\\\"/><path d=\\\"m3.3 7 8.7 5 8.7-5\\\"/><path d=\\\"M12 22V12\\\"/>\",\n  \"LayoutGrid\": \"<rect width=\\\"7\\\" height=\\\"7\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"1\\\"/><rect width=\\\"7\\\" height=\\\"7\\\" x=\\\"14\\\" y=\\\"3\\\" rx=\\\"1\\\"/><rect width=\\\"7\\\" height=\\\"7\\\" x=\\\"14\\\" y=\\\"14\\\" rx=\\\"1\\\"/><rect width=\\\"7\\\" height=\\\"7\\\" x=\\\"3\\\" y=\\\"14\\\" rx=\\\"1\\\"/>\",\n  \"FolderTree\": \"<path d=\\\"M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z\\\"/><path d=\\\"M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z\\\"/><path d=\\\"M3 5a2 2 0 0 0 2 2h3\\\"/><path d=\\\"M3 3v13a2 2 0 0 0 2 2h3\\\"/>\",\n  \"Laptop\": \"<path d=\\\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\\\"/>\",\n  \"HardDrive\": \"<line x1=\\\"22\\\" x2=\\\"2\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><path d=\\\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\\\"/><line x1=\\\"6\\\" x2=\\\"6.01\\\" y1=\\\"16\\\" y2=\\\"16\\\"/><line x1=\\\"10\\\" x2=\\\"10.01\\\" y1=\\\"16\\\" y2=\\\"16\\\"/>\",\n  \"ShieldCheck\": \"<path d=\\\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\\\"/><path d=\\\"m9 12 2 2 4-4\\\"/>\",\n  \"AlignLeft\": \"<path d=\\\"M15 12H3\\\"/><path d=\\\"M17 18H3\\\"/><path d=\\\"M21 6H3\\\"/>\",\n  \"Clock3\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><polyline points=\\\"12 6 12 12 16.5 12\\\"/>\",\n  \"CircleDotDashed\": \"<path d=\\\"M10.1 2.18a9.93 9.93 0 0 1 3.8 0\\\"/><path d=\\\"M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7\\\"/><path d=\\\"M21.82 10.1a9.93 9.93 0 0 1 0 3.8\\\"/><path d=\\\"M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69\\\"/><path d=\\\"M13.9 21.82a9.94 9.94 0 0 1-3.8 0\\\"/><path d=\\\"M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7\\\"/><path d=\\\"M2.18 13.9a9.93 9.93 0 0 1 0-3.8\\\"/><path d=\\\"M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69\\\"/><circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"1\\\"/>\",\n  \"MousePointerClick\": \"<path d=\\\"M14 4.1 12 6\\\"/><path d=\\\"m5.1 8-2.9-.8\\\"/><path d=\\\"m6 12-1.9 2\\\"/><path d=\\\"M7.2 2.2 8 5.1\\\"/><path d=\\\"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z\\\"/>\",\n  \"Workflow\": \"<rect width=\\\"8\\\" height=\\\"8\\\" x=\\\"3\\\" y=\\\"3\\\" rx=\\\"2\\\"/><path d=\\\"M7 11v4a2 2 0 0 0 2 2h4\\\"/><rect width=\\\"8\\\" height=\\\"8\\\" x=\\\"13\\\" y=\\\"13\\\" rx=\\\"2\\\"/>\",\n  \"ListChecks\": \"<path d=\\\"m3 17 2 2 4-4\\\"/><path d=\\\"m3 7 2 2 4-4\\\"/><path d=\\\"M13 6h8\\\"/><path d=\\\"M13 12h8\\\"/><path d=\\\"M13 18h8\\\"/>\",\n  \"Bookmark\": \"<path d=\\\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\\\"/>\",\n  \"Hash\": \"<line x1=\\\"4\\\" x2=\\\"20\\\" y1=\\\"9\\\" y2=\\\"9\\\"/><line x1=\\\"4\\\" x2=\\\"20\\\" y1=\\\"15\\\" y2=\\\"15\\\"/><line x1=\\\"10\\\" x2=\\\"8\\\" y1=\\\"3\\\" y2=\\\"21\\\"/><line x1=\\\"16\\\" x2=\\\"14\\\" y1=\\\"3\\\" y2=\\\"21\\\"/>\",\n  \"UnfoldVertical\": \"<path d=\\\"M12 22v-6\\\"/><path d=\\\"M12 8V2\\\"/><path d=\\\"M4 12H2\\\"/><path d=\\\"M10 12H8\\\"/><path d=\\\"M16 12h-2\\\"/><path d=\\\"M22 12h-2\\\"/><path d=\\\"m15 19-3 3-3-3\\\"/><path d=\\\"m15 5-3-3-3 3\\\"/>\",\n  \"FileStack\": \"<path d=\\\"M21 7h-3a2 2 0 0 1-2-2V2\\\"/><path d=\\\"M21 6v6.5c0 .8-.7 1.5-1.5 1.5h-7c-.8 0-1.5-.7-1.5-1.5v-9c0-.8.7-1.5 1.5-1.5H17Z\\\"/><path d=\\\"M7 8v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H15\\\"/><path d=\\\"M3 12v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H11\\\"/>\",\n  \"Braces\": \"<path d=\\\"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1\\\"/><path d=\\\"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1\\\"/>\",\n  \"CirclePlus\": \"<circle cx=\\\"12\\\" cy=\\\"12\\\" r=\\\"10\\\"/><path d=\\\"M8 12h8\\\"/><path d=\\\"M12 8v8\\\"/>\",\n  \"Bug\": \"<path d=\\\"m8 2 1.88 1.88\\\"/><path d=\\\"M14.12 3.88 16 2\\\"/><path d=\\\"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1\\\"/><path d=\\\"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6\\\"/><path d=\\\"M12 20v-9\\\"/><path d=\\\"M6.53 9C4.6 8.8 3 7.1 3 5\\\"/><path d=\\\"M6 13H2\\\"/><path d=\\\"M3 21c0-2.1 1.7-3.9 3.8-4\\\"/><path d=\\\"M20.97 5c0 2.1-1.6 3.8-3.5 4\\\"/><path d=\\\"M22 13h-4\\\"/><path d=\\\"M17.2 17c2.1.1 3.8 1.9 3.8 4\\\"/>\",\n  \"Rocket\": \"<path d=\\\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\\\"/><path d=\\\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\\\"/><path d=\\\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\\\"/><path d=\\\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\\\"/>\",\n  \"SquareDashedBottomCode\": \"<path d=\\\"M10 9.5 8 12l2 2.5\\\"/><path d=\\\"M14 21h1\\\"/><path d=\\\"m14 9.5 2 2.5-2 2.5\\\"/><path d=\\\"M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2\\\"/><path d=\\\"M9 21h1\\\"/>\",\n  \"Database\": \"<ellipse cx=\\\"12\\\" cy=\\\"5\\\" rx=\\\"9\\\" ry=\\\"3\\\"/><path d=\\\"M3 5V19A9 3 0 0 0 21 19V5\\\"/><path d=\\\"M3 12A9 3 0 0 0 21 12\\\"/>\",\n  \"Zap\": \"<path d=\\\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\\\"/>\",\n  \"MessageSquare\": \"<path d=\\\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\\\"/>\",\n  \"Terminal\": \"<polyline points=\\\"4 17 10 11 4 5\\\"/><line x1=\\\"12\\\" x2=\\\"20\\\" y1=\\\"19\\\" y2=\\\"19\\\"/>\",\n  \"Menu\": \"<line x1=\\\"4\\\" x2=\\\"20\\\" y1=\\\"12\\\" y2=\\\"12\\\"/><line x1=\\\"4\\\" x2=\\\"20\\\" y1=\\\"6\\\" y2=\\\"6\\\"/><line x1=\\\"4\\\" x2=\\\"20\\\" y1=\\\"18\\\" y2=\\\"18\\\"/>\"\n};\n\n// Browser model. The sandbox receives a private port from its owning DSH tab.\nconst colors = ['blue', 'green', 'purple', 'amber', 'pink'],\n  queryFile = null;\nlet snapshot,\n  workspace,\n  folder = '',\n  repoName = '',\n  work = [],\n  stashes = [],\n  people = [],\n  commits = [],\n  branch = '',\n  branches = {},\n  remote = {},\n  tags = {};\nlet dev = 'develop',\n  production = 'main',\n  busy = false,\n  port,\n  visible = true,\n  ticket = 0,\n  limit = 200,\n  stale = false;\nlet commitMap = new Map(),\n  refLabels = new Map(),\n  extraTip;\nconst pending = new Map(),\n  cache = new Map(),\n  prefs = new Map(),\n  drafts = new Map();\nconst repositoryViews = new Map();\nconst repoKey = (id=workspace,sub=folder) => JSON.stringify([id,sub]);\nconst findCommit = (id) => commitMap.get(id);\nconst current = () => findCommit(snapshot?.head) || { id: snapshot?.head || '', parents: [] };\nconst ahead = () => snapshot.ahead;\nconst diffLines = (f) => f.lines;\nfunction counts(files) {\n  return files.reduce(([a, b], f) => [a + (f.plus || 0), b + (f.minus || 0)], [0, 0]);\n}\nfunction ancestry(id) {\n  const set = new Set(),\n    stack = [id];\n  while (stack.length) {\n    const c = findCommit(stack.pop());\n    if (c && !set.has(c.id)) {\n      set.add(c.id);\n      stack.push(...c.parents);\n    }\n  }\n  return set;\n}\nfunction call(action, params = {}) {\n  if (typeof graphConnection !== 'undefined') return graphConnection.request({ workspace, folder, action, ...params });\n  return new Promise((resolve, reject) => {\n    const id = ++ticket;\n    pending.set(id, { resolve, reject });\n    port.postMessage({ ticket: id, body: { workspace, folder, action, ...params } });\n  });\n}\n// Only navigation and drafts cross the private port during hibernation.\n// Never park a live confirmation, or interrupt a Git write.\nlet parkRequest;\nfunction sendRestorableView() {\n  if (visible || parkRequest == null || busy || dialog.open) return;\n  if (!snapshot) {\n    port.postMessage({parkedAt:parkRequest,view:{discover:true}});\n    parkRequest=null;\n    return;\n  }\n  rememberScroll();\n  const state = {\n    workspace, folder, repositoryViews,\n    limit,\n    extraTip,\n    ui: { ...ui, drawer: false },\n    selection: view(),\n    trail,\n    forward,\n    lastView,\n    scrolls,\n    prefs,\n    drafts,\n    sidebar: $('.leftScroll')?.scrollTop || 0,\n    height: root.dataset.resized ? root.style.getPropertyValue('--detail') : '',\n    theme: document.documentElement.dataset.theme,\n  };\n  port.postMessage({ parkedAt: parkRequest, view: state });\n  parkRequest = null;\n}\nasync function resumePanel(state) {\n  if (busy) return;\n  if(state.discover){await openSession(panelSignal());return}\n  workspace = state.workspace;\n  folder = state.folder||'';\n  for(const [key,value] of state.repositoryViews||[])repositoryViews.set(key,value);\n  limit = state.limit;\n  extraTip = state.extraTip;\n  Object.assign(ui, state.ui);\n  setDensity();\n  if (!compact()) ui.smallDetail = false;\n  else if (ui.focusCode) ui.smallDetail = true;\n  trail.push(...state.trail);\n  forward.push(...state.forward);\n  Object.assign(lastView, state.lastView);\n  for (const [target, source] of [\n    [scrolls, state.scrolls],\n    [prefs, state.prefs],\n    [drafts, state.drafts],\n  ])\n    for (const [key, value] of source) target.set(key, value);\n  if (state.height) {\n    root.style.setProperty('--detail', state.height);\n    root.dataset.resized = 'yes';\n  }\n  if (state.theme) document.documentElement.dataset.theme = state.theme;\n  welcome('正在恢复上次查看的位置…');\n  setBusy(true);\n  try {\n    const s = await call('snapshot', { limit, extraTip });\n    lastCheck = performance.now();\n    updateGraph(s);\n    const { authorName, stashId } = state.selection;\n    if (authorName != null) {\n      const index = people.findIndex((p) => p[0] === authorName);\n      ui.author = index < 0 ? '' : String(index);\n    }\n    if (stashId)\n      ui.stash = Math.max(\n        0,\n        stashes.findIndex((item) => item.id === stashId),\n      );\n    render();\n    const sidebar = $('.leftScroll');\n    if (sidebar) sidebar.scrollTop = state.sidebar;\n  } catch (e) {\n    let items = [];\n    try {\n      items = await call('list');\n    } catch {}\n    welcome(e.message, items);\n  } finally {\n    setBusy(false);\n  }\n}\nfunction connectHost() {\n  if (typeof graphConnection === 'undefined') welcome('正在连接 DeepSeek Harness…');\n  function attach(initial, channel) {\n    if (initial.dark || matchMedia('(prefers-color-scheme: dark)').matches)\n      document.documentElement.dataset.theme = 'dark';\n    loadRepoSettings(initial.repositoryPrefs);\n    visible = initial.visible;\n    port = channel;\n    port.onmessage = ({ data }) => {\n      if (data.resume) {\n        resumePanel(data.resume);\n        return;\n      }\n      if (data.park !== undefined) {\n        parkRequest = data.park;\n        sendRestorableView();\n        return;\n      }\n      if ('visible' in data) {\n        visible = data.visible;\n        if (!visible && picker) {\n          if(snapshot)hideRepositories();else {stopScan(picker);paintRepos(picker)}\n        }\n        if (visible) parkRequest = null;\n        if (visible) checkChanges(true);\n        return;\n      }\n      const task = pending.get(data.ticket);\n      if (!task) return;\n      pending.delete(data.ticket);\n      if (data.error) task.reject(new Error(data.error));\n      else task.resolve(data.data);\n    };\n    if (!initial.hasView) {\n      openSession(panelSignal());\n    }\n    dialog.addEventListener('close', sendRestorableView);\n    // No timer or watcher per mounted panel. Use real return and interaction events.\n    document.addEventListener('visibilitychange', () => checkChanges(true));\n    window.addEventListener('focus', () => checkChanges(true));\n    // In a native tab this is the panel boundary. Moving between DSH and\n    // the diff is ordinary interaction, not a return to the application.\n    document.documentElement.addEventListener('pointerenter', () => checkChanges(typeof graphConnection === 'undefined'));\n    document.addEventListener(\n      'pointerdown',\n      (e) => {\n        if(picker){\n          if(picker.box.contains(e.target))return;\n          repositoryOutside(e.target);\n        }\n        if(e.target.closest('[data-do=\"repo\"]'))return;\n        // Writes and explicit refreshes already perform a full state read.\n        if (e.target.closest('#dialog,[data-do=\"refresh\"],[data-do^=\"stage:\"],[data-do^=\"all:\"]')) return;\n        checkChanges(false);\n      },\n      { passive: true },\n    );\n  }\n  if (typeof graphConnection !== 'undefined') attach(graphConnection.initial, graphConnection.port);\n  else\n    addEventListener('message', function init(e) {\n      if (e.source !== parent || e.data?.ready !== 'git-graph-flow' || !e.ports[0]) return;\n      removeEventListener('message', init);\n      attach(e.data, e.ports[0]);\n    });\n  dialog.addEventListener('cancel', (e) => {\n    if (busy) e.preventDefault();\n  });\n}\nfunction welcome(msg, items = []) {\n  root.className = 'welcome';\n  writeHTML(\n    root,\n    '<div class=\"selectRepo\">' +\n      mark +\n      '<h2>Git Graph</h2><p>' +\n      h(msg) +\n      '</p>' +\n      items\n        .map((item) =>\n          btn(\n            'workspace:' + item.id,\n            icon('FolderGit2') + '<span class=\"truncate\">' + h(item.title || item.path) + '</span>',\n            'outline',\n            item.path,\n          ),\n        )\n        .join('') +\n      (port ? btn('repo', icon('RefreshCw') + '重新读取工作区', 'link') : '') +\n      '</div>',\n  );\n}\n// Avoid flashing two fullscreen loading views on fast opens. The history and\n// first preview share the initial paint. Slower repositories get a status.\nasync function openSession(signal) {\n  const timer = setTimeout(() => {\n    if (!signal.aborted && !root.firstChild) {\n      root.className='welcome';\n      writeHTML(root,'<p role=\"status\">正在读取提交和工作区…</p>');\n    }\n  }, 180);\n  try {\n    const withPreview = !compact();\n    const preferred=typeof repoSettings==='undefined'?[]:repoSettings.last;\n    const initial = await call('open', {withPreview,preferred});\n    if (signal.aborted) return;\n    if (initial.snapshot) {\n      workspace = initial.id;\n      folder=initial.folder||'';\n      if(typeof rememberRepository==='function' && (folder||preferred.length))rememberRepository(false);\n      await reload(true, initial.snapshot, initial.firstFiles, withPreview);\n    } else {\n      workspace=initial.id;\n      folder='';\n      await chooseWorkspace(null,initial.items,initial.discover);\n    }\n  } catch (e) {\n    if (signal.aborted) return;\n    let items = [];\n    try { items = await call('list') } catch {}\n    if (!signal.aborted) welcome(e.message,items);\n  } finally {\n    clearTimeout(timer);\n    sendRestorableView();\n  }\n}\n// Drop only the current view's heavy data. Other repositories keep small\n// navigation records, never populated file lists, patches or commit graphs.\nfunction releaseRepository() {\n  clearTimeout(searchTimer);searchTimer=null;restoreFirstPath=null;\n  clearTimeout(inspectorTimer);\n  snapshot = null;\n  limit = 200;\n  extraTip = undefined;\n  trail.length = forward.length = 0;\n  scrolls.clear();\n  loadedPatches.clear();\n  stopPatchObserver();\n  stopPatchObserver = () => {};\n  fileObserver?.disconnect();\n  fileObserver = null;\n  fileWindows = [];\n  displayedFile = null;\n  graphWindow = null;\n  nextPatch = null;\n  resetIndex();\n  commits = [];\n  commitMap.clear();\n  refLabels.clear();\n  work = [];\n  stashes = [];\n  people = [];\n  branches = {};\n  tags = {};\n  remote = {};\n  cache.clear();\n  for (const key of Object.keys(lastView)) delete lastView[key];\n  displayed = null;\n  const oldSide=$('.leftScroll');\n  if(oldSide)oldSide.scrollTop=0;\n  Object.assign(ui, {drawer:false,closed:new Set(),stash:0,page:'graph',ref:'',query:'',author:'',\n    base:null,path:null,selection:null,live:false,shown:true,expanded:false,smallDetail:false,\n    focusCode:false,split:false,wrap:false,tree:false,draft:''});\n}\nlet checking = false,\n  lastCheck = -Infinity;\nasync function checkChanges(returning = false) {\n  if (performance.now() - lastCheck < (returning ? 2000 : 15000)) return;\n  if (typeof picker!=='undefined' && picker) return;\n  if (checking || busy || !visible || !snapshot || stale || document.hidden || !root.clientWidth) return;\n  const current = snapshot;\n  checking = true;\n  lastCheck = performance.now();\n  try {\n    const token = await call('check');\n    if (snapshot === current && token !== current.token && !busy) {\n      stale = true;\n      const bar = $('footer');\n      if (bar) replaceHTML(bar, footer());\n    }\n  } catch {\n  } finally {\n    checking = false;\n  }\n}\nfunction footer() {\n  const op = snapshot.operation,\n    conflict = work.some((f) => f.conflict);\n  const attention = stale\n    ? btn('refresh', icon('RefreshCw', 13) + '仓库有更新，点击刷新', 'link')\n    : op || conflict\n      ? btn('operation', icon('GitMerge', 14) + (conflict ? '解决冲突' : op + ' 进行中'), 'dangerText')\n      : '';\n  return (\n    '<footer>' +\n    btn(\n      'repo',\n      '<span class=\"led\"></span><span class=\"truncate\">' + h(repoName) + '</span>',\n      'workspaceBtn',\n    ) +\n    '<span class=\"spacer\"></span>' +\n    attention +\n    '<span class=\"statusText\">' +\n    (ui.page === 'graph'\n      ? visibleHistory().length + ' 条提交'\n      : ui.page === 'work'\n        ? work.length + ' 个更改'\n        : stashes.length + ' 条储藏') +\n    '</span>' +\n    ib('refresh', 'RefreshCw', '刷新仓库') +\n    '</footer>'\n  );\n}\nfunction loadOlder() {\n  return !snapshot.more\n    ? ''\n    : limit < 3000\n      ? btn('older', '加载更早的提交', 'link older')\n      : '<p class=\"hint older\">已加载最近 3000 条提交</p>';\n}\nfunction updateGraph(s) {\n  resetIndex();\n  snapshot = s;\n  repoName = folder || s.name;\n  stale = false;\n  branch = s.branch || '分离 HEAD · ' + short(s.head);\n  branches = Object.assign(Object.create(null), s.branches);\n  remote = Object.assign(Object.create(null), s.remote);\n  tags = Object.assign(Object.create(null), s.tags);\n  ({ production, dev } = prefs.get(repoKey()) || {\n    production: branches.main ? 'main' : branches.master ? 'master' : 'main',\n    dev: 'develop',\n  });\n  const workingScope = { work: true, staged: false },\n    stagedScope = { work: true, staged: true };\n  work = s.work;\n  for (let i = 0; i < work.length; i++) {\n    const f = work[i];\n    decorate(f, f.staged ? stagedScope : workingScope);\n    f.workIndex = i;\n  }\n  stashes = s.stashes;\n  commits = s.commits;\n  commitMap = new Map();\n  for (let i = 0; i < commits.length; i++) {\n    const { id, parents, msg, when, author } = commits[i];\n    const c = (commits[i] = { id, parents, msg, when, author, ordinal: i, lane: 0, who: 0 });\n    commitMap.set(id, c);\n  }\n  const author = people[ui.author]?.[0],\n    byAuthor = new Map(),\n    lanes = [];\n  refLabels = new Map();\n  function addBadge(id, label, ref, icon) {\n    if (!refLabels.has(id)) refLabels.set(id, []);\n    const items = refLabels.get(id);\n    const badge = { label, ref, icon, cls: icon === 'Tag' ? 'amber' : tagColor(id) };\n    if (ref === branch) items.unshift(badge);\n    else items.push(badge);\n  }\n  people = [];\n  function reserve(id, preferred) {\n    const i = lanes.indexOf(id);\n    if (i >= 0) return i;\n    const empty = lanes.indexOf(null);\n    const lane = preferred ?? (empty === -1 ? lanes.length : empty);\n    lanes[lane] = id;\n    return lane;\n  }\n  // Reserve the current branch for the working tree even when a different tip is newer.\n  if (s.head) reserve(s.head, 0);\n  for (const c of commits) {\n    // Reuse known IDs and author names in the history.\n    for (let j = 0; j < c.parents.length; j++) c.parents[j] = commitMap.get(c.parents[j])?.id || c.parents[j];\n    c.lane = reserve(c.id);\n    lanes[c.lane] = null;\n    c.parents.forEach((id, k) => reserve(id, k ? undefined : c.lane));\n    if (!byAuthor.has(c.author)) {\n      byAuthor.set(c.author, people.length);\n      people.push([\n        c.author,\n        Array.from(c.author).slice(0, 2).join('').toUpperCase(),\n        colors[people.length % colors.length],\n      ]);\n    }\n    c.who = byAuthor.get(c.author);\n    c.author = people[c.who][0];\n  }\n  for (const [name, id] of Object.entries(branches)) addBadge(id, name, name, 'GitBranch');\n  for (const [name, id] of Object.entries(remote))\n    if (branches[name] !== id) addBadge(id, 'origin/' + name, 'origin/' + name, 'Cloud');\n  for (const [name, id] of Object.entries(tags)) addBadge(id, name, 'tag/' + name, 'Tag');\n  ui.author = byAuthor.has(author) ? String(byAuthor.get(author)) : '';\n}\nfunction repairView() {\n  if (!snapshot) return;\n  if (compact() && ui.expanded) {\n    ui.expanded = false;\n    if (ui.shown) ui.smallDetail = true;\n  }\n  if (!people[ui.author]) ui.author = '';\n  if (ui.ref && !refId(ui.ref)) ui.ref = '';\n  if (ui.base && !commitMap.has(ui.base)) ui.base = null;\n  if (!stashes[ui.stash]) ui.stash = 0;\n  if (!commits.length) {\n    ui.shown = false;\n    ui.selection = '';\n    ui.live = false;\n    if (ui.page === 'graph') ui.expanded = ui.focusCode = ui.smallDetail = false;\n  } else if (!commitMap.has(ui.selection) && !ui.live) {\n    ui.selection = findCommit(snapshot.head)?.id || commits[0].id;\n    ui.base = null;\n    ui.path = null;\n  }\n  if (ui.live && !work.length) {\n    ui.live = false;\n    ui.focusCode = false;\n    ui.smallDetail = false;\n  }\n  if ((ui.page === 'work' && !work.length) || (ui.page === 'stash' && !stashes.length))\n    ui.smallDetail = ui.focusCode = false;\n}\nfunction setBusy(on) {\n  busy = on;\n  document.body.toggleAttribute('data-busy', on);\n  if ($('#ok')) $('#ok').disabled = on;\n  if (!on) sendRestorableView();\n}\nasync function reload(reset = false, initial, firstFiles, waited = false) {\n  const item = stashes[ui.stash]?.id;\n  const oldSelection = ui.selection;\n  const s = initial || await call('snapshot', { limit, extraTip });\n  for (const file of loadedPatches.keys()) if (file.scope?.work || file.scope?.stash) dropPatch(file);\n  // Only immutable commit pairs are eligible for reuse across refreshes.\n  for (const [key, list] of cache) {\n    if (list.pending || list.reason || list[0]?.scope.stash) cache.delete(key);\n  }\n  lastCheck = performance.now();\n  updateGraph(s);\n  ui.stash = Math.max(\n    0,\n    stashes.findIndex((v) => v.id === item),\n  );\n  if (reset) {\n    if (!s.commits.length) openPage('work');\n    else {\n      // Start the first immutable read before painting. Slow repositories\n      // still get an interactive history after a short, bounded wait.\n      if (!compact() && typeof graphConnection !== 'undefined') {\n        const tip = findCommit(s.head) || commits[0];\n        const first = getFiles({from:tip.parents[0],to:tip.id},true,firstFiles);\n        if (firstFiles) await first.ready;\n        else if (!waited && first.ready) {\n          let wake;\n          const deadline = new Promise(resolve => {wake=setTimeout(resolve,65)});\n          await Promise.race([first.ready,deadline]);\n          clearTimeout(wake);\n        }\n        if(graphConnection.signal.aborted)return;\n      }\n      home();\n    }\n  } else {\n    render();\n    if (oldSelection && oldSelection !== ui.selection) notify('原提交不在当前历史中，已定位到最近提交。');\n  }\n}\nasync function jumpToRef(action, key) {\n  extraTip = action === 'filter' ? refId(key) : key;\n  setBusy(true);\n  try {\n    await reload();\n    checkpoint();\n    if (action === 'filter') filter(key);\n    else {\n      clearFilter();\n      ui.page = 'graph';\n      choose(key, current().id);\n    }\n  } catch (e) {\n    notify(e.message);\n  } finally {\n    setBusy(false);\n  }\n}\nasync function refresh(reset = false) {\n  if (busy) return;\n  setBusy(true);\n  try {\n    await reload(reset);\n  } catch (e) {\n    if (!snapshot) {\n      let items = [];\n      try {\n        items = await call('list');\n      } catch {}\n      welcome(e.message, items);\n    } else notify(e.message);\n  } finally {\n    setBusy(false);\n  }\n}\nfunction decorate(f, scope) {\n  f.scope = scope;\n  f.key = (f.staged ? 'i:' : 'f:') + encodeURIComponent(f.path);\n  return f;\n}\n// Details and patches are lazy. Stale responses can populate only their own object.\nfunction redraw() {\n  const input = document.activeElement,\n    focus = ['query', 'message'].includes(input?.id);\n  const [a, b] = focus ? [input.selectionStart, input.selectionEnd] : [];\n  render();\n  if (focus) {\n    const el = $('#' + input.id);\n    if (el) {\n      el.focus({ preventScroll: true });\n      el.setSelectionRange(a, b);\n    }\n  }\n}\n// Show matching graph rows immediately, but read only the settled result from Git.\nlet searchTimer, restoreFirstPath=null;\nfunction deferSearchDetails() {\n  clearTimeout(searchTimer);\n  searchTimer = setTimeout(() => {\n    searchTimer = null;\n    if (snapshot && ui.page === 'graph' && ui.shown && !ui.live && (!compact() || ui.smallDetail)) redraw();\n  }, 140);\n}\nfunction getFiles(scope,opening=false,provided) {\n  const key = JSON.stringify(scope);\n  if (cache.has(key)) {\n    const list = cache.get(key);\n    cache.delete(key);\n    cache.set(key, list);\n    return list;\n  }\n  if (searchTimer && !scope.stash) return Object.assign([], { pending: true, reason: '正在筛选提交…' });\n  const list = Object.assign([], { pending: true, reason: '正在读取变更文件…' });\n  cache.set(key, list);\n  trimFileCache();\n  const active = () =>\n    ui.page === 'graph' &&\n    ui.shown &&\n    !ui.live &&\n    ui.selection === scope.to &&\n    (ui.base || findCommit(ui.selection)?.parents[0]) === scope.from;\n  const first = opening || !scope.stash && (!ui.path || ui.path===restoreFirstPath) && active() && !compact();\n  if(!scope.stash)restoreFirstPath=null;\n  const read = provided ? Promise.resolve(provided) : call('files', first ? { ...scope, withPreview: true } : scope);\n  list.ready = read\n    .then((data) => {\n      if (cache.get(key) !== list) return;\n      const entries = Array.isArray(data) ? data : data.entries;\n      for(const f of entries)list.push(decorate(f,scope));\n      trimFileCache();\n      list.reason='';\n      const available = (opening && !ui.selection) || (active() && (!ui.path || ui.path===list[0]?.key));\n      if(first && data.preview && list[0] && available) {\n        if(data.preview.reason) list[0].reason = data.preview.reason;\n        else parsePatch(list[0], data.preview.raw);\n      }\n    })\n    .catch((e) => (list.reason = e.message))\n    .finally(() => {\n      list.pending = false;\n      delete list.ready;\n      if (cache.get(key) !== list) return;\n      if (scope.stash) {\n        if (ui.page === 'stash' && stashes[ui.stash]?.id === scope.stash) redraw();\n      } else if (active()) redrawDetails();\n    });\n  return list;\n}\nconst changedFiles = (from, to) => getFiles({ from, to });\nconst stashFiles = (item) => getFiles({ stash: item.id });\n// The most recently requested list always fits, even if it alone exceeds the budget.\n// Older lists and their preview data leave together. A slow response cannot displace the active one.\nfunction trimFileCache() {\n  let total = 0;\n  for (const list of cache.values()) total += list.length;\n  while (cache.size > 1 && (cache.size > 8 || total > 160)) {\n    const [key, list] = cache.entries().next().value;\n    cache.delete(key);\n    total -= list.length;\n    for (const file of list) if (loadedPatches.has(file)) dropPatch(file);\n  }\n}\nconst loadedPatches = new Map();\nfunction dropPatch(f) {\n  loadedPatches.delete(f);\n  delete f.lines;\n  delete f.range;\n}\nfunction keepPatch(f, size = loadedPatches.get(f)) {\n  if (!size) return;\n  loadedPatches.delete(f);\n  loadedPatches.set(f, size);\n  let total = 0;\n  for (const cost of loadedPatches.values()) total += cost;\n  while (loadedPatches.size > 1 && (loadedPatches.size > 6 || total > 96 * 1024)) {\n    dropPatch(loadedPatches.keys().next().value);\n    total = 0;\n    for (const cost of loadedPatches.values()) total += cost;\n  }\n}\nfunction parsePatch(f, raw) {\n  const data = readPatch(raw);\n  f.lines = data;\n  f.range = data.range;\n  if (f.untracked) f.plus = data.plus;\n  keepPatch(f, data.cost);\n}\nfunction patchBody(f) {\n  if (f.binary) return empty('FileDiff', '二进制文件，无法显示文本差异。');\n  if (searchTimer && !f.scope.work && !f.scope.stash) return empty('FileDiff', '正在筛选提交…');\n  if (!f.pending && !f.reason && (!compact() || ui.focusCode)) {\n    f.pending = true;\n    const s = snapshot;\n    call('patch', { ...f.scope, path: f.path, extra: f.extra, token: s.token })\n      .then((data) => {\n        if (\n          displayedFile !== f ||\n          !snapshot ||\n          (f.scope.work ? s !== snapshot : !cache.get(JSON.stringify(f.scope))?.includes(f))\n        )\n          return;\n        if (data.reason) f.reason = data.reason;\n        else parsePatch(f, data.raw);\n      })\n      .catch((e) => (f.reason = e.message))\n      .finally(() => {\n        f.pending = false;\n        if (\n          ui.path === f.key &&\n          (s === snapshot ||\n            (!f.scope.work && !f.scope.stash && cache.get(JSON.stringify(f.scope))?.includes(f)))\n        )\n          redrawPatch(f);\n      });\n  }\n  return empty('FileDiff', f.reason || '正在读取差异…');\n}\n\nconst dialogCaption = () => repoName;\n\n// The host alone resolves paths. The sidebar stores workspace IDs and relative\n// paths. Never put a patch, status, draft or absolute path into localStorage.\nconst panelSignal = () =>\n  typeof graphConnection === 'undefined' ? { aborted: false } : graphConnection.signal;\nconst repoSettings = { depth: 3, recent: [], stars: [], last: [] };\nconst discovered = new Map(),\n  summaries = new Map();\nlet picker,\n  pickerGeneration = 0;\nconst idOf = (r) => repoKey(r.id, r.folder);\nconst currentRepo = (r) => !!snapshot && idOf(r) === repoKey();\nfunction loadRepoSettings(value = {}) {\n  if (Number.isInteger(value.depth) && value.depth >= 1 && value.depth <= 12)\n    repoSettings.depth = value.depth;\n  for (const key of ['recent', 'stars', 'last']) {\n    if (Array.isArray(value[key]))\n      repoSettings[key] = value[key]\n        .filter(\n          (r) => r && typeof r.id === 'string' && typeof r.folder === 'string' && r.folder.length <= 4096,\n        )\n        .slice(0, 32)\n        .map(({ id, folder }) => ({ id, folder }));\n  }\n}\nfunction saveRepoSettings() {\n  call('saveRepos', { value: repoSettings }).catch(() => {});\n}\nfunction rememberRepository(explicit) {\n  if (!workspace) return;\n  const ref = { id: workspace, folder };\n  if (!explicit) {\n    const last = repoSettings.last.find((r) => r.id === workspace);\n    if (!folder && !last) return;\n    if (last?.folder === folder && repoSettings.recent[0] && idOf(repoSettings.recent[0]) === repoKey())\n      return;\n  }\n  repoSettings.last = repoSettings.last.filter((r) => r.id !== workspace);\n  if (folder) repoSettings.last.unshift(ref);\n  repoSettings.last.length = Math.min(24, repoSettings.last.length);\n  repoSettings.recent = [ref, ...repoSettings.recent.filter((r) => idOf(r) !== repoKey())].slice(0, 6);\n  saveRepoSettings();\n}\nfunction saveRepositoryView() {\n  if (!snapshot) return;\n  const key = repoKey();\n  rememberScroll();\n  if (ui.draft) drafts.set(key, ui.draft);\n  else drafts.delete(key);\n  repositoryViews.delete(key);\n  const { draft, ...state } = ui;\n  repositoryViews.set(key, {\n    state: { ...state, drawer: false },\n    selection: view(),\n    limit,\n    extraTip,\n    firstPath:\n      displayedFile && [...cache.values()].some((list) => list[0] === displayedFile) ? ui.path : null,\n    trail: trail.slice(-16),\n    forward: forward.slice(-16),\n    lastView: { ...lastView },\n    scrolls: [...scrolls].slice(-48),\n    sidebar: $('.leftScroll')?.scrollTop || 0,\n    height: root.dataset.resized ? root.style.getPropertyValue('--detail') : '',\n  });\n  if (repositoryViews.size > 10) repositoryViews.delete(repositoryViews.keys().next().value);\n}\nfunction restoreRepositoryView(saved) {\n  restoreFirstPath = saved.firstPath;\n  Object.assign(ui, saved.state, { draft: drafts.get(repoKey()) || '' });\n  trail.push(...saved.trail);\n  forward.push(...saved.forward);\n  Object.assign(lastView, saved.lastView);\n  for (const [k, v] of saved.scrolls) scrolls.set(k, v);\n  if (saved.height) {\n    root.dataset.resized = 'yes';\n    root.style.setProperty('--detail', saved.height);\n  }\n  const { authorName, stashId } = saved.selection;\n  if (authorName != null) {\n    const i = people.findIndex((p) => p[0] === authorName);\n    ui.author = i < 0 ? '' : String(i);\n  }\n  if (stashId)\n    ui.stash = Math.max(\n      0,\n      stashes.findIndex((s) => s.id === stashId),\n    );\n  setDensity();\n  if (!compact()) ui.smallDetail = false;\n  else if (ui.focusCode) ui.smallDetail = true;\n  render();\n  const sidebar = $('.leftScroll');\n  if (sidebar) sidebar.scrollTop = saved.sidebar;\n}\n// Validate the new target and read its snapshot first. A missing folder\n// must not discard the old review or leave an operation targeting the wrong repo.\nasync function switchRepository(ref) {\n  if (busy) return;\n  if (currentRepo(ref)) {\n    hideRepositories();\n    return;\n  }\n  const from = picker;\n  if (from) stopScan(from);\n  const key = idOf(ref),\n    saved = repositoryViews.get(key);\n  setBusy(true);\n  try {\n    const result = await call('selectRepo', {\n      workspace: ref.id,\n      folder: ref.folder,\n      withPreview: !saved && !compact(),\n      limit: saved?.limit,\n      extraTip: saved?.extraTip,\n    });\n    if (panelSignal().aborted || from !== picker) return;\n    if (result.id !== ref.id || result.folder !== ref.folder || !result.snapshot)\n      throw Error('仓库选择已变化，请重试。');\n    saveRepositoryView();\n    hideRepositories();\n    releaseRepository();\n    root.style.removeProperty('--detail');\n    delete root.dataset.resized;\n    workspace = ref.id;\n    folder = ref.folder;\n    ui.draft = drafts.get(key) || '';\n    if (saved) {\n      repositoryViews.delete(key);\n      limit = saved.limit;\n      extraTip = saved.extraTip;\n      lastCheck = performance.now();\n      updateGraph(result.snapshot);\n      restoreRepositoryView(saved);\n    } else {\n      setDensity();\n      await reload(true, result.snapshot, result.firstFiles, true);\n    }\n    rememberRepository(true);\n  } catch (e) {\n    const message = '无法打开仓库。' + e.message;\n    if (picker) {\n      picker.message = message;\n      picker.error = message;\n      paintRepos(picker);\n    } else if (snapshot) notify(message);\n    else welcome(message);\n  } finally {\n    setBusy(false);\n  }\n}\nfunction stopScan(p) {\n  const job = p.job;\n  if (!job) return;\n  p.job = null;\n  if (job.cursor) call('cancelScan', { workspace: job.id, cursor: job.cursor }).catch(() => {});\n  p.message = '已停止扫描，保留已发现的仓库';\n}\nfunction hideRepositories() {\n  pickerGeneration++;\n  if (!picker) return;\n  summaries.clear();\n  stopScan(picker);\n  clearTimeout(picker.hover);\n  picker.box.remove();\n  picker = null;\n}\nfunction repositoryOutside(target) {\n  if (picker && snapshot && !busy && !picker.box.contains(target) && !target.closest('[data-do=\"repo\"]'))\n    hideRepositories();\n}\nconst repoPath = (w, r) => w.path.replace(/[\\\\/]$/, '') + (r.folder ? '/' + r.folder : '');\nfunction dedupeGroups(items, groups, id) {\n  const seen = new Set(),\n    result = new Map();\n  // Prefer the selected workspace when the same real directory is also\n  // registered independently. Distinct worktrees remain distinct entries.\n  for (const w of [...items].sort((a, b) => Number(b.id === id) - Number(a.id === id))) {\n    const rows = [];\n    for (const r of groups.get(w.id) || []) {\n      const path = repoPath(w, r);\n      if (seen.has(path)) continue;\n      seen.add(path);\n      rows.push({\n        ...r,\n        id: w.id,\n        name: r.name || r.folder.split('/').pop() || w.title,\n        workspaceTitle: w.title,\n      });\n    }\n    result.set(w.id, rows);\n  }\n  return result;\n}\nfunction repoGroups(p) {\n  const groups = new Map();\n  for (const w of p.items) {\n    const known = discovered.get(w.id);\n    const rows = known?.path === w.path ? known.rows.slice() : [];\n    const add = (r) => {\n      if (!rows.some((v) => v.folder === r.folder)) rows.push(r);\n    };\n    if (w.root) add({ folder: '', name: w.title });\n    if (snapshot && workspace === w.id) add({ folder, name: snapshot.name });\n    if (!known)\n      for (const r of [...repoSettings.stars, ...repoSettings.recent]) if (r.id === w.id && r.folder) add(r);\n    groups.set(\n      w.id,\n      rows.sort((a, b) => a.folder.localeCompare(b.folder)),\n    );\n  }\n  return dedupeGroups(p.items, groups, workspace);\n}\nasync function scanRepositories(p, targets, auto = false) {\n  stopScan(p);\n  const job = (p.job = { visited: 0, skipped: 0, limited: false, errors: [], last: performance.now() });\n  const found = new Set();\n  p.message = '正在扫描…';\n  paintRepos(p);\n  for (const w of targets) {\n    if (p.job !== job) return;\n    const rows = [];\n    job.id = w.id;\n    job.drawn = 0;\n    p.folded.delete(w.id);\n    let page,\n      previous = 0;\n    try {\n      do {\n        page = await call('scan', { workspace: w.id, depth: repoSettings.depth, cursor: job.cursor });\n        if (p.job !== job || panelSignal().aborted) {\n          if (page.cursor) call('cancelScan', { workspace: w.id, cursor: page.cursor }).catch(() => {});\n          return;\n        }\n        job.cursor = page.cursor;\n        job.visited += page.visited - previous;\n        previous = page.visited;\n        for (const row of page.items) found.add(repoPath(w, row));\n        rows.push(...page.items);\n        discovered.set(w.id, { path: w.path, rows });\n        if (!page.cursor) {\n          job.skipped += page.skipped;\n          job.limited ||= page.limited;\n          w.root = rows.some((v) => !v.folder);\n        }\n        // Paint large scans at most eight times a second. A short scan needs\n        // just its final result. Do not parse all rows again for a counter.\n        if ((page.cursor || w !== targets.at(-1)) && performance.now() - job.last >= 125) {\n          p.message = '正在扫描 ' + w.title + ' · ' + job.visited + ' 个目录';\n          if (rows.length !== job.drawn || !page.cursor) paintRepos(p);\n          else if (!p.box.querySelector('.repoQuery').value)\n            p.box.querySelector('.repoHint').textContent = p.message;\n          job.drawn = rows.length;\n          job.last = performance.now();\n        }\n      } while (job.cursor);\n    } catch (e) {\n      if (p.job !== job) return;\n      job.errors.push(w.title + ' · ' + e.message);\n      job.cursor = undefined;\n    }\n  }\n  if (p.job !== job) return;\n  p.job = null;\n  const count = found.size;\n  p.message =\n    (count ? '发现 ' + count + ' 个仓库' : '未发现仓库，可调高扫描深度') +\n    ' · ' +\n    job.visited +\n    ' 个目录' +\n    (job.skipped ? ' · 跳过 ' + job.skipped + ' 个不可读目录' : '') +\n    (job.limited ? ' · 已达扫描上限，请缩小工作区' : '') +\n    (job.errors.length ? ' · ' + job.errors.join(' / ') : '');\n  if (\n    auto &&\n    !snapshot &&\n    count === 1 &&\n    !job.skipped &&\n    !job.limited &&\n    !job.errors.length &&\n    !p.interacted\n  ) {\n    const id = targets[0].id;\n    await switchRepository({ id, folder: discovered.get(id).rows[0].folder });\n  } else paintRepos(p);\n}\nconst starGlyph =\n  '<svg aria-hidden=\"true\" width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"><path d=\"m12 3 2.8 5.7 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z\"/></svg>';\nfunction repoStatus(r) {\n  const s = currentRepo(r) ? { branch, changes: work.length } : summaries.get(idOf(r));\n  return s\n    ? '<span class=\"repoBranch\">' +\n        icon('GitBranch', 13) +\n        '<span class=\"truncate\">' +\n        h(s.branch) +\n        '</span></span>' +\n        (s.changes ? tiny(s.changes) : '')\n    : '';\n}\nfunction repositoryRow(p, r, shortcut = false) {\n  const idx = p.refs.push(r) - 1;\n  const active = currentRepo(r),\n    starred = repoSettings.stars.some((v) => idOf(v) === idOf(r));\n  const path = (shortcut ? r.workspaceTitle + ' / ' : '') + (r.folder || '工作区根目录');\n  const type = r.kind === 'worktree' ? 'Worktree' : r.kind === 'submodule' ? '子模块' : '';\n  return (\n    '<div class=\"repoRow' +\n    (active ? ' active' : '') +\n    '\" data-row-id=\"' +\n    idx +\n    '\">' +\n    '<button type=\"button\" class=\"repoChoice\" data-pick=\"' +\n    idx +\n    '\" aria-label=\"' +\n    h((active ? '当前仓库 ' : '打开仓库 ') + r.workspaceTitle + ' / ' + (r.folder || r.name)) +\n    '\" aria-pressed=\"' +\n    active +\n    '\">' +\n    (active ? icon('Check', 16) : icon('FolderGit2', 16)) +\n    '<span class=\"repoDesc\"><strong class=\"truncate\">' +\n    h(r.name) +\n    '</strong><small class=\"truncate\" title=\"' +\n    h(path) +\n    '\">' +\n    h(path) +\n    '</small></span>' +\n    (type ? '<small class=\"repoType\">' + type + '</small>' : '') +\n    '<span class=\"repoMeta\">' +\n    repoStatus(r) +\n    '</span></button>' +\n    '<button class=\"ico repoStar\" type=\"button\" data-star=\"' +\n    idx +\n    '\" aria-label=\"' +\n    h((starred ? '取消收藏 ' : '收藏 ') + path) +\n    '\" aria-pressed=\"' +\n    starred +\n    '\">' +\n    starGlyph +\n    '</button></div>'\n  );\n}\nfunction paintRepos(p) {\n  if (picker !== p) return;\n  const field = p.box.querySelector('.repoQuery'),\n    needle = field.value.trim().toLowerCase();\n  const match = (r) =>\n    !needle || [r.name, r.folder, r.workspaceTitle].some((x) => x.toLowerCase().includes(needle));\n  p.groups = repoGroups(p);\n  p.refs = [];\n  const index = new Map();\n  if (!needle && (repoSettings.stars.length || repoSettings.recent.length)) {\n    for (const rows of p.groups.values()) for (const r of rows) index.set(idOf(r), r);\n  }\n  const section = (title, list) => {\n    const refs = list.map((r) => index.get(idOf(r))).filter(Boolean);\n    return refs.length\n      ? '<h3 class=\"repoSection\">' + title + '</h3>' + refs.map((r) => repositoryRow(p, r, true)).join('')\n      : '';\n  };\n  const stars = new Set(repoSettings.stars.map(idOf));\n  let markup = needle\n    ? ''\n    : section('收藏', repoSettings.stars) +\n      section(\n        '最近使用',\n        repoSettings.recent.filter((r) => !stars.has(idOf(r)) && !currentRepo(r)).slice(0, 3),\n      );\n  let hits = 0;\n  for (const [i, w] of p.items.entries()) {\n    const rows = p.groups.get(w.id).filter(match);\n    if (needle && !rows.length) continue;\n    hits += rows.length;\n    const folded = !needle && p.folded.has(w.id),\n      n = p.sizes.get(w.id) || 24;\n    markup +=\n      '<div class=\"repoGroup\"><button type=\"button\" class=\"repoFold\" data-fold=\"' +\n      i +\n      '\" aria-expanded=\"' +\n      !folded +\n      '\" title=\"' +\n      h(w.path) +\n      '\">' +\n      icon(folded ? 'ChevronRight' : 'ChevronDown', 14) +\n      '<span class=\"truncate\">' +\n      h(w.title) +\n      '</span>' +\n      (w.active ? '<small>当前会话</small>' : '') +\n      (rows.length || discovered.has(w.id) ? tiny(rows.length) : '') +\n      '</button>' +\n      '<button type=\"button\" data-scan=\"' +\n      i +\n      '\" class=\"repoScanOne\" aria-label=\"' +\n      h('扫描 ' + w.title + ' 的子目录') +\n      '\" ' +\n      (p.job ? 'disabled' : '') +\n      '>' +\n      icon('RefreshCw', 13) +\n      ' 扫描</button></div>';\n    if (folded) continue;\n    if (rows.length) {\n      markup += rows\n        .slice(0, n)\n        .map((r) => repositoryRow(p, r))\n        .join('');\n      if (rows.length > n)\n        markup +=\n          '<button type=\"button\" class=\"repoMore\" data-more=\"' +\n          i +\n          '\">再显示 ' +\n          Math.min(rows.length - n, 24) +\n          ' 个仓库</button>';\n    } else\n      markup +=\n        '<div class=\"repoEmpty\">' +\n        (p.job?.id === w.id\n          ? '正在查找仓库…'\n          : discovered.has(w.id)\n            ? '未找到仓库，可增加扫描深度'\n            : '点击扫描查找子目录中的仓库') +\n        '</div>';\n  }\n  const body = p.box.querySelector('.repoResults');\n  const top = body.scrollTop;\n  writeHTML(\n    body,\n    markup ||\n      '<div class=\"repoEmpty\">' +\n        (needle ? '没有匹配的仓库，试试相对路径' : '请先在 DSH 添加工作区') +\n        '</div>',\n  );\n  body.scrollTop = top;\n  const all = p.box.querySelector('[data-all]'),\n    scan = p.box.querySelector('[data-current]');\n  all.disabled = !!p.job || !p.items.length;\n  scan.textContent = p.job ? '停止扫描' : '扫描子目录';\n  scan.disabled = !p.items.length;\n  p.box.querySelector('.repoDepth').disabled = !!p.job;\n  p.box.querySelector('.repoHint').textContent =\n    p.error || (needle ? '匹配 ' + hits + ' 个仓库' : p.message || '选择仓库即可切换，当前会话保持不变');\n}\nfunction previewRepository(p, row) {\n  clearTimeout(p.hover);\n  if (!row) return;\n  const ref = p.refs[+row.dataset.rowId];\n  if (!ref || currentRepo(ref) || summaries.has(idOf(ref))) return;\n  p.hover = setTimeout(async () => {\n    if (!row.isConnected || picker !== p || p.job || busy || !visible) return;\n    try {\n      const summary = await call('summary', { workspace: ref.id, folder: ref.folder });\n      if (picker !== p || !row.isConnected) return;\n      if (summaries.size >= 24) summaries.delete(summaries.keys().next().value);\n      summaries.set(idOf(ref), summary);\n      writeHTML(row.querySelector('.repoMeta'), repoStatus(ref));\n    } catch {}\n  }, 180);\n}\nfunction pickerClick(p, event) {\n  const button = event.target.closest('button');\n  if (!button || busy || picker !== p) return;\n  const d = button.dataset;\n  p.interacted = true;\n  p.error = '';\n  if ('dismissPicker' in d) {\n    hideRepositories();\n    return;\n  }\n  if ('pick' in d) {\n    switchRepository(p.refs[+d.pick]);\n    return;\n  }\n  if ('star' in d) {\n    const r = p.refs[+d.star],\n      idx = repoSettings.stars.findIndex((v) => idOf(v) === idOf(r));\n    if (idx >= 0) repoSettings.stars.splice(idx, 1);\n    else if (repoSettings.stars.length < 32) repoSettings.stars.unshift({ id: r.id, folder: r.folder });\n    else p.message = '最多可收藏 32 个仓库';\n    saveRepoSettings();\n  }\n  if ('fold' in d) {\n    const w = p.items[+d.fold];\n    if (p.folded.has(w.id)) p.folded.delete(w.id);\n    else p.folded.add(w.id);\n  }\n  if ('more' in d) {\n    const w = p.items[+d.more];\n    p.sizes.set(w.id, (p.sizes.get(w.id) || 24) + 24);\n  }\n  if ('current' in d && p.job) {\n    stopScan(p);\n    paintRepos(p);\n    return;\n  }\n  if ('all' in d || 'scan' in d || 'current' in d) {\n    const targets =\n      'all' in d ? p.items : [p.items[+d.scan] || p.items.find((w) => w.id === workspace) || p.items[0]];\n    p.box.querySelector('.repoQuery').value = '';\n    summaries.clear();\n    scanRepositories(p, targets);\n    return;\n  }\n  paintRepos(p);\n}\nasync function chooseWorkspace(at, items, auto = false) {\n  if (picker && snapshot) {\n    hideRepositories();\n    return;\n  }\n  hideRepositories();\n  const generation = pickerGeneration;\n  try {\n    items = items || (await call('catalog'));\n    if (panelSignal().aborted || generation !== pickerGeneration || busy) return;\n    const paths = new Map(items.map((w) => [w.id, w.path]));\n    for (const [id, cached] of discovered) if (paths.get(id) !== cached.path) discovered.delete(id);\n    closeMenu();\n    hideTip();\n    summaries.clear();\n    const pinned = workspace || items.find((w) => w.active)?.id || items[0]?.id;\n    items.sort((a, b) => Number(b.id === pinned) - Number(a.id === pinned));\n    const box = document.createElement('section');\n    box.className = 'repoFinder' + (snapshot ? ' floating' : ' standalone');\n    box.setAttribute('aria-label', '仓库选择器');\n    const p = (picker = {\n      box,\n      items,\n      folded: new Set(items.filter((w) => w.id !== pinned).map((w) => w.id)),\n      sizes: new Map(),\n    });\n    writeHTML(\n      box,\n      '<div class=\"repoHeading\">' +\n        icon('FolderGit2', 19) +\n        '<h2>' +\n        (snapshot ? '切换仓库' : '选择 Git 仓库') +\n        '</h2><span class=\"spacer\"></span>' +\n        (snapshot\n          ? '<button type=\"button\" class=\"ico\" aria-label=\"关闭仓库选择器\" data-dismiss-picker>' +\n            icon('X', 16) +\n            '</button>'\n          : '') +\n        '</div>' +\n        '<label class=\"repoSearch\">' +\n        icon('Search', 16) +\n        '<input type=\"search\" class=\"repoQuery\" aria-label=\"搜索仓库名称或路径\" placeholder=\"搜索仓库名称或路径\" autocomplete=\"off\"></label>' +\n        '<div class=\"repoResults\"></div><div role=\"status\" class=\"repoHint\"></div>' +\n        '<div class=\"repoControls\"><label>深度 <select class=\"repoDepth\" aria-label=\"扫描深度\">' +\n        Array.from(\n          { length: 12 },\n          (_, i) =>\n            '<option value=\"' +\n            (i + 1) +\n            '\" ' +\n            (repoSettings.depth === i + 1 ? 'selected' : '') +\n            '>' +\n            (i + 1) +\n            ' 层</option>',\n        ).join('') +\n        '</select></label><span class=\"spacer\"></span><button type=\"button\" class=\"outline\" data-all>扫描全部工作区</button>' +\n        '<button type=\"button\" class=\"primary\" data-current>扫描子目录</button></div>',\n    );\n    if (snapshot) {\n      document.body.append(box);\n      const r = at ? panelRect(at) : { left: 10, bottom: 60, top: 50 };\n      box.style.left = Math.max(6, Math.min(r.left, innerWidth - box.offsetWidth - 6)) + 'px';\n      box.style.top = Math.max(6, Math.min(r.bottom + 6, innerHeight - box.offsetHeight - 6)) + 'px';\n    } else {\n      root.className = 'welcome repoWelcome';\n      root.replaceChildren(box);\n    }\n    const query = box.querySelector('.repoQuery');\n    query.addEventListener('input', () => {\n      p.interacted = true;\n      if (p.error) p.message = p.error = '';\n      paintRepos(p);\n    });\n    box.querySelector('.repoDepth').addEventListener('change', (e) => {\n      p.interacted = true;\n      repoSettings.depth = +e.target.value;\n      saveRepoSettings();\n      p.message = '扫描深度已设为 ' + repoSettings.depth + ' 层，点击扫描生效';\n      paintRepos(p);\n    });\n    box.addEventListener('click', (e) => pickerClick(p, e));\n    box.addEventListener('pointerover', (e) => {\n      const row = e.target.closest('.repoRow');\n      if (row !== e.relatedTarget?.closest?.('.repoRow')) previewRepository(p, row);\n    });\n    box.addEventListener('pointerleave', () => clearTimeout(p.hover));\n    box.addEventListener('focusin', (e) => previewRepository(p, e.target.closest('.repoRow')));\n    const active = items.find((w) => w.id === workspace);\n    if (auto && active && visible) await scanRepositories(p, [active], true);\n    else paintRepos(p);\n    if (snapshot && picker === p) query.focus({ preventScroll: true });\n  } catch (e) {\n    if (snapshot) notify(e.message);\n    else welcome(e.message);\n  }\n}\n\nconst $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];\nconst escapeHTML=s=>String(s??'').replace(/[&<>\"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[k]));\nconst h=s=>typeof s==='string'&&!/[&<>\"']/.test(s)?s:escapeHTML(s);\nconst short=id=>id?.slice(0,8)||'';\nconst fileKey=f=>real?f.key:f.path;\nconst icon=(name,size=16)=>`<svg aria-hidden=\"true\" class=\"icon\" width=\"${size}\" height=\"${size}\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\">${icons[name]}</svg>`;\nconst btn=(act,body,cls='',label='',extra='')=>`<button type=\"button\" class=\"${cls}\" data-do=\"${h(act)}\" ${label?`aria-label=\"${h(label)}\" data-tip=\"${h(label)}\"`:''} ${extra}>${body}</button>`;\nconst ib=(act,name,label,cls='')=>btn(act,icon(name),`ico ${cls}`,label);\nconst tiny=n=>`<span class=\"count\">${n}</span>`;\nconst mark=`<svg aria-hidden=\"true\" viewBox=\"0 0 32 32\" width=\"31\" height=\"31\" class=\"logo\"><rect width=\"32\" height=\"32\" rx=\"9\" fill=\"#3469f6\"/><g stroke=\"white\" stroke-width=\"2.1\" fill=\"none\"><path d=\"M10.5 10v12m0-2c0-6 11-3.5 11-9\"/><circle cx=\"10.5\" cy=\"8.5\" r=\"2.5\"/><circle cx=\"10.5\" cy=\"23.5\" r=\"2.5\"/><circle cx=\"21.5\" cy=\"9\" r=\"2.5\"/></g></svg>`;\nconst names={graph:'提交图谱',work:'工作区',stash:'储藏'};\nconst ui={page:'graph',live:false,selection:current().id,base:null,path:queryFile,query:'',ref:'',author:'',shown:true,\n  stash:0,expanded:false,side:false,drawer:false,split:false,tree:false,smallDetail:false,focusCode:false,\n  closed:new Set(),last:'刚刚',draft:'',rowHeight:38};\nconst compact=()=>window.innerWidth<=760;\nfunction tagColor(id){return colors[findCommit(id)?.lane%colors.length]||'blue'}\nfunction header(){\n return `<header>\n    <div class=\"brand\"><h1>${btn('sidebar',mark+'<span>Git Graph</span>','brandHome','Git Graph · 显示或隐藏导航')}</h1>${ib('sidebar','PanelLeft','切换侧栏')}</div>\n    <div class=\"toolbar\">\n      <div class=\"travel\">${ib('previous','ArrowLeft','返回上一处')}${ib('next','ArrowRight','前进')}</div>\n      ${btn('repo',icon('FolderGit2',18)+'<span class=\"truncate\">'+h(repoName)+'</span>'+icon('ChevronDown',14),'repo')}\n      <span class=\"vline\"></span>\n      ${btn('switch',icon('GitBranch')+`<span class=\"truncate\">${h(branch)}</span>`+icon('ChevronDown',14),'branchPicker')}\n      ${remote[branch]?`<span class=\"tracking\">${icon('ArrowUp',13)}${ahead()} ${icon('ArrowDown',13)}${real?snapshot.behind:0}</span>`:''}\n      <span class=\"spacer\"></span>\n      <div class=\"sync\">\n        ${btn('fetch',icon('CloudDownload',17)+'获取')}${btn('pull',icon('ArrowDown',17)+'拉取')}${btn('push',icon('ArrowUp',17)+'推送')}\n      </div>\n      ${btn('flow',icon('Workflow',17)+'Git Flow'+icon('ChevronDown',14),'primary flow')}\n      <span class=\"vline end\"></span>\n      ${ib('refresh','RefreshCw','刷新视图','refresh')}${ib('more','Ellipsis','更多操作','more')}\n    </div>\n  </header>`;\n}\nconst navItem=(key,name,n)=>btn('page:'+key,icon(name,17)+names[key]+(key==='stash'?'<span class=\"en\">Stash</span>':'')+'<span class=\"spacer\"></span>'+(n!=null?tiny(n):''),'navItem '+(ui.page===key?'active':''),'',ui.page===key?'aria-current=\"page\"':'');\nfunction group(key,title,content,more=''){\n const open=!ui.closed.has(key);\n return `<section class=\"group\"><div class=\"groupTop\"><h2>${btn('fold:'+key,icon(open?'ChevronDown':'ChevronRight',14)+title,'','',`aria-expanded=\"${open}\"`)}</h2>${more}</div>${open?content:''}</section>`;\n}\nfunction slimNav(){\n if(innerWidth>1020)return '';\n return `<nav class=\"slimNav\" aria-label=\"快速切换\">\n  ${[['graph','GitGraph','图谱'],['work','FileDiff','工作区',work.length],['stash','Archive','Stash',stashes.length]].map(([page,glyph,label,count])=>\n    btn('page:'+page,icon(glyph,15)+label+(count!=null?tiny(count):''),ui.page===page?'active':'','',ui.page===page?'aria-current=\"page\"':'')).join('')}\n </nav>`;\n}\nfunction sideNav(){\n if(innerWidth<=1020?!ui.drawer:ui.side)return '';\n const refs=(list,prefix='',ico='GitBranch')=>Object.entries(list).map(([key,id])=>{\n   const full=prefix+key,head=key===branch&&!prefix;\n   return `<div class=\"ref ${head?'head':''} ${ui.ref===full?'chosen':''}\">\n    ${btn('filter:'+full,`<span class=\"tint ${prefix==='tag/'?'amber':tagColor(id)}\">${icon(ico,15)}</span><span class=\"truncate\">${h(prefix==='origin/'?full:key)}</span>${head?icon('Check',15):''}`,'refName','',`aria-pressed=\"${ui.ref===full}\"`)}\n    ${ib('refMenu:'+full,'Ellipsis',key+' 的操作','refmore')}\n    </div>`}).join('');\n return `<aside class=\"sidebar\" aria-label=\"仓库导航\">\n  <div class=\"leftScroll\"><nav aria-label=\"主要功能\">${navItem('graph','GitGraph')}${navItem('work','FileDiff',work.length)}${navItem('stash','Archive',stashes.length)}</nav>\n  ${group('local','本地分支',ui.closed.has('local')?'':refs(branches),ib('new','Plus','新建分支'))}\n  ${group('remote','远程分支',ui.closed.has('remote')?'':refs(remote,'origin/','Cloud'))}\n  ${group('tags','标签',ui.closed.has('tags')?'':refs(tags,'tag/','Tag'),ib('tag','Plus','新建标签'))}</div>\n  <div class=\"sidebarBottom\">${btn('settings',icon('Settings',17)+'偏好设置')}${ib('theme',document.documentElement.dataset.theme==='dark'?'Sun':'Moon','切换明暗主题')}</div>\n </aside>`;\n}\nfunction tools(){\n const refName=ui.ref.replace(/^tag\\//,'');\n return `<search>\n   ${btn('refs',icon('GitBranch')+`<span class=\"truncate\">${h(refName||'全部分支')}</span>`+icon('ChevronDown',14),'outline refs '+(ui.ref?'on':''))}\n   ${btn('authors',icon('UserRound')+(ui.author===''?'全部作者':h(people[ui.author]?.[0]))+icon('ChevronDown',14),'outline authors '+(ui.author!==''?'on':''))}\n   ${ib('home','LocateFixed','定位 HEAD','locate')}\n   <span class=\"spacer\"></span>\n   <label class=\"searchbox\">${icon('Search',16)}<input id=\"query\" type=\"search\" placeholder=\"搜索提交、作者或哈希\" aria-label=\"搜索提交、作者或哈希\" value=\"${h(ui.query)}\"></label>\n   ${ib('compare','GitPullRequest','比较两次提交','outline compare')}\n </search>`;\n}\nfunction refId(ref){return ref.startsWith('tag/')?tags[ref.slice(4)]:ref.startsWith('origin/')?remote[ref.slice(7)]:branches[ref]}\nfunction labels(c){\n if(real)return refLabels.get(c.id)||[];\n const tagsHere=Object.keys(tags).filter(n=>tags[n]===c.id);\n const locals=Object.keys(branches).filter(n=>branches[n]===c.id).sort(a=>a===branch?-1:1);\n const remotes=Object.keys(remote).filter(n=>remote[n]===c.id&&!locals.includes(n)).map(n=>'origin/'+n);\n return [...locals,...remotes,...tagsHere].map(n=>({label:n,icon:tagsHere.includes(n)?'Tag':n.startsWith('origin/')?'Cloud':'GitBranch',cls:tagsHere.includes(n)?'amber':tagColor(c.id)}));\n}\n// An immutable snapshot owns the search index. The demo has mutable labels.\nlet indexedHistory,searchTerms;\nconst filters=new Map();\nfunction resetIndex(){\n indexedHistory=searchTerms=null;\n filters.clear();\n}\nfunction visibleHistory(){\n const q=ui.query.toLowerCase().trim();\n if(!ui.ref&&!ui.author&&!q){if(indexedHistory)resetIndex();return commits}\n const {ref,author}=ui;\n if(real&&indexedHistory!==commits){resetIndex();indexedHistory=commits}\n const key=JSON.stringify([ref,author,q]);\n if(real&&filters.has(key))return filters.get(key);\n const ids=ref?ancestry(refId(ref)):null;\n if(q&&(!real||!searchTerms)){\n   const authors=people.map(p=>p[0].toLowerCase());\n   searchTerms=commits.map(c=>{\n     let text=c.msg+' '+c.when+' '+authors[c.who];\n     for(const label of labels(c))text+=' '+label.label;\n     return text.toLowerCase();\n   });\n }\n // A phrase spanning the hash and subject must end the hash exactly at\n // its first space. Avoid concatenating every hash and search string per key.\n const space=q.indexOf(' '),suffix=space>0?q.slice(0,space):'',subject=space>0?q.slice(space+1):'';\n const hash=space<0&&!!q;\n const results=[];\n for(let i=0;i<commits.length;i++){\n   const c=commits[i];\n   if(ids&&!ids.has(c.id)||author&&c.who!=author)continue;\n   if(!q||searchTerms[i].includes(q)||(hash?c.id.includes(q):c.id.endsWith(suffix)&&searchTerms[i].startsWith(subject)))results.push(c);\n }\n if(real){\n   const chosen=results.length===commits.length?commits:results;\n   filters.set(key,chosen);\n   let total=0;\n   for(const list of filters.values())if(list!==commits)total+=list.length;\n   while(filters.size>1&&(filters.size>12||total>2*commits.length)){\n     const [oldest,list]=filters.entries().next().value;\n     if(list!==commits)total-=list.length;\n     filters.delete(oldest);\n   }\n   return chosen;\n }\n return results;\n}\nfunction avatar(who){\n const person=people[who];\n if(person.html)return person.html;\n const [name,abbr,color]=person;\n return person.html=`<span class=\"author\"><span aria-hidden=\"true\" class=\"avatar ${color}\">${h(abbr)}</span>${h(name)}</span>`;\n}\n// Store long edges separately. A merge can start and end outside the visible window.\nlet graphWindow;\nconst graphPlans=new WeakMap();\nfunction planGraph(list,showWork){\n const step=ui.rowHeight;\n const cached=real&&graphPlans.get(list);\n if(cached)return {...cached,step,showWork};\n const laneSet=new Set();\n // A filtered history shares the snapshot's ID map. Only ordinals change.\n const ranks=real&&list!==commits?new Uint16Array(commits.length):null;\n const positions=real?{\n   get(id){const ordinal=findCommit(id)?.ordinal;return ranks?(ranks[ordinal]?ranks[ordinal]-1:undefined):ordinal},\n   has(id){return this.get(id)!==undefined}\n }:new Map();\n for(let i=0;i<list.length;i++){\n   const c=list[i];\n   if(ranks)ranks[c.ordinal]=i+1;\n   else if(!real)positions.set(c.id,i);\n   laneSet.add(c.lane);\n }\n const lanes=[...laneSet].sort((a,b)=>a-b);\n const dx=real?Math.min(18,74/Math.max(1,lanes.length-1)):18;\n const xs=new Map(lanes.map((lane,i)=>[lane,24+i*dx]));\n const bridges=[];\n list.forEach((c,i)=>{\n   c.parents.forEach((id,k)=>{\n     const j=positions.get(id);\n     if(j!==undefined&&(j<i-1||j>i+1))bridges.push({i,j,k});\n   });\n });\n const geometry={list,positions,xs,bridges};\n if(real)graphPlans.set(list,geometry);\n return {...geometry,step,showWork};\n}\nfunction graphSvg({list,step,positions,xs,bridges,showWork},start,end){\n const x=c=>xs.get(c.lane),y=i=>step*(i+.5);\n let lines='',nodes='',stroke='',segments='';\n if(real&&showWork&&positions.has(current().id)){\n   const tip=y(positions.get(current().id))-10;\n   lines+=`<path d=\"M24 0V${tip}\" stroke=\"var(--soft)\" stroke-dasharray=\"4 3\" stroke-width=\"1.8\"/>`;\n }\n // Consecutive edges of one colour can share a path. Flush on a colour\n // change to preserve the paint order at merges and crossing branches.\n function flush(){\n   if(segments)lines+=`<path d=\"${segments}\" class=\"${stroke}\" stroke=\"var(--line)\" fill=\"none\" stroke-width=\"2.25\"/>`;\n   segments='';\n }\n function edge(i,j,k){\n   const c=list[i],parent=list[j],a=x(c),b=y(i),d=x(parent),e=y(j);\n   const near=k||real?b+step:e;\n   const p=a===d?`M${a} ${b}V${e}`:`M${a} ${b}V${near-step} C${a} ${near-step*.42} ${d} ${near-step*.58} ${d} ${near}V${e}`;\n   const color=tagColor(k?parent.id:c.id);\n   if(color!==stroke){flush();stroke=color}\n   segments+=p;\n }\n for(const {i,j,k} of bridges)if(Math.min(i,j)<end&&Math.max(i,j)>=start)edge(i,j,k);\n for(let i=Math.max(0,start-1);i<Math.min(list.length,end+1);i++){\n   const c=list[i];\n   c.parents.forEach((id,k)=>{\n     const j=positions.get(id);\n     if(Math.abs(j-i)===1)edge(i,j,k);\n   });\n   if(i<start||i>=end)continue;\n   const a=x(c),b=y(i),head=c.id===current().id,merge=c.parents.length>1;\n   const point=`<circle class=\"${tagColor(c.id)}\" cx=\"${a}\" cy=\"${b}\"`;\n   if(head)nodes+=point+' r=\"8\" fill=\"var(--paper)\" stroke=\"var(--line)\" stroke-width=\"1.8\"/>';\n   nodes+=point+` r=\"${merge?4.3:5.5}\" stroke=\"${merge?'var(--line)':'var(--paper)'}\" stroke-width=\"${merge?2.5:1.5}\" fill=\"${merge?'var(--paper)':'var(--line)'}\"/>`;\n }\n flush();\n const height=(end-start)*step;\n return `<svg class=\"dag\" width=\"112\" height=\"${height}\" viewBox=\"0 ${start*step} 112 ${height}\" aria-hidden=\"true\">${lines+nodes}</svg>`;\n}\n// Share static controls and per-author labels, never a second copy of the visible HTML.\nconst moreGlyph=icon('Ellipsis');\nfunction graphRows(g,start,end){\n const {list,step}=g;\n g.start=start;g.end=end;\n return `<div class=\"graphSlice\" style=\"top:${start*step}px\"><ol start=\"${start+1}\">${list.slice(start,end).map(c=>{\n   const selected=ui.shown&&!ui.live&&ui.selection===c.id;\n   const refs=labels(c),message=h(c.msg),when=h(c.when),hash=h(short(c.id));\n   const badges=refs.map(r=>`<span class=\"badge ${r.cls}\" ${real?`data-ref=\"${h(r.ref)}\" data-tip=\"${h(r.ref)} · 分支或标签操作\"`:''}>${icon(r.icon,12)}${h(r.label)}</span>`).join('');\n   return `<li class=\"entry ${selected?'selected':''} ${ui.base===c.id?'base':''}\">\n    ${btn('select:'+c.id,`<span aria-hidden=\"true\" class=\"rowText\"><span class=\"msg\">${badges}<span class=\"truncate\">${message}</span></span>${avatar(c.who)}<span class=\"when\">${when}</span><span class=\"sha\">${hash}</span></span>`,'row','',`aria-pressed=\"${selected}\" aria-label=\"${current().id===c.id?'当前 HEAD，':''}父提交 ${h(c.parents.join('、')||'无')} ${refs.length?h(refs.map(r=>r.label).join(' '))+' ':''}${message} ${h(people[c.who][0])} ${when} ${hash}\"`)}\n    ${btn('context:'+c.id,moreGlyph,'ico rowmore','提交 '+c.id+' 的操作')}\n   </li>`;\n }).join('')}</ol>${graphSvg(g,start,end)}</div>`;\n}\nfunction bindHistory(){\n const log=$('#log'),box=log?.querySelector('.historyList'),g=graphWindow;\n if(!box||!g||(!g.start&&g.list.length===g.end))return;\n const {step,list}=g;\n const offset=log.querySelector('.pending')?step:0;\n const draw=()=>{\n   const first=Math.max(0,Math.floor((log.scrollTop-offset)/step));\n   const last=Math.min(list.length,Math.ceil((log.scrollTop+log.clientHeight-offset)/step));\n   if((!g.start||g.start+3<=first)&&(g.end===list.length||last+2<=g.end))return;\n   writeHTML(box,graphRows(g,Math.max(0,first-9),Math.min(list.length,last+9)));\n };\n log.onscroll=draw;\n log.reframe=()=>{draw();log.updateRail?.()};\n draw();\n}\n// Reattach only the live graph slice while changing details. The previous\n// snapshot, geometry or filter must never donate rows to a different list.\nfunction markSelection(box){\n for(const row of box.querySelectorAll('.entry.selected,.entry.base')){\n   row.classList.remove('selected','base');\n   row.querySelector('.row').setAttribute('aria-pressed','false');\n }\n const button=id=>box.querySelector('[data-do=\"select:'+CSS.escape(id)+'\"]');\n if(ui.base)button(ui.base)?.parentElement.classList.add('base');\n if(ui.shown&&!ui.live&&ui.selection){\n   const selected=button(ui.selection);\n   selected?.parentElement.classList.add('selected');\n   selected?.setAttribute('aria-pressed','true');\n }\n}\nfunction reuseGraph(box){\n markSelection(box);\n $('.historyList').replaceWith(box);\n}\nfunction historyBody(previous){\n graphWindow=null;\n const list=visibleHistory();\n if(real&&!commits.length)return empty('GitGraph','还没有提交，先在工作区暂存文件并提交。',btn('page:work','打开工作区','outline'));\n if(!list.length)return empty('Search','没有符合条件的提交',btn('home','清除筛选','outline')+(real?loadOlder():''));\n const showWork=work.length&&(real?!ui.ref||ui.ref===branch:list[0].id===current().id)&&!ui.query&&!ui.author;\n const pending=showWork?btn('working',`<span class=\"wipLine\">${icon('CircleDotDashed',16)}</span><span class=\"msg\">未提交的更改 ${tiny(work.length)}${stats(work)}<small class=\"truncate\">已暂存 ${work.filter(f=>f.staged).length} 个文件</small></span><span class=\"wipOpen\">查看更改 ${icon('ChevronRight',13)}</span>`,'row pending '+(ui.live?'live':'')):'';\n if(previous?.model?.list===list&&previous.model.step===ui.rowHeight&&previous.model.showWork===showWork){\n   previous.box=$('.historyList');\n   if(previous.box){\n     graphWindow=previous.model;\n     return pending+'<div class=\"historyList\"></div>'+loadOlder();\n   }\n }\n graphWindow=planGraph(list,showWork);\n // Start near the true row count. bindHistory corrects custom splitter positions.\n const panel=ui.shown&&!compact()?Math.min(520,Math.max(265,innerHeight*.35)):0;\n // Initial viewport excludes the header, filters, columns and footer.\n // Count the worktree as one full row. Scrolling expands the buffer.\n const visible=Math.ceil((innerHeight-180-panel)/ui.rowHeight)-(showWork?1:0);\n const end=Math.min(list.length,Math.max(6,visible+2));\n return pending+`<div class=\"historyList\" style=\"height:${list.length*ui.rowHeight}px\">${graphRows(graphWindow,0,end)}</div>`+(real?loadOlder():'');\n}\nfunction history(previous){\n if(ui.focusCode||ui.expanded||(compact()&&ui.shown&&ui.smallDetail)){graphWindow=null;return ''}\n return `<section class=\"history\" aria-label=\"提交图谱\">${tools()}<div class=\"columns\"><span>图谱</span><span>提交信息</span><span>作者</span><span>提交时间</span><span>哈希</span></div>\n  <div class=\"scroller\" id=\"log\">${historyBody(previous)}</div></section>`;\n}\nconst empty=(glyph,msg,action='')=>`<div class=\"empty\">${icon(glyph,28)}<p>${h(msg)}</p>${action}</div>`;\nconst stats=files=>{if(real&&files.some(f=>f.untracked&&f.plus==null))return '';const [p,m]=counts(files);return `<span class=\"stat\"><b>+${p}</b><i>−${m}</i></span>`};\nfunction fileIcon(path){\n const ext=path.split('.').pop();\n if(ext==='ts')return '<span class=\"ts\" aria-hidden=\"true\">TS</span>';\n if(ext==='vue')return '<svg aria-hidden=\"true\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\"><path fill=\"#39b682\" d=\"M0 2h3l5 8 5-8h3L8 16z\"/><path fill=\"#31495b\" d=\"M3 2h3l2 3 2-3h3l-5 9z\"/></svg>';\n return `<span class=\"tint ${ext==='css'?'purple':'amber'}\">${icon(ext==='css'?'Hash':'FileCode2',16)}</span>`;\n}\nconst baseName=path=>path.split('/').pop(), fileFolder=path=>path.includes('/')?path.slice(0,path.lastIndexOf('/')):'';\n// Each group shares the file pane's existing native scroller. Directory headings occupy one row.\nlet fileWindows=[],fileObserver;\nfunction fileRow(f,edit){\n if(typeof f==='string')return `<div class=\"dir\">${icon('FolderOpen',15)}${h(f)}</div>`;\n const dir=fileFolder(f.path),status=real?(f.conflict?'!':f.status):f.untracked&&!f.staged?'U':f.before==null?'A':f.after==null?'D':'M';\n const key=fileKey(f),picked=ui.path===key;\n return `<div class=\"file ${picked?'picked':''} ${ui.tree?'nested':''}\">\n    ${btn('file:'+key,fileIcon(f.path)+`<span class=\"filename\">${h(baseName(f.path))}</span>`+(!ui.tree?`<small class=\"truncate\">${h(dir)}</small>`:'')+`<span class=\"letter ${status}\">${status}</span>`,'fileBtn','',`aria-pressed=\"${picked}\"`)}\n    ${edit?ib('stage:'+(real?f.workIndex:work.indexOf(f)),f.staged?'Minus':'Plus',(f.conflict?'标记已解决 ':f.staged?'取消暂存 ':'暂存 ')+baseName(f.path)):''}\n  </div>`;\n}\nfunction fileSlice(model,start,end){\n const {items,edit}=model;\n model.start=start;model.end=end;\n let html='';\n for(let i=start;i<end;i++)html+=fileRow(items[i],edit);\n return html;\n}\nfunction fileList(files,edit=false){\n if(ui.focusCode)return '';\n let items=files;\n if(ui.tree){\n   items=[];\n   let last='';\n   for(const file of [...files].sort((a,b)=>a.path.localeCompare(b.path))){\n     const dir=fileFolder(file.path);\n     if(dir!==last&&dir)items.push(dir);\n     items.push(file);\n     last=dir;\n   }\n }\n const model={items,edit};\n if(items.length<=64)return fileSlice(model,0,items.length);\n const index=fileWindows.push(model)-1;\n // Materialize the actual scroll range on bind. No throwaway first screen when restoring a deep selection.\n return '<div class=\"fileWindow\" data-window=\"'+index+'\" style=\"--items:'+items.length+'\"><div></div></div>';\n}\nfunction bindFiles(){\n fileObserver?.disconnect();\n fileObserver=null;\n const pane=$('.fileScroll');\n if(!fileWindows.length||!pane)return;\n const boxes=[...pane.querySelectorAll('.fileWindow')].map(box=>[box,fileWindows[+box.dataset.window]]);\n const draw=()=>{\n   const top=pane.scrollTop,height=pane.clientHeight;\n   if(!height)return;\n   for(const [box,model] of boxes){\n     const count=model.items.length;\n     const step=box.offsetHeight/count;\n     if(!step)continue;\n     const from=top-box.offsetTop;\n     const first=Math.max(0,Math.min(count,Math.floor(from/step)));\n     const last=Math.min(count,Math.max(0,Math.ceil((from+height)/step)));\n     const outside=first===count||last===0;\n     if(outside&&model.end===0)continue;\n     if(!outside&&model.end>0&&(!model.start||first>=model.start+3)&&(model.end===count||last<=model.end-3))continue;\n     const start=outside?0:Math.max(first-10,0);\n     const end=outside?0:Math.min(last+10,count);\n     const slice=box.firstElementChild;\n     slice.style.top=start*step+'px';\n     writeHTML(slice,fileSlice(model,start,end));\n   }\n };\n pane.onscroll=draw;\n fileObserver=new ResizeObserver(draw);fileObserver.observe(pane);\n draw();\n}\nconst syntaxTokens=/(\\/\\/[^\\n]*|'[^'\\n]*'|\"[^\"\\n]*\"|\\b(?:import|from|type|return|const|let|export|function|new|if|true|false)\\b|\\b(?:string|number|SearchItem)\\b|\\b\\w+(?=\\()|\\b\\d+\\b)/g;\nconst tokenClass=t=>/^\\/\\//.test(t)?'comment':/^['\"]/.test(t)?'str':/^(string|number|SearchItem|\\d+)$/.test(t)?'type':/^(import|from|type|return|const|let|export|function|new|if|true|false)$/.test(t)?'kw':'fn';\nconst nativeSyntax=typeof graphConnection!=='undefined' && typeof Highlight==='function' &&\n typeof StaticRange==='function' && typeof CSS!=='undefined' && !!CSS.highlights;\nfunction syntax(text){\n if(text.length>2000||nativeSyntax)return h(text);\n return text.split(syntaxTokens).map((t,i)=>i%2?`<span class=\"${tokenClass(t)}\">${h(t)}</span>`:h(t)).join('');\n}\n// Keep a single selectable text node per run. The highlight registry is\n// shared by panels in one document. Remove only this viewport's ranges.\nfunction colorViewport(box){\n if(!nativeSyntax)return;\n const ranges=[];\n for(const code of box.querySelectorAll('code')){\n   const node=code.firstChild;\n   if(!node||node.nodeType!==3||(node.length>2000&&!node.data.includes('\\n')))continue;\n   syntaxTokens.lastIndex=0;\n   let match;\n   while((match=syntaxTokens.exec(node.data))){\n     const name='dshgg-'+tokenClass(match[0]);\n     let group=CSS.highlights.get(name);\n     if(!group){group=new Highlight();CSS.highlights.set(name,group)}\n     const range=new StaticRange({startContainer:node,endContainer:node,startOffset:match.index,endOffset:syntaxTokens.lastIndex});\n     group.add(range);\n     ranges.push([name,group,range]);\n   }\n }\n return ()=>{\n   for(const [name,group,range] of ranges){\n     group.delete(range);\n     if(!group.size&&CSS.highlights.get(name)===group)CSS.highlights.delete(name);\n   }\n };\n}\nconst editing=()=>ui.live||ui.page==='work';\nlet displayedFile;\nfunction diffPanel(f){\n if(compact()&&!ui.focusCode)return '';\n displayedFile=f;\n if(real&&f?.lines)keepPatch(f);\n if(!f)return empty('FileDiff','选择一个文件查看差异');\n const c=findCommit(ui.selection);\n const range=editing()?(f.staged?'HEAD → 暂存区':f.untracked?'新文件 → 工作区':'暂存区 → 工作区'):ui.page==='stash'?'stash@{'+ui.stash+'}':(short(ui.base||c?.parents[0])||'空树')+' → '+short(c?.id);\n const extra=editing()?btn('stage:'+work.indexOf(f),icon(f.staged?'Minus':'Plus',14)+(f.conflict?'标记已解决':f.staged?'取消暂存':'暂存文件'),'outline mini'):'';\n return `<section class=\"diff\"><div class=\"diffTitle\">${btn('backfiles',icon('ChevronLeft',15)+'文件','backfiles')}\n   ${fileIcon(f.path)}<span class=\"truncate path\">${h(f.path)}</span>${stats([f])}<span class=\"spacer\"></span><span class=\"range\">${h(range)}</span>${extra}\n   <span class=\"toggle\">${ib('unified','Rows2','统一视图',!ui.split?'pressed':'')}${ib('split','Columns2','并排视图',ui.split?'pressed':'')}</span>\n   ${ib('zoom',ui.focusCode?'Minimize2':'Maximize2',ui.focusCode?'还原布局':'放大差异','zoom')}</div><div class=\"patchBody\">${codeView(f)}</div></section>`;\n}\nfunction filePane(files){\n return `<div class=\"filePane\"><div class=\"fileHeader\"><h3>变更文件</h3>${tiny(files.length)}${stats(files)}<span class=\"spacer\"></span>${ib('tree',ui.tree?'List':'ListTree',ui.tree?'列表视图':'树形视图')}</div>\n <div class=\"fileScroll\"${files.pending?' data-pending':''}>${fileList(files)}</div></div>`;\n}\nfunction workingDetail(){\n const f=work.find(f=>fileKey(f)===ui.path)||work.find(f=>!f.staged)||work[0];ui.path=f?fileKey(f):null;\n const count=work.filter(f=>f.staged).length;\n return `<section class=\"inspector working\"><div class=\"handle\" data-handle></div>\n  <div class=\"detailTitle\">${ib('close','ArrowLeft','返回图谱','back')}<strong class=\"truncate\">未提交的更改</strong><span class=\"liveBranch\">${icon('GitBranch',14)}${h(branch)}</span><span class=\"spacer\"></span>\n    ${btn('save',icon('Archive',14)+'储藏','outline mini','',!work.length?'disabled':'')}\n    ${btn('quickCommit','提交 ('+count+')','primary mini','',!count?'disabled':'')}\n    ${ib('expand',ui.expanded?'ChevronDown':'ChevronUp',ui.expanded?'收起详情':'展开详情','expand')}${ib('close','X','关闭详情','xclose')}\n  </div>\n  ${f?`<div class=\"detailBody\"><div class=\"filePane edit\"><div class=\"fileScroll\">${workBlocks()}</div></div>${diffPanel(f)}</div>`:empty('CircleCheck','工作区干净')}\n </section>`;\n}\nfunction detail(){\n if(ui.live)return workingDetail();\n const c=findCommit(ui.selection),base=ui.base||c.parents[0],files=changedFiles(base,c.id);\n const f=files.find(f=>fileKey(f)===ui.path)||files[0];\n if(!files.pending)ui.path=f?fileKey(f):null;\n return `<section class=\"inspector\"><div class=\"handle\" data-handle></div>\n  <div class=\"detailTitle\">${ib('close','ArrowLeft','返回提交图谱','back')}\n    ${ui.base?`<strong>比较提交</strong>${btn('swap',short(base)+icon('ArrowLeftRight',14)+short(c.id),'outline sha','交换比较方向')}${btn('single','退出比较','plain')}`:\n    `<span class=\"commitIcon\">${icon('GitCommitHorizontal',19)}</span><strong class=\"truncate\">${h(c.msg)}</strong>${btn('copy:'+c.id,short(c.id)+icon('Copy',13),'sha copy','复制哈希')}`}\n    <span class=\"spacer\"></span>\n    ${btn('compare',icon('GitPullRequest',15)+'比较','plain compareDetail')}${ib('context:'+c.id,'Ellipsis','提交操作')}\n    <span class=\"vline\"></span>${ib('expand',ui.expanded?'ChevronDown':'ChevronUp',ui.expanded?'收起详情':'展开详情','expand')}${ib('close','X','关闭详情','xclose')}\n  </div>\n  <div class=\"compactInfo\">${avatar(c.who)}<span>${h(c.when)}</span><span class=\"spacer\"></span><span class=\"sha\">${h(short(c.id))}</span></div>\n  ${files.length?`<div class=\"detailBody\">${filePane(files)}${diffPanel(f)}</div>`:empty('FileDiff',files.reason||'两个版本的文件内容一致')}\n </section>`;\n}\nfunction workBlocks(){\n const staged=work.filter(f=>f.staged),other=work.filter(f=>!f.staged&&!f.untracked&&!f.conflict),untracked=work.filter(f=>!f.staged&&f.untracked);\n const block=(key,name,files)=>!files.length?'':group(key,name+tiny(files.length),ui.closed.has(key)?'':fileList(files,true),btn('all:'+key,key==='staged'?'全部取消暂存':'全部暂存','link'));\n const conflicts=work.filter(f=>f.conflict);\n return (conflicts.length?group('conflict','冲突'+tiny(conflicts.length),ui.closed.has('conflict')?'':fileList(conflicts,true)):'')+block('staged','已暂存',staged)+block('other','未暂存',other)+block('untracked','未跟踪',untracked);\n}\nfunction workView(){\n const staged=work.filter(f=>f.staged);\n const f=work.find(f=>fileKey(f)===ui.path)||work.find(f=>!f.staged)||work[0];ui.path=f?fileKey(f):null;\n return `<section class=\"pageBody\"><div class=\"pageBar\"><h2>工作区</h2>${tiny(work.length)}${stats(work)}<span class=\"spacer\"></span>\n  ${btn('save',icon('Archive',15)+'储藏更改','outline','',''+(!work.length?'disabled':''))}</div>\n  <div class=\"detailBody\"><div class=\"filePane edit\"><div class=\"fileScroll\">\n    ${workBlocks()}\n    ${work.length?'':empty('CircleCheck','工作区干净')}</div>\n    <div class=\"commitForm\"><label for=\"message\">提交信息</label><textarea id=\"message\" placeholder=\"概括本次改动…\">${h(ui.draft)}</textarea>\n    <div class=\"commitLine\">${btn('commit',icon('Check',16)+'提交已暂存 ('+staged.length+')','primary','',!staged.length||!ui.draft.trim()?'disabled':'')}${btn('draft',icon('Sparkles',15)+(real?'按文件填写':'填写示例'),'outline','',!staged.length?'disabled':'')}</div></div>\n  </div>${diffPanel(f)}</div></section>`;\n}\nfunction stashView(){\n const item=stashes[ui.stash],files=real&&item?stashFiles(item):item?.files||[],f=files.find(f=>fileKey(f)===ui.path)||files[0];if(!files.pending)ui.path=f?fileKey(f):null;\n return `<section class=\"pageBody stashPage\"><div class=\"pageBar\"><h2>储藏 Stash</h2>${tiny(stashes.length)}<span class=\"spacer\"></span>${btn('save',icon('Plus')+'新建储藏','primary','',!work.length?'disabled':'')}</div>\n ${!item?empty('Archive','还没有储藏',btn('page:work','查看工作区','outline')):`<div class=\"stashList\">${stashes.map((s,i)=>btn('stash:'+i,`<span class=\"sha\">stash@{${i}}</span><b class=\"truncate\">${h(s.msg)}</b><span class=\"spacer\"></span><span class=\"sub\">${icon('GitBranch',14)}${h(s.base)}</span><small>${h(s.when)}</small>`,'stashRow '+(ui.stash===i?'selected':''))).join('')}</div>\n  <div class=\"stashTools\">${btn('apply','应用 Apply','outline')}${btn('pop','弹出 Pop','outline')}${btn('drop','删除 Drop','dangerText')}<span class=\"spacer\"></span></div>\n  <div class=\"detailBody\">${filePane(files)}${files.reason?empty('FileDiff',files.reason):diffPanel(f)}</div>`}\n  </section>`;\n}\nlet inspectorTimer;\nfunction render(){\n clearTimeout(inspectorTimer);\n if(real){if(!snapshot)return;repairView()}\n displayedFile=null;\n const previous=real&&graphWindow?{model:graphWindow}:null;\n graphWindow=null;fileWindows=[];\n const sidebar=$('.leftScroll')?.scrollTop||0;\n rememberScroll();\n if(ui.page!=='graph'||!work.length)ui.live=false;\n const active=document.activeElement?.dataset?.do;\n const previousPage=root.dataset.page;root.dataset.page=ui.page;\n const cls=[ui.side?'hideSide':'',ui.drawer?'drawer':'',ui.shown?'showDetail':'',ui.expanded?'expanded':'',\n    ui.smallDetail?'smallDetail':'',ui.focusCode?'focusCode':'',ui.page].join(' ');\n\n root.className=cls;\n root.style.setProperty('--rh',ui.rowHeight+'px');\n writeHTML(root,header()+sideNav()+(ui.drawer?'<div class=\"curtain\" data-do=\"sidebar\"></div>':'')+`<main>${slimNav()}${ui.page==='graph'?history(previous)+(ui.shown&&(!compact()||ui.smallDetail)?detail():''):ui.page==='work'?workView():stashView()}</main>`+footer());\n if(previous?.box)reuseGraph(previous.box);\n if($('.leftScroll'))$('.leftScroll').scrollTop=sidebar;\n setHeight();bindPatch();restoreScroll();bindHistory();bindFiles();\n if(typeof graphConnection!=='undefined')graphConnection.bindList?.($('#log'));\n if(typeof graphConnection==='undefined')document.title=names[ui.page]+' · Git Graph for DeepSeek Harness';\n if(active&&ui.page===previousPage&&!active.startsWith('select:')&&!active.startsWith('file:'))root.querySelector('[data-do=\"'+CSS.escape(active)+'\"]')?.focus({preventScroll:true});\n}\n\n\n// The Git reply changes only the inspector. Keep the mounted graph, sidebar,\n// search selection, and their scroll handlers alive while filling in the files.\n// On a row click, avoid replacing a working inspector twice for a fast\n// read. Disable the old controls immediately. Only the still-current read\n// may replace them. getFiles notifies redrawDetails on success or failure.\nfunction selectDetails(){\n clearTimeout(inspectorTimer);\n const panel=$('.inspector'), c=findCommit(ui.selection);\n if(!panel||!c||typeof graphConnection==='undefined')return redrawDetails();\n const from=ui.base||c.parents[0];\n const files=changedFiles(from,c.id);\n if(!files.ready)return redrawDetails();\n displayedFile=null;\n panel.inert=true;\n panel.setAttribute('aria-busy','true');\n syncArrows();\n inspectorTimer=setTimeout(()=>{\n   if(!panel.isConnected||!files.pending||ui.page!=='graph'||ui.live||ui.selection!==c.id||\n      (ui.base||c.parents[0])!==from)return;\n   redrawDetails();\n },65);\n}\nfunction redrawDetails(){\n clearTimeout(inspectorTimer);\n const panel=$('.inspector');\n if(!panel||!ui.shown||ui.live||ui.page!=='graph')return;\n rememberScroll();\n displayedFile=null;\n fileWindows=[];\n replaceHTML(panel,detail());\n bindPatch();restoreScroll();bindFiles();\n}\n\n// Swapping a patch must not tear down the graph, the commit form or the file list.\n// Changing layout preserves the header, focus and file actions.\nfunction changePatchLayout(){\n const box=$('.patchBody');\n if(!box||!displayedFile)return;\n rememberScroll(box);\n for(const b of $$('.diffTitle .toggle button')){\n   b.classList.toggle('pressed',ui.split===(b.dataset.do==='split'));\n }\n writeHTML(box,codeView(displayedFile,box.querySelector('.codearea')));\n bindPatch();restoreScroll(box);\n}\nfunction redrawPatch(f){\n if(!f||displayedFile!==f||!$('.diff'))return;\n rememberScroll();\n replaceHTML($('.diff'),diffPanel(f));\n bindPatch();restoreScroll();\n}\nfunction switchFile(key){\n const files=editing()?work:ui.page==='stash'?(real?stashFiles(stashes[ui.stash]):stashes[ui.stash].files):changedFiles(ui.base||findCommit(ui.selection)?.parents[0],ui.selection);\n const f=files.find(file=>fileKey(file)===key);\n if(!f||compact()||!$('.diff'))return false;\n const previous=$('.file.picked'),next=root.querySelector('[data-do=\"file:'+CSS.escape(key)+'\"]');\n if(!next)return false;\n previous?.classList.remove('picked');\n previous?.querySelector('.fileBtn').setAttribute('aria-pressed','false');\n next.parentElement.classList.add('picked');\n next.setAttribute('aria-pressed','true');\n displayedFile=f;\n redrawPatch(f);\n return true;\n}\n\n// One immutable text buffer plus offsets instead of thousands of strings and row objects.\n// Git output is bounded to 6000 lines on the host. File line numbers can be much larger.\nfunction readPatch(raw) {\n  let capacity = 1;\n  for (let i = raw.indexOf('\\n'); i >= 0; i = raw.indexOf('\\n', i + 1)) capacity++;\n  if (capacity > 65535) throw Error('超出差异行数上限');\n  const offsets = new Uint32Array(capacity);\n  let oldNo = new Uint16Array(capacity),\n    newNo = new Uint16Array(capacity);\n  const sections = [0];\n  const widths = [0, 0],\n    wide = /[\\t\\u1100-\\uffff]/;\n  const mayBeWide = wide.test(raw);\n  let length = 0,\n    plus = 0,\n    range = '',\n    a = 0,\n    b = 0;\n  for (let pos = 0; pos < raw.length;) {\n    const start = pos;\n    const nl = raw.indexOf('\\n', start);\n    const end = nl < 0 ? raw.length : nl;\n    pos = end + 1;\n    if (end === start) continue;\n    const op = raw[start];\n    if (op === '@') {\n      const match = /^@@ -(\\d+)(?:,\\d+)? \\+(\\d+)(?:,\\d+)? @@/.exec(raw.slice(start, end));\n      if (!match) continue;\n      a = Number(match[1]);\n      b = Number(match[2]);\n      if (a + capacity > 65535 && oldNo.BYTES_PER_ELEMENT === 2) oldNo = new Uint32Array(oldNo);\n      if (b + capacity > 65535 && newNo.BYTES_PER_ELEMENT === 2) newNo = new Uint32Array(newNo);\n      if (!range) {\n        range = match[0].split('').join('');\n        continue;\n      }\n      sections.push(length);\n    } else if (!range || !' +-\\\\'.includes(op)) continue;\n    offsets[length] = start;\n    if (op !== '@' && op !== '\\\\') {\n      let cols = end - start - 1;\n      if (mayBeWide && wide.test(raw.slice(start + 1, end))) {\n        const text = raw.slice(start + 1, end);\n        cols = 0;\n        for (const char of text)\n          cols += char === '\\t' ? 2 - (cols % 2) : char.codePointAt(0) >= 0x1100 ? 2 : 1;\n      }\n      if (op !== '+') {\n        oldNo[length] = a++;\n        if (cols > widths[0]) widths[0] = cols;\n      } else plus++;\n      if (op !== '-') {\n        newNo[length] = b++;\n        if (cols > widths[1]) widths[1] = cols;\n      }\n    }\n    length++;\n  }\n  const data = { raw, length, range, offsets, oldNo, newNo, widths, plus, sections };\n  if (length >= 512 && raw.length >= 65536) packText(data);\n  if (data.raw.length < 65536) data.offsets = new Uint16Array(offsets.subarray(0, length));\n  data.cost =\n    data.raw.length * 2 +\n    sections.length * 8 +\n    data.offsets.byteLength +\n    oldNo.byteLength +\n    newNo.byteLength +\n    length * 6 +\n    (data.shared?.byteLength || 0);\n  return data;\n}\n// Store repeated line prefixes/suffixes against one literal every 16 lines.\n// Each lookup needs at most two slices of that literal, even on a random jump.\nfunction packText(data) {\n  const { raw, length, offsets } = data;\n  const shared = new Uint16Array(length);\n  let saved = 0,\n    base = 0,\n    baseEnd = 0;\n  for (let i = 0; i < length; i++) {\n    const start = offsets[i] + 1,\n      nl = raw.indexOf('\\n', start),\n      end = nl < 0 ? raw.length : nl;\n    if (!(i & 15)) {\n      base = start;\n      baseEnd = end;\n      continue;\n    }\n    const max = end - start < baseEnd - base ? end - start : baseEnd - base;\n    let pre = 0,\n      suf = 0;\n    while (pre < max && pre < 255 && raw.charCodeAt(base + pre) === raw.charCodeAt(start + pre)) pre++;\n    while (\n      suf < max - pre &&\n      suf < 255 &&\n      raw.charCodeAt(baseEnd - 1 - suf) === raw.charCodeAt(end - 1 - suf)\n    )\n      suf++;\n    shared[i] = (pre << 8) | suf;\n    saved += pre + suf;\n    if (i === 255 && saved < (end - offsets[0]) / 6) return;\n  }\n  if (saved < raw.length / 4) return;\n  const parts = new Array(length * 3);\n  let size = 0;\n  for (let i = 0; i < length; i++) {\n    const pos = offsets[i],\n      nl = raw.indexOf('\\n', pos),\n      end = nl < 0 ? raw.length : nl;\n    const middle = raw.slice(pos + 1 + (shared[i] >> 8), end - (shared[i] & 255));\n    parts[i * 3] = raw[pos];\n    parts[i * 3 + 1] = middle;\n    parts[i * 3 + 2] = '\\n';\n    offsets[i] = size;\n    size += middle.length + 2;\n  }\n  data.shared = shared;\n  data.raw = parts.join('');\n}\nfunction patchText(data, index, marker) {\n  const { raw, offsets, shared } = data;\n  const pos = offsets[index],\n    end = raw.indexOf('\\n', pos);\n  const code = shared?.[index] || 0;\n  if (!code) return raw.slice(pos + (marker ? 0 : 1), end < 0 ? raw.length : end);\n  const start = offsets[index & ~15] + 1,\n    stop = raw.indexOf('\\n', start);\n  return (\n    (marker ? raw[pos] : '') +\n    raw.slice(start, start + (code >> 8)) +\n    raw.slice(pos + 1, end) +\n    raw.slice(stop - (code & 255), stop)\n  );\n}\nfunction packedPlan(data, split) {\n  const { raw, offsets, length, widths } = data;\n  if (!split) {\n    const rows = { data, length };\n    return { rows, starts: data.sections, byLine: null, widths: [Math.max(...widths)] };\n  }\n  const starts = [0];\n  // Zero is reserved for the missing side of an uneven replacement.\n  const left = new Uint16Array(length), right = new Uint16Array(length);\n  const byLine = new Uint16Array(length);\n  let old = 0,\n    fresh = 0;\n  for (let i = 0; i < length; i++) {\n    const op = raw[offsets[i]];\n    if (op === '-') {\n      byLine[i] = old;\n      left[old++] = i + 1;\n    } else if (op === '+') {\n      byLine[i] = fresh;\n      right[fresh++] = i + 1;\n    } else {\n      const row = old > fresh ? old : fresh;\n      if (op === '@') starts.push(row);\n      byLine[i] = row;\n      left[row] = right[row] = i + 1;\n      old = fresh = row + 1;\n    }\n  }\n  const rows = { data, left, right, length: Math.max(old, fresh) };\n  return { rows, starts, byLine, widths };\n}\nfunction rowItem(rows, i, side) {\n  if (!rows.data) return rows[i][side];\n  const index = rows.left ? (side ? rows.right : rows.left)[i] - 1 : i;\n  if (index < 0) return;\n  const { raw, offsets, oldNo, newNo } = rows.data;\n  const pos = offsets[index],\n    op = raw[pos],\n    marker = op === '@' || op === '\\\\';\n  return {\n    index,\n    op: marker ? ' ' : op,\n    marker,\n    text: patchText(rows.data, index, marker),\n    a: oldNo[index] || null,\n    b: newNo[index] || null,\n  };\n}\nfunction rowAnchor(rows, i) {\n  if (!rows.data) return (rows[i][0] || rows[i][1]).index;\n  return rows.left ? (rows.left[i] || rows.right[i]) - 1 : i;\n}\n/*__DIFF_PANEL__*/\n// Keep Git line identities across unified, split and wrapped views.\nconst layouts = new WeakMap();\nfunction layoutPatch(lines, split) {\n  const rows = [];\n  const identify = (l, index) =>\n    l.index === index ? l : { a: l.a, b: l.b, op: l.op, text: l.text, marker: l.marker, index };\n  for (let i = 0; i < lines.length;) {\n    const l = lines[i];\n    if (!split || l.marker || l.op === ' ') {\n      const item = identify(l, i++);\n      rows.push(split ? [item, item] : [item]);\n      continue;\n    }\n    // Fill both halves in place without allocating temporary replacement arrays.\n    let old = rows.length,\n      fresh = old;\n    while (i < lines.length && !lines[i].marker && lines[i].op !== ' ') {\n      const side = lines[i].op === '-' ? 0 : 1;\n      const at = side ? fresh++ : old++;\n      if (at === rows.length) rows.push([undefined, undefined]);\n      rows[at][side] = identify(lines[i], i++);\n    }\n  }\n  return rows;\n}\nfunction patchPlan(lines, split) {\n  let plans = layouts.get(lines);\n  if (!plans) layouts.set(lines, (plans = []));\n  if (plans[+split]) return plans[+split];\n  if (lines.offsets) return (plans[+split] = packedPlan(lines, split));\n  const rows = layoutPatch(lines, split),\n    starts = [0],\n    byLine = new Int32Array(lines.length);\n  const widths = [0, 0],\n    wide = /[\\t\\u1100-\\uffff]/;\n  for (let i = 0; i < rows.length; i++) {\n    const pair = rows[i];\n    if (pair[0]?.marker && pair[0].text.startsWith('@@ ')) starts.push(i);\n    for (let j = 0; j < pair.length; j++) {\n      const item = pair[j];\n      if (!item) continue;\n      byLine[item.index] = i;\n      if (item.marker) continue;\n      // The widest line need not be in the rendered slice. Count CJK and tab stops.\n      const text = item.text;\n      let columns = text.length;\n      if (wide.test(text)) {\n        columns = 0;\n        for (const c of text) columns += c === '\\t' ? 2 - (columns % 2) : c.codePointAt(0) >= 0x1100 ? 2 : 1;\n      }\n      if (columns > widths[j]) widths[j] = columns;\n    }\n  }\n  return (plans[+split] = { rows, starts, byLine, widths });\n}\nconst rowHeight = 22;\nfunction locate(v, locations) {\n  let i = 0,\n    hi = locations.length;\n  while (i + 1 < hi) {\n    const mid = (i + hi) >> 1;\n    if (locations[mid] <= v) i = mid;\n    else hi = mid;\n  }\n  return i;\n}\n// One text node for the gutter. Keep both numbers aligned in unified mode,\n// while leaving large original line numbers intact.\nfunction gutterText(l, side, split) {\n  if (split) return String((side ? l.b : l.a) || '');\n  return String(l.a || '') + ' ' + String(l.b || '').padStart(5);\n}\nfunction patchCell(l, side, i, split, run) {\n  const count = run?.length || 1;\n  const meta = ' data-row=\"' + i + '\"' + (count > 1\n    ? ' style=\"height:' + count * rowHeight + 'px\"'\n    : l ? ' data-line=\"' + l.index + '\"' : '');\n  if (!l) return '<div class=\"line blank\"' + meta + '></div>';\n  if (l.marker) return '<div class=\"hunk\"' + meta + '>' + h(l.text) + '</div>';\n  const added = l.op === '+', removed = l.op === '-';\n  const last = run?.at(-1);\n  const label = (l.a && side !== 1 ? '旧行 ' + l.a + (last ? ' 至 ' + last.a : '') : '') +\n    (l.b && (!split || side === 1) ? ' 新行 ' + l.b + (last ? ' 至 ' + last.b : '') : '') +\n    (added ? ' 新增' : removed ? ' 删除' : '');\n  const signs = run && (added || removed)\n    ? ' data-signs=\"' + Array(count).fill(added ? '+' : '−').join('&#10;') + '\"' : '';\n  const numbers = run ? run.map(row => gutterText(row, side, split)).join('\\n') : gutterText(l, side, split);\n  const code = run ? h(run.map(row => row.text).join('\\n')) : syntax(l.text);\n  return '<div class=\"line ' + (added ? 'added' : removed ? 'removed' : '') + '\"' + meta +\n    '><div class=\"numbers\" role=\"img\" aria-label=\"' + label + '\"' + signs + '>' +\n    numbers + '</div><code>' + code + '</code></div>';\n}\n// A fixed-height run has one sticky gutter and one selectable text node.\n// Keep hunk headers, very long lines and wrapped row pairs independent.\nfunction fixedRows({ rows, start, end, split }, side) {\n  let out = '', i = start;\n  let item = rowItem(rows, i, side);\n  while (i < end) {\n    const first = item, from = i;\n    let run;\n    item = ++i < end ? rowItem(rows, i, side) : undefined;\n    if (!first || (!first.marker && first.text.length <= 2000)) {\n      while (i < end && i - from < 24 && first?.op === item?.op &&\n             (!item || (!item.marker && item.text.length <= 2000))) {\n        (run ??= [first]).push(item);\n        item = ++i < end ? rowItem(rows, i, side) : undefined;\n      }\n    }\n    out += patchCell(first, side, from, split, run);\n  }\n  return out;\n}\nfunction sliceRows(model, side) {\n  const { start, end, rows, split, wrapped } = model;\n  if (model.virtual && !wrapped && typeof nativeSyntax !== 'undefined' && nativeSyntax)\n    return fixedRows(model, side);\n  let out = '';\n  for (let i = start; i < end; i++) {\n    out += patchCell(rowItem(rows, i, side), side, i, split);\n    if (split && wrapped) out += patchCell(rowItem(rows, i, 1), 1, i, true);\n  }\n  return out;\n}\nlet nextPatch;\nfunction codeView(f, previous) {\n  if (real && !f.lines) return patchBody(f);\n  const split = ui.split && !compact(),\n    lines = diffLines(f),\n    wrapped = !!ui.wrap;\n  const range = real\n    ? f.range\n    : '@@ -' +\n      (f.before == null ? 0 : 1) +\n      ',' +\n      lines.filter((l) => l.a).length +\n      ' +' +\n      (f.after == null ? 0 : 1) +\n      ',' +\n      lines.filter((l) => l.b).length +\n      ' @@';\n  const plan = patchPlan(lines, split);\n  const { rows, starts, widths } = plan;\n  // Avoid building a full-page slice in a short inspector. paint() corrects\n  // the estimate for user-resized panels and measures wrapped lines in pairs.\n  const height = typeof innerHeight === 'number' ? innerHeight : 900;\n  const docked = ui.page === 'graph' && !ui.expanded && !ui.focusCode;\n  const viewport = docked ? Math.min(520, Math.max(265, height * 0.35)) - 118 : height - 110;\n  const count = Math.max(8, Math.ceil(viewport / rowHeight) + 3);\n  const virtual = rows.length > count;\n  // Map the original Git line before mounting, even when the new side\n  // maps to a much earlier row. Avoid drawing row zero just to discard it.\n  const line = previous?.anchor;\n  const target = !wrapped && virtual && line != null && line < lines.length\n    ? (plan.byLine ? plan.byLine[line] : line) : 0;\n  const start = Math.max(0, Math.min(target, rows.length - count) - 5);\n  const end = Math.min(rows.length, target + count);\n  const model = (nextPatch = { ...plan, wrapped, split, start, end, target, range, virtual });\n  const sides = split ? ['旧版', '新版'] : ['代码'];\n  const content = wrapped\n    ? sliceRows(model, 0)\n    : sides\n        .map(\n          (label, side) =>\n            '<div class=\"half\" tabindex=\"0\" role=\"region\" aria-label=\"' +\n            label +\n            '内容\"><div class=\"codeLines\"' +\n            (virtual ? ' style=\"--code-width:' + widths[side] + 'ch\"' : '') +\n            '>' +\n            sliceRows(model, side) +\n            '</div></div>',\n        )\n        .join('');\n  const rails = wrapped\n    ? ''\n    : '<div class=\"diffRails\" hidden>' +\n      sides\n        .map(\n          (label) =>\n            '<div class=\"rail\"><input type=\"range\" min=\"0\" max=\"0\" value=\"0\" step=\"1\" aria-label=\"' +\n            label +\n            '横向滚动\"></div>',\n        )\n        .join('') +\n      '</div>';\n  const pager =\n    starts.length > 1\n      ? ib('upChunk', 'ChevronUp', '上一处差异') +\n        '<span class=\"part\"></span>' +\n        ib('downChunk', 'ChevronDown', '下一处差异')\n      : '';\n  return (\n    '<div class=\"patchTools\"><span class=\"patchRange truncate\">' +\n    h(range) +\n    '</span><span class=\"spacer\"></span>' +\n    '<span class=\"position\"></span>' +\n    pager +\n    btn('wrap', '自动换行', 'wrapBtn ' + (wrapped ? 'on' : ''), '', 'aria-pressed=\"' + wrapped + '\"') +\n    '</div>' +\n    '<div class=\"codearea ' +\n    (split ? 'split ' : '') +\n    (wrapped ? 'wrapped ' : '') +\n    (virtual ? 'virtual' : '') +\n    '\" data-parts=\"' +\n    starts.join(',') +\n    '\" tabindex=\"0\" role=\"region\" aria-label=\"代码差异\">' +\n    '<div class=\"codeLines\" style=\"padding-top:' + start * rowHeight + 'px;padding-bottom:' +\n    (rows.length - end) * rowHeight +\n    'px\">' +\n    content +\n    '</div></div>' +\n    rails\n  );\n}\n\n// Offscreen rows start at one line. Wrapped heights are measured in pairs, then the\n// leading row's screen position is restored when the estimate above it changes.\nfunction rowMetrics(n, wrapped) {\n  const heights = wrapped ? new Uint32Array(n).fill(rowHeight) : null;\n  const offsets = wrapped ? Uint32Array.from({ length: n + 1 }, (_, i) => i * rowHeight) : null;\n  return {\n    top: (i) => (offsets ? offsets[i] : i * rowHeight),\n    find: (y) => Math.min(n - 1, Math.max(0, offsets ? locate(y, offsets) : Math.floor(y / rowHeight))),\n    measure(start, end, children, split) {\n      if (!wrapped) return;\n      let first = end;\n      for (let i = start; i < end; i++) {\n        const height = children[(i - start) * (split ? 2 : 1)].offsetHeight;\n        if (height && heights[i] !== height) {\n          heights[i] = height;\n          first = Math.min(first, i);\n        }\n      }\n      if (first < end) for (let i = first; i < n; i++) offsets[i + 1] = offsets[i] + heights[i];\n    },\n  };\n}\nlet stopPatchObserver = () => {};\nfunction bindPatch() {\n  stopPatchObserver();\n  stopPatchObserver = () => {};\n  const area = $('.codearea'),\n    model = nextPatch;\n  nextPatch = null;\n  if (!area || !model || !area.clientWidth) return;\n  const { rows, starts, wrapped, split, byLine, range, virtual } = model,\n    n = rows.length;\n  if (!n) return;\n  const box = area.firstElementChild,\n    halves = [...box.querySelectorAll('.half')];\n  const tools = $('.patchTools'),\n    rails = $('.diffRails'),\n    sliders = $$('.rail input');\n  const badge = tools.querySelector('.position'),\n    counter = tools.querySelector('.part');\n  const prev = tools.querySelector('[data-do=upChunk]'),\n    next = tools.querySelector('[data-do=downChunk]');\n  const label = tools.querySelector('.patchRange');\n  const anchorRow = (line) =>\n    line == null ? undefined : byLine ? byLine[line] : line < n ? line : undefined;\n  let metrics = rowMetrics(n, wrapped),\n    lastPart = -1,\n    oldWidth = 0,\n    oldHeight = 0;\n  if (model.target) area.scrollTop = model.target * rowHeight;\n  let clearColors;\n  function paint(first, last, resize) {\n    const change =\n      virtual && ((model.start > 0 && first < model.start + 3) || (model.end < n && last >= model.end - 2));\n    if (!change && !resize) return;\n    const y = area.scrollTop - metrics.top(first);\n    if (change) {\n      clearColors?.();\n      // Keep more rows in the direction of travel. A large jump needs\n      // only a small margin on either side of its destination.\n      const forward = first > model.start + 2;\n      const jump = first >= model.end || last < model.start;\n      const margin = jump && !wrapped ? 3 : 5;\n      model.start = Math.max(0, first - (forward || jump ? margin : 10));\n      model.end = Math.min(n, last + (forward && !jump ? 11 : margin + 1));\n      if (wrapped) writeHTML(box, sliceRows(model, 0));\n      else\n        halves.forEach((pane, j) => {\n          writeHTML(pane.firstElementChild, sliceRows(model, j));\n        });\n      clearColors = colorViewport(box);\n    }\n    metrics.measure(model.start, model.end, box.children, split);\n    box.style.paddingTop = metrics.top(model.start) + 'px';\n    box.style.paddingBottom = metrics.top(n) - metrics.top(model.end) + 'px';\n    if (wrapped) area.scrollTop = metrics.top(first) + y;\n  }\n  function update(resize = false) {\n    let top = area.scrollTop;\n    const height = area.clientHeight;\n    let first = metrics.find(top), last = metrics.find(top + height - 1);\n    paint(first, last, resize);\n    // Fixed-height row replacement keeps the exact scroll range. Avoid\n    // forcing synchronous layout after every virtual slice replacement.\n    if (wrapped || resize) {\n      top = area.scrollTop;\n      first = metrics.find(top);\n      last = metrics.find(top + area.clientHeight - 1);\n    }\n    const text = first + 1 + '–' + (last + 1) + ' / ' + n;\n    if (badge.textContent !== text) badge.textContent = text;\n    if (resize || area.hasAttribute('data-rest')) area.updateRail?.();\n    // Preserve the new side's identity on unified → split → unified round trips.\n    if (anchorRow(area.anchor) !== first) area.anchor = rowAnchor(rows, first);\n    area.lineOffset = top - metrics.top(first);\n    if (starts.length < 2) return;\n    const pinned = area.pinnedPart;\n    if (pinned && Math.abs(top - pinned.y) > 1) area.pinnedPart = null;\n    const index = area.pinnedPart?.index ?? locate(first !== 0 && last === n - 1 ? last : first, starts);\n    if (index === lastPart) return;\n    lastPart = index;\n    counter.textContent = index + 1 + ' / ' + starts.length;\n    prev.disabled = index === 0;\n    next.disabled = index === starts.length - 1;\n    prev.dataset.target = starts[index - 1] ?? 0;\n    next.dataset.target = starts[index + 1] ?? 0;\n    label.textContent = index ? rowItem(rows, starts[index], 0).text.split(' @@')[0] + ' @@' : range;\n  }\n  area.restoreLine = (line, y, offset) => {\n    const i = anchorRow(line);\n    if (i != null) area.anchor = line;\n    area.scrollTop =\n      i == null ? y : metrics.top(i) + Math.min(offset, metrics.top(i + 1) - metrics.top(i) - 1);\n    update();\n  };\n  area.jump = (i) => {\n    area.scrollTop = metrics.top(i);\n    area.pinnedPart = { index: locate(i, starts), y: area.scrollTop };\n    update();\n    if (area.pinnedPart) area.pinnedPart.y = area.scrollTop;\n  };\n  function size() {\n    const width = area.clientWidth, height = area.clientHeight;\n    if (!width || (width === oldWidth && height === oldHeight)) return;\n    if (wrapped && oldWidth && oldWidth !== width) {\n      const row = metrics.find(area.scrollTop);\n      metrics = rowMetrics(n, true);\n      area.scrollTop = metrics.top(row);\n    }\n    oldWidth = width;\n    oldHeight = height;\n    if (rails) {\n      const dims = halves.map((pane) => [pane.clientWidth, pane.scrollWidth, pane.scrollLeft]);\n      let any = false;\n      dims.forEach(([w, full, x], j) => {\n        const max = Math.max(0, full - w),\n          slider = sliders[j];\n        halves[j].toggleAttribute('data-pan',max>0);\n        slider.max = String(max);\n        slider.value = String(x);\n        slider.disabled = !max;\n        any ||= !!max;\n        slider.style.setProperty(\n          '--thumb-size',\n          Math.max(36, Math.floor(((w - 12) * w) / Math.max(1, full))) + 'px',\n        );\n      });\n      rails.hidden = !any;\n    }\n    update(true);\n  }\n  halves.forEach((pane, j) => {\n    const slider = sliders[j];\n    function sync() {\n      slider.value = String(pane.scrollLeft);\n      slider.setAttribute(\n        'aria-valuetext',\n        Math.round((pane.scrollLeft / Math.max(1, +slider.max)) * 100) + '%',\n      );\n    }\n    slider.addEventListener('input', () => {\n      pane.scrollLeft = Number(slider.value);\n      sync();\n    });\n    pane.addEventListener('scroll', sync, { passive: true });\n  });\n  area.addEventListener('scroll', () => update(), { passive: true });\n  const observer = new ResizeObserver(size);\n  observer.observe(area);\n  const desktop = virtual && typeof graphConnection !== 'undefined' ? graphConnection : undefined;\n  const releaseColumns = desktop?.parkColumns?.(halves);\n  stopPatchObserver = () => {\n    observer.disconnect();\n    desktop?.codeScroller?.release?.();\n    releaseColumns?.();\n    clearColors?.();\n  };\n  size();\n  clearColors ??= colorViewport(box);\n  if (!wrapped) desktop?.codeScroller?.bind?.(area);\n}\nfunction jumpChunk(button) {\n  $('.codearea')?.jump?.(+button.dataset.target);\n}\n\n// The host checks the same token again under the repository write lock.\nasync function execute(action, params = {}, destination = 'stay') {\n  if (busy) return '操作正在进行中。';\n  const inside = dialog.open;\n  const token = snapshot.token;\n  const shelve = inside && !!$('#shelve')?.checked;\n  const was = work.find((f) => f.key === ui.path);\n  if (destination !== 'stay') checkpoint();\n  setBusy(true);\n  try {\n    const steps = await call(action, { ...params, shelve, token });\n    if (action === 'commit') ui.draft = '';\n    if (['stage', 'unstage', 'resolve'].includes(action)) {\n      for (const key of ['other', 'staged', 'untracked']) ui.closed.delete(key);\n      if (was && (params.path === was.path || params.group))\n        ui.path = (action === 'unstage' ? 'f:' : 'i:') + encodeURIComponent(was.path);\n    }\n    try {\n      await reload(destination === 'head');\n      if (destination === 'stash') {\n        ui.stash = 0;\n        openPage('stash');\n      }\n      if (destination === 'work') openPage('work');\n      notify(steps.join(' · '));\n    } catch (e) {\n      stale = true;\n      notify('操作已执行，请重新刷新。' + e.message);\n    }\n  } catch (e) {\n    let changed = false;\n    try {\n      if ((await call('check')) !== token) {\n        await reload();\n        changed = true;\n      }\n    } catch {\n      stale = true;\n    }\n    if (inside && !changed) return e.message;\n    dialog.close();\n    modal(\n      '操作未完成',\n      'GitBranch',\n      '<p class=\"error\">' +\n        h(e.message) +\n        '</p>' +\n        (changed ? note('已重新读取仓库。请核对当前分支与工作区，再决定下一步。') : ''),\n    );\n    return ' ';\n  } finally {\n    setBusy(false);\n  }\n}\nconst protect = () =>\n  work.length\n    ? note('工作区有 ' + work.length + ' 项更改。切换前可以先储藏，之后手动恢复。') +\n      check('shelve', '先储藏全部更改，包含未跟踪文件')\n    : '';\nconst guarded = () => (work.length && !$('#shelve')?.checked ? '请先选择储藏更改，或返回工作区提交。' : '');\nfunction saveDialog() {\n  modal(\n    '储藏工作区更改',\n    'Archive',\n    field('stashName', '储藏说明', '', '可选，默认使用当前分支名') +\n      check('include', '包含未跟踪文件', true) +\n      check('keep', '保留工作区里的已暂存更改') +\n      note('储藏会记录暂存区和工作区的内容。选择保留时，已暂存的内容仍可继续提交。'),\n    '创建储藏',\n    () =>\n      execute(\n        'save',\n        {\n          message: $('#stashName').value.trim() || 'WIP on ' + branch,\n          include: $('#include').checked,\n          keep: $('#keep').checked,\n        },\n        'stash',\n      ),\n  );\n}\nfunction stashAction(action) {\n  const index = ui.stash,\n    s = stashes[index],\n    drop = action === 'drop';\n  const title = { apply: '应用储藏', pop: '弹出储藏', drop: '删除储藏' }[action];\n  const desc = {\n    apply: '恢复到 ' + branch + '，保留储藏记录。',\n    pop: '恢复到 ' + branch + '，成功后移除记录。',\n    drop: '删除后无法从此列表恢复其中的更改。',\n  }[action];\n  modal(\n    title,\n    drop ? 'Trash2' : 'ArchiveRestore',\n    pair('stash@{' + index + '}', s.msg) +\n      pair('对象 ID', short(s.id)) +\n      note(desc) +\n      (!drop ? check('restore', '恢复原暂存状态') : ''),\n    title,\n    () => execute(action, { index, id: s.id, restore: !!$('#restore')?.checked }, drop ? 'stash' : 'work'),\n    drop,\n  );\n}\nfunction commitEdits(message) {\n  return execute('commit', { message }, 'head');\n}\nfunction commit() {\n  const staged = work.filter((f) => f.staged);\n  if (!ui.draft.trim() || !staged.length) return;\n  modal(\n    '提交已暂存更改',\n    'GitCommitHorizontal',\n    pair('提交到', branch) +\n      pair('提交信息', ui.draft.trim()) +\n      plan(staged.map((f) => f.path)) +\n      note('其余 ' + (work.length - staged.length) + ' 项更改保留在工作区。'),\n    '确认提交',\n    () => commitEdits(ui.draft.trim()),\n  );\n}\nfunction createRef(kind, id) {\n  if (!id) return notify('请先创建首次提交。');\n  const tag = kind === 'tag',\n    label = tag ? '标签' : '分支';\n  modal(\n    '新建' + label,\n    tag ? 'Tag' : 'GitBranch',\n    pair('基于提交', short(id)) +\n      field('name', label + '名称', '', tag ? 'v1.0.0' : 'feature/new-page') +\n      (!tag ? check('checkout', '创建后切换到新分支') + '<div id=\"branchGuard\"></div>' : ''),\n    '创建' + label,\n    () => {\n      const name = $('#name').value.trim(),\n        checkout = !tag && $('#checkout').checked;\n      if (checkout && guarded()) return guarded();\n      return execute(kind, { name, id, checkout }, checkout ? 'head' : 'stay');\n    },\n  );\n  if (!tag)\n    $('#checkout').onchange = () => writeHTML($('#branchGuard'), $('#checkout').checked ? protect() : '');\n}\nfunction checkout(name) {\n  if (name === branch) {\n    home();\n    return;\n  }\n  modal(\n    '切换分支',\n    'GitBranch',\n    pair('当前分支', branch) + pair('切换至', name) + protect(),\n    '切换分支',\n    () => guarded() || execute('checkout', { name }, 'head'),\n  );\n}\nfunction transplant(action, id) {\n  const pick = action === 'pick',\n    c = findCommit(id),\n    title = pick ? '拣选提交' : '还原提交';\n  modal(\n    title,\n    pick ? 'GitFork' : 'Undo2',\n    pair('来源', short(id)) +\n      pair('提交', c.msg) +\n      pair('目标分支', branch) +\n      note(pick ? '将改动作为一条新提交应用到当前分支。' : '将创建一条新提交撤销该改动，保留原提交。') +\n      protect(),\n    title,\n    () => guarded() || execute(action, { id }, 'head'),\n  );\n}\nfunction mergeDialog(name) {\n  modal(\n    '合并分支',\n    'GitMerge',\n    pair('来源', name) + pair('合入', branch) + note('有新提交时创建合并提交，保留两个分支。') + protect(),\n    '确认合并',\n    () => guarded() || execute('merge', { name }, 'head'),\n  );\n}\nfunction operationDialog() {\n  const op = snapshot.operation,\n    files = work.filter((f) => f.conflict);\n  const canProceed = op && op !== 'rebase';\n  modal(\n    '处理当前操作',\n    'GitMerge',\n    pair('操作', op || '文件冲突') +\n      pair('当前分支', branch) +\n      (files.length\n        ? plan(files.map((f) => f.path)) + note('在编辑器中解决冲突并保存，刷新后在工作区逐个标记已解决。')\n        : note('没有剩余冲突，请确认所有已暂存的修改。')) +\n      (op === 'rebase' ? note('请在原工具完成或中止变基。') : '') +\n      btn('inspectWork', '查看工作区', 'outline') +\n      (canProceed ? btn('cancelOp', '中止当前操作…', 'dangerText') : ''),\n    canProceed && !files.length ? '继续 ' + op : '',\n    () => execute('continue', {}, 'head'),\n  );\n}\nconst flows = {\n  feature: ['功能开发', 'GitBranch', 'quick-filter'],\n  release: ['版本发布', 'Rocket', '2.5.0'],\n  hotfix: ['紧急修复', 'Bug', '2.4.1'],\n};\nfunction flowMenu(at) {\n  const type = branch.split('/')[0];\n  popup(at, 'Git Flow', [\n    branch.includes('/') && Object.hasOwn(flows, type) && ['finish:' + type, '完成 ' + branch, 'GitMerge'],\n    ...Object.entries(flows).map(([key, [label, glyph]]) => ['start:' + key, label + ' · ' + key, glyph]),\n    '-',\n    ['flowRules', '配置分支规则', 'Settings2'],\n  ]);\n}\nfunction flowRules() {\n  const choices = Object.keys(branches).map((n) => [n, n]);\n  const select = (id, label, value) => selectBox(id, label, [['', '请选择分支'], ...choices], value);\n  modal(\n    'Git Flow 分支规则',\n    'Workflow',\n    select('production', '生产分支', production) +\n      select('dev', '开发分支', dev) +\n      plan([\n        'feature 从开发分支创建，完成后合入开发分支。',\n        'release 从开发分支创建，完成后合入生产分支、打标签，再合回开发分支。',\n        'hotfix 从生产分支创建，完成步骤与 release 相同。',\n      ]) +\n      note('需要两个不同的本地分支。选择在此标签页按仓库保留。'),\n    '保存',\n    () => {\n      const p = $('#production').value,\n        d = $('#dev').value;\n      if (!p || !d || p === d) return '请选择两个不同的本地分支。缺少分支时请先在图谱中新建。';\n      production = p;\n      dev = d;\n      prefs.set(repoKey(), { production, dev });\n      notify('分支规则已保存');\n    },\n  );\n}\nfunction flowStart(type) {\n  if (!branches[dev] || !branches[production]) return flowRules();\n  const [label, glyph, example] = flows[type],\n    base = type === 'hotfix' ? production : dev;\n  modal(\n    '开始' + label,\n    glyph,\n    field(\n      'suffix',\n      type === 'feature' ? '功能名称' : type === 'release' ? '版本号' : '修复名称',\n      '',\n      example,\n    ) +\n      '<div id=\"steps\"></div>' +\n      protect(),\n    '创建并切换',\n    () => {\n      const suffix = $('#suffix').value.trim();\n      if (!suffix) return '请输入分支名称。';\n      return guarded() || execute('start', { type, dev, production, name: type + '/' + suffix }, 'head');\n    },\n  );\n  const preview = () =>\n    writeHTML(\n      $('#steps'),\n      plan([\n        '从 ' + base + ' · ' + short(branches[base]) + ' 创建分支',\n        '切换到 ' + type + '/' + ($('#suffix').value.trim() || '…'),\n      ]),\n    );\n  $('#suffix').oninput = preview;\n  preview();\n}\nfunction finish(type) {\n  if (!branches[dev] || !branches[production]) return flowRules();\n  const versioned = type !== 'feature',\n    suffix = branch.split('/').slice(1).join('/');\n  const tag = /^v?\\d+\\.\\d+\\.\\d+/.test(suffix) ? 'v' + suffix.replace(/^v/, '') : '';\n  modal(\n    '完成' + flows[type][0],\n    'GitMerge',\n    pair('来源分支', branch) +\n      (versioned ? field('version', '发布标签', tag, 'v1.0.0') : '') +\n      '<div id=\"steps\"></div>' +\n      protect() +\n      note('保留来源分支，不自动推送。发生冲突时停止，已完成的步骤仍然保留。'),\n    '确认完成',\n    () => {\n      const version = $('#version')?.value.trim();\n      if (versioned && !version) return '请填写版本标签。';\n      return guarded() || execute('finish', { type, dev, production, version }, 'head');\n    },\n  );\n  const preview = () =>\n    writeHTML(\n      $('#steps'),\n      plan([\n        ...(versioned\n          ? ['合入 ' + production, '在 ' + production + ' 创建标签 ' + ($('#version').value.trim() || '…')]\n          : []),\n        '合入 ' + dev,\n        '切换到 ' + dev,\n      ]),\n    );\n  if (versioned) $('#version').oninput = preview;\n  preview();\n}\nfunction remoteAction(action) {\n  const push = action === 'push',\n    known = !!remote[branch];\n  modal(\n    push ? '推送分支' : '拉取分支',\n    push ? 'ArrowUp' : 'ArrowDown',\n    pair('本地分支', branch) +\n      pair('远程分支', 'origin/' + branch) +\n      note(\n        push\n          ? known\n            ? '按最近获取的记录，领先 ' +\n              snapshot.ahead +\n              ' 条，落后 ' +\n              snapshot.behind +\n              ' 条。仅常规推送。'\n            : '推送同名分支并设置上游。'\n          : '仅允许快进更新，分叉时停止。',\n      ) +\n      (push ? '' : protect()),\n    push ? '确认推送' : '确认拉取',\n    () => (!push && guarded()) || execute(action, {}, push ? 'stay' : 'head'),\n  );\n}\nfunction commandAction(a, key, at) {\n  switch (a) {\n    case 'track': {\n      const id = remote[key];\n      if (!id || Object.hasOwn(branches, key)) return true;\n      modal(\n        '创建跟踪分支并切换',\n        'GitBranch',\n        pair('当前分支', branch) +\n          pair('远程分支', 'origin/' + key) +\n          pair('新建本地分支', key) +\n          note('从最近获取的 ' + short(id) + ' 创建分支并设置上游。不会自动拉取或推送。') +\n          protect(),\n        '创建并切换',\n        () => guarded() || execute('track', { name: key, id }, 'head'),\n      );\n      break;\n    }\n    case 'repo':\n      chooseWorkspace(at);\n      break;\n    case 'workspace':\n      switchRepository({id:key,folder:''});\n      break;\n    case 'older':\n      limit = Math.min(limit + 200, 3000);\n      refresh();\n      break;\n    case 'refresh':\n      refresh();\n      break;\n    case 'fetch':\n      execute('fetch');\n      break;\n    case 'operation':\n      operationDialog();\n      break;\n    case 'inspectWork':\n      dialog.close();\n      changePage('work');\n      break;\n    case 'cancelOp':\n      modal(\n        '中止 ' + snapshot.operation,\n        'Undo2',\n        note('放弃当前操作中的冲突解决进度。之前完成的合并与标签仍会保留。'),\n        '中止当前操作',\n        () => execute('abort', {}, 'head'),\n        true,\n      );\n      break;\n    case 'stage': {\n      const f = work[+key];\n      if (f.conflict)\n        modal(\n          '标记冲突已解决',\n          'GitMerge',\n          pair('文件', f.path) + note('请确认已在编辑器中处理并保存所有冲突。本操作会暂存当前文件。'),\n          '标记已解决',\n          () => execute('resolve', { path: f.path }),\n        );\n      else execute(f.staged ? 'unstage' : 'stage', { path: f.path });\n      break;\n    }\n    case 'all':\n      execute(key === 'staged' ? 'unstage' : 'stage', { group: key });\n      break;\n    case 'compare':\n      if (commits.length > 1) return false;\n      notify('至少需要两次提交才能比较。');\n      break;\n    case 'filter':\n    case 'vs':\n      if (!key || findCommit(a === 'filter' ? refId(key) : key)) return false;\n      jumpToRef(a, key);\n      break;\n    default:\n      return false;\n  }\n  return true;\n}\n\nconst dialog=$('#dialog'),menu=$('#menu'),root=$('#app');\nconst inPane=typeof graphConnection!=='undefined';\nconst isNativeMenu=!inPane&&'popover' in HTMLElement.prototype;\nif(inPane)menu.removeAttribute('popover');\nfunction panelRect(el){\n const rect=el.getBoundingClientRect();\n if(!inPane)return rect;\n const origin=document.body.getBoundingClientRect();\n return {left:rect.left-origin.left,top:rect.top-origin.top,bottom:rect.bottom-origin.top,width:rect.width};\n}\nfunction menuPoint(e){\n const origin=inPane?document.body.getBoundingClientRect():{left:0,top:0};\n return {x:e.clientX-origin.left,y:e.clientY-origin.top};\n}\nif(!isNativeMenu)menu.hidden=true;\nlet timeout,tipTimer,anchor,menuOpen=false;\nconst hintBox=document.createElement('div');\nhintBox.id='tooltip';hintBox.hidden=true;document.body.append(hintBox);\nfunction hideTip(){clearTimeout(tipTimer);hintBox.hidden=true}\nfunction tip(e){\n const el=e.target.closest('[data-tip]');\n hideTip();\n if(!el||dialog.open||menuOpen)return;\n tipTimer=setTimeout(()=>{\n   if(!el.isConnected)return;\n   const rect=panelRect(el);\n   hintBox.textContent=el.dataset.tip;hintBox.hidden=false;\n   hintBox.style.left=Math.max(5,Math.min(innerWidth-hintBox.offsetWidth-5,rect.left+(rect.width-hintBox.offsetWidth)/2))+'px';\n   hintBox.style.top=(rect.bottom+36>innerHeight?rect.top-hintBox.offsetHeight-5:rect.bottom+5)+'px';\n },500);\n}\ndocument.addEventListener('pointerover',tip);\ndocument.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))tip(e)});\nfor(const e of ['pointerout','focusout','pointerdown','scroll'])document.addEventListener(e,hideTip,true);\nfunction notify(message){\n clearTimeout(timeout);$('#toast').textContent=message;\n timeout=setTimeout(()=>$('#toast').textContent='',2500);\n}\nfunction closeMenu(){\n if(!menuOpen)return;\n if(isNativeMenu)menu.hidePopover();else menu.hidden=true;\n menuOpen=false;anchor=null;menu.replaceChildren();\n}\nmenu.addEventListener('toggle',e=>{menuOpen=e.newState==='open'});\nfunction popup(at,title,items,point){\n closeMenu();anchor=at;\n writeHTML(menu,(title?`<div class=\"menuLabel\">${h(title)}</div>`:'')+items.filter(Boolean).map(item=>{\n   if(item==='-')return '<hr>';\n   const [a,s,glyph,checked,cls]=item;\n   return btn(a,(glyph?icon(glyph,15):'')+`<span class=\"truncate\">${h(s)}</span>`+(checked?'<span class=\"spacer\"></span>'+icon('Check',14):''),cls||'');\n }).join(''));\n if(isNativeMenu)menu.showPopover();else menu.hidden=false;\n menuOpen=true;\n const r=panelRect(at),w=menu.offsetWidth,t=menu.offsetHeight;\n let x=point?.x??r.left,y=point?.y??(r.bottom+5);\n if(y+t>innerHeight-6)y=(point?.y??r.top)-5-t;\n menu.style.left=Math.max(6,Math.min(x,innerWidth-6-w))+'px';menu.style.top=Math.max(6,y)+'px';\n menu.querySelector('button')?.focus();\n}\n// A closed comparison dialog can otherwise keep two lists of 3000 options and their closures.\ndialog.addEventListener('close',()=>{if(!dialog.open){dialog.replaceChildren();if(inPane)root.inert=false}});\nfunction modal(title,glyph,body,ok='',submit=null,destructive=false){\n closeMenu();hideTip();\n writeHTML(dialog,`<div class=\"modalContent\">\n   <div class=\"modalHead\">${icon(glyph,20)}<h1 id=\"modal-title\">${h(title)}</h1><span class=\"spacer\"></span>${ib('dismiss','X','关闭窗口')}</div>\n   <div class=\"modalBody\">${body}<div id=\"error\" role=\"alert\"></div></div>\n   <div class=\"modalFoot\"><small>${h(dialogCaption())}</small>\n    <button type=\"button\" class=\"outline\" data-do=\"dismiss\" value=\"cancel\" ${destructive&&!real?'autofocus':''}>${ok?'取消':'关闭'}</button>\n    ${ok?`<button type=\"button\" class=\"${destructive?'destructive':'primary'}\" value=\"ok\" id=\"ok\">${h(ok)}</button>`:''}\n   </div></div>`);\n if(ok&&submit)$('#ok').addEventListener('click',async()=>{\n   if(real&&busy)return;\n   const result=submit();\n   const message=result instanceof Promise?await result:result;\n   if(message){$('#error').className='error';$('#error').textContent=message;return}\n   dialog.close();\n });\n if(!dialog.open){\n   if(inPane){root.inert=true;dialog.show()}\n   else dialog.showModal();\n }\n}\nconst field=(name,label,value='',placeholder='')=>`<div class=\"field\"><label for=\"${name}\">${h(label)}</label><input id=\"${name}\" value=\"${h(value)}\" placeholder=\"${h(placeholder)}\" maxlength=\"90\" ${real?'':'autofocus'}></div>`;\nconst check=(id,label,on=false)=>`<label class=\"checkRow\" for=\"${id}\"><input id=\"${id}\" type=\"checkbox\" ${on?'checked':''}>${h(label)}</label>`;\nconst selectBox=(id,label,items,value)=>`<div class=\"field\"><label for=\"${id}\">${h(label)}</label><select id=\"${id}\">${items.map(([key,name])=>`<option value=\"${h(key)}\" ${value===key?'selected':''}>${h(name)}</option>`).join('')}</select></div>`;\nconst note=s=>`<div class=\"note\">${h(s)}</div>`;\nconst plan=steps=>`<div class=\"plan\">${steps.map((s,i)=>`<div class=\"step\"><i>${i+1}</i><span>${h(s)}</span></div>`).join('')}</div>`;\nconst pair=(a,b)=>`<div class=\"pair\"><span>${h(a)}</span><strong>${h(b)}</strong></div>`;\n// Keep navigation, file and code scroll positions independent of transient dialogs.\nconst trail=[],forward=[],lastView={},scrolls=new Map();\nconst viewFields=['page','selection','base','ref','author','query','live','path','shown','expanded','smallDetail','focusCode','stash'];\nlet displayed=null;\nconst view=()=>({...Object.fromEntries(viewFields.map(k=>[k,ui[k]])),...(real?{stashId:stashes[ui.stash]?.id,authorName:people[ui.author]?.[0]}:{})});\nfunction scrollAreas(v){\n const scope=v.page==='graph'?(v.live?'work':'commit/'+v.selection+'/'+v.base):v.page==='stash'?'stash/'+(v.stashId||v.stash):'work';\n const fileKey=scope+'/'+v.path;\n return [['#log','log/'+v.ref+'/'+v.author+'/'+v.query],['.fileScroll','files/'+scope],['.codearea','code/'+fileKey],['.split .half:first-child','left/'+fileKey],['.split .half:last-child','right/'+fileKey],['.codearea:not(.split) .half','unified/'+fileKey],['.stashList','stashList']];\n}\n// CSS can hide a pane before resize fires. Keep the last stable viewport across breakpoints.\nfunction storePosition(el,sel,key){\n if(sel==='.fileScroll'&&el.hasAttribute('data-pending'))return;\n const code=sel==='.codearea';\n scrolls.set(key,[el.scrollLeft,el.scrollTop,code?el.anchor:null,code?el.lineOffset||0:0]);\n if(scrolls.size>600)scrolls.delete(scrolls.keys().next().value);\n}\nfunction rememberScroll(scope=document){\n if(!displayed)return;\n for(const [sel,key] of scrollAreas(displayed)){\n   const el=scope.querySelector(sel);if(!el?.clientHeight)continue;\n   storePosition(el,sel,key);\n }\n}\nfunction restoreScroll(scope=document){\n displayed=view();\n for(const [sel,key] of scrollAreas(displayed)){\n   const el=scope.querySelector(sel);if(!el||!el.clientHeight)continue;\n   const [x,y,anchor,offset]=scrolls.get(key)||[0,0];\n   if(el.restoreLine){\n     if(anchor!=null||y||el.scrollTop)el.restoreLine(anchor,y,offset);\n   }else if(el.scrollTop!==y)el.scrollTop=y;\n   if(el.scrollLeft!==x)el.scrollLeft=x;\n   el.onscrollend=()=>{if(el.isConnected&&el.clientHeight)storePosition(el,sel,key)};\n }\n if(scope===document)syncArrows();\n}\nfunction syncArrows(){\n for(const [a,items] of [['previous',trail],['next',forward]]){const b=$('[data-do=\"'+a+'\"]');if(b)b.disabled=!items.length}\n}\nfunction checkpoint(){\n const v=view();lastView[v.page]=v;\n if(JSON.stringify(trail.at(-1))!==JSON.stringify(v))trail.push(v);\n if(trail.length>80)trail.shift();\n forward.length=0;\n}\nfunction restoreView(v){\n Object.assign(ui,v,{drawer:false});\n if(real&&v.stashId)ui.stash=Math.max(0,stashes.findIndex(s=>s.id===v.stashId));\n if(real&&v.authorName)ui.author=String(people.findIndex(p=>p[0]===v.authorName));\n if(!stashes[ui.stash])ui.stash=0;\n if(!work.length&&ui.live){ui.live=false;ui.focusCode=false;ui.expanded=false}\n if(!compact())ui.smallDetail=false;\n if(real)repairView();\n if(ui.focusCode&&compact())ui.smallDetail=true;\n if(ui.page!=='graph'&&!(ui.page==='work'?work.length:stashes.length)){ui.focusCode=false;ui.smallDetail=false}\n render();\n}\nfunction moveThroughHistory(back){\n const stack=back?trail:forward;\n if(!stack.length)return;\n const from=view();lastView[from.page]=from;(back?forward:trail).push(from);restoreView(stack.pop());\n}\nfunction changePage(page){\n if(page===ui.page&&!ui.focusCode&&!ui.smallDetail){ui.drawer=false;render();return}\n checkpoint();\n if(lastView[page])restoreView(lastView[page]);else openPage(page);\n}\nfunction clearFilter(){ui.ref='';ui.author='';ui.query=''}\nfunction openPage(page){\n Object.assign(ui,{page,live:false,drawer:false,expanded:false,smallDetail:false,focusCode:false,path:null});\n if(page==='graph'){clearFilter();ui.shown=true;ui.base=null;ui.selection=current().id}\n render();if($('#log'))$('#log').scrollTop=0;\n}\nfunction focusRow(){\n const log=$('#log'),i=graphWindow?.positions.get(ui.selection);\n if(!log?.clientHeight||i==null)return;\n const y=(i+(log.querySelector('.pending')?1:0))*ui.rowHeight;\n if(y<log.scrollTop)log.scrollTop=y;\n else if(y+ui.rowHeight>log.scrollTop+log.clientHeight)log.scrollTop=y+ui.rowHeight-log.clientHeight;\n log.reframe?.();\n}\nfunction choose(id,base=null,fromRow=false){\n // An ordinary row click changes selection and inspector only. Keep the\n // existing scroller, graph geometry, focused row and sidebar mounted.\n const box=fromRow&&real&&ui.shown&&!ui.live&&!ui.focusCode&&!compact()&&\n   !root.classList.contains('drawer')&&$('.inspector')&&$('.historyList');\n const same=id===ui.selection&&ui.base===base&&!ui.live;\n const remembered=trail.slice().reverse().find(v=>v.page==='graph'&&!v.live&&v.selection===id&&v.base===base);\n Object.assign(ui,{selection:id,live:false,base:base===id?null:base,path:same?ui.path:remembered?.path,shown:true,smallDetail:compact(),focusCode:false,drawer:false});\n if(box){\n   markSelection(box);\n   selectDetails();\n }else render();\n focusRow();\n}\nfunction home(){\n openPage('graph');\n if(compact())return;\n focusRow();\n}\nfunction filter(ref){\n const chosen=ui.ref===ref?'':ref;\n clearFilter();Object.assign(ui,{page:'graph',live:false,ref:chosen,drawer:false,smallDetail:false,expanded:false,focusCode:false,base:null,shown:true,selection:refId(chosen)||current().id,path:null});\n render();$('#log').scrollTop=0;\n}\nfunction updateSearch(){\n ui.live=false;\n const list=visibleHistory();\n if(!list.some(c=>c.id===ui.selection)){\n  if(list.length){ui.selection=list[0].id;ui.path=null;ui.shown=true}\n  else ui.shown=false;\n  ui.base=null;\n }\n ui.smallDetail=false;ui.expanded=false;ui.focusCode=false;\n render();$('#log').scrollTop=0;\n}\nfunction comparison(id=ui.selection){\n const options=commits.map(c=>[c.id,short(c.id)+'  ·  '+c.msg]);\n const fallback=findCommit(id)?.parents?.[0]||commits.find(c=>c.id!==id)?.id||commits[0].id;\n modal('比较两次提交','GitPullRequest',selectBox('from','基准提交',options,ui.base||fallback)+selectBox('to','目标提交',options,id)+note('查看从基准提交到目标提交的差异，可在结果中交换方向。'),'查看差异',()=>{\n  const a=$('#from').value,b=$('#to').value;\n  if(a===b)return '请选择两次不同的提交';\n  checkpoint();clearFilter();ui.page='graph';choose(b,a);\n });\n}\nfunction contextMenu(at,id,point){\n const c=findCommit(id);\n popup(at,short(id)+' · '+people[c.who][0]+' · '+c.when,[\n  ['single:'+id,'查看提交详情','GitCommitHorizontal'],['compare:'+id,'比较提交…','GitPullRequest'],\n  ['copy:'+id,'复制哈希','Copy'],['copyMsg:'+id,'复制提交信息','Clipboard'],'-',\n  ['new:'+id,'从这里新建分支…','GitBranch'],['tag:'+id,'添加标签…','Tag'],\n  c.parents.length===1&&['pick:'+id,'拣选 Cherry-pick…','GitFork'],\n  c.parents.length===1&&['revert:'+id,'还原 Revert…','Undo2']\n ],point);\n}\nfunction refMenu(at,name,point){\n const local=Object.hasOwn(branches,name),id=refId(name);\n popup(at,name,[\n   ['filter:'+name,ui.ref===name?'清除筛选':'查看历史','GitGraph'],\n   local&&branch!==name&&['checkout:'+name,'切换到此分支…','GitBranch'],\n   real&&name.startsWith('origin/')&&!Object.hasOwn(branches,name.slice(7))&&['track:'+name.slice(7),'创建跟踪分支并切换…','Cloud'],\n   local&&branch!==name&&['merge:'+name,'合入当前分支…','GitMerge'],\n   id!==current().id&&['vs:'+id,'与当前分支比较','GitPullRequest'],\n   ['new:'+id,'从这里新建分支…','Plus'],['copy:'+name.replace(/^tag\\//,''),'复制名称','Copy']\n ],point);\n}\nfunction setHeight(){\n const history=$('.history');\n if(!history||!ui.shown||compact()||ui.expanded||ui.focusCode||root.dataset.resized)return;\n const available=$('main').clientHeight-($('.slimNav')?.offsetHeight||0)-$('search').offsetHeight-$('.columns').offsetHeight;\n const rows=Math.max(2,Math.round((available-Math.max(265,innerHeight*.35))/ui.rowHeight));\n root.style.setProperty('--detail',(available-rows*ui.rowHeight)+'px');\n}\nfunction setDensity(){\n ui.rowHeight=innerWidth<=425?48:ui.dense?32:38;\n}\nfunction toggleTheme(){\n const dark=document.documentElement.dataset.theme==='dark';\n document.documentElement.dataset.theme=dark?'light':'dark';render();\n}\nfunction settings(){\n modal('偏好设置','Settings',selectBox('theme','外观',[['light','浅色'],['dark','深色']],document.documentElement.dataset.theme||'light')+\n  selectBox('density','图谱行距',[['normal','标准'],['tight','紧凑']],ui.dense?'tight':'normal')+check('two','默认并排比较',ui.split)+note('偏好设置在当前标签页生效。窄栏优先显示统一差异。'),'保存',()=>{\n    document.documentElement.dataset.theme=$('#theme').value;\n    ui.dense=$('#density').value==='tight';setDensity();ui.split=$('#two').checked;render();notify('偏好已更新');\n });\n}\nfunction refsMenu(at){\n popup(at,'筛选历史 · 不切换分支',[['filter:','全部分支','GitGraph',!ui.ref],'-',\n ...Object.keys(branches).map(n=>['filter:'+n,n,'GitBranch',ui.ref===n]),\n ...Object.keys(remote).map(n=>['filter:origin/'+n,'origin/'+n,'Cloud',ui.ref==='origin/'+n]),\n ...Object.keys(tags).map(n=>['filter:tag/'+n,n,'Tag',ui.ref==='tag/'+n])\n ]);\n}\nasync function copyValue(value){\n try{if(real)await call('copyText',{value});else await navigator.clipboard.writeText(value);notify('已复制到剪贴板')}\n catch{modal('复制内容','Copy',field('content','可手动复制',value));$('#content').select()}\n}\nfunction perform(el){\n if(real&&busy)return;\n const [a,...rest]=el.dataset.do.split(':'),key=rest.join(':');\n const at=menu.contains(el)?anchor:el;\n if(menuOpen)closeMenu();\n if(commandAction(a,key,at))return;\n if(ui.drawer&&a!=='sidebar'&&a!=='fold'&&a!=='refMenu')ui.drawer=false;\n switch(a){\n case 'dismiss':dialog.close();return;\n case 'sidebar':if(innerWidth<=1020)ui.drawer=!ui.drawer;else ui.side=!ui.side;break;\n case 'previous':case 'next':moveThroughHistory(a==='previous');return;\n case 'page':changePage(key);return;\n case 'working':checkpoint();Object.assign(ui,{live:true,shown:true,base:null,smallDetail:compact(),focusCode:false,path:lastView.work?.path});break;\n case 'quickCommit':{\n  const staged=work.filter(f=>f.staged);\n  modal('提交已暂存更改','GitCommitHorizontal',pair('提交到',branch)+plan(staged.map(f=>f.path))+field('quick','提交信息',ui.draft,'概括本次改动…')+note('其余 '+(work.length-staged.length)+' 个更改保留在工作区。'),'确认提交',()=>{\n    const text=$('#quick').value.trim();if(!text)return '请填写提交信息。';\n    return commitEdits(text,staged);\n  });$('#quick').addEventListener('input',e=>ui.draft=e.target.value);return;\n }\n case 'fold':if(ui.closed.has(key))ui.closed.delete(key);else ui.closed.add(key);break;\n case 'theme':toggleTheme();return;\n case 'settings':settings();return;\n case 'switch':popup(at,'切换分支',[...Object.keys(branches).map(n=>['checkout:'+n,n,'GitBranch',n===branch]),\n  ...(real?Object.keys(remote).filter(n=>!Object.hasOwn(branches,n)).map(n=>['track:'+n,'origin/'+n,'Cloud']):[]),\n  '-',['new','新建分支…','Plus']]);return;\n case 'more':popup(at,'仓库操作',[['page:graph','提交图谱','GitGraph'],['page:work','工作区 · '+work.length,'FileDiff'],['page:stash','储藏 · '+stashes.length,'Archive'],'-',\n ['fetch','获取 Fetch','CloudDownload'],['pull','拉取 Pull','ArrowDown'],['push','推送 Push','ArrowUp'],['refresh','刷新','RefreshCw'],'-',\n ['settings','偏好设置','Settings']]);return;\n case 'push':case 'pull':remoteAction(a);return;\n case 'flow':flowMenu(at);return;\n case 'flowRules':flowRules();return;\n case 'start':flowStart(key);return;\n case 'finish':finish(key);return;\n case 'filter':checkpoint();filter(key);return;\n case 'refMenu':refMenu(at,key);return;\n case 'refs':refsMenu(at);return;\n case 'authors':popup(at,'筛选作者',[['author:','全部作者','Users',ui.author===''],...people.map((p,i)=>['author:'+i,p[0],'UserRound',ui.author===String(i)])]);return;\n case 'author':checkpoint();ui.author=key;updateSearch();return;\n case 'home':checkpoint();home();return;\n case 'select':checkpoint();choose(key,null,true);return;\n case 'single':checkpoint();choose(key||ui.selection);return;\n case 'swap':checkpoint();choose(ui.base,ui.selection);return;\n case 'context':contextMenu(at,key);return;\n case 'compare':comparison(key||ui.selection);return;\n case 'vs':checkpoint();clearFilter();ui.page='graph';choose(key,current().id);return;\n case 'copy':case 'copyMsg':copyValue(a==='copy'?key:findCommit(key).msg);return;\n case 'new':case 'tag':createRef(a,key||current().id);return;\n case 'checkout':checkout(key);return;\n case 'merge':mergeDialog(key);return;\n case 'pick':case 'revert':transplant(a,key);return;\n case 'file':\n   if(ui.path===key&&!compact())return;\n   checkpoint();ui.path=key;\n   if(compact()){ui.focusCode=true;ui.smallDetail=true}\n   else if(switchFile(key))return;\n   break;\n case 'backfiles':ui.focusCode=false;if(ui.page!=='graph')ui.smallDetail=false;break;\n case 'upChunk':case 'downChunk':jumpChunk(el);return;\n case 'wrap':ui.wrap=!ui.wrap;changePatchLayout();return;\n case 'unified':case 'split':\n   if(ui.split!==(a==='split')){ui.split=a==='split';changePatchLayout()}\n   return;\n case 'tree':ui.tree=!ui.tree;break;\n case 'zoom':if(!ui.focusCode)checkpoint();ui.focusCode=!ui.focusCode;break;\n case 'expand':ui.expanded=!ui.expanded;break;\n case 'close':if(ui.live&&trail.length){while(trail.length&&trail.at(-1).live)trail.pop();if(trail.length){moveThroughHistory(true);return}}ui.live=false;ui.shown=false;ui.expanded=false;ui.smallDetail=false;ui.focusCode=false;ui.base=null;break;\n case 'draft':ui.draft='更新 '+work.filter(f=>f.staged).map(f=>baseName(f.path)).join('、');break;\n case 'commit':commit();return;\n case 'save':saveDialog();return;\n case 'stash':ui.stash=+key;ui.path=null;break;\n case 'apply':case 'pop':case 'drop':stashAction(a);return;\n default:return;\n }\n render();\n}\ndocument.addEventListener('click',e=>{\n if(!menu.contains(e.target))closeMenu();\n const badge=e.target.closest('[data-ref]');\n if(badge){refMenu(badge,badge.dataset.ref);return}\n const el=e.target.closest('[data-do]');if(el)perform(el);\n});\ndocument.addEventListener('contextmenu',e=>{\n const badge=e.target.closest('[data-ref]');\n if(badge){e.preventDefault();refMenu(badge,badge.dataset.ref,menuPoint(e));return}\n const row=e.target.closest('.row'),ref=e.target.closest('.ref');\n if(row||ref){\n   e.preventDefault();const pos=menuPoint(e);\n   if(row)contextMenu(row,row.dataset.do.slice(7),pos);\n   else refMenu(ref,ref.querySelector('button').dataset.do.slice(7),pos);\n }\n});\ndocument.addEventListener('input',e=>{\n if(e.target.id==='query'){\n   ui.query=e.target.value;\n   if(e.isComposing)return;\n   if(real)deferSearchDetails();\n   const pos=e.target.selectionStart;updateSearch();\n   $('#query').focus();$('#query').setSelectionRange(pos,pos);\n }\n if(e.target.id==='message'){\n   ui.draft=e.target.value;$('[data-do=\"commit\"]').disabled=!ui.draft.trim()||!work.some(f=>f.staged);\n }\n});\ndocument.addEventListener('compositionend',e=>{if(e.target.id==='query')e.target.dispatchEvent(new Event('input',{bubbles:true}))});\ndocument.addEventListener('pointerdown',e=>{\n if(!e.target.hasAttribute('data-handle'))return;\n const handle=e.target;handle.setPointerCapture(e.pointerId);e.preventDefault();\n handle.onpointermove=ev=>{\n   const r=$('main').getBoundingClientRect();\n   root.dataset.resized='yes';root.style.setProperty('--detail',Math.max(155,Math.min(r.height-152,r.bottom-ev.clientY))+'px');\n };\n handle.onlostpointercapture=()=>{handle.onpointermove=null;$('#log')?.reframe?.()};\n});\n// Dragging the pane usually requires CSS layout only. Rebuild at structural breakpoints.\nconst layoutMode=()=>innerWidth<=425?0:compact()?1:innerWidth<=1020?2:3;\nlet mode=layoutMode(),resizeFrame;\nwindow.addEventListener('resize',(width,height)=>{\n if(inPane){if(width===innerWidth&&height===innerHeight)return;innerWidth=width;innerHeight=height}\n if(resizeFrame)return;\n resizeFrame=requestAnimationFrame(()=>{\n   resizeFrame=0;\n   if(!innerWidth||!innerHeight)return;\n   const next=layoutMode();\n   closeMenu();hideTip();\n   if(next===mode&&!ui.drawer){setHeight();$('#log')?.reframe?.();return}\n   mode=next;\n   ui.drawer=false;\n   if(compact()){ui.expanded=false;if(ui.focusCode)ui.smallDetail=true}\n   else ui.smallDetail=false;\n   setDensity();render();\n });\n});\nsetDensity();if(real)connectHost();else render();\ndocument.addEventListener('pointerdown',e=>{if(menuOpen&&!menu.contains(e.target))closeMenu()});\ndocument.addEventListener('focusin',e=>{if(menuOpen&&!menu.contains(e.target))closeMenu()});\n\n</script>\n</body>\n</html>\n";
    /* Icons • Lucide 0.468.0
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/
const icons = {
  "GitGraph": "<circle cx=\"5\" cy=\"6\" r=\"3\"/><path d=\"M5 9v6\"/><circle cx=\"5\" cy=\"18\" r=\"3\"/><path d=\"M12 3v18\"/><circle cx=\"19\" cy=\"6\" r=\"3\"/><path d=\"M16 15.7A9 9 0 0 0 19 9\"/>",
  "GitCommitHorizontal": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><line x1=\"3\" x2=\"9\" y1=\"12\" y2=\"12\"/><line x1=\"15\" x2=\"21\" y1=\"12\" y2=\"12\"/>",
  "GitFork": "<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>",
  "GitBranch": "<line x1=\"6\" x2=\"6\" y1=\"3\" y2=\"15\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M18 9a9 9 0 0 1-9 9\"/>",
  "GitPullRequest": "<circle cx=\"18\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M13 6h3a2 2 0 0 1 2 2v7\"/><line x1=\"6\" x2=\"6\" y1=\"9\" y2=\"21\"/>",
  "GitMerge": "<circle cx=\"18\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M6 21V9a9 9 0 0 0 9 9\"/>",
  "FileDiff": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M9 10h6\"/><path d=\"M12 13V7\"/><path d=\"M9 17h6\"/>",
  "FolderGit2": "<path d=\"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5\"/><circle cx=\"13\" cy=\"12\" r=\"2\"/><path d=\"M18 19c-2.8 0-5-2.2-5-5v8\"/><circle cx=\"20\" cy=\"19\" r=\"2\"/>",
  "Folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>",
  "TreePine": "<path d=\"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z\"/><path d=\"M12 22v-3\"/>",
  "FolderOpen": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>",
  "PanelsTopLeft": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>",
  "ListTree": "<path d=\"M21 12h-8\"/><path d=\"M21 6H8\"/><path d=\"M21 18h-8\"/><path d=\"M3 6v4c0 1.1.9 2 2 2h3\"/><path d=\"M3 10v6c0 1.1.9 2 2 2h3\"/>",
  "List": "<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>",
  "Filter": "<polygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/>",
  "Search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>",
  "SlidersHorizontal": "<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>",
  "ChevronDown": "<path d=\"m6 9 6 6 6-6\"/>",
  "ChevronUp": "<path d=\"m18 15-6-6-6 6\"/>",
  "ChevronLeft": "<path d=\"m15 18-6-6 6-6\"/>",
  "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>",
  "Ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>",
  "Plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
  "Minus": "<path d=\"M5 12h14\"/>",
  "Check": "<path d=\"M20 6 9 17l-5-5\"/>",
  "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
  "Archive": "<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\"/><path d=\"M10 12h4\"/>",
  "PackageOpen": "<path d=\"M12 22v-9\"/><path d=\"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z\"/><path d=\"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13\"/><path d=\"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z\"/>",
  "ArchiveRestore": "<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h2\"/><path d=\"M20 8v11a2 2 0 0 1-2 2h-2\"/><path d=\"m9 15 3-3 3 3\"/><path d=\"M12 12v9\"/>",
  "RefreshCw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
  "ArrowDown": "<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>",
  "ArrowUp": "<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>",
  "ArrowLeft": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>",
  "ArrowRight": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>",
  "ArrowLeftRight": "<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>",
  "ArrowUpDown": "<path d=\"m21 16-4 4-4-4\"/><path d=\"M17 20V4\"/><path d=\"m3 8 4-4 4 4\"/><path d=\"M7 4v16\"/>",
  "MoveRight": "<path d=\"M18 8L22 12L18 16\"/><path d=\"M2 12H22\"/>",
  "CircleDot": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
  "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
  "CircleAlert": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>",
  "CircleHelp": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>",
  "Cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>",
  "CloudDownload": "<path d=\"M12 13v8l-4-4\"/><path d=\"m12 21 4-4\"/><path d=\"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284\"/>",
  "CloudUpload": "<path d=\"M12 13v8\"/><path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"m8 17 4-4 4 4\"/>",
  "Download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>",
  "Upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>",
  "ChevronsUpDown": "<path d=\"m7 15 5 5 5-5\"/><path d=\"m7 9 5-5 5 5\"/>",
  "ChevronsRight": "<path d=\"m6 17 5-5-5-5\"/><path d=\"m13 17 5-5-5-5\"/>",
  "UserRound": "<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>",
  "Users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>",
  "Tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
  "Tags": "<path d=\"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19\"/><path d=\"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"6.5\" cy=\"9.5\" r=\".5\" fill=\"currentColor\"/>",
  "File": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/>",
  "FileCode2": "<path d=\"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"m5 12-3 3 3 3\"/><path d=\"m9 18 3-3-3-3\"/>",
  "FilePlus2": "<path d=\"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M3 15h6\"/><path d=\"M6 12v6\"/>",
  "FileText": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>",
  "FileJson": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1\"/><path d=\"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1\"/>",
  "History": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>",
  "Clipboard": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/>",
  "Copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>",
  "House": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
  "CodeXml": "<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>",
  "Eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "ExternalLink": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>",
  "Trash2": "<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>",
  "Undo2": "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>",
  "Redo2": "<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\"/>",
  "RotateCcw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>",
  "Settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "Settings2": "<path d=\"M20 7h-9\"/><path d=\"M14 17H5\"/><circle cx=\"17\" cy=\"17\" r=\"3\"/><circle cx=\"7\" cy=\"7\" r=\"3\"/>",
  "Moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>",
  "Sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>",
  "PanelLeft": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/>",
  "PanelLeftClose": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/><path d=\"m16 15-3-3 3-3\"/>",
  "PanelRight": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M15 3v18\"/>",
  "PanelBottom": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 15h18\"/>",
  "PanelRightClose": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M15 3v18\"/><path d=\"m8 9 3 3-3 3\"/>",
  "PanelLeftOpen": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/><path d=\"m14 9 3 3-3 3\"/>",
  "Maximize2": "<polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" x2=\"14\" y1=\"3\" y2=\"10\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>",
  "Minimize2": "<polyline points=\"4 14 10 14 10 20\"/><polyline points=\"20 10 14 10 14 4\"/><line x1=\"14\" x2=\"21\" y1=\"10\" y2=\"3\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>",
  "Columns2": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M12 3v18\"/>",
  "Rows2": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 12h18\"/>",
  "Combine": "<path d=\"M10 18H5a3 3 0 0 1-3-3v-1\"/><path d=\"M14 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2\"/><path d=\"M20 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2\"/><path d=\"m7 21 3-3-3-3\"/><rect x=\"14\" y=\"14\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"2\" y=\"2\" width=\"8\" height=\"8\" rx=\"2\"/>",
  "ScanLine": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>",
  "Crosshair": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"22\" x2=\"18\" y1=\"12\" y2=\"12\"/><line x1=\"6\" x2=\"2\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"6\" y2=\"2\"/><line x1=\"12\" x2=\"12\" y1=\"22\" y2=\"18\"/>",
  "LocateFixed": "<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\"/><line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/><circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "Waypoints": "<circle cx=\"12\" cy=\"4.5\" r=\"2.5\"/><path d=\"m10.2 6.3-3.9 3.9\"/><circle cx=\"4.5\" cy=\"12\" r=\"2.5\"/><path d=\"M7 12h10\"/><circle cx=\"19.5\" cy=\"12\" r=\"2.5\"/><path d=\"m13.8 17.7 3.9-3.9\"/><circle cx=\"12\" cy=\"19.5\" r=\"2.5\"/>",
  "Boxes": "<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z\"/><path d=\"m7 16.5-4.74-2.85\"/><path d=\"m7 16.5 5-3\"/><path d=\"M7 16.5v5.17\"/><path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z\"/><path d=\"m17 16.5-5-3\"/><path d=\"m17 16.5 4.74-2.85\"/><path d=\"M17 16.5v5.17\"/><path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z\"/><path d=\"M12 8 7.26 5.15\"/><path d=\"m12 8 4.74-2.85\"/><path d=\"M12 13.5V8\"/>",
  "Info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>",
  "ListFilter": "<path d=\"M3 6h18\"/><path d=\"M7 12h10\"/><path d=\"M10 18h4\"/>",
  "Network": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>",
  "Sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>",
  "SquarePen": "<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>",
  "PenLine": "<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/>",
  "Box": "<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>",
  "LayoutGrid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>",
  "FolderTree": "<path d=\"M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z\"/><path d=\"M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z\"/><path d=\"M3 5a2 2 0 0 0 2 2h3\"/><path d=\"M3 3v13a2 2 0 0 0 2 2h3\"/>",
  "Laptop": "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"/>",
  "HardDrive": "<line x1=\"22\" x2=\"2\" y1=\"12\" y2=\"12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><line x1=\"6\" x2=\"6.01\" y1=\"16\" y2=\"16\"/><line x1=\"10\" x2=\"10.01\" y1=\"16\" y2=\"16\"/>",
  "ShieldCheck": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
  "AlignLeft": "<path d=\"M15 12H3\"/><path d=\"M17 18H3\"/><path d=\"M21 6H3\"/>",
  "Clock3": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16.5 12\"/>",
  "CircleDotDashed": "<path d=\"M10.1 2.18a9.93 9.93 0 0 1 3.8 0\"/><path d=\"M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7\"/><path d=\"M21.82 10.1a9.93 9.93 0 0 1 0 3.8\"/><path d=\"M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69\"/><path d=\"M13.9 21.82a9.94 9.94 0 0 1-3.8 0\"/><path d=\"M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7\"/><path d=\"M2.18 13.9a9.93 9.93 0 0 1 0-3.8\"/><path d=\"M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
  "MousePointerClick": "<path d=\"M14 4.1 12 6\"/><path d=\"m5.1 8-2.9-.8\"/><path d=\"m6 12-1.9 2\"/><path d=\"M7.2 2.2 8 5.1\"/><path d=\"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z\"/>",
  "Workflow": "<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>",
  "ListChecks": "<path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>",
  "Bookmark": "<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\"/>",
  "Hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>",
  "UnfoldVertical": "<path d=\"M12 22v-6\"/><path d=\"M12 8V2\"/><path d=\"M4 12H2\"/><path d=\"M10 12H8\"/><path d=\"M16 12h-2\"/><path d=\"M22 12h-2\"/><path d=\"m15 19-3 3-3-3\"/><path d=\"m15 5-3-3-3 3\"/>",
  "FileStack": "<path d=\"M21 7h-3a2 2 0 0 1-2-2V2\"/><path d=\"M21 6v6.5c0 .8-.7 1.5-1.5 1.5h-7c-.8 0-1.5-.7-1.5-1.5v-9c0-.8.7-1.5 1.5-1.5H17Z\"/><path d=\"M7 8v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H15\"/><path d=\"M3 12v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H11\"/>",
  "Braces": "<path d=\"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1\"/><path d=\"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1\"/>",
  "CirclePlus": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12h8\"/><path d=\"M12 8v8\"/>",
  "Bug": "<path d=\"m8 2 1.88 1.88\"/><path d=\"M14.12 3.88 16 2\"/><path d=\"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1\"/><path d=\"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6\"/><path d=\"M12 20v-9\"/><path d=\"M6.53 9C4.6 8.8 3 7.1 3 5\"/><path d=\"M6 13H2\"/><path d=\"M3 21c0-2.1 1.7-3.9 3.8-4\"/><path d=\"M20.97 5c0 2.1-1.6 3.8-3.5 4\"/><path d=\"M22 13h-4\"/><path d=\"M17.2 17c2.1.1 3.8 1.9 3.8 4\"/>",
  "Rocket": "<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\"/><path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\"/><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/>",
  "SquareDashedBottomCode": "<path d=\"M10 9.5 8 12l2 2.5\"/><path d=\"M14 21h1\"/><path d=\"m14 9.5 2 2.5-2 2.5\"/><path d=\"M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2\"/><path d=\"M9 21h1\"/>",
  "Database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>",
  "Zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>",
  "MessageSquare": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
  "Terminal": "<polyline points=\"4 17 10 11 4 5\"/><line x1=\"12\" x2=\"20\" y1=\"19\" y2=\"19\"/>",
  "Menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>"
};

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

// DSH loads this code as a normal, local sidebar component. Only the compiled plugin
// supplies markup. Git values stay escaped text and all DOM writes go through setHTML.
const panelCSS=".ggSurface{\n  font:14px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;\n  --mono:\"SFMono-Regular\",Consolas,\"Liberation Mono\",monospace;\n  --paper:#fff;--text:#242b39;--title:#151d2e;--muted:#59677c;--soft:#606d80;--border:#e1e5ed;\n  --shade:#f7f9fc;--sidebar:#f7f9fc;--hair:#eef1f5;--hover:#f3f6fa;--selected:#eaf2ff;--accent:#3067e8;--accentInk:#205bd9;\n  --badge:#e9edf3;--plus:#0b7749;--minus:#bf303f;--plusBg:#e5f8ed;--minusBg:#ffedee;\n  --kw:#a8327b;--fn:#5e4ace;--str:#127956;--type:#1261ab;--hunk:#f2f6fe;--pop:0 10px 28px #172c5419,0 2px 6px #152d4d0a;\n  --side:clamp(212px,16.2cqw,254px);--top:60px;--bottom:29px;--detail:clamp(265px,35cqh,520px);--gutter:22px;\n}\n.ggSurface[data-theme=\"dark\"]{color-scheme:dark;--paper:#171a21;--text:#d8dfeb;--title:#f4f6fc;--muted:#a4afc1;--soft:#98a6bb;--border:#303641;--shade:#1d212b;--sidebar:#1c2029;--hair:#262b36;--hover:#232a36;--selected:#203256;--accentInk:#90b3ff;--badge:#2c3340;--plus:#5dd8a1;--minus:#ff858e;--plusBg:#14372d;--minusBg:#41232a;--kw:#f590cf;--fn:#bfafff;--str:#70d9ad;--type:#7fc5fa;--hunk:#1b293f;--pop:0 12px 36px #0006}\n*{box-sizing:border-box}\n.ggSurface,h1,h2,h3,p,ol,ul{margin:0;padding:0}\n.ggSurface,dialog,#menu{background:var(--paper);color:var(--text)}\n.ggSurface{font-size:13px;-webkit-font-smoothing:antialiased}\nbutton,input,textarea,select{font:inherit;color:inherit}\nbutton{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;min-height:28px;padding:0 9px;background:none;border:0;border-radius:6px;cursor:pointer;font-weight:500}\nbutton:hover{background:var(--hover);color:var(--title)}\nbutton:active{background:var(--badge)}\nbutton:disabled{cursor:default;opacity:.48}\n:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\nbutton .icon,svg,.ts,.stat,.badge{flex:none}\nh1,h2,h3,strong,b{font-weight:600;color:var(--title)}\nh1{font-size:18px;letter-spacing:-.45px}\nh2{font-size:16px}\nh3{font-size:13px}\nsmall{color:var(--muted);font-size:12px}\n.spacer{flex:1}\n.truncate,.filename{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.vline{flex:none;height:17px;width:1px;background:var(--border);margin:0 7px}\n.sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n.ico{min-width:28px;min-height:28px;flex:none;padding:0;color:var(--muted)}\n.ico:hover{background:var(--badge)}\n.primary,.outline{min-height:32px;padding:0 11px;font-weight:500;border-radius:7px}\n.primary{background:var(--accent);color:white;box-shadow:inset 0 1px 0 #ffffff24,0 1px 2px #1644a218}\n.primary:hover:not(:disabled){background:#2055d6;color:white}\n.outline{background:var(--paper);border:1px solid var(--border);box-shadow:0 1px 2px #0f1b3d06}\n.outline:hover{border-color:var(--soft)}\n.outline.on,.link{color:var(--accentInk)}\n.outline.on{border-color:var(--accent)}\n.mini{min-height:26px;font-size:12px;padding:0 8px}\n.blue{--line:#3877f6;--tint:#245ed8;--bg:#e7f0ff}\n.green{--line:#13b087;--tint:#087a5f;--bg:#e1f7ef}\n.purple{--line:#945bf3;--tint:#7239cd;--bg:#f1eafe}\n.amber{--line:#f39936;--tint:#985907;--bg:#fff2d9}\n.pink{--line:#e8558e;--tint:#bc3468;--bg:#ffe8f0}\n[data-theme=dark] :is(.green,.purple,.blue,.pink,.amber){--bg:color-mix(in srgb,var(--line) 19%,var(--paper));--tint:color-mix(in srgb,var(--line) 52%,white)}\n.tint{display:inline-flex;color:var(--tint)}\n#app{height:100cqh;height:100cqh;display:grid;grid-template-columns:var(--side) minmax(0,1fr);grid-template-rows:var(--top) minmax(0,1fr) var(--bottom);grid-template-areas:\"bar bar\" \"aside main\" \"footer footer\";overflow:clip}\nheader,.toolbar,.brand,.sync,.tracking,footer,footer>span,.groupTop,.ref,.sidebarBottom,.columns,search,.searchbox,.detailTitle,.fileHeader,.diffTitle,.file,.pageBar,.stashTools,.commitLine,.stashRow,.sub,.hunk,.dir{display:flex;align-items:center}\nheader{grid-area:bar;border-bottom:1px solid var(--border);background:var(--paper);position:relative;z-index:4}\n.brand{width:var(--side);padding:0 14px 0 20px;justify-content:space-between;flex:none}\n.brandHome{gap:10px;padding:0}\n.brandHome:hover{background:transparent}\n.brand .ico{margin-left:8px}\n.brand .ico svg{width:17px;height:17px}\n.toolbar{padding:0 16px 0 12px;gap:4px;flex:1;min-width:0}\n.repo{font-size:14px;font-weight:600;gap:9px}\n.repo svg,.branchPicker svg,.sync svg{color:var(--muted)}\n.branchPicker{min-width:0;max-width:250px;font-weight:500}\n.tracking{color:var(--muted);gap:1px;font-size:12px;font-variant-numeric:tabular-nums}\n.tracking svg+svg{margin-left:4px}\n.sync{gap:3px}\n.sync button{gap:5px;height:32px}\n.flow{margin-left:12px;gap:7px;min-height:34px;padding-inline:13px;font-weight:600}\n.end{height:21px;margin:0 10px}\n.more svg{width:19px;height:19px}\n.sidebar{grid-area:aside;display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--sidebar);border-right:1px solid var(--border)}\n.leftScroll,.fileScroll,.scroller,.codearea,.stashList{min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--border) transparent;overscroll-behavior:contain}\n.leftScroll,.fileScroll,.scroller,.codearea{flex:1}\n.leftScroll{padding:15px 12px}\nnav{display:grid;gap:4px;padding-bottom:15px}\n.navItem{justify-content:flex-start;gap:10px;padding:0 12px;min-height:37px;font-size:14px}\n.navItem .icon,.refmore,.sidebarBottom svg{color:var(--muted)}\n.navItem:hover,.ref:hover,.sidebarBottom button:hover{background:var(--badge)}\n.active,.active:hover{background:color-mix(in srgb,var(--accent) 11%,var(--paper));color:var(--accentInk);font-weight:600}\n.active .icon{color:inherit}\n.en{margin-left:-6px;font-size:13px}\n.count{display:inline-flex;justify-content:center;align-items:center;background:var(--badge);color:var(--muted);border-radius:6px;font-size:11.5px;min-width:20px;height:19px;padding:0 5px;font-weight:600}\n.navItem:nth-child(2) .count{color:var(--accentInk);background:color-mix(in srgb,var(--accent) 14%,var(--paper))}\n.group{border-top:1px solid var(--border);padding:10px 0 13px}\n.groupTop{justify-content:space-between;margin:0 4px 5px 0}\n.group h2{display:flex;font-size:12px;color:var(--muted)}\n.group h2 button{padding-left:6px;font-weight:600;gap:6px}\n.groupTop>.ico svg{width:15px}\n.ref{min-height:33px;position:relative;border-radius:6px}\n.refName,.refName:hover{flex:1;min-width:0;justify-content:flex-start;gap:9px;padding:0 8px 0 15px;background:none;min-height:33px}\n.refName>.icon{margin-left:auto}\n.ref.head .refName{color:var(--accentInk);font-weight:600}\n.ref.chosen{background:var(--badge)}\n.refmore,.rowmore{position:absolute;right:2px;opacity:0;pointer-events:none}\n.ref:hover .refmore,.ref:focus-within .refmore,.rowmore:focus-visible{pointer-events:auto;opacity:1;background:var(--badge)}\n.ref:hover .refName,.ref:focus-within .refName{padding-right:30px}\n.ref:hover .refName>.icon,.ref:focus-within .refName>.icon{display:none}\n.sidebarBottom{height:51px;border-top:1px solid var(--border);padding:0 15px;justify-content:space-between}\n.sidebarBottom button{gap:10px;color:var(--muted)}\nmain{grid-area:main;display:flex;flex-direction:column;min-width:0;min-height:0;position:relative}\n.history,.inspector,.filePane,.diff,.pageBody{display:flex;flex-direction:column;min-width:0;min-height:0}\n.history,.pageBody{flex:1}\nsearch{min-height:59px;padding:0 var(--gutter);gap:10px}\n.refs{max-width:28%}\n.locate{margin-left:2px}\n.searchbox{width:clamp(220px,22cqw,360px);height:33px;padding:0 9px;gap:7px;border:1px solid var(--border);border-radius:7px;color:var(--muted)}\n.searchbox:focus-within{border-color:var(--accent);box-shadow:0 0 0 2px var(--selected)}\n.searchbox input{min-width:0;flex:1;border:0;outline:0;background:none;color:var(--text);padding:0}\ninput::placeholder,textarea::placeholder{color:var(--soft)}\n.compare{padding:0;min-width:33px}\n.history{--cols:112px minmax(0,1fr) clamp(130px,12cqw,210px) clamp(114px,10cqw,176px) clamp(96px,8cqw,142px)}\n.columns,.row{display:grid;grid-template-columns:var(--cols);align-items:center;text-align:left}\n.columns{flex:none;min-height:34px;background:var(--shade);color:var(--muted);font-size:12px;font-weight:500;border-block:1px solid var(--border)}\n.columns span:first-child{padding-left:var(--gutter)}\n.historyList,.entry{position:relative}\nol{list-style:none}\n.row{height:var(--rh);width:100%;border-radius:0;padding:0;gap:0;box-shadow:inset 0 -1px var(--hair);font-weight:400}\n.rowText{display:contents}\n.row:before{content:\"\"}\n.row:hover,.file:hover,.stashRow:hover{background:var(--hover)}\n.selected .row,.selected .row:hover,.file.picked,.stashRow.selected{background:var(--selected)}\n.selected .row,.base .row,.stashRow.selected{box-shadow:inset 3px 0 var(--accent)}\n.base .row:not(:hover){background:var(--shade)}\n.rowmore{right:7px;top:calc(var(--rh)/2 - 14px)}\n.entry:hover .rowmore{opacity:1;pointer-events:auto;background:var(--hover)}\n.entry.selected:hover .rowmore{background:var(--selected)}\n.dag{position:absolute;top:0;left:0;pointer-events:none}\n.msg,.badge,.author,.stat,.avatar{display:inline-flex;align-items:center}\n.msg{min-width:0;gap:8px;padding-right:25px;font-size:13.5px}\n.badge{gap:4px;max-width:45%;color:var(--tint);background:var(--bg);border:1px solid color-mix(in srgb,var(--line) 20%,transparent);line-height:19px;border-radius:5px;padding:0 6px;font-size:11.5px;font-weight:550;overflow:hidden}\n.selected .blue.badge{background:color-mix(in srgb,var(--line) 15%,var(--paper))}\n.author{gap:8px;font-size:12.5px}\n.avatar{justify-content:center;background:var(--bg);color:var(--tint);width:23px;height:23px;font-size:10px;font-weight:650;border-radius:50%}\n.when,.sha{color:var(--muted);font-size:12.5px}\n.sha{font:12.5px var(--mono);letter-spacing:.1px}\n.selected .sha,.copy{color:var(--accentInk)}\n.inspector{position:relative;flex:none;height:min(var(--detail),calc(100% - 152px));border-top:1px solid var(--border);box-shadow:0 -2px 7px #1c3d6c05;z-index:1}\n.handle{position:absolute;height:8px;top:-5px;width:100%;z-index:1;cursor:row-resize;touch-action:none}\n.handle:after{content:\"\";display:block;margin:3px auto;width:36px;border-radius:9px;height:3px;background:var(--border)}\n.handle:hover:after{background:var(--accent)}\n.detailTitle,.pageBar{padding:0 16px 0 var(--gutter);gap:8px;min-height:48px;border-bottom:1px solid var(--border)}\n.detailTitle strong{font-size:14px;letter-spacing:.02px}\n.commitIcon{display:flex;color:var(--accentInk)}\n.detailTitle .copy{font-size:12px;gap:6px;background:var(--selected);min-height:23px;padding:0 7px;border-radius:5px}\n.plain{color:var(--muted);font-size:12.5px}\n.detailBody{display:grid;grid-template-columns:clamp(282px,24.2cqw,420px) minmax(0,1fr);flex:1;min-height:0;min-width:0}\n.filePane{border-right:1px solid var(--border)}\n.fileHeader,.diffTitle{min-height:41px;border-bottom:1px solid var(--hair);padding:0 13px 0 18px;gap:9px}\n.fileHeader{padding-left:var(--gutter)}\n.diffTitle{background:var(--shade);font-size:12.5px}\n.stat{gap:8px;font:12px var(--mono);font-weight:500;white-space:nowrap}\n.stat b{color:var(--plus);font-weight:inherit}\n.stat i{color:var(--minus);font-style:normal}\n.fileHeader .stat{margin-left:4px}\n.fileScroll{padding:6px 8px}\n.file{min-height:33px;border-radius:5px;padding-right:6px}\n.fileBtn{justify-content:flex-start;min-height:33px;padding:0 4px 0 13px;flex:1;min-width:0;gap:8px;font-weight:400}\n.fileBtn:hover{background:none}\n.file.picked .filename{color:var(--accentInk);font-weight:500}\n.fileBtn small{font-size:11.5px}\n.filename{flex:0 0 auto;max-width:72%}\n.ts{font:bold 9px/15px Arial;text-align:center;width:15px;border-radius:2px;background:#2d72bb;color:white}\n.letter{flex:none;min-width:14px;text-align:center;margin-left:auto;font-size:12px;font-weight:600}\n.M{color:#995a0b}\n[data-theme=dark] .M{color:#ffc66a}\n.A,.U{color:var(--plus)}.D{color:var(--minus)}\n.dir{color:var(--muted);gap:8px;height:32px;font-size:12px;padding-left:12px}\n.nested .fileBtn{padding-left:32px}\n.path{font-family:var(--mono);font-size:12.5px}\n.toggle{display:flex;align-items:center;gap:2px;padding:2px;background:var(--badge);border-radius:6px}\n.toggle button{min-height:23px;min-width:27px}\n.toggle svg{width:14px;height:14px}\n.pressed,.pressed:hover{color:var(--accentInk);background:var(--paper);box-shadow:0 1px 2px #213d5b12}\n.hunk{gap:16px;padding:0 0 0 16px;min-height:27px;background:var(--hunk);font:12px var(--mono);color:var(--muted)}\n.codearea,.codeLines{font:12.5px/22px var(--mono);tab-size:2}\n.codeLines{min-width:max-content}\n.line{display:flex;align-items:stretch;min-height:22px;white-space:pre}\n.line code{font:inherit;padding-left:5px;padding-right:20px}\n.added{background:var(--plusBg)}\n.removed{background:var(--minusBg)}\n.blank{background:var(--shade)}\n.kw{color:var(--kw)}.fn{color:var(--fn)}.str{color:var(--str)}.type{color:var(--type)}.comment{color:var(--muted)}\n.split>.codeLines{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));min-width:0}\n.half+.half{border-left:1px solid var(--border)}\nfooter{grid-area:footer;padding:0 16px 0 21px;font-size:11.5px;gap:9px;background:var(--shade);border-top:1px solid var(--border);color:var(--muted)}\nfooter .vline{height:12px;margin:0 3px}\nfooter button{font-size:inherit;min-height:24px;gap:5px}\n.led{height:7px;width:7px;border-radius:50%;background:#20b582;margin-right:8px}\n.empty{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:120px;height:100%;color:var(--muted)}\n.pageBar{min-height:59px;gap:12px}\n.pageBody .detailBody{grid-template-columns:clamp(332px,28cqw,445px) minmax(0,1fr)}\n.pageBody .diffTitle,.pageBody .fileHeader{min-height:48px}\n.edit .group{padding:8px 0;border-top:0}\n.edit .group h2{font-size:13px;color:var(--title)}\n.edit .fileScroll{padding:5px 10px}\n.edit .file{min-height:36px}\n.link,.dangerText{font-size:12px}\n.dangerText{color:var(--minus)}\n.commitForm{padding:16px;border-top:1px solid var(--border)}\n.commitForm label,.field label{font-weight:600;display:block;margin-bottom:7px}\ntextarea,.field input,.field select{width:100%;background:var(--paper);padding:9px 11px;border-radius:7px;border:1px solid var(--border)}\ntextarea{min-height:88px;resize:vertical;max-height:22cqh}\n.commitLine{margin-top:9px;gap:9px}\n.commitLine .primary{flex:1}\n.stashList{max-height:27cqh;flex:none;padding-block:6px}\n.stashRow{width:100%;gap:18px;height:42px;padding:0 var(--gutter);border-radius:0}\n.stashRow .sha{color:var(--accentInk)}\n.stashRow small{width:95px;text-align:right}\n.sub{gap:6px;color:var(--muted)}\n.stashTools{padding:9px var(--gutter);gap:8px;border-block:1px solid var(--border)}\n.stashTools button{min-height:29px}\ndialog,#menu{border:1px solid var(--border);box-shadow:var(--pop);padding:0}\n#menu{position:fixed;inset:auto;margin:0;padding:5px;min-width:185px;max-width:min(370px,96cqw);max-height:75cqh;overflow:auto;border-radius:10px}\n#menu button{width:100%;justify-content:flex-start;gap:10px;min-height:33px;padding:0 11px;display:flex}\n#menu button .icon{color:var(--muted)}\n#menu .menuLabel{padding:6px 10px 5px;font-size:12px;color:var(--muted);overflow-wrap:anywhere}\nhr{border:0;border-top:1px solid var(--border);margin:5px 0}\ndialog{border-radius:14px;width:min(460px,94cqw);max-height:92cqh;box-shadow:0 20px 70px #10234028}\ndialog:modal{overscroll-behavior:contain}\ndialog::backdrop{background:#10182c4d;overflow:hidden;overscroll-behavior:contain}\n.modalHead,.modalFoot,.pair,.checkRow,.step{display:flex;align-items:center;gap:9px}\n.modalHead{padding:18px 22px 3px}\n.modalHead h1{font-size:17px}\n.modalHead>.icon{color:var(--accentInk)}\n.modalBody{padding:13px 22px 20px;line-height:1.7;overflow-wrap:anywhere}\n.modalBody p,.hint{color:var(--muted)}\n.modalBody strong,.modalBody p{white-space:pre-line}\n.modalFoot{border-top:1px solid var(--border);padding:14px 22px;justify-content:flex-end}\n.modalFoot small{margin-right:auto;font-size:11.5px}\n.modalFoot button{min-height:33px;padding:0 14px}\n.field+.field,.field+p,.checkRow,.plan,.note,.field+.hint,p+.field,.field+.plan{margin-top:14px}\n.field input,.field select{padding:8px 9px;min-height:37px}\ninput[type=checkbox]{accent-color:var(--accent);margin:0}\n.checkRow{cursor:pointer}\n.hint{font-size:12px}\n.plan,.note{border-radius:8px;background:var(--shade);padding:10px 14px}\n.note{background:var(--hunk);color:var(--accentInk);font-size:12.5px}\n.step{min-height:32px}\n.step i{font:12px var(--mono);text-align:center;color:var(--accentInk);background:var(--selected);border-radius:50%;padding:3px 6px}\n.pair{justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--hair)}\n.error{color:var(--minus);margin-top:6px}\n.destructive{background:#c63746;color:white}\n.destructive:hover{background:#b12734;color:white}\n#toast{position:fixed;left:50%;bottom:48px;max-width:92cqw;color:var(--paper);background:var(--title);box-shadow:var(--pop);transform:translateX(-50%);padding:9px 17px;z-index:9;border-radius:9px;pointer-events:none}\n#toast:empty{display:none}\n#tooltip{position:fixed;z-index:20;pointer-events:none;background:var(--title);color:var(--paper);border-radius:5px;padding:4px 8px;font-size:12px;max-width:85cqw}\n.back,.backfiles{display:none}\n#app.hideSide{grid-template-columns:0 minmax(0,1fr)}\n.hideSide .sidebar,.expanded .history,.focusCode .history,.focusCode .filePane,.focusCode .detailTitle,.focusCode .handle,.focusCode .stashList,.focusCode .stashTools,.focusCode .pageBar,.expanded .handle{display:none}\n.expanded .inspector,.focusCode .inspector{height:100%;border:0}\n.focusCode .detailBody{grid-template-columns:minmax(0,1fr)}\n@container gitgraph (max-width:1170px){\n .ggSurface{--side:200px;--gutter:16px}\n .history{--cols:100px minmax(0,1fr) 112px 104px 89px}\n .msg{font-size:13px;padding-right:12px;gap:6px}\n .tracking,.end{display:none}\n .toolbar{padding-inline:5px 12px;gap:2px}\n .refName{padding-left:10px}\n .sync{gap:0}\n .flow{margin-inline:6px}\n .branchPicker{max-width:180px}\n .searchbox{width:228px}\n}\n@container gitgraph (max-width:1020px){\n #app,#app.hideSide{grid-template-columns:0 minmax(0,1fr)}\n .sidebar{display:none}\n .drawer .sidebar{display:flex;position:fixed;left:0;top:var(--top);width:240px;bottom:0;z-index:6}\n .curtain{position:fixed;inset:var(--top) 0 0 0;background:#10182c4d;z-index:5}\n .brand{width:auto;padding:0 8px 0 14px}\n .sync,.refresh{display:none}\n .branchPicker{max-width:26cqw}\n .toolbar{gap:4px}\n .tracking{display:flex}\n}\n@container gitgraph (max-width:760px){\n .ggSurface{--top:52px;--gutter:13px;--bottom:28px}\n .brandHome h1,.tracking,.repo,.toolbar>.vline,.authors,.columns span:nth-child(n+3),.rowText>.author,.rowText>.when,.rowText>.sha,.host,.compareDetail,.expand,.xclose,.toggle,.zoom,.statusText,footer .vline,.stashRow small,.stashRow .sub,.rowmore{display:none}\n .logo{width:27px;height:27px}\n .brand{padding-left:11px;padding-right:0}\n .branchPicker{max-width:40cqw;gap:4px;padding:0 4px}\n .flow{min-height:30px;padding-inline:8px;gap:5px;margin:0}\n .more{min-width:25px}\n .toolbar{padding:0 8px 0 3px}\n search{gap:6px;min-height:50px}\n .searchbox{flex:1;width:auto;min-width:68px}\n search .spacer{display:none}\n .refs{min-width:0;max-width:38%;padding-inline:7px;gap:4px}\n .history{--cols:82px minmax(0,1fr)}\n .dag{transform:scaleX(.78);transform-origin:0 0}\n .msg{font-size:12.5px;gap:5px}\n .badge{font-size:10.5px;max-width:43%;padding:0 4px}\n .entry:hover .rowmore{display:none}\n .showDetail.smallDetail .history,.inspector,.handle,.diff,.smallDetail:not(.graph) .pageBar,.smallDetail:not(.graph) .stashList,.smallDetail:not(.graph) .stashTools{display:none}\n .showDetail.smallDetail .inspector{display:flex;height:100%;border:0}\n .detailBody,.pageBody .detailBody{grid-template-columns:minmax(0,1fr)}\n .filePane{border:0}\n .back,.backfiles{display:inline-flex}\n .smallDetail .diff{display:none}\n .focusCode .diff{display:flex}\n .focusCode .detailTitle{display:none}\n .diffTitle,.detailTitle{padding-inline:8px;gap:5px}\n .diffTitle .ts,.diffTitle .stat{display:none}\n .backfiles{padding-inline:4px;gap:0}\n .stashRow{gap:10px}\n .stashRow b{flex:1;text-align:left}\n .stashTools{gap:5px}\n .stashTools button{padding-inline:7px}\n .fileScroll{padding:6px}\n footer{padding:0 10px}\n .codearea:not(.split) .numbers{min-width:77px;padding-left:2px;font-size:10.5px}\n .codearea .numbers::after{width:16px;margin-left:3px}\n .codearea,.codeLines{font-size:12px}\n .diffTitle{min-height:46px}\n}\n@container gitgraph (max-width:425px){\n .locate,.msg .badge+.badge,.brand .ico{display:none}\n .branchPicker{max-width:36cqw}\n .msg{flex-direction:column;align-items:start;justify-content:center;gap:2px}\n .msg .truncate{max-width:100%}\n .badge{line-height:16px;max-width:90%}\n .refs .icon:first-child{display:none}\n .badge+.truncate{flex:none}\n .msg:has(.badge) .truncate{font-size:12px}\n .codearea{font-size:11.5px}\n}\n@media(pointer:coarse){.ico{min-height:32px;min-width:32px}.fileBtn,.refName{min-height:39px}.refmore{opacity:1;pointer-events:auto}.refName{padding-right:35px}.refName>.icon{display:none}}\n.brand h1{display:flex}.brandHome{font-weight:650;letter-spacing:-.4px}\n@container gitgraph (max-width:760px){.brandHome>span{display:none}}\n.range{flex:none;font:11.5px var(--mono);color:var(--muted);margin-right:5px}\n.compactInfo{display:none}\n.slimNav{display:flex;flex:none;align-items:center;justify-content:center;gap:4px;min-height:42px;padding:4px 8px;border-bottom:1px solid var(--border)}\n.slimNav button{flex:1;min-height:30px;gap:6px;padding:0 6px}\n.slimNav .count{font-size:11px;min-width:16px;height:16px;padding:0 4px}\n.slimNav .active .count{background:var(--paper);color:var(--accentInk)}\n.modalBody .plan + .hint{margin-top:7px}\n#dialog:has(.error:empty) .error{display:none}\n.diffTitle .path{flex-shrink:1}\n@container gitgraph (max-width:1260px){.range{display:none}.focusCode .range{display:inline}}\n@container gitgraph (max-width:760px){\n .smallDetail .slimNav,.focusCode .slimNav,.focusCode .range,.detailTitle .copy{display:none}\n .compactInfo{display:flex;align-items:center;gap:12px;padding:10px 14px;font-size:12px;color:var(--muted);border-bottom:1px solid var(--border)}\n .focusCode .compactInfo{display:none}\n .detailTitle strong.truncate{white-space:normal;overflow-wrap:anywhere;padding:6px 0}\n .detailTitle .commitIcon{display:none}\n .detailTitle>.vline{display:none}\n .graph .detailTitle{gap:4px}\n .pageBody .detailBody{min-height:0}\n .backfiles,.back{min-width:24px}\n}\n@container gitgraph (max-width:370px){\n .slimNav button{gap:5px;padding:0 4px}\n .pageBar{gap:7px}\n .detailTitle strong{font-size:12px}\n .detailTitle .sha{font-size:11px;padding-inline:5px}\n .detailTitle .plain{padding:0 3px;font-size:12px}\n}\n.travel{display:flex;align-items:center;margin-right:6px;gap:1px}\n.travel .ico:disabled{opacity:.38}\n.pending{position:relative;color:var(--muted);box-shadow:inset 0 -1px var(--border);background:var(--paper);font-weight:500}\n.pending:before{display:none}\n.pending .msg{font-size:13px}\n.pending .msg small{font-weight:400;margin-left:4px}\n.wipLine{position:relative;display:flex;padding-left:16px;align-items:center;height:100%}\n.wipLine:after{content:\"\";position:absolute;top:calc(50% + 9px);height:calc(var(--rh) - 17px);left:23px;border-left:2px dashed var(--soft)}\n.wipOpen,.liveBranch{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)}\n.wipOpen{grid-column:3/6;justify-self:end;padding-right:var(--gutter)}\n.liveBranch{margin-left:5px}\n.live{background:var(--selected);color:var(--accentInk);box-shadow:inset 3px 0 var(--accent)}\n.working .group{padding:0 0 6px}\n.working .groupTop{margin:0}\n.working .edit .file{min-height:31px}\n.working .edit .fileBtn{min-height:31px}\n.working .edit .fileScroll{padding:4px 8px}\n@container gitgraph (max-width:1100px){.travel{margin:0}.travel .ico{min-width:24px}}\n@container gitgraph (max-width:850px){.tracking{display:none}}\n@container gitgraph (max-width:760px){\n .travel,.liveBranch,.wipOpen,.pending .msg small{display:none}\n .wipLine{padding-left:11px}.wipLine:after{left:18px}\n .pending .msg{flex-direction:row;align-items:center;justify-content:flex-start;gap:8px}\n .working .detailTitle{padding:0 8px;gap:6px}\n .working .detailTitle .mini{min-height:30px}\n .working .detailTitle .truncate{white-space:nowrap}\n .working .fileBtn,.working .edit .fileBtn{min-height:37px}\n}\n.graphSlice{position:absolute;left:0;right:0}\n#log{overflow-anchor:none}\n\n.fileScroll{position:relative;overflow-anchor:none}\n.fileWindow{--step:33px;position:relative;height:calc(var(--items)*var(--step))}\n.edit .fileWindow{--step:36px}\n.working .edit .fileWindow{--step:31px}\n@container gitgraph (max-width:425px){.working .edit .fileWindow{--step:37px}}\n@media(pointer:coarse){.fileWindow,.edit .fileWindow,.working .edit .fileWindow{--step:39px}}\n.fileWindow>div{position:absolute;inset-inline:0}\n.fileWindow .file,.fileWindow .dir{height:var(--step)}\n.fileWindow .fileBtn{overflow:hidden}\n.patchTools,\n.diffRails,\n.rail,\n.numbers {\n  display: flex;\n  align-items: center;\n}\n.patchTools {\n  flex: none;\n  gap: 4px;\n  background: var(--hunk);\n  min-height: 30px;\n  color: var(--muted);\n  font-size: 11.5px;\n  padding: 1px 8px 1px 14px;\n  min-width: 0;\n}\n.patchRange,\n.patchTools .position,\n.patchTools .part {\n  font: 11.5px var(--mono);\n}\n.patchTools .part,\n.patchTools .position {\n  white-space: nowrap;\n  flex: none;\n  font-variant-numeric: tabular-nums;\n}\n.patchTools .position {\n  padding-inline: 4px 8px;\n}\n.patchTools button {\n  min-height: 24px;\n  padding: 0 7px;\n  border-radius: 4px;\n}\n.patchTools button.ico {\n  min-width: 24px;\n  padding: 0;\n}\n.patchTools .wrapBtn {\n  margin-left: 3px;\n  color: var(--accentInk);\n}\n.patchTools .wrapBtn.on {\n  background: var(--selected);\n  box-shadow: inset 0 0 0 1px var(--accentInk);\n}\n.codearea {\n  position: relative;\n  overflow-x: hidden;\n  overflow-y: auto;\n  min-width: 0;\n  scrollbar-width: auto;\n  scrollbar-color: auto;\n  overscroll-behavior: contain;\n  overflow-anchor: none;\n}\n.codearea::-webkit-scrollbar {\n  width: 12px;\n}\n.codearea::-webkit-scrollbar-track {\n  background: var(--shade);\n}\n.codearea::-webkit-scrollbar-thumb {\n  border: 2px solid var(--shade);\n  background: color-mix(in srgb, var(--muted) 62%, var(--shade));\n  border-radius: 7px;\n}\n.codearea::-webkit-scrollbar-thumb:hover {\n  background: var(--muted);\n}\n.codearea > .codeLines {\n  min-width: 0;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n}\n.codearea.split > .codeLines {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.codearea .half {\n  min-width: 0;\n  overflow-x: auto;\n  overflow-y: hidden;\n  overscroll-behavior: auto;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n}\n.codearea .half::-webkit-scrollbar {\n  display: none;\n}\n.numbers {\n  position: sticky;\n  left: 0;\n  align-self: stretch;\n  flex: none;\n  align-items: flex-start;\n  background: var(--paper);\n  border-right: 1px solid var(--hair);\n  user-select: none;\n}\n.added .numbers {\n  background: var(--plusBg);\n}\n.removed .numbers {\n  background: var(--minusBg);\n}\n.numbers {\n  color: var(--muted);\n  font-size: 11.5px;\n  white-space: pre;\n  padding-left: 5px;\n  text-align: right;\n  justify-content: flex-end;\n  min-width: 97px;\n}\n.split .numbers { min-width: 61px; }\n.numbers::after {\n  content: '';\n  margin-left: 9px;\n  width: 24px;\n  text-align: center;\n  font-size: 12.5px;\n}\n.added .numbers::after { content: '+'; color: var(--plus); }\n.removed .numbers::after { content: '−'; color: var(--minus); }\n.line .numbers[data-signs]::after { content: attr(data-signs); }\n.patchBody { display: contents; }\n.line code {\n  flex: 1;\n  padding-left: 9px;\n}\n.wrapped .line {\n  min-width: 0;\n  white-space: pre-wrap;\n}\n.wrapped code {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  padding-right: 6px;\n}\n.wrapped.split [data-row]:nth-child(even) {\n  border-left: 1px solid var(--border);\n}\n.codeLines .hunk {\n  min-width: 0;\n  white-space: pre;\n  overflow: hidden;\n}\n.diffRails {\n  flex: none;\n  min-width: 0;\n  min-height: 19px;\n  background: var(--shade);\n  border-top: 1px solid var(--border);\n  padding-right: 12px;\n}\n.diffRails[hidden] {\n  display: none;\n}\n.rail {\n  flex: 1;\n  padding-inline: 6px;\n  min-width: 0;\n}\n.rail + .rail {\n  border-left: 1px solid var(--border);\n}\n.rail input {\n  width: 100%;\n  height: 18px;\n  cursor: ew-resize;\n  appearance: none;\n  margin: 0;\n  padding: 0;\n  background: none;\n  min-width: 0;\n}\n.rail input:disabled {\n  visibility: hidden;\n}\n.rail input::-webkit-slider-runnable-track {\n  height: 9px;\n  border-radius: 8px;\n  background: var(--badge);\n}\n.rail input::-webkit-slider-thumb {\n  appearance: none;\n  width: var(--thumb-size);\n  height: 9px;\n  border-radius: 7px;\n  background: color-mix(in srgb, var(--muted) 80%, var(--shade));\n}\n.rail input:hover::-webkit-slider-thumb,\n.rail input:active::-webkit-slider-thumb {\n  background: var(--accent);\n}\n.rail input::-moz-range-track {\n  height: 9px;\n  background: var(--badge);\n  border-radius: 5px;\n}\n.rail input::-moz-range-thumb {\n  width: var(--thumb-size);\n  height: 9px;\n  border: none;\n  background: var(--muted);\n  border-radius: 5px;\n}\n.diff {\n  container-type: inline-size;\n}\n@container (max-width:460px) {\n  .patchTools {\n    gap: 1px;\n    padding-inline: 5px;\n  }\n  .patchTools .position {\n    font-size: 10px;\n    padding-right: 4px;\n  }\n  .patchRange {\n    font-size: 10px;\n  }\n  .diffTitle .stat,\n  .diffTitle .range {\n    display: none;\n  }\n}\n@container (max-width:330px) {\n  .patchTools .patchRange {\n    display: none;\n  }\n}\n.codearea .codeLines .hunk {\n  height: 22px;\n  min-height: 22px;\n}\n.codearea:not(.wrapped) .line {\n  height: 22px;\n}\n.virtual .half > .codeLines {\n  width: max-content;\n  min-width: max(100%, calc(var(--code-width) + 125px));\n}\n.virtual.split .half > .codeLines {\n  min-width: max(100%, calc(var(--code-width) + 89px));\n}\n#app.welcome {\n  display: grid;\n  grid-template: 1fr / minmax(0, 1fr);\n  place-items: center;\n  padding: 18px;\n  overflow: auto;\n}\n.selectRepo {\n  width: min(390px, 100%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n}\n.selectRepo p,\n.empty p {\n  max-width: 100%;\n  overflow-wrap: anywhere;\n  color: var(--muted);\n  white-space: pre-wrap;\n  text-align: center;\n}\n.selectRepo .outline {\n  width: 100%;\n  justify-content: start;\n  min-height: 38px;\n}\n.selectRepo .link {\n  margin-block: 10px;\n}\n[data-busy] #app,\n[data-busy] dialog {\n  pointer-events: none;\n}\n[data-busy] {\n  cursor: progress;\n}\n[data-busy]::after {\n  content: '';\n  position: fixed;\n  top: 0;\n  width: 100%;\n  height: 2px;\n  background: var(--accent);\n  z-index: 100;\n}\n.error {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.modalFoot small,\n.author,\n.badge,\n.authors,\n.repo,\n.workspaceBtn,\n.pair strong {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.modalFoot small,\n.author,\n.badge {\n  white-space: nowrap;\n}\n.author {\n  padding-right: 8px;\n}\n.authors,\n.repo {\n  max-width: 165px;\n}\n.workspaceBtn {\n  max-width: 45%;\n  padding-inline: 0;\n  gap: 0;\n}\n.older {\n  display: flex;\n  width: 100%;\n  padding: 12px;\n  justify-content: center;\n}\n.hunk {\n  white-space: pre;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.codeLines .hunk {\n  height: 27px;\n}\n.badge {\n  max-width: 32%;\n}\n.msg > .badge:nth-child(n + 4) {\n  display: none;\n}\n.empty {\n  padding: 12px;\n}\nfooter .ico {\n  min-height: 22px;\n}\n@container gitgraph (max-width: 760px) {\n  .workspaceBtn {\n    max-width: 39%;\n  }\n  .badge {\n    max-width: 46%;\n  }\n  .msg > .badge:nth-child(n + 2) {\n    display: none;\n  }\n  .modalFoot small {\n    display: none;\n  }\n}\n@container gitgraph (max-width: 425px) {\n  .msg .badge {\n    max-width: 90%;\n  }\n}\n.badge[data-ref]:hover {\n  box-shadow: inset 0 0 0 1px currentColor;\n}\n\n.wipLine::after {height:calc(var(--rh) / 2 - 9px)}\n.repoFinder {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  width: min(460px, 100%);\n  height: min(520px, 100%);\n  overflow: hidden;\n  background: var(--paper);\n  color: var(--text);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n}\n#app.repoWelcome {\n  padding: 10px;\n  background: var(--shade);\n}\n.repoFinder.standalone {\n  width: min(560px, 100%);\n  height: min(640px, 100%);\n  box-shadow: none;\n}\n.repoFinder.floating {\n  position: absolute;\n  z-index: 34;\n  width: min(460px, calc(100% - 12px));\n  height: min(520px, calc(100% - 76px));\n  box-shadow: 0 4px 12px #0002;\n}\n.repoHeading,\n.repoSearch,\n.repoGroup,\n.repoRow,\n.repoControls,\n.repoMeta,\n.repoBranch,\n.repoControls label {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n}\n.repoHeading {\n  flex: none;\n  padding: 10px 12px 9px 16px;\n  gap: 9px;\n  color: var(--accentInk);\n}\n.repoHeading h2 {\n  font-size: 14px;\n}\n.repoSearch {\n  flex: none;\n  margin: 0 12px 8px;\n  height: 34px;\n  gap: 8px;\n  border-radius: 7px;\n  padding: 0 10px;\n  background: var(--shade);\n  border: 1px solid var(--border);\n  color: var(--muted);\n}\n.repoSearch:focus-within {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px var(--selected);\n}\n.repoQuery {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  outline: 0;\n  background: none;\n  color: var(--text);\n}\n.repoResults {\n  overflow: auto;\n  overscroll-behavior: contain;\n  min-height: 0;\n  flex: 1;\n  scrollbar-width: thin;\n  padding: 0 7px 6px;\n}\n.repoGroup,\n.repoSection {\n  min-height: 32px;\n  color: var(--muted);\n  font-size: 12px;\n  margin: 4px 0 1px;\n}\n.repoGroup {\n  gap: 6px;\n  justify-content: space-between;\n}\n.repoSection {\n  padding: 8px 10px 4px;\n}\n.repoFold {\n  flex: 1;\n  justify-content: flex-start;\n  min-width: 0;\n  font-weight: 600;\n}\n.repoFold small,\n.repoType {\n  font-size: 10.5px;\n  padding: 1px 5px;\n  border-radius: 4px;\n  background: var(--badge);\n}\n.repoScanOne,\n.repoMore {\n  font-size: 12px;\n  color: var(--accentInk);\n  gap: 4px;\n}\n.repoMore {\n  width: 100%;\n}\n.repoRow {\n  border-radius: 7px;\n  padding-right: 6px;\n}\n.repoRow:hover {\n  background: var(--hover);\n}\n.repoRow.active {\n  background: var(--selected);\n  color: var(--accentInk);\n}\n.repoRow.active strong,\n.repoRow.active small {\n  color: inherit;\n}\n.repoChoice {\n  flex: 1;\n  gap: 9px;\n  min-width: 0;\n  text-align: left;\n  padding: 6px 7px 6px 12px;\n  min-height: 48px;\n  justify-content: start;\n}\n.repoChoice:hover {\n  background: none;\n}\n.repoDesc {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  flex: 1;\n}\n.repoDesc strong {\n  font-size: 13px;\n}\n.repoDesc small {\n  font-size: 11.5px;\n  font-weight: 400;\n}\n.repoMeta {\n  max-width: 40%;\n  gap: 6px;\n}\n.repoMeta:empty {\n  display: none;\n}\n.repoBranch {\n  font-size: 12px;\n  gap: 4px;\n  color: var(--muted);\n}\n.repoStar {\n  color: var(--soft);\n}\n.repoStar[aria-pressed='true'] svg {\n  fill: var(--accentInk);\n  color: var(--accentInk);\n}\n.repoHint,\n.repoEmpty {\n  font-size: 12px;\n  color: var(--muted);\n  padding: 8px 14px;\n  overflow-wrap: anywhere;\n}\n.repoHint {\n  flex: none;\n  max-height: 65px;\n  overflow: auto;\n  border-top: 1px solid var(--border);\n}\n.repoControls {\n  padding: 0 12px 11px;\n  gap: 7px;\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n.repoControls label {\n  gap: 5px;\n  color: var(--muted);\n}\n.repoControls .repoDepth {\n  width: auto;\n  background: var(--shade);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  color: var(--text);\n  padding: 4px;\n}\n.repoControls button {\n  min-height: 30px;\n}\n@container gitgraph (max-width: 405px) {\n  .repoControls {\n    padding-inline: 8px;\n    gap: 4px;\n  }\n  .repoControls button {\n    padding-inline: 6px;\n  }\n  .repoControls label {\n    font-size: 0;\n    gap: 0;\n  }\n  .repoControls .repoDepth {\n    font-size: 12px;\n  }\n  .repoType,\n  .repoFold small {\n    display: none;\n  }\n  .repoMeta {\n    max-width: 33%;\n  }\n}\n:host{display:block;min-width:0;min-height:0;flex:1;width:100%;height:100%;container:gitgraph / size}\n.ggSurface{width:100%;height:100%;position:relative;overflow:clip;contain:strict;letter-spacing:normal;text-align:left;font-weight:400;white-space:normal;line-height:1.5;cursor:default;user-select:text}\n.ggSurface #app{height:100%}\n.ggSurface #log,.ggSurface .codearea{contain:layout paint}\n/* Do not overlap the history scroller with a translucent panel. */\n.ggSurface .inspector{box-shadow:none;z-index:auto}\n.ggSurface .handle{top:0}\n.ggSurface .handle:after{margin-top:1px}\n.ggSurface :is(#log,.codearea)[data-rest]{overflow:hidden;position:relative;padding-right:var(--track)}\n.ggSurface :is(#log,.codearea)[data-rest]::after{\n content:\"\";position:absolute;right:2px;top:var(--pos);height:var(--thumb);\n width:max(0px,calc(var(--track) - 4px));border-radius:6px;background:var(--border);\n}\n.ggSurface .codearea[data-rest]::after{background:var(--muted);opacity:.65}\n.ggSurface #menu{position:absolute;z-index:30}\n.ggSurface #menu[hidden]{display:none}\n.ggSurface #tooltip,.ggSurface #toast,.ggSurface .drawer .sidebar,.ggSurface .curtain,.ggSurface[data-busy]::after{position:absolute}\n.ggSurface #toast{z-index:24}\n.ggSurface dialog[open]{position:absolute;z-index:40;inset:0;margin:auto;max-height:92cqh;overflow:auto}\n.ggSurface:has(dialog[open])::before{content:\"\";position:absolute;inset:0;z-index:39;background:#10182c4d}\n.ggSurface button,.ggSurface .handle,.ggSurface .columns,.ggSurface .numbers{user-select:none}\n\n/* Only overflowing panes need sticky gutters. */\n.ggSurface .half:not([data-pan]) .numbers,.ggSurface .wrapped .numbers{position:static}\n/* Keep scrollLeft and native selection, without rasterizing two idle wide layers. */\n.ggSurface .half[data-rest]:not(:focus-visible){overflow-x:hidden}\n.ggSurface code::highlight(dshgg-kw){color:var(--kw)}\n.ggSurface code::highlight(dshgg-str){color:var(--str)}\n.ggSurface code::highlight(dshgg-fn){color:var(--fn)}\n.ggSurface code::highlight(dshgg-type){color:var(--type)}\n.ggSurface code::highlight(dshgg-comment){color:var(--muted)}\n";
const shell="<div id=\"app\"></div>\n<div id=\"menu\" popover=\"manual\"></div>\n<dialog id=\"dialog\" aria-labelledby=\"modal-title\"></dialog>\n<div role=\"status\" id=\"toast\"></div>";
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
 // Browser model. The sandbox receives a private port from its owning DSH tab.
const colors = ['blue', 'green', 'purple', 'amber', 'pink'],
  queryFile = null;
let snapshot,
  workspace,
  folder = '',
  repoName = '',
  work = [],
  stashes = [],
  people = [],
  commits = [],
  branch = '',
  branches = {},
  remote = {},
  tags = {};
let dev = 'develop',
  production = 'main',
  busy = false,
  port,
  visible = true,
  ticket = 0,
  limit = 200,
  stale = false;
let commitMap = new Map(),
  refLabels = new Map(),
  extraTip;
const pending = new Map(),
  cache = new Map(),
  prefs = new Map(),
  drafts = new Map();
const repositoryViews = new Map();
const repoKey = (id=workspace,sub=folder) => JSON.stringify([id,sub]);
const findCommit = (id) => commitMap.get(id);
const current = () => findCommit(snapshot?.head) || { id: snapshot?.head || '', parents: [] };
const ahead = () => snapshot.ahead;
const diffLines = (f) => f.lines;
function counts(files) {
  return files.reduce(([a, b], f) => [a + (f.plus || 0), b + (f.minus || 0)], [0, 0]);
}
function ancestry(id) {
  const set = new Set(),
    stack = [id];
  while (stack.length) {
    const c = findCommit(stack.pop());
    if (c && !set.has(c.id)) {
      set.add(c.id);
      stack.push(...c.parents);
    }
  }
  return set;
}
function call(action, params = {}) {
  if (typeof graphConnection !== 'undefined') return graphConnection.request({ workspace, folder, action, ...params });
  return new Promise((resolve, reject) => {
    const id = ++ticket;
    pending.set(id, { resolve, reject });
    port.postMessage({ ticket: id, body: { workspace, folder, action, ...params } });
  });
}
// Only navigation and drafts cross the private port during hibernation.
// Never park a live confirmation, or interrupt a Git write.
let parkRequest;
function sendRestorableView() {
  if (visible || parkRequest == null || busy || dialog.open) return;
  if (!snapshot) {
    port.postMessage({parkedAt:parkRequest,view:{discover:true}});
    parkRequest=null;
    return;
  }
  rememberScroll();
  const state = {
    workspace, folder, repositoryViews,
    limit,
    extraTip,
    ui: { ...ui, drawer: false },
    selection: view(),
    trail,
    forward,
    lastView,
    scrolls,
    prefs,
    drafts,
    sidebar: $('.leftScroll')?.scrollTop || 0,
    height: root.dataset.resized ? root.style.getPropertyValue('--detail') : '',
    theme: document.documentElement.dataset.theme,
  };
  port.postMessage({ parkedAt: parkRequest, view: state });
  parkRequest = null;
}
async function resumePanel(state) {
  if (busy) return;
  if(state.discover){await openSession(panelSignal());return}
  workspace = state.workspace;
  folder = state.folder||'';
  for(const [key,value] of state.repositoryViews||[])repositoryViews.set(key,value);
  limit = state.limit;
  extraTip = state.extraTip;
  Object.assign(ui, state.ui);
  setDensity();
  if (!compact()) ui.smallDetail = false;
  else if (ui.focusCode) ui.smallDetail = true;
  trail.push(...state.trail);
  forward.push(...state.forward);
  Object.assign(lastView, state.lastView);
  for (const [target, source] of [
    [scrolls, state.scrolls],
    [prefs, state.prefs],
    [drafts, state.drafts],
  ])
    for (const [key, value] of source) target.set(key, value);
  if (state.height) {
    root.style.setProperty('--detail', state.height);
    root.dataset.resized = 'yes';
  }
  if (state.theme) document.documentElement.dataset.theme = state.theme;
  welcome('正在恢复上次查看的位置…');
  setBusy(true);
  try {
    const s = await call('snapshot', { limit, extraTip });
    lastCheck = performance.now();
    updateGraph(s);
    const { authorName, stashId } = state.selection;
    if (authorName != null) {
      const index = people.findIndex((p) => p[0] === authorName);
      ui.author = index < 0 ? '' : String(index);
    }
    if (stashId)
      ui.stash = Math.max(
        0,
        stashes.findIndex((item) => item.id === stashId),
      );
    render();
    const sidebar = $('.leftScroll');
    if (sidebar) sidebar.scrollTop = state.sidebar;
  } catch (e) {
    let items = [];
    try {
      items = await call('list');
    } catch {}
    welcome(e.message, items);
  } finally {
    setBusy(false);
  }
}
function connectHost() {
  if (typeof graphConnection === 'undefined') welcome('正在连接 DeepSeek Harness…');
  function attach(initial, channel) {
    if (initial.dark || matchMedia('(prefers-color-scheme: dark)').matches)
      document.documentElement.dataset.theme = 'dark';
    loadRepoSettings(initial.repositoryPrefs);
    visible = initial.visible;
    port = channel;
    port.onmessage = ({ data }) => {
      if (data.resume) {
        resumePanel(data.resume);
        return;
      }
      if (data.park !== undefined) {
        parkRequest = data.park;
        sendRestorableView();
        return;
      }
      if ('visible' in data) {
        visible = data.visible;
        if (!visible && picker) {
          if(snapshot)hideRepositories();else {stopScan(picker);paintRepos(picker)}
        }
        if (visible) parkRequest = null;
        if (visible) checkChanges(true);
        return;
      }
      const task = pending.get(data.ticket);
      if (!task) return;
      pending.delete(data.ticket);
      if (data.error) task.reject(new Error(data.error));
      else task.resolve(data.data);
    };
    if (!initial.hasView) {
      openSession(panelSignal());
    }
    dialog.addEventListener('close', sendRestorableView);
    // No timer or watcher per mounted panel. Use real return and interaction events.
    document.addEventListener('visibilitychange', () => checkChanges(true));
    window.addEventListener('focus', () => checkChanges(true));
    // In a native tab this is the panel boundary. Moving between DSH and
    // the diff is ordinary interaction, not a return to the application.
    document.documentElement.addEventListener('pointerenter', () => checkChanges(typeof graphConnection === 'undefined'));
    document.addEventListener(
      'pointerdown',
      (e) => {
        if(picker){
          if(picker.box.contains(e.target))return;
          repositoryOutside(e.target);
        }
        if(e.target.closest('[data-do="repo"]'))return;
        // Writes and explicit refreshes already perform a full state read.
        if (e.target.closest('#dialog,[data-do="refresh"],[data-do^="stage:"],[data-do^="all:"]')) return;
        checkChanges(false);
      },
      { passive: true },
    );
  }
  if (typeof graphConnection !== 'undefined') attach(graphConnection.initial, graphConnection.port);
  else
    addEventListener('message', function init(e) {
      if (e.source !== parent || e.data?.ready !== 'git-graph-flow' || !e.ports[0]) return;
      removeEventListener('message', init);
      attach(e.data, e.ports[0]);
    });
  dialog.addEventListener('cancel', (e) => {
    if (busy) e.preventDefault();
  });
}
function welcome(msg, items = []) {
  root.className = 'welcome';
  writeHTML(
    root,
    '<div class="selectRepo">' +
      mark +
      '<h2>Git Graph</h2><p>' +
      h(msg) +
      '</p>' +
      items
        .map((item) =>
          btn(
            'workspace:' + item.id,
            icon('FolderGit2') + '<span class="truncate">' + h(item.title || item.path) + '</span>',
            'outline',
            item.path,
          ),
        )
        .join('') +
      (port ? btn('repo', icon('RefreshCw') + '重新读取工作区', 'link') : '') +
      '</div>',
  );
}
// Avoid flashing two fullscreen loading views on fast opens. The history and
// first preview share the initial paint. Slower repositories get a status.
async function openSession(signal) {
  const timer = setTimeout(() => {
    if (!signal.aborted && !root.firstChild) {
      root.className='welcome';
      writeHTML(root,'<p role="status">正在读取提交和工作区…</p>');
    }
  }, 180);
  try {
    const withPreview = !compact();
    const preferred=typeof repoSettings==='undefined'?[]:repoSettings.last;
    const initial = await call('open', {withPreview,preferred});
    if (signal.aborted) return;
    if (initial.snapshot) {
      workspace = initial.id;
      folder=initial.folder||'';
      if(typeof rememberRepository==='function' && (folder||preferred.length))rememberRepository(false);
      await reload(true, initial.snapshot, initial.firstFiles, withPreview);
    } else {
      workspace=initial.id;
      folder='';
      await chooseWorkspace(null,initial.items,initial.discover);
    }
  } catch (e) {
    if (signal.aborted) return;
    let items = [];
    try { items = await call('list') } catch {}
    if (!signal.aborted) welcome(e.message,items);
  } finally {
    clearTimeout(timer);
    sendRestorableView();
  }
}
// Drop only the current view's heavy data. Other repositories keep small
// navigation records, never populated file lists, patches or commit graphs.
function releaseRepository() {
  clearTimeout(searchTimer);searchTimer=null;restoreFirstPath=null;
  clearTimeout(inspectorTimer);
  snapshot = null;
  limit = 200;
  extraTip = undefined;
  trail.length = forward.length = 0;
  scrolls.clear();
  loadedPatches.clear();
  stopPatchObserver();
  stopPatchObserver = () => {};
  fileObserver?.disconnect();
  fileObserver = null;
  fileWindows = [];
  displayedFile = null;
  graphWindow = null;
  nextPatch = null;
  resetIndex();
  commits = [];
  commitMap.clear();
  refLabels.clear();
  work = [];
  stashes = [];
  people = [];
  branches = {};
  tags = {};
  remote = {};
  cache.clear();
  for (const key of Object.keys(lastView)) delete lastView[key];
  displayed = null;
  const oldSide=$('.leftScroll');
  if(oldSide)oldSide.scrollTop=0;
  Object.assign(ui, {drawer:false,closed:new Set(),stash:0,page:'graph',ref:'',query:'',author:'',
    base:null,path:null,selection:null,live:false,shown:true,expanded:false,smallDetail:false,
    focusCode:false,split:false,wrap:false,tree:false,draft:''});
}
let checking = false,
  lastCheck = -Infinity;
async function checkChanges(returning = false) {
  if (performance.now() - lastCheck < (returning ? 2000 : 15000)) return;
  if (typeof picker!=='undefined' && picker) return;
  if (checking || busy || !visible || !snapshot || stale || document.hidden || !root.clientWidth) return;
  const current = snapshot;
  checking = true;
  lastCheck = performance.now();
  try {
    const token = await call('check');
    if (snapshot === current && token !== current.token && !busy) {
      stale = true;
      const bar = $('footer');
      if (bar) replaceHTML(bar, footer());
    }
  } catch {
  } finally {
    checking = false;
  }
}
function footer() {
  const op = snapshot.operation,
    conflict = work.some((f) => f.conflict);
  const attention = stale
    ? btn('refresh', icon('RefreshCw', 13) + '仓库有更新，点击刷新', 'link')
    : op || conflict
      ? btn('operation', icon('GitMerge', 14) + (conflict ? '解决冲突' : op + ' 进行中'), 'dangerText')
      : '';
  return (
    '<footer>' +
    btn(
      'repo',
      '<span class="led"></span><span class="truncate">' + h(repoName) + '</span>',
      'workspaceBtn',
    ) +
    '<span class="spacer"></span>' +
    attention +
    '<span class="statusText">' +
    (ui.page === 'graph'
      ? visibleHistory().length + ' 条提交'
      : ui.page === 'work'
        ? work.length + ' 个更改'
        : stashes.length + ' 条储藏') +
    '</span>' +
    ib('refresh', 'RefreshCw', '刷新仓库') +
    '</footer>'
  );
}
function loadOlder() {
  return !snapshot.more
    ? ''
    : limit < 3000
      ? btn('older', '加载更早的提交', 'link older')
      : '<p class="hint older">已加载最近 3000 条提交</p>';
}
function updateGraph(s) {
  resetIndex();
  snapshot = s;
  repoName = folder || s.name;
  stale = false;
  branch = s.branch || '分离 HEAD · ' + short(s.head);
  branches = Object.assign(Object.create(null), s.branches);
  remote = Object.assign(Object.create(null), s.remote);
  tags = Object.assign(Object.create(null), s.tags);
  ({ production, dev } = prefs.get(repoKey()) || {
    production: branches.main ? 'main' : branches.master ? 'master' : 'main',
    dev: 'develop',
  });
  const workingScope = { work: true, staged: false },
    stagedScope = { work: true, staged: true };
  work = s.work;
  for (let i = 0; i < work.length; i++) {
    const f = work[i];
    decorate(f, f.staged ? stagedScope : workingScope);
    f.workIndex = i;
  }
  stashes = s.stashes;
  commits = s.commits;
  commitMap = new Map();
  for (let i = 0; i < commits.length; i++) {
    const { id, parents, msg, when, author } = commits[i];
    const c = (commits[i] = { id, parents, msg, when, author, ordinal: i, lane: 0, who: 0 });
    commitMap.set(id, c);
  }
  const author = people[ui.author]?.[0],
    byAuthor = new Map(),
    lanes = [];
  refLabels = new Map();
  function addBadge(id, label, ref, icon) {
    if (!refLabels.has(id)) refLabels.set(id, []);
    const items = refLabels.get(id);
    const badge = { label, ref, icon, cls: icon === 'Tag' ? 'amber' : tagColor(id) };
    if (ref === branch) items.unshift(badge);
    else items.push(badge);
  }
  people = [];
  function reserve(id, preferred) {
    const i = lanes.indexOf(id);
    if (i >= 0) return i;
    const empty = lanes.indexOf(null);
    const lane = preferred ?? (empty === -1 ? lanes.length : empty);
    lanes[lane] = id;
    return lane;
  }
  // Reserve the current branch for the working tree even when a different tip is newer.
  if (s.head) reserve(s.head, 0);
  for (const c of commits) {
    // Reuse known IDs and author names in the history.
    for (let j = 0; j < c.parents.length; j++) c.parents[j] = commitMap.get(c.parents[j])?.id || c.parents[j];
    c.lane = reserve(c.id);
    lanes[c.lane] = null;
    c.parents.forEach((id, k) => reserve(id, k ? undefined : c.lane));
    if (!byAuthor.has(c.author)) {
      byAuthor.set(c.author, people.length);
      people.push([
        c.author,
        Array.from(c.author).slice(0, 2).join('').toUpperCase(),
        colors[people.length % colors.length],
      ]);
    }
    c.who = byAuthor.get(c.author);
    c.author = people[c.who][0];
  }
  for (const [name, id] of Object.entries(branches)) addBadge(id, name, name, 'GitBranch');
  for (const [name, id] of Object.entries(remote))
    if (branches[name] !== id) addBadge(id, 'origin/' + name, 'origin/' + name, 'Cloud');
  for (const [name, id] of Object.entries(tags)) addBadge(id, name, 'tag/' + name, 'Tag');
  ui.author = byAuthor.has(author) ? String(byAuthor.get(author)) : '';
}
function repairView() {
  if (!snapshot) return;
  if (compact() && ui.expanded) {
    ui.expanded = false;
    if (ui.shown) ui.smallDetail = true;
  }
  if (!people[ui.author]) ui.author = '';
  if (ui.ref && !refId(ui.ref)) ui.ref = '';
  if (ui.base && !commitMap.has(ui.base)) ui.base = null;
  if (!stashes[ui.stash]) ui.stash = 0;
  if (!commits.length) {
    ui.shown = false;
    ui.selection = '';
    ui.live = false;
    if (ui.page === 'graph') ui.expanded = ui.focusCode = ui.smallDetail = false;
  } else if (!commitMap.has(ui.selection) && !ui.live) {
    ui.selection = findCommit(snapshot.head)?.id || commits[0].id;
    ui.base = null;
    ui.path = null;
  }
  if (ui.live && !work.length) {
    ui.live = false;
    ui.focusCode = false;
    ui.smallDetail = false;
  }
  if ((ui.page === 'work' && !work.length) || (ui.page === 'stash' && !stashes.length))
    ui.smallDetail = ui.focusCode = false;
}
function setBusy(on) {
  busy = on;
  document.body.toggleAttribute('data-busy', on);
  if ($('#ok')) $('#ok').disabled = on;
  if (!on) sendRestorableView();
}
async function reload(reset = false, initial, firstFiles, waited = false) {
  const item = stashes[ui.stash]?.id;
  const oldSelection = ui.selection;
  const s = initial || await call('snapshot', { limit, extraTip });
  for (const file of loadedPatches.keys()) if (file.scope?.work || file.scope?.stash) dropPatch(file);
  // Only immutable commit pairs are eligible for reuse across refreshes.
  for (const [key, list] of cache) {
    if (list.pending || list.reason || list[0]?.scope.stash) cache.delete(key);
  }
  lastCheck = performance.now();
  updateGraph(s);
  ui.stash = Math.max(
    0,
    stashes.findIndex((v) => v.id === item),
  );
  if (reset) {
    if (!s.commits.length) openPage('work');
    else {
      // Start the first immutable read before painting. Slow repositories
      // still get an interactive history after a short, bounded wait.
      if (!compact() && typeof graphConnection !== 'undefined') {
        const tip = findCommit(s.head) || commits[0];
        const first = getFiles({from:tip.parents[0],to:tip.id},true,firstFiles);
        if (firstFiles) await first.ready;
        else if (!waited && first.ready) {
          let wake;
          const deadline = new Promise(resolve => {wake=setTimeout(resolve,65)});
          await Promise.race([first.ready,deadline]);
          clearTimeout(wake);
        }
        if(graphConnection.signal.aborted)return;
      }
      home();
    }
  } else {
    render();
    if (oldSelection && oldSelection !== ui.selection) notify('原提交不在当前历史中，已定位到最近提交。');
  }
}
async function jumpToRef(action, key) {
  extraTip = action === 'filter' ? refId(key) : key;
  setBusy(true);
  try {
    await reload();
    checkpoint();
    if (action === 'filter') filter(key);
    else {
      clearFilter();
      ui.page = 'graph';
      choose(key, current().id);
    }
  } catch (e) {
    notify(e.message);
  } finally {
    setBusy(false);
  }
}
async function refresh(reset = false) {
  if (busy) return;
  setBusy(true);
  try {
    await reload(reset);
  } catch (e) {
    if (!snapshot) {
      let items = [];
      try {
        items = await call('list');
      } catch {}
      welcome(e.message, items);
    } else notify(e.message);
  } finally {
    setBusy(false);
  }
}
function decorate(f, scope) {
  f.scope = scope;
  f.key = (f.staged ? 'i:' : 'f:') + encodeURIComponent(f.path);
  return f;
}
// Details and patches are lazy. Stale responses can populate only their own object.
function redraw() {
  const input = document.activeElement,
    focus = ['query', 'message'].includes(input?.id);
  const [a, b] = focus ? [input.selectionStart, input.selectionEnd] : [];
  render();
  if (focus) {
    const el = $('#' + input.id);
    if (el) {
      el.focus({ preventScroll: true });
      el.setSelectionRange(a, b);
    }
  }
}
// Show matching graph rows immediately, but read only the settled result from Git.
let searchTimer, restoreFirstPath=null;
function deferSearchDetails() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchTimer = null;
    if (snapshot && ui.page === 'graph' && ui.shown && !ui.live && (!compact() || ui.smallDetail)) redraw();
  }, 140);
}
function getFiles(scope,opening=false,provided) {
  const key = JSON.stringify(scope);
  if (cache.has(key)) {
    const list = cache.get(key);
    cache.delete(key);
    cache.set(key, list);
    return list;
  }
  if (searchTimer && !scope.stash) return Object.assign([], { pending: true, reason: '正在筛选提交…' });
  const list = Object.assign([], { pending: true, reason: '正在读取变更文件…' });
  cache.set(key, list);
  trimFileCache();
  const active = () =>
    ui.page === 'graph' &&
    ui.shown &&
    !ui.live &&
    ui.selection === scope.to &&
    (ui.base || findCommit(ui.selection)?.parents[0]) === scope.from;
  const first = opening || !scope.stash && (!ui.path || ui.path===restoreFirstPath) && active() && !compact();
  if(!scope.stash)restoreFirstPath=null;
  const read = provided ? Promise.resolve(provided) : call('files', first ? { ...scope, withPreview: true } : scope);
  list.ready = read
    .then((data) => {
      if (cache.get(key) !== list) return;
      const entries = Array.isArray(data) ? data : data.entries;
      for(const f of entries)list.push(decorate(f,scope));
      trimFileCache();
      list.reason='';
      const available = (opening && !ui.selection) || (active() && (!ui.path || ui.path===list[0]?.key));
      if(first && data.preview && list[0] && available) {
        if(data.preview.reason) list[0].reason = data.preview.reason;
        else parsePatch(list[0], data.preview.raw);
      }
    })
    .catch((e) => (list.reason = e.message))
    .finally(() => {
      list.pending = false;
      delete list.ready;
      if (cache.get(key) !== list) return;
      if (scope.stash) {
        if (ui.page === 'stash' && stashes[ui.stash]?.id === scope.stash) redraw();
      } else if (active()) redrawDetails();
    });
  return list;
}
const changedFiles = (from, to) => getFiles({ from, to });
const stashFiles = (item) => getFiles({ stash: item.id });
// The most recently requested list always fits, even if it alone exceeds the budget.
// Older lists and their preview data leave together. A slow response cannot displace the active one.
function trimFileCache() {
  let total = 0;
  for (const list of cache.values()) total += list.length;
  while (cache.size > 1 && (cache.size > 8 || total > 160)) {
    const [key, list] = cache.entries().next().value;
    cache.delete(key);
    total -= list.length;
    for (const file of list) if (loadedPatches.has(file)) dropPatch(file);
  }
}
const loadedPatches = new Map();
function dropPatch(f) {
  loadedPatches.delete(f);
  delete f.lines;
  delete f.range;
}
function keepPatch(f, size = loadedPatches.get(f)) {
  if (!size) return;
  loadedPatches.delete(f);
  loadedPatches.set(f, size);
  let total = 0;
  for (const cost of loadedPatches.values()) total += cost;
  while (loadedPatches.size > 1 && (loadedPatches.size > 6 || total > 96 * 1024)) {
    dropPatch(loadedPatches.keys().next().value);
    total = 0;
    for (const cost of loadedPatches.values()) total += cost;
  }
}
function parsePatch(f, raw) {
  const data = readPatch(raw);
  f.lines = data;
  f.range = data.range;
  if (f.untracked) f.plus = data.plus;
  keepPatch(f, data.cost);
}
function patchBody(f) {
  if (f.binary) return empty('FileDiff', '二进制文件，无法显示文本差异。');
  if (searchTimer && !f.scope.work && !f.scope.stash) return empty('FileDiff', '正在筛选提交…');
  if (!f.pending && !f.reason && (!compact() || ui.focusCode)) {
    f.pending = true;
    const s = snapshot;
    call('patch', { ...f.scope, path: f.path, extra: f.extra, token: s.token })
      .then((data) => {
        if (
          displayedFile !== f ||
          !snapshot ||
          (f.scope.work ? s !== snapshot : !cache.get(JSON.stringify(f.scope))?.includes(f))
        )
          return;
        if (data.reason) f.reason = data.reason;
        else parsePatch(f, data.raw);
      })
      .catch((e) => (f.reason = e.message))
      .finally(() => {
        f.pending = false;
        if (
          ui.path === f.key &&
          (s === snapshot ||
            (!f.scope.work && !f.scope.stash && cache.get(JSON.stringify(f.scope))?.includes(f)))
        )
          redrawPatch(f);
      });
  }
  return empty('FileDiff', f.reason || '正在读取差异…');
}

const dialogCaption = () => repoName;

// The host alone resolves paths. The sidebar stores workspace IDs and relative
// paths. Never put a patch, status, draft or absolute path into localStorage.
const panelSignal = () =>
  typeof graphConnection === 'undefined' ? { aborted: false } : graphConnection.signal;
const repoSettings = { depth: 3, recent: [], stars: [], last: [] };
const discovered = new Map(),
  summaries = new Map();
let picker,
  pickerGeneration = 0;
const idOf = (r) => repoKey(r.id, r.folder);
const currentRepo = (r) => !!snapshot && idOf(r) === repoKey();
function loadRepoSettings(value = {}) {
  if (Number.isInteger(value.depth) && value.depth >= 1 && value.depth <= 12)
    repoSettings.depth = value.depth;
  for (const key of ['recent', 'stars', 'last']) {
    if (Array.isArray(value[key]))
      repoSettings[key] = value[key]
        .filter(
          (r) => r && typeof r.id === 'string' && typeof r.folder === 'string' && r.folder.length <= 4096,
        )
        .slice(0, 32)
        .map(({ id, folder }) => ({ id, folder }));
  }
}
function saveRepoSettings() {
  call('saveRepos', { value: repoSettings }).catch(() => {});
}
function rememberRepository(explicit) {
  if (!workspace) return;
  const ref = { id: workspace, folder };
  if (!explicit) {
    const last = repoSettings.last.find((r) => r.id === workspace);
    if (!folder && !last) return;
    if (last?.folder === folder && repoSettings.recent[0] && idOf(repoSettings.recent[0]) === repoKey())
      return;
  }
  repoSettings.last = repoSettings.last.filter((r) => r.id !== workspace);
  if (folder) repoSettings.last.unshift(ref);
  repoSettings.last.length = Math.min(24, repoSettings.last.length);
  repoSettings.recent = [ref, ...repoSettings.recent.filter((r) => idOf(r) !== repoKey())].slice(0, 6);
  saveRepoSettings();
}
function saveRepositoryView() {
  if (!snapshot) return;
  const key = repoKey();
  rememberScroll();
  if (ui.draft) drafts.set(key, ui.draft);
  else drafts.delete(key);
  repositoryViews.delete(key);
  const { draft, ...state } = ui;
  repositoryViews.set(key, {
    state: { ...state, drawer: false },
    selection: view(),
    limit,
    extraTip,
    firstPath:
      displayedFile && [...cache.values()].some((list) => list[0] === displayedFile) ? ui.path : null,
    trail: trail.slice(-16),
    forward: forward.slice(-16),
    lastView: { ...lastView },
    scrolls: [...scrolls].slice(-48),
    sidebar: $('.leftScroll')?.scrollTop || 0,
    height: root.dataset.resized ? root.style.getPropertyValue('--detail') : '',
  });
  if (repositoryViews.size > 10) repositoryViews.delete(repositoryViews.keys().next().value);
}
function restoreRepositoryView(saved) {
  restoreFirstPath = saved.firstPath;
  Object.assign(ui, saved.state, { draft: drafts.get(repoKey()) || '' });
  trail.push(...saved.trail);
  forward.push(...saved.forward);
  Object.assign(lastView, saved.lastView);
  for (const [k, v] of saved.scrolls) scrolls.set(k, v);
  if (saved.height) {
    root.dataset.resized = 'yes';
    root.style.setProperty('--detail', saved.height);
  }
  const { authorName, stashId } = saved.selection;
  if (authorName != null) {
    const i = people.findIndex((p) => p[0] === authorName);
    ui.author = i < 0 ? '' : String(i);
  }
  if (stashId)
    ui.stash = Math.max(
      0,
      stashes.findIndex((s) => s.id === stashId),
    );
  setDensity();
  if (!compact()) ui.smallDetail = false;
  else if (ui.focusCode) ui.smallDetail = true;
  render();
  const sidebar = $('.leftScroll');
  if (sidebar) sidebar.scrollTop = saved.sidebar;
}
// Validate the new target and read its snapshot first. A missing folder
// must not discard the old review or leave an operation targeting the wrong repo.
async function switchRepository(ref) {
  if (busy) return;
  if (currentRepo(ref)) {
    hideRepositories();
    return;
  }
  const from = picker;
  if (from) stopScan(from);
  const key = idOf(ref),
    saved = repositoryViews.get(key);
  setBusy(true);
  try {
    const result = await call('selectRepo', {
      workspace: ref.id,
      folder: ref.folder,
      withPreview: !saved && !compact(),
      limit: saved?.limit,
      extraTip: saved?.extraTip,
    });
    if (panelSignal().aborted || from !== picker) return;
    if (result.id !== ref.id || result.folder !== ref.folder || !result.snapshot)
      throw Error('仓库选择已变化，请重试。');
    saveRepositoryView();
    hideRepositories();
    releaseRepository();
    root.style.removeProperty('--detail');
    delete root.dataset.resized;
    workspace = ref.id;
    folder = ref.folder;
    ui.draft = drafts.get(key) || '';
    if (saved) {
      repositoryViews.delete(key);
      limit = saved.limit;
      extraTip = saved.extraTip;
      lastCheck = performance.now();
      updateGraph(result.snapshot);
      restoreRepositoryView(saved);
    } else {
      setDensity();
      await reload(true, result.snapshot, result.firstFiles, true);
    }
    rememberRepository(true);
  } catch (e) {
    const message = '无法打开仓库。' + e.message;
    if (picker) {
      picker.message = message;
      picker.error = message;
      paintRepos(picker);
    } else if (snapshot) notify(message);
    else welcome(message);
  } finally {
    setBusy(false);
  }
}
function stopScan(p) {
  const job = p.job;
  if (!job) return;
  p.job = null;
  if (job.cursor) call('cancelScan', { workspace: job.id, cursor: job.cursor }).catch(() => {});
  p.message = '已停止扫描，保留已发现的仓库';
}
function hideRepositories() {
  pickerGeneration++;
  if (!picker) return;
  summaries.clear();
  stopScan(picker);
  clearTimeout(picker.hover);
  picker.box.remove();
  picker = null;
}
function repositoryOutside(target) {
  if (picker && snapshot && !busy && !picker.box.contains(target) && !target.closest('[data-do="repo"]'))
    hideRepositories();
}
const repoPath = (w, r) => w.path.replace(/[\\/]$/, '') + (r.folder ? '/' + r.folder : '');
function dedupeGroups(items, groups, id) {
  const seen = new Set(),
    result = new Map();
  // Prefer the selected workspace when the same real directory is also
  // registered independently. Distinct worktrees remain distinct entries.
  for (const w of [...items].sort((a, b) => Number(b.id === id) - Number(a.id === id))) {
    const rows = [];
    for (const r of groups.get(w.id) || []) {
      const path = repoPath(w, r);
      if (seen.has(path)) continue;
      seen.add(path);
      rows.push({
        ...r,
        id: w.id,
        name: r.name || r.folder.split('/').pop() || w.title,
        workspaceTitle: w.title,
      });
    }
    result.set(w.id, rows);
  }
  return result;
}
function repoGroups(p) {
  const groups = new Map();
  for (const w of p.items) {
    const known = discovered.get(w.id);
    const rows = known?.path === w.path ? known.rows.slice() : [];
    const add = (r) => {
      if (!rows.some((v) => v.folder === r.folder)) rows.push(r);
    };
    if (w.root) add({ folder: '', name: w.title });
    if (snapshot && workspace === w.id) add({ folder, name: snapshot.name });
    if (!known)
      for (const r of [...repoSettings.stars, ...repoSettings.recent]) if (r.id === w.id && r.folder) add(r);
    groups.set(
      w.id,
      rows.sort((a, b) => a.folder.localeCompare(b.folder)),
    );
  }
  return dedupeGroups(p.items, groups, workspace);
}
async function scanRepositories(p, targets, auto = false) {
  stopScan(p);
  const job = (p.job = { visited: 0, skipped: 0, limited: false, errors: [], last: performance.now() });
  const found = new Set();
  p.message = '正在扫描…';
  paintRepos(p);
  for (const w of targets) {
    if (p.job !== job) return;
    const rows = [];
    job.id = w.id;
    job.drawn = 0;
    p.folded.delete(w.id);
    let page,
      previous = 0;
    try {
      do {
        page = await call('scan', { workspace: w.id, depth: repoSettings.depth, cursor: job.cursor });
        if (p.job !== job || panelSignal().aborted) {
          if (page.cursor) call('cancelScan', { workspace: w.id, cursor: page.cursor }).catch(() => {});
          return;
        }
        job.cursor = page.cursor;
        job.visited += page.visited - previous;
        previous = page.visited;
        for (const row of page.items) found.add(repoPath(w, row));
        rows.push(...page.items);
        discovered.set(w.id, { path: w.path, rows });
        if (!page.cursor) {
          job.skipped += page.skipped;
          job.limited ||= page.limited;
          w.root = rows.some((v) => !v.folder);
        }
        // Paint large scans at most eight times a second. A short scan needs
        // just its final result. Do not parse all rows again for a counter.
        if ((page.cursor || w !== targets.at(-1)) && performance.now() - job.last >= 125) {
          p.message = '正在扫描 ' + w.title + ' · ' + job.visited + ' 个目录';
          if (rows.length !== job.drawn || !page.cursor) paintRepos(p);
          else if (!p.box.querySelector('.repoQuery').value)
            p.box.querySelector('.repoHint').textContent = p.message;
          job.drawn = rows.length;
          job.last = performance.now();
        }
      } while (job.cursor);
    } catch (e) {
      if (p.job !== job) return;
      job.errors.push(w.title + ' · ' + e.message);
      job.cursor = undefined;
    }
  }
  if (p.job !== job) return;
  p.job = null;
  const count = found.size;
  p.message =
    (count ? '发现 ' + count + ' 个仓库' : '未发现仓库，可调高扫描深度') +
    ' · ' +
    job.visited +
    ' 个目录' +
    (job.skipped ? ' · 跳过 ' + job.skipped + ' 个不可读目录' : '') +
    (job.limited ? ' · 已达扫描上限，请缩小工作区' : '') +
    (job.errors.length ? ' · ' + job.errors.join(' / ') : '');
  if (
    auto &&
    !snapshot &&
    count === 1 &&
    !job.skipped &&
    !job.limited &&
    !job.errors.length &&
    !p.interacted
  ) {
    const id = targets[0].id;
    await switchRepository({ id, folder: discovered.get(id).rows[0].folder });
  } else paintRepos(p);
}
const starGlyph =
  '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/></svg>';
function repoStatus(r) {
  const s = currentRepo(r) ? { branch, changes: work.length } : summaries.get(idOf(r));
  return s
    ? '<span class="repoBranch">' +
        icon('GitBranch', 13) +
        '<span class="truncate">' +
        h(s.branch) +
        '</span></span>' +
        (s.changes ? tiny(s.changes) : '')
    : '';
}
function repositoryRow(p, r, shortcut = false) {
  const idx = p.refs.push(r) - 1;
  const active = currentRepo(r),
    starred = repoSettings.stars.some((v) => idOf(v) === idOf(r));
  const path = (shortcut ? r.workspaceTitle + ' / ' : '') + (r.folder || '工作区根目录');
  const type = r.kind === 'worktree' ? 'Worktree' : r.kind === 'submodule' ? '子模块' : '';
  return (
    '<div class="repoRow' +
    (active ? ' active' : '') +
    '" data-row-id="' +
    idx +
    '">' +
    '<button type="button" class="repoChoice" data-pick="' +
    idx +
    '" aria-label="' +
    h((active ? '当前仓库 ' : '打开仓库 ') + r.workspaceTitle + ' / ' + (r.folder || r.name)) +
    '" aria-pressed="' +
    active +
    '">' +
    (active ? icon('Check', 16) : icon('FolderGit2', 16)) +
    '<span class="repoDesc"><strong class="truncate">' +
    h(r.name) +
    '</strong><small class="truncate" title="' +
    h(path) +
    '">' +
    h(path) +
    '</small></span>' +
    (type ? '<small class="repoType">' + type + '</small>' : '') +
    '<span class="repoMeta">' +
    repoStatus(r) +
    '</span></button>' +
    '<button class="ico repoStar" type="button" data-star="' +
    idx +
    '" aria-label="' +
    h((starred ? '取消收藏 ' : '收藏 ') + path) +
    '" aria-pressed="' +
    starred +
    '">' +
    starGlyph +
    '</button></div>'
  );
}
function paintRepos(p) {
  if (picker !== p) return;
  const field = p.box.querySelector('.repoQuery'),
    needle = field.value.trim().toLowerCase();
  const match = (r) =>
    !needle || [r.name, r.folder, r.workspaceTitle].some((x) => x.toLowerCase().includes(needle));
  p.groups = repoGroups(p);
  p.refs = [];
  const index = new Map();
  if (!needle && (repoSettings.stars.length || repoSettings.recent.length)) {
    for (const rows of p.groups.values()) for (const r of rows) index.set(idOf(r), r);
  }
  const section = (title, list) => {
    const refs = list.map((r) => index.get(idOf(r))).filter(Boolean);
    return refs.length
      ? '<h3 class="repoSection">' + title + '</h3>' + refs.map((r) => repositoryRow(p, r, true)).join('')
      : '';
  };
  const stars = new Set(repoSettings.stars.map(idOf));
  let markup = needle
    ? ''
    : section('收藏', repoSettings.stars) +
      section(
        '最近使用',
        repoSettings.recent.filter((r) => !stars.has(idOf(r)) && !currentRepo(r)).slice(0, 3),
      );
  let hits = 0;
  for (const [i, w] of p.items.entries()) {
    const rows = p.groups.get(w.id).filter(match);
    if (needle && !rows.length) continue;
    hits += rows.length;
    const folded = !needle && p.folded.has(w.id),
      n = p.sizes.get(w.id) || 24;
    markup +=
      '<div class="repoGroup"><button type="button" class="repoFold" data-fold="' +
      i +
      '" aria-expanded="' +
      !folded +
      '" title="' +
      h(w.path) +
      '">' +
      icon(folded ? 'ChevronRight' : 'ChevronDown', 14) +
      '<span class="truncate">' +
      h(w.title) +
      '</span>' +
      (w.active ? '<small>当前会话</small>' : '') +
      (rows.length || discovered.has(w.id) ? tiny(rows.length) : '') +
      '</button>' +
      '<button type="button" data-scan="' +
      i +
      '" class="repoScanOne" aria-label="' +
      h('扫描 ' + w.title + ' 的子目录') +
      '" ' +
      (p.job ? 'disabled' : '') +
      '>' +
      icon('RefreshCw', 13) +
      ' 扫描</button></div>';
    if (folded) continue;
    if (rows.length) {
      markup += rows
        .slice(0, n)
        .map((r) => repositoryRow(p, r))
        .join('');
      if (rows.length > n)
        markup +=
          '<button type="button" class="repoMore" data-more="' +
          i +
          '">再显示 ' +
          Math.min(rows.length - n, 24) +
          ' 个仓库</button>';
    } else
      markup +=
        '<div class="repoEmpty">' +
        (p.job?.id === w.id
          ? '正在查找仓库…'
          : discovered.has(w.id)
            ? '未找到仓库，可增加扫描深度'
            : '点击扫描查找子目录中的仓库') +
        '</div>';
  }
  const body = p.box.querySelector('.repoResults');
  const top = body.scrollTop;
  writeHTML(
    body,
    markup ||
      '<div class="repoEmpty">' +
        (needle ? '没有匹配的仓库，试试相对路径' : '请先在 DSH 添加工作区') +
        '</div>',
  );
  body.scrollTop = top;
  const all = p.box.querySelector('[data-all]'),
    scan = p.box.querySelector('[data-current]');
  all.disabled = !!p.job || !p.items.length;
  scan.textContent = p.job ? '停止扫描' : '扫描子目录';
  scan.disabled = !p.items.length;
  p.box.querySelector('.repoDepth').disabled = !!p.job;
  p.box.querySelector('.repoHint').textContent =
    p.error || (needle ? '匹配 ' + hits + ' 个仓库' : p.message || '选择仓库即可切换，当前会话保持不变');
}
function previewRepository(p, row) {
  clearTimeout(p.hover);
  if (!row) return;
  const ref = p.refs[+row.dataset.rowId];
  if (!ref || currentRepo(ref) || summaries.has(idOf(ref))) return;
  p.hover = setTimeout(async () => {
    if (!row.isConnected || picker !== p || p.job || busy || !visible) return;
    try {
      const summary = await call('summary', { workspace: ref.id, folder: ref.folder });
      if (picker !== p || !row.isConnected) return;
      if (summaries.size >= 24) summaries.delete(summaries.keys().next().value);
      summaries.set(idOf(ref), summary);
      writeHTML(row.querySelector('.repoMeta'), repoStatus(ref));
    } catch {}
  }, 180);
}
function pickerClick(p, event) {
  const button = event.target.closest('button');
  if (!button || busy || picker !== p) return;
  const d = button.dataset;
  p.interacted = true;
  p.error = '';
  if ('dismissPicker' in d) {
    hideRepositories();
    return;
  }
  if ('pick' in d) {
    switchRepository(p.refs[+d.pick]);
    return;
  }
  if ('star' in d) {
    const r = p.refs[+d.star],
      idx = repoSettings.stars.findIndex((v) => idOf(v) === idOf(r));
    if (idx >= 0) repoSettings.stars.splice(idx, 1);
    else if (repoSettings.stars.length < 32) repoSettings.stars.unshift({ id: r.id, folder: r.folder });
    else p.message = '最多可收藏 32 个仓库';
    saveRepoSettings();
  }
  if ('fold' in d) {
    const w = p.items[+d.fold];
    if (p.folded.has(w.id)) p.folded.delete(w.id);
    else p.folded.add(w.id);
  }
  if ('more' in d) {
    const w = p.items[+d.more];
    p.sizes.set(w.id, (p.sizes.get(w.id) || 24) + 24);
  }
  if ('current' in d && p.job) {
    stopScan(p);
    paintRepos(p);
    return;
  }
  if ('all' in d || 'scan' in d || 'current' in d) {
    const targets =
      'all' in d ? p.items : [p.items[+d.scan] || p.items.find((w) => w.id === workspace) || p.items[0]];
    p.box.querySelector('.repoQuery').value = '';
    summaries.clear();
    scanRepositories(p, targets);
    return;
  }
  paintRepos(p);
}
async function chooseWorkspace(at, items, auto = false) {
  if (picker && snapshot) {
    hideRepositories();
    return;
  }
  hideRepositories();
  const generation = pickerGeneration;
  try {
    items = items || (await call('catalog'));
    if (panelSignal().aborted || generation !== pickerGeneration || busy) return;
    const paths = new Map(items.map((w) => [w.id, w.path]));
    for (const [id, cached] of discovered) if (paths.get(id) !== cached.path) discovered.delete(id);
    closeMenu();
    hideTip();
    summaries.clear();
    const pinned = workspace || items.find((w) => w.active)?.id || items[0]?.id;
    items.sort((a, b) => Number(b.id === pinned) - Number(a.id === pinned));
    const box = document.createElement('section');
    box.className = 'repoFinder' + (snapshot ? ' floating' : ' standalone');
    box.setAttribute('aria-label', '仓库选择器');
    const p = (picker = {
      box,
      items,
      folded: new Set(items.filter((w) => w.id !== pinned).map((w) => w.id)),
      sizes: new Map(),
    });
    writeHTML(
      box,
      '<div class="repoHeading">' +
        icon('FolderGit2', 19) +
        '<h2>' +
        (snapshot ? '切换仓库' : '选择 Git 仓库') +
        '</h2><span class="spacer"></span>' +
        (snapshot
          ? '<button type="button" class="ico" aria-label="关闭仓库选择器" data-dismiss-picker>' +
            icon('X', 16) +
            '</button>'
          : '') +
        '</div>' +
        '<label class="repoSearch">' +
        icon('Search', 16) +
        '<input type="search" class="repoQuery" aria-label="搜索仓库名称或路径" placeholder="搜索仓库名称或路径" autocomplete="off"></label>' +
        '<div class="repoResults"></div><div role="status" class="repoHint"></div>' +
        '<div class="repoControls"><label>深度 <select class="repoDepth" aria-label="扫描深度">' +
        Array.from(
          { length: 12 },
          (_, i) =>
            '<option value="' +
            (i + 1) +
            '" ' +
            (repoSettings.depth === i + 1 ? 'selected' : '') +
            '>' +
            (i + 1) +
            ' 层</option>',
        ).join('') +
        '</select></label><span class="spacer"></span><button type="button" class="outline" data-all>扫描全部工作区</button>' +
        '<button type="button" class="primary" data-current>扫描子目录</button></div>',
    );
    if (snapshot) {
      document.body.append(box);
      const r = at ? panelRect(at) : { left: 10, bottom: 60, top: 50 };
      box.style.left = Math.max(6, Math.min(r.left, innerWidth - box.offsetWidth - 6)) + 'px';
      box.style.top = Math.max(6, Math.min(r.bottom + 6, innerHeight - box.offsetHeight - 6)) + 'px';
    } else {
      root.className = 'welcome repoWelcome';
      root.replaceChildren(box);
    }
    const query = box.querySelector('.repoQuery');
    query.addEventListener('input', () => {
      p.interacted = true;
      if (p.error) p.message = p.error = '';
      paintRepos(p);
    });
    box.querySelector('.repoDepth').addEventListener('change', (e) => {
      p.interacted = true;
      repoSettings.depth = +e.target.value;
      saveRepoSettings();
      p.message = '扫描深度已设为 ' + repoSettings.depth + ' 层，点击扫描生效';
      paintRepos(p);
    });
    box.addEventListener('click', (e) => pickerClick(p, e));
    box.addEventListener('pointerover', (e) => {
      const row = e.target.closest('.repoRow');
      if (row !== e.relatedTarget?.closest?.('.repoRow')) previewRepository(p, row);
    });
    box.addEventListener('pointerleave', () => clearTimeout(p.hover));
    box.addEventListener('focusin', (e) => previewRepository(p, e.target.closest('.repoRow')));
    const active = items.find((w) => w.id === workspace);
    if (auto && active && visible) await scanRepositories(p, [active], true);
    else paintRepos(p);
    if (snapshot && picker === p) query.focus({ preventScroll: true });
  } catch (e) {
    if (snapshot) notify(e.message);
    else welcome(e.message);
  }
}

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const h=s=>typeof s==='string'&&!/[&<>"']/.test(s)?s:escapeHTML(s);
const short=id=>id?.slice(0,8)||'';
const fileKey=f=>real?f.key:f.path;
const icon=(name,size=16)=>`<svg aria-hidden="true" class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const btn=(act,body,cls='',label='',extra='')=>`<button type="button" class="${cls}" data-do="${h(act)}" ${label?`aria-label="${h(label)}" data-tip="${h(label)}"`:''} ${extra}>${body}</button>`;
const ib=(act,name,label,cls='')=>btn(act,icon(name),`ico ${cls}`,label);
const tiny=n=>`<span class="count">${n}</span>`;
const mark=`<svg aria-hidden="true" viewBox="0 0 32 32" width="31" height="31" class="logo"><rect width="32" height="32" rx="9" fill="#3469f6"/><g stroke="white" stroke-width="2.1" fill="none"><path d="M10.5 10v12m0-2c0-6 11-3.5 11-9"/><circle cx="10.5" cy="8.5" r="2.5"/><circle cx="10.5" cy="23.5" r="2.5"/><circle cx="21.5" cy="9" r="2.5"/></g></svg>`;
const names={graph:'提交图谱',work:'工作区',stash:'储藏'};
const ui={page:'graph',live:false,selection:current().id,base:null,path:queryFile,query:'',ref:'',author:'',shown:true,
  stash:0,expanded:false,side:false,drawer:false,split:false,tree:false,smallDetail:false,focusCode:false,
  closed:new Set(),last:'刚刚',draft:'',rowHeight:38};
const compact=()=>window.innerWidth<=760;
function tagColor(id){return colors[findCommit(id)?.lane%colors.length]||'blue'}
function header(){
 return `<header>
    <div class="brand"><h1>${btn('sidebar',mark+'<span>Git Graph</span>','brandHome','Git Graph · 显示或隐藏导航')}</h1>${ib('sidebar','PanelLeft','切换侧栏')}</div>
    <div class="toolbar">
      <div class="travel">${ib('previous','ArrowLeft','返回上一处')}${ib('next','ArrowRight','前进')}</div>
      ${btn('repo',icon('FolderGit2',18)+'<span class="truncate">'+h(repoName)+'</span>'+icon('ChevronDown',14),'repo')}
      <span class="vline"></span>
      ${btn('switch',icon('GitBranch')+`<span class="truncate">${h(branch)}</span>`+icon('ChevronDown',14),'branchPicker')}
      ${remote[branch]?`<span class="tracking">${icon('ArrowUp',13)}${ahead()} ${icon('ArrowDown',13)}${real?snapshot.behind:0}</span>`:''}
      <span class="spacer"></span>
      <div class="sync">
        ${btn('fetch',icon('CloudDownload',17)+'获取')}${btn('pull',icon('ArrowDown',17)+'拉取')}${btn('push',icon('ArrowUp',17)+'推送')}
      </div>
      ${btn('flow',icon('Workflow',17)+'Git Flow'+icon('ChevronDown',14),'primary flow')}
      <span class="vline end"></span>
      ${ib('refresh','RefreshCw','刷新视图','refresh')}${ib('more','Ellipsis','更多操作','more')}
    </div>
  </header>`;
}
const navItem=(key,name,n)=>btn('page:'+key,icon(name,17)+names[key]+(key==='stash'?'<span class="en">Stash</span>':'')+'<span class="spacer"></span>'+(n!=null?tiny(n):''),'navItem '+(ui.page===key?'active':''),'',ui.page===key?'aria-current="page"':'');
function group(key,title,content,more=''){
 const open=!ui.closed.has(key);
 return `<section class="group"><div class="groupTop"><h2>${btn('fold:'+key,icon(open?'ChevronDown':'ChevronRight',14)+title,'','',`aria-expanded="${open}"`)}</h2>${more}</div>${open?content:''}</section>`;
}
function slimNav(){
 if(innerWidth>1020)return '';
 return `<nav class="slimNav" aria-label="快速切换">
  ${[['graph','GitGraph','图谱'],['work','FileDiff','工作区',work.length],['stash','Archive','Stash',stashes.length]].map(([page,glyph,label,count])=>
    btn('page:'+page,icon(glyph,15)+label+(count!=null?tiny(count):''),ui.page===page?'active':'','',ui.page===page?'aria-current="page"':'')).join('')}
 </nav>`;
}
function sideNav(){
 if(innerWidth<=1020?!ui.drawer:ui.side)return '';
 const refs=(list,prefix='',ico='GitBranch')=>Object.entries(list).map(([key,id])=>{
   const full=prefix+key,head=key===branch&&!prefix;
   return `<div class="ref ${head?'head':''} ${ui.ref===full?'chosen':''}">
    ${btn('filter:'+full,`<span class="tint ${prefix==='tag/'?'amber':tagColor(id)}">${icon(ico,15)}</span><span class="truncate">${h(prefix==='origin/'?full:key)}</span>${head?icon('Check',15):''}`,'refName','',`aria-pressed="${ui.ref===full}"`)}
    ${ib('refMenu:'+full,'Ellipsis',key+' 的操作','refmore')}
    </div>`}).join('');
 return `<aside class="sidebar" aria-label="仓库导航">
  <div class="leftScroll"><nav aria-label="主要功能">${navItem('graph','GitGraph')}${navItem('work','FileDiff',work.length)}${navItem('stash','Archive',stashes.length)}</nav>
  ${group('local','本地分支',ui.closed.has('local')?'':refs(branches),ib('new','Plus','新建分支'))}
  ${group('remote','远程分支',ui.closed.has('remote')?'':refs(remote,'origin/','Cloud'))}
  ${group('tags','标签',ui.closed.has('tags')?'':refs(tags,'tag/','Tag'),ib('tag','Plus','新建标签'))}</div>
  <div class="sidebarBottom">${btn('settings',icon('Settings',17)+'偏好设置')}${ib('theme',document.documentElement.dataset.theme==='dark'?'Sun':'Moon','切换明暗主题')}</div>
 </aside>`;
}
function tools(){
 const refName=ui.ref.replace(/^tag\//,'');
 return `<search>
   ${btn('refs',icon('GitBranch')+`<span class="truncate">${h(refName||'全部分支')}</span>`+icon('ChevronDown',14),'outline refs '+(ui.ref?'on':''))}
   ${btn('authors',icon('UserRound')+(ui.author===''?'全部作者':h(people[ui.author]?.[0]))+icon('ChevronDown',14),'outline authors '+(ui.author!==''?'on':''))}
   ${ib('home','LocateFixed','定位 HEAD','locate')}
   <span class="spacer"></span>
   <label class="searchbox">${icon('Search',16)}<input id="query" type="search" placeholder="搜索提交、作者或哈希" aria-label="搜索提交、作者或哈希" value="${h(ui.query)}"></label>
   ${ib('compare','GitPullRequest','比较两次提交','outline compare')}
 </search>`;
}
function refId(ref){return ref.startsWith('tag/')?tags[ref.slice(4)]:ref.startsWith('origin/')?remote[ref.slice(7)]:branches[ref]}
function labels(c){
 if(real)return refLabels.get(c.id)||[];
 const tagsHere=Object.keys(tags).filter(n=>tags[n]===c.id);
 const locals=Object.keys(branches).filter(n=>branches[n]===c.id).sort(a=>a===branch?-1:1);
 const remotes=Object.keys(remote).filter(n=>remote[n]===c.id&&!locals.includes(n)).map(n=>'origin/'+n);
 return [...locals,...remotes,...tagsHere].map(n=>({label:n,icon:tagsHere.includes(n)?'Tag':n.startsWith('origin/')?'Cloud':'GitBranch',cls:tagsHere.includes(n)?'amber':tagColor(c.id)}));
}
// An immutable snapshot owns the search index. The demo has mutable labels.
let indexedHistory,searchTerms;
const filters=new Map();
function resetIndex(){
 indexedHistory=searchTerms=null;
 filters.clear();
}
function visibleHistory(){
 const q=ui.query.toLowerCase().trim();
 if(!ui.ref&&!ui.author&&!q){if(indexedHistory)resetIndex();return commits}
 const {ref,author}=ui;
 if(real&&indexedHistory!==commits){resetIndex();indexedHistory=commits}
 const key=JSON.stringify([ref,author,q]);
 if(real&&filters.has(key))return filters.get(key);
 const ids=ref?ancestry(refId(ref)):null;
 if(q&&(!real||!searchTerms)){
   const authors=people.map(p=>p[0].toLowerCase());
   searchTerms=commits.map(c=>{
     let text=c.msg+' '+c.when+' '+authors[c.who];
     for(const label of labels(c))text+=' '+label.label;
     return text.toLowerCase();
   });
 }
 // A phrase spanning the hash and subject must end the hash exactly at
 // its first space. Avoid concatenating every hash and search string per key.
 const space=q.indexOf(' '),suffix=space>0?q.slice(0,space):'',subject=space>0?q.slice(space+1):'';
 const hash=space<0&&!!q;
 const results=[];
 for(let i=0;i<commits.length;i++){
   const c=commits[i];
   if(ids&&!ids.has(c.id)||author&&c.who!=author)continue;
   if(!q||searchTerms[i].includes(q)||(hash?c.id.includes(q):c.id.endsWith(suffix)&&searchTerms[i].startsWith(subject)))results.push(c);
 }
 if(real){
   const chosen=results.length===commits.length?commits:results;
   filters.set(key,chosen);
   let total=0;
   for(const list of filters.values())if(list!==commits)total+=list.length;
   while(filters.size>1&&(filters.size>12||total>2*commits.length)){
     const [oldest,list]=filters.entries().next().value;
     if(list!==commits)total-=list.length;
     filters.delete(oldest);
   }
   return chosen;
 }
 return results;
}
function avatar(who){
 const person=people[who];
 if(person.html)return person.html;
 const [name,abbr,color]=person;
 return person.html=`<span class="author"><span aria-hidden="true" class="avatar ${color}">${h(abbr)}</span>${h(name)}</span>`;
}
// Store long edges separately. A merge can start and end outside the visible window.
let graphWindow;
const graphPlans=new WeakMap();
function planGraph(list,showWork){
 const step=ui.rowHeight;
 const cached=real&&graphPlans.get(list);
 if(cached)return {...cached,step,showWork};
 const laneSet=new Set();
 // A filtered history shares the snapshot's ID map. Only ordinals change.
 const ranks=real&&list!==commits?new Uint16Array(commits.length):null;
 const positions=real?{
   get(id){const ordinal=findCommit(id)?.ordinal;return ranks?(ranks[ordinal]?ranks[ordinal]-1:undefined):ordinal},
   has(id){return this.get(id)!==undefined}
 }:new Map();
 for(let i=0;i<list.length;i++){
   const c=list[i];
   if(ranks)ranks[c.ordinal]=i+1;
   else if(!real)positions.set(c.id,i);
   laneSet.add(c.lane);
 }
 const lanes=[...laneSet].sort((a,b)=>a-b);
 const dx=real?Math.min(18,74/Math.max(1,lanes.length-1)):18;
 const xs=new Map(lanes.map((lane,i)=>[lane,24+i*dx]));
 const bridges=[];
 list.forEach((c,i)=>{
   c.parents.forEach((id,k)=>{
     const j=positions.get(id);
     if(j!==undefined&&(j<i-1||j>i+1))bridges.push({i,j,k});
   });
 });
 const geometry={list,positions,xs,bridges};
 if(real)graphPlans.set(list,geometry);
 return {...geometry,step,showWork};
}
function graphSvg({list,step,positions,xs,bridges,showWork},start,end){
 const x=c=>xs.get(c.lane),y=i=>step*(i+.5);
 let lines='',nodes='',stroke='',segments='';
 if(real&&showWork&&positions.has(current().id)){
   const tip=y(positions.get(current().id))-10;
   lines+=`<path d="M24 0V${tip}" stroke="var(--soft)" stroke-dasharray="4 3" stroke-width="1.8"/>`;
 }
 // Consecutive edges of one colour can share a path. Flush on a colour
 // change to preserve the paint order at merges and crossing branches.
 function flush(){
   if(segments)lines+=`<path d="${segments}" class="${stroke}" stroke="var(--line)" fill="none" stroke-width="2.25"/>`;
   segments='';
 }
 function edge(i,j,k){
   const c=list[i],parent=list[j],a=x(c),b=y(i),d=x(parent),e=y(j);
   const near=k||real?b+step:e;
   const p=a===d?`M${a} ${b}V${e}`:`M${a} ${b}V${near-step} C${a} ${near-step*.42} ${d} ${near-step*.58} ${d} ${near}V${e}`;
   const color=tagColor(k?parent.id:c.id);
   if(color!==stroke){flush();stroke=color}
   segments+=p;
 }
 for(const {i,j,k} of bridges)if(Math.min(i,j)<end&&Math.max(i,j)>=start)edge(i,j,k);
 for(let i=Math.max(0,start-1);i<Math.min(list.length,end+1);i++){
   const c=list[i];
   c.parents.forEach((id,k)=>{
     const j=positions.get(id);
     if(Math.abs(j-i)===1)edge(i,j,k);
   });
   if(i<start||i>=end)continue;
   const a=x(c),b=y(i),head=c.id===current().id,merge=c.parents.length>1;
   const point=`<circle class="${tagColor(c.id)}" cx="${a}" cy="${b}"`;
   if(head)nodes+=point+' r="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1.8"/>';
   nodes+=point+` r="${merge?4.3:5.5}" stroke="${merge?'var(--line)':'var(--paper)'}" stroke-width="${merge?2.5:1.5}" fill="${merge?'var(--paper)':'var(--line)'}"/>`;
 }
 flush();
 const height=(end-start)*step;
 return `<svg class="dag" width="112" height="${height}" viewBox="0 ${start*step} 112 ${height}" aria-hidden="true">${lines+nodes}</svg>`;
}
// Share static controls and per-author labels, never a second copy of the visible HTML.
const moreGlyph=icon('Ellipsis');
function graphRows(g,start,end){
 const {list,step}=g;
 g.start=start;g.end=end;
 return `<div class="graphSlice" style="top:${start*step}px"><ol start="${start+1}">${list.slice(start,end).map(c=>{
   const selected=ui.shown&&!ui.live&&ui.selection===c.id;
   const refs=labels(c),message=h(c.msg),when=h(c.when),hash=h(short(c.id));
   const badges=refs.map(r=>`<span class="badge ${r.cls}" ${real?`data-ref="${h(r.ref)}" data-tip="${h(r.ref)} · 分支或标签操作"`:''}>${icon(r.icon,12)}${h(r.label)}</span>`).join('');
   return `<li class="entry ${selected?'selected':''} ${ui.base===c.id?'base':''}">
    ${btn('select:'+c.id,`<span aria-hidden="true" class="rowText"><span class="msg">${badges}<span class="truncate">${message}</span></span>${avatar(c.who)}<span class="when">${when}</span><span class="sha">${hash}</span></span>`,'row','',`aria-pressed="${selected}" aria-label="${current().id===c.id?'当前 HEAD，':''}父提交 ${h(c.parents.join('、')||'无')} ${refs.length?h(refs.map(r=>r.label).join(' '))+' ':''}${message} ${h(people[c.who][0])} ${when} ${hash}"`)}
    ${btn('context:'+c.id,moreGlyph,'ico rowmore','提交 '+c.id+' 的操作')}
   </li>`;
 }).join('')}</ol>${graphSvg(g,start,end)}</div>`;
}
function bindHistory(){
 const log=$('#log'),box=log?.querySelector('.historyList'),g=graphWindow;
 if(!box||!g||(!g.start&&g.list.length===g.end))return;
 const {step,list}=g;
 const offset=log.querySelector('.pending')?step:0;
 const draw=()=>{
   const first=Math.max(0,Math.floor((log.scrollTop-offset)/step));
   const last=Math.min(list.length,Math.ceil((log.scrollTop+log.clientHeight-offset)/step));
   if((!g.start||g.start+3<=first)&&(g.end===list.length||last+2<=g.end))return;
   writeHTML(box,graphRows(g,Math.max(0,first-9),Math.min(list.length,last+9)));
 };
 log.onscroll=draw;
 log.reframe=()=>{draw();log.updateRail?.()};
 draw();
}
// Reattach only the live graph slice while changing details. The previous
// snapshot, geometry or filter must never donate rows to a different list.
function markSelection(box){
 for(const row of box.querySelectorAll('.entry.selected,.entry.base')){
   row.classList.remove('selected','base');
   row.querySelector('.row').setAttribute('aria-pressed','false');
 }
 const button=id=>box.querySelector('[data-do="select:'+CSS.escape(id)+'"]');
 if(ui.base)button(ui.base)?.parentElement.classList.add('base');
 if(ui.shown&&!ui.live&&ui.selection){
   const selected=button(ui.selection);
   selected?.parentElement.classList.add('selected');
   selected?.setAttribute('aria-pressed','true');
 }
}
function reuseGraph(box){
 markSelection(box);
 $('.historyList').replaceWith(box);
}
function historyBody(previous){
 graphWindow=null;
 const list=visibleHistory();
 if(real&&!commits.length)return empty('GitGraph','还没有提交，先在工作区暂存文件并提交。',btn('page:work','打开工作区','outline'));
 if(!list.length)return empty('Search','没有符合条件的提交',btn('home','清除筛选','outline')+(real?loadOlder():''));
 const showWork=work.length&&(real?!ui.ref||ui.ref===branch:list[0].id===current().id)&&!ui.query&&!ui.author;
 const pending=showWork?btn('working',`<span class="wipLine">${icon('CircleDotDashed',16)}</span><span class="msg">未提交的更改 ${tiny(work.length)}${stats(work)}<small class="truncate">已暂存 ${work.filter(f=>f.staged).length} 个文件</small></span><span class="wipOpen">查看更改 ${icon('ChevronRight',13)}</span>`,'row pending '+(ui.live?'live':'')):'';
 if(previous?.model?.list===list&&previous.model.step===ui.rowHeight&&previous.model.showWork===showWork){
   previous.box=$('.historyList');
   if(previous.box){
     graphWindow=previous.model;
     return pending+'<div class="historyList"></div>'+loadOlder();
   }
 }
 graphWindow=planGraph(list,showWork);
 // Start near the true row count. bindHistory corrects custom splitter positions.
 const panel=ui.shown&&!compact()?Math.min(520,Math.max(265,innerHeight*.35)):0;
 // Initial viewport excludes the header, filters, columns and footer.
 // Count the worktree as one full row. Scrolling expands the buffer.
 const visible=Math.ceil((innerHeight-180-panel)/ui.rowHeight)-(showWork?1:0);
 const end=Math.min(list.length,Math.max(6,visible+2));
 return pending+`<div class="historyList" style="height:${list.length*ui.rowHeight}px">${graphRows(graphWindow,0,end)}</div>`+(real?loadOlder():'');
}
function history(previous){
 if(ui.focusCode||ui.expanded||(compact()&&ui.shown&&ui.smallDetail)){graphWindow=null;return ''}
 return `<section class="history" aria-label="提交图谱">${tools()}<div class="columns"><span>图谱</span><span>提交信息</span><span>作者</span><span>提交时间</span><span>哈希</span></div>
  <div class="scroller" id="log">${historyBody(previous)}</div></section>`;
}
const empty=(glyph,msg,action='')=>`<div class="empty">${icon(glyph,28)}<p>${h(msg)}</p>${action}</div>`;
const stats=files=>{if(real&&files.some(f=>f.untracked&&f.plus==null))return '';const [p,m]=counts(files);return `<span class="stat"><b>+${p}</b><i>−${m}</i></span>`};
function fileIcon(path){
 const ext=path.split('.').pop();
 if(ext==='ts')return '<span class="ts" aria-hidden="true">TS</span>';
 if(ext==='vue')return '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path fill="#39b682" d="M0 2h3l5 8 5-8h3L8 16z"/><path fill="#31495b" d="M3 2h3l2 3 2-3h3l-5 9z"/></svg>';
 return `<span class="tint ${ext==='css'?'purple':'amber'}">${icon(ext==='css'?'Hash':'FileCode2',16)}</span>`;
}
const baseName=path=>path.split('/').pop(), fileFolder=path=>path.includes('/')?path.slice(0,path.lastIndexOf('/')):'';
// Each group shares the file pane's existing native scroller. Directory headings occupy one row.
let fileWindows=[],fileObserver;
function fileRow(f,edit){
 if(typeof f==='string')return `<div class="dir">${icon('FolderOpen',15)}${h(f)}</div>`;
 const dir=fileFolder(f.path),status=real?(f.conflict?'!':f.status):f.untracked&&!f.staged?'U':f.before==null?'A':f.after==null?'D':'M';
 const key=fileKey(f),picked=ui.path===key;
 return `<div class="file ${picked?'picked':''} ${ui.tree?'nested':''}">
    ${btn('file:'+key,fileIcon(f.path)+`<span class="filename">${h(baseName(f.path))}</span>`+(!ui.tree?`<small class="truncate">${h(dir)}</small>`:'')+`<span class="letter ${status}">${status}</span>`,'fileBtn','',`aria-pressed="${picked}"`)}
    ${edit?ib('stage:'+(real?f.workIndex:work.indexOf(f)),f.staged?'Minus':'Plus',(f.conflict?'标记已解决 ':f.staged?'取消暂存 ':'暂存 ')+baseName(f.path)):''}
  </div>`;
}
function fileSlice(model,start,end){
 const {items,edit}=model;
 model.start=start;model.end=end;
 let html='';
 for(let i=start;i<end;i++)html+=fileRow(items[i],edit);
 return html;
}
function fileList(files,edit=false){
 if(ui.focusCode)return '';
 let items=files;
 if(ui.tree){
   items=[];
   let last='';
   for(const file of [...files].sort((a,b)=>a.path.localeCompare(b.path))){
     const dir=fileFolder(file.path);
     if(dir!==last&&dir)items.push(dir);
     items.push(file);
     last=dir;
   }
 }
 const model={items,edit};
 if(items.length<=64)return fileSlice(model,0,items.length);
 const index=fileWindows.push(model)-1;
 // Materialize the actual scroll range on bind. No throwaway first screen when restoring a deep selection.
 return '<div class="fileWindow" data-window="'+index+'" style="--items:'+items.length+'"><div></div></div>';
}
function bindFiles(){
 fileObserver?.disconnect();
 fileObserver=null;
 const pane=$('.fileScroll');
 if(!fileWindows.length||!pane)return;
 const boxes=[...pane.querySelectorAll('.fileWindow')].map(box=>[box,fileWindows[+box.dataset.window]]);
 const draw=()=>{
   const top=pane.scrollTop,height=pane.clientHeight;
   if(!height)return;
   for(const [box,model] of boxes){
     const count=model.items.length;
     const step=box.offsetHeight/count;
     if(!step)continue;
     const from=top-box.offsetTop;
     const first=Math.max(0,Math.min(count,Math.floor(from/step)));
     const last=Math.min(count,Math.max(0,Math.ceil((from+height)/step)));
     const outside=first===count||last===0;
     if(outside&&model.end===0)continue;
     if(!outside&&model.end>0&&(!model.start||first>=model.start+3)&&(model.end===count||last<=model.end-3))continue;
     const start=outside?0:Math.max(first-10,0);
     const end=outside?0:Math.min(last+10,count);
     const slice=box.firstElementChild;
     slice.style.top=start*step+'px';
     writeHTML(slice,fileSlice(model,start,end));
   }
 };
 pane.onscroll=draw;
 fileObserver=new ResizeObserver(draw);fileObserver.observe(pane);
 draw();
}
const syntaxTokens=/(\/\/[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:import|from|type|return|const|let|export|function|new|if|true|false)\b|\b(?:string|number|SearchItem)\b|\b\w+(?=\()|\b\d+\b)/g;
const tokenClass=t=>/^\/\//.test(t)?'comment':/^['"]/.test(t)?'str':/^(string|number|SearchItem|\d+)$/.test(t)?'type':/^(import|from|type|return|const|let|export|function|new|if|true|false)$/.test(t)?'kw':'fn';
const nativeSyntax=typeof graphConnection!=='undefined' && typeof Highlight==='function' &&
 typeof StaticRange==='function' && typeof CSS!=='undefined' && !!CSS.highlights;
function syntax(text){
 if(text.length>2000||nativeSyntax)return h(text);
 return text.split(syntaxTokens).map((t,i)=>i%2?`<span class="${tokenClass(t)}">${h(t)}</span>`:h(t)).join('');
}
// Keep a single selectable text node per run. The highlight registry is
// shared by panels in one document. Remove only this viewport's ranges.
function colorViewport(box){
 if(!nativeSyntax)return;
 const ranges=[];
 for(const code of box.querySelectorAll('code')){
   const node=code.firstChild;
   if(!node||node.nodeType!==3||(node.length>2000&&!node.data.includes('\n')))continue;
   syntaxTokens.lastIndex=0;
   let match;
   while((match=syntaxTokens.exec(node.data))){
     const name='dshgg-'+tokenClass(match[0]);
     let group=CSS.highlights.get(name);
     if(!group){group=new Highlight();CSS.highlights.set(name,group)}
     const range=new StaticRange({startContainer:node,endContainer:node,startOffset:match.index,endOffset:syntaxTokens.lastIndex});
     group.add(range);
     ranges.push([name,group,range]);
   }
 }
 return ()=>{
   for(const [name,group,range] of ranges){
     group.delete(range);
     if(!group.size&&CSS.highlights.get(name)===group)CSS.highlights.delete(name);
   }
 };
}
const editing=()=>ui.live||ui.page==='work';
let displayedFile;
function diffPanel(f){
 if(compact()&&!ui.focusCode)return '';
 displayedFile=f;
 if(real&&f?.lines)keepPatch(f);
 if(!f)return empty('FileDiff','选择一个文件查看差异');
 const c=findCommit(ui.selection);
 const range=editing()?(f.staged?'HEAD → 暂存区':f.untracked?'新文件 → 工作区':'暂存区 → 工作区'):ui.page==='stash'?'stash@{'+ui.stash+'}':(short(ui.base||c?.parents[0])||'空树')+' → '+short(c?.id);
 const extra=editing()?btn('stage:'+work.indexOf(f),icon(f.staged?'Minus':'Plus',14)+(f.conflict?'标记已解决':f.staged?'取消暂存':'暂存文件'),'outline mini'):'';
 return `<section class="diff"><div class="diffTitle">${btn('backfiles',icon('ChevronLeft',15)+'文件','backfiles')}
   ${fileIcon(f.path)}<span class="truncate path">${h(f.path)}</span>${stats([f])}<span class="spacer"></span><span class="range">${h(range)}</span>${extra}
   <span class="toggle">${ib('unified','Rows2','统一视图',!ui.split?'pressed':'')}${ib('split','Columns2','并排视图',ui.split?'pressed':'')}</span>
   ${ib('zoom',ui.focusCode?'Minimize2':'Maximize2',ui.focusCode?'还原布局':'放大差异','zoom')}</div><div class="patchBody">${codeView(f)}</div></section>`;
}
function filePane(files){
 return `<div class="filePane"><div class="fileHeader"><h3>变更文件</h3>${tiny(files.length)}${stats(files)}<span class="spacer"></span>${ib('tree',ui.tree?'List':'ListTree',ui.tree?'列表视图':'树形视图')}</div>
 <div class="fileScroll"${files.pending?' data-pending':''}>${fileList(files)}</div></div>`;
}
function workingDetail(){
 const f=work.find(f=>fileKey(f)===ui.path)||work.find(f=>!f.staged)||work[0];ui.path=f?fileKey(f):null;
 const count=work.filter(f=>f.staged).length;
 return `<section class="inspector working"><div class="handle" data-handle></div>
  <div class="detailTitle">${ib('close','ArrowLeft','返回图谱','back')}<strong class="truncate">未提交的更改</strong><span class="liveBranch">${icon('GitBranch',14)}${h(branch)}</span><span class="spacer"></span>
    ${btn('save',icon('Archive',14)+'储藏','outline mini','',!work.length?'disabled':'')}
    ${btn('quickCommit','提交 ('+count+')','primary mini','',!count?'disabled':'')}
    ${ib('expand',ui.expanded?'ChevronDown':'ChevronUp',ui.expanded?'收起详情':'展开详情','expand')}${ib('close','X','关闭详情','xclose')}
  </div>
  ${f?`<div class="detailBody"><div class="filePane edit"><div class="fileScroll">${workBlocks()}</div></div>${diffPanel(f)}</div>`:empty('CircleCheck','工作区干净')}
 </section>`;
}
function detail(){
 if(ui.live)return workingDetail();
 const c=findCommit(ui.selection),base=ui.base||c.parents[0],files=changedFiles(base,c.id);
 const f=files.find(f=>fileKey(f)===ui.path)||files[0];
 if(!files.pending)ui.path=f?fileKey(f):null;
 return `<section class="inspector"><div class="handle" data-handle></div>
  <div class="detailTitle">${ib('close','ArrowLeft','返回提交图谱','back')}
    ${ui.base?`<strong>比较提交</strong>${btn('swap',short(base)+icon('ArrowLeftRight',14)+short(c.id),'outline sha','交换比较方向')}${btn('single','退出比较','plain')}`:
    `<span class="commitIcon">${icon('GitCommitHorizontal',19)}</span><strong class="truncate">${h(c.msg)}</strong>${btn('copy:'+c.id,short(c.id)+icon('Copy',13),'sha copy','复制哈希')}`}
    <span class="spacer"></span>
    ${btn('compare',icon('GitPullRequest',15)+'比较','plain compareDetail')}${ib('context:'+c.id,'Ellipsis','提交操作')}
    <span class="vline"></span>${ib('expand',ui.expanded?'ChevronDown':'ChevronUp',ui.expanded?'收起详情':'展开详情','expand')}${ib('close','X','关闭详情','xclose')}
  </div>
  <div class="compactInfo">${avatar(c.who)}<span>${h(c.when)}</span><span class="spacer"></span><span class="sha">${h(short(c.id))}</span></div>
  ${files.length?`<div class="detailBody">${filePane(files)}${diffPanel(f)}</div>`:empty('FileDiff',files.reason||'两个版本的文件内容一致')}
 </section>`;
}
function workBlocks(){
 const staged=work.filter(f=>f.staged),other=work.filter(f=>!f.staged&&!f.untracked&&!f.conflict),untracked=work.filter(f=>!f.staged&&f.untracked);
 const block=(key,name,files)=>!files.length?'':group(key,name+tiny(files.length),ui.closed.has(key)?'':fileList(files,true),btn('all:'+key,key==='staged'?'全部取消暂存':'全部暂存','link'));
 const conflicts=work.filter(f=>f.conflict);
 return (conflicts.length?group('conflict','冲突'+tiny(conflicts.length),ui.closed.has('conflict')?'':fileList(conflicts,true)):'')+block('staged','已暂存',staged)+block('other','未暂存',other)+block('untracked','未跟踪',untracked);
}
function workView(){
 const staged=work.filter(f=>f.staged);
 const f=work.find(f=>fileKey(f)===ui.path)||work.find(f=>!f.staged)||work[0];ui.path=f?fileKey(f):null;
 return `<section class="pageBody"><div class="pageBar"><h2>工作区</h2>${tiny(work.length)}${stats(work)}<span class="spacer"></span>
  ${btn('save',icon('Archive',15)+'储藏更改','outline','',''+(!work.length?'disabled':''))}</div>
  <div class="detailBody"><div class="filePane edit"><div class="fileScroll">
    ${workBlocks()}
    ${work.length?'':empty('CircleCheck','工作区干净')}</div>
    <div class="commitForm"><label for="message">提交信息</label><textarea id="message" placeholder="概括本次改动…">${h(ui.draft)}</textarea>
    <div class="commitLine">${btn('commit',icon('Check',16)+'提交已暂存 ('+staged.length+')','primary','',!staged.length||!ui.draft.trim()?'disabled':'')}${btn('draft',icon('Sparkles',15)+(real?'按文件填写':'填写示例'),'outline','',!staged.length?'disabled':'')}</div></div>
  </div>${diffPanel(f)}</div></section>`;
}
function stashView(){
 const item=stashes[ui.stash],files=real&&item?stashFiles(item):item?.files||[],f=files.find(f=>fileKey(f)===ui.path)||files[0];if(!files.pending)ui.path=f?fileKey(f):null;
 return `<section class="pageBody stashPage"><div class="pageBar"><h2>储藏 Stash</h2>${tiny(stashes.length)}<span class="spacer"></span>${btn('save',icon('Plus')+'新建储藏','primary','',!work.length?'disabled':'')}</div>
 ${!item?empty('Archive','还没有储藏',btn('page:work','查看工作区','outline')):`<div class="stashList">${stashes.map((s,i)=>btn('stash:'+i,`<span class="sha">stash@{${i}}</span><b class="truncate">${h(s.msg)}</b><span class="spacer"></span><span class="sub">${icon('GitBranch',14)}${h(s.base)}</span><small>${h(s.when)}</small>`,'stashRow '+(ui.stash===i?'selected':''))).join('')}</div>
  <div class="stashTools">${btn('apply','应用 Apply','outline')}${btn('pop','弹出 Pop','outline')}${btn('drop','删除 Drop','dangerText')}<span class="spacer"></span></div>
  <div class="detailBody">${filePane(files)}${files.reason?empty('FileDiff',files.reason):diffPanel(f)}</div>`}
  </section>`;
}
let inspectorTimer;
function render(){
 clearTimeout(inspectorTimer);
 if(real){if(!snapshot)return;repairView()}
 displayedFile=null;
 const previous=real&&graphWindow?{model:graphWindow}:null;
 graphWindow=null;fileWindows=[];
 const sidebar=$('.leftScroll')?.scrollTop||0;
 rememberScroll();
 if(ui.page!=='graph'||!work.length)ui.live=false;
 const active=document.activeElement?.dataset?.do;
 const previousPage=root.dataset.page;root.dataset.page=ui.page;
 const cls=[ui.side?'hideSide':'',ui.drawer?'drawer':'',ui.shown?'showDetail':'',ui.expanded?'expanded':'',
    ui.smallDetail?'smallDetail':'',ui.focusCode?'focusCode':'',ui.page].join(' ');

 root.className=cls;
 root.style.setProperty('--rh',ui.rowHeight+'px');
 writeHTML(root,header()+sideNav()+(ui.drawer?'<div class="curtain" data-do="sidebar"></div>':'')+`<main>${slimNav()}${ui.page==='graph'?history(previous)+(ui.shown&&(!compact()||ui.smallDetail)?detail():''):ui.page==='work'?workView():stashView()}</main>`+footer());
 if(previous?.box)reuseGraph(previous.box);
 if($('.leftScroll'))$('.leftScroll').scrollTop=sidebar;
 setHeight();bindPatch();restoreScroll();bindHistory();bindFiles();
 if(typeof graphConnection!=='undefined')graphConnection.bindList?.($('#log'));
 if(typeof graphConnection==='undefined')document.title=names[ui.page]+' · Git Graph for DeepSeek Harness';
 if(active&&ui.page===previousPage&&!active.startsWith('select:')&&!active.startsWith('file:'))root.querySelector('[data-do="'+CSS.escape(active)+'"]')?.focus({preventScroll:true});
}


// The Git reply changes only the inspector. Keep the mounted graph, sidebar,
// search selection, and their scroll handlers alive while filling in the files.
// On a row click, avoid replacing a working inspector twice for a fast
// read. Disable the old controls immediately. Only the still-current read
// may replace them. getFiles notifies redrawDetails on success or failure.
function selectDetails(){
 clearTimeout(inspectorTimer);
 const panel=$('.inspector'), c=findCommit(ui.selection);
 if(!panel||!c||typeof graphConnection==='undefined')return redrawDetails();
 const from=ui.base||c.parents[0];
 const files=changedFiles(from,c.id);
 if(!files.ready)return redrawDetails();
 displayedFile=null;
 panel.inert=true;
 panel.setAttribute('aria-busy','true');
 syncArrows();
 inspectorTimer=setTimeout(()=>{
   if(!panel.isConnected||!files.pending||ui.page!=='graph'||ui.live||ui.selection!==c.id||
      (ui.base||c.parents[0])!==from)return;
   redrawDetails();
 },65);
}
function redrawDetails(){
 clearTimeout(inspectorTimer);
 const panel=$('.inspector');
 if(!panel||!ui.shown||ui.live||ui.page!=='graph')return;
 rememberScroll();
 displayedFile=null;
 fileWindows=[];
 replaceHTML(panel,detail());
 bindPatch();restoreScroll();bindFiles();
}

// Swapping a patch must not tear down the graph, the commit form or the file list.
// Changing layout preserves the header, focus and file actions.
function changePatchLayout(){
 const box=$('.patchBody');
 if(!box||!displayedFile)return;
 rememberScroll(box);
 for(const b of $$('.diffTitle .toggle button')){
   b.classList.toggle('pressed',ui.split===(b.dataset.do==='split'));
 }
 writeHTML(box,codeView(displayedFile,box.querySelector('.codearea')));
 bindPatch();restoreScroll(box);
}
function redrawPatch(f){
 if(!f||displayedFile!==f||!$('.diff'))return;
 rememberScroll();
 replaceHTML($('.diff'),diffPanel(f));
 bindPatch();restoreScroll();
}
function switchFile(key){
 const files=editing()?work:ui.page==='stash'?(real?stashFiles(stashes[ui.stash]):stashes[ui.stash].files):changedFiles(ui.base||findCommit(ui.selection)?.parents[0],ui.selection);
 const f=files.find(file=>fileKey(file)===key);
 if(!f||compact()||!$('.diff'))return false;
 const previous=$('.file.picked'),next=root.querySelector('[data-do="file:'+CSS.escape(key)+'"]');
 if(!next)return false;
 previous?.classList.remove('picked');
 previous?.querySelector('.fileBtn').setAttribute('aria-pressed','false');
 next.parentElement.classList.add('picked');
 next.setAttribute('aria-pressed','true');
 displayedFile=f;
 redrawPatch(f);
 return true;
}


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

// The host checks the same token again under the repository write lock.
async function execute(action, params = {}, destination = 'stay') {
  if (busy) return '操作正在进行中。';
  const inside = dialog.open;
  const token = snapshot.token;
  const shelve = inside && !!$('#shelve')?.checked;
  const was = work.find((f) => f.key === ui.path);
  if (destination !== 'stay') checkpoint();
  setBusy(true);
  try {
    const steps = await call(action, { ...params, shelve, token });
    if (action === 'commit') ui.draft = '';
    if (['stage', 'unstage', 'resolve'].includes(action)) {
      for (const key of ['other', 'staged', 'untracked']) ui.closed.delete(key);
      if (was && (params.path === was.path || params.group))
        ui.path = (action === 'unstage' ? 'f:' : 'i:') + encodeURIComponent(was.path);
    }
    try {
      await reload(destination === 'head');
      if (destination === 'stash') {
        ui.stash = 0;
        openPage('stash');
      }
      if (destination === 'work') openPage('work');
      notify(steps.join(' · '));
    } catch (e) {
      stale = true;
      notify('操作已执行，请重新刷新。' + e.message);
    }
  } catch (e) {
    let changed = false;
    try {
      if ((await call('check')) !== token) {
        await reload();
        changed = true;
      }
    } catch {
      stale = true;
    }
    if (inside && !changed) return e.message;
    dialog.close();
    modal(
      '操作未完成',
      'GitBranch',
      '<p class="error">' +
        h(e.message) +
        '</p>' +
        (changed ? note('已重新读取仓库。请核对当前分支与工作区，再决定下一步。') : ''),
    );
    return ' ';
  } finally {
    setBusy(false);
  }
}
const protect = () =>
  work.length
    ? note('工作区有 ' + work.length + ' 项更改。切换前可以先储藏，之后手动恢复。') +
      check('shelve', '先储藏全部更改，包含未跟踪文件')
    : '';
const guarded = () => (work.length && !$('#shelve')?.checked ? '请先选择储藏更改，或返回工作区提交。' : '');
function saveDialog() {
  modal(
    '储藏工作区更改',
    'Archive',
    field('stashName', '储藏说明', '', '可选，默认使用当前分支名') +
      check('include', '包含未跟踪文件', true) +
      check('keep', '保留工作区里的已暂存更改') +
      note('储藏会记录暂存区和工作区的内容。选择保留时，已暂存的内容仍可继续提交。'),
    '创建储藏',
    () =>
      execute(
        'save',
        {
          message: $('#stashName').value.trim() || 'WIP on ' + branch,
          include: $('#include').checked,
          keep: $('#keep').checked,
        },
        'stash',
      ),
  );
}
function stashAction(action) {
  const index = ui.stash,
    s = stashes[index],
    drop = action === 'drop';
  const title = { apply: '应用储藏', pop: '弹出储藏', drop: '删除储藏' }[action];
  const desc = {
    apply: '恢复到 ' + branch + '，保留储藏记录。',
    pop: '恢复到 ' + branch + '，成功后移除记录。',
    drop: '删除后无法从此列表恢复其中的更改。',
  }[action];
  modal(
    title,
    drop ? 'Trash2' : 'ArchiveRestore',
    pair('stash@{' + index + '}', s.msg) +
      pair('对象 ID', short(s.id)) +
      note(desc) +
      (!drop ? check('restore', '恢复原暂存状态') : ''),
    title,
    () => execute(action, { index, id: s.id, restore: !!$('#restore')?.checked }, drop ? 'stash' : 'work'),
    drop,
  );
}
function commitEdits(message) {
  return execute('commit', { message }, 'head');
}
function commit() {
  const staged = work.filter((f) => f.staged);
  if (!ui.draft.trim() || !staged.length) return;
  modal(
    '提交已暂存更改',
    'GitCommitHorizontal',
    pair('提交到', branch) +
      pair('提交信息', ui.draft.trim()) +
      plan(staged.map((f) => f.path)) +
      note('其余 ' + (work.length - staged.length) + ' 项更改保留在工作区。'),
    '确认提交',
    () => commitEdits(ui.draft.trim()),
  );
}
function createRef(kind, id) {
  if (!id) return notify('请先创建首次提交。');
  const tag = kind === 'tag',
    label = tag ? '标签' : '分支';
  modal(
    '新建' + label,
    tag ? 'Tag' : 'GitBranch',
    pair('基于提交', short(id)) +
      field('name', label + '名称', '', tag ? 'v1.0.0' : 'feature/new-page') +
      (!tag ? check('checkout', '创建后切换到新分支') + '<div id="branchGuard"></div>' : ''),
    '创建' + label,
    () => {
      const name = $('#name').value.trim(),
        checkout = !tag && $('#checkout').checked;
      if (checkout && guarded()) return guarded();
      return execute(kind, { name, id, checkout }, checkout ? 'head' : 'stay');
    },
  );
  if (!tag)
    $('#checkout').onchange = () => writeHTML($('#branchGuard'), $('#checkout').checked ? protect() : '');
}
function checkout(name) {
  if (name === branch) {
    home();
    return;
  }
  modal(
    '切换分支',
    'GitBranch',
    pair('当前分支', branch) + pair('切换至', name) + protect(),
    '切换分支',
    () => guarded() || execute('checkout', { name }, 'head'),
  );
}
function transplant(action, id) {
  const pick = action === 'pick',
    c = findCommit(id),
    title = pick ? '拣选提交' : '还原提交';
  modal(
    title,
    pick ? 'GitFork' : 'Undo2',
    pair('来源', short(id)) +
      pair('提交', c.msg) +
      pair('目标分支', branch) +
      note(pick ? '将改动作为一条新提交应用到当前分支。' : '将创建一条新提交撤销该改动，保留原提交。') +
      protect(),
    title,
    () => guarded() || execute(action, { id }, 'head'),
  );
}
function mergeDialog(name) {
  modal(
    '合并分支',
    'GitMerge',
    pair('来源', name) + pair('合入', branch) + note('有新提交时创建合并提交，保留两个分支。') + protect(),
    '确认合并',
    () => guarded() || execute('merge', { name }, 'head'),
  );
}
function operationDialog() {
  const op = snapshot.operation,
    files = work.filter((f) => f.conflict);
  const canProceed = op && op !== 'rebase';
  modal(
    '处理当前操作',
    'GitMerge',
    pair('操作', op || '文件冲突') +
      pair('当前分支', branch) +
      (files.length
        ? plan(files.map((f) => f.path)) + note('在编辑器中解决冲突并保存，刷新后在工作区逐个标记已解决。')
        : note('没有剩余冲突，请确认所有已暂存的修改。')) +
      (op === 'rebase' ? note('请在原工具完成或中止变基。') : '') +
      btn('inspectWork', '查看工作区', 'outline') +
      (canProceed ? btn('cancelOp', '中止当前操作…', 'dangerText') : ''),
    canProceed && !files.length ? '继续 ' + op : '',
    () => execute('continue', {}, 'head'),
  );
}
const flows = {
  feature: ['功能开发', 'GitBranch', 'quick-filter'],
  release: ['版本发布', 'Rocket', '2.5.0'],
  hotfix: ['紧急修复', 'Bug', '2.4.1'],
};
function flowMenu(at) {
  const type = branch.split('/')[0];
  popup(at, 'Git Flow', [
    branch.includes('/') && Object.hasOwn(flows, type) && ['finish:' + type, '完成 ' + branch, 'GitMerge'],
    ...Object.entries(flows).map(([key, [label, glyph]]) => ['start:' + key, label + ' · ' + key, glyph]),
    '-',
    ['flowRules', '配置分支规则', 'Settings2'],
  ]);
}
function flowRules() {
  const choices = Object.keys(branches).map((n) => [n, n]);
  const select = (id, label, value) => selectBox(id, label, [['', '请选择分支'], ...choices], value);
  modal(
    'Git Flow 分支规则',
    'Workflow',
    select('production', '生产分支', production) +
      select('dev', '开发分支', dev) +
      plan([
        'feature 从开发分支创建，完成后合入开发分支。',
        'release 从开发分支创建，完成后合入生产分支、打标签，再合回开发分支。',
        'hotfix 从生产分支创建，完成步骤与 release 相同。',
      ]) +
      note('需要两个不同的本地分支。选择在此标签页按仓库保留。'),
    '保存',
    () => {
      const p = $('#production').value,
        d = $('#dev').value;
      if (!p || !d || p === d) return '请选择两个不同的本地分支。缺少分支时请先在图谱中新建。';
      production = p;
      dev = d;
      prefs.set(repoKey(), { production, dev });
      notify('分支规则已保存');
    },
  );
}
function flowStart(type) {
  if (!branches[dev] || !branches[production]) return flowRules();
  const [label, glyph, example] = flows[type],
    base = type === 'hotfix' ? production : dev;
  modal(
    '开始' + label,
    glyph,
    field(
      'suffix',
      type === 'feature' ? '功能名称' : type === 'release' ? '版本号' : '修复名称',
      '',
      example,
    ) +
      '<div id="steps"></div>' +
      protect(),
    '创建并切换',
    () => {
      const suffix = $('#suffix').value.trim();
      if (!suffix) return '请输入分支名称。';
      return guarded() || execute('start', { type, dev, production, name: type + '/' + suffix }, 'head');
    },
  );
  const preview = () =>
    writeHTML(
      $('#steps'),
      plan([
        '从 ' + base + ' · ' + short(branches[base]) + ' 创建分支',
        '切换到 ' + type + '/' + ($('#suffix').value.trim() || '…'),
      ]),
    );
  $('#suffix').oninput = preview;
  preview();
}
function finish(type) {
  if (!branches[dev] || !branches[production]) return flowRules();
  const versioned = type !== 'feature',
    suffix = branch.split('/').slice(1).join('/');
  const tag = /^v?\d+\.\d+\.\d+/.test(suffix) ? 'v' + suffix.replace(/^v/, '') : '';
  modal(
    '完成' + flows[type][0],
    'GitMerge',
    pair('来源分支', branch) +
      (versioned ? field('version', '发布标签', tag, 'v1.0.0') : '') +
      '<div id="steps"></div>' +
      protect() +
      note('保留来源分支，不自动推送。发生冲突时停止，已完成的步骤仍然保留。'),
    '确认完成',
    () => {
      const version = $('#version')?.value.trim();
      if (versioned && !version) return '请填写版本标签。';
      return guarded() || execute('finish', { type, dev, production, version }, 'head');
    },
  );
  const preview = () =>
    writeHTML(
      $('#steps'),
      plan([
        ...(versioned
          ? ['合入 ' + production, '在 ' + production + ' 创建标签 ' + ($('#version').value.trim() || '…')]
          : []),
        '合入 ' + dev,
        '切换到 ' + dev,
      ]),
    );
  if (versioned) $('#version').oninput = preview;
  preview();
}
function remoteAction(action) {
  const push = action === 'push',
    known = !!remote[branch];
  modal(
    push ? '推送分支' : '拉取分支',
    push ? 'ArrowUp' : 'ArrowDown',
    pair('本地分支', branch) +
      pair('远程分支', 'origin/' + branch) +
      note(
        push
          ? known
            ? '按最近获取的记录，领先 ' +
              snapshot.ahead +
              ' 条，落后 ' +
              snapshot.behind +
              ' 条。仅常规推送。'
            : '推送同名分支并设置上游。'
          : '仅允许快进更新，分叉时停止。',
      ) +
      (push ? '' : protect()),
    push ? '确认推送' : '确认拉取',
    () => (!push && guarded()) || execute(action, {}, push ? 'stay' : 'head'),
  );
}
function commandAction(a, key, at) {
  switch (a) {
    case 'track': {
      const id = remote[key];
      if (!id || Object.hasOwn(branches, key)) return true;
      modal(
        '创建跟踪分支并切换',
        'GitBranch',
        pair('当前分支', branch) +
          pair('远程分支', 'origin/' + key) +
          pair('新建本地分支', key) +
          note('从最近获取的 ' + short(id) + ' 创建分支并设置上游。不会自动拉取或推送。') +
          protect(),
        '创建并切换',
        () => guarded() || execute('track', { name: key, id }, 'head'),
      );
      break;
    }
    case 'repo':
      chooseWorkspace(at);
      break;
    case 'workspace':
      switchRepository({id:key,folder:''});
      break;
    case 'older':
      limit = Math.min(limit + 200, 3000);
      refresh();
      break;
    case 'refresh':
      refresh();
      break;
    case 'fetch':
      execute('fetch');
      break;
    case 'operation':
      operationDialog();
      break;
    case 'inspectWork':
      dialog.close();
      changePage('work');
      break;
    case 'cancelOp':
      modal(
        '中止 ' + snapshot.operation,
        'Undo2',
        note('放弃当前操作中的冲突解决进度。之前完成的合并与标签仍会保留。'),
        '中止当前操作',
        () => execute('abort', {}, 'head'),
        true,
      );
      break;
    case 'stage': {
      const f = work[+key];
      if (f.conflict)
        modal(
          '标记冲突已解决',
          'GitMerge',
          pair('文件', f.path) + note('请确认已在编辑器中处理并保存所有冲突。本操作会暂存当前文件。'),
          '标记已解决',
          () => execute('resolve', { path: f.path }),
        );
      else execute(f.staged ? 'unstage' : 'stage', { path: f.path });
      break;
    }
    case 'all':
      execute(key === 'staged' ? 'unstage' : 'stage', { group: key });
      break;
    case 'compare':
      if (commits.length > 1) return false;
      notify('至少需要两次提交才能比较。');
      break;
    case 'filter':
    case 'vs':
      if (!key || findCommit(a === 'filter' ? refId(key) : key)) return false;
      jumpToRef(a, key);
      break;
    default:
      return false;
  }
  return true;
}

const dialog=$('#dialog'),menu=$('#menu'),root=$('#app');
const inPane=typeof graphConnection!=='undefined';
const isNativeMenu=!inPane&&'popover' in HTMLElement.prototype;
if(inPane)menu.removeAttribute('popover');
function panelRect(el){
 const rect=el.getBoundingClientRect();
 if(!inPane)return rect;
 const origin=document.body.getBoundingClientRect();
 return {left:rect.left-origin.left,top:rect.top-origin.top,bottom:rect.bottom-origin.top,width:rect.width};
}
function menuPoint(e){
 const origin=inPane?document.body.getBoundingClientRect():{left:0,top:0};
 return {x:e.clientX-origin.left,y:e.clientY-origin.top};
}
if(!isNativeMenu)menu.hidden=true;
let timeout,tipTimer,anchor,menuOpen=false;
const hintBox=document.createElement('div');
hintBox.id='tooltip';hintBox.hidden=true;document.body.append(hintBox);
function hideTip(){clearTimeout(tipTimer);hintBox.hidden=true}
function tip(e){
 const el=e.target.closest('[data-tip]');
 hideTip();
 if(!el||dialog.open||menuOpen)return;
 tipTimer=setTimeout(()=>{
   if(!el.isConnected)return;
   const rect=panelRect(el);
   hintBox.textContent=el.dataset.tip;hintBox.hidden=false;
   hintBox.style.left=Math.max(5,Math.min(innerWidth-hintBox.offsetWidth-5,rect.left+(rect.width-hintBox.offsetWidth)/2))+'px';
   hintBox.style.top=(rect.bottom+36>innerHeight?rect.top-hintBox.offsetHeight-5:rect.bottom+5)+'px';
 },500);
}
document.addEventListener('pointerover',tip);
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))tip(e)});
for(const e of ['pointerout','focusout','pointerdown','scroll'])document.addEventListener(e,hideTip,true);
function notify(message){
 clearTimeout(timeout);$('#toast').textContent=message;
 timeout=setTimeout(()=>$('#toast').textContent='',2500);
}
function closeMenu(){
 if(!menuOpen)return;
 if(isNativeMenu)menu.hidePopover();else menu.hidden=true;
 menuOpen=false;anchor=null;menu.replaceChildren();
}
menu.addEventListener('toggle',e=>{menuOpen=e.newState==='open'});
function popup(at,title,items,point){
 closeMenu();anchor=at;
 writeHTML(menu,(title?`<div class="menuLabel">${h(title)}</div>`:'')+items.filter(Boolean).map(item=>{
   if(item==='-')return '<hr>';
   const [a,s,glyph,checked,cls]=item;
   return btn(a,(glyph?icon(glyph,15):'')+`<span class="truncate">${h(s)}</span>`+(checked?'<span class="spacer"></span>'+icon('Check',14):''),cls||'');
 }).join(''));
 if(isNativeMenu)menu.showPopover();else menu.hidden=false;
 menuOpen=true;
 const r=panelRect(at),w=menu.offsetWidth,t=menu.offsetHeight;
 let x=point?.x??r.left,y=point?.y??(r.bottom+5);
 if(y+t>innerHeight-6)y=(point?.y??r.top)-5-t;
 menu.style.left=Math.max(6,Math.min(x,innerWidth-6-w))+'px';menu.style.top=Math.max(6,y)+'px';
 menu.querySelector('button')?.focus();
}
// A closed comparison dialog can otherwise keep two lists of 3000 options and their closures.
dialog.addEventListener('close',()=>{if(!dialog.open){dialog.replaceChildren();if(inPane)root.inert=false}});
function modal(title,glyph,body,ok='',submit=null,destructive=false){
 closeMenu();hideTip();
 writeHTML(dialog,`<div class="modalContent">
   <div class="modalHead">${icon(glyph,20)}<h1 id="modal-title">${h(title)}</h1><span class="spacer"></span>${ib('dismiss','X','关闭窗口')}</div>
   <div class="modalBody">${body}<div id="error" role="alert"></div></div>
   <div class="modalFoot"><small>${h(dialogCaption())}</small>
    <button type="button" class="outline" data-do="dismiss" value="cancel" ${destructive&&!real?'autofocus':''}>${ok?'取消':'关闭'}</button>
    ${ok?`<button type="button" class="${destructive?'destructive':'primary'}" value="ok" id="ok">${h(ok)}</button>`:''}
   </div></div>`);
 if(ok&&submit)$('#ok').addEventListener('click',async()=>{
   if(real&&busy)return;
   const result=submit();
   const message=result instanceof Promise?await result:result;
   if(message){$('#error').className='error';$('#error').textContent=message;return}
   dialog.close();
 });
 if(!dialog.open){
   if(inPane){root.inert=true;dialog.show()}
   else dialog.showModal();
 }
}
const field=(name,label,value='',placeholder='')=>`<div class="field"><label for="${name}">${h(label)}</label><input id="${name}" value="${h(value)}" placeholder="${h(placeholder)}" maxlength="90" ${real?'':'autofocus'}></div>`;
const check=(id,label,on=false)=>`<label class="checkRow" for="${id}"><input id="${id}" type="checkbox" ${on?'checked':''}>${h(label)}</label>`;
const selectBox=(id,label,items,value)=>`<div class="field"><label for="${id}">${h(label)}</label><select id="${id}">${items.map(([key,name])=>`<option value="${h(key)}" ${value===key?'selected':''}>${h(name)}</option>`).join('')}</select></div>`;
const note=s=>`<div class="note">${h(s)}</div>`;
const plan=steps=>`<div class="plan">${steps.map((s,i)=>`<div class="step"><i>${i+1}</i><span>${h(s)}</span></div>`).join('')}</div>`;
const pair=(a,b)=>`<div class="pair"><span>${h(a)}</span><strong>${h(b)}</strong></div>`;
// Keep navigation, file and code scroll positions independent of transient dialogs.
const trail=[],forward=[],lastView={},scrolls=new Map();
const viewFields=['page','selection','base','ref','author','query','live','path','shown','expanded','smallDetail','focusCode','stash'];
let displayed=null;
const view=()=>({...Object.fromEntries(viewFields.map(k=>[k,ui[k]])),...(real?{stashId:stashes[ui.stash]?.id,authorName:people[ui.author]?.[0]}:{})});
function scrollAreas(v){
 const scope=v.page==='graph'?(v.live?'work':'commit/'+v.selection+'/'+v.base):v.page==='stash'?'stash/'+(v.stashId||v.stash):'work';
 const fileKey=scope+'/'+v.path;
 return [['#log','log/'+v.ref+'/'+v.author+'/'+v.query],['.fileScroll','files/'+scope],['.codearea','code/'+fileKey],['.split .half:first-child','left/'+fileKey],['.split .half:last-child','right/'+fileKey],['.codearea:not(.split) .half','unified/'+fileKey],['.stashList','stashList']];
}
// CSS can hide a pane before resize fires. Keep the last stable viewport across breakpoints.
function storePosition(el,sel,key){
 if(sel==='.fileScroll'&&el.hasAttribute('data-pending'))return;
 const code=sel==='.codearea';
 scrolls.set(key,[el.scrollLeft,el.scrollTop,code?el.anchor:null,code?el.lineOffset||0:0]);
 if(scrolls.size>600)scrolls.delete(scrolls.keys().next().value);
}
function rememberScroll(scope=document){
 if(!displayed)return;
 for(const [sel,key] of scrollAreas(displayed)){
   const el=scope.querySelector(sel);if(!el?.clientHeight)continue;
   storePosition(el,sel,key);
 }
}
function restoreScroll(scope=document){
 displayed=view();
 for(const [sel,key] of scrollAreas(displayed)){
   const el=scope.querySelector(sel);if(!el||!el.clientHeight)continue;
   const [x,y,anchor,offset]=scrolls.get(key)||[0,0];
   if(el.restoreLine){
     if(anchor!=null||y||el.scrollTop)el.restoreLine(anchor,y,offset);
   }else if(el.scrollTop!==y)el.scrollTop=y;
   if(el.scrollLeft!==x)el.scrollLeft=x;
   el.onscrollend=()=>{if(el.isConnected&&el.clientHeight)storePosition(el,sel,key)};
 }
 if(scope===document)syncArrows();
}
function syncArrows(){
 for(const [a,items] of [['previous',trail],['next',forward]]){const b=$('[data-do="'+a+'"]');if(b)b.disabled=!items.length}
}
function checkpoint(){
 const v=view();lastView[v.page]=v;
 if(JSON.stringify(trail.at(-1))!==JSON.stringify(v))trail.push(v);
 if(trail.length>80)trail.shift();
 forward.length=0;
}
function restoreView(v){
 Object.assign(ui,v,{drawer:false});
 if(real&&v.stashId)ui.stash=Math.max(0,stashes.findIndex(s=>s.id===v.stashId));
 if(real&&v.authorName)ui.author=String(people.findIndex(p=>p[0]===v.authorName));
 if(!stashes[ui.stash])ui.stash=0;
 if(!work.length&&ui.live){ui.live=false;ui.focusCode=false;ui.expanded=false}
 if(!compact())ui.smallDetail=false;
 if(real)repairView();
 if(ui.focusCode&&compact())ui.smallDetail=true;
 if(ui.page!=='graph'&&!(ui.page==='work'?work.length:stashes.length)){ui.focusCode=false;ui.smallDetail=false}
 render();
}
function moveThroughHistory(back){
 const stack=back?trail:forward;
 if(!stack.length)return;
 const from=view();lastView[from.page]=from;(back?forward:trail).push(from);restoreView(stack.pop());
}
function changePage(page){
 if(page===ui.page&&!ui.focusCode&&!ui.smallDetail){ui.drawer=false;render();return}
 checkpoint();
 if(lastView[page])restoreView(lastView[page]);else openPage(page);
}
function clearFilter(){ui.ref='';ui.author='';ui.query=''}
function openPage(page){
 Object.assign(ui,{page,live:false,drawer:false,expanded:false,smallDetail:false,focusCode:false,path:null});
 if(page==='graph'){clearFilter();ui.shown=true;ui.base=null;ui.selection=current().id}
 render();if($('#log'))$('#log').scrollTop=0;
}
function focusRow(){
 const log=$('#log'),i=graphWindow?.positions.get(ui.selection);
 if(!log?.clientHeight||i==null)return;
 const y=(i+(log.querySelector('.pending')?1:0))*ui.rowHeight;
 if(y<log.scrollTop)log.scrollTop=y;
 else if(y+ui.rowHeight>log.scrollTop+log.clientHeight)log.scrollTop=y+ui.rowHeight-log.clientHeight;
 log.reframe?.();
}
function choose(id,base=null,fromRow=false){
 // An ordinary row click changes selection and inspector only. Keep the
 // existing scroller, graph geometry, focused row and sidebar mounted.
 const box=fromRow&&real&&ui.shown&&!ui.live&&!ui.focusCode&&!compact()&&
   !root.classList.contains('drawer')&&$('.inspector')&&$('.historyList');
 const same=id===ui.selection&&ui.base===base&&!ui.live;
 const remembered=trail.slice().reverse().find(v=>v.page==='graph'&&!v.live&&v.selection===id&&v.base===base);
 Object.assign(ui,{selection:id,live:false,base:base===id?null:base,path:same?ui.path:remembered?.path,shown:true,smallDetail:compact(),focusCode:false,drawer:false});
 if(box){
   markSelection(box);
   selectDetails();
 }else render();
 focusRow();
}
function home(){
 openPage('graph');
 if(compact())return;
 focusRow();
}
function filter(ref){
 const chosen=ui.ref===ref?'':ref;
 clearFilter();Object.assign(ui,{page:'graph',live:false,ref:chosen,drawer:false,smallDetail:false,expanded:false,focusCode:false,base:null,shown:true,selection:refId(chosen)||current().id,path:null});
 render();$('#log').scrollTop=0;
}
function updateSearch(){
 ui.live=false;
 const list=visibleHistory();
 if(!list.some(c=>c.id===ui.selection)){
  if(list.length){ui.selection=list[0].id;ui.path=null;ui.shown=true}
  else ui.shown=false;
  ui.base=null;
 }
 ui.smallDetail=false;ui.expanded=false;ui.focusCode=false;
 render();$('#log').scrollTop=0;
}
function comparison(id=ui.selection){
 const options=commits.map(c=>[c.id,short(c.id)+'  ·  '+c.msg]);
 const fallback=findCommit(id)?.parents?.[0]||commits.find(c=>c.id!==id)?.id||commits[0].id;
 modal('比较两次提交','GitPullRequest',selectBox('from','基准提交',options,ui.base||fallback)+selectBox('to','目标提交',options,id)+note('查看从基准提交到目标提交的差异，可在结果中交换方向。'),'查看差异',()=>{
  const a=$('#from').value,b=$('#to').value;
  if(a===b)return '请选择两次不同的提交';
  checkpoint();clearFilter();ui.page='graph';choose(b,a);
 });
}
function contextMenu(at,id,point){
 const c=findCommit(id);
 popup(at,short(id)+' · '+people[c.who][0]+' · '+c.when,[
  ['single:'+id,'查看提交详情','GitCommitHorizontal'],['compare:'+id,'比较提交…','GitPullRequest'],
  ['copy:'+id,'复制哈希','Copy'],['copyMsg:'+id,'复制提交信息','Clipboard'],'-',
  ['new:'+id,'从这里新建分支…','GitBranch'],['tag:'+id,'添加标签…','Tag'],
  c.parents.length===1&&['pick:'+id,'拣选 Cherry-pick…','GitFork'],
  c.parents.length===1&&['revert:'+id,'还原 Revert…','Undo2']
 ],point);
}
function refMenu(at,name,point){
 const local=Object.hasOwn(branches,name),id=refId(name);
 popup(at,name,[
   ['filter:'+name,ui.ref===name?'清除筛选':'查看历史','GitGraph'],
   local&&branch!==name&&['checkout:'+name,'切换到此分支…','GitBranch'],
   real&&name.startsWith('origin/')&&!Object.hasOwn(branches,name.slice(7))&&['track:'+name.slice(7),'创建跟踪分支并切换…','Cloud'],
   local&&branch!==name&&['merge:'+name,'合入当前分支…','GitMerge'],
   id!==current().id&&['vs:'+id,'与当前分支比较','GitPullRequest'],
   ['new:'+id,'从这里新建分支…','Plus'],['copy:'+name.replace(/^tag\//,''),'复制名称','Copy']
 ],point);
}
function setHeight(){
 const history=$('.history');
 if(!history||!ui.shown||compact()||ui.expanded||ui.focusCode||root.dataset.resized)return;
 const available=$('main').clientHeight-($('.slimNav')?.offsetHeight||0)-$('search').offsetHeight-$('.columns').offsetHeight;
 const rows=Math.max(2,Math.round((available-Math.max(265,innerHeight*.35))/ui.rowHeight));
 root.style.setProperty('--detail',(available-rows*ui.rowHeight)+'px');
}
function setDensity(){
 ui.rowHeight=innerWidth<=425?48:ui.dense?32:38;
}
function toggleTheme(){
 const dark=document.documentElement.dataset.theme==='dark';
 document.documentElement.dataset.theme=dark?'light':'dark';render();
}
function settings(){
 modal('偏好设置','Settings',selectBox('theme','外观',[['light','浅色'],['dark','深色']],document.documentElement.dataset.theme||'light')+
  selectBox('density','图谱行距',[['normal','标准'],['tight','紧凑']],ui.dense?'tight':'normal')+check('two','默认并排比较',ui.split)+note('偏好设置在当前标签页生效。窄栏优先显示统一差异。'),'保存',()=>{
    document.documentElement.dataset.theme=$('#theme').value;
    ui.dense=$('#density').value==='tight';setDensity();ui.split=$('#two').checked;render();notify('偏好已更新');
 });
}
function refsMenu(at){
 popup(at,'筛选历史 · 不切换分支',[['filter:','全部分支','GitGraph',!ui.ref],'-',
 ...Object.keys(branches).map(n=>['filter:'+n,n,'GitBranch',ui.ref===n]),
 ...Object.keys(remote).map(n=>['filter:origin/'+n,'origin/'+n,'Cloud',ui.ref==='origin/'+n]),
 ...Object.keys(tags).map(n=>['filter:tag/'+n,n,'Tag',ui.ref==='tag/'+n])
 ]);
}
async function copyValue(value){
 try{if(real)await call('copyText',{value});else await navigator.clipboard.writeText(value);notify('已复制到剪贴板')}
 catch{modal('复制内容','Copy',field('content','可手动复制',value));$('#content').select()}
}
function perform(el){
 if(real&&busy)return;
 const [a,...rest]=el.dataset.do.split(':'),key=rest.join(':');
 const at=menu.contains(el)?anchor:el;
 if(menuOpen)closeMenu();
 if(commandAction(a,key,at))return;
 if(ui.drawer&&a!=='sidebar'&&a!=='fold'&&a!=='refMenu')ui.drawer=false;
 switch(a){
 case 'dismiss':dialog.close();return;
 case 'sidebar':if(innerWidth<=1020)ui.drawer=!ui.drawer;else ui.side=!ui.side;break;
 case 'previous':case 'next':moveThroughHistory(a==='previous');return;
 case 'page':changePage(key);return;
 case 'working':checkpoint();Object.assign(ui,{live:true,shown:true,base:null,smallDetail:compact(),focusCode:false,path:lastView.work?.path});break;
 case 'quickCommit':{
  const staged=work.filter(f=>f.staged);
  modal('提交已暂存更改','GitCommitHorizontal',pair('提交到',branch)+plan(staged.map(f=>f.path))+field('quick','提交信息',ui.draft,'概括本次改动…')+note('其余 '+(work.length-staged.length)+' 个更改保留在工作区。'),'确认提交',()=>{
    const text=$('#quick').value.trim();if(!text)return '请填写提交信息。';
    return commitEdits(text,staged);
  });$('#quick').addEventListener('input',e=>ui.draft=e.target.value);return;
 }
 case 'fold':if(ui.closed.has(key))ui.closed.delete(key);else ui.closed.add(key);break;
 case 'theme':toggleTheme();return;
 case 'settings':settings();return;
 case 'switch':popup(at,'切换分支',[...Object.keys(branches).map(n=>['checkout:'+n,n,'GitBranch',n===branch]),
  ...(real?Object.keys(remote).filter(n=>!Object.hasOwn(branches,n)).map(n=>['track:'+n,'origin/'+n,'Cloud']):[]),
  '-',['new','新建分支…','Plus']]);return;
 case 'more':popup(at,'仓库操作',[['page:graph','提交图谱','GitGraph'],['page:work','工作区 · '+work.length,'FileDiff'],['page:stash','储藏 · '+stashes.length,'Archive'],'-',
 ['fetch','获取 Fetch','CloudDownload'],['pull','拉取 Pull','ArrowDown'],['push','推送 Push','ArrowUp'],['refresh','刷新','RefreshCw'],'-',
 ['settings','偏好设置','Settings']]);return;
 case 'push':case 'pull':remoteAction(a);return;
 case 'flow':flowMenu(at);return;
 case 'flowRules':flowRules();return;
 case 'start':flowStart(key);return;
 case 'finish':finish(key);return;
 case 'filter':checkpoint();filter(key);return;
 case 'refMenu':refMenu(at,key);return;
 case 'refs':refsMenu(at);return;
 case 'authors':popup(at,'筛选作者',[['author:','全部作者','Users',ui.author===''],...people.map((p,i)=>['author:'+i,p[0],'UserRound',ui.author===String(i)])]);return;
 case 'author':checkpoint();ui.author=key;updateSearch();return;
 case 'home':checkpoint();home();return;
 case 'select':checkpoint();choose(key,null,true);return;
 case 'single':checkpoint();choose(key||ui.selection);return;
 case 'swap':checkpoint();choose(ui.base,ui.selection);return;
 case 'context':contextMenu(at,key);return;
 case 'compare':comparison(key||ui.selection);return;
 case 'vs':checkpoint();clearFilter();ui.page='graph';choose(key,current().id);return;
 case 'copy':case 'copyMsg':copyValue(a==='copy'?key:findCommit(key).msg);return;
 case 'new':case 'tag':createRef(a,key||current().id);return;
 case 'checkout':checkout(key);return;
 case 'merge':mergeDialog(key);return;
 case 'pick':case 'revert':transplant(a,key);return;
 case 'file':
   if(ui.path===key&&!compact())return;
   checkpoint();ui.path=key;
   if(compact()){ui.focusCode=true;ui.smallDetail=true}
   else if(switchFile(key))return;
   break;
 case 'backfiles':ui.focusCode=false;if(ui.page!=='graph')ui.smallDetail=false;break;
 case 'upChunk':case 'downChunk':jumpChunk(el);return;
 case 'wrap':ui.wrap=!ui.wrap;changePatchLayout();return;
 case 'unified':case 'split':
   if(ui.split!==(a==='split')){ui.split=a==='split';changePatchLayout()}
   return;
 case 'tree':ui.tree=!ui.tree;break;
 case 'zoom':if(!ui.focusCode)checkpoint();ui.focusCode=!ui.focusCode;break;
 case 'expand':ui.expanded=!ui.expanded;break;
 case 'close':if(ui.live&&trail.length){while(trail.length&&trail.at(-1).live)trail.pop();if(trail.length){moveThroughHistory(true);return}}ui.live=false;ui.shown=false;ui.expanded=false;ui.smallDetail=false;ui.focusCode=false;ui.base=null;break;
 case 'draft':ui.draft='更新 '+work.filter(f=>f.staged).map(f=>baseName(f.path)).join('、');break;
 case 'commit':commit();return;
 case 'save':saveDialog();return;
 case 'stash':ui.stash=+key;ui.path=null;break;
 case 'apply':case 'pop':case 'drop':stashAction(a);return;
 default:return;
 }
 render();
}
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))closeMenu();
 const badge=e.target.closest('[data-ref]');
 if(badge){refMenu(badge,badge.dataset.ref);return}
 const el=e.target.closest('[data-do]');if(el)perform(el);
});
document.addEventListener('contextmenu',e=>{
 const badge=e.target.closest('[data-ref]');
 if(badge){e.preventDefault();refMenu(badge,badge.dataset.ref,menuPoint(e));return}
 const row=e.target.closest('.row'),ref=e.target.closest('.ref');
 if(row||ref){
   e.preventDefault();const pos=menuPoint(e);
   if(row)contextMenu(row,row.dataset.do.slice(7),pos);
   else refMenu(ref,ref.querySelector('button').dataset.do.slice(7),pos);
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='query'){
   ui.query=e.target.value;
   if(e.isComposing)return;
   if(real)deferSearchDetails();
   const pos=e.target.selectionStart;updateSearch();
   $('#query').focus();$('#query').setSelectionRange(pos,pos);
 }
 if(e.target.id==='message'){
   ui.draft=e.target.value;$('[data-do="commit"]').disabled=!ui.draft.trim()||!work.some(f=>f.staged);
 }
});
document.addEventListener('compositionend',e=>{if(e.target.id==='query')e.target.dispatchEvent(new Event('input',{bubbles:true}))});
document.addEventListener('pointerdown',e=>{
 if(!e.target.hasAttribute('data-handle'))return;
 const handle=e.target;handle.setPointerCapture(e.pointerId);e.preventDefault();
 handle.onpointermove=ev=>{
   const r=$('main').getBoundingClientRect();
   root.dataset.resized='yes';root.style.setProperty('--detail',Math.max(155,Math.min(r.height-152,r.bottom-ev.clientY))+'px');
 };
 handle.onlostpointercapture=()=>{handle.onpointermove=null;$('#log')?.reframe?.()};
});
// Dragging the pane usually requires CSS layout only. Rebuild at structural breakpoints.
const layoutMode=()=>innerWidth<=425?0:compact()?1:innerWidth<=1020?2:3;
let mode=layoutMode(),resizeFrame;
window.addEventListener('resize',(width,height)=>{
 if(inPane){if(width===innerWidth&&height===innerHeight)return;innerWidth=width;innerHeight=height}
 if(resizeFrame)return;
 resizeFrame=requestAnimationFrame(()=>{
   resizeFrame=0;
   if(!innerWidth||!innerHeight)return;
   const next=layoutMode();
   closeMenu();hideTip();
   if(next===mode&&!ui.drawer){setHeight();$('#log')?.reframe?.();return}
   mode=next;
   ui.drawer=false;
   if(compact()){ui.expanded=false;if(ui.focusCode)ui.smallDetail=true}
   else ui.smallDetail=false;
   setDensity();render();
 });
});
setDensity();if(real)connectHost();else render();
document.addEventListener('pointerdown',e=>{if(menuOpen&&!menu.contains(e.target))closeMenu()});
document.addEventListener('focusin',e=>{if(menuOpen&&!menu.contains(e.target))closeMenu()});

 return {closeMenu(){closeMenu();if(snapshot)hideRepositories()},release(){
   hideRepositories();
   clearTimeout(timeout);clearTimeout(tipTimer);clearTimeout(searchTimer);clearTimeout(inspectorTimer);
   if(resizeFrame)cancelAnimationFrame(resizeFrame);
   stopPatchObserver();fileObserver?.disconnect();
   if(dialog.open)dialog.close();
   pending.clear();
 }};
}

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
