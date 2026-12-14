/* Xomacheck · v3: проверка данных, резервная копия, PIN, Face ID, фото чека, быстрый ввод, тема */
/* ===== v3: безопасность, удобство, аналитика ===== */
const APPV='3.11.0';
const XT={
ru:{t_an:'Анализ',t_theme:'Тема',
 pinWait:'Слишком много попыток. Подожди {0} с',
 bioBtn:'Войти по Face ID',bioOn:'🙂 Включить вход по Face ID / отпечатку',bioOff:'Выключить Face ID',bioIsOn:'Face ID включён: можно входить без PIN.',bioNo:'На этом устройстве Face ID для веб-приложений недоступен.',bioErr:'Не получилось включить Face ID',bioOk:'Face ID включён ✓',bioFail:'Face ID не сработал, введи PIN',
 bakTxt:'Ты давно не делал резервную копию. Если телефон потеряется, траты пропадут.',bakB:'Скачать бэкап',
 resOk:'Восстановлено ✓ Трат: {0}, доходов: {1}',resBad:'Это не файл бэкапа Xomacheck',
 quick:'Быстро:',tagsL:'Теги:',
 phB:'📷 Фото чека',phT:'🧾 Чек',phDel:'Убрать фото',phElse:'Фото есть на другом устройстве',phErr:'Не удалось сохранить фото',
 thT:'🎨 Тема',thDark:'🌙 Тёмная',thLight:'☀️ Светлая',thAuto:'📱 Как в системе',thPink:'💗 Розовая',thH:'«Как в системе» переключается вместе с iPhone.',
 anT:'📈 Анализ',
 fcT:'Прогноз до зарплаты',fcDays:'До зарплаты {0} дн. ({1}).',fcEnd:'До конца месяца {0} дн.',fcFree:'Свободно сейчас: <b>{0}</b>.',fcAvg:'Обычно ты тратишь ~{0} в день',fcRec:', впереди регулярные платежи на {0}',fcOk:'Если так и пойдёт, останется <b>{0}</b> 👍',fcBad:'Если так и пойдёт, не хватит <b>{0}</b> ⚠️',fcLim:'Чтобы дотянуть, трать не больше <b>{0}</b> в день.',fcNo:'Впиши доход за этот месяц — тогда посчитаю прогноз.',fcPast:'Прогноз считается только для текущего месяца.',
 cmT:'{1} → {0}',cmTot:'Всего',cmNone:'В этих месяцах трат нет.',cmNew:'новое',
 calT:'Календарь трат',calNo:'нет трат',calN:'{0} — {1}, трат: {2}',
 tgT:'Теги',tgH:'Пиши в заметке #отпуск, #ремонт — и здесь будут суммы по каждому тегу.',tgMon:'в этом месяце {0}',tgAll:'всего {0}',
 upd:'Вышло обновление приложения',updB:'Обновить',
 wd:['Пн','Вт','Ср','Чт','Пт','Сб','Вс']},
uz:{t_an:'Tahlil',t_theme:'Mavzu',
 pinWait:"Urinishlar juda ko'p. {0} soniya kuting",
 bioBtn:'Face ID bilan kirish',bioOn:'🙂 Face ID / barmoq izi bilan kirishni yoqish',bioOff:"Face ID ni o'chirish",bioIsOn:'Face ID yoqilgan: PIN-siz kirish mumkin.',bioNo:"Bu qurilmada veb-ilovalar uchun Face ID mavjud emas.",bioErr:"Face ID ni yoqib bo'lmadi",bioOk:'Face ID yoqildi ✓',bioFail:'Face ID ishlamadi, PIN kiriting',
 bakTxt:"Ancha vaqtdan beri zaxira nusxa olmadingiz. Telefon yo'qolsa, ma'lumotlar yo'qoladi.",bakB:'Zaxirani yuklab olish',
 resOk:'Tiklandi ✓ Xarajatlar: {0}, daromadlar: {1}',resBad:'Bu Xomacheck zaxira fayli emas',
 quick:'Tez:',tagsL:'Teglar:',
 phB:'📷 Chek surati',phT:'🧾 Chek',phDel:"Suratni olib tashlash",phElse:'Surat boshqa qurilmada',phErr:"Suratni saqlab bo'lmadi",
 thT:'🎨 Mavzu',thDark:"🌙 Qorong'i",thLight:"☀️ Yorug'",thAuto:'📱 Tizim bo‘yicha',thPink:'💗 Pushti',thH:'«Tizim bo‘yicha» iPhone bilan birga almashadi.',
 anT:'📈 Tahlil',
 fcT:'Maoshgacha prognoz',fcDays:'Maoshgacha {0} kun ({1}).',fcEnd:'Oy oxirigacha {0} kun.',fcFree:'Hozir bo‘sh: <b>{0}</b>.',fcAvg:'Odatda kuniga ~{0} sarflaysiz',fcRec:', oldinda doimiy to‘lovlar: {0}',fcOk:'Shunday davom etsa, <b>{0}</b> qoladi 👍',fcBad:'Shunday davom etsa, <b>{0}</b> yetmaydi ⚠️',fcLim:'Yetkazish uchun kuniga <b>{0}</b> dan ko‘p sarflamang.',fcNo:'Shu oy daromadini kiriting — keyin prognoz hisoblayman.',fcPast:'Prognoz faqat joriy oy uchun hisoblanadi.',
 cmT:'{1} → {0}',cmTot:'Jami',cmNone:'Bu oylarda xarajat yo‘q.',cmNew:'yangi',
 calT:'Xarajatlar kalendari',calNo:'xarajat yo‘q',calN:'{0} — {1}, xarajatlar: {2}',
 tgT:'Teglar',tgH:'Izohga #tatil, #tamir deb yozing — bu yerda har bir teg bo‘yicha summalar chiqadi.',tgMon:'shu oy {0}',tgAll:'jami {0}',
 upd:'Ilovaning yangi versiyasi chiqdi',updB:'Yangilash',
 wd:['Du','Se','Ch','Pa','Ju','Sh','Ya']},
en:{t_an:'Insights',t_theme:'Theme',
 pinWait:'Too many attempts. Wait {0} s',
 bioBtn:'Unlock with Face ID',bioOn:'🙂 Turn on Face ID / fingerprint unlock',bioOff:'Turn Face ID off',bioIsOn:'Face ID is on: you can unlock without the PIN.',bioNo:'Face ID for web apps is not available on this device.',bioErr:"Couldn't turn on Face ID",bioOk:'Face ID is on ✓',bioFail:"Face ID didn't work, enter the PIN",
 bakTxt:"You haven't made a backup in a while. If you lose your phone, your data is gone.",bakB:'Download backup',
 resOk:'Restored ✓ Expenses: {0}, income: {1}',resBad:'This is not a Xomacheck backup file',
 quick:'Quick:',tagsL:'Tags:',
 phB:'📷 Receipt photo',phT:'🧾 Receipt',phDel:'Remove photo',phElse:'The photo is on another device',phErr:"Couldn't save the photo",
 thT:'🎨 Theme',thDark:'🌙 Dark',thLight:'☀️ Light',thAuto:'📱 Match system',thPink:'💗 Pink',thH:'“Match system” follows your iPhone setting.',
 anT:'📈 Insights',
 fcT:'Forecast to payday',fcDays:'{0} days to payday ({1}).',fcEnd:'{0} days to the end of the month.',fcFree:'Free right now: <b>{0}</b>.',fcAvg:'You usually spend ~{0} a day',fcRec:', recurring payments ahead: {0}',fcOk:'At this pace you will have <b>{0}</b> left 👍',fcBad:'At this pace you will be short by <b>{0}</b> ⚠️',fcLim:'To make it, spend at most <b>{0}</b> a day.',fcNo:'Enter this month’s income and I will make a forecast.',fcPast:'The forecast works for the current month only.',
 cmT:'{1} → {0}',cmTot:'Total',cmNone:'No expenses in these months.',cmNew:'new',
 calT:'Spending calendar',calNo:'no spending',calN:'{0} — {1}, expenses: {2}',
 tgT:'Tags',tgH:'Write #vacation, #repairs in a note and you will see totals for each tag here.',tgMon:'this month {0}',tgAll:'total {0}',
 upd:'A new version of the app is available',updB:'Update',
 wd:['Mo','Tu','We','Th','Fr','Sa','Su']}};
