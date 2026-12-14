// Версия приходит из js/99-start.js (register('sw.js?v=...')): новая версия приложения = новый кэш
const V=new URL(location).searchParams.get('v')||'0';
const C='rashody-'+V;
const A=['./','index.html','styles.css','js/01-core.js','js/02-cards-sms.js','js/03-assistant.js','js/04-tools.js','js/05-cloud-email.js','js/06-cloud-key.js','js/07-security.js','js/08-analytics-reports.js','js/09-native.js','js/10-pink-settings.js','js/12-subscriptions.js','js/13-cashback.js','js/14-voice.js','js/15-import.js','js/99-start.js','config.js','manifest.json','icon-180.png','icon-512.png','me.webp','avatar.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Network first: always fresh when online, cached copy when offline
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined))));
});
