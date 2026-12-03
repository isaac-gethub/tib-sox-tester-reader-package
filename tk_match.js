/* SOX Toolkit: advert matcher. Paste an advert; see which course skills it asks for and what is missing. Runs on this device only. */
(function(){
var E=window.tkEsc;
var SK=[
['Access provisioning and terminations','Days 12, 22, 23',['user access','provisioning','terminat','leaver','joiner','deprovision','access removal','access request']],
['Privileged and emergency access','Days 13, 19',['privileged','firefighter','emergency access','sap_all','super user','sensitive access','debug']],
['User access review','Day 13',['access review','user access review','recertif','entitlement review']],
['Segregation of duties','Days 16, 19, 20',['segregation of duties','separation of duties','sod','conflicting','role design']],
['Change management','Day 14',['change management','transport','change control','release','promotion to production','cm ']],
['IT operations','Day 15',['job scheduling','batch job','backup','incident','operations','monitoring','interface']],
['Testing method and workpapers','Days 6 to 11',['workpaper','test of operating','operating effectiveness','test plan','sample','walkthrough','evidence','test procedure']],
['Data and Excel','Days 1 to 4',['excel','pivot','vlookup','xlookup','data analysis','ipe','information produced','population','extract']],
['Design of controls and COSO','Days 16, 17',['coso','design effectiveness','test of design','control design','risk and control matrix','rcm','control statement']],
['Findings and deficiencies','Days 5, 9, 21, 24',['deficienc','material weakness','finding','remediation','root cause','exception','management response']],
['Business process controls','Day 18',['purchase to pay','order to cash','journal entr','period end','financial close','p2p','o2c','posting period']],
['SOX and ITGC framework','Days 8 to 10',['sox','sarbanes','itgc','it general control','section 404','pcaob','internal control over financial reporting','icfr']],
['Service organisations','Day 16',['soc 1','soc1','service organi','ssae','isae 3402','type ii']]];
var JT=[
['it sox tester','IT SOX Tester','Entry role (Path 1)'],['sox controls tester','SOX Controls Tester','Entry role (Path 1)'],['it sox analyst','IT SOX Analyst','Entry role (Path 1, permanent)'],['it sox compliance analyst','IT SOX Compliance Analyst','Entry role (Path 1, permanent)'],['access review analyst','SOX IT Controls and Access Review Analyst','Entry role (Path 1, access focus)'],['it audit consultant','IT Audit Consultant (SOX)','Entry role (Path 1, consulting firm)'],
['senior it sox','Senior IT SOX Analyst / Tester','Step up (Path 2)'],['it auditor','IT Auditor','Step up (Path 2)'],['it audit senior consultant','IT Audit Senior Consultant','Step up (Path 2)'],['it audit manager','IT Audit Manager','Step up (Path 2)'],['it audit senior manager','IT Audit Senior Manager','Step up (Path 2)'],['internal audit manager','IT Internal Audit Manager (SOX)','Step up (Path 2)'],
['sap security administrator','SAP Security Administrator','GRC Security (Path 3)'],['sap security analyst','SAP Security Analyst','GRC Security (Path 3)'],['sap security engineer','SAP Security Engineer','GRC Security (Path 3)'],['sap security and grc','SAP Security and GRC Consultant','GRC Security (Path 3)'],['grc analyst','GRC Analyst','GRC Security (Path 3)'],['it risk and compliance','IT Risk and Compliance Manager / Analyst','GRC Security (Path 3)'],
['sap basis','SAP Basis Lead / Administrator','A control owner you would test'],['change manager','IT Change Manager','A control owner you would test'],['sap abap','SAP ABAP Developer','A control owner you would test'],['sap support analyst','SAP Support Analyst (AMS)','Common starting point into SOX testing']];
window.TKM.push({id:'match',label:'Advert matcher',
 html:function(){return '<div class="box"><h2>Advert matcher</h2><p class="muted">Paste a job advert. The tool shows which skills from this course the advert asks for, and which it does not mention. It checks words only, so use it as a guide. Nothing you paste leaves this device.</p><textarea id="mt" rows="8" placeholder="Paste the advert text here"></textarea><div><button class="b" type="button" id="mg">Check match</button></div><div id="mo"></div></div>'},
 init:function(r){var o=r.querySelector('#mo');
  r.querySelector('#mg').onclick=function(){var t=r.querySelector('#mt').value.toLowerCase();
   if(t.replace(/\s/g,'').length<150){o.innerHTML='<div class="warn">Paste more of the advert. Fewer than about 150 characters cannot be matched.</div>';return}
   var hit=[],miss=[];SK.forEach(function(s){var f=s[2].filter(function(w){return t.indexOf(w)>-1});(f.length?hit:miss).push([s,f])});
   var jt=[];JT.forEach(function(j){if(t.indexOf(j[0])>-1)jt.push(j)});var h=jt.length?'<h3>Job titles recognised</h3>'+jt.map(function(j){return '<span class="chip ok">'+E(j[1])+'</span> <span class="muted">'+E(j[2])+'</span><br>'}).join('')+'<p class="muted">Titles come from the JT-01 handout in the Library, checked 18 Nov 2026. Advert titles change, so also search the other wording.</p>':'<p class="muted">No standard job title from JT-01 found. See JT-01 in the Library for the titles to search.</p>';h+='<h3>The advert asks for '+hit.length+' of '+SK.length+' course skills</h3>';
   if(hit.length){h+='<p class="muted">Found in the advert:</p>';hit.forEach(function(x){h+='<span class="chip ok">'+E(x[0][0])+'</span> <span class="muted">'+E(x[0][1])+'. Words: '+E(x[1].join(', '))+'</span><br>'})}
   if(miss.length){h+='<p class="muted" style="margin-top:10px">Not mentioned in the advert:</p>';miss.forEach(function(x){h+='<span class="chip no">'+E(x[0][0])+'</span> '})}
   h+='<div class="warn">If the advert asks for a skill that is not on the list, such as a named tool or a particular framework, you may need to learn it separately. A low match does not mean you cannot apply: use your story bank to show the skills you do have.</div>';
   o.innerHTML=h}}});
})();
