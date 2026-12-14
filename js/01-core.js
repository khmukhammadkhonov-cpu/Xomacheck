/* Xomacheck · Ядро: язык, данные, главный экран, форма трат, доходы, долги, отзывы */
const LANG_SET=(()=>{try{return localStorage.getItem('rashody.lang')}catch(e){return null}})();
const L=['ru','uz','en'].includes(LANG_SET)?LANG_SET:'ru';
const I18N={uz:{"Трата":"Xarajat","Расходы":"Xarajatlar","Предыдущий месяц":"Oldingi oy","Следующий месяц":"Keyingi oy","Потрачено за месяц":"Oy davomida sarflandi","Валюта":"Valyuta","Язык":"Til","Доход: ":"Daromad: ","Доходы за ":"Daromadlar: ","Доход · ":"Daromad · ","Доход":"Daromad","💬 Оставить отзыв":"💬 Fikr qoldirish","Расскажите, что нравится и что улучшить":"Nima yoqdi va nimani yaxshilash kerakligini yozing","Сохраняется на этом устройстве":"Ushbu qurilmada saqlanadi","Добавить трату":"Xarajat qo'shish","Новая трата":"Yangi xarajat","Изменить трату":"Xarajatni tahrirlash","Закрыть":"Yopish","Сумма платежа":"To'lov summasi","Общая сумма":"Umumiy summa","Сумма":"Summa","Категория":"Kategoriya","Заметка":"Izoh","Например, Пятёрочка":"Masalan, Korzinka","Например, аванс":"Masalan, avans","Например, кредит за телефон":"Masalan, telefon uchun kredit","Дата":"Sana","Удалить доход":"Daromadni o'chirish","Точно удалить?":"Rostdan o'chirilsinmi?","Удалить":"O'chirish","Добавить доход":"Daromad qo'shish","Добавить долг":"Qarz qo'shish","Добавить":"Qo'shish","Ваш доход за месяц":"Oylik daromadingiz","Вид дохода":"Daromad turi","Долги: ":"Qarzlar: ","Долги":"Qarzlar","Новый долг":"Yangi qarz","Кому или за что":"Kimga yoki nima uchun","Вернуть до ":"Qaytarish muddati: ","Вернуть до":"Qaytarish muddati","Вернуть":"Qaytarish","Возвращать по месяцам":"Oyma-oy qaytarish","Ваш отзыв":"Fikringiz","Оценка":"Baho","Имя (необязательно)":"Ism (ixtiyoriy)","Как к вам обращаться":"Sizga qanday murojaat qilaylik","Комментарий":"Izoh","Что нравится, что добавить или исправить?":"Nima yoqdi, nimani qo'shish yoki tuzatish kerak?","Отправить":"Yuborish","Удалено":"O'chirildi","Продукты":"Oziq-ovqat","Кафе":"Kafe","Транспорт":"Transport","Дом":"Uy","Покупки":"Xaridlar","Здоровье":"Salomatlik","Развлечения":"Ko'ngilochar","Связь":"Aloqa","Другое":"Boshqa","Зарплата":"Maosh","Подработка":"Qo'shimcha ish","Январь":"Yanvar","Февраль":"Fevral","Март":"Mart","Апрель":"Aprel","Май":"May","Июнь":"Iyun","Июль":"Iyul","Август":"Avgust","Сентябрь":"Sentabr","Октябрь":"Oktabr","Ноябрь":"Noyabr","Декабрь":"Dekabr","января":"yanvar","февраля":"fevral","марта":"mart","апреля":"aprel","мая":"may","июня":"iyun","июля":"iyul","августа":"avgust","сентября":"sentabr","октября":"oktabr","ноября":"noyabr","декабря":"dekabr","воскресенье":"yakshanba","понедельник":"dushanba","вторник":"seshanba","среда":"chorshanba","четверг":"payshanba","пятница":"juma","суббота":"shanba","Рубль":"Rubl","Доллар":"Dollar","Евро":"Yevro","Тенге":"Tenge","Я слежу за бюджетом 👀":"Byudjetni kuzatyapman 👀","Не трать всё сразу 😉":"Hammasini birdan sarflama 😉","Копим на мечту!":"Orzu uchun yig'amiz!","Ты молодец 💪":"Barakalla 💪","Записывай каждую трату":"Har bir xarajatni yozib bor","Деньги любят счёт":"Pul hisobni yaxshi ko'radi","не указан":"ko'rsatilmagan","Впишите доход за этот месяц":"Shu oy daromadini kiriting","Осталось ":"Qoldi: ","Перерасход! 😭":"Ortiqcha sarf! 😭","Перерасход ":"Ortiqcha sarf: "," в день":" kuniga"," · с учётом долгов":" · qarzlar hisobida","Сегодня":"Bugun","Вчера":"Kecha","В этом месяце трат нет.":"Bu oyda xarajat yo'q.","Нажми «−», чтобы добавить трату.":"Xarajat qo'shish uchun «−» ni bosing.","Запланировано":"Rejalashtirilgan","Долг: ":"Qarz: ","Платёж по долгу · ещё не внесён":"Qarz to'lovi · hali to'lanmagan","Сохранить":"Saqlash","Не удалось сохранить в облако, данные остались на устройстве":"Bulutga saqlab bo'lmadi, ma'lumotlar qurilmada qoldi","Введи сумму больше нуля":"Noldan katta summa kiriting","Исправил ✍️":"Tuzatdim ✍️","Минус долг! 🔥":"Qarz kamaydi! 🔥","Минус ":"Minus ","Трата удалена":"Xarajat o'chirildi","Ура, доход! 🤑":"Hurra, daromad! 🤑","Нажми, чтобы добавить долг":"Qarz qo'shish uchun bosing","Есть просроченный долг":"Muddati o'tgan qarz bor","В этом месяце вернуть ":"Bu oy qaytarish kerak: ","В этом месяце всё внесено":"Bu oy hammasi to'langan","Все долги закрыты":"Barcha qarzlar yopilgan","Долг закрыт":"Qarz yopilgan","Просрочен, срок был ":"Muddati o'tgan, muddat: "," в месяц, осталось ":" oyiga, qoldi: "," мес.":" oy","В этом месяце внесено ":"Bu oy to'landi: "," из 5":" / 5"," из ":" / ","Возвращено ":"Qaytarildi: ","Внести":"To'lash","Долгов пока нет.":"Hozircha qarz yo'q.","Напиши, кому или за что долг":"Qarz kimga yoki nima uchunligini yozing","Введи сумму долга больше нуля":"Qarz summasini noldan katta kiriting","Выбери дату, до которой нужно вернуть":"Qaytarish sanasini tanlang","Платёж записан в траты":"To'lov xarajatlarga yozildi","Поставьте оценку или напишите пару слов":"Baho qo'ying yoki bir-ikki so'z yozing","Отзывы скоро заработают 🙏":"Fikrlar tez orada ishlaydi 🙏","Отправляю…":"Yuborilmoqda…","Спасибо за отзыв! 💚":"Fikringiz uchun rahmat! 💚","Отзыв отправлен":"Fikr yuborildi","Не получилось отправить. Проверьте интернет и попробуйте ещё раз.":"Yuborib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.","Привет! 👋":"Salom! 👋","Учёт расходов":"Xarajatlar hisobi"},en:{"Трата":"Expense","Расходы":"Expenses","Предыдущий месяц":"Previous month","Следующий месяц":"Next month","Потрачено за месяц":"Spent this month","Валюта":"Currency","Язык":"Language","Доход: ":"Income: ","Доходы за ":"Income for ","Доход · ":"Income · ","Доход":"Income","💬 Оставить отзыв":"💬 Leave feedback","Расскажите, что нравится и что улучшить":"Tell us what you like and what to improve","Сохраняется на этом устройстве":"Saved on this device","Добавить трату":"Add expense","Новая трата":"New expense","Изменить трату":"Edit expense","Закрыть":"Close","Сумма платежа":"Payment amount","Общая сумма":"Total amount","Сумма":"Amount","Категория":"Category","Заметка":"Note","Например, Пятёрочка":"e.g. Supermarket","Например, аванс":"e.g. advance","Например, кредит за телефон":"e.g. phone loan","Дата":"Date","Удалить доход":"Delete income","Точно удалить?":"Delete for sure?","Удалить":"Delete","Добавить доход":"Add income","Добавить долг":"Add debt","Добавить":"Add","Ваш доход за месяц":"Your monthly income","Вид дохода":"Income type","Долги: ":"Debts: ","Долги":"Debts","Новый долг":"New debt","Кому или за что":"To whom or for what","Вернуть до ":"Repay by ","Вернуть до":"Repay by","Вернуть":"Undo","Возвращать по месяцам":"Repay monthly","Ваш отзыв":"Your feedback","Оценка":"Rating","Имя (необязательно)":"Name (optional)","Как к вам обращаться":"What should we call you","Комментарий":"Comment","Что нравится, что добавить или исправить?":"What do you like, what should we add or fix?","Отправить":"Send","Удалено":"Deleted","Продукты":"Groceries","Кафе":"Cafe","Транспорт":"Transport","Дом":"Home","Покупки":"Shopping","Здоровье":"Health","Развлечения":"Fun","Связь":"Phone","Другое":"Other","Зарплата":"Salary","Подработка":"Side job","Январь":"January","Февраль":"February","Март":"March","Апрель":"April","Май":"May","Июнь":"June","Июль":"July","Август":"August","Сентябрь":"September","Октябрь":"October","Ноябрь":"November","Декабрь":"December","января":"January","февраля":"February","марта":"March","апреля":"April","мая":"May","июня":"June","июля":"July","августа":"August","сентября":"September","октября":"October","ноября":"November","декабря":"December","воскресенье":"Sunday","понедельник":"Monday","вторник":"Tuesday","среда":"Wednesday","четверг":"Thursday","пятница":"Friday","суббота":"Saturday","Рубль":"Ruble","Доллар":"Dollar","Евро":"Euro","Тенге":"Tenge","Я слежу за бюджетом 👀":"I'm watching the budget 👀","Не трать всё сразу 😉":"Don't spend it all at once 😉","Копим на мечту!":"Saving for a dream!","Ты молодец 💪":"You're doing great 💪","Записывай каждую трату":"Track every expense","Деньги любят счёт":"Money loves counting","не указан":"not set","Впишите доход за этот месяц":"Enter this month's income","Осталось ":"Left: ","Перерасход! 😭":"Over budget! 😭","Перерасход ":"Over by "," в день":" per day"," · с учётом долгов":" · incl. debts","Сегодня":"Today","Вчера":"Yesterday","В этом месяце трат нет.":"No expenses this month.","Нажми «−», чтобы добавить трату.":"Tap «−» to add an expense.","Запланировано":"Planned","Долг: ":"Debt: ","Платёж по долгу · ещё не внесён":"Debt payment · not paid yet","Сохранить":"Save","Не удалось сохранить в облако, данные остались на устройстве":"Couldn't save to the cloud, data stays on this device","Введи сумму больше нуля":"Enter an amount above zero","Исправил ✍️":"Fixed ✍️","Минус долг! 🔥":"Debt down! 🔥","Минус ":"Minus ","Трата удалена":"Expense deleted","Ура, доход! 🤑":"Yay, income! 🤑","Нажми, чтобы добавить долг":"Tap to add a debt","Есть просроченный долг":"You have an overdue debt","В этом месяце вернуть ":"Due this month: ","В этом месяце всё внесено":"All paid this month","Все долги закрыты":"All debts closed","Долг закрыт":"Debt closed","Просрочен, срок был ":"Overdue, was due "," в месяц, осталось ":" per month, "," мес.":" mo. left","В этом месяце внесено ":"Paid this month: "," из 5":" of 5"," из ":" of ","Возвращено ":"Repaid: ","Внести":"Pay","Долгов пока нет.":"No debts yet.","Напиши, кому или за что долг":"Write who or what the debt is for","Введи сумму долга больше нуля":"Enter a debt amount above zero","Выбери дату, до которой нужно вернуть":"Pick the repayment date","Платёж записан в траты":"Payment added to expenses","Поставьте оценку или напишите пару слов":"Give a rating or write a few words","Отзывы скоро заработают 🙏":"Feedback is coming soon 🙏","Отправляю…":"Sending…","Спасибо за отзыв! 💚":"Thanks for the feedback! 💚","Отзыв отправлен":"Feedback sent","Не получилось отправить. Проверьте интернет и попробуйте ещё раз.":"Couldn't send. Check your connection and try again.","Привет! 👋":"Hi! 👋","Учёт расходов":"Expense tracker"}};
const TRK=I18N[L]?Object.keys(I18N[L]).sort((a,b)=>b.length-a.length):[],TRC=new Map();
function tr(s){if(!TRK.length||!s)return s;if(TRC.has(s))return TRC.get(s);let o=s;for(const k of TRK)if(o.indexOf(k)>=0)o=o.split(k).join(I18N[L][k]);TRC.set(s,o);return o}
(function i18nDom(){if(!TRK.length)return;document.documentElement.lang=L;document.title=tr(document.title);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.parentElement.closest('script,style,[data-nt]'))continue;if(/[А-Яа-яЁё]/.test(n.nodeValue))n.nodeValue=tr(n.nodeValue)}document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e=>{if(e.closest('[data-nt]'))return;for(const a of ['placeholder','aria-label','title']){const v=e.getAttribute(a);if(v&&/[А-Яа-яЁё]/.test(v))e.setAttribute(a,tr(v))}})})();
const CATS=[
  {id:'food',n:tr('Продукты'),c:'#2f9e5b'},
  {id:'cafe',n:tr('Кафе'),c:'#e0803a'},
  {id:'trans',n:tr('Транспорт'),c:'#2f6fd6'},
  {id:'home',n:tr('Дом'),c:'#8a5cd1'},
  {id:'shop',n:tr('Покупки'),c:'#d6457a'},
  {id:'health',n:tr('Здоровье'),c:'#1aa3a3'},
  {id:'fun',n:tr('Развлечения'),c:'#c9a215'},
  {id:'phone',n:tr('Связь'),c:'#6b7c93'},
  {id:'debt',n:tr('Долги'),c:'#b5483b'},
  {id:'other',n:tr('Другое'),c:'#8b8f8e'}];
