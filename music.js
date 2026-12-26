// Ay Tofiq! — dance music. Every tune here is written for this game in the rhythm of an Azerbaijani dance;
// none is a recording or a copy of an existing song. The player can add songs of their own: they stay on the device.
const MOD={sur:[0,2,3,5,7,8,10],rast:[0,2,4,5,7,9,10.3],segah:[0,1.3,3.3,5,7,8.3,10],cahar:[0,1,4,5,7,8,11],suster:[0,1,4,5,7,8,10],sirazi:[0,2,3,5,7,8,11]};
/* id: owner, name, rhythm, beats a minute, mode, root (MIDI), lead, drum, part A, part B, bars of 6 quavers. a b c = below the tonic, - = hold, . = rest */
const TUNES={
 t1:['tofiq','Bulvar oyunu','Yallı ritmi',116,'sur',62,'qarmon','yalli','4-4543 3-3432 2-2321 0-000.','7-7676 5-5654 4-5432 1-0a0.'],
 t2:['tofiq','Dəniz havası','Yallı ritmi',122,'rast',60,'tar','yalli','0-2434 4-5432 3-2123 1---a-','4-4565 6-5434 3-4321 0--00.'],
 a1:['alim','Müəllimin gəzişməsi','Ağır oyun ritmi',72,'sirazi',57,'tar','agir','4--543 2---12 3--432 1-----','7--654 5---45 4--321 0-----'],
 a2:['alim','Həkəri axşamı','Ağır oyun ritmi',76,'segah',57,'balaban','agir','2--2-3 4--432 3--321 2-----','6--5-4 5--432 3-2-1- 0-----'],
 f1:['fatma','Şəbəkə işığı','Süzmə, Uzundərə ritmi',88,'segah',64,'ney','suzme','2-3456 5-4345 4-3234 2-----','7-6-5- 6-5-4- 5-4321 2--1-0'],
 f2:['fatma','İpək yaylıq','Süzmə, Uzundərə ritmi',92,'suster',62,'qarmon','suzme','4--345 4-3-2- 3--234 3-2-1-','5--654 4--543 3-2123 1--0--'],
 c1:['cefer','Kabab tüstüsü','Toy oyunu ritmi',108,'rast',57,'zurna','toy','0-0012 2-2234 4-5432 1-0a0.','4-4445 6-6543 4-4321 0-00..'],
 c2:['cefer','Çinar kölgəsi','Toy oyunu ritmi',112,'sur',58,'qarmon','toy','7-4-7- 6-5434 5-2-5- 4-3212','3-3345 4-4321 2-2123 0-000.'],
 g1:['agabala','Pəhləvan meydanı','Cəngi, zorxana ritmi',126,'cahar',57,'zurna','cengi','0-0-0- 2-2-2- 4-4543 2--0--','7-7-7- 6-5-4- 5-4-3- 2-1-0-'],
 g2:['agabala','Əlincə yolu','Cəngi, zorxana ritmi',130,'cahar',55,'zurna','cengi','4-4-44 5-4-2- 4-4-44 7-5-4-','7-7676 5-5454 3-3232 1--0--'],
 l1:['leyla','Bakı valsı','Vals, 3/4',132,'sirazi',62,'piano','vals','4---54 2----- 3---43 1-----','7---65 4---32 5-4-1- 0-----'],
 l2:['leyla','Bahar küləyi','Vals, 3/4',138,'rast',60,'piano','vals','0-2-4- 7---6- 5-3-1- 4-----','6-5-4- 5---3- 4-3-1- 0-----'],
 s1:['sona','Çay süfrəsi','Lənkəran halayı ritmi',80,'sur',60,'ney','halay','0-1-2- 3--2-- 2-3-2- 1-----','4-4-3- 3-3-2- 2-1-a- 0-----'],
 s2:['sona','Nənənin çəhrası','Lənkəran halayı ritmi',84,'segah',59,'balaban','halay','2-2-3- 2--1-- 2-4-3- 2-----','5-4-3- 4-3-2- 3-2-1- 0-----'],
 q1:['qurban','Göyəzən havası','Qaytağı ritmi, saz',138,'sur',57,'saz','qaytagi','777767 555545 444434 2-4---','4-4343 3-3232 2-2121 0-0000'],
 q2:['qurban','Sazlı-sözlü','Qaytağı ritmi, saz',132,'rast',57,'saz','qaytagi','0-4-4- 454343 2-3432 1-1---','7-7654 6-6543 5-4321 0-000.'],
 e1:['elcin','Xoruz qaçdı','Sürətli Qaytağı ritmi',150,'sur',64,'qarmon','qaytagi','012345 4-4-4- 543212 2-2-2-','765456 5-4-5- 432123 1-0-0-'],
 e2:['elcin','Çimərlik yarışı','Sürətli Qaytağı ritmi',146,'suster',62,'tar','qaytagi','4-7654 4-7654 3-6543 2-5432','345343 234232 123121 0-0-00'],
 p1:['peri','Alma bağı','İnnabı ritmi',104,'rast',64,'qarmon','innabi','4-3234 5-4-4- 3-2123 4-3-3-','2-1012 3-2-2- 1-0a01 0-0---'],
 p2:['peri','Naz-qəmzə','İnnabı ritmi',108,'suster',62,'tar','innabi','4-5654 4-4-3- 3-4543 3-3-2-','5-4-3- 4-3-2- 321012 1-0---']};
