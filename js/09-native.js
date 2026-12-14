/* Xomacheck · Приветствие и iOS-приложение: Face ID, уведомления, виджет, файлы */
/* ---------- 11. Приветствие + нативная iOS-версия (Face ID, уведомления, виджет, файлы, PDF) ---------- */
const CAPX=window.Capacitor,NATIVE=!!(CAPX&&CAPX.isNativePlatform&&CAPX.isNativePlatform()),PLG=(CAPX&&CAPX.Plugins)||{};
const OB={
ru:{skip:'Пропустить',next:'Дальше',start:'Начать',
 t1:'Деньги под контролем',d1:'Xomacheck считает траты и доходы, показывает, сколько осталось до конца месяца, и подсказывает, как дотянуть до зарплаты.',
 t2:'Быстро и наглядно',f1:'Трата за 3 секунды — частые суммы одной кнопкой',f2:'Прогноз до зарплаты и календарь трат',f3:'Красочные отчёты за месяц и год',f4:'Бюджеты, цели, долги и регулярные платежи',
 t3:'Ваши данные — только ваши',p1:'Всё хранится на этом телефоне',p2:'Облако — по желанию и с шифрованием',p3:'PIN-код и вход по Face ID',pol:'Политика конфиденциальности',
 nT:'🔔 Напоминания',nDaily:'Напоминать записать траты',nTime:'Во сколько',nRec:'За день до регулярного платежа',nBud:'Когда деньги на месяц закончились',nSave:'Сохранить',nOk:'Напоминания включены ✓',nOff:'Напоминания выключены',nDenied:'Уведомления запрещены. Разреши их: Настройки → Xomacheck → Уведомления.',
 nDailyB:'Запиши траты за сегодня — это 10 секунд 💸',nRecT:'Завтра регулярный платёж',nRecB:'{0}: {1}',nBudT:'Деньги на месяц закончились',nBudB:'Траты превысили доход на {0}. Загляни в «Анализ».',
 wLeft:'Осталось',wDay:'в день',wSpent:'Потрачено',wEmpty:'Открой Xomacheck',t_ntf:'Напоминания'},
uz:{skip:"O'tkazib yuborish",next:'Keyingi',start:'Boshlash',
 t1:'Pul nazorat ostida',d1:'Xomacheck xarajat va daromadlarni hisoblaydi, oy oxirigacha qancha qolganini ko‘rsatadi va maoshgacha qanday yetkazishni maslahat beradi.',
 t2:'Tez va tushunarli',f1:'Xarajat 3 soniyada — tez-tez summalar bir tugmada',f2:'Maoshgacha prognoz va xarajatlar kalendari',f3:'Oy va yil uchun rangli hisobotlar',f4:'Byudjetlar, maqsadlar, qarzlar va doimiy to‘lovlar',
 t3:'Ma’lumotlaringiz — faqat sizniki',p1:'Hammasi shu telefonda saqlanadi',p2:'Bulut — xohishga ko‘ra va shifrlangan',p3:'PIN-kod va Face ID bilan kirish',pol:'Maxfiylik siyosati',
 nT:'🔔 Eslatmalar',nDaily:'Xarajatlarni yozishni eslatish',nTime:'Soat nechada',nRec:'Doimiy to‘lovdan bir kun oldin',nBud:'Oylik pul tugaganda',nSave:'Saqlash',nOk:'Eslatmalar yoqildi ✓',nOff:'Eslatmalar o‘chirildi',nDenied:'Bildirishnomalar taqiqlangan. Ruxsat bering: Sozlamalar → Xomacheck → Bildirishnomalar.',
 nDailyB:'Bugungi xarajatlarni yozing — 10 soniya 💸',nRecT:'Ertaga doimiy to‘lov',nRecB:'{0}: {1}',nBudT:'Oylik pul tugadi',nBudB:'Xarajatlar daromaddan {0} ga oshdi. «Tahlil»ga qarang.',
 wLeft:'Qoldi',wDay:'kuniga',wSpent:'Sarflandi',wEmpty:'Xomacheck’ni oching',t_ntf:'Eslatmalar'},
en:{skip:'Skip',next:'Next',start:'Get started',
 t1:'Money under control',d1:'Xomacheck tracks expenses and income, shows how much is left until the end of the month and helps you make it to payday.',
 t2:'Fast and clear',f1:'Add an expense in 3 seconds — frequent amounts in one tap',f2:'Payday forecast and spending calendar',f3:'Colorful monthly and yearly reports',f4:'Budgets, goals, debts and recurring payments',
 t3:'Your data stays yours',p1:'Everything is stored on this phone',p2:'Cloud is optional and encrypted',p3:'PIN and Face ID unlock',pol:'Privacy policy',
 nT:'🔔 Reminders',nDaily:'Remind me to log expenses',nTime:'At',nRec:'A day before a recurring payment',nBud:'When the month’s money runs out',nSave:'Save',nOk:'Reminders are on ✓',nOff:'Reminders are off',nDenied:'Notifications are blocked. Allow them in Settings → Xomacheck → Notifications.',
 nDailyB:'Log today’s expenses — it takes 10 seconds 💸',nRecT:'Recurring payment tomorrow',nRecB:'{0}: {1}',nBudT:'This month’s money ran out',nBudB:'Expenses exceed income by {0}. Check Insights.',
 wLeft:'Left',wDay:'a day',wSpent:'Spent',wEmpty:'Open Xomacheck',t_ntf:'Reminders'}};
