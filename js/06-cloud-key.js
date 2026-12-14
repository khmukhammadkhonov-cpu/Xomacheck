/* Xomacheck · Облако по ключу синхронизации, с шифрованием на телефоне */
/* ===== Sync key: cloud without email, end-to-end encrypted ===== */
const KST={ru:{
intro:'Облако хранит копию всех твоих данных. Вход без email и паролей — по личному ключу. Данные шифруются этим ключом прямо на телефоне, поэтому даже сервер не может их прочитать.',
newB:'✨ Включить облако',have:'У меня уже есть ключ',keyT:'Твой ключ',
keySave:'⚠ Сохрани ключ в надёжном месте — например, в Заметках или в Telegram «Избранное». Без него данные на новом телефоне не восстановить.',
copy:'Копировать',copied:'Скопировано ✓',share:'Поделиться',show:'Показать ключ',
enterL:'Введи свой ключ',enterB:'Подключить',back:'Назад',bad:'Ключ должен быть из 20 букв и цифр — проверь, нет ли ошибки',
none:'По этому ключу данных в облаке нет — проверь ключ',ok:'Облако включено ✓',
off:'Отключить облако на этом телефоне',sure:'Нажми ещё раз: данные останутся и на телефоне, и в облаке',offOk:'Облако отключено на этом телефоне',
card:'Ключ ····{0}',shareT:'Ключ облака Xomacheck',net:'Нет связи с сервером. Проверь интернет и попробуй ещё раз.'
},uz:{
intro:"Bulut barcha ma'lumotlaringiz nusxasini saqlaydi. Email va parolsiz — shaxsiy kalit orqali. Ma'lumotlar shu kalit bilan telefonning o'zida shifrlanadi, shuning uchun hatto server ham ularni o'qiy olmaydi.",
newB:'✨ Bulutni yoqish',have:'Menda kalit bor',keyT:'Sizning kalitingiz',
keySave:"⚠ Kalitni ishonchli joyda saqlang — masalan, Eslatmalarda yoki Telegram «Saqlanganlar» da. Usiz yangi telefonda ma'lumotlarni tiklab bo'lmaydi.",
copy:'Nusxalash',copied:'Nusxalandi ✓',share:'Ulashish',show:"Kalitni ko'rsatish",
enterL:'Kalitingizni kiriting',enterB:'Ulash',back:'Orqaga',bad:"Kalit 20 ta harf va raqamdan iborat bo'lishi kerak — xatoni tekshiring",
none:"Bu kalit bo'yicha bulutda ma'lumot yo'q — kalitni tekshiring",ok:'Bulut yoqildi ✓',
off:"Bu telefonda bulutni o'chirish",sure:"Yana bosing: ma'lumotlar telefonda ham, bulutda ham qoladi",offOk:"Bu telefonda bulut o'chirildi",
card:'Kalit ····{0}',shareT:'Xomacheck bulut kaliti',net:"Server bilan aloqa yo'q. Internetni tekshirib, qayta urinib ko'ring."
},en:{
intro:'The cloud keeps a copy of all your data. No email or password — just a personal key. Data is encrypted with this key right on your phone, so even the server cannot read it.',
newB:'✨ Turn on cloud',have:'I already have a key',keyT:'Your key',
keySave:'⚠ Keep the key somewhere safe — e.g. in Notes or Telegram “Saved Messages”. Without it your data cannot be restored on a new phone.',
copy:'Copy',copied:'Copied ✓',share:'Share',show:'Show key',
enterL:'Enter your key',enterB:'Connect',back:'Back',bad:'The key must be 20 letters and digits — check for typos',
none:'No cloud data for this key — check the key',ok:'Cloud is on ✓',
off:'Turn off cloud on this phone',sure:'Tap again: data stays both on the phone and in the cloud',offOk:'Cloud turned off on this phone',
card:'Key ····{0}',shareT:'Xomacheck cloud key',net:'Cannot reach the server. Check your connection and try again.'
}};
const kst=(k,...a)=>((KST[L]||KST.ru)[k]||KST.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const KAB='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function skey(){try{return localStorage.getItem('rashody.skey')||''}catch(e){return ''}}
const kNorm=s=>{s=String(s||'');const m=/join=([A-Za-z0-9-]+)/.exec(s);if(m)s=m[1];return s.toUpperCase().replace(/[^A-Z0-9]/g,'')};  // можно вставить и ключ, и ссылку-приглашение
const kFmt=k=>k.match(/.{1,4}/g).join('-');
function kNew(){let s='';while(s.length<20){const a=new Uint8Array(32);crypto.getRandomValues(a);for(const x of a)if(x<248&&s.length<20)s+=KAB[x%31]}return s}
const hexB=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const b64e=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let kdC=null;
async function kd(k){if(kdC&&kdC.k===k)return kdC;const enc=new TextEncoder();const kh=hexB(await crypto.subtle.digest('SHA-256',enc.encode('xoma-id:'+k)));
  const ak=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode('xoma-enc:'+k)),'AES-GCM',false,['encrypt','decrypt']);kdC={k,kh,ak};return kdC}
