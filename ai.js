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

/* every phone records its own sound format; a plain 16 kHz WAV is understood everywhere */
async function toWav(blob,ac){const b=await new Promise((y,n)=>{const p=blob.arrayBuffer().then(x=>{const r=ac.decodeAudioData(x,y,n);r?.catch?.(n)}).catch(n)}),R=16000,k=b.sampleRate/R,n=Math.floor(b.length/k),s=b.getChannelData(0),v=new DataView(new ArrayBuffer(44+n*2)),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};let top=.05;for(let i=0;i<s.length;i+=7)top=Math.max(top,Math.abs(s[i]));const g=Math.min(6,.9/top);
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const a=Math.floor(i*k),z=Math.max(a+1,Math.min(s.length,Math.floor((i+1)*k)));let t=0;for(let j=a;j<z;j++)t+=s[j];v.setInt16(44+i*2,Math.max(-1,Math.min(1,t/(z-a)*g))*32767,true)}return new Blob([v.buffer],{type:'audio/wav'})}

/* ── Microphone ──
   With the server: records the voice and sends it to be written down in Azerbaijani (works in Home Screen apps too).
   Without it: the phone's own speech service, first in Azerbaijani, then in Turkish. */
const Mic={state:'',lang:(()=>{try{return localStorage.getItem('ay-tofiq-mic')||'az-AZ'}catch{return'az-AZ'}})(),
 SR:window.SpeechRecognition||window.webkitSpeechRecognition,
 get can(){return!!(this.SR||AI.url&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder)},
 setLang(l){this.lang=l;try{localStorage.setItem('ay-tofiq-mic',l)}catch{}},
 /* h: {state(s), partial(t), done(t), fail(code), audio()} */
 async start(h){if(this.state){this.stop?.();return}const ai=await AI.agree();this.state='wait';h.state('wait');
  if(ai&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&Date.now()>AI.down)return this.record(h);
  if(this.SR&&this.broken){this.end(h);return h.fail('keys')}
  if(this.SR)return this.phone(h);this.end(h);h.fail('none')},
 end(h){this.state='';this.stop=null;h.state('')},
 async record(h){let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){this.end(h);return h.fail(/NotFound|Devices/.test(e.name)?'nomic':'blocked')}
  const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported?.(t))||'',bits=[];let rec;try{rec=new MediaRecorder(stream,{...(type?{mimeType:type}:{}),audioBitsPerSecond:48000})}catch{rec=new MediaRecorder(stream)}
  h.audio();let ac=null;try{ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.().catch(()=>{})}catch{}let an=null,src=null,buf;try{if(ac){src=ac.createMediaStreamSource(stream);an=ac.createAnalyser();an.fftSize=1024;src.connect(an);buf=new Float32Array(1024)}}catch{an=null}
  const t0=Date.now();let spoke=0,last=t0,floor=.006,seen=0,closed=false;rec.ondataavailable=e=>e.data?.size&&bits.push(e.data);
  const close=()=>{if(closed)return;closed=true;clearInterval(tick);try{rec.state!=='inactive'&&rec.stop()}catch{}};this.stop=close;
  rec.onstop=async()=>{clearInterval(tick);stream.getTracks().forEach(t=>t.stop());try{src?.disconnect()}catch{}
   const blob=new Blob(bits,{type:(rec.mimeType||type||'audio/mp4').split(';')[0]});const shut=()=>{try{ac?.close().catch(()=>{})}catch{}};if(an&&seen&&!spoke||blob.size<900){shut();this.end(h);return h.fail('silent')}
   this.state='think';this.stop=null;h.state('think');const wav=ac&&await Promise.race([toWav(blob,ac),new Promise(y=>setTimeout(()=>y(null),4000))]).catch(()=>null);shut();try{const{text}=await AI.hear(wav||blob);this.end(h);text?h.done(text):h.fail('silent')}catch(e){this.end(h);if(e.status!==429)AI.down=Date.now()+60000;h.fail(e.status===429?'busy':'net')}};
  rec.onerror=close;rec.start(250);this.state='on';h.state('on');
  /* stops by itself shortly after the player stops talking */
  const tick=setInterval(()=>{const n=Date.now();if(n-t0>(seen?15000:10000))return close();if(!an)return;an.getFloatTimeDomainData(buf);let e=0;for(const x of buf)e+=x*x;e=Math.sqrt(e/buf.length);if(e>0)seen++;if(n-t0<350){floor=Math.max(floor,Math.min(.03,e*1.6));return}if(e>Math.max(.012,floor*1.7)){spoke=spoke||n;last=n}if(spoke&&n-last>1300&&n-spoke>500)close();if(!spoke&&n-t0>7000)close()},60)},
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
const MICSAY={blocked:'Mikrofona icazə yoxdur. Telefonun ayarlarında bu tətbiqə (və ya brauzerə) mikrofon icazəsi ver, sonra yenə bas.',nomic:'Mikrofon tapılmadı. Qulaqlığı yoxla, ya da yaz.',silent:'Səsini eşitmədim. Mikrofonu bas, bir az yaxından və ucadan danış.',net:'Səsini aldım, amma internet zəifdir. Bir də cəhd et, ya da yaz.',busy:'Bu gün çox danışdıq, bir az dincəlim! Yaza bilərsən.',keys:'Klaviaturadakı mikrofonu bas və danış, sonra göndər!',again:'Mikrofonu bir də bas, indi hazıram!',phone:'Bu telefonun nitq xidməti burada işləmir. Yazı yerinə toxun və klaviaturadakı mikrofonu bas, ya da yaz.',none:'Bu brauzerdə mikrofon işləmir. Yaz, oxuyum!'};