const ob=(k,...a)=>{const v=(OB[L]||OB.ru)[k]??OB.ru[k];return typeof v==='string'?v.replace(/\{(\d)\}/g,(_,i)=>a[i]):v};

/* --- экран приветствия при первом запуске --- */
const needOnb=()=>!lsG('rashody.onb')&&!items.some(i=>!i.demo)&&!incs.length;
if(!needOnb())lsS('rashody.onb','1');
function showOnb(done){
  const slides=[
    '<div class="obart"><img src="icon-512.png" alt="" width="132" height="132"></div><h2>'+ob('t1')+'</h2><p>'+ob('d1')+'</p>',
    '<h2>'+ob('t2')+'</h2><ul class="obl"><li><b>⚡</b>'+ob('f1')+'</li><li><b>📈</b>'+ob('f2')+'</li><li><b>🚀</b>'+ob('f3')+'</li><li><b>🎯</b>'+ob('f4')+'</li></ul>',
    '<h2>'+ob('t3')+'</h2><ul class="obl"><li><b>📱</b>'+ob('p1')+'</li><li><b>🔐</b>'+ob('p2')+'</li><li><b>🙂</b>'+ob('p3')+'</li></ul><a class="obpol" href="privacy.html?lang='+L+'">'+ob('pol')+'</a>'];
  document.body.insertAdjacentHTML('beforeend','<div class="onb" id="onb" data-nt role="dialog" aria-modal="true"><button type="button" class="obskip" id="obskip">'+ob('skip')+'</button><div class="obtrack" id="obtrack">'+slides.map(s=>'<section class="obs">'+s+'</section>').join('')+'</div><div class="obnav"><div class="obdots" id="obdots">'+slides.map((_,i)=>'<i'+(i?'':' class="on"')+'></i>').join('')+'</div><button type="button" class="obgo" id="obgo">'+ob('next')+'</button></div></div>');
  let i=0;const trk=$('obtrack'),n=slides.length;
  const go=k=>{i=Math.max(0,Math.min(n-1,k));trk.scrollTo({left:i*trk.clientWidth,behavior:'smooth'});upd()};
  const upd=()=>{[...$('obdots').children].forEach((d,k)=>d.classList.toggle('on',k===i));$('obgo').textContent=i===n-1?ob('start'):ob('next')};
  const end=()=>{lsS('rashody.onb','1');const o=$('onb');o.classList.add('out');setTimeout(()=>{o.remove();done&&done()},280)};
  trk.addEventListener('scroll',()=>{const k=Math.round(trk.scrollLeft/trk.clientWidth);if(k!==i){i=k;upd()}},{passive:true});
  $('obgo').addEventListener('click',()=>i<n-1?go(i+1):end());$('obskip').addEventListener('click',end)}
const _oOI=openInc;openInc=function(...a){if(LANG_SET&&needOnb()&&!$('onb')){showOnb(()=>_oOI(...a));return}return _oOI(...a)};

/* --- PDF без окна печати: отчёт превращается в один лист PDF с картинкой --- */
async function svgCanvas(r){const img=new Image(),url=URL.createObjectURL(new Blob([r.svg],{type:'image/svg+xml'}));
  try{await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});const c=document.createElement('canvas');c.width=r.w;c.height=r.h;c.getContext('2d').drawImage(img,0,0,r.w,r.h);return c}finally{URL.revokeObjectURL(url)}}