const CAT=Object.fromEntries(CATS.map(c=>[c.id,c]));
const ITYPES=[{id:'salary',n:tr('Зарплата'),c:'#2f9e5b'},{id:'side',n:tr('Подработка'),c:'#e0803a'},{id:'other',n:tr('Другое'),c:'#2f6fd6'}];
const IT=Object.fromEntries(ITYPES.map(c=>[c.id,c]));
let selIT='salary';
const MON=[tr('Январь'),tr('Февраль'),tr('Март'),tr('Апрель'),tr('Май'),tr('Июнь'),tr('Июль'),tr('Август'),tr('Сентябрь'),tr('Октябрь'),tr('Ноябрь'),tr('Декабрь')];
const MONG=[tr('января'),tr('февраля'),tr('марта'),tr('апреля'),tr('мая'),tr('июня'),tr('июля'),tr('августа'),tr('сентября'),tr('октября'),tr('ноября'),tr('декабря')];
const WD=[tr('воскресенье'),tr('понедельник'),tr('вторник'),tr('среда'),tr('четверг'),tr('пятница'),tr('суббота')];
const LS='rashody.v2';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
const CUR={UZS:{n:({uz:"So'm",en:'Sum'}[L]||'Сум'),s:({uz:"so'm",en:'sum'}[L]||'сум')},RUB:{n:tr('Рубль'),s:'₽'},USD:{n:tr('Доллар'),s:'$',pre:1},EUR:{n:tr('Евро'),s:'€'},KZT:{n:tr('Тенге'),s:'₸'}};
let ccy='RUB';try{const c=localStorage.getItem('rashody.cur');if(CUR[c])ccy=c}catch(e){}
const RDEF={USD:1,UZS:12200,RUB:82.6,EUR:0.93,KZT:470};
let RATES={...RDEF},RT=0,RSRC='';try{const r=JSON.parse(localStorage.getItem('rashody.rates')||'null');if(r&&r.r){RATES={...RDEF,...r.r};RT=r.t||0;RSRC=r.s||''}}catch(e){}
const conv=(v,f,t)=>(!f||!t||f===t||!RATES[f]||!RATES[t])?v:v/RATES[f]*RATES[t];
function fx(o){if(!o)return;if(o.oa==null){o.oa=o.amt;o.oc=ccy}o.amt=o.oc===ccy?o.oa:Math.round(conv(o.oa,o.oc,ccy)*100)/100}
function fxNew(o){o.oa=o.amt;o.oc=ccy;return o}
let cards=[];try{cards=JSON.parse(localStorage.getItem('rashody.cards')||'[]')||[]}catch(e){}
function fxAll(){for(const c of cards)fx(c);for(const i of items)fx(i);for(const i of incs)fx(i);for(const x of debts){fx(x);for(const p of x.pays||[])fx(p)}}
const rateTxt=()=>{const u=ccy==='USD'?'UZS':ccy;return '1 $ = '+(CUR[u].pre?CUR[u].s+nf.format(Math.round(RATES[u]*100)/100):nf.format(Math.round(RATES[u]*100)/100)+' '+CUR[u].s)};
/* Курсы: сначала ЦБ Узбекистана (cbu.uz), если не вышло — международный сервис. RATES — сколько единиц валюты за 1 доллар */
const CBU_URL='https://cbu.uz/uz/arkhiv-kursov-valyut/json/';
function cbuParse(a){if(!Array.isArray(a))return null;const m={};for(const x of a)if(x&&x.Ccy){const v=parseFloat(String(x.Rate).replace(',','.'))/(parseFloat(x.Nominal)||1);if(v>0)m[x.Ccy]=v}
  if(!(m.USD>0))return null;const n={UZS:m.USD};for(const k of ['RUB','EUR','KZT'])if(m[k]>0)n[k]=m.USD/m[k];return n}