const xt=(k,...a)=>{const v=(XT[L]||XT.ru)[k]??XT.ru[k]??k;return typeof v==='string'?v.replace(/\{(\d)\}/g,(_,i)=>a[i]):v};
const lsG=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsS=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};

/* ---------- 1. Проверка данных из бэкапа, облака и памяти ---------- */
const DRE=/^\d{4}-\d{2}-\d{2}$/;
const xStr=(v,n)=>(typeof v==='string'?v:v==null?'':String(v)).slice(0,n||200);
const xFin=v=>typeof v==='number'?v:typeof v==='string'&&v.trim()!==''?+v:NaN;
function xMoney(o){o.amt=xFin(o.amt);if(o.oa!=null){o.oa=xFin(o.oa);if(!isFinite(o.oa))delete o.oa}if(o.oc!=null&&!CUR[o.oc]){delete o.oc;delete o.oa}if(o.oa==null)delete o.oc;return isFinite(o.amt)}
function xRow(o,kind){if(!o||typeof o!=='object')return null;o={...o};if(!xMoney(o)||!(o.amt>0))return null;
  if(kind!=='rec'&&kind!=='goal'&&!DRE.test(o.date||''))return null;
  o.id=xStr(o.id,64)||uid();if('note' in o)o.note=xStr(o.note,200);if('card' in o)o.card=xStr(o.card,64);
  if(kind==='item'&&!CAT[o.cat])o.cat='other';if(kind==='inc'&&!IT[o.t])o.t='other';
  if(o.ts!=null&&!isFinite(+o.ts))o.ts=Date.now();return o}
