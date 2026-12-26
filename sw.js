// Game files: fresh copy when the network answers quickly, saved copy otherwise. Voice models are kept by voice/worker.js.
const V='tofiq-14',VOICE='tofiq-voice-1';
const CORE=['./','index.html','capacitor.js','native.js','art.js','art2.js','art3.js','places.js','music.js','words.js','words2.js','voice.js','dialects.js','skills.js','talk.js','config.js','ai.js','brain.js','move.css','games.js','game.js','intro.js','voice-worker.js?v=3','voice/ort.wasm.min.js','fonts/fonts.css','manifest.webmanifest','icons/icon-192.png','privacy.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tofiq-')&&x!==V&&x!==VOICE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||/\.(onnx|wasm)$/.test(u.pathname))return;
 const fixed=/voice-worker|\/(voice|fonts|icons)\//.test(u.pathname);
 e.respondWith((async()=>{const c=await caches.open(V),h=await c.match(r);if(fixed&&h)return h;
  const net=fetch(r).then(n=>{if(n.ok&&n.status===200)e.waitUntil(c.put(r,n.clone()).catch(()=>{}));return n});
  const old=h||await c.match(r,{ignoreSearch:true});if(!old)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>old),new Promise(y=>setTimeout(()=>y(old),2500))])})())});
