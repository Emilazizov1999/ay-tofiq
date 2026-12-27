// Live answers and Azerbaijani listening through the game's own server, only after the player agrees.
const AI={url:(typeof AI_URL==='string'?AI_URL:'').trim().replace(/\/+$/,''),down:0,
 get ok(){try{return localStorage.getItem('ay-tofiq-ai')}catch{return null}},set ok(v){try{localStorage.setItem('ay-tofiq-ai',v)}catch{}},
 get on(){return!!this.url&&this.ok==='1'},
 async post(path,body,type,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(this.url+path,{method:'POST',headers:{'content-type':type},body,signal:c.signal}),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||r.status),{status:r.status});return j}finally{clearTimeout(t)}},
 chat(who,text,history){return this.post('/chat',JSON.stringify({who,text:text.slice(0,600),history}),'application/json',50000)},
 hear(blob){return this.post('/hear',blob,blob.type.split(';')[0]||'audio/mp4',30000)},
 /* asked once, before anything is sent */
 agree(){if(!this.url||this.ok!==null)return Promise.resolve(this.on);return new Promise(done=>{const d=document.createElement('div');d.id='agree';d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="agt"><h2 id="agt">Canlı söhbət</h2><p>Personajların cavabını <b>süni intellekt</b> hazırlayır. O, səhv də edə bilər.</p><p>Sualın və mikrofona dediyin söz internetdəki süni intellekt xidmətinə (Cloudflare, Anthropic və ya ElevenLabs) göndərilir. Söhbətdə <b>ad, ünvan, telefon demə</b>.</p><p>18 yaşın tamam olmayıbsa, əvvəl böyüyündən icazə al.</p><button class="yes">Razıyam</button><button class="no">Yox, adi cavablar olsun</button><a href="privacy.html">Məxfilik</a></div>`;document.body.append(d);const end=v=>{this.ok=v;d.remove();done(v==='1')};d.querySelector('.yes').onclick=()=>end('1');d.querySelector('.no').onclick=()=>end('0');d.querySelector('.yes').focus()})}};
/* iPhones often understand Turkish but not Azerbaijani: turn what they heard into our spelling */
const TRAZ={ne:'nə',nasıl:'necə',nerede:'harada',neresi:'hara',nereye:'hara',nereli:'haralı',neden:'niyə',kaç:'neçə',kadar:'qədər',değil:'deyil',ben:'mən',bana:'mənə',beni:'məni',benim:'mənim',sen:'sən',sana:'sənə',seni:'səni',senin:'sənin',siz:'siz',ve:'və',ile:'ilə',için:'üçün',çok:'çox',var:'var',yok:'yox',evet:'bəli',hayır:'xeyr',merhaba:'salam',selam:'salam',güzel:'gözəl',büyük:'böyük',küçük:'kiçik',en:'ən',şimdi:'indi',bugün:'bu gün',yarın:'sabah',dün:'dünən',hangi:'hansı',takım:'komanda',takımı:'komandanı',şarkı:'mahnı',masal:'nağıl',fıkra:'lətifə',anlat:'danış',söyle:'de',yemek:'yemək',gökyüzü:'göy',güneş:'günəş',yıldız:'ulduz',dünya:'dünya',başkenti:'paytaxtı',başkent:'paytaxt',nedir:'nədir',kimdir:'kimdir',bilgi:'məlumat',ver:'ver',tut:'tut',tutuyorsun:'tutursan',seviyorsun:'sevirsən',yapıyorsun:'edirsən',ingilizce:'ingiliscə',türkçe:'türkcə',rusça:'rusca',elma:'alma',kedi:'pişik',köpek:'it',kitap:'kitab',okul:'məktəb',öğretmen:'müəllim',su:'su',seviyor:'sevirsən',tutuyor:'tutursan',musun:'',misin:'',mısın:'',müsün:'',gidiyor:'gedir',nasılsın:'necəsən',yaşındasın:'yaşın var',biliyor:'bilir',olacak:'olacaq',yüksek:'yüksək',cumhurbaşkanı:'prezidenti',nüfusu:'əhalisi',dolar:'dollar',lira:'lirə',eder:'edir',çarpı:'vur',türkiye:'Türkiyə',"türkiye'nin":'Türkiyənin',türkiyenin:'Türkiyənin',azerbaycan:'Azərbaycan',"azerbaycan'ın":'Azərbaycanın',almanya:'Almaniya',rusya:'Rusiya',bakü:'Bakı',yapar:'edir',kimi:'kimi',tuttuğun:'sevdiyin',sevdiğin:'sevdiyin',film:'film',mu:'',mı:'',mi:'',mü:'',dans:'rəqs',et:'et',gece:'gecə',hava:'hava',kız:'qız',kırmızı:'qırmızı',kar:'qar',kara:'qara',kuş:'quş',göz:'göz',galatasaray:'Qalatasaray',fenerbahçe:'Fənərbaxça',hakkında:'haqqında',veya:'və ya',yoksa:'yoxsa'};
const fromTurkish=t=>t.replace(/[\p{L}]+(?:['’]\p{L}+)?/gu,w=>{const k=w.toLocaleLowerCase('tr').replace('’',"'");return k in TRAZ?TRAZ[k]:w}).replace(/\s+/g,' ').trim();

/* sound → plain 16 kHz WAV, understood everywhere */
function wavOf(get,len,rate){const R=16000,k=rate/R,n=Math.floor(len/k),v=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))},o=new Float32Array(n);let top=.05;
 for(let i=0;i<n;i++){const a=Math.floor(i*k),z=Math.max(a+1,Math.min(len,Math.floor((i+1)*k)));let t=0;for(let j=a;j<z;j++)t+=get(j);o[i]=t/(z-a);top=Math.max(top,Math.abs(o[i]))}
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 const g=Math.min(6,.9/top);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,o[i]*g))*32767,true);return new Blob([v.buffer],{type:'audio/wav'})}
const pcmWav=(list,n,rate)=>{const a=new Float32Array(n);let o=0;for(const x of list){a.set(x,o);o+=x.length}return wavOf(i=>a[i],n,rate)};
async function toWav(blob,ac){const x=await blob.arrayBuffer(),b=await new Promise((y,n)=>{const r=ac.decodeAudioData(x,y,n);r?.catch?.(n)}),s=b.getChannelData(0);return wavOf(i=>s[i],s.length,b.sampleRate)}

/* ── Microphone ──
   With the server: records the voice and sends it to be written down in Azerbaijani (works in Home Screen apps too).
   Without it: the phone's own speech service, first in Azerbaijani, then in Turkish. */
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
const Mic={state:'',lang:(()=>{try{return localStorage.getItem('ay-tofiq-mic')||'az-AZ'}catch{return'az-AZ'}})(),
 SR:window.SpeechRecognition||window.webkitSpeechRecognition,
 get can(){return!!(this.SR||AI.url&&navigator.mediaDevices?.getUserMedia)},
 setLang(l){this.lang=l;try{localStorage.setItem('ay-tofiq-mic',l)}catch{}},
 /* h: {state(s), partial(t), done(t), fail(code), audio()} */
 async start(h){if(this.state){this.stop?.();return}/* iPhones have no Azerbaijani listening of their own, so ask again after an earlier “no” */
  if(AI.url&&AI.ok==='0'&&(IOS||!this.SR||this.broken))try{localStorage.removeItem('ay-tofiq-ai')}catch{}
  const ai=AI.ok==='1'&&!!AI.url||await AI.agree();this.state='wait';h.state('wait');
  if(ai&&navigator.mediaDevices?.getUserMedia)return this.record(h);
  if(this.SR&&this.broken){this.end(h);return h.fail('keys')}
  if(this.SR)return this.phone(h);this.end(h);h.fail('none')},
 end(h){this.state='';this.stop=null;h.state('')},
 /* Order matters on an iPhone: the sound system must be handed to the microphone BEFORE asking for it,
    and the listening engine has to be created while the tap is still fresh. */
 async record(h){h.audio();let ac=null;try{ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.().catch(()=>{})}catch{}
  const shut=()=>{try{ac?.close().catch(()=>{})}catch{}},ask=c=>navigator.mediaDevices.getUserMedia({audio:c}),nap=ms=>new Promise(r=>setTimeout(r,ms));let stream;
  try{try{stream=await ask({echoCancellation:true,noiseSuppression:true,autoGainControl:true})}catch(e){if(e.name==='NotAllowedError'||e.name==='NotFoundError')throw e;h.audio('auto');await nap(250);stream=await ask(true)}}catch(e){shut();this.end(h);return h.fail(e.name==='NotFoundError'?'nomic':e.name==='NotAllowedError'?'blocked':'engine',e.name)}
  let pcm=[],n=0,node=null,src=null,mute=null,rec=null;const bits=[],t0=Date.now();let spoke=0,last=t0,floor=.004,top=0,closed=false;
  /* the sound itself, straight from the microphone: no phone-specific file format in between */
  try{if(ac?.state!=='running')await Promise.race([ac?.resume(),nap(400)]).catch(()=>{});src=ac.createMediaStreamSource(stream);node=ac.createScriptProcessor(2048,1,1);mute=ac.createGain();mute.gain.value=0;
   node.onaudioprocess=e=>{if(closed)return;const x=e.inputBuffer.getChannelData(0);pcm.push(new Float32Array(x));n+=x.length;let q=0;for(const v of x)q+=v*v;q=Math.sqrt(q/x.length);const t=Date.now();if(t-t0<350){floor=Math.max(floor,Math.min(.02,q*1.5));top=Math.max(top,q);return}top=Math.max(top,q);if(q>Math.max(.009,floor*1.6)){spoke=spoke||t;last=t}};
   src.connect(node);node.connect(mute);mute.connect(ac.destination)}catch{node=null}
  /* a second recording, used only when the first one stays empty */
  try{const type=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported?.(t));rec=new MediaRecorder(stream,type?{mimeType:type}:{});rec.ondataavailable=e=>e.data?.size&&bits.push(e.data);rec.start(1000)}catch{rec=null}
  const close=async()=>{if(closed)return;closed=true;clearInterval(tick);this.stop=null;
   if(rec&&rec.state!=='inactive')await Promise.race([new Promise(y=>{rec.onstop=y;try{rec.stop()}catch{y()}}),nap(1200)]);
   try{src?.disconnect();node?.disconnect();mute?.disconnect()}catch{}stream.getTracks().forEach(t=>t.stop());
   const live=n>4000&&top>.0004,blob=new Blob(bits,{type:(rec?.mimeType||'audio/mp4').split(';')[0]});let out=null;
   if(live){if(!spoke&&top<.004){shut();this.end(h);return h.fail('silent')}out=pcmWav(pcm,n,ac.sampleRate)}else if(blob.size>900)out=await Promise.race([toWav(blob,ac),nap(4000)]).catch(()=>null)||blob;
   shut();if(!out){this.end(h);return h.fail('engine','boş səs')}
   this.state='think';h.state('think');try{const{text}=await AI.hear(out);this.end(h);text?h.done(text):h.fail('silent')}catch(e){this.end(h);h.fail(e.status===429?'busy':'net',e.status||e.name)}};
  /* stops by itself shortly after the player stops talking */
  const tick=setInterval(()=>{const t=Date.now();if(t-t0>(n?15000:9000)||n&&spoke&&t-last>1300&&t-spoke>500||n&&!spoke&&t-t0>7000)close()},80);
  this.stop=close;this.state='on';h.state('on')},
 phone(h,again){let text='',ended=false,heard=false,err='',quiet=0;const lang=this.lang,r=new this.SR();r.lang=lang;r.interimResults=true;r.continuous=false;r.maxAlternatives=1;h.audio(true);
  const guard=setTimeout(()=>{if(!heard){err='mute';try{r.abort()}catch{}fin()}},7000);
  const fin=()=>{if(ended)return;ended=true;clearTimeout(guard);clearTimeout(quiet);h.audio(false);const t=lang.startsWith('tr')?fromTurkish(text):text.trim();
   if(t){this.end(h);return h.done(t)}
   if(lang==='az-AZ'&&(/language|service/.test(err)||err==='mute'&&/iPhone|iPad|Macintosh/.test(navigator.userAgent))){this.setLang('tr-TR');return setTimeout(()=>{try{this.phone(h,true)}catch{this.end(h);h.fail('again')}},300)}
   if(again&&/not-allowed|service|aborted/.test(err)){this.end(h);return h.fail('again')}
   if(/service|mute|language/.test(err))this.broken=true;this.end(h);h.fail(/not-allowed/.test(err)?'blocked':/service|mute|language/.test(err)?'phone':/network/.test(err)?'net':/capture/.test(err)?'nomic':'silent')};
  r.onresult=e=>{heard=true;text=[...e.results].map(x=>x[0].transcript).join(' ');h.partial(text);clearTimeout(quiet);quiet=setTimeout(()=>{try{r.stop()}catch{}setTimeout(fin,900)},e.results[e.results.length-1].isFinal?300:1700)};
  r.onspeechstart=()=>{clearTimeout(quiet)};r.onerror=e=>{err=e.error||'x'};r.onend=fin;this.stop=()=>{try{r.stop()}catch{}setTimeout(fin,1200)};
  r.start();this.state='on';h.state('on')}};
const MICSAY={engine:'Mikrofon açılmadı. Oyunu tam bağla, yenidən aç, sonra bir də bas.',blocked:'Mikrofona icazə yoxdur. Telefonun ayarlarında bu tətbiqə (və ya brauzerə) mikrofon icazəsi ver, sonra yenə bas.',nomic:'Mikrofon tapılmadı. Qulaqlığı yoxla, ya da yaz.',silent:'Səsini eşitmədim. Mikrofonu bas, bir az yaxından və ucadan danış.',net:'Səsini aldım, amma internet zəifdir. Bir də cəhd et, ya da yaz.',busy:'Bu gün çox danışdıq, bir az dincəlim! Yaza bilərsən.',keys:'Klaviaturadakı mikrofonu bas və danış, sonra göndər!',again:'Mikrofonu bir də bas, indi hazıram!',phone:'Bu telefonun nitq xidməti burada işləmir. Yazı yerinə toxun və klaviaturadakı mikrofonu bas, ya da yaz.',none:'Bu brauzerdə mikrofon işləmir. Yaz, oxuyum!'};

/* ── The professional voices ── come from the game's server; the voices made on the phone stay as the backup.
   rate: a little lower for the big animals, a little higher for the smallest. */
const Eleven={wave:[],down:0,low:0,said:(()=>{try{return JSON.parse(localStorage.getItem('ay-tofiq-heard'))||{}}catch{return{}}})(),fresh:new Set(),run:0,src:[],fin:null,mem:new Map(),RATE:{tofiq:1,alim:.97,fatma:1,cefer:.92,agabala:.9,leyla:1.02,sona:.95,qurban:1,elcin:1.08,peri:.93},
 get can(){return!!AI.url&&AI.ok!=='0'&&Date.now()>this.down&&navigator.onLine!==false},
 /* when the voice budget is used up for now, choose lines whose recording is already on this device, so the voice never changes */
 choose(who,L){if(Date.now()>this.low)return L;const h=L.filter(t=>this.said[who+'|'+t]!==undefined);return h.length?h:L},
 note(who,text,mood){const k=who+'|'+text;if(this.said[k]!==undefined)return;this.said[k]=mood;try{localStorage.setItem('ay-tofiq-heard',JSON.stringify(this.said))}catch{}},
 stop(){this.run++;this.wave=[];for(const s of this.src)try{s.stop()}catch{}this.src=[];this.fin?.(false);this.fin=null},
 clean:t=>t.replace(/\p{Extended_Pictographic}/gu,' ').replace(/https?:\S+/g,' ').replace(/\s*\n\s*/g,'. ').replace(/([.!?,])\.\s/g,'$1 ').replace(/\s+/g,' ').trim(),
 /* a first sentence, so the voice starts soon, then the rest in large pieces, which sound more natural */
 parts(t,first=130){const s=t.match(/[^.!?…]+[.!?…]+["”)]*\s*|[^.!?…]+$/g)||[t],o=[];let c='';for(const x of s){const max=o.length?420:first;if(c&&(c+x).length>max){o.push(c.trim());c=''}c+=x}if(c.trim())o.push(c.trim());return o.flatMap(x=>x.length>690?x.match(/.{1,650}(?:\s|$)/g):[x])},
 async get(who,text,mood,keep){const k=who+'|'+mood+'|'+text;if(this.mem.has(k))return this.mem.get(k);const u='https://voice.local/'+encodeURIComponent(k);let box=null;if(keep)try{box=await caches.open('aytofiq-spoken-1');const h=await box.match(u);if(h){const b=await h.arrayBuffer();this.mem.set(k,b);return b}}catch{}
  const c=new AbortController(),t=setTimeout(()=>c.abort(),text.length>200?16000:9000);try{const r=await fetch(AI.url+'/say',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({who,text,mood,keep}),signal:c.signal});if(!r.ok)throw Object.assign(new Error('say'),{status:r.status,why:(await r.json().catch(()=>({}))).error||''});const b=await r.arrayBuffer();if(b.byteLength<500)throw new Error('empty');
   if(keep){this.mem.set(k,b);if(this.mem.size>80)this.mem.delete(this.mem.keys().next().value);box?.put(u,new Response(b.slice(0),{headers:{'content-type':'audio/mpeg'}})).catch(()=>{})}return b}finally{clearTimeout(t)}},
 /* a hiccup or a burst of taps gets another try before the backup voice is used */
 async want(who,text,mood,keep){for(let i=0;;i++)try{return await this.get(who,text,mood,keep)}catch(e){const slow=e.why==='slow down';if(i>=(slow?2:1)||(e.status&&!slow&&(e.status<500||e.status===503))||e.why==='no credits')throw e;await new Promise(r=>setTimeout(r,slow?3000:500))}},
 /* loudness of a recording, 50 values a second, and where its first and last sound are */
 shape(a){const x=a.getChannelData(0),h=Math.round(a.sampleRate/50),e=[];let top=0;for(let i=0;i<x.length;i+=h){let s=0,n=0;for(let j=i;j<Math.min(x.length,i+h);j+=3){s+=x[j]*x[j];n++}const r=Math.sqrt(s/n);e.push(r);top=Math.max(top,r)}
  let f=e.findIndex(r=>r>top*.08),l=e.length-1;while(l>0&&e[l]<top*.05)l--;if(f<0)f=0;return{e:e.map(r=>Math.min(1,r/top*1.5)),from:Math.max(0,f*.02-.03),to:Math.min(a.duration,(l+1)*.02+.12)}},
 /* how far the mouth is open now, following the real sound; -1 when nothing from here is playing */
 lip(){for(const w of this.wave){const t=w.ac.currentTime-w.lag;if(t>=w.at&&t<w.end)return w.e[Math.floor((w.from+(t-w.at)*w.q)*50)]||0}return this.wave.length?0:-1},
 /* true: heard or replaced by something newer · false: use the backup voice */
 async speak(who,text,mood,getAc,onStart){this.stop();const me=this.run,nap=ms=>new Promise(r=>setTimeout(r,ms));
  if(Date.now()<this.low&&this.said[who+'|'+text]!==undefined)mood=this.said[who+'|'+text];const nm=NAME.get(),keep=!this.fresh.has(text)&&!(nm&&text.includes(nm)),list=this.parts(this.clean(text),keep?130:80);if(!this.mem.has(who+'|'+mood+'|'+list[0])){await nap(120);if(me!==this.run)return true}const jobs=list.map((p,i)=>i<2?this.want(who,p,mood,keep):null);jobs.forEach(j=>j?.catch(()=>{}));let ac=null,at=0,any=false;
  for(let i=0;i<list.length;i++){let b;try{b=await(jobs[i]||(jobs[i]=this.want(who,list[i],mood,keep)));if(me!==this.run)return true;if(list[i+2]&&!jobs[i+2]){jobs[i+2]=this.want(who,list[i+2],mood,keep);jobs[i+2].catch(()=>{})}
    if(!ac)for(let k=0;;k++){ac=getAc();if(ac?.state==='running')break;if(k>40||!ac)return true;await nap(100);if(me!==this.run)return true}
    const a=await new Promise((y,n)=>{const r=ac.decodeAudioData(b.slice(0),y,n);r?.catch?.(n)});if(me!==this.run)return true;const s=ac.createBufferSource(),q=this.RATE[who]||1,sh=this.shape(a),lag=Math.min(.4,ac.outputLatency||ac.baseLatency||0),len=(sh.to-sh.from)/q;s.buffer=a;s.playbackRate.value=q;s.connect(ac.destination);at=Math.max(at,ac.currentTime+.03);s.start(at,sh.from,sh.to-sh.from);this.src.push(s);this.wave.push({ac,lag,at,end:at+len,from:sh.from,q,e:sh.e});if(!any){any=true;setTimeout(()=>{if(me===this.run)onStart?.()},(at-ac.currentTime+lag)*1000)}at+=len+.12;
   }catch(e){if(me!==this.run)return true;if(e.why==='enough today'||e.why==='no credits')this.low=Date.now()+600000;else this.down=Date.now()+(e.status===503?600000:8000);if(!any)return false;break}}
  if(keep&&this.src.length>=list.length)this.note(who,text,mood);const left=Math.max(0,at-ac.currentTime);await new Promise(r=>{this.fin=r;setTimeout(()=>{if(me===this.run){this.fin=null;this.src=[];this.wave=[];r(true)}},left*1000)});return true}};
{const s=VoiceBox.stop;VoiceBox.stop=()=>{s();Eleven.stop()}}
