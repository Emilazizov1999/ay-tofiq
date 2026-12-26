// The opening screen: everyone says hello while the game and the voices get ready.
let INTRO=true;
function startIntro({S,FX,SIZE,speak,line,act,takeGreet,isAsleep}){const box=document.getElementById('intro'),$i=s=>box.querySelector(s);
 /* who stands where, back row first: centre x, bottom, height, order. Each head stays clear of the row in front.
    The group keeps its own shape on every screen and is only made bigger or smaller, so nobody slides in front of a face. */
 const TALL=[400,430,[['cefer',62,232,180,1],['leyla',148,226,190,1],['qurban',236,226,190,1],['agabala',330,232,180,1],['sona',46,128,172,2],['alim',146,136,172,2],['fatma',254,136,172,2],['peri',354,128,172,2],['elcin',70,18,166,3],['tofiq',200,0,214,4]]];
 const WIDE=[760,330,[['cefer',150,130,190,1],['leyla',268,130,196,1],['qurban',492,130,196,1],['agabala',620,130,190,1],['sona',60,12,180,2],['alim',184,8,184,2],['tofiq',380,0,262,4],['fatma',566,8,184,2],['peri',698,12,180,2],['elcin',290,-4,150,5]]];
 const rays=Array.from({length:16},(_,i)=>`<path d="M0 0L${(1400*Math.cos((i*22.5-4.6)*Math.PI/180)).toFixed(0)} ${(1400*Math.sin((i*22.5-4.6)*Math.PI/180)).toFixed(0)}L${(1400*Math.cos((i*22.5+4.6)*Math.PI/180)).toFixed(0)} ${(1400*Math.sin((i*22.5+4.6)*Math.PI/180)).toFixed(0)}Z"/>`).join('');
 const win=(x,y,n,m,dx,dy)=>Array.from({length:n*m},(_,i)=>(i*7)%5<3?`<rect x="${x+(i%n)*dx}" y="${y+Math.floor(i/n)*dy}" width="5" height="8"/>`:'').join('');
 $i('.sky').innerHTML=`<svg viewBox="0 0 800 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="isk" x2="0" y2="1"><stop stop-color="#5a1236"/><stop offset=".34" stop-color="#b8283a"/><stop offset=".62" stop-color="#f08a3c"/><stop offset=".8" stop-color="#ffd27a"/></linearGradient><radialGradient id="isun"><stop stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffd968"/><stop offset="1" stop-color="#ffd968" stop-opacity="0"/></radialGradient></defs>
 <rect width="800" height="1200" fill="url(#isk)"/><g transform="translate(400 660)"><g class="rays" fill="#ffe08a" opacity=".2">${rays}</g><circle r="330" fill="url(#isun)" opacity=".85"/></g>
 <g fill="#8c2142"><path d="M118 800C108 690 128 590 178 520C196 600 204 700 200 800Z"/><path d="M204 800C200 660 222 560 262 470C290 580 296 690 288 800Z"/><path d="M292 800C296 700 312 620 342 560C372 620 384 710 378 800Z"/><path d="M560 800V640Q560 622 578 622H640Q658 622 658 640V800Z"/><path d="M552 640V612H568V624H584V612H600V624H616V612H632V624H648V612H666V640Z"/><path d="M640 800V668H682Q694 668 694 682V800Z"/><path d="M0 800V742H60V714H104V800ZM400 800V730H440V700H500V748H560V800ZM694 800V724H748V752H800V800Z"/></g>
 <g fill="#ffd968" opacity=".75">${win(150,640,3,7,13,20)}${win(232,600,4,9,13,20)}${win(326,650,4,6,13,20)}${win(576,660,5,5,16,24)}${win(12,752,4,2,14,18)}${win(412,740,6,3,14,18)}${win(704,740,6,3,14,18)}</g>
 <path d="M0 796H800V1200H0Z" fill="#16697a"/><g stroke="#ffd968" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M330 822H470M300 846H420M450 868H540M352 892H452"/></g><path d="M0 925Q200 880 400 905T800 915V1200H0Z" fill="#6f1526"/><path d="M0 948Q200 903 400 928T800 938V958Q600 948 400 948T0 968Z" fill="#f7c548"/>
 <g opacity=".5">${Array.from({length:14},(_,i)=>buta(40+(i%7)*122,1020+Math.floor(i/7)*96,1.5,'#a3202f','#6f1526')).join('')}</g></svg>`;
 const T=(t,x,y,s,r)=>['<g fill="none" stroke="#4d0c20" stroke-width="34">','<g fill="none" stroke="#fff" stroke-width="20">','<g fill="url(#igd)">'].map((g,i)=>`${g}<text x="${x}" y="${y+(i===0?7:0)}" font-size="${s}" text-anchor="middle" transform="rotate(${r} ${x} ${y})">${t}</text></g>`);
 const a=T('Ay',150,112,118,-9),b=T('Tofiq!',330,232,184,-3);
 $i('.logo').innerHTML=`<svg viewBox="0 0 660 290" role="img" aria-label="Ay Tofiq!"><defs><linearGradient id="igd" x2="0" y2="1"><stop offset=".1" stop-color="#ffe98f"/><stop offset=".55" stop-color="#f7c548"/><stop offset="1" stop-color="#ef8f1f"/></linearGradient></defs><g font-family="'Baloo 2',sans-serif" font-weight="800" stroke-linejoin="round">${a[0]}${b[0]}${a[1]}${b[1]}${a[2]}${b[2]}</g></svg>`;
 $i('.crowd').innerHTML=TALL[2].map(([k,,,,z],i)=>`<button tabindex="-1" aria-hidden="true" data-k="${k}" class="p ${k==='tofiq'?'sevinc':''}" style="z-index:${z};--d:${.12+(9-i)*.07}s"><i>${petSVG(k,{...S.pets[k],hand:'yox'},'in'+k)}</i></button>`).join('');
 const fit=()=>{if(!box.isConnected)return removeEventListener('resize',fit);const c=$i('.crowd'),W=innerWidth,H=innerHeight,side=H<=560&&W>=600,hd=$i('.head'),ft=$i('.foot'),top=side?8:hd.offsetTop+hd.offsetHeight+4,bot=side?8:H-ft.offsetTop-($i('.bar')?$i('.bar').offsetHeight+10:0)+6,aw=side?W*.56:W-12,ah=H-top-bot,
   [cw,ch,L]=aw/ah>1.25?WIDE:TALL,k=Math.min(aw/cw,ah/ch,1.75);c.style.cssText=`width:${cw*k}px;height:${ch*k}px;bottom:${bot+Math.max(0,(ah-ch*k)*.35)}px`+(side?`;right:${Math.max(8,(aw-cw*k)/2)}px`:'');
   for(const[n,x,y,h,z]of L){const p=c.querySelector(`[data-k=${n}]`).style;p.left=x*k+'px';p.bottom=y*k+'px';p.height=h*k+'px';p.zIndex=z}};
 fit();addEventListener('resize',fit);document.fonts?.ready.then(fit);
 $i('.crowd').addEventListener('click',e=>{const p=e.target.closest('.p');if(!p)return;p.classList.remove('hop');void p.offsetWidth;p.classList.add('hop');FX.pop()});
 for(const s of['#stage','#dock'])document.querySelector(s)?.setAttribute('inert','');
 /* the bar follows the real voice download, but nobody has to wait for it */
 const t0=performance.now(),model=()=>VOICE[S.who].m,old=VoiceBox.onprogress;let part=0;VoiceBox.onprogress=(m,n)=>{old?.(m,n);if(m===model())part=Math.min(.97,n/SIZE[m])};
 const bar=$i('.bar b'),txt=$i('.bar span'),play=$i('#play');let shown=false;
 const show=()=>{if(shown)return;shown=true;box.classList.add('ready');play.disabled=false;play.focus({preventScroll:true})};
 const tick=()=>{if(!INTRO)return;const t=(performance.now()-t0)/1500,ok=S.sound!==0||VoiceBox.ready[model()],v=Math.min(1,t)*(ok?1:Math.max(.35,part));bar.style.width=Math.round(v*100)+'%';txt.textContent=ok&&t>=1?'Hazırdır!':part?`Səslər yüklənir ${Math.round(part*100)}%`:'Yüklənir…';if(t>=1)show();if(ok&&t>=1){box.classList.add('full');return}requestAnimationFrame(tick)};tick();
 play.onclick=()=>{if(!INTRO)return;INTRO=false;FX.coin();for(const s of['#stage','#dock'])document.querySelector(s)?.removeAttribute('inert');box.classList.add('bye');setTimeout(()=>box.remove(),650);VoiceBox.onprogress=old;
  setTimeout(()=>{const g=takeGreet();if(isAsleep()){line('sleep','');return}speak(g&&g.who===S.who?g.text:pick(Eleven.choose(S.who,sayOf(S.who,'hello'))));act('wave',2200)},420)};
}
/* whatever goes wrong here, the game itself must still open */
function openIntro(G){try{startIntro(G)}catch(e){INTRO=false;document.getElementById('intro')?.remove();for(const s of['#stage','#dock'])document.querySelector(s)?.removeAttribute('inert')}}