const xArr=(a,kind)=>Array.isArray(a)?a.map(o=>xRow(o,kind)).filter(Boolean):[];
function xClean(d){if(!d||typeof d!=='object')return d;
  d.items=xArr(d.items,'item');d.incs=xArr(d.incs,'inc');
  d.debts=Array.isArray(d.debts)?d.debts.filter(x=>x&&typeof x==='object').map(x=>{x={...x};if(!xMoney(x)||!(x.amt>0)||!DRE.test(x.due||''))return null;x.id=xStr(x.id,64)||uid();x.name=xStr(x.name,60);x.mon=!!x.mon;x.pays=xArr(x.pays,'pay');return x}).filter(Boolean):[];
  d.cards=Array.isArray(d.cards)?d.cards.filter(c=>c&&typeof c==='object').map(c=>({...c,id:xStr(c.id,64)||uid(),name:xStr(c.name,40),last4:xStr(c.last4,25),color:Math.max(0,Math.min(CCOL.length-1,parseInt(c.color,10)||0))})):[];
  if('rec' in d)d.rec=xArr(d.rec,'rec').map(r=>({...r,name:xStr(r.name,60),day:Math.max(1,Math.min(28,parseInt(r.day,10)||1)),cat:CAT[r.cat]?r.cat:'other',last:r.last!=null&&isFinite(+r.last)?+r.last:curMonth()}));
  if('goals' in d)d.goals=Array.isArray(d.goals)?d.goals.filter(g=>g&&typeof g==='object').map(g=>{g={...g,name:xStr(g.name,60)};if(!xMoney(g)||!(g.amt>0))return null;g.id=xStr(g.id,64)||uid();g.soa=isFinite(xFin(g.soa))?xFin(g.soa):0;return g}).filter(Boolean):[];
  if('bud' in d){const b={};if(d.bud&&typeof d.bud==='object')for(const k in d.bud)if(CAT[k]&&d.bud[k]&&typeof d.bud[k]==='object'){const o={...d.bud[k]};if(xMoney(o)&&o.amt>0)b[k]=o}d.bud=b}
  return d}
