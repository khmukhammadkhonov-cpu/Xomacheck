/* Xomacheck · Облако: вход по email и синхронизация (Supabase) */
/* ===== Cloud sync: Supabase email login + sync ===== */
const CLT={ru:{
card:'Облако',off:'Сохрани данные и открывай их на любом телефоне',on:'Синхронизировано',never:'ещё не синхронизировано',
title:'☁ Облако',why:'Войди по email — траты, карты, цели и всё остальное будут храниться в облаке. Можно поменять телефон или открыть на втором — ничего не потеряется.',
email:'Твой email',send:'📧 Получить ссылку для входа',bad:'Проверь email — похоже, в нём ошибка',
sent:'Письмо отправлено на <b>{0}</b>.<br>Введи код из письма ниже — или нажми ссылку в письме на этом телефоне.',codeL:'Код из письма',codeBtn:'Войти',codeBad:'Код неверный или устарел — проверь или запроси новый',wait:'Жду подтверждения…',spam:'Нет письма? Проверь «Спам» или отправь ещё раз через минуту.',again:'Отправить ещё раз',
limit:'Сейчас слишком много писем. Попробуй через час.',err:'Не получилось отправить письмо. Проверь интернет и попробуй ещё раз.',
in:'Вход выполнен ✓',acc:'Аккаунт',last:'Последняя синхронизация: {0}',now:'🔄 Синхронизировать',out:'Выйти',outOk:'Ты вышел. Данные остались на телефоне.',
done:'Синхронизировано ✓',merged:'Данные с другого устройства объединены ✓',cloudSave:'☁ Сохраняется в облаке',
okT:'✅ Вход подтверждён!',okS:'Вернись в приложение Xomacheck — оно само войдёт в аккаунт. Эту вкладку можно закрыть.',badT:'⚠ Ссылка не сработала',badS:'Ссылка устарела или уже использована. Открой приложение и запроси новую.'
},uz:{
card:'Bulut',off:"Ma'lumotlarni saqlang va istalgan telefonda oching",on:'Sinxronlandi',never:'hali sinxronlanmagan',
title:'☁ Bulut',why:"Email orqali kiring — xarajatlar, kartalar, maqsadlar va boshqalar bulutda saqlanadi. Telefonni almashtirsangiz yoki ikkinchisida ochsangiz ham hech narsa yo'qolmaydi.",
email:'Emailingiz',send:'📧 Kirish havolasini olish',bad:"Emailni tekshiring — xato bor shekilli",
sent:"Xat <b>{0}</b> ga yuborildi.<br>Xatdagi kodni pastga kiriting — yoki shu telefonda xatdagi havolani bosing.",codeL:'Xatdagi kod',codeBtn:'Kirish',codeBad:"Kod noto'g'ri yoki eskirgan — tekshiring yoki yangisini so'rang",wait:'Tasdiqlashni kutyapman…',spam:"Xat yo'qmi? «Spam» ni tekshiring yoki bir daqiqadan keyin qayta yuboring.",again:'Qayta yuborish',
limit:"Hozir xatlar juda ko'p. Bir soatdan keyin urinib ko'ring.",err:"Xatni yuborib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.",
in:'Kirildi ✓',acc:'Akkaunt',last:'Oxirgi sinxronlash: {0}',now:'🔄 Sinxronlash',out:'Chiqish',outOk:"Chiqdingiz. Ma'lumotlar telefonda qoldi.",
done:'Sinxronlandi ✓',merged:"Boshqa qurilmadagi ma'lumotlar birlashtirildi ✓",cloudSave:'☁ Bulutda saqlanadi',
okT:'✅ Kirish tasdiqlandi!',okS:"Xomacheck ilovasiga qayting — u akkauntga o'zi kiradi. Bu sahifani yopish mumkin.",badT:'⚠ Havola ishlamadi',badS:"Havola eskirgan yoki ishlatilgan. Ilovani ochib, yangisini so'rang."
},en:{
card:'Cloud',off:'Save your data and open it on any phone',on:'Synced',never:'not synced yet',
title:'☁ Cloud',why:'Sign in with email — expenses, cards, goals and everything else are stored in the cloud. Change phones or open it on a second one — nothing gets lost.',
email:'Your email',send:'📧 Get a sign-in link',bad:'Check the email — it looks wrong',
sent:'Email sent to <b>{0}</b>.<br>Enter the code from the email below — or tap the link in the email on this phone.',codeL:'Code from the email',codeBtn:'Sign in',codeBad:'Wrong or expired code — check it or request a new one',wait:'Waiting for confirmation…',spam:'No email? Check Spam or send again in a minute.',again:'Send again',
limit:'Too many emails right now. Try again in an hour.',err:'Could not send the email. Check your connection and try again.',
in:'Signed in ✓',acc:'Account',last:'Last sync: {0}',now:'🔄 Sync now',out:'Sign out',outOk:'Signed out. Your data stays on this phone.',
done:'Synced ✓',merged:'Data from another device merged ✓',cloudSave:'☁ Saved to the cloud',
okT:'✅ Sign-in confirmed!',okS:'Go back to the Xomacheck app — it will sign in by itself. You can close this tab.',badT:'⚠ The link did not work',badS:'The link has expired or was already used. Open the app and request a new one.'
}};
const clt=(k,...a)=>((CLT[L]||CLT.ru)[k]||CLT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const SBU=()=>((window.XOMA_CFG||{}).url||'').replace(/\/$/,''),SBK=()=>(window.XOMA_CFG||{}).key||'';
const jwtP=t=>{try{return JSON.parse(decodeURIComponent(escape(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return {}}};
let auth=null;try{auth=JSON.parse(localStorage.getItem('rashody.auth')||'null')}catch(e){}
const lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))}catch(e){}};
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
function setSess(t){const p=jwtP(t.access_token);auth={at:t.access_token,rt:t.refresh_token,exp:Date.now()+(+t.expires_in||3600)*1000,uid:p.sub,email:p.email||(t.user&&t.user.email)||''};lsSet('rashody.auth',auth)}
async function token(){if(!auth)return null;if(Date.now()<auth.exp-60000)return auth.at;
  try{const r=await fetch(SBU()+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SBK(),'Content-Type':'application/json'},body:JSON.stringify({refresh_token:auth.rt})});
    if(!r.ok){if(r.status>=400&&r.status<500){auth=null;lsSet('rashody.auth',null);renderCloud()}return null}setSess(await r.json());return auth.at}catch(e){return null}}
