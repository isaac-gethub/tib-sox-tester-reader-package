/* Toolkit shell. Each module registers itself: window.TKM.push({id,label,html(),init(root)}) */
window.TKM=window.TKM||[];
(function(){
var css='.tk{max-width:900px;margin:0 auto;padding:12px 12px 90px}.tk h1{font-size:22px;color:var(--navy);margin:4px 0 4px}.tk .sub{color:var(--muted);margin:0 0 10px;font-size:15px}'
+'.tkn{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin:0 -2px}.tkn button{flex:0 0 auto;border:1px solid var(--line);background:var(--panel);color:var(--blue);border-radius:999px;padding:8px 14px;font-weight:700;font-size:14px;white-space:nowrap}.tkn button.on{background:var(--blue);color:#fff;border-color:var(--blue)}'
+'.tk .box{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 10px}.tk .box h2{margin:0 0 6px;font-size:17px;color:var(--navy)}.tk .box h3{margin:10px 0 4px;font-size:15px;color:var(--navy)}'
+'.tk textarea,.tk select,.tk input[type=text]{width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink)}.tk textarea{min-height:150px;resize:vertical}'
+'.tk .b{background:var(--blue);color:#fff;border:0;border-radius:10px;padding:11px 16px;font-weight:700;margin:8px 8px 0 0}.tk .b.alt{background:var(--panel);color:var(--blue);border:2px solid var(--blue)}.tk .b[disabled]{opacity:.4}'
+'.tk .chip{display:inline-block;background:var(--soft);color:var(--blue);border-radius:999px;padding:3px 10px;font-size:13px;margin:2px 4px 2px 0;font-weight:700}.tk .chip.no{background:var(--gatebg);color:var(--gate)}.tk .chip.ok{background:#e4f5ec;color:var(--ok)}'
+'.tk .big{font-size:34px;font-weight:700;color:var(--navy);line-height:1}.tk .row{display:grid;grid-template-columns:1fr;gap:8px}.tk .tmr{font-size:26px;font-weight:700;color:var(--navy)}.tk .tmr.low{color:var(--err)}'
+'.tk .qq{font-size:18px;font-weight:700;color:var(--navy);margin:6px 0}.tk .ans{white-space:pre-wrap;background:var(--soft);border-radius:8px;padding:10px;margin:8px 0}.tk .muted{color:var(--muted);font-size:14px}.tk .warn{border-left:5px solid var(--nav);background:var(--navbg);padding:8px 12px;border-radius:8px;font-size:14px;margin:8px 0}'
+'.tk label{display:block;font-weight:700;color:var(--navy);margin:8px 0 4px}.tk input[type=file]{display:block;width:100%;max-width:100%;padding:8px 0;font:inherit;color:var(--ink)}.tk .row>div{min-width:0}'
+'@media (min-width:601px){.tk .row{grid-template-columns:1fr 1fr}.tk h1{font-size:26px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var cur=0;
window.tkRender=function(root){
  var M=window.TKM.filter(function(m){return !m.show||m.show()});if(cur>=M.length)cur=0;if(window.tkGo){for(var q=0;q<M.length;q++)if(M[q].id===window.tkGo.id)cur=q;window.tkDay=window.tkGo.day||0;window.tkGo=null}
  var h='<div class="tk"><h1>Toolkit</h1><p class="sub">Your proof pack and certificate, your teach-back uploads, and practice tools for interviews, data requests and job search. Instructors also record gate sign-offs here.</p><div class="tkn" role="tablist">';
  M.forEach(function(m,i){h+='<button type="button" role="tab" data-i="'+i+'" class="'+(i===cur?'on':'')+'">'+m.label+'</button>'});
  h+='</div><div id="tkbody">'+M[cur].html()+'</div></div>';
  root.innerHTML=h;
  root.querySelector('.tkn').onclick=function(e){var b=e.target.closest('button[data-i]');if(!b)return;cur=+b.getAttribute('data-i');window.tkRender(root)};
  if(M[cur].init)M[cur].init(root.querySelector('#tkbody'));
};
window.tkStore={get:function(k,d){try{var v=localStorage.getItem('soxtk_'+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem('soxtk_'+k,JSON.stringify(v));var t=JSON.parse(localStorage.getItem('soxtk__ts')||'{}');t[k]=Date.now();localStorage.setItem('soxtk__ts',JSON.stringify(t))}catch(e){}if(window.tkPush)window.tkPush()}};
window.tkEsc=function(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')};
})();
