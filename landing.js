/* Landing page content for the SAP Controls 360 course. */
window.D30L={asOf:'December 2026',demo:'',jobs:[],
map:[
['Test access controls: provisioning, terminations, access reviews, Firefighter','12, 13, 19, 20'],
['Test change management: transports, client settings, emergency changes','14, 20'],
['Test IT operations: job failures, backups, interfaces','15, 20'],
['Test design: COSO mapping, requirement to control, review a workpaper','16, 17'],
['Walk through business processes: purchase-to-pay, order-to-cash, financial close','18'],
['Handle data properly: extract it or validate client-supplied data, prove the count','1 to 5, 22 to 24'],
['Write evidence-quality workpapers and five-part findings','5, 21, 24'],
['Present yourself for SOX tester roles: job titles, skills and interview practice','25']],
gaps:'This course trains the testing skills that SOX and ITGC tester roles list. It does not guarantee a job offer, but it does give you the evidence, the vocabulary and the practice that interviews reward.',
feats:[['\ud83d\udcc5','Twenty-five guided days','A numbered day with an objective, a safety gate, the documents to open and steps to tick off. A prep block, a foundations block, two full cases and a capstone.'],
['\ud83d\udcda','A full library','Procedure manuals, practice workbooks, case stories and lab files, all in one place behind your sign-in.'],
['\ud83e\uddea','Real test labs','Thirty labs on two client cases, Thornfield and Northbridge, with client-supplied data you test yourself.'],
['\u270e','Notes that follow you','A notes panel on every day, saved to your account, so your notes become a personal runbook.'],
['\u2705','Gates and sign-off','Your instructor reviews your work at the gates and records your sign-off. A certificate is issued after Day 25.'],
['\ud83d\udcc4','Proof pack','A printable page of your own progress and evidence to take into interviews.']],
flow:[['Read','The guide and the objective.'],['Open','The day\u2019s files from the Library.'],['Do','The numbered steps on the practice data.'],['Prove','Evidence you can show.'],['Review','Your instructor signs off.']]};
window.landLoad=async function(sb,done){
  try{var r=await sb.rpc('sox_landing_jobs');var rows=r&&r.data;
    if(rows&&rows.length>=3){
      function fd(x){try{return new Date(x+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}}
      var seen='';rows.forEach(function(x){if(x.seen&&x.seen>seen)seen=x.seen});
      window.D30LIVE={asOf:seen?fd(seen):window.D30L.asOf,jobs:rows.slice(0,6).map(function(x){
        var sk=(x.skills||[]);
        return {t:x.title,c:(x.country?x.country+' \u00b7 ':'')+x.advertiser,l:x.location||'',m:'Found on '+(x.source_site||'a job site'),p:x.posted_date?'Posted '+fd(x.posted_date):'Seen '+fd(x.seen),u:x.source_url,
          s:sk.length?'The advert mentions: '+sk.join(', ')+'. Compare these with the skills table below to see which days train them.':'Open the posting to read the full requirements.',k:sk.slice(0,4)}})};
      if(done)done()}
  }catch(e){}
};
window.landHtml=function(){
var L=window.D30L,D=window.D30||{days:[]};
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var steps=0,quiz=0,terms=0,iq=0,P=window.D30P||{},Q=window.D30Q||{};D.days.forEach(function(d){quiz+=(d.quiz||[]).length;(d.proc||[]).forEach(function(x){if(x.k==='step')steps++})});Object.keys(P).forEach(function(k){if(+k>=1&&+k<=25)terms+=(P[k].terms||[]).length});Object.keys(Q).forEach(function(k){iq+=(Q[k]||[]).length});
var h='<div class="land">';
h+='<header class="hero"><div class="eyebrow">TIB Systems LLC \u00b7 SOX and ITGC testing</div><h1>Twenty-five days to work as a SOX tester. Evidence you can show in the interview.</h1><p class="lead">SOX and ITGC tester roles ask for the same daily skills: test access, change and operations controls, handle data properly, write workpapers an auditor accepts and explain a finding. This course trains them on two real-style client cases.</p><div class="ctas"><button type="button" class="btn" data-land="signin">'+(window.D30HASSES?'Continue my course':'Sign in and start Day 1')+'</button>'+(window.D30LIVE?'<a class="btn alt" href="#jobs" data-land="jobs">See the live jobs</a>':'')+(window.D30L.demo?'<a class="btn alt" href="'+E(window.D30L.demo)+'" target="_blank" rel="noopener noreferrer">Watch the demo</a>':'')+'</div></header>';
h+='<div class="stats"><div><b>25</b><span>days</span></div><div><b>'+steps+'</b><span>guided steps</span></div><div><b>'+terms+'</b><span>terms explained</span></div><div><b>'+(quiz+iq)+'</b><span>quiz and interview questions</span></div></div>';
if(window.D30LIVE){var LV=window.D30LIVE;h+='<section class="ls" id="jobs"><h2>What employers are hiring for right now</h2><p class="sub">Recent SOX, ITGC and controls-testing postings from our job-advert database. Latest capture: '+E(LV.asOf)+'. Each one lists skills this course teaches. Postings close, so follow the link for the current status.</p><div class="jobs">';
LV.jobs.forEach(function(j){h+='<article class="jb"><div class="jc">'+E(j.c)+'</div><h3>'+E(j.t)+'</h3><div class="jm">'+E(j.l)+' \u00b7 '+E(j.m)+'</div><p>'+E(j.s)+'</p><div class="kk">'+j.k.map(function(x){return '<span>'+E(x)+'</span>'}).join('')+'</div><div class="jf"><span>'+E(j.p)+'</span><a href="'+E(j.u)+'" target="_blank" rel="noopener noreferrer">View posting \u203a</a></div></article>'});
h+='</div></section>'}
h+='<section class="ls"><h2>The skills testers are hired for, and where this course trains them</h2><p class="sub">Each row is a skill that SOX and ITGC tester roles ask for. The right column shows the days where you practise it.</p><div class="mt"><div class="mr mh"><span>Skill</span><span>Course days</span></div>';
L.map.forEach(function(r){h+='<div class="mr"><span>'+E(r[0])+'</span><span class="dy">Day '+E(r[1])+'</span></div>'});
h+='</div><p class="honest">'+E(L.gaps)+'</p></section>';
h+='<section class="ls"><h2>One day, five moves</h2><p class="sub">Every day follows the same loop.</p><ol class="flow">';
L.flow.forEach(function(f,i){h+='<li><b>'+(i+1)+'. '+E(f[0])+'</b><span>'+E(f[1])+'</span></li>'});
h+='</ol></section>';
h+='<section class="ls"><h2>What is in the course</h2><div class="feats">';
L.feats.forEach(function(f){h+='<div class="ft"><div class="fi">'+f[0]+'</div><div><h3>'+E(f[1])+'</h3><p>'+E(f[2])+'</p></div></div>'});
h+='</div></section>';
h+='<section class="ls end"><h2>Do the work once on real-style data. Answer with confidence every time after.</h2><div class="ctas"><button type="button" class="btn" data-land="signin">'+(window.D30HASSES?'Continue my course':'Sign in and start Day 1')+'</button></div></section>';
h+='</div>';return h};
