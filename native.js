// Runs before the game. In the phone app it keeps a second copy of the save outside the web view,
// because iOS may clear web storage. On the web it turns on offline play.
(()=>{const KEY='ay-tofiq-1',C=window.Capacitor;
 if(C?.isNativePlatform?.()){const P=C.registerPlugin?.('Preferences');if(!P)return;let last=null;
  const put=()=>{try{const v=localStorage.getItem(KEY);if(v&&v!==last){last=v;P.set({key:KEY,value:v})}}catch{}};
  let had=null;try{had=localStorage.getItem(KEY)}catch{}
  if(had)setInterval(put,5000);
  else P.get({key:KEY}).then(({value})=>{if(value){addEventListener('pagehide',()=>localStorage.setItem(KEY,value));localStorage.setItem(KEY,value);location.reload()}else setInterval(put,5000)}).catch(()=>setInterval(put,5000));
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&had)put()});
 }else if('serviceWorker'in navigator&&/^https?:/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
