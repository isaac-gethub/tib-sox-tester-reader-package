(function(){
var C='SOX',BK='sox-admin-docs',ADMFN='sox_is_admin',STAFFFN='sox_is_staff',LB='sox-crash-course';
var SECS=[['APP','App User Guides','For trainees. How each app works. Read them in number order.'],['OFF','Offline Course Books','For trainees learning without the apps. Staff download these and hand them over in number order.'],['INS','Instructor and Admin Guides','For instructors and administrators only.'],['CAS','Case Files and Templates','For staff. Excel and Word data files for the PRQ-01 case and the practice files, plus the staff answer key. Staff download these and hand them over in number order. Never give the answer key to trainees.'],['PRC','Answer Keys','For staff only. Answer keys for the labs. The practice files are the labs in the Library. Never give a key to trainees.']];
var RX=/^(SEC|SOX)-(APP|OFF|INS|CAS|PRC)-(\d+)-of-(\d+)_(.+)\.(docx|xlsx|csv|txt)$/i;
var DOCX='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function sbc(){return window.D30SB||window.sb||null}
function css(){if(document.getElementById('admcss'))return;var s=document.createElement('style');s.id='admcss';s.textContent='.adm{padding:10px 12px;max-width:820px;margin:0 auto}.adm h2{font-size:18px;margin:2px 0 4px}.adm h3{font-size:15px;margin:14px 0 0;background:var(--blue);color:#fff;border-radius:7px;padding:6px 10px}.adm p{font-size:13px;margin:4px 0 6px}.adm .ar{display:flex;gap:8px;align-items:center;justify-content:space-between;border-top:1px solid var(--line);padding:6px 0;flex-wrap:wrap}.adm .at{min-width:0;flex:1 1 220px}.adm .at b{display:block;font-size:14px}.adm .at span{display:block;font-size:12px;color:var(--muted,#667);word-break:break-all}.adm .sm{background:var(--blue);color:#fff;border:0;border-radius:7px;padding:6px 12px;font-size:13px;font-weight:700;width:auto;margin:0;flex:none}.adm .warn{color:#8a3226;font-weight:700}.adm input[type=file]{font-size:12px;max-width:100%}.adm #admup{border:1px solid var(--line);border-radius:8px;padding:8px 10px;margin-top:14px}';document.head.appendChild(s)}
function fixBtn(){var b=document.getElementById('admb');if(!b)return;if(b.textContent==='Admin')b.textContent='Documents';var h=document.getElementById('hlpb');if(h){var hid=h.classList.contains('hide');if(b.classList.contains('hide')!==hid)b.classList.toggle('hide',hid)}}
function watch(){var b=document.getElementById('admb');if(!b){setTimeout(watch,400);return}fixBtn();try{new MutationObserver(fixBtn).observe(b,{attributes:true,childList:true,characterData:true,subtree:true})}catch(e){}setInterval(fixBtn,1500)}
watch();
function row(f,title,sub,canRm){return '<div class="ar"><div class="at"><b>'+E(title)+'</b><span>'+E(sub)+'</span></div><button class="sm" data-dl="'+E(f)+'" type="button">Open</button>'+(canRm?'<button class="sm" data-rm="'+E(f)+'" type="button" style="background:#8a3226">Remove</button>':'')+'</div>'}
window.admRender=async function(el,note){
  var sb=sbc();css();
  el.innerHTML='<div class="adm"><h2>Documents</h2><p class="muted">Loading…</p></div>';
  if(!sb){el.innerHTML='<div class="adm"><h2>Documents</h2><p>Sign in first.</p></div>';return}
  var staff=false,admin=false;
  try{var s1=await sb.rpc(STAFFFN);staff=!!(s1&&s1.data)}catch(e){}
  try{var a1=await sb.rpc(ADMFN);admin=!!(a1&&a1.data)}catch(e){}
  var r=await sb.storage.from(BK).list('',{limit:300,sortBy:{column:'name',order:'asc'}});
  var h='<div class="adm"><h2>Documents</h2><p class="muted">Every course document is here, in three sections. The number on each document is the order to read it.</p>';
  if(r.error){h+='<p>The documents could not be loaded: '+E(r.error.message)+'</p>'}
  else{
    var all=(r.data||[]).filter(function(f){return f.name&&f.name.charAt(0)!=='.'&&f.id&&!(/^SOX-PRC-/i.test(f.name)&&!/Instructor_Key/i.test(f.name))}),old=[];
    var G={APP:[],OFF:[],INS:[],CAS:[],PRC:[]};
    all.forEach(function(f){var m=RX.exec(f.name);if(m&&m[1]===C)G[m[2]].push({f:f.name,n:+m[3],of:+m[4],t:m[5].replace(/_/g,' ')});else old.push(f.name)});
    SECS.forEach(function(S){if(S[0]!=='APP'&&!staff)return;var L=G[S[0]].sort(function(a,b){return a.n-b.n});
      h+='<h3>'+E(S[1])+'</h3><p class="muted">'+E(S[2])+'</p>';
      if(!L.length){h+='<p>No documents have been loaded in this section yet.'+(staff?'':' Tell your instructor.')+'</p>';return}
      L.forEach(function(d){h+=row(d.f,(S[0]==='PRC'?d.t:d.n+' of '+d.of+'  ·  '+d.t),d.f,admin)});
      if(staff&&S[0]!=='PRC'){var of=L[L.length-1].of,miss=[];for(var i=1;i<=of;i++){if(!L.some(function(d){return d.n===i}))miss.push(i)}
        if(miss.length)h+='<p class="warn">Missing from this section: number '+miss.join(', ')+' of '+of+'.</p>'}});
    if(staff&&old.length){h+='<h3 style="background:#8a3226">Old files</h3><p class="muted">These files do not follow the naming rule and are not shown to trainees. Remove each one once its renamed copy is loaded.</p>';old.forEach(function(n){h+=row(n,n.replace(/_/g,' ').replace(/\.(docx|pptx|xlsx|csv|txt)$/i,''),n,admin)})}
  }
  h+='<p id="admmsg" class="muted"></p>';
  if(admin)h+='<div id="admup"><b>Upload documents</b><p class="muted">Select one file or many. The file name decides the section and the order, for example '+C+'-OFF-3-of-8_Course_Book.docx. Only '+C+' files are accepted here. A file with the same name replaces the one already loaded.'+(LB?' A file named exactly like a Course Library document replaces that document in the Library.':'')+'</p><div class="ar"><input type="file" id="admf" accept=".docx,.xlsx,.csv,.txt" multiple><button class="sm" id="admgo" type="button">Upload</button></div></div>';
  h+='</div>';el.innerHTML=h;
  var msg=el.querySelector('#admmsg');if(note)msg.innerHTML=note;
  el.querySelectorAll('[data-dl]').forEach(function(b){b.onclick=async function(){
    msg.textContent='Preparing…';var n=b.getAttribute('data-dl');
    var s=await sb.storage.from(BK).createSignedUrl(n,60,{download:n});
    if(s.error){msg.textContent='Could not open the document: '+s.error.message;return}
    msg.textContent='';location.href=s.data.signedUrl}});
  el.querySelectorAll('[data-rm]').forEach(function(b){b.onclick=async function(){
    var n=b.getAttribute('data-rm');if(b.getAttribute('data-ok')!=='1'){b.setAttribute('data-ok','1');b.textContent='Confirm remove';msg.textContent='Click Confirm remove to delete '+n+'.';return}
    msg.textContent='Removing…';var d=await sb.storage.from(BK).remove([n]);
    if(d.error){msg.textContent='Could not remove: '+d.error.message;return}
    window.admRender(el,'Removed: '+E(n))}});
  var go=el.querySelector('#admgo');
  if(go)go.onclick=async function(){var fs=Array.prototype.slice.call(el.querySelector('#admf').files||[]);
    if(!fs.length){msg.textContent='Choose one or more files first.';return}
    go.disabled=true;var ok=[],bad=[];
    for(var i=0;i<fs.length;i++){var f=fs[i],nm=f.name,m=RX.exec(nm),dest=null;
      msg.textContent='Uploading '+(i+1)+' of '+fs.length+': '+nm;
      if(m&&m[1]===C)dest=BK;
      else if(m){bad.push(nm+' (this is a '+m[1]+' file; load it in the other Reader)');continue}
      else if(LB&&/\.docx$/i.test(nm)){try{var q=await sb.storage.from(LB).list('',{limit:20,search:nm});if((q.data||[]).some(function(x){return x.name===nm}))dest=LB}catch(e){}}
      if(!dest){bad.push(nm+' (the name does not follow the rule '+C+'-APP, '+C+'-OFF, '+C+'-INS, '+C+'-CAS or '+C+'-PRC, then n-of-N, ending .docx, .xlsx, .csv or .txt)');continue}
      var u=await sb.storage.from(dest).upload(nm,f,{upsert:true,contentType:(/\.xlsx$/i.test(nm)?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':/\.csv$/i.test(nm)?'text/csv':/\.txt$/i.test(nm)?'text/plain':DOCX)});
      if(u.error)bad.push(nm+' ('+u.error.message+')');else ok.push(nm+(dest===LB?' (Course Library)':''))}
    go.disabled=false;
    var t='<b>Loaded '+ok.length+' of '+fs.length+'.</b>';if(bad.length)t+=' <span class="warn">Refused '+bad.length+':</span><br>'+bad.map(E).join('<br>');
    window.admRender(el,t)};
};
})();