/* D = low stroke, t = high, k = soft high, c = clap; six quavers to a bar */
const DRUM={yalli:'D.tD.t D.tDkt',agir:'D..t.k D..tkk',suzme:'D.kt.k D.ktkk',toy:'D.tDtt D.tDtc',cengi:'D.DtDt D.Dttt',vals:'D.k.k. D.k.kk',halay:'D.ct.c D.ctkc',qaytagi:'DktDtt DktDkt',innabi:'D.ttkt Dkt.tc'};
const Music=(()=>{
 const R=32000,cache=new Map();let now=null;
 function render(id){if(cache.has(id))return cache.get(id);const[who,,,bpm,mode,root,lead,drum,A,B]=TUNES[id],w3=drum==='vals',q=60/bpm/(w3?2:3),a=A.split(' '),b=B.split(' '),slow=bpm<96,
  form=slow?[a,b,a,b]:w3?[a,a,b,b,a,b]:[a,a,b,b,a,a,b,b],bars=form.flat(),len=bars.length*6*q,N=Math.ceil((len+1.4)*R),out=new Float32Array(N),M=MOD[mode];
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/1073741823.5-1;
  const f=(d,o=0)=>440*2**((root+M[((d%7)+7)%7]+12*(Math.floor(d/7)+o)-69)/12);
  /* plucked string: tar and saz have double courses, slightly apart */
  const pluck=(t,fr,d,v,bright,two)=>{for(const k of two?[.9975,1.0025]:[1]){const damp=.4*(1-bright)+.12,p=R/(fr*k)-damp,L=Math.floor(p),fx=p-L,buf=new Float32Array(L+1);let lp=0;for(let i=0;i<=L;i++){lp+=(rnd()-lp)*bright;buf[i]=lp}const s=Math.floor(t*R),n=Math.min(N-s,Math.floor(d*R)),loss=Math.pow(.004,1/(fr*Math.max(.5,d*1.4)));let i=0,y1=0;
    for(let j=0;j<n;j++){const x=buf[i],nx=buf[(i+1)%(L+1)],y=x*fx+nx*(1-fx);const z=(y*(1-damp)+y1*damp)*loss;y1=y;buf[i]=z;i=(i+1)%(L+1);out[s+j]+=y*v*(j>n-400?(n-j)/400:1)*(two?.75:1)}}};
  /* held notes: several overtones with their own colour, slow start, vibrato */
  const TONE={qarmon:[[1,.55,.62,.3,.34,.16,.12,.07],.018,5.6,.0022,1.004],zurna:[[.45,.8,1,.7,.55,.4,.25,.18,.1],.014,6.2,.005,1],balaban:[[1,.12,.5,.08,.26,.05,.1],.05,5,.006,1],ney:[[1,.32,.14,.05],.045,5.2,.007,1]};
  const blow=(kind,t,fr,d,v)=>{const[H,at,vr,vd,det]=TONE[kind],s=Math.floor(t*R),n=Math.min(N-s,Math.floor((d+.03)*R));for(const k of det>1?[1/det,det]:[1]){let ph=0;for(let j=0;j<n;j++){const tt=j/R,vib=1+vd*Math.min(1,tt*3)*Math.sin(6.283*vr*tt);ph+=6.2832*fr*k*vib/R;let x=0;for(let h=0;h<H.length;h++)if(fr*(h+1)<R*.42)x+=H[h]*Math.sin(ph*(h+1));const e=Math.min(1,tt/at)*Math.min(1,(n-j)/(R*.03))*(1-.25*Math.min(1,tt*2));out[s+j]+=x*e*v*(det>1?.6:1)*(kind==='zurna'?.8:1)}}if(kind==='ney'){for(let j=0;j<Math.min(n,R*.06);j++)out[s+j]+=rnd()*v*.16*(1-j/(R*.06))}};
  const piano=(t,fr,d,v)=>{const s=Math.floor(t*R),n=Math.min(N-s,Math.floor((d+.5)*R));for(let h=1;h<7;h++){const w=6.2832*fr*h*(1+.0004*h*h)/R,dc=(1.6+h*1.1)/R;if(fr*h>R*.42)break;for(let j=0;j<n;j++)out[s+j]+=Math.sin(w*j)*Math.exp(-dc*j)*v*[0,1,.5,.28,.16,.1,.06][h]*Math.min(1,j/90)*Math.min(1,(n-j)/800)}};
  const hit=(t,k)=>{const s=Math.floor(t*R),put=(n,g)=>{for(let j=0;j<n&&s+j<N;j++)out[s+j]+=g(j/R,j)};const big=drum==='cengi'?1.35:slow||w3?.7:1;let l=0;
   if(k==='D')put(R*.24|0,x=>(Math.sin(6.2832*(98*x+3*(1-Math.exp(-x*34))))+.35*Math.sin(6.2832*215*x)*Math.exp(-x*20))*Math.exp(-x*19)*.27*big);
   if(k==='t')put(R*.09|0,x=>(Math.sin(6.2832*330*x)*.5+(l+=(rnd()-l)*.6))*Math.exp(-x*48)*.27*big);
   if(k==='k')put(R*.06|0,x=>(Math.sin(6.2832*420*x)*.4+rnd()*.4)*Math.exp(-x*70)*.12);
   if(k==='c')put(R*.12|0,x=>{l+=(rnd()-l)*.5;return l*(Math.exp(-x*60)+(x>.012?Math.exp(-(x-.012)*50):0))*.3})};
  const play=(kind,t,fr,d,v)=>{if(kind==='tar')pluck(t,fr,Math.max(.35,d*1.3),v*2.3,.85,1);else if(kind==='saz'){pluck(t,fr,Math.max(.4,d*1.4),v*2.4,.6,1);pluck(t+.006,f(0,-1),.5,v*.4,.5);pluck(t+.011,f(4,-1),.5,v*.3,.5)}else if(kind==='piano')piano(t,fr,d,v*1.1);else blow(kind,t,fr,d*.94,v*.5)};
  const D=DRUM[drum].split(' '),second={qarmon:'tar',tar:'qarmon',balaban:'tar',ney:'tar',zurna:'zurna',saz:'balaban',piano:'ney'}[lead];
  bars.forEach((bar,bi)=>{const t0=bi*6*q,turn=Math.floor(bi/4)%2,last=bi===bars.length-1;
   for(let i=0;i<6;i++){const k=D[bi%2][i];if(k!=='.'&&!(last&&i>3))hit(t0+i*q+(i%2?rnd()*.004:0)+.004,k)}
   /* the drone: tonic and fifth under the tune, or oom-pah-pah for the waltz */
   if(w3){const ch=[0,2,4].map(x=>x+('0123456789'.indexOf(bar[0])%7===1||bi%4===3&&bi%8!==7?4:0));pluck(t0,f(ch[0],-2),.7,.3,.35);for(const j of[2,4])ch.forEach((c,z)=>z&&piano(t0+j*q,f(c,-1),q,.09))}
   else{pluck(t0,f(0,-1),slow?1:.6,.3,.35);pluck(t0+3*q,f(bi%2?0:4,bi%2?-1:-2),slow?1:.5,.2,.35)}
   for(let i=0;i<6;i++){const c=bar[i];if(c==='-'||c==='.')continue;let n=1;while(i+n<6&&bar[i+n]==='-')n++;const deg=c>='a'?-(c.charCodeAt(0)-96):+c,t=t0+i*q,d=n*q,v=.2*(i%3===0?1.15:.92);
    if(turn&&n>=2&&i%3===0&&lead!=='piano'){const g=Math.min(.06,q*.4);play(lead,t,f(deg+1),g,v*.7);play(lead,t+g,f(deg),d-g,v)}
    else if((lead==='tar'||lead==='saz')&&n>=3){const z=n*2;for(let y=0;y<z;y++)play(lead,t+y*q/2,f(deg),q*.7,v*(y?.62:1))}
    else play(lead,t,f(deg),d,v);
    if(turn)play(second,t,f(deg,lead==='zurna'?-1:second==='ney'?1:0),d,v*(lead==='zurna'?.7:.4))}});
  /* a little room around it, then even loudness */
  for(const[ms,g]of[[.031,.16],[.047,.13],[.083,.09]]){const z=ms*R|0;for(let j=N-1;j>=z;j--)out[j]+=out[j-z]*g}
  let s2=0;for(const x of out)s2+=x*x;const k=.17/Math.sqrt(s2/N);for(let j=0;j<N;j++)out[j]=Math.tanh(out[j]*k*1.05)*.9;
  const r={data:out,rate:R,len,beat:60/bpm};cache.set(id,r);if(cache.size>4)cache.delete(cache.keys().next().value);return r}
 function stop(fade=.25){const n=now;now=null;if(!n)return;try{n.g.gain.cancelScheduledValues(n.a.currentTime);n.g.gain.setTargetAtTime(0,n.a.currentTime,fade/3)}catch{}setTimeout(()=>{try{n.src?.stop()}catch{}if(n.el){n.el.pause();n.el.src=''}n.g.disconnect()},fade*1000+80)}
 function start(a){stop(.1);const g=a.createGain();g.gain.value=.5;g.connect(a.destination);return now={a,g}}
 const api={stop,render,get on(){return !!now},ctx:()=>now?.a,
  tune(id,a){const r=render(id);if(a){const n=start(a),b=a.createBuffer(1,r.data.length,r.rate);b.getChannelData(0).set(r.data);const s=a.createBufferSource();s.buffer=b;s.connect(n.g);s.start();n.src=s}return r},
  song(s,a,ended){const el=new Audio(s.url),n=start(a);n.el=el;el.playsInline=true;a.createMediaElementSource(el).connect(n.g);el.onended=()=>{if(now===n)ended()};el.play().catch(()=>{if(now===n)ended(true)})},
  /* quieter while somebody speaks */
  duck(q){if(now&&now.q!==q){now.q=q;now.g.gain.setTargetAtTime(q?.11:.5,now.a.currentTime,.09)}}};
 return api})();