const tmo=ms=>{try{return AbortSignal.timeout(ms)}catch(e){return undefined}};
async function cbuFetch(){
  try{const C=window.Capacitor,H=C&&C.Plugins&&C.Plugins.CapacitorHttp;if(H&&C.isNativePlatform&&C.isNativePlatform()){const r=await H.get({url:CBU_URL});const n=cbuParse(typeof r.data==='string'?JSON.parse(r.data):r.data);if(n)return n}}catch(e){}  // iOS-приложение: без ограничений браузера
  try{const r=await fetch(CBU_URL,{cache:'no-store',signal:tmo(8000)});if(r.ok){const n=cbuParse(await r.json());if(n)return n}}catch(e){}  // напрямую с сайта ЦБ
  try{const C=window.XOMA_CFG||{};if(C.url&&C.key){const r=await fetch(C.url.replace(/\/$/,'')+'/rest/v1/rpc/cbu_rates',{method:'POST',headers:sbH(),body:'{}',signal:tmo(8000)});if(r.ok){const n=cbuParse(await r.json());if(n)return n}}}catch(e){}  // через свой Supabase (supabase/rates.sql)
  return null}
async function loadRates(force){try{if(!force&&Date.now()-RT<6*36e5&&new Date(RT).toDateString()===new Date().toDateString())return;
  let n=await cbuFetch(),src='cbu';
  if(!n){src='intl';const r=await fetch('https://open.er-api.com/v6/latest/USD',{cache:'no-store',signal:tmo(8000)});if(!r.ok)return;const j=await r.json();if(!j||!j.rates)return;n={};for(const k in RDEF)if(j.rates[k]>0)n[k]=j.rates[k]}
  RATES={...RDEF,...n};RT=Date.now();RSRC=src;try{localStorage.setItem('rashody.rates',JSON.stringify({t:RT,r:n,s:src}))}catch(e){}fxAll();saveLocal();render()}catch(e){}}