/* change tracking */
const bHash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return String(h)};
/* удалённые записи (id → время), чтобы синхронизация их не возвращала */
let DEL={};try{const o=JSON.parse(lsGet('rashody.del')||'{}');if(o&&typeof o==='object')DEL=o}catch(e){}
const delClean=o=>{const r={},old=Date.now()-400*864e5;if(o&&typeof o==='object')for(const k in o){const t=+o[k];if(typeof k==='string'&&k.length<=80&&isFinite(t)&&t>old)r[k]=t}return r};
const allIds=()=>{const s=new Set();for(const a of [items.filter(i=>!i.demo),incs,debts,cards,rec,goals])for(const x of a||[])if(x&&x.id)s.add(String(x.id));for(const k in bud)s.add('bud:'+k);return s};
let knownIds=null;
function trackDel(){const now=allIds();if(knownIds){const t=Date.now();for(const id of knownIds)if(!now.has(id))DEL[id]=t}for(const id of now)if(id in DEL)delete DEL[id];DEL=delClean(DEL);knownIds=now;lsSet('rashody.del',JSON.stringify(DEL))}
/* участники семейного бюджета (id → {n: имя, t: время}) — синхронизируются вместе с данными */
let famMembers={};try{const o=JSON.parse(lsGet('rashody.fmem')||'{}');if(o&&typeof o==='object')famMembers=o}catch(e){}
const famClean=o=>{const r={};if(o&&typeof o==='object')for(const k in o){const v=o[k];if(typeof k==='string'&&k.length<=40&&v&&typeof v==='object')r[k]={n:xStr0(v.n,30),t:+v.t||0}}return r};
const famMerge=(a,b)=>{const r={...a};for(const k in b)if(!r[k]||b[k].t>=r[k].t)r[k]=b[k];return r};
const xStr0=(v,n)=>(typeof v==='string'?v:'').slice(0,n);
const blob=()=>({items:items.filter(i=>!i.demo),incs,debts,cards,bud,rec,goals,del:DEL,members:famMembers});
const blobStr=()=>JSON.stringify(blob(),(k,v)=>k==='amt'?undefined:v);
let mod=+(lsGet('rashody.mod')||0),synced=+(lsGet('rashody.synced')||0),pushT=0,lastSync=+(lsGet('rashody.lsync')||0);
const _svC=saveLocal;saveLocal=function(){_svC();trackDel();const h=bHash(blobStr());if(h!==lsGet('rashody.bh')){lsSet('rashody.bh',h);mod=Date.now();lsSet('rashody.mod',String(mod));if(auth||skey()){clearTimeout(pushT);pushT=setTimeout(()=>syncNow(),1500)}}};
function applyBlob(d){items=d.items||[];incs=d.incs||[];debts=d.debts||[];cards=d.cards||[];bud=d.bud||{};rec=d.rec||[];goals=d.goals||[];demo=false;DEL=delClean({...DEL,...delClean(d.del)});{famMembers=famMerge(famMembers,famClean(d.members));lsSet('rashody.fmem',JSON.stringify(famMembers))}for(const id in DEL){if(id.startsWith('bud:'))delete bud[id.slice(4)]}const dl=a=>a.filter(x=>!(x&&x.id!=null&&String(x.id) in DEL));items=dl(items);incs=dl(incs);debts=dl(debts);cards=dl(cards);rec=dl(rec);goals=dl(goals);knownIds=allIds();lsSet('rashody.del',JSON.stringify(DEL));fxAll();_svC();lsSet('rashody.bh',bHash(blobStr()));render()}
function mergeArr(a,b){const m=new Map();for(const x of b||[])m.set(x.id,x);for(const x of a||[])m.set(x.id,x);return [...m.values()]}
function mergeBlob(loc,cl){return {items:mergeArr(loc.items,cl.items),incs:mergeArr(loc.incs,cl.incs),debts:mergeArr(loc.debts,cl.debts),cards:mergeArr(loc.cards,cl.cards),rec:mergeArr(loc.rec,cl.rec),goals:mergeArr(loc.goals,cl.goals),bud:{...(cl.bud||{}),...(loc.bud||{})},del:{...delClean(cl.del),...delClean(loc.del)},members:famMerge(famClean(cl.members),famClean(loc.members))}}
const hasData=d=>d&&((d.items||[]).length||(d.incs||[]).length||(d.cards||[]).length||(d.goals||[]).length);
let syncBusy=false;
async function push(t){const r=await fetch(SBU()+'/rest/v1/user_data',{method:'POST',headers:{apikey:SBK(),Authorization:'Bearer '+t,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:auth.uid,data:blob(),mod,updated_at:new Date().toISOString()})});return r.ok}
async function syncNow(manual){if(!auth||syncBusy)return;syncBusy=true;let msg='';
  try{const t=await token();if(!t)return;
    const r=await fetch(SBU()+'/rest/v1/user_data?select=data,mod',{headers:{apikey:SBK(),Authorization:'Bearer '+t}});if(!r.ok)return;
    const row=(await r.json())[0];const loc=blob();
    if(!row){if(!mod){mod=Date.now();lsSet('rashody.mod',String(mod))}if(await push(t))synced=mod}
    else{const cm=+row.mod||0,cd=row.data||{},lc=mod>synced,cc=cm>synced;
      if(!synced){if(!hasData(loc)){applyBlob(cd);mod=cm;synced=cm}else if(!hasData(cd)){if(await push(t))synced=mod}else{applyBlob(mergeBlob(loc,cd));mod=Date.now();if(await push(t)){synced=mod;msg=clt('merged')}}}
      else if(cc&&!lc){applyBlob(cd);mod=cm;synced=cm}
      else if(cc&&lc){applyBlob(mergeBlob(loc,cd));mod=Date.now();if(await push(t)){synced=mod;msg=clt('merged')}}
      else if(lc){if(await push(t))synced=mod}
      lsSet('rashody.mod',String(mod))}
    lsSet('rashody.synced',String(synced));lastSync=Date.now();lsSet('rashody.lsync',String(lastSync));
    if(msg)buddy(msg,'joy');else if(manual)buddy(clt('done'),'joy')}
  catch(e){}finally{syncBusy=false;renderCloud()}}
