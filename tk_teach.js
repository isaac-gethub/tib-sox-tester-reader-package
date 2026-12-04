/* SOX Toolkit: Teach-backs. Trainees upload each recording or teaching note; instructors listen and score. Private bucket sox-teachbacks. */
(function(){
var E=window.tkEsc,BK='sox-teachbacks',MAX=50*1024*1024;
function sbc(){return window.D30SB||window.sb||null}
function safe(n){return String(n).replace(/[^A-Za-z0-9._-]+/g,'_').slice(-80)}
function kb(n){return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function parse(n){var m=/^day(\d\d)_(\d+)_(.*)$/.exec(n);return m?{day:+m[1],ts:+m[2],name:m[3]}:{day:0,ts:0,name:n}}
async function list(folder){var sb=sbc();var r=await sb.storage.from(BK).list(folder,{limit:200,sortBy:{column:'name',order:'asc'}});return r.error?null:(r.data||[]).filter(function(x){return x.name&&x.id})}
async function getScores(folder){var sb=sbc();var r=await sb.from('sox_teachback_scores').select('file_path,score,comment,scored_by_email').eq('trainee_email',folder);var m={};if(!r.error)(r.data||[]).forEach(function(x){m[x.file_path]=x});return m}
function scoreBox(path,sc,staff){var x=sc&&sc[path];var cur=x?'<div class="muted" style="margin-top:4px">Score: <b>'+x.score+' / 5</b>'+(x.comment?' · '+E(x.comment):'')+'</div>':(staff?'':'<div class="muted" style="margin-top:4px">Not scored yet.</div>');
 if(!staff)return cur;var o='';for(var i=1;i<=5;i++)o+='<option value="'+i+'"'+(x&&x.score===i?' selected':'')+'>'+i+'</option>';
 return cur+'<div class="row" style="margin-top:6px"><div><label>Score (1 to 5)</label><select data-sc="'+E(path)+'">'+o+'</select></div><div><label>Comment</label><input type="text" data-cm="'+E(path)+'" value="'+E(x&&x.comment||'')+'"></div></div><button class="b alt" type="button" data-save="'+E(path)+'">Save score</button> <span class="muted" data-sm="'+E(path)+'"></span>'}
function rows(folder,items,sc,staff){if(!items.length)return '<p class="muted">Nothing uploaded yet.</p>';
 return items.map(function(x){var p=parse(x.name);var d=p.ts?new Date(p.ts).toLocaleString():'';
  return '<div class="box" style="margin:6px 0"><b>'+(p.day?'Day '+p.day:'Upload')+'</b> <span class="muted">'+E(d)+' · '+E(kb((x.metadata&&x.metadata.size)||0))+'</span><br>'+E(p.name)+'<br><button class="b alt" type="button" data-open="'+E(folder+'/'+x.name)+'">Open</button>'+scoreBox(folder+'/'+x.name,sc,staff)+'</div>'}).join('')}
window.TKM.push({id:'teach',label:'Teach-backs',
 html:function(){return '<div class="box"><h2>Teach-backs</h2><p class="muted">Upload each teach-back recording, or your one-page teaching note, so your instructor can score it. The score (1 to 5) and comment appear under each upload. Keep every version: uploads cannot be deleted by you. Maximum 50 MB a file. A phone voice memo of 10 minutes is usually well under that. Accepted: audio, video, PDF, Word and text.</p><div class="row"><div><label>Day</label><select id="tbd"></select></div><div><label>File</label><input type="file" id="tbf" accept="audio/*,video/*,.pdf,.docx,.txt"></div></div><button class="b" type="button" id="tbu">Upload</button><div id="tbm" class="muted" style="margin-top:6px"></div><h3>Your uploads</h3><div id="tbl">Loading</div></div><div class="box" id="tbs" style="display:none"><h2>Instructor: trainee teach-backs</h2><div class="row"><div><input type="text" id="tbe" placeholder="Trainee email"></div><div><button class="b alt" type="button" id="tbg">Show uploads</button><button class="b alt" type="button" id="tbt">List trainees</button></div></div><div id="tbr"></div></div>'},
 init:function(r){var sb=sbc();var sel=r.querySelector('#tbd'),msg=r.querySelector('#tbm'),lst=r.querySelector('#tbl');
  for(var i=1;i<=25;i++){var o=document.createElement('option');o.value=i;o.textContent='Day '+i;sel.appendChild(o)}
  if(window.tkDay)sel.value=String(window.tkDay);window.tkDay=0;
  if(!sb){lst.textContent='Sign in to upload.';return}
  function open(root){root.onclick=async function(e){var b=e.target.closest('button[data-open]');if(!b)return;var s=await sb.storage.from(BK).createSignedUrl(b.getAttribute('data-open'),300);if(s&&s.data&&s.data.signedUrl)window.open(s.data.signedUrl,'_blank');else b.textContent='Could not open'}}
  var email='';
  async function mine(){var u=await sb.auth.getUser();email=((u&&u.data&&u.data.user&&u.data.user.email)||'').toLowerCase();if(!email){lst.textContent='Sign in to upload.';return}
   var it=await list(email);var sc=it?await getScores(email):{};lst.innerHTML=it?rows(email,it,sc,false):'Could not load your uploads. Check you are enrolled.';open(lst)}
  mine();
  r.querySelector('#tbu').onclick=async function(){var f=r.querySelector('#tbf').files[0];
   if(!email){msg.textContent='Sign in first.';return}
   if(!f){msg.textContent='Choose a file first.';return}
   if(f.size>MAX){msg.textContent='That file is over 50 MB. Record at a lower quality or as audio only.';return}
   var d=String(sel.value).padStart(2,'0'),path=email+'/day'+d+'_'+Date.now()+'_'+safe(f.name);msg.textContent='Uploading';
   var u=await sb.storage.from(BK).upload(path,f,{upsert:false,contentType:f.type||undefined});
   if(u.error){msg.textContent='Upload failed: '+u.error.message;return}
   msg.textContent='Uploaded.';r.querySelector('#tbf').value='';mine()};
  (async function(){try{var s=await sb.rpc('sox_is_staff');if(s&&s.data){var box=r.querySelector('#tbs');box.style.display='block';var out=box.querySelector('#tbr');open(out);
    box.querySelector('#tbg').onclick=async function(){var e=box.querySelector('#tbe').value.trim().toLowerCase();if(!e)return;var it=await list(e);var sc=it?await getScores(e):{};out.innerHTML=it?rows(e,it,sc,true):'Could not load.'};
    out.addEventListener('click',async function(ev){var b=ev.target.closest('button[data-save]');if(!b)return;var path=b.getAttribute('data-save');var q=function(a){var n=out.querySelectorAll('['+a+']');for(var i=0;i<n.length;i++)if(n[i].getAttribute(a)===path)return n[i]};var m=q('data-sm'),sv=+q('data-sc').value,cm=q('data-cm').value.trim();var me=await sb.auth.getUser();var by=((me&&me.data&&me.data.user&&me.data.user.email)||'').toLowerCase();var dm=/\/day(\d\d)_/.exec(path);m.textContent='Saving';var r2=await sb.from('sox_teachback_scores').upsert({trainee_email:path.split('/')[0],file_path:path,day:dm?+dm[1]:null,score:sv,comment:cm||null,scored_by_email:by,scored_at:new Date().toISOString()},{onConflict:'file_path'});m.textContent=r2.error?'Failed: '+r2.error.message:'Saved.'});
    box.querySelector('#tbt').onclick=async function(){var rr=await sb.storage.from(BK).list('',{limit:200});var f=(rr.data||[]).filter(function(x){return !x.id});out.innerHTML=f.length?f.map(function(x){return '<span class="chip">'+E(x.name)+'</span>'}).join(''):'<p class="muted">No trainee has uploaded yet.</p>'}}}catch(e){}})()}});
})();