const rub=v=>CUR[ccy].pre?CUR[ccy].s+nf.format(v):nf.format(v)+' '+CUR[ccy].s;
let tAnim=0;
function countTo(el,to){const from=+el.dataset.v||0;el.dataset.v=to;if(from===to){el.textContent=rub(to);return}cancelAnimationFrame(tAnim);const t0=performance.now(),D=700;const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=rub(k<1?Math.round(from+(to-from)*e):to);if(k<1)tAnim=requestAnimationFrame(step)};tAnim=requestAnimationFrame(step);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
let bt=0;
function buddy(msg,mood){const b=$('buddy');if(!b)return;b.classList.remove('joy','sad','peek','talk');void b.offsetWidth;if(mood)b.classList.add(mood);if(msg){$('bub').textContent=msg;b.classList.add('talk')}clearTimeout(bt);bt=setTimeout(()=>b.classList.remove('talk','joy','sad'),2600)}
const PH=[tr('Я слежу за бюджетом 👀'),tr('Не трать всё сразу 😉'),tr('Копим на мечту!'),tr('Ты молодец 💪'),tr('Записывай каждую трату'),tr('Деньги любят счёт')];
function moneyRain(){const b=document.createElement('div');b.className='rainbox';const S=['💵','💸','💰','$','$','$'];let h='';for(let i=0;i<38;i++){const s=S[Math.floor(Math.random()*S.length)],fz=(20+Math.random()*24)|0;h+='<span'+(s==='$'?' class="d"':'')+' style="left:'+(Math.random()*100).toFixed(1)+'%;font-size:'+fz+'px;animation-duration:'+(1.6+Math.random()*1.6).toFixed(2)+'s;animation-delay:'+(Math.random()*.9).toFixed(2)+'s;--dx:'+((Math.random()*80-40)|0)+'px;--r:'+((Math.random()*720-360)|0)+'deg">'+s+'</span>'}b.innerHTML=h;document.body.appendChild(b);setTimeout(()=>b.remove(),4200)}
function thunder(delay,vol){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ac=thunder.ac||(thunder.ac=new C());if(ac.state==='suspended')ac.resume();const v=vol||1,t=ac.currentTime+delay,len=2.4,buf=ac.createBuffer(1,ac.sampleRate*len|0,ac.sampleRate),ch=buf.getChannelData(0);let l=0;for(let i=0;i<ch.length;i++){l=(l+0.02*(Math.random()*2-1))/1.02;ch[i]=l*3.5}const s=ac.createBufferSource();s.buffer=buf;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.9*v,t+0.05);g.gain.exponentialRampToValueAtTime(0.25*v,t+0.4);g.gain.linearRampToValueAtTime(0.6*v,t+0.6);g.gain.exponentialRampToValueAtTime(0.0001,t+len);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+len)}catch(e){}}
function actx(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const ac=thunder.ac||(thunder.ac=new C());if(ac.state==='suspended')ac.resume();return ac}
function noiseBurst(ac,t,dur,type,freq,q,vol){const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);s.stop(t+dur)}
function bell(ac,t,base,vol,dur){[[1,1],[2.76,.5],[5.4,.25],[8.93,.12]].forEach(([m,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=base*m;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol*a,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+dur/m**0.4);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur)})}
function kaching(){try{const ac=actx();if(!ac)return;const t=ac.currentTime+0.03;
  noiseBurst(ac,t,0.04,'highpass',3000,0.7,0.5);
  noiseBurst(ac,t+0.05,0.22,'bandpass',900,1.2,0.35);
  noiseBurst(ac,t+0.27,0.05,'bandpass',2200,2,0.45);
  bell(ac,t+0.16,2093,0.35,1.4);bell(ac,t+0.30,2637,0.3,1.6);
  for(let i=0;i<9;i++){const tt=t+0.45+Math.random()*1.1;bell(ac,tt,3800+Math.random()*3200,0.05+Math.random()*0.05,0.35)}
}catch(e){}}
function storm(msg){const old=document.querySelector('.storm');if(old)old.remove();const s=document.createElement('div');s.className='storm';
  let dr='';for(let i=0;i<60;i++)dr+='<i class="dr" style="left:'+(Math.random()*115).toFixed(1)+'%;animation-delay:'+(-Math.random()).toFixed(2)+'s;animation-duration:'+(0.55+Math.random()*0.35).toFixed(2)+'s"></i>';
  s.innerHTML='<div class="fl"></div><p class="smsg">'+esc(msg)+'</p><div class="sadme"><div class="cloud"><svg class="cs1" viewBox="0 0 200 90" preserveAspectRatio="none"><defs><linearGradient id="cgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a8296"/><stop offset="1" stop-color="#262b39"/></linearGradient></defs><g fill="url(#cgr)"><circle cx="52" cy="54" r="30"/><circle cx="95" cy="38" r="38"/><circle cx="142" cy="50" r="33"/><circle cx="172" cy="62" r="22"/><rect x="28" y="52" width="160" height="34" rx="17"/></g></svg><svg class="bolt" viewBox="0 0 40 80"><path d="M24 0L6 44h14l-8 36 24-50H22l8-30z" fill="#fff6a8"/></svg></div><div class="sw"><img src="me.webp" alt=""><i class="tear" style="left:53%;top:30%"></i><i class="tear" style="left:53%;top:30%;animation-delay:.6s"></i><i class="tear" style="left:64%;top:33%;animation-delay:.3s"></i><i class="tear" style="left:64%;top:33%;animation-delay:.9s"></i></div><div class="rn">'+dr+'</div></div>';
  document.body.appendChild(s);thunder(.65,1);thunder(2.42,.6);
  const close=()=>{if(!s.isConnected)return;s.classList.add('out');setTimeout(()=>s.remove(),400)};s.addEventListener('click',close);setTimeout(close,3600)}
