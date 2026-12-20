/* TIB Hands-On Reader: focus mode. One step at a time; menu, notes and extras hidden until asked for.
   Loaded after the main script. Works on the page the reader already draws, so no reader code changed. */
(function(){
var WK='tib_focus_whole';
function $(i){return document.getElementById(i)}
function whole(){try{return localStorage.getItem(WK)==='1'}catch(e){return false}}
var css=''
+'.top .tb:not(#sib):not(#fmenu){display:none!important}'
+'.top{position:sticky}.top .ttl small{display:none}'
+'.wrap{display:block!important;max-width:720px!important;grid-template-columns:none!important;padding:12px 12px 100px!important}'
+'.sn{display:none!important}footer{display:none}.dbar{max-width:100%}'
+'.dbar .sv{display:none}'
+'.fab{display:flex!important;width:50px;height:50px;padding:0;border-radius:50%;align-items:center;justify-content:center;font-size:0;background:var(--panel);color:var(--blue);border:2px solid var(--blue)}'
+'.fab:before{content:"\\270E";font-size:22px}'
+'#nts{position:fixed!important;top:0!important;right:0;bottom:0;width:min(400px,100vw);z-index:60;margin:0!important;background:var(--bg);padding:12px;overflow:auto;transform:translateX(105%);transition:transform .2s;box-shadow:-6px 0 20px rgba(0,0,0,.25)}'
+'body.fo-notes #nts{transform:none}'
+'#nts .nbox textarea{min-height:48vh!important}'
+'#fo-bd{position:fixed;inset:0;z-index:55;background:rgba(15,30,56,.45);display:none}body.fo-notes #fo-bd{display:block}'
+'.fo-x{background:none;border:0;color:var(--blue);font-weight:700;font-size:15px;padding:4px 0 10px}'
+'#fo-menu{position:fixed;top:52px;right:8px;z-index:70;width:min(300px,calc(100vw - 16px));background:var(--panel);border:1px solid var(--line);border-radius:14px;box-shadow:0 8px 26px rgba(0,0,0,.28);padding:6px;display:none}'
+'#fo-menu.open{display:block}#fo-menu button{display:block;width:100%;text-align:left;border:0;background:transparent;color:var(--ink);padding:13px 14px;border-radius:10px;font-size:16px}'
+'#fo-menu button:hover{background:var(--soft)}#fo-menu hr{border:0;border-top:1px solid var(--line);margin:4px 0}'
+'.fo-prog{height:6px;background:var(--line);border-radius:3px;margin:0 0 14px;overflow:hidden}.fo-prog div{height:6px;background:var(--blue);transition:width .25s}'
+'.fo-no{font-size:13px;font-weight:700;letter-spacing:.04em;color:var(--muted);margin:0 0 8px}'
+'.fo-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:22px 20px;margin:0 0 14px;min-height:150px}'
+'.fo-card .step{border:0;padding:0;display:block}.fo-card .step>input,.fo-card .step .n{display:none}'
+'.fo-card .step .t{font-size:1.28em;line-height:1.5}'
+'.fo-card .step .q{display:block;margin:14px 0 0;width:auto;height:auto;padding:7px 12px;font-size:14px}.fo-card .step .q:after{content:" Add a note"}'
+'.fo-card p{margin:0 0 .7em;color:var(--muted);font-size:.95em}.fo-card h2{font-size:1.2em;margin:0 0 6px;color:var(--navy)}'
+'.fo-act{display:flex;gap:10px;margin:0 0 20px}.fo-act button{padding:14px;border-radius:12px;font-weight:700;font-size:16px;border:2px solid var(--blue);background:var(--panel);color:var(--blue)}'
+'.fo-act .go{flex:1;background:var(--blue);color:#fff}.fo-act button[disabled]{opacity:.35}'
+'.fo-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}'
+'.fo-chips button{border:1px solid var(--line);background:var(--panel);color:var(--muted);border-radius:999px;padding:8px 14px;font-size:14px}'
+'.fo-chips button.on{border-color:var(--blue);color:var(--blue);background:var(--soft);font-weight:700}'
+'.fo-chips button.gate{background:var(--navbg);color:var(--nav);border-color:var(--nav)}'
+'.fo-panel{margin:0 0 14px}.fo-panel .fo-x{display:block}'
+'.fo-panel .pre>button{display:none}.fo-panel .pb.hide{display:block!important}.fo-panel .pb{border-top:2px solid var(--blue);border-radius:12px;margin-top:0}'
+'.fo-pre{display:flex;flex-direction:column;gap:8px;margin:14px 0 0}'
+'.fo-pre button{display:flex;align-items:center;gap:12px;text-align:left;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:12px;padding:12px 14px;font-size:16px;width:100%}'
+'.fo-pre button b{flex:none;width:30px;height:30px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px}'
+'.fo-pre button.seen b{background:var(--ok)}.fo-pre button.seen b:before{content:"\\2713"}.fo-pre button.seen b i{display:none}.fo-pre b i{font-style:normal}'
+'.fo-pre button.on{border-color:var(--blue);background:var(--soft)}'
+'.fo-pre span{display:block;font-weight:700}.fo-pre small{display:block;color:var(--muted);font-size:13px;font-weight:400;margin-top:2px}'
+'#fo-backbar{display:none;position:sticky;z-index:40;background:var(--bg);padding:8px 12px;border-bottom:1px solid var(--line)}#fo-backbar button{display:block;width:100%;max-width:720px;margin:0 auto;padding:13px;border-radius:12px;border:2px solid var(--blue);background:var(--blue);color:#fff;font-weight:700;font-size:16px}'
+'.fo-store{display:none}'
+'.fo-end{text-align:center}.fo-end .big{font-size:34px;color:var(--ok)}'
+'@media (max-width:600px){.fo-card{padding:18px 14px}.fo-card .step .t{font-size:1.18em}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- menu ---------- */
var top=document.querySelector('.top'),mb=document.createElement('button');
mb.id='fmenu';mb.type='button';mb.className='tb hide';mb.textContent='Menu ▾';mb.setAttribute('aria-haspopup','true');top.appendChild(mb);
var menu=document.createElement('div');menu.id='fo-menu';document.body.appendChild(menu);
var bd=document.createElement('div');bd.id='fo-bd';document.body.appendChild(bd);
var NAMES={tkb:'Toolkit',hlpb:'Help',bd:'All days',fm:'Smaller text',fp:'Larger text',so:'Sign out'};
function menuBtn(){var on=$('so')&&!$('so').classList.contains('hide');mb.classList.toggle('hide',!on)}
new MutationObserver(menuBtn).observe(top,{attributes:true,subtree:true,attributeFilter:['class']});menuBtn();
function buildMenu(){
  var h='',items=[];
  items.push(['notes','My notes']);
  [].slice.call(top.querySelectorAll('.tb')).forEach(function(b){
    if(b===mb||b.id==='sib'||b.classList.contains('hide')||b.style.display==='none')return;
    if(b.id==='fm'||b.id==='fp'||b.id==='so')return;
    items.push([b.id||'x',/^Back/.test(b.textContent.trim())?'‹ Back to the day tasks':(NAMES[b.id]||b.textContent.trim()),b])});
  items.push(['whole',whole()?'Show one step at a time':'Show the whole day']);
  items.push(['fm','Smaller text']);items.push(['fp','Larger text']);
  items.push(['so','Sign out']);
  menu.innerHTML='';
  items.forEach(function(it,i){
    if(it[0]==='so'||it[0]==='whole')if(i>0)menu.appendChild(document.createElement('hr'));
    var b=document.createElement('button');b.type='button';b.textContent=it[1];
    b.onclick=function(){menu.classList.remove('open');
      if(it[0]==='notes')openNotes();
      else if(it[0]==='whole'){try{localStorage.setItem(WK,whole()?'0':'1')}catch(e){}location.reload()}
      else{var o=it[2]||$(it[0]);if(o)o.click()}};
    menu.appendChild(b)})}
mb.onclick=function(e){e.stopPropagation();if(menu.classList.toggle('open'))buildMenu()};
document.addEventListener('click',function(e){if(!menu.contains(e.target)&&e.target!==mb)menu.classList.remove('open')});
/* ---------- back bar: shown whenever Toolkit, Help, Library, Documents or About is open ---------- */
var BK=['tkb','hlpb','admb','ov'],bar=document.createElement('div');
bar.id='fo-backbar';bar.innerHTML='<button type="button">‹ Back to the day tasks</button>';top.parentNode.insertBefore(bar,top.nextSibling);
function backState(){var act=null;BK.forEach(function(i){var b=$(i);if(b&&b.textContent.trim()==='Back to course')act=b});bar._b=act;bar.style.display=act?'block':'none';bar.style.top=top.offsetHeight+'px'}
bar.querySelector('button').onclick=function(){if(bar._b)bar._b.click();window.scrollTo(0,0)};
BK.forEach(function(i){var b=$(i);if(b)new MutationObserver(backState).observe(b,{childList:true,characterData:true,subtree:true})});
window.addEventListener('resize',backState);backState();
/* ---------- notes drawer ---------- */
var nts=$('nts');
if(nts&&!nts.querySelector('.fo-x')){var x=document.createElement('button');x.type='button';x.className='fo-x';x.textContent='‹ Back to the step';x.onclick=closeNotes;nts.insertBefore(x,nts.firstChild)}
function openNotes(){document.body.classList.add('fo-notes');var t=$('ta');if(t)setTimeout(function(){t.focus()},220)}
function closeNotes(){document.body.classList.remove('fo-notes')}
bd.onclick=closeNotes;
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeNotes();menu.classList.remove('open')}});
var fb=$('fb');if(fb){fb.setAttribute('aria-label','Open my notes');fb.addEventListener('click',function(e){e.stopImmediatePropagation();openNotes()},true)}
if($('ta'))$('ta').addEventListener('focus',function(){document.body.classList.add('fo-notes')});
function fixBar(){var d=document.querySelector('.dbar');if(d)d.style.top=top.offsetHeight+'px'}
window.addEventListener('resize',fixBar);setTimeout(fixBar,300);