const _xLL=loadLocal;loadLocal=function(){const r=_xLL();const d=xClean({items,incs,debts,cards});items=d.items;incs=d.incs;debts=d.debts;cards=d.cards;
  const x=xClean({rec,goals,bud});rec=x.rec;goals=x.goals;bud=x.bud;return r};
const _xAB=applyBlob;applyBlob=function(d){return _xAB(xClean(d&&typeof d==='object'?d:{}))};
/* восстановление из файла: своя проверка вместо старой */
$('tbody').addEventListener('change',e=>{if(e.target.id!=='efile'||!e.target.files[0])return;e.stopImmediatePropagation();const fr=new FileReader();
  fr.onload=()=>{let d;try{d=JSON.parse(fr.result)}catch(x){d=null}
    if(!d||d.app!=='xomacheck'||!Array.isArray(d.items)){$('emsg').textContent=xt('resBad');return}
    xClean(d);
    try{localStorage.setItem(LS,JSON.stringify({items:d.items,incs:d.incs,debts:d.debts}));localStorage.setItem('rashody.cards',JSON.stringify(d.cards));localStorage.setItem('rashody.x',JSON.stringify({bud:d.bud||{},rec:d.rec||[],goals:d.goals||[]}));if(CUR[d.cur])localStorage.setItem('rashody.cur',d.cur);lsS('rashody.bak',String(Date.now()))}catch(x){$('emsg').textContent=tx('eResErr');return}
    $('emsg').textContent=xt('resOk',d.items.length,d.incs.length);setTimeout(()=>location.reload(),900)};
  fr.readAsText(e.target.files[0])},true);

/* ---------- 2. Напоминание о резервной копии ---------- */
const _xEB=exportBak;exportBak=function(){lsS('rashody.bak',String(Date.now()));const r=_xEB();xBakCheck();return r};
$('demo').insertAdjacentHTML('afterend','<div class="note xbak" id="xbak" hidden data-nt><span>💾 '+xt('bakTxt')+'</span><span class="xbb"><button type="button" id="xbakb">'+xt('bakB')+'</button><button type="button" id="xbakx" aria-label="×">×</button></span></div>');
function xBakCheck(){const own=items.filter(i=>!i.demo),el=$('xbak');if(!el)return;
  let show=false;if(own.length>=15&&!(typeof skey==='function'&&skey())){const first=Math.min(...own.map(i=>+i.ts||Date.now())),last=+(lsG('rashody.bak')||0),sn=+(lsG('rashody.baksn')||0),now=Date.now();show=now-Math.max(last,first)>30*864e5&&now>sn}
  el.hidden=!show}
$('xbakb').addEventListener('click',()=>exportBak());
$('xbakx').addEventListener('click',()=>{lsS('rashody.baksn',String(Date.now()+7*864e5));xBakCheck()});

/* ---------- 3. PIN: PBKDF2 с солью + пауза после ошибок ---------- */
const b64=u=>btoa(String.fromCharCode(...u));
const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pinDerive(p,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:150000},k,256)))}
async function pinMake(p){const s=crypto.getRandomValues(new Uint8Array(16));return JSON.stringify({v:2,s:b64(s),h:await pinDerive(p,s)})}
async function pinCheck(p){const st=pinGet();if(!st)return true;
  if(st[0]==='{'){try{const o=JSON.parse(st);return await pinDerive(p,ub64(o.s))===o.h}catch(e){return false}}
  if(await pinHash(p)===st){lsS('rashody.pin',await pinMake(p));return true}return false}  // старый формат: проверяем и сразу переводим на новый