svgToPng=async function(r){const c=await svgCanvas(r);return new Promise(ok=>c.toBlob(ok,'image/png'))};
async function svgToPdf(r){const c=await svgCanvas(r),jb=new Uint8Array(await (await new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))).arrayBuffer());
  const W=(r.w*.75).toFixed(2),H=(r.h*.75).toFixed(2),enc=new TextEncoder(),parts=[],offs=[];let len=0;
  const put=x=>{const u=typeof x==='string'?enc.encode(x):x;parts.push(u);len+=u.length};const obj=(n,body)=>{offs[n]=len;put(n+' 0 obj\n');body();put('\nendobj\n')};
  const cs='q '+W+' 0 0 '+H+' 0 0 cm /Im0 Do Q';
  put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1,()=>put('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2,()=>put('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));
  obj(3,()=>put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>'));
  obj(4,()=>{put('<< /Type /XObject /Subtype /Image /Width '+r.w+' /Height '+r.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jb.length+' >>\nstream\n');put(jb);put('\nendstream')});
  obj(5,()=>put('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream'));
  const x=len;put('xref\n0 6\n0000000000 65535 f \n'+offs.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'})}
{const b=$('rppdf'),nb=b.cloneNode(true);b.replaceWith(nb);nb.addEventListener('click',async()=>{try{const p=await svgToPdf(rpS.cur);await shareBlob(p,rpName('pdf'))}catch(e){$('rph').textContent='⚠️ PDF'}})}

/* --- сводка месяца: для виджета и уведомления о перерасходе --- */
function monthSum(){const now=new Date(),y=now.getFullYear(),m=now.getMonth(),inc=monOf(incs,y,m).reduce((a,i)=>a+i.amt,0),spent=monOf(own(),y,m).reduce((a,i)=>a+i.amt,0),
  planned=debts.reduce((a,x)=>a+planFor(x,y*12+m),0),left=inc-spent-planned,days=new Date(y,m+1,0).getDate()-now.getDate()+1;
  return {y,m,inc,spent,planned,left,days,perDay:left>0?left/days:0}}

if(NATIVE){
  /* файлы: сохранение и «Поделиться» через системное меню iOS */
  const toB64=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.readAsDataURL(b)});
  shareBlob=async function(blob,name){try{const w=await PLG.Filesystem.writeFile({path:name,data:await toB64(blob),directory:'CACHE'});await PLG.Share.share({title:name,files:[w.uri]})}catch(e){}};
  saveFile=async function(name,text,type){return shareBlob(new Blob([text],{type}),name)};
  /* Face ID через системный плагин (WebAuthn в приложении недоступен) */
  const BA=PLG.BiometricAuth;
  bioOK=async()=>{try{return !!(BA&&(await BA.checkBiometry()).isAvailable)}catch(e){return false}};
  bioOn=async function(){await BA.authenticate({reason:xt('bioBtn'),allowDeviceCredential:false});lsS('rashody.bio','native')};
  bioUnlock=async function(){try{await BA.authenticate({reason:xt('bioBtn'),allowDeviceCredential:false});return true}catch(e){return false}};
  const _nLN=lockNow;lockNow=function(){_nLN();if(lsG('rashody.bio')&&!$('lock').hidden)setTimeout(()=>{const b=$('biob');if(b)b.click()},450)};
  /* статус-бар под тему */
  const sb=()=>{try{PLG.StatusBar&&PLG.StatusBar.setStyle({style:document.documentElement.dataset.theme==='light'?'LIGHT':'DARK'})}catch(e){}};
  const _nAT=xApplyTheme;xApplyTheme=function(){_nAT();sb()};sb();
  document.documentElement.classList.add('native');
}

