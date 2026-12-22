// Game files: network first, saved copy when offline. Voices: saved after first use.
const V='tofiq-3',VOICE='tofiq-voice-1';
const CORE=['./','index.html','capacitor.js','native.js','art.js','art2.js','art3.js','words.js','words2.js','voice.js','dialects.js','skills.js','talk.js','move.css','games.js','game.js','fonts/fonts.css','manifest.webmanifest','icons/icon-192.png','privacy.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tofiq-')&&x!==V&&x!==VOICE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const big=/\/voice\/.*\.(onnx|wasm)$/.test(u.pathname);
 e.respondWith((async()=>{const c=await caches.open(big?VOICE:V);
  if(big){const h=await c.match(r);if(h)return h}
  try{const n=await fetch(r);if(n.ok&&n.status===200)e.waitUntil(c.put(r,n.clone()).catch(()=>{}));return n}
  catch(x){return await c.match(r,{ignoreSearch:true})||Response.error()}})())});
