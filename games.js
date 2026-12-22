// Ay Tofiq! — extra mini-games. Each play(api) runs inside the arena and calls api.finish(id, score, manat).
const imgOf=(svg,w,h)=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(svg.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `));return i};
const food=id=>`<svg viewBox="0 0 100 100">${FOODS.find(f=>f.id===id).d}</svg>`;
const rnd=(a,b)=>a+Math.random()*(b-a),lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const stillPet=(api,head)=>petSVG(api.who,api.fit,'g').replace('class="dirt"','display="none"').replace('class="smile"','display="none"').replace('viewBox="0 0 400 560"',head?'viewBox="0 10 400 300"':'viewBox="0 0 400 560"');
/* Canvas loop. The world is always 600 units high; x runs 0…g.w */
function world(api,hint,o){
 const a=api.arena(`<canvas id="cv" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div class="hud"><span id="g-s">0</span><span id="g-t"></span></div><div class="hint">${hint}</div>`),cv=a.querySelector('canvas'),c=cv.getContext('2d'),ls=[];
 const g={w:400,score:0,on:true,t:0,hold:false,px:200,key:{},set:(s,t)=>{a.querySelector('#g-s').textContent=s;if(t!=null)a.querySelector('#g-t').textContent=t},end:coins=>{if(!g.on)return;g.on=false;off();api.finish(o.id,Math.round(g.score),Math.round(lim(coins,2,50)))}};
 const on=(t,e,f)=>{t.addEventListener(e,f);ls.push([t,e,f])},off=()=>ls.forEach(([t,e,f])=>t.removeEventListener(e,f));
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=a.clientWidth*d;cv.height=a.clientHeight*d;g.k=cv.height/600;g.w=cv.width/g.k};size();
 const at=e=>{const r=cv.getBoundingClientRect();g.px=(e.clientX-r.left)/r.width*g.w};
 on(window,'resize',size);on(a,'pointerdown',e=>{if(e.target.closest('.done'))return;at(e);g.hold=true;o.tap?.(g)});on(a,'pointermove',at);on(window,'pointerup',()=>g.hold=false);on(window,'pointercancel',()=>g.hold=false);
 on(window,'keydown',e=>{if([' ','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();if(e.repeat)return;g.key[e.key]=1;if(e.key===' '||e.key==='ArrowUp'){g.hold=true;o.tap?.(g)}}});on(window,'keyup',e=>{g.key[e.key]=0;if(e.key===' '||e.key==='ArrowUp')g.hold=false});
 api.stop(()=>{g.on=false;off()});document.activeElement?.blur();o.start(g);let last=performance.now();
 requestAnimationFrame(function f(n){if(!g.on)return;const dt=Math.min(.034,(n-last)/1000);last=n;g.t+=dt;o.step(g,dt);if(!g.on)return;c.setTransform(g.k,0,0,g.k,0,0);c.clearRect(0,0,g.w,600);o.draw(c,g);requestAnimationFrame(f)});
}
const box=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},disc=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const coinAt=(c,x,y)=>{disc(c,x,y,14,'#c98a12');disc(c,x,y,10,'#f7c548')};

function skuter(api){ // side-scrolling jump game on the seaside boulevard
 const P=imgOf(stillPet(api),140,196);let y,vy,jumps,sp,x0,obs,co,next,got;
 world(api,'Toxun – tullan! Havada bir də toxun.',{id:'skuter',
 start(){y=0;vy=0;jumps=0;sp=250;x0=0;obs=[];co=[];next=520;got=0},
 tap(g){if(jumps<2){vy=jumps?560:640;jumps++;api.FX.pop()}},
 step(g,dt){sp=Math.min(560,sp+dt*7);x0+=sp*dt;y+=vy*dt;vy-=1650*dt;if(y<=0){y=0;vy=0;jumps=0}
  if(x0+g.w>next){const k=Math.floor(rnd(0,3));obs.push({x:next+60,k,w:[36,92,44][k],h:[54,40,88][k]});if(Math.random()<.75)for(let i=0;i<4;i++)co.push({x:next+20+i*36,y:150+Math.sin(i/3*Math.PI)*46});next+=sp*rnd(1.05,1.75)+90}
  const X=x0+92;for(const o of obs)if(X+22>o.x&&X-22<o.x+o.w&&y<o.h-9){api.FX.bad();return g.end(got*2+g.t/3)}
  co=co.filter(k=>{if(Math.abs(k.x-X)<34&&Math.abs(k.y-y-60)<62){got++;api.FX.pop();return false}return k.x>x0-40});obs=obs.filter(o=>o.x>x0-120);g.score=x0/50+got*5;g.set(Math.round(g.score)+' xal',got+' manat')},
 draw(c,g){c.fillStyle='#f6b25c';c.fillRect(0,0,g.w,600);disc(c,g.w*.72,210,62,'#fff0a8');c.fillStyle='#168a9c';c.fillRect(0,290,g.w,120);c.fillStyle='#2aa3b5';for(let i=-1;i<9;i++)c.fillRect(i*140-(x0*.12)%140,318+(i&1)*34,70,5);
  c.fillStyle='#7a4a63';for(let i=0;i<g.w/90+2;i++){const h=50+((i+Math.floor(x0*.05/90))*37%60);c.fillRect(i*90-(x0*.05)%90,290-h,66,h)}
  c.fillStyle='#ecd3a0';c.fillRect(0,405,g.w,120);c.fillStyle='#a3202f';c.fillRect(0,520,g.w,80);c.fillStyle='#f7c548';for(let i=-1;i<g.w/60+1;i++){const x=i*60-x0%60;c.beginPath();c.moveTo(x,560);c.lineTo(x+20,540);c.lineTo(x+40,560);c.lineTo(x+20,580);c.fill()}
  for(let i=0;i<g.w/260+2;i++){const x=i*260-(x0*.6)%260;box(c,x,250,8,160,3,'#33424a');disc(c,x+4,244,14,'#fff3c4')}
  for(const o of obs){const x=o.x-x0,b=520;if(o.k===0){box(c,x,b-54,36,54,6,'#2d6b4a');box(c,x-4,b-60,44,12,5,'#1f4c35')}else if(o.k===1){box(c,x,b-40,92,12,4,'#8a5a30');box(c,x,b-24,92,8,4,'#8a5a30');box(c,x+8,b-28,9,28,2,'#33424a');box(c,x+75,b-28,9,28,2,'#33424a')}else{box(c,x,b-62,44,62,8,'#16697a');c.fillStyle='#f0b429';c.beginPath();c.moveTo(x-10,b-60);c.lineTo(x+22,b-92);c.lineTo(x+54,b-60);c.fill()}}
  for(const k of co)coinAt(c,k.x-x0,520-k.y);c.save();c.translate(92,520-y);c.rotate(-vy/5200);box(c,-46,-20,92,9,5,'#33131a');box(c,38,-82,7,66,3,'#33131a');box(c,24,-88,30,8,4,'#a3202f');disc(c,-34,-8,10,'#1c2a30');disc(c,38,-8,10,'#1c2a30');if(P.complete)c.drawImage(P,-58,-172,112,157);c.restore()}});
}
function uzgucu(api){ // hold to swim up
 const P=imgOf(stillPet(api,true),160,120),B=imgOf('<svg viewBox="0 0 60 40"><path d="M4 20C14 4 36 4 46 18L58 8V32L46 22C36 36 14 36 4 20Z" fill="#f7c548"/><circle cx="16" cy="17" r="3" fill="#33131a"/></svg>',60,40);let y,v,x0,gs,fs,n,got;
 world(api,'Barmağuvu saxla – yuxarı, burax – aşağı!',{id:'uzgucu',start(){y=280;v=0;x0=0;gs=[];fs=[];n=480;got=0},
 step(g,dt){const sp=170+Math.min(150,g.t*3);x0+=sp*dt;v+=(g.hold?-820:620)*dt;v=lim(v,-300,320);y=lim(y+v*dt,60,560);if(y===60||y===560)v=0;
  if(x0+g.w>n-60){const gap=lim(250-g.t*1.6,165,250),m=rnd(170,440);gs.push({x:n,m,gap});fs.push({x:n+130+rnd(0,40),y:rnd(140,480)},{x:n+35,y:m});n+=290}
  const X=x0+100;for(const o of gs)if(X+26>o.x&&X-26<o.x+66&&(y-22<o.m-o.gap/2||y+22>o.m+o.gap/2)){api.FX.bad();return g.end(got*2.5+4)}
  gs=gs.filter(o=>{if(!o.ok&&o.x+66<X){o.ok=1;g.score+=2}return o.x>x0-90});fs=fs.filter(f=>{if(Math.hypot(f.x-X,f.y-y)<46){got++;g.score+=3;api.FX.coin();return false}return f.x>x0-50});g.set(g.score+' xal',got+' balıq')},
 draw(c,g){const s=c.createLinearGradient(0,0,0,600);s.addColorStop(0,'#33b1c4');s.addColorStop(1,'#0b3a5e');c.fillStyle=s;c.fillRect(0,0,g.w,600);c.fillStyle='#ffffff16';for(let i=0;i<5;i++){c.beginPath();const x=i*170-(x0*.1)%170;c.moveTo(x,0);c.lineTo(x+70,0);c.lineTo(x-40,600);c.lineTo(x-150,600);c.fill()}
  c.fillStyle='#d9b06a';c.beginPath();c.moveTo(0,600);for(let x=0;x<=g.w+20;x+=20)c.lineTo(x,578+Math.sin((x+x0)/50)*9);c.lineTo(g.w,600);c.fill();for(let i=0;i<14;i++)disc(c,(i*97-(x0*.4)%1358+1358)%1358,600-((g.t*50+i*83)%600),3+i%4,'#ffffff55');
  for(const o of gs){const x=o.x-x0,t=o.m-o.gap/2,b=o.m+o.gap/2;c.strokeStyle='#e9d7a8';c.lineWidth=3;c.fillStyle='#7a5a3466';c.fillRect(x,0,66,t);c.beginPath();for(let i=0;i<=4;i++){c.moveTo(x+i*16.5,0);c.lineTo(x+i*16.5,t)}for(let q=t;q>0;q-=17){c.moveTo(x,q);c.lineTo(x+66,q)}c.stroke();for(let i=0;i<4;i++)disc(c,x+9+i*16,t,7,'#a3202f');c.fillStyle='#4a5560';c.beginPath();c.moveTo(x-12,600);c.lineTo(x,b+20);c.lineTo(x+20,b);c.lineTo(x+50,b+4);c.lineTo(x+66,b+26);c.lineTo(x+78,600);c.fill();c.fillStyle='#6b7985';c.beginPath();c.moveTo(x+4,b+28);c.lineTo(x+20,b);c.lineTo(x+50,b+4);c.lineTo(x+30,b+40);c.fill()}
  for(const f of fs)if(B.complete)c.drawImage(B,f.x-x0-26,f.y-17+Math.sin(g.t*4+f.x)*4,52,35);c.save();c.translate(100,y);c.rotate(v/900);if(P.complete)c.drawImage(P,-56,-46,112,84);c.restore()}});
}
function xalcauc(api){ // bounce upward on flying carpets
 const P=imgOf(stillPet(api),140,196),N=imgOf(food('nar'),50,50);let x,y,vy,cam,pl,top,got,face;
 const add=(g,h)=>pl.push({x:rnd(46,g.w-46),y:h,v:h>900&&Math.random()<Math.min(.6,h/9000)?rnd(40,110)*(Math.random()<.5?-1:1):0,n:Math.random()<.28,c:Math.floor(rnd(0,3))});
 world(api,'Barmağuvu sağa-sola apar, xalçaya düş!',{id:'xalcauc',start(g){x=g.w/2;y=120;vy=640;cam=0;got=0;face=1;pl=[{x,y:60,v:0,c:0,n:false}];top=60;while(top<700){top+=88;add(g,top)}},
 step(g,dt){const want=g.key.ArrowLeft?x-90:g.key.ArrowRight?x+90:g.px,d=lim((want-x)*9,-520,520);x=lim(x+d*dt,24,g.w-24);const py=y;y+=vy*dt;vy-=1050*dt;
  for(const p of pl){p.x+=p.v*dt;if(p.x<46||p.x>g.w-46){p.v*=-1;p.x=lim(p.x,46,g.w-46)}if(vy<0&&py>=p.y&&y<=p.y&&Math.abs(x-p.x)<58){y=p.y;vy=650;api.FX.pop()}if(p.n&&Math.abs(x-p.x)<40&&Math.abs(y+40-p.y-30)<46){p.n=false;got++;api.FX.coin()}}
  cam=Math.max(cam,y-300);while(top<cam+700){top+=Math.min(132,88+top/160);add(g,top)}pl=pl.filter(p=>p.y>cam-40);g.score=cam/20+got*5;g.set(Math.round(g.score)+' xal',got+' nar');if(y<cam-60){api.FX.bad();g.end(got*2+cam/160)}},
 draw(c,g){const n=lim(cam/6000,0,1),s=c.createLinearGradient(0,0,0,600);s.addColorStop(0,`rgb(${42-n*30},${150-n*125},${190-n*115})`);s.addColorStop(1,`rgb(${250-n*170},${214-n*140},${160-n*40})`);c.fillStyle=s;c.fillRect(0,0,g.w,600);
  for(let i=0;i<7;i++){const X=(i*173)%g.w,Y=((i*131+cam*.35)%760)-80;if(n>.5)disc(c,X,Y,3,'#fff3c4');else{disc(c,X,Y,22,'#ffffffb0');disc(c,X+24,Y+4,17,'#ffffffb0');disc(c,X-22,Y+5,15,'#ffffffb0')}}
  const C=[['#a3202f','#f7c548'],['#16697a','#fff3dc'],['#6d2347','#f39ab0']];for(const p of pl){const Y=600-(p.y-cam),w=Math.sin(g.t*4+p.y)*3;const[f,e]=C[p.c];c.fillStyle=e;c.beginPath();c.moveTo(p.x-54,Y+w);c.quadraticCurveTo(p.x,Y-w*2,p.x+54,Y+w);c.lineTo(p.x+54,Y+15+w);c.quadraticCurveTo(p.x,Y+15-w*2,p.x-54,Y+15+w);c.fill();c.fillStyle=f;c.fillRect(p.x-46,Y+3,92,9);for(let i=-1;i<2;i++){c.fillStyle=e;c.beginPath();c.moveTo(p.x+i*28,Y+3);c.lineTo(p.x+i*28+6,Y+7.5);c.lineTo(p.x+i*28,Y+12);c.lineTo(p.x+i*28-6,Y+7.5);c.fill()}if(p.n&&N.complete)c.drawImage(N,p.x-19,Y-42,38,38)}
  if(P.complete)c.drawImage(P,x-38,600-(y-cam)-104,76,106)}});
}
function paxlava(api){ // stack the layers
 let L,cur,dir,cam,combo,bits;const C=['#e9a23a','#f4d699'];
 world(api,'Qat düz üstə gələndə toxun!',{id:'paxlava',start(g){L=[{x:g.w/2-95,w:190}];cur={x:0,w:190};dir=1;cam=0;combo=0;bits=[]},
 tap(g){const p=L[L.length-1],a=Math.max(p.x,cur.x),b=Math.min(p.x+p.w,cur.x+cur.w);if(b-a<6){api.FX.bad();return g.end(L.length*1.8)}
  if(Math.abs(cur.x-p.x)<7){combo++;L.push({x:p.x,w:Math.min(190,p.w+(combo>2?8:0))});g.score+=3;api.FX.coin();g.msg='Əla!'}else{combo=0;bits.push(cur.x<p.x?{x:cur.x,w:a-cur.x,n:L.length,t:0}:{x:b,w:cur.x+cur.w-b,n:L.length,t:0});L.push({x:a,w:b-a});g.score++;api.FX.pop();g.msg=''}
  dir=Math.random()<.5?1:-1;const w=L[L.length-1].w;cur={x:dir>0?-w:g.w,w}},
 step(g,dt){cur.x+=dir*(150+Math.min(260,L.length*9))*dt;if(cur.x>g.w-cur.w*.4&&dir>0)dir=-1;if(cur.x<-cur.w*.6&&dir<0)dir=1;cam+=(Math.max(0,L.length-8)*28-cam)*Math.min(1,dt*7);bits.forEach(b=>b.t+=dt);bits=bits.filter(b=>b.t<1.2);g.set(g.score+' xal '+(g.msg||''),L.length+' qat')},
 draw(c,g){c.fillStyle='#6d2347';c.fillRect(0,0,g.w,600);c.fillStyle='#7e2d55';for(let i=0;i<40;i++)c.fillRect((i%8)*g.w/8+8,((Math.floor(i/8)*130+cam*.4)%650)-40,g.w/8-16,8);const y=n=>510-n*28+cam;c.fillStyle='#b77a35';c.beginPath();c.ellipse(g.w/2,y(0)+34,150,22,0,0,7);c.fill();
  const lay=(q,Y,n)=>{box(c,q.x,Y,q.w,28,5,C[n%2]);c.fillStyle='#8d4a1a';if(n%2)for(let i=8;i<q.w-8;i+=16)disc(c,q.x+i,Y+14,3.6,'#7a4a1c');else c.fillRect(q.x+3,Y+20,Math.max(0,q.w-6),4)};L.forEach((q,n)=>{const Y=y(n);if(Y<640)lay(q,Y,n)});bits.forEach(b=>{c.globalAlpha=1-b.t/1.2;lay(b,y(b.n)+b.t*b.t*500,b.n);c.globalAlpha=1});lay(cur,y(L.length),L.length)}});
}
function caysuz(api){ // hold to pour up to the gold line
 let r,lv,goal,sp,done,msg;const nx=()=>{lv=0;goal=rnd(.45,.88);sp=rnd(.3,.42)+r*.05;done=0;msg=''};
 world(api,'Basıb saxla – çay süzülür. Qızıl xətdə burax!',{id:'caysuz',start(){r=1;nx()},
 step(g,dt){if(done){done-=dt;if(done<=0){r++;if(r>8)return g.end(g.score/2);nx();g.hold=false}}else if(g.hold){lv+=sp*dt;g.p=1;if(Math.random()<.2)api.tone(500+lv*600,0,.05,'sine',.03);if(lv>=1)settle(g)}else if(g.p)settle(g);g.set(g.score+' xal '+msg,Math.min(r,8)+'/8')},
 draw(c,g){c.fillStyle='#16697a';c.fillRect(0,0,g.w,600);c.fillStyle='#1c8295';for(let i=0;i<g.w/80+1;i++)for(let j=0;j<6;j++){const x=i*80+(j&1)*40,y=j*80+30;c.beginPath();c.moveTo(x,y-26);c.lineTo(x+26,y);c.lineTo(x,y+26);c.lineTo(x-26,y);c.fill()}c.fillStyle='#8a5a30';c.fillRect(0,500,g.w,100);const m=g.w/2,half=u=>u<.45?44+Math.sin(u/.45*Math.PI)*26:44+(u-.45)/.55*34,T=210,B=490,Y=u=>B-(B-T)*u;
  c.fillStyle='#fff';c.beginPath();c.ellipse(m,508,118,20,0,0,7);c.fill();c.strokeStyle='#a3202f';c.lineWidth=4;c.beginPath();c.ellipse(m,506,98,14,0,0,7);c.stroke();const shape=(u1,ex)=>{c.beginPath();for(let u=0;u<=u1+.001;u+=.02)c.lineTo(m-half(u)-ex,Y(u));for(let u=u1;u>=-.001;u-=.02)c.lineTo(m+half(u)+ex,Y(u));c.closePath()};
  shape(1,5);c.fillStyle='#ffffff40';c.fill();if(lv>.01){shape(lv,-3);c.fillStyle='#a8330f';c.fill();c.fillStyle='#d2591f';c.beginPath();c.ellipse(m,Y(lv),half(lv)-3,7,0,0,7);c.fill()}shape(1,5);c.strokeStyle='#fff';c.lineWidth=5;c.stroke();c.strokeStyle='#f7c548';c.lineWidth=6;c.beginPath();c.moveTo(m-half(goal)-26,Y(goal));c.lineTo(m+half(goal)+26,Y(goal));c.stroke();
  c.save();c.translate(m+92,150);c.rotate(g.hold&&!done?-.5:-.12);c.fillStyle='#fff';c.beginPath();c.ellipse(20,0,66,48,0,0,7);c.fill();c.lineWidth=13;c.strokeStyle='#fff';c.beginPath();c.moveTo(-34,8);c.quadraticCurveTo(-70,6,-88,-26);c.stroke();c.beginPath();c.arc(88,0,26,-1.6,1.6);c.stroke();disc(c,20,0,19,'#a3202f');disc(c,20,0,9,'#f7c548');box(c,-8,-60,56,16,8,'#a3202f');c.restore();if(g.hold&&!done){c.fillStyle='#a8330f';c.fillRect(m-4,168,8,Y(lv)-168)}}});
 function settle(g){g.p=0;const d=Math.abs(lv-goal),s=d<.025?15:d<.06?10:d<.12?5:0;g.score+=s;msg=s===15?'Məxməri!':s===10?'Əla!':s?'Bobatdı!':lv>goal?'Daşdı!':'Az oldu!';s?api.FX.coin():api.FX.bad();done=1}
}
const CROW='<svg viewBox="0 0 100 100"><path d="M18 96C14 50 28 22 52 22C78 22 88 52 84 96Z" fill="#2b2f3a"/><path d="M34 58L6 66L36 74Z" fill="#f0a020"/><circle cx="42" cy="46" r="10" fill="#fff"/><circle cx="39" cy="47" r="5" fill="#111"/><path d="M50 24L46 6L58 20L66 8L64 26Z" fill="#2b2f3a"/><path d="M30 34L50 38" stroke="#111" stroke-width="5"/></svg>',CAT='<svg viewBox="0 0 100 100"><path d="M16 96C12 60 16 46 20 40L18 12L38 28H62L82 12L80 40C86 52 88 70 84 96Z" fill="#fff3dc"/><path d="M62 28L82 12L80 40C74 48 60 42 62 28Z" fill="#e8872e"/><circle cx="36" cy="50" r="6" fill="#2d6b4a"/><circle cx="64" cy="50" r="6" fill="#2d6b4a"/><path d="M46 60H54L50 66ZM50 66q-8 10-14 2M50 66q8 10 14 2" stroke="#7a3030" stroke-width="3" fill="#e98f8f"/><path d="M28 62L8 58M28 68L8 72M72 62L92 58M72 68L92 72" stroke="#a58" stroke-width="2"/></svg>';
function bostan(api){
 const a=api.arena(`<div class="hud"><span id="g-s">0 qarğa</span><span id="g-t">30</span></div><div class="hint">Qarğanı qov, pişiyə dəymə!</div><div class="holes">${Array.from({length:9},(_,i)=>`<button data-h="${i}" aria-label="Yer ${i+1}"><i></i><svg class="mel" viewBox="0 0 100 46"><ellipse cx="50" cy="26" rx="47" ry="20" fill="#2f7a35"/><path d="M12 20Q30 34 14 38M34 9Q46 26 34 45M66 9Q54 26 66 45M88 20Q70 34 86 38" stroke="#184a20" stroke-width="5" fill="none"/></svg></button>`).join('')}</div>`);a.style.background='linear-gradient(#e9c06a,#b9803f)';
 const h=[...a.querySelectorAll('[data-h]')],t0=Date.now();let sc=0,on=true,tm;const st=Array(9).fill(null);api.stop(()=>{on=false;clearTimeout(tm)});
 const hide=i=>{if(st[i]){clearTimeout(st[i].t);st[i]=null;h[i].classList.remove('up')}};
 a.querySelector('.holes').onpointerdown=e=>{const b=e.target.closest('[data-h]');if(b)hit(+b.dataset.h)};a.querySelector('.holes').onclick=e=>{if(e.detail===0){const b=e.target.closest('[data-h]');if(b)hit(+b.dataset.h)}};
 function hit(i){if(!on||!st[i])return;if(st[i].cat){sc=Math.max(0,sc-3);api.FX.bad()}else{sc++;api.FX.coin()}a.querySelector('#g-s').textContent=sc+' qarğa';hide(i)}
 (function go(){if(!on)return;const s=(Date.now()-t0)/1000;a.querySelector('#g-t').textContent=Math.max(0,Math.ceil(30-s));if(s>=30){on=false;h.forEach((_,i)=>hide(i));return api.finish('bostan',sc,Math.min(50,sc*1.5|0))}const f=st.map((v,i)=>v?-1:i).filter(i=>i>=0);if(f.length>4){const i=pick(f),cat=Math.random()<.22;h[i].querySelector('i').innerHTML=cat?CAT:CROW;h[i].classList.add('up');st[i]={cat,t:setTimeout(()=>{st[i]=null;h[i].classList.remove('up')},Math.max(620,1350-s*24))}}tm=setTimeout(go,Math.max(300,720-s*14))})();
}
function nagara(api){
 const F=[196,247,294,370],C=['#a3202f','#f0b429','#16697a','#2d6b4a'],a=api.arena(`<div class="hud"><span id="g-s">Dinlə…</span><span id="g-t">1</span></div><div class="drums">${C.map((c,i)=>`<button data-d="${i}" aria-label="Nağara ${i+1}"><svg viewBox="0 0 100 100"><path d="M8 34V72C8 98 92 98 92 72V34Z" fill="${c}"/><path d="M8 40L24 88L42 48L58 92L76 48L90 80" stroke="#fff3dc" stroke-width="4" fill="none"/><ellipse cx="50" cy="34" rx="42" ry="20" fill="#fff3dc"/><ellipse cx="50" cy="34" rx="42" ry="20" fill="none" stroke="#7a4a26" stroke-width="5"/></svg></button>`).join('')}</div>`);a.style.background='#6d2347';
 let seq=[],k=0,turn=false,on=true;const ts=[],wait=(f,t)=>ts.push(setTimeout(()=>on&&f(),t));api.stop(()=>{on=false;ts.forEach(clearTimeout)});
 const b=[...a.querySelectorAll('[data-d]')],play=i=>{api.tone(F[i],0,.28,'triangle',.22,F[i]*.7);api.tone(80,0,.12,'sine',.2,50);b[i].classList.add('on');wait(()=>b[i].classList.remove('on'),230)};
 const round=()=>{turn=false;k=0;seq.push(Math.floor(Math.random()*4));a.querySelector('#g-s').textContent='Dinlə…';a.querySelector('#g-t').textContent=seq.length;const g=Math.max(300,620-seq.length*28);seq.forEach((i,n)=>wait(()=>play(i),600+n*g));wait(()=>{turn=true;a.querySelector('#g-s').textContent='İndi sən çal!'},620+seq.length*g)};
 a.querySelector('.drums').onclick=e=>{const d=e.target.closest('[data-d]');if(!d||!turn)return;const i=+d.dataset.d;if(i!==seq[k]){turn=false;api.FX.bad();on=false;return api.finish('nagara',(seq.length-1)*10,Math.min(50,(seq.length-1)*4))}play(i);if(++k===seq.length){turn=false;wait(round,700)}};round();
}
const SW=['paxlava','sekerbura','nar','cay','dolma','sorqogali'];
function sirniyyat(api){ // swap neighbours, line up three
 const W=6,H=7;let b,sel=null,mv=20,sc=0,lock=false,on=true;api.stop(()=>on=false);const r6=()=>Math.floor(Math.random()*6);
 const a=api.arena(`<div class="hud"><span id="g-s">0 xal</span><span id="g-t">20 gediş</span></div><div class="board" id="m3" style="grid-template-columns:repeat(6,1fr)"></div>`),B=a.querySelector('#m3');a.style.background='#16697a';
 const runs=()=>{const s=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=b[y*W+x];if(x<W-2&&v===b[y*W+x+1]&&v===b[y*W+x+2])[0,1,2].forEach(i=>s.add(y*W+x+i));if(y<H-2&&v===b[(y+1)*W+x]&&v===b[(y+2)*W+x])[0,1,2].forEach(i=>s.add((y+i)*W+x))}return s};
 const sw=(i,j)=>{[b[i],b[j]]=[b[j],b[i]]},near=(i,j)=>Math.abs(i%W-j%W)+Math.abs((i/W|0)-(j/W|0))===1;
 const any=()=>{for(let i=0;i<W*H;i++)for(const j of[i+1,i+W])if(j<W*H&&near(i,j)){sw(i,j);const o=runs().size;sw(i,j);if(o)return true}return false};
 const deal=()=>{do b=Array.from({length:W*H},r6);while(runs().size||!any())};deal();
 const pics=SW.map(food),draw=(gone=new Set())=>{B.innerHTML=b.map((v,i)=>`<button data-i="${i}" class="${i===sel?'sel':''} ${gone.has(i)?'gone':''}" aria-label="${FOODS.find(f=>f.id===SW[v]).n}">${pics[v]}</button>`).join('');a.querySelector('#g-s').textContent=sc+' xal';a.querySelector('#g-t').textContent=mv+' gediş'};draw();
 const zz=t=>new Promise(r=>setTimeout(r,t));
 async function tryIt(i,j){if(lock||!on)return;lock=true;sel=null;sw(i,j);let s=runs();if(!s.size){draw();await zz(170);sw(i,j);api.FX.bad();if(on)draw();lock=false;return}mv--;let c=1;while(s.size&&on){sc+=s.size*5*c++;draw(s);api.FX.coin();await zz(260);for(let x=0;x<W;x++){const col=[];for(let y=H-1;y>=0;y--)if(!s.has(y*W+x))col.push(b[y*W+x]);for(let y=H-1;y>=0;y--)b[y*W+x]=col.length?col.shift():r6()}if(!on)return;draw();await zz(160);s=runs()}if(!on)return;if(mv<=0){on=false;return api.finish('sirniyyat',sc,Math.min(50,sc/14|0))}if(!any())deal();draw();lock=false}
 let d=null;B.onpointerdown=e=>{const q=e.target.closest('[data-i]');if(q&&!lock)d={i:+q.dataset.i,x:e.clientX,y:e.clientY}};
 a.onpointermove=e=>{if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y;if(Math.hypot(x,y)<22)return;const j=Math.abs(x)>Math.abs(y)?d.i+Math.sign(x):d.i+W*Math.sign(y),i=d.i;d=null;if(j>=0&&j<W*H&&near(i,j))tryIt(i,j)};
 const pickIt=i=>{if(lock)return;if(sel!=null&&near(sel,i))tryIt(sel,i);else{sel=sel===i?null:i;api.FX.pop();draw()}};a.onpointerup=()=>{if(d){const i=d.i;d=null;pickIt(i)}};B.onclick=e=>{if(e.detail===0){const q=e.target.closest('[data-i]');if(q){pickIt(+q.dataset.i);B.querySelector(`[data-i="${q.dataset.i}"]`)?.focus()}}};
}
const CHAIN=['corek','cay','nar','dovga','sekerbura','paxlava','qutab','dusbere','dolma','kabab','levengi','plov'];
function sufre(api){ // slide and merge equal dishes up to şah plov
 let b=Array(16).fill(0),sc=0,on=true;const a=api.arena(`<div class="hud"><span id="g-s">0 xal</span><button id="g-e" style="pointer-events:auto;min-height:44px;margin-top:-8px;text-decoration:underline">Bitir</button></div><div class="board" id="mg" style="grid-template-columns:repeat(4,1fr)"></div><div class="hint" style="top:auto;bottom:10px;animation:none">Sürüşdür: eyni yeməklər birləşir. Hədəf: şah plov!</div>`),B=a.querySelector('#mg');a.style.background='#a3202f';
 const spawn=()=>{const f=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!f.length)return -1;const i=pick(f);b[i]=Math.random()<.88?1:2;return i},draw=(n,m=[])=>{B.innerHTML=b.map((v,i)=>`<div class="cell ${i===n||m.includes(i)?'pop':''}">${v?food(CHAIN[v-1])+`<small>${FOODS.find(f=>f.id===CHAIN[v-1]).n}</small>`:''}</div>`).join('');a.querySelector('#g-s').textContent=sc+' xal'};
 const end=()=>{if(!on)return;on=false;removeEventListener('keydown',kd);api.finish('sufre',sc,Math.min(50,sc/16|0))};
 const slide=(b,D)=>{const o=Array(16).fill(0),m=[];let pts=0;for(let l=0;l<4;l++){const ix=[0,1,2,3].map(k=>D==='L'?l*4+k:D==='R'?l*4+3-k:D==='U'?k*4+l:(3-k)*4+l),v=ix.map(i=>b[i]).filter(Boolean);let k=0;for(let q=0;q<v.length;q++){let t=v[q];if(v[q+1]===t&&t<12){t++;pts+=2**t;q++;m.push(ix[k])}o[ix[k++]]=t}}return{o,m,pts,ch:o.some((v,i)=>v!==b[i])}};
 const go=D=>{if(!on)return;const r=slide(b,D);if(!r.ch)return;b=r.o;sc+=r.pts;r.m.length?api.FX.coin():api.FX.pop();draw(spawn(),r.m);if(b.every(Boolean)&&!['L','R','U','D'].some(d=>slide(b,d).ch))setTimeout(end,500)};
 const kd=e=>{const D={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(D){e.preventDefault();go(D)}};addEventListener('keydown',kd);api.stop(()=>{on=false;removeEventListener('keydown',kd)});
 let d=null;a.onpointerdown=e=>d={x:e.clientX,y:e.clientY};a.onpointermove=e=>{if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y;if(Math.hypot(x,y)<30)return;d=null;go(Math.abs(x)>Math.abs(y)?x>0?'R':'L':y>0?'D':'U')};a.onpointerup=()=>d=null;a.querySelector('#g-e').onclick=end;spawn();draw(spawn());
}
const V=(d,b='0 0 100 100')=>`<svg viewBox="${b}">${d}</svg>`;
const MORE=[
 ['skuter','Bulvar samokatı','Maneələrdən tullan!','#c4602a',V('<path d="M24 78H74M74 78L66 24M54 24H80" stroke="#fff3dc" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="24" cy="82" r="11" fill="#33131a"/><circle cx="76" cy="82" r="11" fill="#33131a"/><circle cx="34" cy="38" r="13" fill="#f7c548"/>'),skuter],
 ['uzgucu','Xəzər üzgüçüsü','Torlardan yayın, balıq yığ!','#0f5f86',V('<path d="M8 50C26 20 60 22 74 46L94 28V72L74 54C60 78 26 80 8 50Z" fill="#f7c548"/><circle cx="28" cy="45" r="5" fill="#33131a"/>'),uzgucu],
 ['xalcauc','Uçan xalça','Xalçadan xalçaya, göyə!','#6d2347',V('<path d="M6 58Q50 34 94 58V78Q50 54 6 78Z" fill="#f7c548"/><path d="M14 60Q50 42 86 60V70Q50 52 14 70Z" fill="#a3202f"/><path d="M50 8L64 26H55V38H45V26H36Z" fill="#fff"/>'),xalcauc],
 ['paxlava','Paxlava qatları','Qatları düz yığ!','#a8671a',food('paxlava'),paxlava],
 ['sirniyyat','Şirniyyat sırası','Üç eynisini yan-yana düz!','#16697a',food('sekerbura'),sirniyyat],
 ['sufre','Süfrə birləşdir','Çörəkdən şah plova qədər!','#a3202f',food('plov'),sufre],
 ['bostan','Bostan keşikçisi','Qarğaları qov!','#2d6b4a',CROW,bostan],
 ['caysuz','Çay süzən','Düz xəttə qədər süz!','#7e3a16',food('cay'),caysuz],
 ['nagara','Nağara yaddaşı','Ritmi təkrar et!','#5b3a86',V('<path d="M10 36V70C10 96 90 96 90 70V36Z" fill="#a3202f"/><path d="M10 42L28 86L46 48L62 90L88 48" stroke="#f7c548" stroke-width="5" fill="none"/><ellipse cx="50" cy="36" rx="40" ry="18" fill="#fff3dc" stroke="#7a4a26" stroke-width="5"/>'),nagara]
];
