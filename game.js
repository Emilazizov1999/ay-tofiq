{
const $=s=>document.querySelector(s),clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NEED={heyet:['fun','Həyət'],metbex:['food','Mətbəx'],hamam:['clean','Hamam'],yataq:['energy','Yataq']};
/* ── State ── */
const KEY='ay-tofiq-1';
const fresh=()=>({who:'tofiq',room:'heyet',coins:60,xp:0,own:[],decor:{},day:null,v:3,sound:0,best:{},t:Date.now(),pets:Object.fromEntries(Object.keys(CAST).map(k=>[k,{food:62,clean:70,energy:80,fun:66,hat:CAST[k].hat,top:CAST[k].top,acc:CAST[k].acc,hand:'yox',fur:'yox'}]))});
const HOME=()=>Object.fromEntries(Object.keys(NEED).map(k=>[k,{wall:'yox',floor:'yox',rug:k==='hamam'?'yox':'qirmizi',left:'yox',right:'yox',hang:'yox'}]));
let S=fresh(),returning=false;
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.pets){const f=fresh();for(const k in f.pets)o.pets[k]={...f.pets[k],...o.pets[k]};S={...f,...o};returning=true}}catch{}
/* saves from before the big shop: keep the balance, everything bought and everything being worn */
if(returning&&(S.v||0)<3){for(const p of Object.values(S.pets))for(const t of['hat','top','acc'])S.own.push(t+p[t]);S.decor=HOME();if(S.rug)for(const k of['heyet','metbex','yataq'])S.decor[k].rug=S.rug;S.v=3}
if(returning&&S.v<4){const p=S.pets.peri;S.own.push('hatsikke','topsal','accsirga');if(p.hat==='sikke')p.hat='saman';if(p.top==='sal')p.top='bagban';if(p.acc==='sirga')p.acc='yox'}S.v=4;
{const h=HOME();for(const k in h)h[k]={...h[k],...(S.decor[k]||{})};S.decor=h}
/* ── Daily limits, tasks and gift ── */
const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
function day(){const t=today();if(!S.day||S.day.d!==t){const y=new Date();y.setDate(y.getDate()-1);const ys=[y.getFullYear(),y.getMonth()+1,y.getDate()].join('-'),o=S.day;S.day={d:t,n:{},paid:{},done:[],gift:false,streak:o&&o.d===ys&&o.gift?o.streak:0}}return S.day}
const tally=k=>{const d=day();d.n[k]=(d.n[k]||0)+1;badge()};
/* pay for a repeatable trick only so many times a day */
function earn(kind,n,max){const p=day().paid;p[kind]=(p[kind]||0)+1;return p[kind]>max?0:n}
const TASKS=[['game',3,60,'3 oyun oyna'],['feed',5,30,'5 dəfə yemək ver'],['chat',5,30,'5 dəfə söhbət elə'],['wash',1,25,'Birini çimizdir'],['game',10,150,'10 oyun oyna']],GIFT=[20,30,40,50,70,90,150];
const claimable=()=>{const d=day();return !d.gift||TASKS.some((t,i)=>!d.done.includes(i)&&(d.n[t[0]]||0)>=t[1])};
const badge=()=>$('#coinb').classList.toggle('due',claimable());
const RATE={food:1/40,clean:1/60,energy:1/70,fun:1/45};
const decay=sec=>{for(const [w,p] of Object.entries(S.pets)){if(p.sleep){p.energy=Math.min(100,p.energy+sec);continue}for(const k in RATE)if(p[k]>12)p[k]=Math.max(12,p[k]-RATE[k]*sec*(w==='sona'?.6:w==='agabala'&&k==='energy'?.5:1))}};
decay(Math.min(Math.max(0,(Date.now()-S.t)/1000)/6,3000));
const save=()=>{S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const me=()=>S.pets[S.who];
let asleep=!!me().sleep,busy=false,mood='',moodT,typing,talkEnd=0,dancing=0,tool='kise';
const level=()=>Math.floor(Math.sqrt(S.xp/40))+1;

/* ── Sound: original synth effects, wordless mumble, 6/8 dance beat ── */
let ac,acBad=false;const session=t=>{if(t==='playback'&&typeof Mic!=='undefined'&&Mic.state)return;try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};
const audio=()=>{if(S.sound===2)return null;try{if(ac&&ac.state==='closed')ac=null;if(!ac){session('playback');ac=new(window.AudioContext||webkitAudioContext)()}if(ac.state!=='running')ac.resume().catch(()=>{})}catch{ac=null}return ac};
/* Phones allow sound only after a finished tap, and can freeze it while the app is in the background.
   Every tap checks that sound is really running, and builds it anew if it is stuck. */
const checkAudio=()=>{const a=ac;if(!a)return;const t=a.currentTime;setTimeout(()=>{if(a===ac&&!document.hidden&&(a.state!=='running'||a.currentTime===t))acBad=true},400)};
let greet=null;
const unlock=()=>{if(S.sound===2)return;if(acBad){acBad=false;VoiceBox.stop();try{ac?.close().catch(()=>{})}catch{}ac=null}const a=audio();if(!a)return;try{const s=a.createBufferSource();s.buffer=a.createBuffer(1,1,22050);s.connect(a.destination);s.start(0)}catch{}checkAudio();
 if(greet&&!(typeof INTRO!=='undefined'&&INTRO)){const g=greet;greet=null;setTimeout(()=>{if(g.id===sayId&&g.who===S.who&&!asleep&&S.sound===0)speak(g.text)},250)}};
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,unlock,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){VoiceBox.stop();return}if(ac){audio();checkAudio()}VoiceBox.wake().then(warm)});
/* load the voices as soon as the game opens, not at the first tap */
const warm=async()=>{if(S.sound!==0)return;const w=S.who;if(await getVoice(w)&&!navigator.connection?.saveData)VoiceBox.prepare(VOICE[w].m==='kisi'?'fatma':'tofiq')};
function tone(f,at=0,d=.12,type='sine',v=.12,to=f){const a=audio();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
const FX={growl:()=>[[70,0,.3,52],[88,.26,.22,60],[62,.5,.42,44]].forEach(([f,t,d,to])=>tone(f,t,d,'sawtooth',.07,to)),coin:()=>{tone(880,0,.08,'square',.05);tone(1320,.08,.16,'square',.05)},eat:()=>[0,.16,.32].forEach(t=>tone(190,t,.09,'sawtooth',.07,90)),pop:()=>tone(520,0,.09,'sine',.12,900),bad:()=>tone(200,0,.25,'sawtooth',.06,90),water:()=>tone(900,0,.12,'sine',.03,400),up:()=>[523,659,784,1046].forEach((f,i)=>tone(f,i*.1,.2,'triangle',.12))};
/* One fixed mumble per character: same pitch, same tune, every time */
const TUNE=[1,1.12,1,1.25,1.12,1];
function babble(sec){const p=CAST[S.who].pitch;for(let k=0,t=0;t<sec;k++,t+=.15)if(k%5!==4)tone(p*TUNE[k%6],t,.11,'triangle',.09,p*TUNE[k%6]*.92)}

/* ── Talking ── */
let tts=null,sampler=null,ttsKnown=!window.claude?.use,canSearch=false,lang='';const hist={};
/* VOICE LOCK. Each character has one voice, pace and language for good. The language is chosen once,
   never guessed per line, and a failed line stays silent instead of switching to another sound. */
const PACE={tofiq:1,fatma:1.12,agabala:.92,sona:.82,alim:.97,cefer:.88,qurban:1.08,leyla:1.02,elcin:1.2,peri:.94};
async function lockVoice(t){let l=[];try{l=await t.languages?.()||[]}catch{}lang=l.includes('az')?'az':l.includes('tr')?'tr':'en'}
const forVoice=s=>lang==='az'?s:s.replace(/ə/g,'e').replace(/Ə/g,'E').replace(/x/g,'h').replace(/X/g,'H').replace(/q/g,'g').replace(/Q/g,'G');
if(window.claude?.use){claude.use('tts').then(async t=>{if(t)await lockVoice(t);tts=t;ttsKnown=true;soundIcon()}).catch(()=>{ttsKnown=true});claude.use('sample').then(async s=>{sampler=s;try{canSearch=!!(s&&(await s.limits()).webSearch)}catch{}}).catch(()=>{})}
let trBtn;
function setMood(m,ms=2600){clearTimeout(moodT);mood=m;cls();moodT=setTimeout(()=>{mood='';cls()},ms)}
/* one big movement per action; kept apart from the mood so talking never cuts it off */
let actT;function act(name,ms=1600){const p=$('#pet');clearTimeout(actT);delete p.dataset.act;void p.offsetWidth;p.dataset.act=name;actT=setTimeout(()=>delete p.dataset.act,ms)}
/* tired, hungry, dirty or bored: this stays on the face, in the body and in the voice until you help */
const need=()=>{if(asleep)return'';const p=me();if(p.energy<30)return'yorgun';if(p.food<30)return'ac';if(p.clean<30)return'cirkli';if(p.fun<30)return'dar';return''};
let shownNeed='',yawn=0,nextNeed=0;
function cls(){shownNeed=need();$('#pet').dataset.style=S.who;$('#pet').className=[asleep?'sleep':mood,shownNeed,dancing>Date.now()?'dance':''].join(' ').trim()}
let sayId=0,ttsOff=false;
const hush=()=>{VoiceBox.stop();tts?.stop?.().catch(()=>{})};
/* each character's own voice, made on this device; the first use downloads it once */
const SIZE={kisi:10589285,qadin:10465229};
VoiceBox.onprogress=(m,n)=>{if(m!==VOICE[S.who].m)return;const b=$('#load');b.hidden=false;b.textContent=`Səs yüklənir ${Math.min(99,Math.round(n/SIZE[m]*100))}%`};
async function getVoice(who){const ok=await VoiceBox.prepare(who);$('#load').hidden=true;return ok}
/* while a voice is on its way the mouth stays shut; it opens with the first sound */
let hold=0;
const voiceMood=m=>{const nd=need();return(!m||m==='kedar'||m==='sevinc')&&nd?({yorgun:'yorgun',ac:'ac'}[nd]||'kedar'):m};
async function voiceFor(who,text,id,sec){try{await voiceRun(who,text,id,sec)}finally{if(id===sayId){hold=0;talkEnd=0}}}
async function voiceRun(who,text,id,sec){if(typeof INTRO!=='undefined'&&INTRO)return;if(!audio())return;const fresh=()=>id===sayId&&who===S.who&&S.sound===0&&!asleep;
 try{const m=mood,vm=voiceMood(m),go=()=>{if(id===sayId){hold=0;talkEnd=Date.now()+90000;if(m)setMood(m,sec*1000+700)}};
  if(Eleven.can&&(await Eleven.speak(who,text.slice(0,1500),vm,audio,go)||!fresh())){if(id===sayId)talkEnd=0;return}
  if(!await getVoice(who)||!fresh())return;await VoiceBox.speak(who,text.slice(0,1500),audio,go,vm)}catch{}if(id===sayId)talkEnd=0}
function speak(text,m='sevinc',voice=true){
 const id=++sayId,el=$('#say');clearInterval(typing);el.textContent=text;const sec=clamp(text.length*.062,.9,40);el.classList.toggle('long',text.length>150);el.scrollTop=0;
 if(m==='sevinc'&&need())m='';
 if(!asleep)setMood(m,sec*1000+700);talkEnd=Date.now()+sec*1000;
 hush();hold=0;if(asleep||S.sound===2)return;if(!voice){if(S.sound===0)hold=id;return}
 if(S.sound===1){babble(sec);return}
 if(!VoiceBox.dead){hold=id;talkEnd=Date.now()+30000;voiceFor(S.who,text,id,sec);return}
 /* this device cannot run the character voices: use Claude's voice all session, never a mix */
 if(!tts)return;
 talkEnd=Date.now()+90000;tts.speak(forVoice(text).slice(0,1900),{voice:CAST[S.who].voice,rate:PACE[S.who],language:lang}).then(()=>{if(id===sayId)talkEnd=0},e=>{if(e?.code==='not_granted'){tts=null;ttsOff=true}if(id===sayId)talkEnd=Date.now()+sec*1000});
}
/* The face must stay visible: when the words would reach it, they go below the chin and the character steps up a little */
function place(){const el=$('#say'),pet=$('#pet'),st=$('#stage');el.classList.remove('low');el.style.maxHeight='';for(const x of['#cast','#side'])$(x).style.maxHeight='';const H=pet.offsetHeight,T=pet.offsetTop;if(!H||asleep){pet.style.translate='';return}
 const p=pet.getBoundingClientRect(),q=pet.querySelector('.headg')?.getBoundingClientRect(),top=q?clamp((q.top-p.top)/p.height,0,.5):.05,chin=q?clamp((q.bottom-p.top)/p.height,.35,.74):.5;
 if(el.offsetTop+el.offsetHeight<=T+top*H+10){pet.style.translate='';return}
 const up=clamp(T+top*H-el.offsetTop,0,st.offsetHeight*.3);pet.style.translate=`0 ${-up}px`;el.classList.add('low');el.style.maxHeight=Math.max(96,st.offsetHeight-(T-up+chin*H)-14)+'px';
 /* on small screens the side buttons shorten and scroll instead of lying on the text */
 for(const x of['#cast','#side']){const b=$(x),room=el.offsetTop-b.offsetTop-6;if(b.offsetHeight>room)b.style.maxHeight=Math.max(54,room)+'px'}}
new MutationObserver(place).observe($('#say'),{childList:true,characterData:true,subtree:true});addEventListener('resize',place);
/* The next words for each kind of touch are chosen early and their recording fetched, so the answer starts at once */
const ahead={};
const line=(k,m,v)=>{const q=S.who+k,t=ahead[q];delete ahead[q];speak(t||pick(Eleven.choose(S.who,sayOf(S.who,k))),m,v);if(v!==false)soon()};
let soonT;function soon(ms=2500){clearTimeout(soonT);soonT=setTimeout(async()=>{const who=S.who,ok=()=>S.who===who&&!asleep&&S.sound===0&&AI.ok==='1'&&Eleven.can&&!document.hidden&&Date.now()>Eleven.low;
 for(const[k,m]of[['belly','gulus'],['pet','sevinc'],['foot','heyret'],['nose','heyret'],['poke','kedar']]){if(!ok())return;const q=who+k;if(ahead[q])continue;const t=pick(Eleven.choose(who,sayOf(who,k)));if(NAME.get()&&t.includes(NAME.get()))continue;
  try{for(const x of Eleven.parts(Eleven.clean(t)))await Eleven.get(who,x,voiceMood(m==='sevinc'&&need()?'':m),true);ahead[q]=t}catch{return}}},ms)}
function sources(a){const l=(a||[]).filter(s=>/^https:\/\//.test(s.url)).slice(0,3);if(!l.length)return;const d=document.createElement('div');d.className='src';for(const s of l){const x=document.createElement('a');x.href=s.url;x.target='_blank';x.rel='noopener';try{x.textContent=new URL(s.url).hostname.replace('www.','')}catch{continue}d.append(x)}$('#say').append(d)}
/* "dance!", "sleep!", "a riddle!" typed or spoken work like the buttons */
function command(text){const n=norm(text).replace(/[?.!,]/g,' ').trim(),w=S.who,few=n.split(/\s+/).length<6,ok=()=>{tally('chat');return true};
 if(w==='elcin'&&quiz){const a=quiz[1][quiz[2]];if(n.split(' ').some(x=>x.length>1&&norm(a).split(' ')[0].startsWith(x.slice(0,Math.max(3,x.length-3)))&&x.startsWith(norm(a).slice(0,2)))){$(`#strip [data-o="${quiz[2]}"]`)?.click();return ok()}if(/cavab|bilmirem|de gorum/.test(n)){quiz=null;strip();speak(`Cavab: ${a}! Asan idi də! Bir də deyim?`,'gulus');act('jump',1200);return ok()}}
 if(w==='leyla'&&(tr.on||parseTr(text).asked)||!few)return false;
 if(/\breqs|lezgi|yalli|^oyna gorum/.test(n)){dance();return ok()}if(/qidiqla/.test(n)){touch('belly');return ok()}
 if(/\bhoppan|\btullan/.test(n)){speak(pick(Eleven.choose(w,sayOf(w,'dance'))),'gulus');act('jump',2600);return ok()}if(/\bfirlan/.test(n)){speak(pick(Eleven.choose(w,sayOf(w,'dance'))),'gulus');act('twirl',1700);return ok()}if(/el (ele|yelle|salla)/.test(n)){line('hello','sevinc');act('wave',2600);return ok()}
 if(/^(get )?(yat|yuxula)( |$)/.test(n)){go('yataq');sleep();return ok()}
 if(w==='elcin'&&/tapmaca/.test(n)||w==='agabala'&&/mesq|idman ed/.test(n)||w==='peri'&&/(alma|bag\w*) .*yig|^yig/.test(n)||w==='cefer'&&/^(mene )?(bir sey|yemek|xorek|pulsuz)\w* .*bisir/.test(n)||w==='fatma'&&/geyimim|qiymet|bal ver|nece gorun|yarasir/.test(n)){skill();return ok()}
 return false}
async function chat(text){
 if(busy||!text)return;lastTouch=Date.now();if(Mic.state)Mic.stop?.();
 if(asleep){line('sleep','',true);return}
 if(command(text))return;
 if(AI.url&&AI.ok===null){busy=true;await AI.agree();busy=false}
 busy=true;act('think',9000);$('#say').classList.remove('long');$('#say').textContent=S.who==='alim'?'Hmm, qoy kitablarıma baxım…':'Hmmm… qoy fikirləşim…';const who=S.who,h=hist[who]=hist[who]||[];h.push({role:'user',content:text});let r;
 if(sampler)try{
  const ctx=h.slice(-12);while(ctx[0]?.role!=='user')ctx.shift();
  const res=await sampler([{role:'user',content:askPrompt(who,me(),NEED[S.room][1])+'\n\nOyunçunun sözü: '+ctx[0].content},...ctx.slice(1)],{cache:false,...(who==='alim'&&canSearch?{webSearch:true}:{})});
  const x=res.text.replace(/\*\*|^#+ /gm,'').trim(),all=[...x.matchAll(/(sevinc|gulus|heyret|kedar|utan|istek)\s*\|/gi)],k=all[all.length-1];r=k?{mood:k[1].toLowerCase(),text:x.slice(k.index+k[0].length).trim()}:{mood:'sevinc',text:x};if(!r.text)r=null;else r.src=res.sources;
 }catch(e){if(e?.code==='not_granted')sampler=null}
 if(!r&&AI.on&&Date.now()>AI.down&&!HARM.test(norm(text)))try{r=await AI.chat(who,text,h.slice(0,-1).slice(-8));Eleven.fresh.add(r.text)}catch(e){if(e.status!==429)AI.down=Date.now()+30000}
 r=r||await smartReply(text,who).catch(()=>localReply(text,who));busy=false;delete $('#pet').dataset.act;if(!/^(sevinc|gulus|heyret|kedar|utan|istek)$/.test(r.mood))r.mood='sevinc';
 h.push({role:'assistant',content:r.mood+'|'+r.text});if(h.length>24)h.splice(0,2);
 if(who!==S.who)return;speak(r.text,r.mood);sources(r.src);if(who==='qurban'&&r.text.includes('\n')){saz();act('saz',3400)}if(who==='sona'&&r.text.length>150)act('rock',12000);if(who==='tofiq'&&r.mood==='gulus')act('laugh',2200);tally('chat');add('fun',4);xp(who==='alim'?4:2);
}
/* mic: recognition in Azerbaijani first, dictation where that is refused */
let dict=null;const micShow=()=>$('#mic').hidden=!Mic.can&&!dict;
window.claude?.use?.('dictation').then(d=>{dict=d;micShow();if(d){d.onPartial(({text})=>$('#msg').value=text);let full='';d.onFinal(({text})=>{full+=text+' ';$('#msg').value=full.trim()});d.onState(({state})=>{$('#mic').classList.toggle('on',state==='listening');if(state==='idle'&&full.trim()){const t=full.trim();full='';$('#msg').value='';chat(t)}})}}).catch(()=>{});
const micUI={state(s){$('#mic').classList.toggle('on',s==='on');$('#mic').classList.toggle('wait',s==='wait'||s==='think');$('#mic').setAttribute('aria-pressed',s==='on');if(s==='on'){$('#say').classList.remove('long');$('#say').textContent='Qulaq asıram, danış…'}if(s==='think')$('#say').textContent='Eşitdim, bir saniyə…';if(!s){session('playback');audio()}},
 partial(t){$('#msg').value=t},done(t){$('#msg').value='';$('#say').textContent=`“${t}”`;chat(t)},fail(c,why){$('#msg').value='';if(c==='keys')$('#msg').focus();speak((MICSAY[c]||MICSAY.none)+(why?` (kod: ${why}, v17)`:''),'utan',false)},
 /* the phone's speech service needs the sound system to itself */
 audio(own){if(own===undefined||own==='auto'){session(own||'play-and-record');return}if(own){session('play-and-record');ac?.suspend?.().catch(()=>{})}else{session('playback');ac?.resume?.().catch(()=>{});checkAudio()}}};
$('#mic').onclick=()=>{if(busy)return;if(asleep){line('sleep','');return}lastTouch=Date.now();
 if(dict){if($('#mic').classList.contains('on'))return dict.stop();dict.start().catch(e=>{if(e?.code==='not_granted'){dict=null;micShow()}});return}
 if(!Mic.state){hush();VoiceBox.stop();clearTimeout(talkEnd);talkEnd=0}Mic.start(micUI).catch(()=>{Mic.end(micUI);micUI.fail('none')})};
$('#chat').onsubmit=e=>{e.preventDefault();audio();const t=$('#msg').value.trim();$('#msg').value='';chat(t)};

/* ── Progress ── */
function add(k,v){me()[k]=clamp(me()[k]+v);bars()}
function xp(n){const a=level();S.xp+=n;if(level()>a){const c=25;S.coins+=c;FX.up();float('+'+c,50,40);setTimeout(()=>{float(`Səviyyə ${level()}!`,38,24);if(!busy&&Date.now()>talkEnd&&!$('#say').matches('.long')){line('level','gulus');act('jump',1860)}},500)}hud()}
function pay(n){S.coins+=n;hud()}
function float(t,x,y){const d=document.createElement('div');d.className='fx';d.textContent=t;d.style.cssText=`left:${x}%;top:${y}%`;$('#stage').append(d);setTimeout(()=>d.remove(),1300)}
function hud(){const l=level(),a=40*(l-1)**2,b=40*l*l;$('#lv').textContent=l;$('#nm').textContent=CAST[S.who].name;$('#xp i').style.width=(S.xp-a)/(b-a)*100+'%';$('#coins').textContent=money(S.coins);save()}
function bars(){for(const r in NEED){const v=me()[NEED[r][0]],b=$('#r-'+r);b.classList.toggle('low',v<30);b.querySelector('u').style.width=v+'%';b.setAttribute('aria-label',`${NEED[r][1]}: ${Math.round(v)}%`)}const d=$('.dirt');if(d)d.style.opacity=clamp((55-me().clean)/30,0,.85)}

/* ── Drawing the scene ── */
const night=()=>{const h=new Date().getHours();return h>=19||h<6};
function drawPet(){$('#pet').innerHTML=petSVG(S.who,me());cls();bars();$('#msg').placeholder=`${CAST[S.who].name}: “Bir söz de…”`}
function drawRoom(){yurdWho=S.who;$('#bg').innerHTML=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">${roomSVG(S.room,S.decor[S.room],night())}</svg>`;for(const r in NEED)$('#r-'+r).setAttribute('aria-pressed',r===S.room);strip()}
function drawCast(){$('#cast').innerHTML=ORDER.map(k=>`<button data-k="${k}" class="${S.pets[k].sleep?'zz':''}" aria-pressed="${k===S.who}" aria-label="${CAST[k].name}, ${CAST[k].who}${S.pets[k].sleep?', yatır':''}">${petSVG(k,S.pets[k],'c'+k).replace('viewBox="0 0 400 560"','viewBox="20 12 360 300"').replace('class="petsvg"','')}</button>`).join('')}
$('#cast').onclick=e=>{const b=e.target.closest('button');if(b)meet(b.dataset.k)};
function meet(k){if(k===S.who)return;endTrain();quiz=null;asks=false;hush();const was=asleep;S.who=k;asleep=!!me().sleep;if(asleep&&S.room!=='yataq'){S.last=S.room;S.room='yataq';drawRoom()}else if(was&&!asleep){S.room=S.last||'heyet';drawRoom()}else if(S.room==='heyet'&&S.decor.heyet.wall==='yurd')drawRoom();clearFoam();drawPet();bed();drawCast();strip();hud();FX.pop();setTimeout(readyTune,1800);soon(3500);$(`#cast [data-k=${k}]`)?.scrollIntoView({block:'nearest'});if(asleep){line('sleep','');return}const nd={yorgun:'tired',ac:'hungry',cirkli:'dirty',dar:'bored'}[need()];if(nd){line(nd,'');return}speak(pick(Eleven.choose(k,sayOf(k,'hello'))));act('wave',1900)}
function friends(){$('#body').innerHTML=`<div class="friends">${ORDER.map(k=>`<button data-k="${k}" aria-pressed="${k===S.who}">${petSVG(k,S.pets[k],'d'+k).replace('viewBox="0 0 400 560"','viewBox="10 10 380 310"').replace('class="petsvg"','').replace('class="dirt"','display="none"')}<b>${CAST[k].name}</b><i>${CAST[k].who}</i><span>${SKILL[k].d}</span><small>${SKILL[k].p}</small></button>`).join('')}</div><p class="credit">Səslər: Piper və ISSAI KazakhTTS (CC BY 4.0) əsasında, hər personaj üçün dəyişdirilib. <a href="privacy.html">Məxfilik</a></p>`;$('#body').onclick=e=>{const b=e.target.closest('[data-k]');if(b){shut();meet(b.dataset.k)}}}
/* ── Abilities ── */
let quiz=null,asks=false,train=null;
function saz(){const N=[0,0,3,5,3,2,0,-2,0,3,5,7,5,3,2,0];N.forEach((n,i)=>{const t=i*.19,f=220*2**(n/12);tone(f,t,.3,'sawtooth',.05);tone(f*1.5,t+.012,.24,'triangle',.05);if(i%4===0)tone(110,t,.4,'sawtooth',.04)})}
function endTrain(){if(!train)return;clearTimeout(train.t);train=null}
function skill(){if(asleep){line('sleep','');return}if(busy)return;const w=S.who;audio();
 if(w==='tofiq'){speak(fresh1(TALK[3][2].tofiq),'gulus');act('laugh',2600);add('fun',5);xp(1)}
 if(w==='alim'){asks=!asks;strip();act('wave',1400);speak('Buyur, a bala, sualını yaz! Ya da aşağıdakılardan birini seç.','sevinc')}
 if(w==='fatma'){act('twirl',1700);const p=me(),key=[p.hat,p.top,p.acc].join(),sets=['kelagayi,don,sirga','papaq,cuxa,big','ag,cuxa,big','akademik,pencek,pensne','yaylig,arxaliq,eynek','sikke,sal,sirga','araqcin,arxaliq,sirga','saman,bluz,gun','kepka,mayka,gun'],n=[p.hat,p.top,p.acc].filter(x=>x!=='yox').length,v=sets.includes(key)?10:n*2+2+(p.hat.length+p.top.length*3+p.acc.length)%2;
  S.rated=S.rated||[];const nw=!S.rated.includes(key);if(nw){S.rated.push(key);pay(earn('fatma',v,3));xp(3)}speak(`${v} bal! `+(v>9?'Bıy, bütün Şəki dayanıb mağa baxacax!':v>6?'Yaxşıdı ey, amma bir bəzəh də olsa, göz deşər!':v>3?'Heylə-beylə... Dolaba bir də baxax.':'Bıy, belə çölə çıxmax olar? Güzgü küsəcax!')+(nw&&day().paid.fatma<4?` +${v} manat.`:''),v>6?'sevinc':'heyret')}
 if(w==='cefer'){const wait=240000-(Date.now()-(S.cook||0));if(wait>0){const m=Math.ceil(wait/60000);speak(`Qazan hələ qaynıyır, bajoğlu! ${m} dəqiqə də gözlə. Resept istiyirsən, yaz: “düşbərə necə bişir?”`,'istek');return}if(me().food>96){line('full','utan');return}S.cook=Date.now();const f=pick(FOODS.filter(f=>f.c==='x'&&f.p>15));act('cook',2600);speak('Qazanı qoydum, bir dəqiqə, bajoğlu!','sevinc',false);setTimeout(()=>{if(S.who==='cefer'&&!asleep)feed(f.id,true);else S.cook=0},1500)}
 if(w==='agabala'){if(train)return;act('lift',2200);if(me().energy<15){line('tired','kedar');return}train={n:0,t:setTimeout(()=>{const n=train.n,c=earn('mesq',Math.min(15,Math.floor(n/4)),5);train=null;pay(c);add('energy',-8);add('fun',8);xp(4);speak(n>30?`${n} dəfə! Pəhləvansan ki, qərdəş! +${c} manat.`:n>12?`${n} dəfə! Pis dəyil, adə, sabah yenə gəl. +${c} manat.`:`Cəmi ${n}? Əş, get bir kabab ye, qayıt! +${c} manat.`,'gulus')},8000)};speak('Başladıx, qərdəş! 8 saniyə mənə toxun, dördəmə! Bir-iki, bir-iki!','heyret',false)}
 if(w==='leyla'){act('wave',1600);const x=pick(WORDS);speak(sayWord(x),'sevinc');xp(4)}
 if(w==='sona')chat('Mənə qısa bir nağıl danış');
 if(w==='qurban')chat('Mənə yeni bir bayatı qoş');
 if(w==='peri'){const wait=300000-(Date.now()-(S.bag||0));if(wait>0){speak(`Almalar hələ yetişmiyibdü, ${Math.ceil(wait/60000)} dəqiqə də gözlə. ${pick(TIPS)}`,'sevinc');return}S.bag=Date.now();act('pick',2800);const n=8+Math.floor(Math.random()*8),c=earn('bag',n,8);pay(c);add('fun',6);xp(4);FX.coin();for(let i=0;i<6;i++)setTimeout(()=>{float('●',30+Math.random()*40,20+Math.random()*30);FX.pop()},i*130);speak(`${n} alma yığdux! ${c?`Bazarda satdum: +${c} manat.`:'Bu gün bazar bağlandu, almaları paylıyax!'} ${pick(TIPS)}`,'gulus')}
 if(w==='elcin'){let q;do q=pick(RIDDLES);while(quiz&&q===quiz);quiz=q;strip();speak(q[0],'sevinc');act('jump',1300)}
}
$('#rooms').innerHTML=Object.entries(NEED).map(([r,[,n]])=>`<button id="r-${r}" data-r="${r}">${ICON[r]}${n}<i><u></u></i></button>`).join('');
$('#rooms').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.r)};
function go(r){if(r===S.room)return;if(asleep){speak(`${CAST[S.who].name} yatağında yatır. Başqa yerə getmək üçün əvvəl onu oyat, ya da soldan başqa dost seç.`,'',false);return}clearFoam();S.room=r;drawRoom();FX.pop();save()}
function strip(){
 if(S.who!=='leyla')tr.on=false;const s=$('#strip'),r=S.room,B=(id,t,on)=>`<button id="${id}" class="${on?'on':''}">${t}</button>`;s.scrollLeft=0;const SP=`<button class="sp" id="a-sp">${SKILL[S.who].b}</button>`+(S.who==='leyla'?B('a-tr','Tərcümə et',tr.on):'');
 if(quiz){s.innerHTML=quiz[1].map((o,i)=>`<button data-o="${i}">${o}</button>`).join('')+'<button id="a-nq">Başqa tapmaca</button><button id="a-xq">Bağla</button>';return}
 if(asks){s.innerHTML='<button id="a-xq">Bağla</button>'+ASKS.map((q,i)=>`<button data-q="${i}">${q}</button>`).join('');return}
 if(r==='metbex')s.innerHTML=`<button class="sp" id="a-menu">Menyu<br>${FOODS.length} yemək</button>`+SP+FOODS.map(f=>`<button class="food" data-f="${f.id}" aria-label="${f.n}, ${f.p?cost(f)+' manat':'pulsuz'}"><svg viewBox="0 0 100 100">${f.d}</svg>${f.n}<small>${f.p?cost(f)+' ₼':'pulsuz'}</small></button>`).join('');
 if(r==='heyet')s.innerHTML=SP+(playing?B('a-reqs',`Dayandır<br><small>${esc(playing)}</small>`,true):B('a-reqs','Rəqs et'))+B('a-mus','Musiqi')+(S.who==='tofiq'?'':B('a-zar','Zarafat de'))+B('a-kulek','Xəzri əssin')+B('a-qid','Qıdıqla');
 if(r==='hamam')s.innerHTML=SP+B('a-kise','Kisə və köpük',tool==='kise')+B('a-dus','Su tök',tool==='dus');
 if(r==='yataq')s.innerHTML=B('a-yat',asleep?'Oyat':'Yatızdır',asleep)+(asleep?'':SP);
}
$('#strip').onclick=e=>{const b=e.target.closest('button');if(!b)return;lastTouch=Date.now();const id=b.id;
 if(id==='a-sp')skill();if(id==='a-tr'){tr.on=!tr.on;setTr();if(tr.on){act('wave',1400);speak('Davay! Azərbaycanca, ingiliscə, rusca və ya türkcə söz yaz, çevirim.','sevinc');$('#msg').focus()}}if(id==='a-menu')open('menyu');if(id==='a-nq')skill();if(id==='a-xq'){quiz=null;asks=false;strip()}
 if(b.dataset.q)chat(ASKS[b.dataset.q]);
 if(b.dataset.o&&quiz){const ok=+b.dataset.o===quiz[2],a=quiz[1][quiz[2]];if(ok){quiz=null;strip();act('jump',1900);const c=earn('tapmaca',10,5);pay(c);FX.coin();xp(3);speak(`Tapdın! ${a}! `+(c?'Al, 10 manat. Bir də deyim?':'Bu günlük pulum bitdi da, amma tapmacam çoxdu!'),'gulus')}else{b.disabled=true;b.style.opacity=.4;FX.bad();act('shake',500);speak('Yo-o-ox! Bir də fikirləş də!','gulus')}}
 if(b.dataset.f){if(!dragged)feed(b.dataset.f);dragged=false}
 if(id==='a-reqs')playing?danceEnd():dance();if(id==='a-mus')open('musiqi');if(id==='a-zar'){speak(joke(S.who),'gulus');act('laugh',2600);add('fun',5);xp(1)}
 if(id==='a-kulek')wind();if(id==='a-qid')touch('belly');
 if(id==='a-kise'){tool='kise';strip();$('#say').textContent='Barmağınla üstümdə gəzdir, köpüklə məni!'}
 if(id==='a-dus'){tool='dus';strip();shower()}
 if(id==='a-yat')asleep?wake():sleep();
};
setTr=()=>{strip();$('#msg').placeholder=tr.on?'Tərcümə üçün söz yaz…':`${CAST[S.who].name}: “Bir söz de…”`};
/* ── Food ── */
let dragged=false;
/* a price is the same for everybody, always: it never depends on the balance or on who is playing */
const cost=f=>f.p;
function feed(id,free){const f=FOODS.find(x=>x.id===id),pr=free?0:cost(f);if(me().food>96){line('full','utan');return}if(S.coins<pr){line('poor','kedar');FX.bad();return}
 S.coins-=pr;FX.eat();chew=Date.now()+1500;act('eat',1500);tally('feed');add('food',Math.round(f.food*(S.who==='cefer'?1.25:1)));add('fun',f.fun*(S.who==='peri'&&f.c==='i'?2:1));add('clean',-3);xp(4);float('+'+Math.round(f.food*(S.who==='cefer'?1.25:1)),54,34);const eater=S.who;setTimeout(()=>S.who===eater&&!asleep&&speak((free?`Buyur, bajoğlu, ${f.n}! Pulsuzdu, bişirmişəm! `:'')+(free?'':foodSay(S.who,f)),'istek'),900)}
let chew=0;
$('#strip').addEventListener('pointerdown',e=>{const b=e.target.closest('.food');if(!b)return;dragged=false;const y0=e.clientY;let g;
 const mv=v=>{if(!g&&y0-v.clientY>14){g=document.createElement('div');g.id='ghost';g.innerHTML=b.querySelector('svg').outerHTML;document.body.append(g);dragged=true}if(g){g.style.left=v.clientX+'px';g.style.top=v.clientY+'px';look(v);chew=near(v)?Date.now()+150:chew}};
 const near=v=>{const r=$('#pet').getBoundingClientRect(),m=CAST[S.who].mouth;return Math.hypot(v.clientX-(r.left+r.width*m[0]/400),v.clientY-(r.top+r.height*m[1]/560))<r.width*.36};
 const up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(g){g.remove();if(v.type==='pointerup'&&near(v))feed(b.dataset.f);setTimeout(()=>dragged=false,50)}};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
/* ── Sleep ── */
function sleep(){asleep=me().sleep=true;hush();mood='';delete $('#pet').dataset.act;dancing=0;cls();bed();drawCast();strip();line('sleep','');save()}
function bed(){$('#stage').classList.toggle('night',asleep);$('#bed').innerHTML=asleep?bedSVG(S.who,me()):''}
function wake(quiet){if(!asleep)return;asleep=me().sleep=false;bed();cls();drawCast();strip();save();if(!quiet){line('wake','heyret');act('stretch',1600);xp(3)}}
/* ── Bath ── */
let foam=[];const clearFoam=()=>{foam.forEach(f=>f.remove());foam=[]};
function scrub(e){const r=$('#stage').getBoundingClientRect(),s=16+Math.random()*30,d=document.createElement('div');d.className='foam';d.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2+(Math.random()-.5)*30}px;top:${e.clientY-r.top-s/2+(Math.random()-.5)*30}px`;$('#stage').append(d);foam.push(d);if(foam.length>70)foam.shift().remove();add('clean',.45);if(foam.length%6===1)act('wash',900);if(foam.length%9===0)FX.water();if(foam.length===12)line('bath','gulus')}
function shower(){act('shake',1900);const w=$('#stage').clientWidth;for(let i=0;i<60;i++)setTimeout(()=>{const d=document.createElement('div');d.className='drop';d.style.left=w/2+(Math.random()-.5)*230+'px';d.style.top='18%';$('#stage').append(d);setTimeout(()=>d.remove(),600);if(i%6===0)FX.water()},i*28);
 const n=foam.length;setTimeout(()=>{foam.forEach(f=>{f.style.opacity=0;f.style.transform='translateY(60px)'});setTimeout(clearFoam,500);if(n>10){add('clean',30);xp(5);tally('wash');line('clean','sevinc')}else speak('Əvvəl köpük, sonra su! Hamamın qanunu budur.','heyret')},1200)}
/* ── Touch ── */
let pokes=[],stroke=0,down=null,lastTouch=Date.now();
function touch(k){if(asleep){line('sleep','');return}lastTouch=Date.now();const m={pet:'sevinc',belly:'gulus',foot:'heyret',nose:'heyret',poke:'kedar'}[k];const p=$('#pet');p.classList.remove('jolt');const nd=need();if((k==='pet'||k==='poke')&&nd&&Math.random()<.5)line({yorgun:'tired',ac:'hungry',cirkli:'dirty',dar:'bored'}[nd],'');else line(k,m);act({pet:'cuddle',belly:'tickle',foot:'jump',nose:'back',poke:'shake'}[k],{pet:2200,belly:2600,foot:1240,nose:700,poke:900}[k]);FX.pop();add('fun',k==='poke'?-2:3);xp(1)}
$('#pet').addEventListener('pointerdown',e=>{audio();if(train){train.n++;FX.pop();float(train.n,45+Math.random()*10,40);act('jack',400);return}down=e;stroke=0;try{$('#pet').setPointerCapture(e.pointerId)}catch{}if(S.room==='hamam'&&tool==='kise')scrub(e)});
$('#pet').addEventListener('pointermove',e=>{if(!down)return;stroke+=Math.abs(e.movementX||0)+Math.abs(e.movementY||0);if(S.room==='hamam'&&tool==='kise')scrub(e)});
$('#pet').addEventListener('pointerup',e=>{if(!down)return;down=null;if(S.room==='hamam'&&tool==='kise')return;const r=$('#pet').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*400,y=(e.clientY-r.top)/r.height*560;
 if(stroke>90)return touch(y<300?'pet':'belly');const n=Date.now();pokes=pokes.filter(t=>n-t<2500);pokes.push(n);if(pokes.length>4){pokes=[];return touch('poke')}
 touch(y>495?'foot':y>290?'belly':Math.abs(x-200)<38&&y>185?'nose':'pet')});
$('#pet').addEventListener('pointercancel',()=>down=null);
/* ── Dance ── */
/* Each character has its own dance and its own tunes; the player's own songs take turns with them. */
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');const turnOf={};let danceT,danceWho,playing='';
const tunesOf=w=>[...Songs.list.map(s=>s.id),...Object.keys(TUNES).filter(k=>TUNES[k][0]===w)];
function danceEnd(){if(!playing)return;clearInterval(danceT);playing='';dancing=0;Music.stop();cls();strip()}
function dance(id){if(asleep){line('sleep','');return}if(me().energy<15){line('tired','kedar');act('stretch',1600);return}
 danceEnd();const L=tunesOf(S.who);if(id===undefined){id=L[(turnOf[S.who]||0)%L.length];turnOf[S.who]=(turnOf[S.who]||0)+1}
 const own=Songs.list.find(s=>s.id===id),a=audio(),loud=S.sound!==2&&a;let len=20,b=60/TUNES[tunesOf(S.who).find(k=>TUNES[k])][3];
 delete $('#pet').dataset.act;clearTimeout(moodT);mood='';line('dance','',false);clearTimeout(moodT);mood='';
 if(own){len=600;b=own.beat||b;if(loud)Music.song(own,a,bad=>{danceEnd();if(bad)speak('Bu mahnı açılmadı. Başqasını seç da!','kedar')});else len=20}
 else{const r=loud?Music.tune(id,a):null;b=60/TUNES[id][3];len=r?r.len:20}
 /* a waltz step fits any tune, but its beat must not become a blur */
 if(own){while(b<.36)b*=2;while(b>.95)b/=2}
 $('#pet').style.setProperty('--b',b.toFixed(4)+'s');playing=own?own.name:TUNES[id][1];danceWho=S.who;dancing=Date.now()+len*1000;cls();strip();
 add('fun',S.who==='qurban'?28:14);add('energy',-6);xp(4);const ctx=loud&&Music.ctx();
 danceT=setInterval(()=>{if(Date.now()>=dancing||asleep||S.who!==danceWho||S.room!=='heyet'||document.hidden||S.sound===2&&loud||(typeof Mic!=='undefined'&&Mic.state)||ctx&&ctx!==ac||stopGame)return danceEnd();if(loud)Music.duck(talkEnd>Date.now()&&!hold)},120)}
/* have the next tune ready, so that the tap answers at once */
const readyTune=()=>{if(asleep||S.sound===2)return;const L=tunesOf(S.who),k=L[(turnOf[S.who]||0)%L.length];if(TUNES[k])Music.render(k)};
function musiqi(msg){$('#ttl').textContent='Musiqi';const row=(k,n,t,own)=>`<div class="tune"><button data-p="${k}"><b>${n}</b><span>${t}</span></button>${own?`<button data-d="${k}" class="del" aria-label="${n}: sil">Sil</button>`:''}</div>`;
 const mine=Songs.list.map(s=>row(s.id,esc(s.name),'Sənin mahnın',1)).join(''),O=[S.who,...ORDER.filter(k=>k!==S.who)];
 $('#body').innerHTML=`<div class="tunes"><label class="big addsong">Öz mahnını əlavə et<input type="file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg" hidden></label><p id="songmsg">${msg||'“Leylican” kimi sevdiyin mahnının faylını (MP3, M4A) seç, hamı ona rəqs etsin. Mahnı yalnız sənin cihazında qalır, heç yerə göndərilmir.'}</p>${mine}<h3>Oyunun öz havaları</h3>${O.map(w=>Object.entries(TUNES).filter(([,t])=>t[0]===w).map(([k,t])=>row(k,t[1],`${CAST[w].name} · ${t[2]}`)).join('')).join('')}</div>`;
 $('#body input').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#songmsg').textContent='Mahnı hazırlanır…';try{const s=await Songs.add(f);if($('.tunes'))musiqi(`“${esc(s.name)}” əlavə olundu. Ona toxun, rəqs başlasın!`)}catch(x){if($('#songmsg'))$('#songmsg').textContent=x.message}};
 $('#body').onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Silinsin?';return}if(playing)danceEnd();await Songs.del(+b.dataset.d);return musiqi()}if(b.dataset.p){shut();dance(TUNES[b.dataset.p]?b.dataset.p:+b.dataset.p)}}}
Songs.load().then(()=>setTimeout(readyTune,2500));
/* ── Xəzri: the north wind steals the hat ── */
let hatAway=false;
function wind(){if(hatAway||asleep||S.room!=='heyet')return;const h=HATS[me().hat];if(!h.d){speak('Papağım yoxdur ki, külək nə aparsın? Dolabdan birini ver!','gulus');return}
 hatAway=true;line('wind','heyret');act('blown',5200);for(let i=0;i<9;i++)tone(300+Math.random()*200,i*.16,.4,'sine',.03,200);const g=$('.hatg');g.style.visibility='hidden';
 const b=document.createElement('button');b.id='flyhat';b.setAttribute('aria-label','Papağı tut');b.innerHTML=`<svg viewBox="-140 -90 280 210">${h.d}</svg>`;$('#stage').append(b);const w=$('#stage').clientWidth,H=$('#stage').clientHeight,dir=Math.random()<.5?1:-1,t0=performance.now(),T=calm?9000:5200;let live=true;
 const end=ok=>{if(!live)return;live=false;b.remove();hatAway=false;const g=$('.hatg');if(g)g.style.visibility='';delete $('#pet').dataset.act;if(ok){act('jump',1240);FX.coin();const c=earn('xezri',S.who==='tofiq'?30:15,8);pay(c);add('fun',10);xp(6);speak(pick(sayOf(S.who,'caught')).replace(/ \+15.*$/,c?` +${c} manat.`:' Bu günlük manat bəsdi.'),'gulus')}else line('lost','kedar')};
 b.onpointerdown=()=>end(true);b.onclick=()=>end(true);
 (function fly(n){if(!live)return;const p=(n-t0)/T;if(p>1)return end(false);b.style.transform=`translate(${w/2-60+dir*Math.sin(p*9)*w*.36*Math.min(1,p*3)}px,${H*(.2+.22*Math.sin(p*14))+p*H*.15}px) rotate(${calm?0:p*900*dir}deg)`;requestAnimationFrame(fly)})(t0);
}
/* ── Sheets: wardrobe, games, dictionary ── */
let stopGame=null,dressed=false;
function open(k){$('#sheet').hidden=false;$('#body').innerHTML='';$('#ttl').textContent={dolab:'Dolab',oyun:'Oyunlar',luget:'Bakı lüğəti',dost:'Dostlar',menyu:'Menyu',otaq:'Dekor',manat:'Manat qazan',musiqi:'Musiqi'}[k];({dolab:()=>shop('dolab','hat'),otaq:()=>shop('otaq','wall'),manat:wallet,oyun:games,luget:()=>luget(),dost:friends,menyu:()=>menu('x'),musiqi:()=>musiqi()})[k]();$('#shut').focus()}
function shut(){stopGame?.();stopGame=null;$('#sheet').hidden=true;save();if(dressed){dressed=false;asleep?bed():act('twirl',1700)}}
$('#shut').innerHTML=ICON.x;$('#shut').onclick=shut;$('#sheet').onclick=e=>{if(e.target.id==='sheet')shut()};addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)shut()});
$('#side').onclick=e=>{const b=e.target.closest('button');if(b)open(b.dataset.open)};
[['dost','Dostlar'],['dolab','Dolab'],['otaq','Dekor'],['oyun','Oyun'],['luget','Lüğət']].forEach(([k,n])=>$('#b-'+k).innerHTML=ICON[k]+n);
/* One shop for clothes (S.pets[who]) and for the room you are standing in (S.decor[room]).
   Tap = try on; the button under the preview buys or puts it on. */
const LOCK=p=>p<300?1:p<900?2:p<2000?4:p<4500?7:p<9000?10:14,TIER=p=>p<300?['Adi','#7f939b']:p<900?['Yaxşı','#2d6b4a']:p<2000?['Nadir','#1d4f8c']:p<4500?['Qiymətli','#7a3f8f']:p<9000?['Əfsanəvi','#a3202f']:['Şah malı','#a86f0c'];
const money=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
function shop(kind,tab,tryK){
 const wear=kind==='dolab',c=CAST[S.who],yard=S.room==='heyet',T=wear?{hat:['Papaq',HATS],top:['Geyim',TOPS],acc:['Bəzək',ACCS],hand:['Əl əşyası',HANDS],fur:['Rəng',FUR]}:{wall:yard?['Mənzərə',SCENES,'scene']:['Divar',WALLS],floor:[yard?'Yer':'Döşəmə',FLOORS],rug:['Xalça',RUG],left:['Sol əşya',OBJ,'obj'],right:['Sağ əşya',OBJ,'obj'],hang:['Asma',HANG]};
 tab=T[tab]?tab:Object.keys(T)[0];const L=T[tab][1],ns=T[tab][2]||tab,at=wear?me():S.decor[S.room],cur=at[tab],k=tryK&&L[tryK]?tryK:cur,o=L[k];
 const own=(k,o)=>!o.p||S.own.includes(ns+k)||(wear&&c[tab]===k)||(ns==='rug'&&k==='qirmizi'),pr=o=>o.p,mine=own(k,o),lk=LOCK(o.p),short=pr(o)-S.coins;
 const pic=(k,o)=>{if(k==='yox')return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="28" fill="none" stroke="#b9a68c" stroke-width="7"/><path d="M31 31L69 69" stroke="#b9a68c" stroke-width="7"/></svg>';
  if(ns==='hat')return `<svg viewBox="-150 -125 300 250">${o.d}</svg>`;if(ns==='top')return `<svg viewBox="50 250 300 300"><clipPath id="w${k}"><path d="${TORSO}"/></clipPath><path d="${TORSO}" fill="${c.torso||c.skin}"/><g clip-path="url(#w${k})">${o.d}</g>${o.skirt||''}</svg>`;
  if(ns==='acc')return o.back?`<svg viewBox="-10 200 420 370">${o.d(c)}<path d="${TORSO}" fill="${c.skin}"/></svg>`:o.body?`<svg viewBox="80 250 260 230"><path d="${TORSO}" fill="${c.torso||c.skin}"/>${o.d(c)}</svg>`:`<svg viewBox="95 110 210 200"><ellipse cx="200" cy="200" rx="98" ry="88" fill="${c.skin}"/>${o.d(c)}</svg>`;
  if(ns==='hand')return `<svg viewBox="${k==='sar'||k==='cetir'?'200 150 230 310':'220 310 200 200'}">${o.d}</svg>`;
  if(ns==='fur')return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="${o.c[1]}"/><path d="M50 8A42 42 0 0 0 50 92C30 74 30 28 50 8Z" fill="${o.c[0]}"/><circle cx="42" cy="50" r="33" fill="${o.c[0]}"/></svg>`;
  if(ns==='rug')return `<svg viewBox="460 765 680 140">${rug(k)}</svg>`;if(ns==='obj')return `<svg viewBox="-130 -330 260 345">${o.d}</svg>`;
  if(ns==='hang')return `<svg viewBox="400 0 800 260"><rect x="400" width="800" height="260" fill="#16697a"/>${o.d}</svg>`;if(ns==='floor')return `<svg viewBox="560 750 400 150" preserveAspectRatio="xMidYMid slice">${o.d(742)}</svg>`;
  if(ns==='wall')return `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="${o.c[0]}"/>${buta(24,28,.8,o.c[1],o.c[0])}${buta(72,28,.8,o.c[1],o.c[0])}<path d="M0 56H50V100H0Z" fill="${o.c[2]}"/><path d="M50 56H100V100H50Z" fill="${o.c[3]}"/>${star(25,78,14,o.c[3])}${star(75,78,14,o.c[2])}</svg>`;
  return `<svg viewBox="380 0 840 760" preserveAspectRatio="xMidYMid slice">${roomSVG('heyet',{wall:k},night())}</svg>`};
 const top=$('#body').querySelector('.items')?.dataset.k===kind+tab?$('#body').querySelector('.items').scrollTop:0,[tn,tc]=TIER(o.p);
 const act=k===cur?`<button class="big" id="buy" disabled>${wear?'Əynində':'Yerində'}</button>`:mine?`<button class="big" id="buy">${wear?(k==='yox'?'Çıxart':'Geyin'):(k==='yox'?'Götür':'Yerləşdir')}</button>`:level()<lk?`<button class="big" id="buy" disabled>Səviyyə ${lk} lazımdır</button>`:short>0?`<button class="big" id="buy" disabled>Manatın çatmır</button>`:`<button class="big" id="buy">Al</button>`;
 $('#ttl').textContent=wear?'Dolab':NEED[S.room][1]+' dekoru';
 $('#body').innerHTML=`<div class="shop"><div class="prev">${wear?petSVG(S.who,{...me(),[tab]:k},'v').replace('class="petsvg"','class="still"').replace('class="dirt"','display="none"').replace('viewBox="0 0 400 560"','viewBox="-20 -14 460 580"'):`<svg viewBox="420 0 760 900" preserveAspectRatio="xMidYMax slice">${roomSVG(S.room,{...S.decor[S.room],[tab]:k},night())}</svg>`}<div><b>${o.n}</b>${o.p?`<em style="background:${tc}">${tn}</em>`:''}${mine?'':`<strong class="price">Qiyməti: ${money(pr(o))} manat</strong>`}${act}<span class="chip"><i class="coin"></i>${money(S.coins)}</span></div></div><div class="tabs">${Object.entries(T).map(([t,x])=>`<button data-t="${t}" aria-pressed="${t===tab}">${x[0]}</button>`).join('')}</div><div class="items" data-k="${kind+tab}"><div class="grid">${Object.entries(L).sort((a,b)=>a[1].p-b[1].p).map(([i,x])=>`<button data-i="${i}" aria-pressed="${i===k}" class="${own(i,x)||level()>=LOCK(x.p)?'':'lock'}">${pic(i,x)}${x.n}<small style="color:${own(i,x)?'#2d6b4a':TIER(x.p)[1]}">${i===cur?(wear?'Əynində':'Yerində'):own(i,x)?'Səndə var':level()<LOCK(x.p)?`Səviyyə ${LOCK(x.p)} · ${money(pr(x))}`:money(pr(x))+' manat'}</small></button>`).join('')}</div></div></div>`;
 $('#body .items').scrollTop=top;
 $('#body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t)return shop(kind,b.dataset.t);if(b.dataset.i){FX.pop();return shop(kind,tab,b.dataset.i)}
  if(b.id==='buy'){if(!mine){if(S.coins<pr(o)||level()<lk)return;S.coins-=pr(o);S.own.push(ns+k);if(wear&&S.who==='fatma')add('fun',20);FX.up();xp(Math.min(40,8+Math.round(o.p/150)))}else FX.pop();at[tab]=k;if(wear){drawPet();drawCast();dressed=true;line('dress','sevinc',false)}else drawRoom();hud();shop(kind,tab)}};
}
function wallet(){const d=day();$('#body').innerHTML=`<div class="tasks"><button data-c="gift" ${d.gift?'disabled':''}><b>Günün hədiyyəsi</b><span>Ardıcıl ${d.streak+(d.gift?0:1)}. gün. Hər gün gəlsən, hədiyyə böyüyür!</span><em>${d.gift?'Alındı':'+'+GIFT[Math.min(6,d.streak)]+' manat al'}</em></button>${TASKS.map((t,i)=>{const n=Math.min(t[1],d.n[t[0]]||0),ok=n>=t[1],dn=d.done.includes(i);return `<button data-c="${i}" ${dn||!ok?'disabled':''}><b>${t[3]}</b><span class="bar"><i style="width:${n/t[1]*100}%"></i></span><em>${dn?'Alındı':ok?'+'+t[2]+' manat al':`${n}/${t[1]} · ${t[2]} manat`}</em></button>`}).join('')}<p>Ən çox manat oyunlardan gəlir. Səviyyən qalxdıqca oyunlar daha çox verir: indi +${Math.min(100,(level()-1)*5)}%.</p><button class="big" id="togames">Oyunlara keç</button></div>`;
 $('#body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='togames')return games();const c=b.dataset.c;if(c==='gift'){if(d.gift)return;pay(GIFT[Math.min(6,d.streak)]);d.streak++;d.gift=true}else{const t=TASKS[c];if(d.done.includes(+c)||(d.n[t[0]]||0)<t[1])return;d.done.push(+c);pay(t[2]);xp(5)}FX.coin();badge();save();wallet()}}
function menu(c){$('#body').innerHTML=`<div class="tabs">${Object.entries(CATS).map(([k,n])=>`<button data-t="${k}" aria-pressed="${k===c}">${n}</button>`).join('')}</div><div class="grid">${FOODS.filter(f=>f.c===c).map(f=>`<button data-f="${f.id}">${foodPic(f.id)}${f.n}<small>${f.p?cost(f)+' manat':'Pulsuz'}</small></button>`).join('')}</div>`;$('#body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t)return menu(b.dataset.t);const f=FOODS.find(x=>x.id===b.dataset.f);if(S.coins<cost(f)){FX.bad();b.querySelector('small').textContent=`${cost(f)} manat · manatın çatmır`;return}shut();feed(f.id)}}
function luget(w){w=LUG[w]?w:S.who;$('#ttl').textContent='Ləhcə lüğəti';$('#body').innerHTML=`<div class="tabs">${ORDER.map(k=>`<button data-r="${k}" aria-pressed="${k===w}">${HOME_OF[k]}</button>`).join('')}</div><div class="dict">${LUG[w].map((x,i)=>`<button data-w="${i}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>`;$('#body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r)return luget(b.dataset.r);shut();if(w!==S.who)meet(w);speak(LUG[w][b.dataset.w][2],'gulus');xp(1)}}
const foodPic=id=>`<svg viewBox="0 0 100 100">${FOODS.find(f=>f.id===id).d}</svg>`;
const CARD=[buta(50,52,2,'#a3202f','#f7c548'),star(50,50,42,'#16697a')+star(50,50,20,'#f7c548'),'<path d="M50 8L92 50L50 92L8 50Z" fill="#2d6b4a"/><path d="M50 30L70 50L50 70L30 50Z" fill="#f7c548"/>','<path d="M10 20H90L70 50L90 80H10L30 50Z" fill="#c2602a"/><circle cx="50" cy="50" r="13" fill="#fff"/>','<path d="M50 10V90M10 50H90M22 22L78 78M78 22L22 78" stroke="#7e1f3a" stroke-width="13"/><circle cx="50" cy="50" r="15" fill="#f0b429"/>','<path d="M12 88V48H32V28H50V12H68V28H88V88H68V54H32V88Z" fill="#1a5a7d"/>'].map(d=>`<svg viewBox="0 0 100 100">${d}</svg>`);
const GAMES=[...MORE,['nar','Nar yağışı','Narları səbətə yığ, daşlardan qaç!','#8f1428',foodPic('nar'),()=>nar()],['qutab','Qutab ustası','Saca bax, qızaranda çevir!','#b3691c',foodPic('qutab'),()=>qutab()],['xalca','Xalça cütləri','Eyni ilmələri tap!','#16374f',CARD[1],()=>xalca()]];
function games(){$('#ttl').textContent='Oyunlar';$('#body').innerHTML=`<div class="glist">${GAMES.map(g=>`<button class="game" data-g="${g[0]}" style="background:${g[3]}">${g[4]}<b>${g[1]}</b><span>${g[2]}</span><em>Rekord: ${S.best[g[0]]||0}</em></button>`).join('')}</div>`;$('#body').onclick=e=>{const b=e.target.closest('[data-g]');if(b)play(b.dataset.g)}}
function play(id){stopGame?.();stopGame=null;hush();const g=GAMES.find(x=>x[0]===id);$('#body').onclick=null;$('#body').scrollTop=0;$('#ttl').textContent=g[1];g[5]({arena,finish,FX,tone,who:S.who,fit:me(),stop:f=>stopGame=f})}
const arena=h=>{$('#body').innerHTML=`<div id="arena">${h}</div>`;return $('#arena')};
function finish(g,score,coins){stopGame=null;coins=Math.floor(coins*(S.who==='elcin'?1.25:1));coins=Math.round(coins*(1+Math.min(1,(level()-1)*.05)));tally('game');const rec=score>(S.best[g]||0);if(rec)S.best[g]=score;S.coins+=coins;add('fun',18);add('energy',-5);FX.coin();xp(10);const d=document.createElement('div');d.className='done';d.innerHTML=`<b>${score} xal</b><span>${rec?'Yeni rekord! ':''}+${coins} manat qazandın</span><button class="big" id="again">Bir də!</button><button id="other" style="min-height:44px;text-decoration:underline">Başqa oyun</button>`;$('#arena').append(d);$('#again').onclick=()=>play(g);$('#other').onclick=games;$('#again').focus({preventScroll:true})}
function nar(){
 const a=arena(`<div class="hud"><span id="g-s">0 nar</span><span id="g-t">30</span></div><div class="it" id="bas" style="width:110px;height:80px"><svg viewBox="0 0 110 80"><path d="M6 22H104L90 76H20Z" fill="#b87a35"/><path d="M12 38H98M16 54H94M30 22L36 76M55 22V76M80 22L74 76" stroke="#7a4a1c" stroke-width="5"/><rect x="0" y="12" width="110" height="16" rx="8" fill="#d99a4e"/></svg></div>`),bas=$('#bas');
 let W=a.clientWidth,H=a.clientHeight,x=W/2,sc=0,its=[],t0=performance.now(),last=t0,nx=0,on=true;const key={};
 const mv=e=>{x=e.clientX-a.getBoundingClientRect().left};a.addEventListener('pointermove',mv);a.addEventListener('pointerdown',mv);const kd=e=>key[e.key]=e.type==='keydown';addEventListener('keydown',kd);addEventListener('keyup',kd);
 stopGame=()=>{on=false;removeEventListener('keydown',kd);removeEventListener('keyup',kd)};
 requestAnimationFrame(function f(n){if(!on)return;const dt=Math.min(.05,(n-last)/1000),T=(n-t0)/1000;last=n;if(key.ArrowLeft)x-=420*dt;if(key.ArrowRight)x+=420*dt;x=clamp(x,50,W-50);
  if(T>nx){nx=T+Math.max(.34,.85-T*.016);const bad=Math.random()<.24,d=document.createElement('div');d.className='it';d.innerHTML=bad?'<svg viewBox="0 0 100 100"><path d="M14 66L24 34L52 18L82 32L90 66L66 86H30Z" fill="#6f6a66"/><path d="M24 34L52 18L60 44L34 56Z" fill="#a09a94"/></svg>':foodPic('nar');a.append(d);its.push({d,bad,x:30+Math.random()*(W-60),y:-50,v:150+T*7+Math.random()*70})}
  its=its.filter(i=>{i.y+=i.v*dt;i.d.style.transform=`translate(${i.x-28}px,${i.y}px)`;if(i.y>H-120&&i.y<H-55&&Math.abs(i.x-x)<62){i.d.remove();if(i.bad){sc=Math.max(0,sc-3);FX.bad()}else{sc++;FX.pop()}$('#g-s').textContent=sc+' nar';return false}if(i.y>H){i.d.remove();return false}return true});
  bas.style.transform=`translate(${x-55}px,${H-88}px)`;$('#g-t').textContent=Math.max(0,Math.ceil(30-T));if(T>=30){stopGame();return finish('nar',sc,Math.min(60,sc*2))}requestAnimationFrame(f)});
}
function qutab(){
 const a=arena(`<div class="hud"><span id="g-s">0 xal</span><span id="g-t">1/7</span></div><svg viewBox="0 0 400 300" style="position:absolute;left:0;top:6%;width:100%;height:62%"><path d="M90 250Q70 200 100 210Q110 160 140 205Q160 150 190 205Q215 140 235 205Q265 155 280 205Q320 170 312 250Z" fill="#ff8a2b"/><path d="M120 250Q120 215 145 232Q170 185 195 232Q225 185 245 232Q280 205 282 250Z" fill="#ffd34d"/><ellipse cx="200" cy="190" rx="180" ry="42" fill="#23272b"/><ellipse cx="200" cy="178" rx="180" ry="42" fill="#4a5157"/><g id="qg"><path id="q" d="M80 184C84 120 150 92 210 96C280 100 320 140 320 184Z"/><g fill="#7a4313" id="qs"><ellipse cx="150" cy="140" rx="17" ry="9"/><ellipse cx="220" cy="124" rx="20" ry="9"/><ellipse cx="260" cy="156" rx="16" ry="9"/><ellipse cx="190" cy="162" rx="14" ry="8"/></g></g></svg><div style="position:absolute;left:8%;right:8%;bottom:84px;height:24px;border-radius:14px;background:linear-gradient(90deg,#fff3d4 0 55%,#f0b429 55% 78%,#3a1b10 78%);overflow:hidden;border:4px solid #fff"><i id="qb" style="position:absolute;top:0;bottom:0;width:8px;background:#16697a"></i></div><button class="big" id="flip" style="position:absolute;left:50%;bottom:16px;transform:translateX(-50%)">Çevir!</button>`);a.style.background='linear-gradient(#e9a23a,#a8541f)';
 let r=1,sc=0,p=0,last=performance.now(),on=true,hold=0;stopGame=()=>on=false;
 const mix=(p)=>p<.55?[255-p*30,240-p*90,205-p*170]:p<.78?[235,176,84]:[Math.max(50,235-(p-.78)*900),Math.max(30,176-(p-.78)*800),Math.max(20,84-(p-.78)*400)];
 const act=()=>{if(hold||!on)return;const good=p>.55&&p<.78,best=good&&Math.abs(p-.665)<.05;sc+=best?15:good?10:0;good?FX.coin():FX.bad();$('#g-s').textContent=(best?'Əla! ':good?'Bişdi! ':p<.55?'Çiydi! ':'Yandı! ')+sc+' xal';$('#qg').style.cssText='transition:transform .3s;transform-origin:200px 140px;transform:scaleY(-1)';hold=performance.now()+700};
 $('#flip').onpointerdown=act;$('#flip').onclick=e=>{if(e.detail===0)act()};$('#flip').focus();
 requestAnimationFrame(function f(n){if(!on)return;const dt=Math.min(.05,(n-last)/1000);last=n;if(hold){if(n>hold){hold=0;p=0;r++;$('#qg').style.cssText='';if(r>7){on=false;return finish('qutab',sc,Math.round(sc/2.2))}$('#g-t').textContent=r+'/7'}}else{p+=dt*(.34+r*.085);if(p>=1){p=.99;act()}}
  $('#qb').style.left=p*98+'%';$('#q').setAttribute('fill',`rgb(${mix(p).map(Math.round)})`);$('#qs').style.opacity=clamp((p-.4)*2.4,0,1);requestAnimationFrame(f)});
}
function xalca(){
 const deck=[...CARD.keys(),...CARD.keys()];for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 const back=`<svg viewBox="0 0 100 100">${star(50,50,34,'#f7c548')}${star(50,50,17,'#a3202f')}</svg>`,a=arena(`<div class="hud"><span id="g-s">0 gediş</span><span id="g-t">0/6</span></div><div class="cards">${deck.map((_,i)=>`<button data-c="${i}" aria-label="Kart ${i+1}">${back}</button>`).join('')}</div>`);a.style.background='#16697a';
 let up=[],mv=0,ok=0,on=true;stopGame=()=>on=false;
 a.onclick=e=>{const b=e.target.closest('[data-c]');if(!b||up.length>1||b.classList.contains('up'))return;b.classList.add('up');b.innerHTML=CARD[deck[b.dataset.c]];FX.pop();up.push(b);if(up.length<2)return;mv++;$('#g-s').textContent=mv+' gediş';const[x,y]=up;
  if(deck[x.dataset.c]===deck[y.dataset.c]){x.classList.add('ok');y.classList.add('ok');up=[];ok++;FX.coin();$('#g-t').textContent=ok+'/6';if(ok===6)setTimeout(()=>{if(on)finish('xalca',Math.max(10,100-(mv-6)*6),Math.max(10,40-(mv-6)*2))},600)}
  else setTimeout(()=>{for(const c of[x,y]){c.classList.remove('up');c.innerHTML=back}up=[]},800)};
}
/* ── Sound button ── */
function soundIcon(){$('#snd').innerHTML=ICON[['ses','mirt','sus'][S.sound]];$('#snd').setAttribute('aria-label',['Səs: danışır','Səs: mırıldanır','Səssiz'][S.sound])}
$('#snd').onclick=()=>{S.sound=(S.sound+1)%3;hush();soundIcon();save();speak(['İndi öz səsimlə danışıram!','İndi mırıldanıram, sözü oxu!','Susdum. Amma yazıram ha!'][S.sound],'sevinc')};
navigator.storage?.persist?.().catch(()=>{});
/* ── Face loop ── */
let gx=0,gy=0,blink=2000,next=0;
function look(e){const r=$('#pet').getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.32),l=Math.hypot(dx,dy)||1,k=Math.min(1,l/160);gx=dx/l*8*k;gy=dy/l*8*k;next=performance.now()+2500}
$('#stage').addEventListener('pointermove',look);
let m=0;
(function face(n){const p=$('#pet');if(n>next){gx=(Math.random()-.5)*12;gy=(Math.random()-.5)*6;next=n+1500+Math.random()*2500}if(n>blink+130)blink=n+1800+Math.random()*3200;
 const now=Date.now(),talk=now<talkEnd&&!asleep&&!hold,lip=talk?Eleven.lip():-1,want=now<chew?.5+.5*Math.sin(n/50):lip>=0?lip:talk?.25+.75*Math.abs(Math.sin(n/83)*Math.sin(n/211+1)):asleep?.22+.1*Math.sin(n/700):n<yawn?Math.sin(Math.PI*(1-(yawn-n)/1900))**.7:hold?0:mood==='gulus'?.8:mood==='heyret'?.7:0;m+=(want-m)*(lip>=0?.6:.4);
 if(!!p.dataset.talk!==talk)talk?p.dataset.talk=1:delete p.dataset.talk;
 const o=p.querySelector('.open');if(o){o.style.transform=`scale(${.72+m*.3},${m.toFixed(3)})`;o.style.opacity=m>.06?1:0;p.querySelector('.smile').style.opacity=m>.06?0:1;
  const lid=asleep?1:n>blink||n<yawn?1:shownNeed==='yorgun'&&mood!=='heyret'?.56+.08*Math.sin(n/900):mood==='gulus'?.5:mood==='utan'||mood==='kedar'?.38:shownNeed?.2:mood==='heyret'?0:.1,h=CAST[S.who].eye[3]*2;p.querySelectorAll('.lid').forEach(l=>l.style.transform=`translateY(${lid*h}px)`);p.querySelectorAll('.pupil').forEach(l=>l.style.transform=`translate(${gx}px,${gy}px)`)}
 requestAnimationFrame(face)})(0);
/* ── Clock ── */
let nextWind=Date.now()+70000,wasNight=night();
setInterval(()=>{decay(1);if(asleep){add('energy',1.5);if(Math.random()<.35)float('Z',22+Math.random()*10,52)}else bars();
 if(Math.round(Date.now()/1000)%5===0){save();badge()}if(night()!==wasNight){wasNight=night();drawRoom()}
 if(need()!==shownNeed)cls();
 if(shownNeed&&!asleep&&!mood&&Date.now()>nextNeed&&Date.now()>talkEnd&&dancing<Date.now()&&!document.hidden&&!$('#pet').dataset.act){nextNeed=Date.now()+7000+Math.random()*4000;if(shownNeed==='yorgun'){yawn=performance.now()+1900;act('yawn',1900)}else if(shownNeed==='ac'){act('rub',2400);if(!(typeof INTRO!=='undefined'&&INTRO)&&navigator.userActivation?.hasBeenActive)FX.growl()}else if(shownNeed==='cirkli')act('itch',1800);else act('sigh',1900)}
 const n=Date.now(),quiet=n>talkEnd&&!playing&&!busy&&!quiz&&!asks&&!train&&!$('#say').matches('.long')&&!asleep&&$('#sheet').hidden&&!$('#msg').value&&!document.hidden;
 if(quiet&&S.room==='heyet'&&n>nextWind&&!calm){nextWind=n+80000+Math.random()*60000;lastTouch=n;return wind()}
 if(quiet&&n-lastTouch>28000){lastTouch=n;const p=me();const k=p.food<30?'hungry':p.clean<30?'dirty':p.energy<30?'tired':p.fun<30?'bored':'idle';line(k,k==='idle'?'sevinc':'kedar',!!navigator.userActivation?.hasBeenActive)}
},1000);
$('#coinb').onclick=()=>open('manat');badge();$('#send').innerHTML=ICON.send;$('#mic').innerHTML=ICON.mic;micShow();
drawPet();drawCast();drawRoom();hud();soundIcon();if(asleep){S.room='yataq';drawRoom();bed();line('sleep','')}else{const nd={yorgun:'tired',ac:'hungry',cirkli:'dirty',dar:'bored'}[need()],t=pick(sayOf(S.who,nd||(returning?'back':'hello')));speak(t,'sevinc',false);greet={text:t,id:sayId,who:S.who}}
if(typeof openIntro==='function')openIntro({S,FX,SIZE,speak,line,act,takeGreet:()=>{const g=greet;greet=null;return g},isAsleep:()=>asleep});
warm();
addEventListener('pagehide',save);
}