function pinWait(){try{const f=JSON.parse(lsG('rashody.pinf')||'{}');return Math.max(0,Math.ceil(((f.until||0)-Date.now())/1000))}catch(e){return 0}}
function pinFail(bad){if(!bad){lsS('rashody.pinf',null);return 0}let f={};try{f=JSON.parse(lsG('rashody.pinf')||'{}')}catch(e){}f.n=(f.n||0)+1;
  if(f.n>=5)f.until=Date.now()+Math.min(900,30*2**(f.n-5))*1000;lsS('rashody.pinf',JSON.stringify(f));return pinWait()}
let pinTmr=0;
pinKey=async function(k,where){
  const draw=(t,s)=>{if(where==='lock')showLock(s);else $('pinset').innerHTML=pinPad(t,s)};
  if(pinMode==='unlock'){const w=pinWait();if(w>0){pinBuf='';draw(tx('pEnter'),xt('pinWait',w));clearTimeout(pinTmr);pinTmr=setTimeout(()=>{if(!$('lock').hidden)showLock('')},w*1000+50);return}}
  if(k==='⌫')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<4)pinBuf+=k;
  if(pinBuf.length<4){draw(pinMode==='set2'?tx('pRep'):pinMode==='unlock'?tx('pEnter'):tx('pNew'),'');return}
  if(pinMode==='unlock'){const p=pinBuf;pinBuf='';if(await pinCheck(p)){pinFail(0);$('lock').hidden=true}else{const w=pinFail(1);draw(tx('pEnter'),w>0?xt('pinWait',w):tx('pWrong'));const d=$('lock').querySelector('.pdots');if(d)d.classList.add('shake')}return}
  if(pinMode==='set1'){pinFirst=pinBuf;pinBuf='';pinMode='set2';draw(tx('pRep'),'');return}
  if(pinMode==='set2'){if(pinBuf===pinFirst){lsS('rashody.pin',await pinMake(pinBuf));pinBuf='';pinFail(0);closeT();buddy(tx('pOn'),'joy')}else{pinBuf='';pinMode='set1';draw(tx('pNew'),tx('pMis'))}}};

/* ---------- 4. Face ID (WebAuthn, ключ живёт только на этом устройстве) ---------- */
let bioOK=async()=>{try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}};
async function bioOn(){const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Xomacheck'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'Xomacheck',displayName:'Xomacheck'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}});
  if(!c)throw 0;lsS('rashody.bio',b64(new Uint8Array(c.rawId)))}
async function bioUnlock(){const id=lsG('rashody.bio');if(!id)return false;
  const a=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:ub64(id),transports:['internal']}],userVerification:'required',timeout:60000}});
  return !!(a&&a.response&&(new Uint8Array(a.response.authenticatorData)[32]&4))}  // бит UV: личность подтверждена
const _xSL=showLock;showLock=function(sub){_xSL(sub);if(lsG('rashody.bio'))$('lock').insertAdjacentHTML('beforeend','<button type="button" class="biob" id="biob">🙂 '+xt('bioBtn')+'</button>')};
$('lock').addEventListener('click',async e=>{if(!e.target.closest('#biob'))return;try{if(await bioUnlock()){pinFail(0);pinBuf='';$('lock').hidden=true;return}}catch(x){}const s=$('lock').querySelector('.ps');if(s)s.textContent=xt('bioFail')});
const _xOP=openPin;openPin=async function(){_xOP();if(!pinGet())return;const ok=await bioOK();if(!$('tscrim').classList.contains('on'))return;
  const on=!!lsG('rashody.bio');$('tbody').insertAdjacentHTML('afterbegin',ok?(on?'<p class="ih" style="margin-top:0">'+xt('bioIsOn')+'</p><button type="button" class="btn ghost" id="biooff" style="width:100%;margin-bottom:14px">'+xt('bioOff')+'</button>':'<button type="button" class="btn" id="bioon" style="width:100%;margin-bottom:14px">'+xt('bioOn')+'</button><p class="err" id="bioerr"></p>'):'<p class="ih" style="margin-top:0">'+xt('bioNo')+'</p>')};
