// Runs the speech models off the main thread. One woman's and one man's voice (ISSAI KazakhTTS, CC BY 4.0).
importScripts('ort.wasm.min.js');
ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;ort.env.wasm.wasmPaths=self.location.href.replace(/[^\/]*$/,'');
const S={};
async function get(name){ // read with progress
 const r=await fetch(name+'.onnx');if(!r.ok)throw new Error('model '+r.status);if(!r.body)return new Uint8Array(await r.arrayBuffer());
 const rd=r.body.getReader(),a=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;postMessage({load:name,n})}
 const o=new Uint8Array(n);let p=0;for(const c of a){o.set(c,p);p+=c.length}return o}
const need=n=>S[n]=S[n]||get(n).then(b=>ort.InferenceSession.create(b,{executionProviders:['wasm'],graphOptimizationLevel:'all'}));
let q=Promise.resolve();
onmessage=({data:{id,model,ids,len}})=>{q=q.then(async()=>{try{const s=await need(model);if(!ids)return postMessage({id,ready:model});
 const o=await s.run({input:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,ids.length]),input_lengths:new ort.Tensor('int64',BigInt64Array.of(BigInt(ids.length)),[1]),scales:new ort.Tensor('float32',Float32Array.of(.3,len,.3),[3])});
 const a=Float32Array.from(o[s.outputNames[0]].data);postMessage({id,a},[a.buffer])}catch(e){delete S[model];postMessage({id,err:String(e&&e.message||e)})}})};