/* login via email link + handoff from Safari */
const rnd=()=>{const a=new Uint8Array(20);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')};
let pollT=0,pollUntil=+(lsGet('rashody.hu')||0);
async function sendLink(email){const n=rnd();lsSet('rashody.hn',n);lsSet('rashody.hemail',email);
  const red=location.origin+location.pathname+'?h='+n;
  const r=await fetch(SBU()+'/auth/v1/otp?redirect_to='+encodeURIComponent(red),{method:'POST',headers:{apikey:SBK(),'Content-Type':'application/json'},body:JSON.stringify({email,create_user:true})});
  if(r.status===429)return 'limit';return r.ok?'ok':'err'}
async function pollHandoff(){clearTimeout(pollT);const n=lsGet('rashody.hn');if(!n||auth||Date.now()>pollUntil)return;
  try{const r=await fetch(SBU()+'/rest/v1/rpc/handoff_pull',{method:'POST',headers:{apikey:SBK(),'Content-Type':'application/json'},body:JSON.stringify({p_nonce:n})});
    if(r.ok){const p=await r.json();if(p){setSess(JSON.parse(p));lsSet('rashody.hn',null);synced=0;lsSet('rashody.synced','0');buddy(clt('in'),'joy');renderCloud();if($('tscrim').classList.contains('on')&&$('cldbox'))openCloud();await syncNow();return}}}catch(e){}
  pollT=setTimeout(pollHandoff,3000)}
let cloudHTML; // экран облака — в 06-cloud-key.js
function openCloud(){openT(clt('title'),cloudHTML())}
function renderCloud(){const c=$('ccard');if(!c)return;const d=lastSync?new Date(lastSync):null;
  c.innerHTML='<span class="cic">☁</span><span class="ait"><b>'+clt('card')+'</b>'+(auth?esc(auth.email||'')+' · '+(d?clt('on')+' '+pad2(d.getHours())+':'+pad2(d.getMinutes()):clt('never')):clt('off'))+'</span><span aria-hidden="true">›</span>';
  c.classList.toggle('on',!!auth);setSync(auth?clt('cloudSave'):tr('Сохраняется на этом устройстве'))}
$('ccard').addEventListener('click',openCloud);
$('tbody').addEventListener('click',async e=>{const t=e.target;
  if(t.closest('#cldsend')||t.closest('#cldagain')){const em=(($('cl-email')&&$('cl-email').value)||lsGet('rashody.hemail')||'').trim().toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){if($('clerr'))$('clerr').textContent=clt('bad');else openCloud();return}
    const b=t.closest('button');b.disabled=true;let s='err';try{s=await sendLink(em)}catch(x){}b.disabled=false;
    if(s==='ok'){pollUntil=Date.now()+20*60000;lsSet('rashody.hu',String(pollUntil));openCloud();pollHandoff()}else{lsSet('rashody.hn',null);openCloud();$('clerr').textContent=clt(s==='limit'?'limit':'err')}return}
  if(t.closest('#cldcode')){const code=($('cl-code').value||'').replace(/\D/g,''),em=lsGet('rashody.hemail')||'';if(code.length<6){$('clerr').textContent=clt('codeBad');return}const b=t.closest('button');b.disabled=true;
    try{const r=await fetch(SBU()+'/auth/v1/verify',{method:'POST',headers:{apikey:SBK(),'Content-Type':'application/json'},body:JSON.stringify({type:'email',email:em,token:code})});
      if(r.ok){setSess(await r.json());lsSet('rashody.hn',null);synced=0;lsSet('rashody.synced','0');buddy(clt('in'),'joy');renderCloud();openCloud();await syncNow();return}}catch(x){}
    b.disabled=false;$('clerr').textContent=clt('codeBad');return}
  if(t.closest('#cldsync')){await syncNow(true);if($('cldbox'))openCloud();return}
  if(t.closest('#cldout')){const tk=auth&&auth.at;auth=null;lsSet('rashody.auth',null);synced=0;lsSet('rashody.synced','0');try{if(tk)fetch(SBU()+'/auth/v1/logout',{method:'POST',headers:{apikey:SBK(),Authorization:'Bearer '+tk}})}catch(x){}renderCloud();closeT();buddy(clt('outOk'),'joy')}});
