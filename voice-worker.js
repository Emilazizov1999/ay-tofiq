// Runs the speech models off the main thread. One woman's and one man's voice (ISSAI KazakhTTS, CC BY 4.0).
importScripts("voice/ort.wasm.min.js");
const BASE=self.location.href.replace(/[^\/]*$/,"")+"voice/";
ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
const S={};let minId=0;
/* The big files are kept on the phone by this worker itself, so the very first download already counts */
async function file(name,type,report){const url=BASE+name;let c=null;try{c=await caches.open('tofiq-voice-1');const h=await c.match(url,{ignoreVary:true});if(h){const b=await h.arrayBuffer();if(b.byteLength>1e6)return b}}catch{}
 const r=await fetch(url);if(!r.ok)throw new Error('net '+r.status);let b;
 if(!r.body)b=await r.arrayBuffer();else{const rd=r.body.getReader(),a=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;postMessage({load:report,n})}const o=new Uint8Array(n);let p=0;for(const x of a){o.set(x,p);p+=x.length}b=o.buffer}
 try{await c?.put(url,new Response(b,{headers:{'content-type':type,'content-length':String(b.byteLength)}}))}catch{}return b}
let engine=null;
const needEngine=()=>engine=engine||file('ort-wasm-simd.wasm','application/wasm','engine').then(b=>{ort.env.wasm.wasmPaths={'ort-wasm-simd.wasm':URL.createObjectURL(new Blob([b],{type:'application/wasm'}))}}).catch(e=>{engine=null;throw e});
/* optimisation off: starts three times faster and speaks just as fast */
const need=n=>S[n]=S[n]||Promise.all([file(n+'.onnx','application/octet-stream',n),needEngine()]).then(async([b])=>{const s=await ort.InferenceSession.create(new Uint8Array(b),{executionProviders:['wasm'],graphOptimizationLevel:'disabled'});await say(s,[1,0,14,0,24,0,2],1);return s}).catch(e=>{delete S[n];throw e});
async function say(s,ids,len,n=.6,w=.75){const o=await s.run({input:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,ids.length]),input_lengths:new ort.Tensor('int64',BigInt64Array.of(BigInt(ids.length)),[1]),scales:new ort.Tensor('float32',Float32Array.of(n,len,w),[3])});return Float32Array.from(o[s.outputNames[0]].data)}
let q=Promise.resolve();
onmessage=({data:{id,model,ids,len,n,w,drop,ping}})=>{if(drop){minId=drop;return}if(ping)return postMessage({id,ready:1});
 if(!ids){need(model).then(()=>postMessage({id,ready:model}),e=>postMessage({id,err:String(e&&e.message||e)}));return}
 q=q.then(async()=>{await new Promise(r=>setTimeout(r));if(id<minId)return postMessage({id,err:'dropped'});
 try{const a=await say(await need(model),ids,len,n,w);postMessage({id,a},[a.buffer])}catch(e){postMessage({id,err:String(e&&e.message||e)})}})};