async function encB(ak,o){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},ak,new TextEncoder().encode(JSON.stringify(o)));return {v:1,iv:b64e(iv),ct:b64e(new Uint8Array(ct))}}
async function decB(ak,d){const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(d.iv)},ak,b64d(d.ct));return JSON.parse(new TextDecoder().decode(pt))}
const rpc=(f,b)=>fetch(SBU()+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:SBK(),'Content-Type':'application/json'},body:JSON.stringify(b)});
async function kGet(k){const {kh,ak}=await kd(k);const r=await rpc('sync_get',{p_kh:kh});if(!r.ok)throw new Error('net');const row=(await r.json())[0];if(!row)return null;return {mod:+row.mod||0,data:await decB(ak,row.data)}}
async function kPut(k){const {kh,ak}=await kd(k);const r=await rpc('sync_put',{p_kh:kh,p_data:await encB(ak,blob()),p_mod:mod});return r.ok}
const _syncAuth=syncNow;
syncNow=async function(manual){const k=skey();if(!k)return _syncAuth(manual);if(syncBusy)return;syncBusy=true;let msg='';
  try{const row=await kGet(k),loc=blob();
    if(!row){if(!mod)mod=Date.now();if(await kPut(k))synced=mod}
    else{const cm=row.mod,cd=row.data||{},lc=mod>synced,cc=cm>synced;
      if(!synced){if(!hasData(loc)){applyBlob(cd);mod=cm;synced=cm}else if(!hasData(cd)){if(await kPut(k))synced=mod}else{applyBlob(mergeBlob(loc,cd));mod=Date.now();if(await kPut(k)){synced=mod;msg=clt('merged')}}}
      else if(cc&&!lc){applyBlob(cd);mod=cm;synced=cm}
      else if(cc&&lc){applyBlob(mergeBlob(loc,cd));mod=Date.now();if(await kPut(k)){synced=mod;msg=clt('merged')}}
      else if(lc){if(await kPut(k))synced=mod}}
    lsSet('rashody.mod',String(mod));lsSet('rashody.synced',String(synced));lastSync=Date.now();lsSet('rashody.lsync',String(lastSync));
    if(msg)buddy(msg,'joy');else if(manual)buddy(clt('done'),'joy')}
  catch(e){}finally{syncBusy=false;renderCloud()}};
let kView='';
const keyBox=k=>'<p class="ih" style="margin:14px 0 4px">'+kst('keyT')+'</p><div class="keybox">'+kFmt(k)+'</div><div class="acts" style="margin-top:10px"><button type="button" class="btn ghost" id="kcopy" style="flex:1">'+kst('copy')+'</button>'+(navigator.share?'<button type="button" class="btn ghost" id="kshare" style="flex:1">'+kst('share')+'</button>':'')+'</div><p class="ih">'+kst('keySave')+'</p>';
cloudHTML=function(){const k=skey();
  if(k){const d=lastSync?new Date(lastSync):null;
    return '<p class="ih" style="margin-top:0">'+clt('last',d?(d.toDateString()===new Date().toDateString()?pad2(d.getHours())+':'+pad2(d.getMinutes()):d.getDate()+' '+MONG[d.getMonth()]+' '+pad2(d.getHours())+':'+pad2(d.getMinutes())):clt('never'))+'</p>'+(kView==='show'?keyBox(k):'<button type="button" class="btn ghost" id="kshow" style="width:100%;margin-top:4px">🔑 '+kst('show')+'</button>')+
      '<div id="cldbox"></div><button type="button" class="btn" id="ksync" style="width:100%;margin-top:12px">'+clt('now')+'</button><button type="button" class="btn del" id="koff" style="width:100%;margin-top:10px">'+kst('off')+'</button>'}
  if(kView==='enter')return '<div id="cldbox"><label class="fld">'+kst('enterL')+'<input id="k-in" class="codein" style="font-size:18px!important;letter-spacing:.12em" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX"></label><p class="err" id="kerr"></p><button type="button" class="btn" id="kconn" style="width:100%">'+kst('enterB')+'</button><button type="button" class="btn ghost" id="kback" style="width:100%;margin-top:10px">'+kst('back')+'</button></div>';
  return '<div id="cldbox"><p class="ih" style="margin-top:0">'+kst('intro')+'</p><button type="button" class="btn" id="knew" style="width:100%;margin-top:6px">'+kst('newB')+'</button><button type="button" class="btn ghost" id="khave" style="width:100%;margin-top:10px">'+kst('have')+'</button><p class="err" id="kerr"></p></div>'};
