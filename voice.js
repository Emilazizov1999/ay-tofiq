// Ay Tofiq! — ten character voices, made on the player's own device.
/* m base voice · r body size (above 1 = smaller body, higher voice) · len how slowly it is spoken
   vib/vf tremble depth and speed · trem loudness tremble · air breath · drive roughness · hi brightness · gap pause between sentences */
const VOICE={
 elcin:{m:'qadin',r:1.27,len:1.22,hi:2,gap:.14,live:1.5},             // small boy, lively
 leyla:{m:'qadin',r:1.07,len:1.06,hi:2,gap:.18,live:1.2},             // bright young woman
 fatma:{m:'qadin',r:1,len:1,hi:1,gap:.17,live:1.35},                  // young woman, teasing
 sona:{m:'qadin',r:.88,len:1.24,vib:.012,vf:5,air:.07,hi:-2,gap:.42,live:.9}, // very old lady
 tofiq:{m:'kisi',baki:1,r:1.05,len:1,hi:1,gap:.17,live:1.4},              // lively man
 qurban:{m:'kisi',r:1.19,len:1.18,vib:.012,vf:6,hi:2,gap:.24,live:1.6},   // singer
 alim:{m:'kisi',r:.97,len:1.1,hi:-1,gap:.32,live:.8},                 // calm older teacher
 agabala:{m:'kisi',r:.9,len:.98,drive:1.3,hi:0,gap:.15,live:1.3},     // loud, strong
 cefer:{m:'kisi',r:.83,len:.97,hi:-2,gap:.27,live:.9}                 // big, deep
};
/* p pitch · x how far the melody moves · l pace · g loudness · n,w how much the engine may vary */
const FEEL={'':{p:1,x:1,l:1,g:1,n:.6,w:.75},sevinc:{p:1.03,x:1.2,l:.98,g:1,n:.65,w:.8},gulus:{p:1.06,x:1.5,l:.95,g:1.08,n:.7,w:.85},heyret:{p:1.09,x:1.8,l:.96,g:1.12,n:.7,w:.85},kedar:{p:.94,x:.7,l:1.14,g:.8,n:.55,w:.8},utan:{p:1.02,x:.8,l:1.08,g:.74,n:.6,w:.8},yorgun:{p:.93,x:.6,l:1.24,g:.78,n:.55,w:.85},ac:{p:.97,x:1.05,l:1.1,g:.86,n:.6,w:.85},istek:{p:1.03,x:1.35,l:1.02,g:.96,n:.65,w:.8}};
const VoiceBox=(()=>{
 const ID={_:0,'^':1,$:2,' ':3,'!':4,',':8,'.':10,'?':13,'ˈ':120,ɑ:51,b:15,d:17,ʒ:108,t:32,ʃ:96,e:18,æ:39,f:19,ɡ:66,ʀ:93,h:20,x:36,ə:59,ɪ:74,k:23,ɫ:75,l:24,m:25,n:26,o:27,ɵ:85,p:28,ɾ:92,s:31,ʊ:100,u:33,v:34,j:22,z:38};
 const PH={a:'ɑ',b:'b',c:'dʒ',ç:'tʃ',d:'d',e:'e',ə:'æ',f:'f',g:'ɡ',ğ:'ʀ',h:'h',x:'x',ı:'ə',i:'ɪ',j:'ʒ',k:'k',q:'ɡ',l:'ɫ',m:'m',n:'n',o:'o',ö:'ɵ',p:'p',r:'ɾ',s:'s',ş:'ʃ',t:'t',u:'ʊ',ü:'u',v:'v',y:'j',z:'z',w:'v'};
 const CY={а:'a',б:'b',в:'v',г:'g',д:'d',е:'ye',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'ts',ч:'ç',ш:'ş',щ:'ş',ъ:'',ы:'ı',ь:'',э:'e',ю:'yu',я:'ya'};
 const A1=['','bir','iki','üç','dörd','beş','altı','yeddi','səkkiz','doqquz'],A10=['','on','iyirmi','otuz','qırx','əlli','altmış','yetmiş','səksən','doxsan'];
 const num=n=>{if(n===0)return 'sıfır';if(n>999999999)return String(n).split('').map(d=>d==='0'?'sıfır':A1[+d]).join(' ');let s='';for(const[v,w]of[[1e6,'milyon'],[1e3,'min']]){const k=Math.floor(n/v);if(k){s+=(v===1e3&&k===1?'':num(k)+' ')+w+' ';n%=v}}const h=Math.floor(n/100);if(h)s+=(h>1?A1[h]+' ':'')+'yüz ';n%=100;return (s+A10[Math.floor(n/10)]+' '+A1[n%10]).replace(/\s+/g,' ').trim()};
 function clean(t){return t.replace(/\p{Extended_Pictographic}/gu,' ').replace(/https?:\S+/g,' ').replace(/(\d)[\u00a0 ](?=\d{3}\b)/g,'$1').replace(/(\d+)[.,](\d+)/g,(_,a,b)=>num(+a)+' tam '+num(+b)+' ').replace(/(\d+)\s*%/g,(_,a)=>num(+a)+' faiz').replace(/\d+/g,d=>' '+num(+d)+' ').replace(/\+/g,' üstəgəl ').replace(/=/g,' bərabərdir ').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/[а-яё]/g,c=>CY[c]??'').replace(/[âàá]/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/[–—:;()\n]/g,', ').replace(/…|\.{2,}/g,'. ')}
 /* Baku speech: a clear l and a full i, not the dark l and short i of the steppe */
 const BAKI={l:'l',i:'i'},IDX={i:21};
 function ids(t,baki){const o=[1,0];let w='';const flush=()=>{let last=-1;for(let i=0;i<w.length;i++)if('aıoueəiöü'.includes(w[i]))last=i;for(let i=0;i<w.length;i++){let p=PH[w[i]]||'';if(w[i]==='q'&&i===w.length-1&&w.length>2)p='x';if(w[i]==='l'&&/[eəiöü]/.test(w.slice(Math.max(0,i-1),i+2)))p='l';if(baki&&BAKI[w[i]])p=BAKI[w[i]];if(i===last)p='ˈ'+p;for(const c of p)o.push(ID[c]??IDX[c],0)}w=''};
  for(const c of t){if(PH[c])w+=c;else if(' .,!?'.includes(c)){flush();o.push(ID[c],0)}}flush();o.push(2);return o}
 const split=t=>{const o=[];for(let s of clean(t).match(/[^.!?]+[.!?]*/g)||[]){s=s.replace(/\s+/g,' ').replace(/ ([,.!?])/g,'$1').replace(/(,\s*)+/g,', ').replace(/^[,\s]+|[,\s]+$/g,'');while(s.length>130){let i=s.lastIndexOf(',',130);if(i<30)i=s.lastIndexOf(' ',130);if(i<30)i=130;o.push(s.slice(0,i));s=s.slice(i+1).trim()}if(/[a-zçəğıöşü]/.test(s))o.push(/[.!?]$/.test(s)?s:s+'.')}return o};
 /* a short first piece, so the voice starts right away while the rest is being prepared */
 const quick=p=>{const f=p[0];if(typeof f!=='string'||f.length<48)return p;let i=-1;for(let k=f.indexOf(',');k>-1&&k<=70;k=f.indexOf(',',k+1))if(k>=10&&i<28)i=k;if(i<0&&f.length>85){i=f.lastIndexOf(' ',55);if(i<20)i=-1}return i<0?p:[f.slice(0,i).trim()+',',f.slice(i+1).trim(),...p.slice(1)]};
 /* reshape: reading the sound faster or slower moves pitch and body size together; len above cancels the change in pace */
 function shape(x,v,f=FEEL[''],end='.'){const SR=16000,R=v.r*f.p,out=new Float32Array(Math.floor(x.length/(R*.72))+8),k=f.x*(v.live||1),a1=Math.random()*6.28,a2=Math.random()*6.28;let p=0,n=0,br=0,seed=1+Math.floor(Math.random()*9e5),env=0;
  /* melody: statements settle, questions climb at the end, exclamations jump up early */
  const tune=u=>(end==='?'?(u>.68?.17*((u-.68)/.32)**1.4:.02-.05*u):end==='!'?.085*Math.exp(-(((u-.18)/.2)**2))-.07*Math.max(0,u-.5):end===','?.025*u:.03-.075*u)*k;
  for(;p<x.length-3&&n<out.length;n++){const t=n/SR,u=p/x.length,i=p|0,q=p-i,a=x[Math.max(0,i-1)],b=x[i],c=x[i+1],d=x[i+2];let y=b+.5*q*(c-a+q*(2*a-5*b+4*c-d+q*(3*(b-c)+d-a)));
   env+=(Math.abs(y)-env)*.004;if(v.air){seed=(seed*16807)%2147483647;const w=seed/1073741823-1;br+=(w-br)*.55;y+=(w-br)*env*v.air*9}if(v.drive)y=Math.tanh(y*v.drive)/Math.tanh(v.drive);out[n]=y;
   p+=R*(1+tune(u)+.012*Math.sin(t*5.1+a1)+.009*Math.sin(t*11.7+a2)+(v.vib||0)*Math.sin(t*6.283*(v.vf||5)))}
  const o=out.subarray(0,n);let e=0,pk=0;for(const s of o){e+=s*s;pk=Math.max(pk,Math.abs(s))}const g=Math.min(.13/Math.sqrt(e/n+1e-9),.94/(pk+1e-6))*Math.min(1.12,f.g);for(let i=0;i<n;i++)o[i]*=g*Math.min(1,i/80,(n-i)/160);for(let i=0;i<n;i++)if(o[i]>.97||o[i]<-.97)o[i]=Math.sign(o[i])*.97;return o}
 /* laughter, a sigh, a gasp: built from the character's own voice, not read out as letters */
 function laugh(x,v,n){const SR=16000;let bi=0,be=0;const L=1500;for(let i=0;i+L<x.length;i+=160){let e=0;for(let j=i;j<i+L;j+=4)e+=x[j]*x[j];if(e>be){be=e;bi=i}}
  const out=[];let br=0;for(let k=0;k<n;k++){const r=v.r*(1.3-.075*k+(Math.random()-.5)*.07),d=Math.floor(SR*(.085+.02*Math.random())),g=(k?1-.09*k:.8);
   const h=Math.floor(SR*(.055+.02*Math.random()));for(let i=0;i<h;i++){const w=Math.random()*2-1;br+=(w-br)*.35;out.push((w-br)*.035*g*Math.sin(Math.PI*i/h))}
   for(let i=0,p=bi;i<d;i++,p+=r*(1.06-.14*i/d)){const j=Math.min(x.length-2,p|0),q=p-(p|0);out.push((x[j]*(1-q)+x[j+1]*q)*g*Math.sin(Math.PI*Math.min(1,(i+30)/(d+30)))**.7)}}
  let pk=1e-6;for(const s of out)pk=Math.max(pk,Math.abs(s));return Float32Array.from(out,s=>s*.55/pk)}
 function breath(kind){const SR=16000,d=Math.floor(SR*(kind==='sigh'?.62:.2)),o=new Float32Array(d);let a=0,b=0;for(let i=0;i<d;i++){const u=i/d,w=Math.random()*2-1,c=kind==='sigh'?.5-.34*u:.3+.4*u;a+=(w-a)*c;b+=(a-b)*.08;o[i]=(a-b)*(kind==='sigh'?.13*Math.sin(Math.PI*u**.6):.1*u**1.5*(1-u**8))}return o}
 let W=null,dead=false,deadAt=0,fails=0,seq=0,run=0,src=[],ctx=null,fin=null,beat=0;const wait={},cache=new Map(),loading={},PATH=['voice-worker.js?v=3','voice/worker.js?v=2'];let pi=0,alive=false;
 function boot(){if(W)return;try{W=new Worker(PATH[pi])}catch{dead=true;deadAt=Date.now();return}
  W.onerror=e=>{e.preventDefault?.();if(!alive)pi=1-pi;restart('worker')};W.onmessage=({data:d})=>{alive=true;beat=Date.now();if(d.load){api.onprogress?.(d.load,d.n);return}const w=wait[d.id];delete wait[d.id];if(w)d.err?w[1](new Error(d.err)):w[0](d.a)}}
 /* a phone may silently stop the voice engine while the app is in the background: start a new one instead of going mute */
 function restart(why){W?.terminate();W=null;api.ready={};for(const k in loading)delete loading[k];for(const k in wait){wait[k][1](new Error(why));delete wait[k]}}
 const ask=(m,limit=20000)=>new Promise((y,n)=>{boot();if(!W)return n(new Error('worker'));const id=++seq,mine=W;beat=Date.now();const t=setInterval(()=>{if(!wait[id])clearInterval(t);else if(Date.now()-beat>limit){clearInterval(t);if(W===mine)restart('timeout')}},500);wait[id]=[y,n];W.postMessage({id,...m})});
 const nap=ms=>new Promise(r=>setTimeout(r,ms));
 const raw=(m,s,len,f,b)=>ask({model:m,ids:ids(s,b),len,n:f.n,w:f.w});
 async function make(who,s,mood=''){const f=FEEL[mood]||FEEL[''],k=who+'|'+mood+'|'+(s.laugh?'~'+s.laugh+s.n:s.breath?'~'+s.breath:s);if(cache.has(k))return cache.get(k);const v=VOICE[who];let a;
  if(s.breath)a=breath(s.breath);else if(s.laugh)a=laugh(await raw(v.m,s.laugh==='i'?'hi':'ha',1.9,FEEL['']),v,s.n);else a=shape(await raw(v.m,s,v.len*v.r*f.l*f.p,f,v.baki),v,f,s.slice(-1));
  cache.set(k,a);if(cache.size>60)cache.delete(cache.keys().next().value);return a}
 /* text → sentences with the laughs taken out and the mood's own sounds put in */
 function act(text,mood){const o=[];let at=0,had=false;const R=/\b(?:h[aəiı]h?[\s,-]*){2,}[!.…]*/gi;for(const m of text.matchAll(R)){o.push(...split(text.slice(at,m.index)));o.push({laugh:/[iı]/i.test(m[0])?'i':'a',n:Math.min(7,Math.max(3,(m[0].match(/h/gi)||[]).length+1))});had=true;at=m.index+m[0].length}
  const rest=split(text.slice(at));o.push(...rest);const n=text.length;
  if(mood==='gulus'&&!had&&n<260&&Math.random()<.55)o.push({laugh:'a',n:4});if((mood==='kedar'||mood==='yorgun'&&Math.random()<.6)&&n<260)o.unshift({breath:'sigh'});if(mood==='heyret'&&n<200&&Math.random()<.5)o.unshift({breath:'gasp'});return o}
 const api={onprogress:null,get dead(){return dead},ready:{},
  async wake(){if(!W)return;try{await ask({ping:1},2500)}catch{}},
  /* fetches the voice this character needs; false when this device cannot run it */
  prepare(who){const m=VOICE[who].m;if(api.ready[m])return Promise.resolve(true);if(dead&&Date.now()-deadAt<15000)return Promise.resolve(false);dead=false;
   return loading[m]=loading[m]||(async()=>{for(let i=0;i<3;i++){try{await ask({model:m},30000);fails=0;delete loading[m];return api.ready[m]=true}catch(e){api.error=e.message;await nap(400+i*1500)}}delete loading[m];if(++fails>1){dead=true;deadAt=Date.now()}return false})()},
  stop(){run++;W?.postMessage({drop:seq+1});for(const s of src)try{s.stop()}catch{}src=[];fin?.(false);fin=null},
  /* speaks sentence by sentence; onStart fires with the first sound; resolves true when it was all heard */
  async speak(who,text,getAc,onStart,mood=''){api.stop();const me=run,v=VOICE[who];let ac=null,at=0,first=true;const parts=quick(act(text,mood));
   for(let i=0;i<parts.length;i++){let a;try{a=await make(who,parts[i],mood)}catch(e){if(me!==run||e.message==='dropped')return false;if(!await api.prepare(who)||me!==run)return false;a=await make(who,parts[i],mood)}if(me!==run)return false;
    if(!ac){for(let k=0;;k++){ac=getAc();if(ac?.state==='running')break;if(k>40||!ac)return false;await nap(100);if(me!==run)return false}ctx=ac}
    const b=ac.createBuffer(1,a.length,16000);b.copyToChannel(a,0);const s=ac.createBufferSource(),f=ac.createBiquadFilter();f.type='highshelf';f.frequency.value=2600;f.gain.value=v.hi||0;s.buffer=b;s.connect(f).connect(ac.destination);at=Math.max(at,ac.currentTime+.02);s.start(at);src.push(s);if(first){first=false;onStart?.()}at+=b.duration+(/,$/.test(parts[i])?.05:v.gap)}
   if(!ac)return false;
   const left=Math.max(0,at-v.gap-ac.currentTime);return new Promise(r=>{fin=r;setTimeout(()=>{if(me===run){fin=null;src=[];r(true)}},left*1000)})},
  async render(who,text,mood){const o=[];for(const s of act(text,mood))for(const y of await make(who,s,mood))o.push(y);return o},split,ids,clean};
 return api})();