$('tbody').addEventListener('click',async e=>{const t=e.target;
  if(t.closest('#bioon')){try{await bioOn();closeT();buddy(xt('bioOk'),'joy')}catch(x){const r=$('bioerr');if(r)r.textContent=xt('bioErr')}return}
  if(t.closest('#biooff')){lsS('rashody.bio',null);openPin();return}
  if(t.closest('#pinoff')){lsS('rashody.bio',null);lsS('rashody.pinf',null)}});

/* ---------- 5. Фото чека (хранится в IndexedDB на устройстве) ---------- */
const xdb=()=>xdb.p||(xdb.p=new Promise((res,rej)=>{const r=indexedDB.open('xomacheck',1);r.onupgradeneeded=()=>r.result.createObjectStore('rcp');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const idb=async(mode,fn)=>{const d=await xdb();return new Promise((res,rej)=>{const t=d.transaction('rcp',mode),q=fn(t.objectStore('rcp'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})};
const rcpPut=(id,b)=>idb('readwrite',s=>s.put(b,id)),rcpGet=id=>idb('readonly',s=>s.get(id)),rcpDel=id=>idb('readwrite',s=>s.delete(id)),rcpKeys=()=>idb('readonly',s=>s.getAllKeys());
async function shrink(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  const k=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(r,'image/jpeg',.72))}finally{URL.revokeObjectURL(url)}}
let xPh={blob:null,del:false,url:''};
const xPhURL=b=>{if(xPh.url)URL.revokeObjectURL(xPh.url);xPh.url=b?URL.createObjectURL(b):'';return xPh.url};
$('f-note').closest('.two').insertAdjacentHTML('afterend','<div class="cchips xtags" id="xtags" data-nt></div><div class="xph" data-nt><button type="button" class="cchip" id="xphb">'+xt('phB')+'</button><span id="xphs" class="xphs"></span><input type="file" id="xphf" accept="image/*" hidden></div>');
$('chips').insertAdjacentHTML('beforebegin','<div class="cchips xquick" id="xquick" data-nt></div>');
function xPhShow(b,other){const s=$('xphs');if(other){s.innerHTML='<span class="ih" style="margin:0">'+xt('phElse')+'</span>';return}
  s.innerHTML=b?'<img src="'+xPhURL(b)+'" alt="" id="xphi"><button type="button" class="x" id="xphx" aria-label="'+esc(xt('phDel'))+'">×</button>':''}
$('xphb').addEventListener('click',()=>$('xphf').click());
$('xphf').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const b=await shrink(f);if(!b)throw 0;xPh.blob=b;xPh.del=false;xPhShow(b)}catch(x){$('err').textContent=xt('phErr')}});
$('xphs').addEventListener('click',e=>{if(e.target.closest('#xphx')){xPh.blob=null;xPh.del=true;xPhShow(null);return}if(e.target.closest('#xphi')&&xPh.url)openT(xt('phT'),'<img src="'+xPh.url+'" alt="" class="xphbig">')});
/* быстрый ввод: частые траты и теги */
const TAGRE=/#[\p{L}\p{N}_-]+/gu;
function quickList(){const cut=ymd(new Date(Date.now()-120*864e5)),m=new Map();
  for(const i of items){if(i.demo||i.date<cut||i.src==='rec'||i.cat==='debt')continue;const note=(i.note||'').trim(),k=i.cat+'|'+note.toLowerCase()+'|'+i.amt,e=m.get(k);
    if(e){e.n++;if((i.ts||0)>e.ts)e.ts=i.ts||0}else m.set(k,{cat:i.cat,note,amt:i.amt,card:i.card||'',n:1,ts:i.ts||0})}
  return [...m.values()].sort((a,b)=>(b.n-a.n)||(b.ts-a.ts)).slice(0,8)}