const _rCl=renderCloud;renderCloud=function(){_rCl();const k=skey(),c=$('ccard');if(!k||!c)return;const d=lastSync?new Date(lastSync):null;
  c.innerHTML='<span class="cic">☁</span><span class="ait"><b>'+clt('card')+'</b>'+kst('card',k.slice(-4))+' · '+(d?clt('on')+' '+pad2(d.getHours())+':'+pad2(d.getMinutes()):clt('never'))+'</span><span aria-hidden="true">›</span>';c.classList.add('on');setSync(clt('cloudSave'))};
$('tbody').addEventListener('click',async e=>{const t=e.target;
  if(t.closest('#knew')){const k=kNew();const b=t.closest('button');b.disabled=true;lsSet('rashody.skey',k);synced=0;lsSet('rashody.synced','0');if(!mod){mod=Date.now();lsSet('rashody.mod',String(mod))}kView='show';await syncNow();openCloud();buddy(kst('ok'),'joy');return}
  if(t.closest('#khave')){kView='enter';openCloud();setTimeout(()=>$('k-in')&&$('k-in').focus(),80);return}
  if(t.closest('#kback')){kView='';openCloud();return}
  if(t.closest('#kconn')){const k=kNorm($('k-in').value);if(k.length!==20||[...k].some(c=>!KAB.includes(c))){$('kerr').textContent=kst('bad');return}const b=t.closest('button');b.disabled=true;
    let row=null;try{row=await kGet(k)}catch(x){b.disabled=false;$('kerr').textContent=x.message==='net'?kst('net'):kst('bad');return}
    if(!row){b.disabled=false;$('kerr').textContent=kst('none');return}
    lsSet('rashody.skey',k);synced=0;lsSet('rashody.synced','0');kView='';await syncNow();openCloud();buddy(kst('ok'),'joy');return}
  if(t.closest('#kshow')){kView='show';openCloud();return}
  if(t.closest('#kcopy')){try{await navigator.clipboard.writeText(kFmt(skey()));t.closest('button').textContent=kst('copied')}catch(x){const r=document.createRange();r.selectNodeContents($('tbody').querySelector('.keybox'));const s=getSelection();s.removeAllRanges();s.addRange(r)}return}
  if(t.closest('#kshare')){try{await navigator.share({title:kst('shareT'),text:kst('shareT')+': '+kFmt(skey())})}catch(x){}return}
  if(t.closest('#ksync')){await syncNow(true);openCloud();return}
  const off=t.closest('#koff');if(off){if(!off.dataset.sure){off.dataset.sure=1;off.textContent=kst('sure');return}lsSet('rashody.skey',null);synced=0;lsSet('rashody.synced','0');kView='';kdC=null;renderCloud();closeT();buddy(kst('offOk'),'joy')}});
$('tscrim').addEventListener('click',()=>{if(!$('tscrim').classList.contains('on'))kView=kView==='show'?'':kView});
$('lng').value=L;
function setLang(l){try{localStorage.setItem('rashody.lang',l);if(!localStorage.getItem('rashody.cur'))localStorage.setItem('rashody.cur',{uz:'UZS',ru:'RUB',en:'USD'}[l])}catch(e){}location.reload()}
$('lng').addEventListener('change',e=>setLang(e.target.value));
$('langpick').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)setLang(b.dataset.l)});
$('cur').innerHTML=Object.entries(CUR).map(([k,c])=>'<option value="'+k+'">'+c.s+' · '+c.n+'</option>').join('');
$('cur').value=ccy;
$('cur').addEventListener('change',e=>{ccy=e.target.value;try{localStorage.setItem('rashody.cur',ccy)}catch(x){}fxAll();render();buddy(rateTxt(),'joy');loadRates()});