/* ---------- one step at a time ---------- */
var art=$('art'),busy=false;
function h2(n){var h=n.querySelector&&n.querySelector('h2');return h?h.textContent.replace(/[^A-Za-z ]/g,'').trim().toLowerCase():''}
function group(n){
  if(n.classList.contains('pre'))return 'Background';
  if(n.tagName==='DIV'&&/^\s*Story to read/i.test(n.textContent))return 'Story';
  var t=h2(n);
  if(/^objective|^systems and roles/.test(t))return 'Goal';
  if(n.classList.contains('gate')||/safety/.test(t))return 'Safety';
  if(n.classList.contains('nav')||/navigation/.test(t))return 'Where to click';
  if(/^verification|^assessment/.test(t))return 'Check your work';
  if(/^quiz/.test(t))return 'Quiz';
  if(/interview/.test(t))return 'Interview practice';
  return t?t.replace(/\b\w/g,function(c){return c.toUpperCase()}):'More';
}
function focusify(){
  if(busy||whole()||art.querySelector(':scope > .fo'))return;
  var steps=[].slice.call(art.querySelectorAll('.step'));
  if(!steps.length)return;
  busy=true;
  var dh=art.querySelector('.dh'),pn=art.querySelector('.pn'),dr=art.querySelector('.done-row');
  var procSec=steps[0].closest('.sec'),leads=[],buf=[],i;
  [].slice.call(procSec.children).forEach(function(c){if(c.classList.contains('step')){leads.push(buf);buf=[]}else if(c.tagName==='P')buf.push(c)});
  var tail=buf;
  var store=document.createElement('div');store.className='fo-store';
  var groups={},order=[];
  [].slice.call(art.children).forEach(function(n){
    if(n.classList.contains('done-row')||n.classList.contains('pn')){n.style.display='none';return}if(n===dh||n===procSec)return;
    var g=group(n);if(!groups[g]){groups[g]=[];order.push(g)}groups[g].push(n);store.appendChild(n)});
  procSec.style.display='none';
  var fo=document.createElement('div');fo.className='fo';
  fo.innerHTML='<div class="fo-prog"><div></div></div><div class="fo-no"></div><div class="fo-card"></div><div class="fo-act"><button type="button" class="bk">‹ Back</button><button type="button" class="go">Done, next step</button></div><div class="fo-chips"></div><div class="fo-panel"></div>';
  fo.appendChild(store);
  art.insertBefore(fo,procSec);
  if(dh)dh.style.display='none';if(pn)pn.style.display='none';if(dr)dr.style.display='none';
  var card=fo.querySelector('.fo-card'),no=fo.querySelector('.fo-no'),bar=fo.querySelector('.fo-prog div'),bk=fo.querySelector('.bk'),go=fo.querySelector('.go'),chips=fo.querySelector('.fo-chips'),panel=fo.querySelector('.fo-panel');
  var n=steps.length,idx=0;
  for(i=0;i<n;i++){var cb=steps[i].querySelector('input');if(cb&&cb.checked)idx=i+1}
  if(idx>n)idx=n;
  var openG=null,seen={},act=fo.querySelector('.fo-act');
  var PRE=[['Safety','Read this first, before you touch anything'],['Goal','What you should have done by the end of today'],['Background','The idea behind today, in plain words'],['Where to click','The documents and screens you will use'],['Story','Optional: a real case to read']];
  var pre=PRE.filter(function(p){return groups[p[0]]});
  var ready=idx>0||!pre.length;
  function setPanel(g){
    [].slice.call(panel.querySelectorAll(':scope > .fo-nodes > *')).forEach(function(x){store.appendChild(x)});
    panel.innerHTML='';openG=g;
    if(g)seen[g]=1;
    [].slice.call(fo.querySelectorAll('.fo-chips button,.fo-pre button')).forEach(function(c){var m=c.getAttribute('data-g');c.classList.toggle('on',m===g);if(seen[m]&&c.parentNode.className==='fo-pre')c.classList.add('seen')});
    if(!g)return;
    var w=document.createElement('div');w.className='fo-nodes';
    var cl=document.createElement('button');cl.type='button';cl.className='fo-x';cl.textContent='Close ×';cl.onclick=function(){setPanel(null)};
    panel.appendChild(cl);panel.appendChild(w);groups[g].forEach(function(x){w.appendChild(x)});
    panel.scrollIntoView({behavior:'smooth',block:'nearest'})}
  order.forEach(function(g){var b=document.createElement('button');b.type='button';b.textContent=g;b.setAttribute('data-g',g);if(g==='Safety')b.className='gate';
    b.onclick=function(){setPanel(openG===g?null:g)};chips.appendChild(b)});
  function show(){
    [].slice.call(card.children).forEach(function(c){if(c.classList.contains('step'))procSec.appendChild(c);else if(c.tagName==='P')procSec.appendChild(c)});
    card.innerHTML='';
    if(!ready){
      bar.style.width='0%';no.textContent='GET READY, BEFORE STEP 1';
      var gh=document.createElement('h2');gh.textContent='Before you start';card.appendChild(gh);
      var gp=document.createElement('p');gp.textContent='Tap the buttons below in this order. Read each one, close it, then tap the next. When you have been through them, press the blue button to start step 1.';card.appendChild(gp);
      var lst=document.createElement('div');lst.className='fo-pre';
      pre.forEach(function(p,k){var b=document.createElement('button');b.type='button';b.setAttribute('data-g',p[0]);if(seen[p[0]])b.className='seen';
        b.innerHTML='<b><i>'+(p[0]==='Story'?'+':(k+1))+'</i></b><div><span>'+p[0]+'</span><small>'+p[1]+'</small></div>';
        b.onclick=function(){setPanel(openG===p[0]?null:p[0])};lst.appendChild(b)});
      card.appendChild(lst);
      go.style.display='';go.textContent='Ready, start step 1';bk.disabled=true;
      chips.style.display='none';fo.insertBefore(panel,act);
      return}
    chips.style.display='';fo.insertBefore(panel,store);
    bar.style.width=Math.round(100*idx/n)+'%';
    if(idx>=n){
      no.textContent='All '+n+' steps done';
      var e=document.createElement('div');e.className='fo-end';e.innerHTML='<div class="big">✔</div><h2>All steps done</h2><p>Check your work, try the quiz and the interview practice below, then mark the day complete.</p>';
      var dcb=$('dc');
      var m=document.createElement('button');m.type='button';m.className='btn';m.textContent=dcb&&/undo/.test(dcb.textContent)?'✔ Day complete (tap to undo)':'Mark this day complete';
      m.onclick=function(){if(dcb)dcb.click();m.textContent=dcb&&/undo/.test(dcb.textContent)?'✔ Day complete (tap to undo)':'Mark this day complete'};
      e.appendChild(m);
      var nx=$('nb2');if(nx&&!nx.disabled){var nb=document.createElement('button');nb.type='button';nb.className='btn alt';nb.textContent=nx.textContent.replace('›','').trim()+' ›';nb.onclick=function(){nx.click()};e.appendChild(nb)}
      card.appendChild(e);go.style.display='none';
    }else{
      go.style.display='';no.textContent='STEP '+(idx+1)+' OF '+n;
      leads[idx].forEach(function(p){card.appendChild(p)});card.appendChild(steps[idx]);
      go.textContent=idx===n-1?'Done, finish':'Done, next step'}
    bk.disabled=idx===0&&!pre.length;
    if(idx>0&&openG==='Safety')setPanel(null)}
  go.onclick=function(){if(!ready){ready=true;setPanel(null);show();window.scrollTo(0,0);return}var cb=steps[idx].querySelector('input');if(cb&&!cb.checked){cb.checked=true;cb.dispatchEvent(new Event('change'))}idx++;show();window.scrollTo(0,0)};
  bk.onclick=function(){if(idx>0){idx--;show();window.scrollTo(0,0)}else if(pre.length){ready=false;setPanel(null);show();window.scrollTo(0,0)}};
  show();
  setTimeout(function(){busy=false},0);
}
if(art){var mo=new MutationObserver(function(){try{focusify()}catch(e){busy=false;if(window.console)console.error(e)}});mo.observe(art,{childList:true});if(art.children.length)focusify()}
})();