function slide(dir){const l=$('list');l.classList.remove('sl','sr');void l.offsetWidth;l.classList.add(dir>0?'sl':'sr')}
const pad2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

let items=[],incs=[],debts=[],budget=0,demo=false;
let view=new Date();view=new Date(view.getFullYear(),view.getMonth(),1);
let db=null,col=null,editing=null,selCat='food',lastDel=null,tt=null;

function sample(){
  const t=new Date(),out=[];
  const S=[[0,'food',1240,tr('Пятёрочка')],[0,'trans',62,tr('Метро')],[0,'cafe',380,tr('Кофе и круассан')],[1,'shop',2990,tr('Кроссовки, распродажа')],[1,'food',860,tr('Овощи на рынке')],[2,'phone',650,tr('Мобильная связь')],[2,'fun',900,tr('Кино на двоих')],[3,'health',1475,tr('Аптека')],[4,'home',3200,tr('Коммуналка, часть')],[5,'cafe',1850,tr('Ужин с друзьями')],[6,'food',2340,tr('Закупка на неделю')],[7,'trans',450,tr('Такси')]];
  for(const [ago,cat,amt,note] of S){const d=new Date(t.getFullYear(),t.getMonth(),t.getDate()-ago);out.push(fxNew({id:'demo'+out.length,cat,amt,note,date:ymd(d),ts:Date.now()-ago*864e5,demo:true}))}
  return out;
}
function loadLocal(){
  try{const r=JSON.parse(localStorage.getItem(LS)||'null');if(r&&Array.isArray(r.items)){items=r.items;if(Array.isArray(r.debts))debts=r.debts;if(Array.isArray(r.incs))incs=r.incs;else if(r.income>0)incs=[{id:uid(),t:'salary',amt:r.income,note:'',date:ymd(new Date()),ts:Date.now()}];return true}}catch(e){}
  return false;
}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify({items:items.filter(i=>!i.demo),incs,debts}));localStorage.setItem('rashody.cards',JSON.stringify(cards))}catch(e){}}

function rline(){const e=$('rline');if(!e)return;const W={ru:['Курс','обновлён','сегодня в','примерный, обновится при интернете'],uz:['Kurs','yangilandi','bugun','taxminiy, internet bo\'lganda yangilanadi'],en:['Rate','updated','today at','approximate, updates when online']}[L]||[];if(RSRC==='cbu')W[0]={ru:'Курс ЦБ',uz:'MB kursi',en:'CBU rate'}[L]||W[0];const d=RT?new Date(RT):null;e.textContent=W[0]+': '+rateTxt()+' · '+(d?W[1]+' '+(d.toDateString()===new Date().toDateString()?W[2]+' '+pad2(d.getHours())+':'+pad2(d.getMinutes()):pad2(d.getDate())+'.'+pad2(d.getMonth()+1)):W[3])}
function render(){
  rline();renderCards();
  for(const e of document.querySelectorAll('.cs'))e.textContent=CUR[ccy].s;
  const y=view.getFullYear(),m=view.getMonth();
  $('mname').textContent=MON[m]+(y!==new Date().getFullYear()?' '+y:'');
  const mon=items.filter(i=>{const d=parse(i.date);return d.getFullYear()===y&&d.getMonth()===m});
  const sum=mon.reduce((a,i)=>a+i.amt,0);
  const imon=incs.filter(i=>{const d=parse(i.date);return d.getFullYear()===y&&d.getMonth()===m});
  budget=Math.round(imon.reduce((a,i)=>a+i.amt,0)*100)/100;
  const vm=y*12+m,plan=debts.map(x=>({x,a:planFor(x,vm)})).filter(p=>p.a>0),planned=plan.reduce((a,p)=>a+p.a,0);
  countTo($('total'),Math.round(sum*100)/100);
  $('bval').textContent=budget>0?rub(budget):tr('не указан');
  const left=budget-sum-planned,pct=budget>0?Math.min(100,(sum+planned)/budget*100):0;
  $('fill').style.width=pct+'%';
  $('meter').classList.toggle('over',left<0);
  const now=new Date(),cur=now.getFullYear()===y&&now.getMonth()===m;
  let lt=!(budget>0)?tr('Впишите доход за этот месяц'):left>=0?tr('Осталось ')+rub(Math.round(left)):tr('Перерасход ')+rub(Math.round(-left));
  if(cur&&budget>0&&left>0){const dl=new Date(y,m+1,0).getDate()-now.getDate()+1;lt+=' · '+rub(Math.floor(left/dl))+tr(' в день')}
  if(planned>0&&budget>0)lt+=tr(' · с учётом долгов');
  $('mleft').textContent=lt;
  const by={};for(const i of mon)by[i.cat]=(by[i.cat]||0)+i.amt;
  const cs=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  $('strip').innerHTML=cs.map(([c,v])=>`<i style="width:${v/sum*100}%;background:${CAT[c]?.c||'#888'}"></i>`).join('');
  $('strip').style.display=cs.length?'flex':'none';
  $('cats').innerHTML=cs.map(([c,v])=>`<li><i class="dot" style="background:${CAT[c]?.c||'#888'}"></i><span class="n">${esc(CAT[c]?.n||tr('Другое'))}</span><span class="v">${rub(Math.round(v))}</span></li>`).join('');
  $('demo').hidden=!demo;
  renderDebts();
  const days={};for(const i of mon.concat(imon.map(x=>({...x,inc:true}))).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts))(days[i.date]=days[i.date]||[]).push(i);
  const tk=ymd(now),yk=ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-1));
  const keys=Object.keys(days);
  $('list').innerHTML=keys.length?keys.map(k=>{
    const d=parse(k),t=k===tk?tr('Сегодня'):k===yk?tr('Вчера'):d.getDate()+' '+MONG[d.getMonth()]+', '+WD[d.getDay()];
    const s=days[k].reduce((a,i)=>a+(i.inc?0:i.amt),0);
    return `<section class="day"><div class="dh"><span>${t}</span><b>${rub(Math.round(s*100)/100)}</b></div>`+days[k].map(i=>{if(i.inc){const t=IT[i.t]||IT.other;return `<button class="row" data-inc="${esc(i.id)}"><span class="ic" style="background:${t.c}">+</span><span class="rt"><b>${esc(i.note||t.n)}</b><span>${tr('Доход · ')}${esc(t.n)}${cardTag(i)}</span></span><span class="amt" style="color:var(--acc)">+${rub(i.amt)}</span></button>`}const c=CAT[i.cat]||CAT.other;return `<button class="row" data-id="${esc(i.id)}"><span class="ic" style="background:${c.c}">${esc(c.n[0])}</span><span class="rt"><b>${esc(i.note||c.n)}</b><span>${esc(c.n)}${cardTag(i)}</span></span><span class="amt">−${rub(i.amt)}</span></button>`}).join('')+'</section>';
  }).join(''):`<p class="empty">${tr('В этом месяце трат нет.')}<br>${tr('Нажми «−», чтобы добавить трату.')}</p>`;
  if(plan.length)$('list').insertAdjacentHTML('afterbegin',tr('<section class="day"><div class="dh"><span>Запланировано</span><b>')+rub(Math.round(planned*100)/100)+'</b></div>'+plan.map(p=>'<button class="row" data-plan="1" style="opacity:.75"><span class="ic" style="background:#b5483b">'+tr('Долги')[0]+tr('</span><span class="rt"><b>Долг: ')+esc(p.x.name)+tr('</b><span>Платёж по долгу · ещё не внесён</span></span><span class="amt">−')+rub(Math.round(p.a*100)/100)+'</span></button>').join('')+'</section>');
}