function allTags(){const c=new Map();for(const i of items){if(i.demo)continue;for(const t of (i.note||'').match(TAGRE)||[]){const k=t.toLowerCase();c.set(k,(c.get(k)||0)+1)}}return [...c.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
let xQ=[];
function xQuickRender(show){const q=$('xquick');xQ=show?quickList():[];q.hidden=!xQ.length;
  q.innerHTML=xQ.length?'<span class="xql">'+xt('quick')+'</span>'+xQ.map((x,i)=>{const c=CAT[x.cat]||CAT.other;return '<button type="button" class="cchip" data-xq="'+i+'"><i class="dot" style="background:'+c.c+'"></i>'+esc(x.note||c.n)+' · '+rub(x.amt)+'</button>'}).join(''):'';
  const tg=allTags().slice(0,10),t=$('xtags');t.hidden=!tg.length;t.innerHTML=tg.length?'<span class="xql">'+xt('tagsL')+'</span>'+tg.map(g=>'<button type="button" class="cchip" data-xt="'+esc(g)+'">'+esc(g)+'</button>').join(''):''}
$('xquick').addEventListener('click',e=>{const b=e.target.closest('[data-xq]');if(!b)return;const x=xQ[+b.dataset.xq];if(!x)return;
  $('f-amt').value=String(x.amt).replace('.',',');$('f-note').value=x.note;selCat=x.cat;for(const c of $('chips').children)c.setAttribute('aria-pressed',c.dataset.c===selCat);
  if(x.card&&cards.some(c=>c.id===x.card)){selCard=x.card;renderCC()}$('err').textContent=''});
$('xtags').addEventListener('click',e=>{const b=e.target.closest('[data-xt]');if(!b)return;const n=$('f-note'),t=b.dataset.xt;if(!n.value.toLowerCase().includes(t))n.value=(n.value.trim()+' '+t).trim().slice(0,60)});
let xSnap=null;
const _xOF=openForm;openForm=function(it){_xOF(it);xSnap={ed:it||null,ids:new Set(items.map(i=>i.id))};xPh={blob:null,del:false,url:xPh.url};xPhShow(null);xQuickRender(!it);
  if(it&&it.ph&&!it.demo){const id=it.id;rcpGet(id).then(b=>{if(editing&&editing.id===id)xPhShow(b||null,!b)}).catch(()=>{})}};
$('form').addEventListener('submit',()=>{const sn=xSnap,ph={...xPh};if(!sn)return;
  setTimeout(async()=>{if($('scrim').classList.contains('on'))return;xSnap=null;const ed=sn.ed,it=ed&&!ed.demo&&items.includes(ed)?ed:items.filter(i=>!sn.ids.has(i.id)).pop();if(!it)return;
    try{if(ph.blob){await rcpPut(it.id,ph.blob);it.ph=1}else if(ph.del){await rcpDel(it.id);delete it.ph}else return;saveLocal();render()}catch(x){showToast(xt('phErr'))}},0)},true);
const _xCT=cardTag;cardTag=function(i){return _xCT(i)+(i&&i.ph?' · 📎':'')};
setTimeout(()=>{rcpKeys().then(ks=>{if(!items.some(i=>!i.demo))return;const ids=new Set(items.map(i=>i.id));for(const k of ks||[])if(!ids.has(k))rcpDel(k)}).catch(()=>{})},4000);

/* ---------- 6. Тема ---------- */
const xTheme=()=>{const t=lsG('rashody.theme')||'dark';return t==='auto'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):t==='light'||t==='pink'?t:'dark'};
function xApplyTheme(){const t=xTheme();document.documentElement.dataset.theme=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#eef5f2':t==='pink'?'#12040e':'#050b0a'}
xApplyTheme();try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>xApplyTheme())}catch(e){}
function openTheme(){const c=lsG('rashody.theme')||'dark';openT(xt('thT'),['dark','light','pink','auto'].map(k=>'<button type="button" class="btn '+(k===c?'':'ghost')+'" data-th="'+k+'" style="width:100%;margin-top:10px">'+xt({dark:'thDark',light:'thLight',pink:'thPink',auto:'thAuto'}[k])+'</button>').join('')+'<p class="ih">'+xt('thH')+'</p>')}
$('tbody').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b)return;lsS('rashody.theme',b.dataset.th);xApplyTheme();openTheme()});
