/* Xomacheck · Версия, обновления, ярлыки и запуск приложения */
/* ---------- 9. Версия, обновления, ярлыки на иконке ---------- */
$('rline').insertAdjacentHTML('afterend','<p class="sync" id="xver" data-nt style="margin-top:4px;opacity:.6">Xomacheck v'+APPV+' · <a href="privacy.html?lang='+L+'" style="color:inherit">'+({uz:'Maxfiylik siyosati',en:'Privacy policy'}[L]||'Политика конфиденциальности')+'</a></p>');
if('serviceWorker' in navigator&&!NATIVE){const had=!!navigator.serviceWorker.controller;let shown=false;
  navigator.serviceWorker.register('sw.js?v='+APPV).then(r=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||shown)return;shown=true;
    document.body.insertAdjacentHTML('beforeend','<div class="xupd xtop" id="xupd" data-nt><span>✨ '+xt('upd')+'</span><button type="button" id="xupdb">'+xt('updB')+'</button><button type="button" class="xupx" id="xupx" aria-label="×">×</button></div>');$('xupdb').addEventListener('click',()=>location.reload());$('xupx').addEventListener('click',()=>$('xupd').remove())})}
setTimeout(()=>{try{const a=new URLSearchParams(location.search).get('a');if(!a)return;history.replaceState(null,'',location.pathname);if(!$('lock').hidden)return;
  ({exp:()=>openForm(),inc:openInc,find:openFind,an:openAn})[a]?.()}catch(e){}},500);
(function(){try{if(localStorage.getItem('rashody.me'))return;const B='https://abacus.jasoncameron.dev/hit/xomacheck-khm/',h=(k,n=0)=>fetch(B+k).then(r=>{if(r.status===429&&n<5)setTimeout(()=>h(k,n+1),1200+Math.random()*800)}).catch(()=>{});const t=ymd(new Date());h('opens');h('d-'+t);
  if(!localStorage.getItem('rashody.seen')){localStorage.setItem('rashody.seen','1');h('users')}
  if(localStorage.getItem('rashody.day')!==t){localStorage.setItem('rashody.day',t);h('u-'+t)}
  if((matchMedia('(display-mode: standalone)').matches||navigator.standalone)&&!localStorage.getItem('rashody.inst')){localStorage.setItem('rashody.inst','1');h('installs')}
}catch(e){}})();
loadLocal();fxAll();saveLocal();loadRates();pullSms();runRec();checkWeek();lockNow();renderCloud();if(auth||skey())syncNow();else pollHandoff();
try{const q=new URLSearchParams(location.search).get('sms');if(q){history.replaceState(null,'',location.pathname);setTimeout(()=>{const p=parseSms(q);if(p)fillParsed(p)},400)}}catch(e){}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadRates()});setInterval(()=>loadRates(),36e5);
render();
if(!LANG_SET)$('langpick').hidden=false;
else if(!(budget>0))openInc();
else{$('buddy').classList.add('peek');setTimeout(()=>buddy(tr('Привет! 👋'),'joy'),900)}
