/* SAP Controls 360: the same "Apps" menu in every app */
(function(){
var L=[['My Courses','https://www.tibgrcprof.com/my-courses'],['1. Reader','https://tib-sox-tester-reader-package.vercel.app'],['2. Watch-Along','https://sox-tester-reader-package-watch-alo.vercel.app'],['3. SAP Navigation','https://sox-tester-navigation.vercel.app'],['4. Advanced Watch-Along','https://advanced-controls-skills-watch-alon.vercel.app'],['5. Advanced Skills (practice)','https://tib-advanced-controls-skills.vercel.app'],['6. Interview Simulator','https://sap-controls-interview-simulator.vercel.app']];
function go(){var h=document.querySelector('body>.top')||document.querySelector('header');var w=document.createElement('span');
w.style.cssText=h?'position:relative;display:inline-block;margin-left:10px':'position:fixed;right:10px;top:10px;z-index:9999';
var b=document.createElement('button');b.type='button';b.textContent='\u2630 Apps';b.style.cssText='font:700 14px system-ui,sans-serif;background:#fff;color:#0b3a66;border:1px solid #9bb4cc;border-radius:6px;padding:5px 10px;cursor:pointer';
var m=document.createElement('div');m.style.cssText='display:none;position:fixed;z-index:10000;background:#fff;border:1px solid #9bb4cc;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.2);min-width:210px;padding:4px';
L.forEach(function(x){var a=document.createElement('a');a.textContent=x[0];a.href=x[1];var on=x[1].indexOf('//'+location.hostname)>-1;a.style.cssText='display:block;padding:9px 12px;font:'+(on?'700':'400')+' 14px system-ui,sans-serif;color:#0b3a66;text-decoration:none;text-align:left';m.appendChild(a)});
b.onclick=function(e){e.stopPropagation();if(m.style.display==='block'){m.style.display='none';return}var r=b.getBoundingClientRect();m.style.display='block';m.style.top=(r.bottom+4)+'px';m.style.left=Math.max(6,Math.min(r.left,window.innerWidth-m.offsetWidth-6))+'px'};
document.addEventListener('click',function(){m.style.display='none'});
w.appendChild(b);document.body.appendChild(m);(h||document.body).appendChild(w)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