/* The player's own songs, kept only in this browser */
const Songs=(()=>{let L=[];const db=()=>new Promise((y,n)=>{const r=indexedDB.open('ay-tofiq-mahni',1);r.onupgradeneeded=()=>r.result.createObjectStore('s',{keyPath:'id'});r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
 const run=async(m,f)=>{const d=await db();try{return await new Promise((y,n)=>{const t=d.transaction('s',m),q=f(t.objectStore('s'));t.oncomplete=()=>y(q.result);t.onerror=t.onabort=()=>n(t.error||q.error)})}finally{d.close()}};
 const put=s=>({id:s.id,name:s.name,beat:s.beat,url:URL.createObjectURL(new Blob([s.data],{type:s.type}))});
 /* finds the pulse from how the loudness jumps, so the dance keeps time with the song */
 async function pulse(buf){const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;const a=await new Promise((y,n)=>{const c=new C(1,8000,8000),p=c.decodeAudioData(buf,y,n);p?.then?.(y,n)});const x=a.getChannelData(0),sr=a.sampleRate,h=Math.round(sr/100),from=Math.min(Math.floor(x.length/h*.2),2000),n=Math.min(Math.floor(x.length/h)-from,4500);if(n<300)return{len:a.duration,beat:0};
  const e=[];let p=0;for(let i=0;i<n;i++){let s=0;for(let j=(i+from)*h,z=j+h;j<z;j++)s+=x[j]*x[j];const l=Math.log(1e-5+s/h);e.push(Math.max(0,l-p));p=l}const m=e.reduce((u,v)=>u+v)/n;let best=0,at=0;const ac=k=>{let s=0;for(let i=0;i+k<n;i++)s+=(e[i]-m)*(e[i+k]-m);return s/(n-k)};
  for(let k=36;k<=95;k++){const near=j=>Math.max(ac(j-1),ac(j),ac(j+1)),v=(.6*near(k)+near(2*k)+.8*Math.max(near(4*k-1),near(4*k+1)))*Math.exp(-.5*(Math.log2(k/54)/.8)**2);if(v>best){best=v;at=k}}return{len:a.duration,beat:at/100}}
 return{get list(){return L},load:async()=>{try{L=(await run('readonly',s=>s.getAll())).map(put)}catch{L=[]}},
  add:async file=>{if(L.length>=12)throw Error('Ən çox 12 mahnı saxlamaq olar. Birini sil, sonra əlavə et.');if(file.size>3e7)throw Error('Bu fayl çox böyükdür. 30 MB-dan kiçik mahnı seç.');const data=await file.arrayBuffer();let p;try{p=await pulse(data.slice(0))}catch{throw Error('Bu fayl açılmadı. MP3 və ya M4A mahnı faylı seç.')}
   const s={id:Date.now(),name:file.name.replace(/\.[^.]+$/,'').slice(0,60),beat:p.beat,type:file.type||'audio/mpeg',data};try{await run('readwrite',o=>o.put(s))}catch{throw Error('Telefonda yer çatmadı, mahnı saxlanmadı.')}navigator.storage?.persist?.().catch(()=>{});const o=put(s);L.push(o);return o},
  del:async id=>{const s=L.find(x=>x.id===id);L=L.filter(x=>x.id!==id);if(s)URL.revokeObjectURL(s.url);try{await run('readwrite',o=>o.delete(id))}catch{}}}})();