/* --- напоминания (только в iOS-приложении) --- */
const ntfGet=()=>{try{return {daily:true,time:'21:00',rec:true,bud:true,on:false,...JSON.parse(lsG('rashody.ntf')||'{}')}}catch(e){return {daily:true,time:'21:00',rec:true,bud:true,on:false}}};
async function ntfSchedule(){const LN=PLG.LocalNotifications;if(!NATIVE||!LN)return;const s=ntfGet();
  try{const p=await LN.getPending();if(p.notifications.length)await LN.cancel({notifications:p.notifications.map(n=>({id:n.id}))})}catch(e){}
  if(!s.on)return;const now=new Date(),[hh,mm]=(s.time||'21:00').split(':').map(Number),today=ymd(now),logged=items.some(i=>!i.demo&&i.date===today),list=[];
  if(s.daily)for(let k=0;k<7;k++){const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k,hh||0,mm||0);if(at<=now||(k===0&&logged))continue;list.push({id:100+k,title:'Xomacheck',body:ob('nDailyB'),schedule:{at,allowWhileIdle:true}})}
  if(s.rec)rec.forEach((r,ix)=>{for(let k=1;k<=40;k++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k),dim=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
    if(d.getDate()===Math.min(r.day,dim)&&mIdx(d)>r.last){const at=new Date(d.getFullYear(),d.getMonth(),d.getDate()-1,10,0);if(at>now)list.push({id:200+ix,title:ob('nRecT'),body:ob('nRecB',r.name||'',rub(r.amt)),schedule:{at,allowWhileIdle:true}});break}}});
  if(list.length)try{await LN.schedule({notifications:list.slice(0,60)})}catch(e){}}
function ntfBudget(){const s=ntfGet(),LN=PLG.LocalNotifications;if(!NATIVE||!LN||!s.on||!s.bud)return;const ms=monthSum(),key=ms.y+'-'+ms.m;
  if(ms.inc>0&&ms.left<0&&lsG('rashody.ntfbud')!==key){lsS('rashody.ntfbud',key);LN.schedule({notifications:[{id:300,title:ob('nBudT'),body:ob('nBudB',R(-ms.left)),schedule:{at:new Date(Date.now()+1500)}}]}).catch(()=>{})}}
function openNtf(){const s=ntfGet(),fr=!lsG('rashody.ntf');if(fr)s.on=true;const chk=(id,on,l)=>'<label class="ntrow"><span>'+l+'</span><input type="checkbox" id="'+id+'"'+(on?' checked':'')+'></label>';
  openT(ob('nT'),chk('nt-d',s.on&&s.daily,ob('nDaily'))+'<label class="ntrow"><span>'+ob('nTime')+'</span><input type="time" id="nt-t" value="'+esc(s.time)+'"></label>'+chk('nt-r',s.on&&s.rec,ob('nRec'))+chk('nt-b',s.on&&s.bud,ob('nBud'))+
    '<button type="button" class="btn" id="nt-s" style="width:100%;margin-top:16px">'+ob('nSave')+'</button><p class="ih" id="nt-m"></p>')}
$('tbody').addEventListener('click',async e=>{if(!e.target.closest('#nt-s'))return;const LN=PLG.LocalNotifications,d=$('nt-d').checked,r=$('nt-r').checked,b=$('nt-b').checked,on=d||r||b;
  if(on&&LN){try{let p=await LN.checkPermissions();if(p.display!=='granted')p=await LN.requestPermissions();if(p.display!=='granted'){$('nt-m').textContent=ob('nDenied');return}}catch(x){}}
  lsS('rashody.ntf',JSON.stringify({on,daily:d,rec:r,bud:b,time:$('nt-t').value||'21:00'}));await ntfSchedule();closeT();buddy(on?ob('nOk'):ob('nOff'),'joy')});
if(NATIVE){$('tools').insertAdjacentHTML('beforeend','<button type="button" class="tool" data-ntool="ntf"><b>🔔</b><span>'+ob('t_ntf')+'</span></button>');
  $('tools').addEventListener('click',e=>{if(e.target.closest('[data-ntool="ntf"]'))openNtf()})}

/* --- виджет на экране «Домой» --- */
let wLast='',wT=0,nT=0;
function widgetPush(){if(!NATIVE||!PLG.WidgetBridge)return;const ms=monthSum();
  const d={left:R(ms.left),perDay:R(ms.perDay),spent:R(ms.spent),month:MON[ms.m],pct:ms.inc>0?Math.max(0,(ms.spent+ms.planned)/ms.inc):0,ok:ms.left>=0,lLeft:ob('wLeft'),lPerDay:ob('wDay'),lSpent:ob('wSpent'),empty:ob('wEmpty')},j=JSON.stringify(d);
  if(j===wLast)return;wLast=j;PLG.WidgetBridge.set({json:j}).catch(()=>{})}
if(NATIVE){const _nR=render;render=function(){_nR();clearTimeout(wT);wT=setTimeout(()=>{widgetPush();ntfBudget()},700);clearTimeout(nT);nT=setTimeout(ntfSchedule,3000)}}