function chips(){$('chips').innerHTML=CATS.map(c=>`<button type="button" class="chip" data-c="${c.id}" aria-pressed="${c.id===selCat}"><i class="dot" style="background:${c.c}"></i><span>${c.n}</span></button>`).join('')}
function openForm(it){
  editing=it||null;selCat=it?it.cat:selCat;
  $('ft').textContent=it?tr('Изменить трату'):tr('Новая трата');
  $('save').textContent=it?tr('Сохранить'):tr('Добавить');
  $('del').hidden=!it;
  $('f-amt').value=it?String(it.amt).replace('.',','):'';
  $('f-note').value=it?it.note||'':'';
  const t=new Date(),cur=t.getFullYear()===view.getFullYear()&&t.getMonth()===view.getMonth();
  $('f-date').value=it?it.date:(cur?ymd(t):ymd(new Date(view.getFullYear(),view.getMonth()+1,0)));
  $('err').textContent='';chips();
  $('scrim').classList.add('on');
  setTimeout(()=>$('f-amt').focus(),60);
}
function closeForm(){$('scrim').classList.remove('on');editing=null}

function dropDemo(){if(demo){items=items.filter(i=>!i.demo);demo=false}}
function put(it){
  const x={id:it.id,cat:it.cat,amt:it.amt,oa:it.oa,oc:it.oc,note:it.note,date:it.date,ts:it.ts};
  if(col)col.doc(x.id).set(x).catch(()=>setSync(tr('Не удалось сохранить в облако, данные остались на устройстве')));
}
function remove(id){if(col)col.doc(id).delete().catch(()=>{})}
function putBudget(){if(col)col.doc('settings').set({kind:'settings',budget}).catch(()=>{})}
function setSync(t){$('sync').textContent=t}

