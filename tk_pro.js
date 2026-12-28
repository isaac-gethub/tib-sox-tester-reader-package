/* SAP Controls 360: proof pack, certificate, instructor sign-off, public certificate check */
(function(){
var E=window.tkEsc;
function sb(){return window.D30SB}
function me(){return window.D30USER||{}}
function dt(x){try{return new Date(x).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(e){return ''}}
var FINAL=25,GATES={5:'Prep Block gate (Firefighter review)',7:'Gate 1 (Ready to start)',10:'Gate 2 (Foundation)',15:'Gate 3 (Thornfield Labs 01 to 08)',21:'Gate 4 (Thornfield review)',24:'Gate 5 (Northbridge review)',25:'Final review (Day 25)'};var NG=Object.keys(GATES).length;
function openDoc(html,name){
  var b=new Blob([html],{type:'text/html'}),u=URL.createObjectURL(b),w=null;
  try{w=window.open(u,'_blank')}catch(e){}
  if(!w){var a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a)}
}
window.tkPush=function(){};
window.tkPull=async function(){};
async function getNotes(){var r=await sb().from('sox_reader_notes').select('day,note,steps,done,updated_at').eq('user_id',me().id);return (r&&r.data)||[]}
async function getCert(){try{var r=await sb().from('sox_certificates').select('cert_no,full_name,issued_at,revoked').eq('email',me().email);return r&&r.data&&r.data[0]}catch(e){return null}}
async function getSign(em){try{var r=await sb().from('sox_signoff').select('day,result,feedback,signed_at').eq('email',em);return (r&&r.data)||[]}catch(e){return []}}
function packHtml(notes,cert,sign){
  var D=window.D30.days||[];
  notes.sort(function(a,b){return a.day-b.day});
  var done=notes.filter(function(n){return n.done}).map(function(n){return n.day});
  var h='<!DOCTYPE html><html><head><meta charset="utf-8"><title>Proof-of-work pack</title><style>body{font:14px/1.45 Arial,sans-serif;max-width:820px;margin:20px auto;padding:0 14px;color:#1c2430}h1{color:#1f3864;margin:0 0 4px}h2{color:#1f3864;border-bottom:2px solid #1f3864;padding-bottom:3px;margin:22px 0 8px}h3{margin:12px 0 3px;font-size:15px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:5px 8px;text-align:left;vertical-align:top}th{background:#1f3864;color:#fff}.n{white-space:pre-wrap;background:#f4f6f9;padding:8px;border-radius:6px}.w{background:#fff6e8;border-left:5px solid #b45309;padding:8px 12px;margin:10px 0}@media print{.np{display:none}}</style></head><body>';
  h+='<div class="np"><button onclick="window.print()">Print or save as PDF</button></div><div style="color:#666">TIB Systems LLC</div><h1>Proof-of-work pack</h1><div>SAP Controls 360 programme: SOX and ITGC testing, 25 days<br>Prepared '+dt(Date.now())+' for '+E(me().email)+'</div>';
  h+='<div class="w"><b>Before you share this.</b> Remove any real client or employer names, system IDs, user names or data that you are not allowed to share. This pack should describe course work only.</div>';
  h+='<h2>Summary</h2><table><tr><th>Days marked complete</th><td>'+done.length+' of 25'+(done.length?' (Days '+done.join(', ')+')':'')+'</td></tr><tr><th>Gate sign-offs passed</th><td>'+sign.filter(function(s){return s.result==='pass'&&GATES[s.day]}).length+' of '+NG+'</td></tr><tr><th>Certificate</th><td>'+(cert&&!cert.revoked?E(cert.cert_no)+' issued '+dt(cert.issued_at):'Not yet issued')+'</td></tr></table>';
  h+='<h2>Instructor sign-offs</h2><table><tr><th>Gate</th><th>Result</th><th>Date</th></tr>';
  Object.keys(GATES).forEach(function(k){var s=sign.filter(function(x){return x.day==k})[0];h+='<tr><td>'+E(GATES[k])+'</td><td>'+(s?E(s.result):'Not recorded')+'</td><td>'+(s?dt(s.signed_at):'')+'</td></tr>'});h+='</table>';
  h+='<h2>My day notes (my runbook)</h2>';
  var any=false;notes.forEach(function(n){if(!n.note||!n.note.trim())return;any=true;var d=D.filter(function(x){return x.n===n.day})[0];h+='<h3>Day '+n.day+(d&&d.title?' · '+E(d.title):'')+(n.done?' (complete)':'')+'</h3><div class="n">'+E(n.note)+'</div>'});
  if(!any)h+='<p>No day notes written yet.</p>';
  return h+'</body></html>';
}
window.TKM.push({id:'pack',label:'Proof pack',
 html:function(){return '<div class="box"><h2>Proof-of-work pack</h2><p class="muted">Builds a printable document from your own progress: days completed, instructor sign-offs, your day notes and your certificate number. Open it, then print or save it as a PDF to take to interviews.</p><div class="warn">Remove anything confidential before sharing: client names, system IDs, user names and data you are not allowed to share. Keep the pack about course work.</div><button class="b" type="button" id="pk">Build my pack</button><div id="pkm" class="muted"></div></div>'},
 init:function(r){r.querySelector('#pk').onclick=async function(){var m=r.querySelector('#pkm');m.textContent='Building...';try{var n=await getNotes(),c=await getCert(),s=await getSign(me().email);openDoc(packHtml(n,c,s),'proof-of-work-pack.html');m.textContent='Done. If nothing opened, check your downloads.'}catch(e){m.textContent='Could not build the pack. Check your connection and try again.'}}}});
function certHtml(c){
  var url=location.origin+location.pathname+'?verify='+encodeURIComponent(c.cert_no);
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Certificate '+E(c.cert_no)+'</title><style>@page{size:A4 landscape;margin:0}body{margin:0;font-family:Georgia,serif;color:#1c2430}.c{width:297mm;height:210mm;box-sizing:border-box;padding:16mm;position:relative}.b{border:3mm double #1f3864;height:100%;box-sizing:border-box;text-align:center;padding:12mm 18mm}h1{font-size:40px;color:#1f3864;margin:6mm 0 2mm;letter-spacing:.06em}.nm{font-size:38px;border-bottom:1px solid #999;display:inline-block;padding:0 12mm 2mm;margin:6mm 0}p{font-size:17px;line-height:1.5;margin:3mm 0}.s{font-size:13px;color:#555}.np{position:fixed;top:8px;left:8px}@media print{.np{display:none}}</style></head><body><div class="np"><button onclick="window.print()">Print or save as PDF</button></div><div class="c"><div class="b"><div class="s">TIB SYSTEMS LLC</div><h1>CERTIFICATE OF COMPLETION</h1><p>This certifies that</p><div class="nm">'+E(c.full_name)+'</div><p>has completed the 25-day training programme<br><b>SAP Controls 360</b><br>SOX and ITGC control testing on two client cases,<br>and has passed the instructor-assessed final review.</p><p class="s">Issued '+dt(c.issued_at)+' · Certificate no. '+E(c.cert_no)+'<br>Verify this certificate at '+E(url)+'</p><p class="s" style="margin-top:8mm">This certificate confirms completion of a training programme. It is not a guarantee of employment.</p></div></div></body></html>';
}
window.TKM.push({id:'cert',label:'Certificate',
 html:function(){return '<div class="box"><h2>Your certificate</h2><div id="cs" class="muted">Checking...</div></div>'},
 init:async function(r){var el=r.querySelector('#cs');
  try{var c=await getCert(),s=await getSign(me().email);
    var fin=s.filter(function(x){return x.day===FINAL})[0];
    if(c&&!c.revoked){el.innerHTML='<p><b>Certificate '+E(c.cert_no)+'</b> issued to '+E(c.full_name)+' on '+dt(c.issued_at)+'.</p><button class="b" type="button" id="pc">Open certificate to print</button>';el.className='';el.querySelector('#pc').onclick=function(){openDoc(certHtml(c),'certificate-'+c.cert_no+'.html')}}
    else if(fin&&fin.result==='pass'){el.innerHTML='Your Day 25 review is passed. Your instructor will issue the certificate shortly.'}
    else if(fin&&fin.result==='repeat'){el.innerHTML='Your instructor asked you to repeat part of the work.'+(fin.feedback?'<div class="ans">'+E(fin.feedback)+'</div>':'')}
    else{el.innerHTML='<p>The certificate is issued by your instructor after your <b>Day 25 final review</b>. Before that, aim for:</p><ul><li>All 25 days marked complete</li><li>Every gate signed off: Day 5, Day 10, Day 21 and Day 24</li><li>Your workpapers kept with evidence for each lab</li></ul><p>Your instructor makes the final decision.</p>'}
  }catch(e){el.textContent='Could not check your certificate right now.'}}});
window.TKM.push({id:'inst',label:'Instructor',
 show:function(){return !!window.TKSTAFF},
 html:function(){return '<div class="box"><h2>Instructor panel</h2><p class="muted">Staff only. Look up a trainee by the email they sign in with.</p><input type="text" id="te" placeholder="trainee@email.com"><button class="b" type="button" id="tl">Look up</button></div><div id="tr"></div>'},
 init:function(r){
  var out=r.querySelector('#tr');
  r.querySelector('#tl').onclick=async function(){
    var em=r.querySelector('#te').value.trim().toLowerCase();if(!em)return;out.innerHTML='<div class="box muted">Looking up...</div>';
    try{
      var q=await sb().rpc('sox_staff_trainee',{p_email:em});if(q.error)throw q.error;
      var t=q.data&&q.data[0];if(!t){out.innerHTML='<div class="warn">No trainee found with that email. They must have signed in at least once.</div>';return}
      var so=await getSign(em);
      var ce=await sb().from('sox_certificates').select('cert_no,full_name,issued_at,revoked').eq('email',em);var cert=ce&&ce.data&&ce.data[0];
      var gp=Object.keys(GATES).filter(function(k){var s=so.filter(function(x){return x.day==k})[0];return s&&s.result==='pass'}).length;
      var h='<div class="box"><h2>'+E(em)+'</h2><p class="muted">Last active '+(t.last_active?dt(t.last_active):'never')+'</p><div class="row"><div><div class="big">'+t.days_done+' / 25</div><div class="muted">days marked complete</div></div><div><div class="big">'+gp+' / '+NG+'</div><div class="muted">gates passed</div></div></div>'
      +'<h3>Suggested checks (advisory)</h3><span class="chip '+(t.days_done>=25?'ok':'no')+'">All 25 days complete</span><span class="chip '+(gp>=NG-1?'ok':'no')+'">Gates passed before the final review</span></div>';
      h+='<div class="box"><h2>Sign-offs recorded</h2><table style="width:100%"><tr><th align="left">Gate</th><th align="left">Result</th><th align="left">Date</th></tr>';
      Object.keys(GATES).forEach(function(k){var s=so.filter(function(x){return x.day==k})[0];h+='<tr><td>'+E(GATES[k])+'</td><td>'+(s?E(s.result):'Not recorded')+'</td><td>'+(s?dt(s.signed_at):'')+'</td></tr>'});
      h+='</table></div><div class="box"><h2>Record a sign-off</h2><label>Gate</label><select id="gd">'+Object.keys(GATES).map(function(k){return '<option value="'+k+'">'+E(GATES[k])+'</option>'}).join('')+'</select><div id="gc" class="muted"></div><label>Result</label><select id="rs"><option value="pass">Pass</option><option value="repeat">Repeat</option></select><label>Feedback to the trainee</label><textarea id="fb" style="min-height:90px"></textarea><button class="b" type="button" id="so">Record sign-off</button><div id="sm" class="muted"></div></div>';
      h+='<div class="box"><h2>Certificate</h2>'+(cert?'<p><b>'+E(cert.cert_no)+'</b> issued to '+E(cert.full_name)+' on '+dt(cert.issued_at)+(cert.revoked?' (REVOKED)':'')+'</p><button class="b alt" type="button" id="rv">'+(cert.revoked?'Reinstate':'Revoke')+'</button>':'<p class="muted">A certificate can be issued only after a Day 25 Pass is recorded.</p><label>Name as it should appear</label><input type="text" id="cn"><button class="b" type="button" id="ci">Issue certificate</button>')+'<div id="cm" class="muted"></div></div>';
      out.innerHTML=h;
      var gsel=out.querySelector('#gd'),gcs=out.querySelector('#gc');function showG(){var L=(window.D30.gates||{})[gsel.value]||[];gcs.innerHTML=L.length?'<b>Criteria:</b><ul style="margin:4px 0 0 18px">'+L.map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ul>':''}gsel.onchange=showG;showG();
      var me2=me().email;
      var b=out.querySelector('#so');if(b)b.onclick=async function(){var res=out.querySelector('#rs').value,fb=out.querySelector('#fb').value,gd=+out.querySelector('#gd').value;
        var rr=await sb().from('sox_signoff').upsert({email:em,day:gd,signed_by_email:me2,result:res,feedback:fb,evidence_note:'Course app: '+t.days_done+'/25 days complete',signed_at:new Date().toISOString()});
        out.querySelector('#sm').textContent=rr.error?'Could not save: '+rr.error.message:'Saved. Look the trainee up again to refresh.'};
      var c=out.querySelector('#ci');if(c)c.onclick=async function(){var nm=out.querySelector('#cn').value.trim();if(!nm){out.querySelector('#cm').textContent='Enter the name first.';return}
        var rr=await sb().from('sox_certificates').insert({email:em,full_name:nm,issued_by_email:me2});
        out.querySelector('#cm').textContent=rr.error?'Could not issue: '+(rr.error.message||'a Day 25 Pass is required first.'):'Certificate issued. Look the trainee up again to see the number.'};
      var v=out.querySelector('#rv');if(v)v.onclick=async function(){var rr=await sb().from('sox_certificates').update({revoked:!cert.revoked}).eq('email',em);out.querySelector('#cm').textContent=rr.error?'Could not update.':'Updated. Look the trainee up again.'};
    }catch(e){out.innerHTML='<div class="warn">Lookup failed: '+E(e.message||e)+'</div>'}
  }}});
window.tkVerify=async function(no,el){
  el.innerHTML='<div class="tk"><h1>Certificate check</h1><div class="box muted">Checking...</div></div>';
  var h='';
  try{var r=await sb().rpc('sox_verify_cert',{p_no:no}),row=r&&r.data&&r.data[0];
    if(row&&row.valid)h='<div class="box"><span class="chip ok">Valid certificate</span><h2>'+E(row.full_name)+'</h2><p>Completed the 25-day training programme <b>SAP Controls 360</b> (TIB Systems LLC), issued '+dt(row.issued_at)+'.</p><p class="muted">Certificate no. '+E(no.toUpperCase())+'. This confirms completion of training, not employment.</p></div>';
    else if(row)h='<div class="box"><span class="chip no">Revoked</span><p>This certificate number exists but has been withdrawn by TIB Systems LLC.</p></div>';
    else h='<div class="box"><span class="chip no">Not found</span><p>No certificate matches <b>'+E(no)+'</b>. Check the number and try again.</p></div>';
  }catch(e){h='<div class="box"><p>Could not check right now. Try again later.</p></div>'}
  el.innerHTML='<div class="tk"><h1>Certificate check</h1>'+h+'<p class="muted">TIB Systems LLC</p></div>';
};
})();
