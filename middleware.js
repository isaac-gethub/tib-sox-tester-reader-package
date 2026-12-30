// Lesson files are served only to signed-in, enrolled users. Everything not listed in OPEN is locked.
// OPEN = the sign-in page, the engine files and the three free demo days.
const API='https://blfgwysgekfqhcafofhe.supabase.co/rest/v1/rpc/sox_is_enrolled';
const KEY='sb_publishable_ThLetpd4hj49fjce-kXoFA_v4ghwIqV';
const OPEN=new Set(["/","/index.html","/index","/world.js","/storylinks.js","/sim.js","/sim.css","/apps_menu.js","/manifest.json","/sw.js","/icon-192.png","/icon-512.png","/favicon.ico","/demo_data.js","/shots/SX-02_193_start.webp","/shots/SX-04_204_type_tcode.webp","/shots/SX-05_206_type_program.webp","/shots/SX-05_207_stop_screen.webp","/shots/SX-07_210_type_program.webp","/shots/SX-07_211_stop_screen.webp","/shots/v3_S4-13_010_type_tcode.webp","/shots/v3_S4-13_011_stop_screen.webp","/shots/SX-02_200_type_tcode.webp","/shots/SX-02_201_stop_screen.webp","/shots/SX-03_202_type_tcode.webp","/shots/SX-03_203_stop_screen.webp","/audio/cues_d03.json","/audio/d03_s0.mp3","/audio/d03_s1.mp3","/audio/d03_s2.mp3","/audio/d03_s3.mp3","/audio/d03_s4.mp3","/audio/cues_d12.json","/audio/d12_s0.mp3","/audio/d12_s1.mp3","/audio/d12_s2.mp3","/audio/d12_s3.mp3","/audio/d12_s4.mp3","/audio/d12_s5.mp3","/audio/d12_s6.mp3","/audio/cues_d14.json","/audio/d14_s0.mp3","/audio/d14_s1.mp3","/audio/d14_s2.mp3","/audio/d14_s3.mp3","/audio/d14_s4.mp3","/audio/d14_s5.mp3","/audio/d14_s6.mp3"]);
const SEEN=new Map(); // token -> time until which it is trusted
export default async function middleware(req){
  if(OPEN.has(new URL(req.url).pathname))return;
  const m=(req.headers.get('cookie')||'').match(/(?:^|;\s*)wa_at=([A-Za-z0-9._-]+)/);
  if(m){
    if(SEEN.get(m[1])>Date.now())return;
    try{
      const r=await fetch(API,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+m[1],'Content-Type':'application/json'},body:'{}'});
      if(r.ok&&(await r.json())===true){if(SEEN.size>500)SEEN.clear();SEEN.set(m[1],Date.now()+60000);return}
    }catch(e){}
  }
  return new Response('Please sign in.',{status:401,headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}});
}