$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const a=parseFloat($('f-amt').value.replace(/\s/g,'').replace(',','.'));
  if(!(a>0)){$('err').textContent=tr('Введи сумму больше нуля');$('f-amt').focus();return}
  const date=$('f-date').value||ymd(new Date());
  const note=$('f-note').value.trim();
  const wasEdit=!!(editing&&!editing.demo);if(editing&&!editing.demo){Object.assign(editing,{amt:Math.round(a*100)/100,cat:selCat,note,date,card:selCard});fxNew(editing);put(editing)}
  else{dropDemo();const it=fxNew({id:uid(),cat:selCat,amt:Math.round(a*100)/100,note,date,ts:Date.now(),card:selCard});items.push(it);put(it)}
  const d=parse(date);view=new Date(d.getFullYear(),d.getMonth(),1);
  saveLocal();closeForm();render();
  if(wasEdit)buddy(tr('Исправил ✍️'),'joy');else if($('meter').classList.contains('over'))storm(tr('Перерасход! 😭'));else storm(tr('Минус ')+rub(Math.round(a*100)/100)+'… 😢');
});
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;selCat=b.dataset.c;for(const c of $('chips').children)c.setAttribute('aria-pressed',c.dataset.c===selCat)});
$('del').addEventListener('click',()=>{
  if(!editing)return;const it=editing;items=items.filter(i=>i!==it);for(const x of debts)x.pays=x.pays.filter(p=>p.eid!==it.id);
  if(!it.demo){remove(it.id);lastDel=it;showToast(tr('Трата удалена'))}
  saveLocal();closeForm();render();
});
function showToast(m){$('tmsg').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),5000)}
$('undo').addEventListener('click',()=>{if(lastDel){items.push(lastDel);put(lastDel);lastDel=null;saveLocal();render()}$('toast').classList.remove('on')});
$('list').addEventListener('click',e=>{const b=e.target.closest('.row');if(!b)return;if(b.dataset.inc){openInc();return}if(b.dataset.plan){openDebts();return}const it=items.find(i=>i.id===b.dataset.id);if(it)openForm(it)});
$('add').addEventListener('click',()=>openForm());
$('addinc').addEventListener('click',()=>openInc());
$('close').addEventListener('click',closeForm);
$('scrim').addEventListener('click',e=>{if(e.target===$('scrim'))closeForm()});
$('prev').addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1);render();slide(-1)});
$('next').addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);render();slide(1)});
let sx=0,sy=0;const mainEl=document.querySelector('main');
mainEl.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
mainEl.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)$(dx<0?'next':'prev').click()},{passive:true});
$('nodemo').addEventListener('click',()=>{dropDemo();render()});
function openInc(){$('f-bud').value='';$('f-inote').value='';$('ierr').textContent='';const t=new Date(),c=t.getFullYear()===view.getFullYear()&&t.getMonth()===view.getMonth();$('f-idate').value=c?ymd(t):ymd(new Date(view.getFullYear(),view.getMonth(),1));ichips();ilist();$('bscrim').classList.add('on');setTimeout(()=>$('f-bud').focus(),60)}
function ichips(){$('ichips').innerHTML=ITYPES.map(c=>'<button type="button" class="chip" data-t="'+c.id+'" aria-pressed="'+(c.id===selIT)+'"><i class="dot" style="background:'+c.c+'"></i><span>'+c.n+'</span></button>').join('')}
function ilist(){const y=view.getFullYear(),m=view.getMonth();const l=incs.filter(i=>{const d=parse(i.date);return d.getFullYear()===y&&d.getMonth()===m}).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);$('ilist').innerHTML=l.length?tr('<p class="ih">Доходы за ')+MON[m].toLowerCase()+'</p>'+l.map(i=>{const t=IT[i.t]||IT.other,dd=parse(i.date);return '<div class="irow"><i class="dot" style="background:'+t.c+'"></i><span class="rt"><b>'+esc(i.note||t.n)+'</b><span>'+esc(t.n)+' · '+dd.getDate()+' '+MONG[dd.getMonth()]+'</span></span><span class="amt">+'+rub(i.amt)+'</span><button type="button" class="x" data-del="'+esc(i.id)+tr('" aria-label="Удалить доход">×</button></div>')}).join(''):''}
$('ichips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;selIT=b.dataset.t;for(const c of $('ichips').children)c.setAttribute('aria-pressed',c.dataset.t===selIT)});
$('ilist').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;incs=incs.filter(i=>i.id!==b.dataset.del);saveLocal();ilist();render()});
$('setb').addEventListener('click',()=>openInc());
$('bclose').addEventListener('click',()=>$('bscrim').classList.remove('on'));
$('bscrim').addEventListener('click',e=>{if(e.target===$('bscrim'))$('bscrim').classList.remove('on')});
$('bform').addEventListener('submit',e=>{e.preventDefault();const v=parseFloat($('f-bud').value.replace(/\s/g,'').replace(',','.'));if(!(v>0)){$('ierr').textContent=tr('Введи сумму больше нуля');$('f-bud').focus();return}const date=$('f-idate').value||ymd(new Date());incs.push(fxNew({id:uid(),t:selIT,amt:Math.round(v*100)/100,note:$('f-inote').value.trim(),date,ts:Date.now(),card:selICard}));const dd=parse(date);view=new Date(dd.getFullYear(),dd.getMonth(),1);saveLocal();render();$('bscrim').classList.remove('on');buddy(tr('Ура, доход! 🤑'),'joy');moneyRain();kaching()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeForm();$('bscrim').classList.remove('on')}});

