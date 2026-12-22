// Ay Tofiq! — ten character voices, made on the player's own device.
/* m base voice · r body size (above 1 = smaller body, higher voice) · len how slowly it is spoken
   vib/vf tremble depth and speed · trem loudness tremble · air breath · drive roughness · hi brightness · gap pause between sentences */
const VOICE={
 elcin:{m:'qadin',r:1.34,len:1.4,vib:.006,vf:5,hi:3,gap:.16},          // small boy
 leyla:{m:'qadin',r:1.09,len:1.12,vib:.003,vf:5,hi:2,gap:.18},         // bright young woman
 fatma:{m:'qadin',r:1,len:1.05,vib:0,vf:5,hi:1,gap:.18},               // young woman
 peri:{m:'qadin',r:.9,len:1.16,vib:.012,vf:4,hi:0,air:.05,gap:.34},    // sly, low, slow
 sona:{m:'qadin',r:.86,len:1.3,vib:.034,vf:5.6,trem:.3,air:.1,hi:-3,gap:.45}, // very old lady
 tofiq:{m:'kisi',r:1.1,len:1.14,vib:0,vf:5,hi:1,gap:.18},              // lively man
 qurban:{m:'kisi',r:1.26,len:1.36,vib:.026,vf:6.5,hi:3,drive:1.6,gap:.24},    // crowing singer
 alim:{m:'kisi',r:.97,len:1.16,vib:.01,vf:4.5,trem:.08,hi:-1,gap:.34}, // calm older teacher
 agabala:{m:'kisi',r:.88,len:.98,vib:0,vf:5,drive:2.6,hi:0,gap:.16},   // loud, strong
 cefer:{m:'kisi',r:.77,len:.9,vib:.004,vf:4,hi:-3,gap:.28}             // huge bear, deep
};
const VoiceBox=(()=>{
 const ID={_:0,'^':1,$:2,' ':3,'!':4,',':8,'.':10,'?':13,'ˈ':120,ɑ:51,b:15,d:17,ʒ:108,t:32,ʃ:96,e:18,æ:39,f:19,ɡ:66,ʀ:93,h:20,x:36,ə:59,ɪ:74,k:23,ɫ:75,l:24,m:25,n:26,o:27,ɵ:85,p:28,ɾ:92,s:31,ʊ:100,u:33,v:34,j:22,z:38};
 const PH={a:'ɑ',b:'b',c:'dʒ',ç:'tʃ',d:'d',e:'e',ə:'æ',f:'f',g:'ɡ',ğ:'ʀ',h:'h',x:'x',ı:'ə',i:'ɪ',j:'ʒ',k:'k',q:'ɡ',l:'ɫ',m:'m',n:'n',o:'o',ö:'ɵ',p:'p',r:'ɾ',s:'s',ş:'ʃ',t:'t',u:'ʊ',ü:'u',v:'v',y:'j',z:'z',w:'v'};
 const CY={а:'a',б:'b',в:'v',г:'g',д:'d',е:'ye',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'ts',ч:'ç',ш:'ş',щ:'ş',ъ:'',ы:'ı',ь:'',э:'e',ю:'yu',я:'ya'};
 const A1=['','bir','iki','üç','dörd','beş','altı','yeddi','səkkiz','doqquz'],A10=['','on','iyirmi','otuz','qırx','əlli','altmış','yetmiş','səksən','doxsan'];
 const num=n=>{if(n===0)return 'sıfır';if(n>999999999)return String(n).split('').map(d=>d==='0'?'sıfır':A1[+d]).join(' ');let s='';for(const[v,w]of[[1e6,'milyon'],[1e3,'min']]){const k=Math.floor(n/v);if(k){s+=(v===1e3&&k===1?'':num(k)+' ')+w+' ';n%=v}}const h=Math.floor(n/100);if(h)s+=(h>1?A1[h]+' ':'')+'yüz ';n%=100;return (s+A10[Math.floor(n/10)]+' '+A1[n%10]).replace(/\s+/g,' ').trim()};
 function clean(t){return t.replace(/\p{Extended_Pictographic}/gu,' ').replace(/https?:\S+/g,' ').replace(/(\d)[\u00a0 ](?=\d{3}\b)/g,'$1').replace(/(\d+)[.,](\d+)/g,(_,a,b)=>num(+a)+' tam '+num(+b)+' ').replace(/(\d+)\s*%/g,(_,a)=>num(+a)+' faiz').replace(/\d+/g,d=>' '+num(+d)+' ').replace(/\+/g,' üstəgəl ').replace(/=/g,' bərabərdir ').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/[а-яё]/g,c=>CY[c]??'').replace(/[âàá]/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/[–—:;()\n]/g,', ').replace(/…|\.{2,}/g,'. ')}
 function ids(t){const o=[1,0];let w='';const flush=()=>{let last=-1;for(let i=0;i<w.length;i++)if('aıoueəiöü'.includes(w[i]))last=i;for(let i=0;i<w.length;i++){let p=PH[w[i]]||'';if(w[i]==='q'&&i===w.length-1&&w.length>2)p='x';if(w[i]==='l'&&/[eəiöü]/.test(w.slice(Math.max(0,i-1),i+2)))p='l';if(i===last)p='ˈ'+p;for(const c of p)o.push(ID[c],0)}w=''};
  for(const c of t){if(PH[c])w+=c;else if(' .,!?'.includes(c)){flush();o.push(ID[c],0)}}flush();o.push(2);return o}
 const split=t=>{const o=[];for(let s of clean(t).match(/[^.!?]+[.!?]*/g)||[]){s=s.replace(/\s+/g,' ').replace(/ ([,.!?])/g,'$1').replace(/(,\s*)+/g,', ').replace(/^[,\s]+|[,\s]+$/g,'');while(s.length>130){let i=s.lastIndexOf(',',130);if(i<30)i=s.lastIndexOf(' ',130);if(i<30)i=130;o.push(s.slice(0,i));s=s.slice(i+1).trim()}if(/[a-zçəğıöşü]/.test(s))o.push(/[.!?]$/.test(s)?s:s+'.')}return o};
 /* a short first piece, so the voice starts right away while the rest is being prepared */
 const quick=p=>{const f=p[0];if(!f||f.length<48)return p;let i=-1;for(let k=f.indexOf(',');k>-1&&k<=70;k=f.indexOf(',',k+1))if(k>=10&&i<28)i=k;if(i<0&&f.length>85){i=f.lastIndexOf(' ',55);if(i<20)i=-1}return i<0?p:[f.slice(0,i).trim()+',',f.slice(i+1).trim(),...p.slice(1)]};
 /* reshape: reading the sound faster or slower moves pitch and body size together; len above cancels the change in pace */
 function shape(x,v){const SR=16000,out=new Float32Array(Math.floor(x.length/v.r)+8);let p=0,n=0,br=0,seed=7,env=0;for(;p<x.length-3&&n<out.length;n++){const t=n/SR,i=p|0,f=p-i,a=x[Math.max(0,i-1)],b=x[i],c=x[i+1],d=x[i+2];let y=b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)));
   env+=(Math.abs(y)-env)*.004;if(v.air){seed=(seed*16807)%2147483647;const w=seed/1073741823-1;br+=(w-br)*.55;y+=(w-br)*env*v.air*9}if(v.trem)y*=1-v.trem*(.5+.5*Math.sin(t*6.283*v.vf*.93+1));if(v.drive)y=Math.tanh(y*v.drive)/Math.tanh(v.drive);out[n]=y;p+=v.r*(1+v.vib*Math.sin(t*6.283*v.vf)+v.vib*.4*Math.sin(t*6.283*v.vf*.37))}
  const o=out.subarray(0,n);let e=0,k=0;for(const s of o){e+=s*s;k=Math.max(k,Math.abs(s))}const g=Math.min(.13/Math.sqrt(e/n+1e-9),.94/(k+1e-6));for(let i=0;i<n;i++)o[i]*=g*Math.min(1,i/80,(n-i)/160);return o}
 let W=null,dead=false,deadAt=0,fails=0,seq=0,run=0,src=[],ctx=null,fin=null,beat=0;const wait={},cache=new Map(),loading={};
 function boot(){if(W)return;try{W=new Worker('voice/worker.js?v=2')}catch{dead=true;deadAt=Date.now();return}
  W.onerror=e=>{e.preventDefault?.();restart('worker')};W.onmessage=({data:d})=>{beat=Date.now();if(d.load){api.onprogress?.(d.load,d.n);return}const w=wait[d.id];delete wait[d.id];if(w)d.err?w[1](new Error(d.err)):w[0](d.a)}}
 /* a phone may silently stop the voice engine while the app is in the background: start a new one instead of going mute */
 function restart(why){W?.terminate();W=null;api.ready={};for(const k in loading)delete loading[k];for(const k in wait){wait[k][1](new Error(why));delete wait[k]}}
 const ask=(m,limit=20000)=>new Promise((y,n)=>{boot();if(!W)return n(new Error('worker'));const id=++seq,mine=W;beat=Date.now();const t=setInterval(()=>{if(!wait[id])clearInterval(t);else if(Date.now()-beat>limit){clearInterval(t);if(W===mine)restart('timeout')}},500);wait[id]=[y,n];W.postMessage({id,...m})});
 const nap=ms=>new Promise(r=>setTimeout(r,ms));
 async function make(who,s){const k=who+'|'+s;if(cache.has(k))return cache.get(k);const v=VOICE[who],a=shape(await ask({model:v.m,ids:ids(s),len:v.len*v.r}),v);cache.set(k,a);if(cache.size>60)cache.delete(cache.keys().next().value);return a}
 const api={onprogress:null,get dead(){return dead},ready:{},
  async wake(){if(!W)return;try{await ask({ping:1},2500)}catch{}},
  /* fetches the voice this character needs; false when this device cannot run it */
  prepare(who){const m=VOICE[who].m;if(api.ready[m])return Promise.resolve(true);if(dead&&Date.now()-deadAt<15000)return Promise.resolve(false);dead=false;
   return loading[m]=loading[m]||(async()=>{for(let i=0;i<3;i++){try{await ask({model:m},30000);fails=0;delete loading[m];return api.ready[m]=true}catch(e){api.error=e.message;await nap(400+i*1500)}}delete loading[m];if(++fails>1){dead=true;deadAt=Date.now()}return false})()},
  stop(){run++;W?.postMessage({drop:seq+1});for(const s of src)try{s.stop()}catch{}src=[];fin?.(false);fin=null},
  /* speaks sentence by sentence; onStart fires with the first sound; resolves true when it was all heard */
  async speak(who,text,getAc,onStart){api.stop();const me=run,v=VOICE[who];let ac=null,at=0,first=true;const parts=quick(split(text));
   for(let i=0;i<parts.length;i++){let a;try{a=await make(who,parts[i])}catch(e){if(me!==run||e.message==='dropped')return false;if(!await api.prepare(who)||me!==run)return false;a=await make(who,parts[i])}if(me!==run)return false;
    if(!ac){for(let k=0;;k++){ac=getAc();if(ac?.state==='running')break;if(k>40||!ac)return false;await nap(100);if(me!==run)return false}ctx=ac}
    const b=ac.createBuffer(1,a.length,16000);b.copyToChannel(a,0);const s=ac.createBufferSource(),f=ac.createBiquadFilter();f.type='highshelf';f.frequency.value=2600;f.gain.value=v.hi||0;s.buffer=b;s.connect(f).connect(ac.destination);at=Math.max(at,ac.currentTime+.02);s.start(at);src.push(s);if(first){first=false;onStart?.()}at+=b.duration+(/,$/.test(parts[i])?.05:v.gap)}
   if(!ac)return false;
   const left=Math.max(0,at-v.gap-ac.currentTime);return new Promise(r=>{fin=r;setTimeout(()=>{if(me===run){fin=null;src=[];r(true)}},left*1000)})},
  async render(who,text){const o=[];for(const s of split(text))o.push(...await make(who,s));return o},split,ids,clean};
 return api})();
