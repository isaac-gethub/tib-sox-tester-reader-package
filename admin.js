(function(){
var BK='sox-admin-docs';
var INFO={
'SOX_Reader_User_Guide.docx':['User Guide','How trainees and instructors use the course app.'],
'SOX_Trainee_Roadmap.docx':['Trainee Roadmap','What a trainee does on each of the 25 days.'],
'README_and_Deployment_Note.docx':['README and Deployment Note','Files, database objects, deployment and test checklist.'],
'TIB_SOX_Crash_Course_25_Day_Roadmap_Deck_v2.pptx':['Course deck (version 2)','The 39-slide course deck, with the corrected day labels.']};
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function sbc(){return window.D30SB||window.sb||null}
function css(){if(document.getElementById('admcss'))return;var s=document.createElement('style');s.id='admcss';s.textContent='.adm{padding:10px 12px;max-width:820px;margin:0 auto}.adm h2{font-size:18px;margin:2px 0 4px}.adm p{font-size:13px;margin:2px 0 6px}.adm .ar{display:flex;gap:8px;align-items:center;justify-content:space-between;border-top:1px solid var(--line);padding:6px 0}.adm .at{min-width:0;flex:1}.adm .at b{display:block;font-size:14px}.adm .at span{display:block;font-size:12px;color:var(--muted,#667)}.adm .sm{background:var(--blue);color:#fff;border:0;border-radius:7px;padding:6px 12px;font-size:13px;font-weight:700;width:auto;margin:0;flex:none}.adm input[type=file]{font-size:12px;max-width:60%}';document.head.appendChild(s)}
window.admRender=async function(el){
  var sb=sbc();
  css();el.innerHTML='<div class="adm"><h2>Admin: documents</h2><p class="muted">Loading…</p></div>';
  if(!sb||!window.TKSTAFF){el.innerHTML='<div class="adm"><h2>Admin</h2><p>This area is for instructors and administrators.</p></div>';return}
  var r=await sb.storage.from(BK).list('',{limit:100,sortBy:{column:'name',order:'asc'}});
  var h='<div class="adm"><h2>Admin: documents</h2><p class="muted">Staff only. Stored in a private area; downloads are one-time links.</p>';
  if(r.error){h+='<p>The documents could not be loaded: '+E(r.error.message)+'</p>'}
  else{
    var rows=(r.data||[]).filter(function(f){return f.name&&f.name.charAt(0)!=='.'});
    if(!rows.length)h+='<p>No documents have been added yet.</p>';
    rows.forEach(function(f){var i=INFO[f.name]||[f.name.replace(/_/g,' ').replace(/\.(docx|pptx)$/i,''),''];
      h+='<div class="ar"><div class="at"><b>'+E(i[0])+'</b><span>'+E(i[1])+'</span></div><button class="sm" data-dl="'+E(f.name)+'" type="button">Download</button></div>'});
  }
  h+='<p id="admmsg" class="muted"></p>';
  h+='<div id="admup" class="hide"><b>Add or replace a document</b> <span class="muted">(.docx or .pptx; same name replaces)</span><div class="ar"><input type="file" id="admf" accept=".docx,.pptx"><button class="sm" id="admgo" type="button">Upload</button></div></div></div>';
  el.innerHTML=h;
  var msg=el.querySelector('#admmsg');
  el.querySelectorAll('[data-dl]').forEach(function(b){b.onclick=async function(){
    msg.textContent='Preparing…';var n=b.getAttribute('data-dl');
    var s=await sb.storage.from(BK).createSignedUrl(n,60,{download:n});
    if(s.error){msg.textContent='Could not prepare the download: '+s.error.message;return}
    msg.textContent='';location.href=s.data.signedUrl}});
  try{var a=await sb.rpc('sox_is_admin');if(a&&a.data){var up=el.querySelector('#admup');up.classList.remove('hide');
    el.querySelector('#admgo').onclick=async function(){var f=el.querySelector('#admf').files[0];
      if(!f){msg.textContent='Choose a file first.';return}
      if(!/\.(docx|pptx)$/i.test(f.name)){msg.textContent='Only .docx or .pptx files can be added.';return}
      var nm=f.name.replace(/[^A-Za-z0-9._-]/g,'_');msg.textContent='Uploading…';
      var u=await sb.storage.from(BK).upload(nm,f,{upsert:true,contentType:/\.pptx$/i.test(nm)?'application/vnd.openxmlformats-officedocument.presentationml.presentation':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
      if(u.error){msg.textContent='Upload failed: '+u.error.message;return}
      window.admRender(el)}}}catch(e){}
};
})();
