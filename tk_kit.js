/* SOX Toolkit: story bank, first-week playbook, interview practice, résumé bullets. All stored on this device. */
(function(){
var E=window.tkEsc,S=window.tkStore;
function copy(t,b){try{navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Select and copy by hand'}}
/* ---- Story bank ---- */
var ST=[
['Finding a real exception','Tell about a test where you found an exception. What was the control, how many records, what did you find, and how did you prove it?'],
['A population that did not agree','Tell about a file whose record count did not match. What did you do, and who did you ask?'],
['Using business days','Tell about a deadline test (leavers, approvals, reviews). How did you measure the delay?'],
['Reviewing someone else’s work','Tell about reviewing a workpaper (Lab 12). What did you check first, and what comment helped most?'],
['Deciding how serious a finding is','Tell about a finding you ranked (Gate 4). How did you decide it was more or less serious than another?'],
['Learning something new fast','Tell about moving from Thornfield to Northbridge. What carried over and what was different?']];
window.TKM.push({id:'story',label:'Story bank',
 html:function(){var d=S.get('story',{});var h='<div class="box"><h2>Story bank</h2><p class="muted">Write six short stories from your own work in the course. Use the order: control, what you tested, what you found, what you did. Keep each to five or six lines. They are saved on this device.</p></div>';
  ST.forEach(function(s,i){h+='<div class="box"><h3>'+(i+1)+'. '+E(s[0])+'</h3><p class="muted">'+E(s[1])+'</p><textarea data-k="'+i+'" rows="5">'+E(d[i]||'')+'</textarea></div>'});
  return h+'<button class="b" type="button" id="stcp">Copy all stories</button>'},
 init:function(r){r.querySelectorAll('textarea[data-k]').forEach(function(t){t.oninput=function(){var d=S.get('story',{});d[t.getAttribute('data-k')]=t.value;S.set('story',d)}});
  r.querySelector('#stcp').onclick=function(){var d=S.get('story',{});copy(ST.map(function(s,i){return (i+1)+'. '+s[0]+'\n'+(d[i]||'')}).join('\n\n'),this)}}});
/* ---- First-week playbook ---- */
var PB=[['Before day 1',['Ask who your reviewer is and how they like to be updated.','Ask which systems and files you can use, and who gives access.','Read the test list or audit plan for your area.']],
['Day 1',['Set up your tracker and logs, as you did on Day 6.','Write down the controls you are asked to test, in your own words.','Ask what the deadline is for each test.']],
['Days 2 and 3',['Get the data. Prove the record count before you test.','Keep the extraction log: who, when, which report, which selection.','Work on a copy. Never change the source file.']],
['Days 4 and 5',['Test, list exceptions with evidence, and write the conclusion.','Show your reviewer one finished workpaper early, not five at the end.','Write one five-part finding for your worst exception.']],
['End of week',['Tell your reviewer what is done, what is open and what you need.','Keep a list of questions you could not answer, and ask them.','Add one new story to your story bank.']]];
window.TKM.push({id:'play',label:'First week',
 html:function(){var d=S.get('play',{});var h='<div class="box"><h2>Your first week on the job</h2><p class="muted">Tick each item as you go. It is saved on this device.</p></div>';
  PB.forEach(function(g,gi){h+='<div class="box"><h3>'+E(g[0])+'</h3>';g[1].forEach(function(t,i){var k=gi+'_'+i;h+='<label style="display:block;margin:6px 0"><input type="checkbox" data-k="'+k+'"'+(d[k]?' checked':'')+'> '+E(t)+'</label>'});h+='</div>'});return h},
 init:function(r){r.querySelectorAll('input[data-k]').forEach(function(c){c.onchange=function(){var d=S.get('play',{});d[c.getAttribute('data-k')]=c.checked;S.set('play',d)}})}});
/* ---- Interview practice ---- */
var Q=[
['What is a control test and what does it prove?','A control test checks whether a control operated as described, over a period, using evidence. It proves operation, not just that a policy exists.'],
['What do you do first when you receive a file from a client?','Validate it: prove the record count, check the date range and columns, and look for blanks and duplicates. Work on a copy.'],
['How do you know your population is complete?','Compare the record count with the source, and compare to an independent list, for example HR leavers against system users.'],
['What is IPE and how do you test it?','Information produced by the entity. Check that it is complete and accurate, and that the report that made it is reliable.'],
['How do you test that leavers lost access in time?','Take the leaver list as the population, match each to the access removal, count working days against the limit, and list the exceptions.'],
['What makes a good exception?','It is specific, shows the record and where it came from, says why it fails the control, and can be checked by someone else.'],
['What are the levels of deficiency?','Control deficiency, significant deficiency and material weakness. The level depends on likelihood, size and compensating controls.'],
['How do you review a colleague’s workpaper?','Source and count first, then the test, then each exception against its evidence, then whether the conclusion follows. Say what to change.'],
['Why do Firefighter sessions matter?','They give broad emergency access. Each session needs a reason, a log and a review, or the access can be misused unseen.'],
['What is the difference between test of design and test of operation?','Design asks whether the control, if it works, would address the risk. Operation asks whether it worked in practice.'],
['How do you decide whether you can rely on a service organisation report?','Check that it covers the period and scope, understand any exceptions, and check the client does the controls the report expects of it.'],
['Tell me about a time you found a problem and what you did.','Use a story from your story bank: control, test, finding, action.']];
var qi=-1;
window.TKM.push({id:'mock',label:'Interview practice',
 html:function(){return '<div class="box"><h2>Interview practice</h2><p class="muted">Answer aloud first. Then write your answer, then compare with the key points. Order your answer: control, what you tested, what you found, what you did.</p><div id="mq" class="qq"></div><textarea id="ma" rows="5" placeholder="Your answer"></textarea><div><button class="b" type="button" id="mn">New question</button><button class="b alt" type="button" id="ms">Show key points</button></div><div id="mk" class="ans" style="display:none"></div></div>'},
 init:function(r){var q=r.querySelector('#mq'),a=r.querySelector('#ma'),k=r.querySelector('#mk');
  function nx(){var n;do{n=Math.floor(Math.random()*Q.length)}while(n===qi&&Q.length>1);qi=n;q.textContent=Q[n][0];a.value='';k.style.display='none'}
  r.querySelector('#mn').onclick=nx;r.querySelector('#ms').onclick=function(){if(qi<0)return;k.textContent=Q[qi][1];k.style.display='block'};nx()}});
/* ---- Résumé bullets ---- */
window.TKM.push({id:'cv',label:'Résumé bullets',
 html:function(){return '<div class="box"><h2>Résumé bullet builder</h2><p class="muted">Fill in what you did. It builds one clear bullet. Only write numbers that are true for your own work.</p><div class="row"><div><label>Control tested</label><input type="text" id="cc" placeholder="for example, leaver access removal"></div><div><label>Records tested</label><input type="text" id="cr" placeholder="for example, 240"></div><div><label>Exceptions found</label><input type="text" id="ce" placeholder="for example, 6"></div><div><label>Result or action</label><input type="text" id="ca" placeholder="for example, wrote a finding and a remediation plan"></div></div><button class="b" type="button" id="cb">Build bullet</button><div id="co" class="ans" style="display:none"></div><button class="b alt" type="button" id="cx" style="display:none">Copy</button></div>'},
 init:function(r){var o=r.querySelector('#co'),x=r.querySelector('#cx');
  r.querySelector('#cb').onclick=function(){var c=r.querySelector('#cc').value.trim(),n=r.querySelector('#cr').value.trim(),e=r.querySelector('#ce').value.trim(),a=r.querySelector('#ca').value.trim();
   if(!c){o.textContent='Write the control you tested first.';o.style.display='block';x.style.display='none';return}
   var t='Tested '+c+(n?' across '+n+' records':'')+(e?', identified '+e+' exception'+(e==='1'?'':'s'):'')+(a?', and '+a:'')+'.';o.textContent=t;o.style.display='block';x.style.display='inline-block'};
  x.onclick=function(){copy(o.textContent,x)}}});
})();