function mIdx(d){return d.getFullYear()*12+d.getMonth()}
function dInfo(x){const now=new Date(),cm=mIdx(now);const paid=x.pays.reduce((a,p)=>a+p.amt,0);const before=x.pays.filter(p=>mIdx(parse(p.date))<cm).reduce((a,p)=>a+p.amt,0);const thisM=paid-before;const left=Math.max(0,Math.round((x.amt-paid)*100)/100);const due=parse(x.due);const ml=Math.max(1,mIdx(due)-cm+1);const per=x.mon?Math.ceil(Math.max(0,x.amt-before)/ml):0;const late=left>0&&ymd(now)>x.due;const need=x.mon?Math.max(0,Math.min(left,per-thisM)):0;return{paid,left,thisM,per,ml,late,due,need}}
function planFor(x,vm){const i=dInfo(x);if(!x.mon||i.left<=0)return 0;const cm=mIdx(new Date());if(vm<cm)return 0;if(i.late)return vm===cm?i.left:0;const dm=mIdx(i.due);if(vm>dm)return 0;if(vm===cm)return i.need;let rem=i.left-i.need;for(let k=cm+1;k<=vm;k++){const p=Math.min(i.per,rem);if(k===vm)return k===dm?rem:p;rem-=p}return 0}
function renderDebts(){
  const act=debts.filter(x=>dInfo(x).left>0);
  if(!debts.length)$('dcard').innerHTML=tr('<span><b>Долги</b>Нажми, чтобы добавить долг</span><span aria-hidden="true">+</span>');
  else{const L=act.reduce((a,x)=>a+dInfo(x).left,0),need=act.reduce((a,x)=>a+dInfo(x).need,0),late=act.some(x=>dInfo(x).late);$('dcard').innerHTML=tr('<span><b>Долги: ')+rub(L)+'</b>'+(late?tr('<span style="color:var(--coral)">Есть просроченный долг</span>'):need>0?tr('В этом месяце вернуть ')+rub(need):act.length?tr('В этом месяце всё внесено'):tr('Все долги закрыты'))+'</span><span aria-hidden="true">›</span>'}
  $('dlist').innerHTML=debts.map(x=>{const i=dInfo(x),pct=x.amt>0?Math.min(100,i.paid/x.amt*100):0,dd=i.due.getDate()+' '+MONG[i.due.getMonth()]+' '+i.due.getFullYear();
    const meta=i.left<=0?tr('Долг закрыт'):i.late?tr('<span class="late">Просрочен, срок был ')+dd+'</span>':tr('Вернуть до ')+dd+(x.mon?' · '+rub(i.per)+tr(' в месяц, осталось ')+i.ml+tr(' мес.'):'');
    const mnote=x.mon&&i.left>0&&!i.late?tr('<div class="meta">В этом месяце внесено ')+rub(i.thisM)+tr(' из ')+rub(Math.min(i.per,i.left+i.thisM))+'</div>':'';
    const sug=i.left<=0?'':(x.mon&&!i.late?(i.need||''):i.left);
    return '<div class="debt" data-d="'+esc(x.id)+'"><div class="top2"><b>'+esc(x.name)+'</b><span class="amt">'+rub(i.left)+'</span></div><div class="meta">'+meta+'</div>'+mnote+tr('<div class="meta">Возвращено ')+rub(i.paid)+tr(' из ')+rub(x.amt)+'</div><div class="bar2"><i style="width:'+pct+'%"></i></div><div class="dacts">'+(i.left>0?tr('<input inputmode="decimal" placeholder="Сумма платежа" value="')+sug+tr('" aria-label="Сумма платежа"><button type="button" class="sbtn" data-pay>Внести</button>'):'')+tr('<button type="button" class="sbtn red" data-ddel>Удалить</button></div></div>')}).join('')||tr('<p class="ih" style="margin-top:4px">Долгов пока нет.</p>');
}
function openDebts(){$('derr').textContent='';renderDebts();$('dscrim').classList.add('on')}
$('dcard').addEventListener('click',openDebts);
$('dclose').addEventListener('click',()=>$('dscrim').classList.remove('on'));
$('dscrim').addEventListener('click',e=>{if(e.target===$('dscrim'))$('dscrim').classList.remove('on')});
$('dform').addEventListener('submit',e=>{e.preventDefault();const name=$('f-dname').value.trim(),a=parseFloat($('f-damt').value.replace(/\s/g,'').replace(',','.')),due=$('f-ddate').value;
  if(!name){$('derr').textContent=tr('Напиши, кому или за что долг');$('f-dname').focus();return}
  if(!(a>0)){$('derr').textContent=tr('Введи сумму долга больше нуля');$('f-damt').focus();return}
  if(!due){$('derr').textContent=tr('Выбери дату, до которой нужно вернуть');return}
  debts.push(fxNew({id:uid(),name,amt:Math.round(a*100)/100,due,mon:$('f-dmon').checked,pays:[],ts:Date.now()}));
  $('f-dname').value='';$('f-damt').value='';$('f-ddate').value='';$('derr').textContent='';saveLocal();render()});
$('dlist').addEventListener('click',e=>{const row=e.target.closest('.debt');if(!row)return;const x=debts.find(d=>d.id===row.dataset.d);if(!x)return;
  const del=e.target.closest('[data-ddel]');
  if(del){if(del.dataset.sure){debts=debts.filter(d=>d!==x);saveLocal();render()}else{del.dataset.sure=1;del.textContent=tr('Точно удалить?')}return}
  if(e.target.closest('[data-pay]')){const inp=row.querySelector('input'),v=parseFloat(inp.value.replace(/\s/g,'').replace(',','.'));if(!(v>0)){inp.focus();return}
    const amt=Math.round(Math.min(v,dInfo(x).left)*100)/100,date=ymd(new Date()),it={id:uid(),cat:'debt',amt,note:tr('Долг: ')+x.name,date,ts:Date.now()};
    fxNew(it);items.push(it);put(it);x.pays.push(fxNew({amt,date,eid:it.id}));const t=new Date();view=new Date(t.getFullYear(),t.getMonth(),1);saveLocal();render();lastDel=null;showToast(tr('Платёж записан в траты'));buddy(tr('Минус долг! 🔥'),'joy')}
});
$('buddy').querySelector('img').addEventListener('click',()=>buddy(PH[Math.floor(Math.random()*PH.length)],'joy'));
let rStar=0;
function stars(){$('stars').innerHTML=[1,2,3,4,5].map(i=>'<button type="button" data-s="'+i+'" class="'+(i<=rStar?'on':'')+'" aria-label="'+i+tr(' из 5">★</button>')).join('')}
function openRev(){rStar=0;stars();$('f-rtext').value='';$('rerr').textContent='';$('rsend').disabled=false;$('rsend').textContent=tr('Отправить');$('rscrim').classList.add('on')}
$('fbk').addEventListener('click',openRev);
$('rclose').addEventListener('click',()=>$('rscrim').classList.remove('on'));
$('rscrim').addEventListener('click',e=>{if(e.target===$('rscrim'))$('rscrim').classList.remove('on')});
$('stars').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;rStar=+b.dataset.s;stars()});
$('rform').addEventListener('submit',async e=>{e.preventDefault();const text=$('f-rtext').value.trim(),name=$('f-rname').value.trim();
  if(!rStar&&!text){$('rerr').textContent=tr('Поставьте оценку или напишите пару слов');return}
  const C=window.XOMA_CFG||{};if(!C.url||!C.key){$('rerr').textContent=tr('Отзывы скоро заработают 🙏');return}
  $('rsend').disabled=true;$('rsend').textContent=tr('Отправляю…');
  try{const h={'apikey':C.key,'Content-Type':'application/json','Prefer':'return=minimal'};if(C.key.startsWith('eyJ'))h.Authorization='Bearer '+C.key;
    const r=await fetch(C.url.replace(/\/$/,'')+'/rest/v1/reviews',{method:'POST',headers:h,body:JSON.stringify({rating:rStar||null,name:name||null,body:text||'★'.repeat(rStar)})});
    if(!r.ok)throw new Error(r.status);
    $('rscrim').classList.remove('on');buddy(tr('Спасибо за отзыв! 💚'),'joy');lastDel=null;showToast(tr('Отзыв отправлен'));
  }catch(err){$('rerr').textContent=tr('Не получилось отправить. Проверьте интернет и попробуйте ещё раз.');$('rsend').disabled=false;$('rsend').textContent=tr('Отправить')}});