/* page opened from the email link */
function handleAuthReturn(){const h=new URLSearchParams(location.hash.replace(/^#/,'')),q=new URLSearchParams(location.search),n=q.get('h');
  if(!h.get('access_token')&&!h.get('error')&&!h.get('error_code'))return false;history.replaceState(null,'',location.pathname);
  const show=(t,s)=>{const d=document.createElement('div');d.className='lock';d.innerHTML='<img src="avatar.webp" alt="" class="lav"><p class="pt" style="text-align:center">'+t+'</p><p class="ih" style="max-width:320px;text-align:center;font-size:16px">'+s+'</p>';document.body.appendChild(d)};
  if(!h.get('access_token')){show(clt('badT'),clt('badS'));return true}
  const tok={access_token:h.get('access_token'),refresh_token:h.get('refresh_token'),expires_in:h.get('expires_in')};
  if(n&&lsGet('rashody.hn')===n){setSess(tok);lsSet('rashody.hn',null);synced=0;lsSet('rashody.synced','0');setTimeout(()=>{buddy(clt('in'),'joy');syncNow()},800);return false}
  if(n){fetch(SBU()+'/rest/v1/auth_handoff',{method:'POST',headers:{apikey:SBK(),'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({nonce:n,payload:JSON.stringify(tok)})}).then(r=>show(r.ok?clt('okT'):clt('badT'),r.ok?clt('okS'):clt('badS'))).catch(()=>show(clt('badT'),clt('badS')));return true}
  setSess(tok);setTimeout(()=>{buddy(clt('in'),'joy');syncNow()},800);return false}
const authPage=handleAuthReturn();
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(auth||skey())syncNow();else if(lsGet('rashody.hn')&&Date.now()<pollUntil)pollHandoff()});
setInterval(()=>{if((auth||skey())&&!document.hidden)syncNow()},60000);
