{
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
let RATES={...RDEF},RT=0;try{const r=JSON.parse(localStorage.getItem('rashody.rates')||'null');if(r&&r.r){RATES={...RDEF,...r.r};RT=r.t||0}}catch(e){}
const conv=(v,f,t)=>(!f||!t||f===t||!RATES[f]||!RATES[t])?v:v/RATES[f]*RATES[t];
function fx(o){if(!o)return;if(o.oa==null){o.oa=o.amt;o.oc=ccy}o.amt=o.oc===ccy?o.oa:Math.round(conv(o.oa,o.oc,ccy)*100)/100}
function fxNew(o){o.oa=o.amt;o.oc=ccy;return o}
let cards=[];try{cards=JSON.parse(localStorage.getItem('rashody.cards')||'[]')||[]}catch(e){}
function fxAll(){for(const c of cards)fx(c);for(const i of items)fx(i);for(const i of incs)fx(i);for(const x of debts){fx(x);for(const p of x.pays||[])fx(p)}}
const rateTxt=()=>{const u=ccy==='USD'?'UZS':ccy;return '1 $ = '+(CUR[u].pre?CUR[u].s+nf.format(Math.round(RATES[u]*100)/100):nf.format(Math.round(RATES[u]*100)/100)+' '+CUR[u].s)};
async function loadRates(force){try{if(!force&&Date.now()-RT<6*36e5&&new Date(RT).toDateString()===new Date().toDateString())return;const r=await fetch('https://open.er-api.com/v6/latest/USD',{cache:'no-store'});if(!r.ok)return;const j=await r.json();if(!j||!j.rates)return;const n={};for(const k in RDEF)if(j.rates[k]>0)n[k]=j.rates[k];RATES={...RDEF,...n};RT=Date.now();try{localStorage.setItem('rashody.rates',JSON.stringify({t:RT,r:n}))}catch(e){}fxAll();saveLocal();render()}catch(e){}}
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

function rline(){const e=$('rline');if(!e)return;const W={ru:['Курс','обновлён','сегодня в','примерный, обновится при интернете'],uz:['Kurs','yangilandi','bugun','taxminiy, internet bo\'lganda yangilanadi'],en:['Rate','updated','today at','approximate, updates when online']}[L]||[];const d=RT?new Date(RT):null;e.textContent=W[0]+': '+rateTxt()+' · '+(d?W[1]+' '+(d.toDateString()===new Date().toDateString()?W[2]+' '+pad2(d.getHours())+':'+pad2(d.getMinutes()):pad2(d.getDate())+'.'+pad2(d.getMonth()+1)):W[3])}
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
/* ===== Cards & bank SMS ===== */
const CT={ru:{
add:'Карта',addT:'Новая карта',editT:'Карта',name:'Название',namePh:'Например, Humo Kapitalbank',l4:'Последние 4 цифры',bal:'Баланс сейчас',
hint:'Полный номер карты не нужен — только последние 4 цифры, чтобы узнавать карту в SMS. Дальше баланс считается сам по тратам и доходам с этой карты.',
full:'Полный номер не нужен — оставил только последние 4 цифры 🔒',save:'Сохранить',del:'Удалить',sure:'Точно удалить?',
errName:'Напиши название карты',errL4:'Нужно ровно 4 цифры',errBal:'Введи баланс числом (можно 0)',cash:'💵 Наличные',
ops:'Последние операции:',noops:'По этой карте операций пока нет.',saved:'Карта сохранена 💳',
sms:'📩 Из SMS',smsT:'📩 Трата из SMS банка',smsHint:'Скопируй SMS от банка и вставь сюда — я сам найду сумму, карту и магазин, а ты только проверишь.',smsPh:'Например: HUMOCARD *1234: oplata 45 000.00 UZS; KORZINKA; balans 1 200 000 UZS',
paste:'Вставить',parse:'Разобрать',smsErr:'Не нашёл сумму в тексте 🤔 Проверь, что скопировал всё SMS.',clipErr:'Не удалось прочитать буфер — вставь текст вручную (нажми и удерживай поле → Вставить).',
autoT:'⚡ Автоматически из SMS',autoS:'Траты добавятся сами, как только придёт SMS от банка',added:'Из SMS добавлено: ',
cards:'Карты',copy:'Копировать',copied:'Скопировано ✓',lUrl:'Адрес (URL)',lTok:'Твой личный код (token)',
tokNote:'Код личный — никому его не показывай. По нему приложение забирает именно твои SMS.',
stOk:'✅ Сервер для SMS работает. Новые траты появятся, когда откроешь приложение.',stNo:'⚠ Сервер для SMS ещё не подключён — автоматика заработает после его настройки.',stOff:'Нет интернета — проверю позже.',
steps:'<p class="ih" style="margin-top:4px">Работает через приложение «Команды» на iPhone (iOS 17 и новее). Настроить нужно один раз:</p><ol class="xs"><li>Открой «Команды» → внизу <b>Автоматизация</b> → <b>+</b> → <b>Сообщение</b>.</li><li>В «Отправитель» выбери номер банка (или в «Сообщение содержит» напиши <b>UZS</b>). Выбери <b>Выполнять сразу</b> → <b>Далее</b> → <b>Новая пустая автоматизация</b>.</li><li>Добавь действие <b>Получить содержимое URL</b> и вставь в него адрес ниже.</li><li>Нажми на стрелку у действия: Метод — <b>POST</b>. Заголовки: <b>apikey</b> = ключ ниже.</li><li>Текст запроса — <b>JSON</b>. Добавь поле <b>token</b> (текст) = твой код ниже и поле <b>body</b> (текст) = переменная <b>Ввод команды</b> (это текст SMS).</li><li>Готово ✅ Теперь каждое SMS о списании или пополнении само попадёт в приложение.</li></ol>',
cardsQ:'<b>Баланс по картам</b>'
},uz:{
add:'Karta',addT:'Yangi karta',editT:'Karta',name:'Nomi',namePh:'Masalan, Humo Kapitalbank',l4:'Oxirgi 4 raqam',bal:'Hozirgi balans',
hint:"Kartaning to'liq raqami kerak emas — SMS da tanish uchun faqat oxirgi 4 raqam. Keyin balans shu kartadagi xarajat va daromadlar bo'yicha o'zi hisoblanadi.",
full:"To'liq raqam kerak emas — faqat oxirgi 4 raqamni qoldirdim 🔒",save:'Saqlash',del:"O'chirish",sure:"Rostdan o'chirilsinmi?",
errName:'Karta nomini yozing',errL4:"Aynan 4 ta raqam kerak",errBal:"Balansni raqamda kiriting (0 bo'lishi mumkin)",cash:'💵 Naqd',
ops:'Oxirgi amallar:',noops:"Bu karta bo'yicha hali amal yo'q.",saved:'Karta saqlandi 💳',
sms:'📩 SMS dan',smsT:'📩 Bank SMS idan xarajat',smsHint:"Bankdan kelgan SMS ni nusxalab, shu yerga qo'ying — summa, karta va do'konni o'zim topaman, siz faqat tekshirasiz.",smsPh:'Masalan: HUMOCARD *1234: oplata 45 000.00 UZS; KORZINKA; balans 1 200 000 UZS',
paste:"Qo'yish",parse:'Tahlil qilish',smsErr:"Matnda summa topilmadi 🤔 SMS ni to'liq nusxalaganingizni tekshiring.",clipErr:"Buferni o'qib bo'lmadi — matnni qo'lda qo'ying (maydonni bosib turing → Qo'yish).",
autoT:'⚡ SMS dan avtomatik',autoS:"Bankdan SMS kelishi bilan xarajatlar o'zi qo'shiladi",added:"SMS dan qo'shildi: ",
cards:'Kartalar',copy:'Nusxalash',copied:'Nusxalandi ✓',lUrl:'Manzil (URL)',lTok:'Shaxsiy kodingiz (token)',
tokNote:"Kod shaxsiy — hech kimga ko'rsatmang. Ilova aynan sizning SMS laringizni shu kod orqali oladi.",
stOk:"✅ SMS serveri ishlayapti. Yangi xarajatlar ilovani ochganingizda paydo bo'ladi.",stNo:"⚠ SMS serveri hali ulanmagan — sozlangandan keyin avtomatika ishlaydi.",stOff:"Internet yo'q — keyinroq tekshiraman.",
steps:"<p class=\"ih\" style=\"margin-top:4px\">iPhone dagi «Shortcuts» (Команды) ilovasi orqali ishlaydi (iOS 17 va yangi). Bir marta sozlash kerak:</p><ol class=\"xs\"><li>«Shortcuts» ni oching → pastda <b>Automation</b> → <b>+</b> → <b>Message</b>.</li><li>«Sender» da bank raqamini tanlang (yoki «Message contains» ga <b>UZS</b> yozing). <b>Run Immediately</b> ni tanlang → <b>Next</b> → <b>New Blank Automation</b>.</li><li><b>Get Contents of URL</b> amalini qo'shing va pastdagi manzilni qo'ying.</li><li>Amaldagi strelkani bosing: Method — <b>POST</b>. Headers: <b>apikey</b> = pastdagi kalit.</li><li>Request Body — <b>JSON</b>. <b>token</b> (text) = pastdagi kodingiz va <b>body</b> (text) = <b>Shortcut Input</b> o'zgaruvchisi (SMS matni) maydonlarini qo'shing.</li><li>Tayyor ✅ Endi har bir yechib olish yoki to'ldirish haqidagi SMS ilovaga o'zi tushadi.</li></ol>",
cardsQ:"<b>Kartalar bo'yicha balans</b>"
},en:{
add:'Card',addT:'New card',editT:'Card',name:'Name',namePh:'e.g. Humo Kapitalbank',l4:'Last 4 digits',bal:'Current balance',
hint:'You do not need the full card number — just the last 4 digits, so the card can be recognised in SMS. After that the balance updates itself from this card’s expenses and income.',
full:'The full number is not needed — I kept only the last 4 digits 🔒',save:'Save',del:'Delete',sure:'Delete for sure?',
errName:'Enter a card name',errL4:'Exactly 4 digits needed',errBal:'Enter the balance as a number (0 is fine)',cash:'💵 Cash',
ops:'Latest transactions:',noops:'No transactions on this card yet.',saved:'Card saved 💳',
sms:'📩 From SMS',smsT:'📩 Expense from bank SMS',smsHint:'Copy the SMS from your bank and paste it here — I will find the amount, card and shop, you just check it.',smsPh:'e.g. HUMOCARD *1234: oplata 45 000.00 UZS; KORZINKA; balans 1 200 000 UZS',
paste:'Paste',parse:'Read it',smsErr:"Couldn't find an amount 🤔 Check that you copied the whole SMS.",clipErr:"Couldn't read the clipboard — paste the text manually (press and hold the field → Paste).",
autoT:'⚡ Automatic from SMS',autoS:'Expenses are added by themselves as soon as the bank SMS arrives',added:'Added from SMS: ',
cards:'Cards',copy:'Copy',copied:'Copied ✓',lUrl:'Address (URL)',lTok:'Your personal code (token)',
tokNote:'The code is personal — never share it. The app uses it to fetch only your SMS.',
stOk:'✅ The SMS server works. New expenses appear when you open the app.',stNo:'⚠ The SMS server is not connected yet — automation starts once it is set up.',stOff:'No internet — will check later.',
steps:'<p class="ih" style="margin-top:4px">Works through the Shortcuts app on iPhone (iOS 17 or newer). Set it up once:</p><ol class="xs"><li>Open Shortcuts → <b>Automation</b> at the bottom → <b>+</b> → <b>Message</b>.</li><li>In “Sender” pick your bank’s number (or in “Message contains” type <b>UZS</b>). Choose <b>Run Immediately</b> → <b>Next</b> → <b>New Blank Automation</b>.</li><li>Add the <b>Get Contents of URL</b> action and paste the address below.</li><li>Tap the arrow on the action: Method — <b>POST</b>. Headers: <b>apikey</b> = the key below.</li><li>Request Body — <b>JSON</b>. Add <b>token</b> (text) = your code below and <b>body</b> (text) = the <b>Shortcut Input</b> variable (the SMS text).</li><li>Done ✅ Every debit or top-up SMS now lands in the app by itself.</li></ol>',
cardsQ:'<b>Card balances</b>'
}};
const ct=k=>(CT[L]||CT.ru)[k]||CT.ru[k]||'';
const CCOL=['linear-gradient(135deg,#00b37a,#00563f)','linear-gradient(135deg,#3b82f6,#1e3a8a)','linear-gradient(135deg,#a855f7,#4c1d95)','linear-gradient(135deg,#ff7a5c,#be185d)','linear-gradient(135deg,#374151,#030712)','linear-gradient(135deg,#e0b84a,#8a6100)'];
let selCard='',selICard='',ecard=null,ccol=0;
const lastCard=()=>{try{const v=localStorage.getItem('rashody.lastcard')||'';return cards.some(c=>c.id===v)?v:''}catch(e){return ''}};
const setLast=v=>{try{localStorage.setItem('rashody.lastcard',v||'')}catch(e){}};
function cardBal(c){let b=c.amt;for(const i of incs)if(i.card===c.id&&i.date>=c.date)b+=i.amt;for(const i of items)if(i.card===c.id&&!i.demo&&i.date>=c.date)b-=i.amt;return Math.round(b*100)/100}
function cardTag(i){const c=i&&i.card&&cards.find(x=>x.id===i.card);return c?' · 💳'+esc(c.last4||c.name):''}
function cardHTML(c){return '<button type="button" class="bcard" data-card="'+esc(c.id)+'" style="background:'+CCOL[c.color||0]+'"><span class="bn">'+esc(c.name)+'</span><span class="bb">'+rub(cardBal(c))+'</span><span class="bl"><span>'+(c.last4?'•••• '+esc(c.last4):'')+'</span><span>💳</span></span></button>'}
function renderCards(){const r=$('cardsrow');if(!r)return;r.innerHTML=cards.map(cardHTML).join('')+'<button type="button" class="bcard addc" id="addcard"><b>+</b><span>'+ct('add')+'</span></button><button type="button" class="bcard addc" id="smscard"><b>📩</b><span>SMS</span></button>'}
function cchipsHTML(sel){return '<button type="button" class="cchip" data-cid="" aria-pressed="'+(!sel)+'">'+ct('cash')+'</button>'+cards.map(c=>'<button type="button" class="cchip" data-cid="'+esc(c.id)+'" aria-pressed="'+(c.id===sel)+'"><i style="background:'+CCOL[c.color||0]+'"></i>'+esc(c.name)+(c.last4?' ·'+esc(c.last4):'')+'</button>').join('')}
function renderCC(){$('cchips').innerHTML=cchipsHTML(selCard)+'<button type="button" class="cchip smsb" id="smsbtn">'+ct('sms')+'</button>';$('icchips').innerHTML=cards.length?cchipsHTML(selICard):''}
const _oF=openForm;openForm=function(it){pendSync=null;_oF(it);selCard=it?(it.card||''):lastCard();renderCC()};
const _oI=openInc;openInc=function(){pendSync=null;_oI();selICard=lastCard();renderCC()};
$('cchips').addEventListener('click',e=>{if(e.target.closest('#smsbtn')){closeForm();openSms();return}const b=e.target.closest('[data-cid]');if(!b)return;selCard=b.dataset.cid;setLast(selCard);renderCC()});
$('icchips').addEventListener('click',e=>{const b=e.target.closest('[data-cid]');if(!b)return;selICard=b.dataset.cid;setLast(selICard);renderCC()});
/* card sheet */
function cprev(){const c={id:'p',name:$('c-name').value.trim()||ct('name'),last4:$('c-l4').value.replace(/\D/g,'').slice(-4),color:ccol,amt:0,date:'9999'};$('cprev').innerHTML=cardHTML(c).replace(rub(0),rub(parseFloat(($('c-bal').value||'0').replace(/\s/g,'').replace(',','.'))||0))}
function swatch(){$('c-col').innerHTML=CCOL.map((g,i)=>'<button type="button" data-col="'+i+'" aria-pressed="'+(i===ccol)+'" style="background:'+g+'"></button>').join('')}
function cops(){if(!ecard){$('cops').innerHTML='';return}const l=items.filter(i=>i.card===ecard.id&&!i.demo).map(i=>({...i,s:-1})).concat(incs.filter(i=>i.card===ecard.id).map(i=>({...i,s:1}))).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts).slice(0,6);
  $('cops').innerHTML='<p class="ih">'+ct('ops')+'</p>'+(l.length?l.map(i=>{const d=parse(i.date),n=i.s>0?(i.note||(IT[i.t]||IT.other).n):(i.note||(CAT[i.cat]||CAT.other).n);return '<div class="irow"><span class="rt"><b>'+esc(n)+'</b><span>'+d.getDate()+' '+MONG[d.getMonth()]+'</span></span><span class="amt" style="color:'+(i.s>0?'var(--neon)':'inherit')+'">'+(i.s>0?'+':'−')+rub(i.amt)+'</span></div>'}).join(''):'<p class="ih">'+ct('noops')+'</p>')}
function openCard(c){ecard=c||null;ccol=c?(c.color||0):cards.length%CCOL.length;$('ctl').textContent=c?ct('editT'):ct('addT');
  $('cl-name').textContent=ct('name');$('cl-l4').textContent=ct('l4');$('cl-bal').textContent=ct('bal');$('c-name').placeholder=ct('namePh');
  $('c-name').value=c?c.name:'';$('c-l4').value=c?(c.last4||''):'';$('c-bal').value=c?String(cardBal(c)).replace('.',','):'';$('c-bal').placeholder='0';
  $('cerr').textContent='';$('c-hint').textContent=ct('hint');$('cdel').hidden=!c;$('cdel').textContent=ct('del');delete $('cdel').dataset.sure;$('csave').textContent=ct('save');
  swatch();cprev();cops();$('cscrim').classList.add('on');if(!c)setTimeout(()=>$('c-name').focus(),60)}
$('cardsrow').addEventListener('click',e=>{if(e.target.closest('#addcard'))return openCard();if(e.target.closest('#smscard'))return openSms();const b=e.target.closest('[data-card]');if(b){const c=cards.find(x=>x.id===b.dataset.card);if(c)openCard(c)}});
$('c-col').addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(!b)return;ccol=+b.dataset.col;swatch();cprev()});
$('c-l4').addEventListener('input',()=>{const d=$('c-l4').value.replace(/\D/g,'');if(d.length>4){$('c-l4').value=d.slice(-4);$('c-hint').textContent=ct('full')}else if($('c-l4').value!==d)$('c-l4').value=d;cprev()});
$('c-name').addEventListener('input',cprev);$('c-bal').addEventListener('input',cprev);
$('cclose').addEventListener('click',()=>$('cscrim').classList.remove('on'));
$('cscrim').addEventListener('click',e=>{if(e.target===$('cscrim'))$('cscrim').classList.remove('on')});
$('cdel').addEventListener('click',()=>{if(!ecard)return;const b=$('cdel');if(!b.dataset.sure){b.dataset.sure=1;b.textContent=ct('sure');return}cards=cards.filter(c=>c!==ecard);saveLocal();render();$('cscrim').classList.remove('on')});
$('cform').addEventListener('submit',e=>{e.preventDefault();const name=$('c-name').value.trim(),l4=$('c-l4').value.replace(/\D/g,''),bv=$('c-bal').value.replace(/\s/g,'').replace(',','.'),b=bv===''?0:parseFloat(bv);
  if(!name){$('cerr').textContent=ct('errName');return}if(l4&&l4.length!==4){$('cerr').textContent=ct('errL4');return}if(isNaN(b)){$('cerr').textContent=ct('errBal');return}
  if(ecard){const delta=cardBal(ecard)-ecard.amt;Object.assign(ecard,{name,last4:l4,color:ccol,amt:Math.round((b-delta)*100)/100});fxNew(ecard)}
  else{const c=fxNew({id:uid(),name,last4:l4,color:ccol,amt:Math.round(b*100)/100,date:ymd(new Date()),ts:Date.now()});cards.push(c);setLast(c.id)}
  saveLocal();render();$('cscrim').classList.remove('on');buddy(ct('saved'),'joy')});
/* SMS parsing */
function numParse(s){s=s.replace(/[\s\u00a0]/g,'');if(s.includes(',')&&s.includes('.'))s=s.replace(/,/g,'');else if(/,\d{3}(?!\d)/.test(s)&&!/,\d{1,2}$/.test(s))s=s.replace(/,/g,'');else s=s.replace(',','.');return parseFloat(s)}
const CURW={UZS:/^(uzs|сум|сўм|so'?m|soum|sum)$/i,USD:/^(usd|\$)$/i,RUB:/^(rub|rur|руб|₽)$/i,EUR:/^(eur|€)$/i,KZT:/^(kzt|₸)$/i};
function curOf(w){for(const k in CURW)if(CURW[k].test(w))return k;return ''}
const GC=[['shop',/uzum|wildberries|ozon|aliexpress|mediapark|texnomart|zara|waikiki|kiyim|одежд|mall|shop|store|магазин|savdo markaz/],['food',/korzinka|makro|havas|baraka|supermarket|market|produkt|продукт|oziq|carrefour|grocery|non ?voyxona/],['cafe',/kafe|cafe|coffee|кофе|restoran|restaurant|ресторан|evos|kfc|bellissimo|oqtepa|lavash|chayxana|choyxona|burger|pizza|pitsa|safia|starbucks|mcdonald/],['trans',/yandex ?go|taxi|такси|taksi|uber|mytaxi|metro|метро|benzin|бензин|azs|азс|neft|ayoqilg|parking|temir yo|avtobus/],['health',/apteka|аптек|dorixona|pharm|klinik|clinic|клиник|stomat|medic/],['phone',/beeline|ucell|uzmobile|mobiuz|humans|uztelecom|internet|turon|sarkor|comnet/],['fun',/kino|cinema|кино|playstation|steam|netflix|spotify|youtube|magic city|bowling/],['home',/kommunal|коммунал|hududgaz|\bgaz\b|elektr|энерг|issiq|\bsuv\b|suvoqova|vodokanal|toza hudud|ijara|аренд/]];
function guessCat(s){for(const [c,r] of GC)if(r.test(s))return c;return 'other'}
/* что за SMS: доход или трата. Сильные слова важнее слабых; если есть и те и другие — что раньше в тексте */
const SMS_SKIP=/(kod|код|code|parol|пароль|otp)[^\n]{0,40}\b\d{4,8}\b|tasdiqlash kodi|kodni hech|никому не сообщ|nikomu ne soob|не сообщайте|ne soobsh|otkaz|отказ|отклон|rad etildi|declined|rejected|недостаточно|nedostatochno|yetarli emas|insufficient|blokir|блокир/i;
const SMS_SAL=/zarplat|зарплат|заработн|zarabotn|ish ?haqi|maosh|oylik maosh|\bavans|\bаванс|salary|payroll/i;
const SMS_INC=/zachisl|зачисл|popoln|пополн|поступ|tushdi|tushum|kirim|credited|received|qaytarildi|возврат|vozvrat|refund|cashback|keshbek|кэшбэк|кешбэк|kartangizga|hisobingizga|на вашу карту|na vashu kartu|to'ldiril|toldiril|refill|top.?up|qabul qilindi/i;
const SMS_EXP=/pokupka|покупк|oplat|оплат|spisan|списан|xarid|to'lov|tolov|yechil|chiqim|снят|snyat|purchase|payment|debit|withdraw/i;
const SMS_INCW=/perevod na|перевод на|qabul/i,SMS_EXPW=/perevod s|перевод с|o'tkazma|otkazma|transfer/i;
function smsType(t){const fi=(re)=>{const m=re.exec(t);return m?m.index:-1};
  const i=fi(SMS_INC),e=fi(SMS_EXP);
  if(i>=0&&e<0)return 'inc';if(e>=0&&i<0)return 'exp';if(i>=0&&e>=0)return i<e?'inc':'exp';
  if(SMS_SAL.test(t))return 'inc';
  const iw=fi(SMS_INCW),ew=fi(SMS_EXPW);if(iw>=0&&(ew<0||iw<ew))return 'inc';return 'exp'}
function parseSms(t){
  t=String(t||'').replace(/\u00a0/g,' ');const low=t.toLowerCase();
  if(SMS_SKIP.test(t))return null;  // коды подтверждения, отказы, недостаточно средств
  const NUM="(\\d{1,3}(?:[ ,]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)",CW="(UZS|USD|RUB|RUR|EUR|KZT|сум|сўм|so'?m|soum|sum|руб\\.?|\\$|€|₽|₸)";
  const re=new RegExp(NUM+"\\s*"+CW+"(?![a-zа-я])|"+CW+"\\s*"+NUM,'gi');
  const cands=[];let m;
  while((m=re.exec(t))){const num=m[1]||m[4],cw=(m[2]||m[3]||'').replace('.','');const v=numParse(num);if(!(v>0))continue;
    const before=low.slice(Math.max(0,m.index-30),m.index).replace(/(?:\*+|•+|x{2,})\d{4}/g,'');const isBal=/(баланс|balans|balance|остат|ostat|qoldiq|dostupn|доступн|mavjud|limit|лимит)[^0-9]*$/.test(before);
    cands.push({v,cur:curOf(cw)||ccy,isBal,i:m.index})}
  let pick=cands.find(c=>!c.isBal);
  if(!pick){const m2=/(summa|сумма|amount|miqdor)[^0-9]{0,8}(\d[\d ,.]*\d|\d)/i.exec(t);if(m2){const v=numParse(m2[2]);if(v>0)pick={v,cur:ccy,i:m2.index}}}
  if(!pick)return null;
  const bal=cands.find(c=>c.isBal);
  const l4m=/(?:\*+|•+|x{2,}|\.{2,}|карт[аеуы]?\s*№?\s*|karta\s*|card\s*)(\d{4})(?!\d)/i.exec(t);
  const type=smsType(t),it=type==='inc'?(SMS_SAL.test(t)?'salary':'other'):'';
  const STOP=/^(UZS|USD|RUB|RUR|EUR|KZT|SUM|HUMO|HUMOCARD|UZCARD|UZKART|VISA|MASTERCARD|MASTER|CARD|KARTA|BALANS|BALANCE|POKUPKA|OPLATA|SPISANIE|POPOLNENIE|ZACHISLENIE|SUMMA|DATA|VREMYA|TASHKENT|TOSHKENT|UZB|UZ|OK|SMS|KOD|CODE|PAYMENT|PURCHASE|DEBIT|CREDIT|ОПЛАТА|ПОКУПКА|СПИСАНИЕ|ПОПОЛНЕНИЕ|БАЛАНС|КАРТА|СУМ|СУММА|ДОСТУПНО|ОСТАТОК|XARID|TO'LOV)$/;
  let note='';const caps=t.match(/[A-ZА-ЯЁ][A-ZА-ЯЁ0-9&'.\- ]{2,40}/g)||[];
  for(const c of caps){const words=c.trim().split(/\s+/).map(x=>x.replace(/[.\-]+$/,'')).filter(x=>x.length>1&&!STOP.test(x)&&!/^\d/.test(x));if(words.join('').replace(/[^A-ZА-ЯЁ]/g,'').length>=3){note=words.join(' ');break}}
  note=note.slice(0,40).toLowerCase().replace(/(^|\s)\S/g,s=>s.toUpperCase());
  return {type,it,amount:pick.v,cur:pick.cur,last4:l4m?l4m[1]:'',note,cat:guessCat(low),balance:bal?bal.v:null,balCur:bal?bal.cur:''};
}
function syncBal(c,p){if(!c||p.balance==null)return;const target=conv(p.balance,p.balCur||ccy,ccy),now=cardBal(c);c.amt=Math.round((c.amt+target-now)*100)/100;fxNew(c)}
function addParsed(p,date){dropDemo();const c=p.last4?cards.find(x=>x.last4===p.last4):null;
  const o={id:uid(),amt:p.amount,note:p.note,date,ts:Date.now(),card:c?c.id:'',src:'sms'};o.oa=p.amount;o.oc=CUR[p.cur]?p.cur:ccy;fx(o);
  if(p.type==='inc'){o.t=IT[p.it]?p.it:'other';incs.push(o)}else{o.cat=p.cat;items.push(o)}syncBal(c,p)}
function fillParsed(p){const c=p.last4?cards.find(x=>x.last4===p.last4):null,a=Math.round(conv(p.amount,p.cur,ccy)*100)/100,v=String(a).replace('.',',');
  if(p.type==='inc'){openInc();selIT=IT[p.it]?p.it:'other';ichips();$('f-bud').value=v;$('f-inote').value=p.note;if(c){selICard=c.id;renderCC()}}
  else{openForm();$('f-amt').value=v;$('f-note').value=p.note;selCat=p.cat;chips();if(c){selCard=c.id;renderCC()}}
  pendSync=c&&p.balance!=null?{c,p}:null}
let pendSync=null;
function afterSave(sc){setTimeout(()=>{if(pendSync&&!$(sc).classList.contains('on')){syncBal(pendSync.c,pendSync.p);saveLocal();render()}if(!$(sc).classList.contains('on'))pendSync=null},0)}
$('form').addEventListener('submit',()=>afterSave('scrim'));$('bform').addEventListener('submit',()=>afterSave('bscrim'));
function openSms(){$('stl').textContent=ct('smsT');$('s-hint').textContent=ct('smsHint');$('s-text').placeholder=ct('smsPh');$('s-text').value='';$('serr').textContent='';
  $('spaste').textContent=ct('paste');$('sparse').textContent=ct('parse');$('sauto-t').textContent=ct('autoT');$('sauto-s').textContent=ct('autoS');$('sscrim').classList.add('on')}
$('sclose').addEventListener('click',()=>$('sscrim').classList.remove('on'));
$('sscrim').addEventListener('click',e=>{if(e.target===$('sscrim'))$('sscrim').classList.remove('on')});
$('spaste').addEventListener('click',async()=>{try{const t=await navigator.clipboard.readText();if(t){$('s-text').value=t;$('serr').textContent=''}else $('serr').textContent=ct('clipErr')}catch(e){$('serr').textContent=ct('clipErr')}});
$('sform').addEventListener('submit',e=>{e.preventDefault();const p=parseSms($('s-text').value);if(!p){$('serr').textContent=ct('smsErr');return}$('sscrim').classList.remove('on');fillParsed(p)});
/* automatic SMS via iPhone Shortcuts -> Supabase */
function smsToken(){let t='';try{t=localStorage.getItem('rashody.smstoken')||''}catch(e){}if(!t){const a=new Uint8Array(16);crypto.getRandomValues(a);t=[...a].map(x=>x.toString(16).padStart(2,'0')).join('');try{localStorage.setItem('rashody.smstoken',t)}catch(e){}}return t}
function sbH(){const C=window.XOMA_CFG||{},h={apikey:C.key,'Content-Type':'application/json'};if((C.key||'').startsWith('eyJ'))h.Authorization='Bearer '+C.key;return h}
let smsBusy=false;
/* одна и та же SMS не запишется дважды (команда могла сработать два раза) */
const smsHash=t=>{t=String(t||'').replace(/\s+/g,' ').trim();let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)+t.length.toString(36)};
function smsSeen(){try{const a=JSON.parse(localStorage.getItem('rashody.smsh')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
async function pullSms(){const C=window.XOMA_CFG||{};if(!C.url||!C.key||smsBusy)return 'off';try{if(!localStorage.getItem('rashody.smsauto'))return 'off'}catch(e){return 'off'}smsBusy=true;
  try{const r=await fetch(C.url.replace(/\/$/,'')+'/rest/v1/rpc/sms_pull',{method:'POST',headers:sbH(),body:JSON.stringify({p_token:smsToken()})});if(!r.ok)return 'no';
    const rows=await r.json();let n=0;const seen=smsSeen();if(Array.isArray(rows)){for(const row of rows.sort((a,b)=>a.id-b.id)){const h=smsHash(row.body);if(seen.includes(h))continue;seen.push(h);const p=parseSms(row.body);if(!p)continue;addParsed(p,ymd(row.created_at?new Date(row.created_at):new Date()));n++}try{localStorage.setItem('rashody.smsh',JSON.stringify(seen.slice(-400)))}catch(e){}}
    if(n){const t=new Date();view=new Date(t.getFullYear(),t.getMonth(),1);saveLocal();render();buddy(ct('added')+n,'joy')}return 'ok'}
  catch(e){return 'err'}finally{smsBusy=false}}
function crow(l,v){return '<div class="ih" style="margin:12px 0 0">'+esc(l)+'</div><div class="copyrow"><code>'+esc(v)+'</code><button type="button" class="sbtn" data-copy="'+esc(v)+'">'+ct('copy')+'</button></div>'}
const SC={ru:{s1:'Установить команду',s1d:'Нажми кнопку — твой код скопируется и откроются «Команды». Нажми «Добавить команду», а когда спросит код — просто вставь его.',btn:'📲 Установить команду',s2:'Включить автоматизацию',s2d:'«Команды» → <b>Автоматизация</b> → <b>+</b> → <b>Сообщение</b> → в «Отправитель» выбери банк (или в «Сообщение содержит» напиши <b>UZS</b>) → <b>Выполнять сразу</b> → <b>Далее</b> → выбери команду <b>Xomacheck SMS</b>.',why:'iPhone не разрешает приложениям самим включать автоматизации — этот шаг нужен один раз.',adv:'Настроить вручную'},
uz:{s1:"Buyruqni o'rnatish",s1d:"Tugmani bosing — kodingiz nusxalanadi va «Shortcuts» ochiladi. «Add Shortcut» ni bosing, kod so'ralganda shunchaki qo'ying.",btn:"📲 Buyruqni o'rnatish",s2:'Avtomatlashtirishni yoqish',s2d:"«Shortcuts» → <b>Automation</b> → <b>+</b> → <b>Message</b> → «Sender» da bankni tanlang (yoki «Message contains» ga <b>UZS</b> yozing) → <b>Run Immediately</b> → <b>Next</b> → <b>Xomacheck SMS</b> buyrug'ini tanlang.",why:"iPhone ilovalarga avtomatlashtirishni o'zi yoqishga ruxsat bermaydi — bu qadam bir marta kerak.",adv:"Qo'lda sozlash"},
en:{s1:'Install the shortcut',s1d:'Tap the button — your code is copied and Shortcuts opens. Tap “Add Shortcut”, and when it asks for the code just paste it.',btn:'📲 Install shortcut',s2:'Turn on the automation',s2d:'Shortcuts → <b>Automation</b> → <b>+</b> → <b>Message</b> → in “Sender” pick your bank (or type <b>UZS</b> in “Message contains”) → <b>Run Immediately</b> → <b>Next</b> → choose the <b>Xomacheck SMS</b> shortcut.',why:'iPhone does not let apps turn on automations by themselves — this step is needed once.',adv:'Set up manually'}};
async function openAuto(){try{localStorage.setItem('rashody.smsauto','1')}catch(e){}const C=window.XOMA_CFG||{},S=SC[L]||SC.ru;
  const manual=ct('steps')+crow(ct('lUrl'),(C.url||'').replace(/\/$/,'')+'/rest/v1/sms_inbox')+crow('apikey',C.key||'')+crow(ct('lTok'),smsToken());
  $('xtl').textContent=ct('autoT');$('xbody').innerHTML=(C.shortcut?'<ol class="xs"><li><b>'+S.s1+'</b><br>'+S.s1d+'<button type="button" class="btn" id="xinst" style="display:block;width:100%;margin-top:10px">'+S.btn+'</button></li><li><b>'+S.s2+'</b><br>'+S.s2d+'</li></ol><p class="ih">'+S.why+'</p><details style="margin-top:12px"><summary class="ih" style="cursor:pointer">'+S.adv+'</summary>'+manual+'</details>':manual)+'<p class="ih">'+ct('tokNote')+'</p><p class="ih" id="xstat"></p>';
  $('sscrim').classList.remove('on');$('xscrim').classList.add('on');const s=await pullSms();$('xstat').textContent=s==='ok'?ct('stOk'):s==='no'?ct('stNo'):ct('stOff')}
$('xbody').addEventListener('click',e=>{if(!e.target.closest('#xinst'))return;const C=window.XOMA_CFG||{};try{navigator.clipboard.writeText(smsToken()).catch(()=>{})}catch(x){}window.open(C.shortcut,'_blank')});
$('sauto').addEventListener('click',openAuto);
$('xclose').addEventListener('click',()=>$('xscrim').classList.remove('on'));
$('xscrim').addEventListener('click',e=>{if(e.target===$('xscrim'))$('xscrim').classList.remove('on')});
$('xbody').addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent=ct('copied')}catch(x){const r=document.createRange();r.selectNodeContents(b.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(r)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const id of ['cscrim','sscrim','xscrim'])$(id).classList.remove('on')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pullSms()});setInterval(()=>{if(!document.hidden)pullSms()},30000);
/* ===== AI assistant: local analysis, tips and forecasts ===== */
const ME_NAME='Xoma';
const AT={ru:{
hello:'Привет! Это Xoma 👋 Я сделал это приложение и сам посмотрю на твои деньги: где утекает, сколько останется и как отложить больше. Спрашивай что угодно про траты, доходы, накопления и долги — или жми кнопки ниже.',
empty:'Пока мне не на что смотреть 🙂 Добавь несколько трат и доход — и я сразу посчитаю прогноз и подскажу, где сэкономить.',
demo:'Сейчас на экране примеры трат, считаю по ним. Добавь свои — и я переключусь на твои данные.',
q_fc:'📈 Прогноз',q_tips:'💡 Как сэкономить',q_day:'🎯 Лимит на день',q_next:'🔮 Следующий месяц',q_cmp:'⚖ Сравни с прошлым',q_goal:'🏦 Накопить 5 млн',q_trend:'📅 По месяцам',q_sum:'📊 Разбор месяца',q_big:'💸 Крупные траты',q_week:'🗓 Эта неделя',q_inc:'💵 Доходы',q_cush:'🛟 Подушка',q_help:'❓ Что ты умеешь',
fc_title:'<b>Прогноз до конца месяца</b>',fc_spent:'Сейчас {0}-е число, ты уже потратил <b>{1}</b> — это примерно {2} в день.',fc_end:'Если темп сохранится, к концу месяца выйдет около <b>{0}</b>.',fc_vs:'Это на {0}% {1}, чем в среднем за прошлые месяцы ({2}).',more:'больше',less:'меньше',fc_cats:'Куда уйдут деньги к концу месяца:',fc_inc:'Доход за месяц: <b>{0}</b>.',fc_debt:'Ещё платежи по долгам: {0}.',fc_left:'В итоге останется примерно <b>{0}</b> 👍 Советую сразу отложить хотя бы половину.',fc_over:'Не хватит примерно <b>{0}</b> ⚠ Чтобы уложиться, до конца месяца держись в пределах <b>{1}</b> в день.',fc_noinc:'Доход за этот месяц не указан — впиши его зелёным «+», и я посчитаю, сколько останется.',
nx_title:'<b>Прогноз на {0}</b>',nx_exp:'Траты: около <b>{0}</b>',nx_inc:'Доход: около <b>{0}</b>',nx_bal:'Можно отложить: <b>{0}</b> 💰 Это {1}% дохода.',nx_neg:'Минус: <b>{0}</b> — лучше заранее урезать необязательные траты.',nx_basis:'Считал по среднему за последние {0} мес.',nx_basis1:'Данных пока мало, считал по текущему месяцу — со временем прогноз будет точнее.',nx_cats:'Скорее всего больше всего уйдёт на:',
day_ok:'До конца месяца ({0} дн.) можно тратить до <b>{1}</b> в день — так уложишься в доход.',day_save:'Если хочешь отложить 10% дохода ({0}) — держись в пределах <b>{1}</b> в день.',day_now:'Сейчас ты в среднем тратишь {0} в день.',day_over:'Бюджет этого месяца уже превышен на <b>{0}</b>. Пару дней лучше обойтись только самым нужным.',
sum_title:'<b>Разбор: {0}</b>',sum_line:'Потрачено <b>{0}</b>, доход <b>{1}</b>, покупок: {2}.',sum_avg:'Средний чек — {0}, в среднем в день — {1}.',sum_rate:'Ты сохраняешь {0}% дохода.',sum_top:'Куда ушли деньги:',sum_wd:'Самый «дорогой» день недели — <b>{0}</b>.',sum_big:'Самая крупная трата: {0} — {1}.',
tips_title:'<b>Мои советы тебе 💡</b>',
t_over:'Ты идёшь к перерасходу на {0}. Держись в пределах {1} в день до конца месяца — и всё будет ок.',
t_share:'На «{0}» уходит {1}% всех трат. Сократишь на 20% — сэкономишь ~{2} в месяц, а за год это ~{3}.',
t_grow:'Траты на «{0}» выросли на {1}% по сравнению с обычным месяцем (+{2}). Посмотри, что изменилось — часто это пара спонтанных покупок.',
t_small:'{0} мелких покупок в этом месяце дали в сумме {1}. Мелочи незаметно съедают бюджет — попробуй неделю без перекусов и кофе навынос.',
t_fun:'Кафе, покупки и развлечения — {0}% твоих трат. По правилу 50/30/20 на «хотелки» лучше тратить не больше 30%.',
t_save:'Откладывай 10% дохода (~{0}) сразу в день зарплаты, ещё до трат. Так за год соберётся ~{1}.',
t_good:'Ты молодец! Если так продолжится, в конце месяца останется ~{0}. Отложи часть сразу, пока не потратил.',
t_wd:'Больше всего ты тратишь в день недели «{0}». Планируй его заранее: список покупок и лимит.',
t_noinc:'Впиши свой доход — тогда я скажу, сколько можно тратить в день и сколько откладывать.',
t_debt:'Платежи по долгам в этом месяце: {0}. Сначала закрывай долг с самым большим процентом.',
t_cafe:'Готовить дома 2–3 раза в неделю вместо кафе — самый простой способ сэкономить.',
t_24h:'Перед покупкой дороже {0} выжди 24 часа. Половина «очень нужных» вещей потом уже не нужна.',
t_default:'Записывай каждую трату — через месяц я дам точные советы.',
cat_line:'В этом месяце: <b>{0}</b> (покупок: {1}, в среднем {2}).',cat_share:'Это {0}% всех твоих трат.',cat_avg:'Обычно в месяц: {0}.',cat_fc:'Прогноз до конца месяца: {0}.',cat_none:'В этом месяце трат на «{0}» нет.',cat_last:'Последние траты:',cat_cut:'Если урезать на 20%, сэкономишь ~{0} в месяц.',
inc_title:'<b>Доходы</b>',inc_line:'В этом месяце: <b>{0}</b>.',inc_avg:'В среднем за месяц: {0}.',inc_none:'Доход пока не записан. Нажми зелёный «+», чтобы добавить.',inc_by:'По источникам:',inc_next:'На {0} жду доход около <b>{1}</b>.',
cmp_title:'<b>Сравнение с прошлым месяцем</b>',cmp_same:'За первые {0} дн. этого месяца: <b>{1}</b>, за те же дни прошлого: <b>{2}</b>.',cmp_up:'Ты тратишь на {0}% больше 📈',cmp_down:'Ты тратишь на {0}% меньше 📉 Так держать!',cmp_eq:'Примерно одинаково.',cmp_full:'Весь прошлый месяц: {0}.',cmp_cats:'Сильнее всего изменились:',cmp_none:'За прошлый месяц данных нет — сравнить пока не с чем.',
big_title:'<b>Самые крупные траты за месяц</b>',big_share:'Эти {0} покупок — {1}% всех трат.',big_none:'В этом месяце трат пока нет.',
wk_title:'<b>{0}</b>',wk_today:'Сегодня',wk_yday:'Вчера',wk_week:'Эта неделя',wk_sum:'Потрачено <b>{0}</b> (покупок: {1}).',wk_none:'Трат нет 👌',wk_lim:'Твой дневной лимит сейчас — {0}.',
tr_title:'<b>Динамика по месяцам</b>',tr_line:'{0}: траты {1}, доход {2}',tr_avg:'В среднем: траты {0}, доход {1}.',tr_up:'Траты растут — стоит присмотреться.',tr_dn:'Траты снижаются — отличная работа 👏',
goal_title:'<b>Цель: накопить {0}</b>',goal_save:'Сейчас ты в среднем можешь откладывать <b>{0}</b> в месяц.',goal_m:'С таким темпом соберёшь примерно за <b>{0} мес.</b>',goal_plan:'Чтобы успеть за 6 мес., откладывай {0} в месяц (~{1} в день), за 12 мес. — {2} в месяц.',goal_neg:'Сейчас доход почти весь уходит на траты, поэтому копить не из чего. Начни с малого: срежь самую большую категорию на 20% — это ~{0} в месяц.',goal_tip:'Совет: открой отдельный счёт и переводи туда деньги в день зарплаты.',goal_nonum:'Напиши сумму цели, например: «хочу накопить 5 млн» — и я посчитаю срок и план.',
af_title:'<b>Хватит ли на покупку {0}?</b>',af_yes:'Да ✅ К концу месяца у тебя останется ~{0}, после покупки будет ~{1}.',af_tight:'Хватит, но впритык ⚠ После покупки останется всего ~{0}. Лучше подождать или поискать дешевле.',af_no:'Сейчас не хватает ~{0} ❌',af_wait:'Если откладывать {0} в месяц, соберёшь примерно за {1} мес.',af_noinc:'Впиши доход — тогда я скажу, хватит ли.',af_nonum:'Напиши цену, например: «хватит ли на телефон за 3 млн?»',af_tip:'Не бери в кредит то, что можно накопить за пару месяцев — переплата съест всю выгоду.',
dbt_title:'<b>Твои долги</b>',dbt_line:'{0}: осталось {1}{2}',dbt_mon:', в этом месяце внести {0}',dbt_total:'Всего осталось: <b>{0}</b>.',dbt_none:'Долгов нет 🎉 Так и держи.',dbt_tip:'Сначала гаси долг с самым высоким процентом, по остальным — минимальные платежи.',
cu_title:'<b>Подушка безопасности</b>',cu_line:'Это запас на 3–6 месяцев жизни, если вдруг пропадёт доход.',cu_need:'Для тебя это <b>{0}</b> – <b>{1}</b> (твои траты ~{2} в месяц).',cu_time:'Если откладывать {0} в месяц, минимальную подушку соберёшь за ~{1} мес.',cu_tip:'Держи её отдельно от карты, на которую тратишь.',
inv_title:'<b>Про вложения</b>',inv_1:'Сначала собери подушку безопасности на 3–6 месяцев трат.',inv_2:'Потом закрой дорогие долги — их процент почти всегда выше дохода от вложений.',inv_3:'Дальше можно рассматривать вклады в банке и другие варианты, но никогда не вкладывай последние деньги.',inv_d:'Я не финансовый консультант — это общие правила. Для конкретных решений спроси специалиста.',
rate_title:'<b>Сколько ты сохраняешь</b>',rate_line:'В этом месяце ожидаю: доход {0}, траты {1} — это <b>{2}%</b> дохода в запас.',rate_good:'Отлично! 20% и больше — хороший уровень.',rate_mid:'Неплохо, но целься в 20%.',rate_bad:'Пока почти ничего не остаётся. Начни хотя бы с 5–10%.',
help:'<b>Что я умею</b><ul><li>Прогноз трат и остатка до конца месяца и на следующий месяц</li><li>Советы, где сэкономить</li><li>Лимит трат на день</li><li>Сравнение с прошлым месяцем и динамика по месяцам</li><li>Траты по категориям: «сколько на кафе?», «транспорт»</li><li>Сегодня, вчера, эта неделя, крупные траты</li><li>Накопления: «хочу накопить 5 млн»</li><li>Покупки: «хватит ли на телефон за 3 млн?»</li><li>Долги, подушка безопасности, вложения, процент сбережений</li></ul>',
thanks:'Всегда пожалуйста 🙌 Если что — я тут.',
unk:'Не совсем понял вопрос 🤔 Попробуй так: «прогноз», «как сэкономить», «сколько на кафе», «сравни с прошлым месяцем», «хочу накопить 5 млн», «хватит ли на телефон за 3 млн». Или нажми «Что ты умеешь».',
ph:'Спроси про свои деньги…',title:'✨ Xoma-помощник',card:'Xoma-помощник',cardsub:'Xoma подскажет, как сэкономить, и спрогнозирует траты',send:'Отправить',you:'Вы',
mo:'мес.'
},uz:{
hello:"Salom! Bu Xoma 👋 Bu ilovani men yaratdim va pullaringizni o'zim ko'rib chiqaman: qayerga ketyapti, qancha qoladi va qanday ko'proq jamg'arish mumkin. Xarajat, daromad, jamg'arma va qarzlar haqida xohlagan savolni bering — yoki pastdagi tugmalarni bosing.",
empty:"Hozircha ko'radigan narsa yo'q 🙂 Bir nechta xarajat va daromad qo'shing — darhol prognoz qilib, qayerda tejash mumkinligini aytaman.",
demo:"Hozir ekranda namunaviy xarajatlar, shular bo'yicha hisoblayapman. O'zingiznikini qo'shing — men sizning ma'lumotlaringizga o'taman.",
q_fc:'📈 Prognoz',q_tips:'💡 Qanday tejash',q_day:'🎯 Kunlik limit',q_next:'🔮 Keyingi oy',q_cmp:"⚖ O'tgan oy bilan",q_goal:"🏦 5 mln jamg'arish",q_trend:"📅 Oylar bo'yicha",q_sum:'📊 Oy tahlili',q_big:'💸 Katta xarajatlar',q_week:'🗓 Shu hafta',q_inc:'💵 Daromadlar',q_cush:'🛟 Zaxira',q_help:'❓ Nima qila olasan',
fc_title:'<b>Oy oxirigacha prognoz</b>',fc_spent:"Bugun {0}-sana, siz allaqachon <b>{1}</b> sarfladingiz — kuniga taxminan {2}.",fc_end:"Shu sur'atda oy oxirida taxminan <b>{0}</b> bo'ladi.",fc_vs:"Bu o'tgan oylar o'rtachasidan ({2}) {0}% {1}.",more:"ko'p",less:'kam',fc_cats:'Oy oxirigacha pul qayerga ketadi:',fc_inc:'Oylik daromad: <b>{0}</b>.',fc_debt:"Yana qarz to'lovlari: {0}.",fc_left:'Natijada taxminan <b>{0}</b> qoladi 👍 Kamida yarmini darhol chetga qo\'ying.',fc_over:"Taxminan <b>{0}</b> yetmaydi ⚠ Sig'ish uchun oy oxirigacha kuniga <b>{1}</b> dan oshirmang.",fc_noinc:"Bu oy daromadi kiritilmagan — yashil «+» bilan kiriting, qancha qolishini hisoblab beraman.",
nx_title:'<b>{0} uchun prognoz</b>',nx_exp:'Xarajatlar: taxminan <b>{0}</b>',nx_inc:'Daromad: taxminan <b>{0}</b>',nx_bal:"Jamg'arish mumkin: <b>{0}</b> 💰 Bu daromadning {1}% i.",nx_neg:'Minus: <b>{0}</b> — keraksiz xarajatlarni oldindan qisqartiring.',nx_basis:"Oxirgi {0} oy o'rtachasi bo'yicha hisobladim.",nx_basis1:"Ma'lumot hozircha kam, joriy oy bo'yicha hisobladim — vaqt o'tib prognoz aniqroq bo'ladi.",nx_cats:"Eng ko'p ketishi mumkin:",
day_ok:"Oy oxirigacha ({0} kun) kuniga <b>{1}</b> gacha sarflash mumkin — shunda daromadga sig'asiz.",day_save:"Daromadning 10% ini ({0}) jamg'armoqchi bo'lsangiz — kuniga <b>{1}</b> dan oshirmang.",day_now:"Hozir kuniga o'rtacha {0} sarflayapsiz.",day_over:"Bu oy byudjeti <b>{0}</b> ga oshib ketdi. Bir necha kun faqat eng keraklisini oling.",
sum_title:'<b>Tahlil: {0}</b>',sum_line:'Sarflandi <b>{0}</b>, daromad <b>{1}</b>, xaridlar: {2}.',sum_avg:"O'rtacha chek — {0}, kuniga o'rtacha — {1}.",sum_rate:"Daromadning {0}% ini saqlab qolyapsiz.",sum_top:'Pul qayerga ketdi:',sum_wd:"Eng «qimmat» hafta kuni — <b>{0}</b>.",sum_big:'Eng katta xarajat: {0} — {1}.',
tips_title:'<b>Sizga maslahatlarim 💡</b>',
t_over:"Oy oxirida {0} ortiqcha sarf bo'lishi mumkin. Oy oxirigacha kuniga {1} dan oshirmang — hammasi joyida bo'ladi.",
t_share:"«{0}» ga barcha xarajatlarning {1}% i ketyapti. 20% ga qisqartirsangiz, oyiga ~{2}, yiliga esa ~{3} tejaysiz.",
t_grow:"«{0}» xarajatlari odatdagi oyga nisbatan {1}% ga oshdi (+{2}). Nima o'zgarganini ko'ring — ko'pincha bu bir-ikki o'ylanmagan xarid.",
t_small:"Bu oy {0} ta mayda xarid jami {1} bo'ldi. Mayda narsalar byudjetni bilintirmay yeydi — bir hafta gazak va olib ketiladigan qahvasiz yashab ko'ring.",
t_fun:"Kafe, xaridlar va ko'ngilochar — xarajatlaringizning {0}% i. 50/30/20 qoidasiga ko'ra «xohishlar» ga 30% dan ko'p sarflamagan ma'qul.",
t_save:"Daromadning 10% ini (~{0}) maosh kuni, sarflashdan oldin chetga qo'ying. Bir yilda ~{1} yig'iladi.",
t_good:"Barakalla! Shunday davom etsa, oy oxirida ~{0} qoladi. Sarflab yubormasdan bir qismini darhol jamg'aring.",
t_wd:"Eng ko'p sarf «{0}» kuni bo'ladi. Bu kunni oldindan rejalang: xaridlar ro'yxati va limit.",
t_noinc:"Daromadingizni kiriting — shunda kuniga qancha sarflash va qancha jamg'arish mumkinligini aytaman.",
t_debt:"Bu oy qarz to'lovlari: {0}. Avval foizi eng yuqori qarzni yoping.",
t_cafe:"Haftada 2–3 marta kafe o'rniga uyda ovqat qilish — tejashning eng oson yo'li.",
t_24h:"{0} dan qimmat xariddan oldin 24 soat kuting. «Juda kerakli» narsalarning yarmi keyin kerak bo'lmay qoladi.",
t_default:"Har bir xarajatni yozib boring — bir oydan keyin aniq maslahatlar beraman.",
cat_line:"Bu oy: <b>{0}</b> (xaridlar: {1}, o'rtacha {2}).",cat_share:'Bu barcha xarajatlaringizning {0}% i.',cat_avg:'Odatda oyiga: {0}.',cat_fc:'Oy oxirigacha prognoz: {0}.',cat_none:"Bu oy «{0}» ga xarajat yo'q.",cat_last:'Oxirgi xarajatlar:',cat_cut:"20% ga qisqartirsangiz, oyiga ~{0} tejaysiz.",
inc_title:'<b>Daromadlar</b>',inc_line:'Bu oy: <b>{0}</b>.',inc_avg:"Oyiga o'rtacha: {0}.",inc_none:"Daromad hali yozilmagan. Qo'shish uchun yashil «+» ni bosing.",inc_by:"Manbalar bo'yicha:",inc_next:"{0} oyida taxminan <b>{1}</b> kutyapman.",
cmp_title:"<b>O'tgan oy bilan solishtirish</b>",cmp_same:"Bu oyning birinchi {0} kunida: <b>{1}</b>, o'tgan oyning shu kunlarida: <b>{2}</b>.",cmp_up:"{0}% ko'proq sarflayapsiz 📈",cmp_down:'{0}% kamroq sarflayapsiz 📉 Barakalla!',cmp_eq:'Taxminan bir xil.',cmp_full:"O'tgan oy jami: {0}.",cmp_cats:"Eng ko'p o'zgarganlar:",cmp_none:"O'tgan oy bo'yicha ma'lumot yo'q — hozircha solishtirib bo'lmaydi.",
big_title:'<b>Oyning eng katta xarajatlari</b>',big_share:'Bu {0} ta xarid — barcha xarajatlarning {1}% i.',big_none:"Bu oy hali xarajat yo'q.",
wk_title:'<b>{0}</b>',wk_today:'Bugun',wk_yday:'Kecha',wk_week:'Shu hafta',wk_sum:'Sarflandi <b>{0}</b> (xaridlar: {1}).',wk_none:"Xarajat yo'q 👌",wk_lim:'Hozirgi kunlik limitingiz — {0}.',
tr_title:"<b>Oylar bo'yicha o'zgarish</b>",tr_line:'{0}: xarajat {1}, daromad {2}',tr_avg:"O'rtacha: xarajat {0}, daromad {1}.",tr_up:"Xarajatlar o'syapti — e'tibor bering.",tr_dn:'Xarajatlar kamayyapti — zo\'r natija 👏',
goal_title:"<b>Maqsad: {0} jamg'arish</b>",goal_save:"Hozir oyiga o'rtacha <b>{0}</b> jamg'arishingiz mumkin.",goal_m:"Shu sur'atda taxminan <b>{0} oyda</b> yig'asiz.",goal_plan:"6 oyda ulgurish uchun oyiga {0} (~kuniga {1}), 12 oyda — oyiga {2} chetga qo'ying.",goal_neg:"Hozir daromad deyarli to'liq sarflanyapti, jamg'arishga hech narsa qolmayapti. Kichikdan boshlang: eng katta kategoriyani 20% ga qisqartiring — bu oyiga ~{0}.",goal_tip:"Maslahat: alohida hisob oching va maosh kuni pulni o'sha yerga o'tkazing.",goal_nonum:"Maqsad summasini yozing, masalan: «5 mln jamg'armoqchiman» — muddat va rejani hisoblab beraman.",
af_title:'<b>{0} ga yetadimi?</b>',af_yes:'Ha ✅ Oy oxirida ~{0} qoladi, xariddan keyin ~{1} bo\'ladi.',af_tight:"Yetadi, lekin zo'rg'a ⚠ Xariddan keyin atigi ~{0} qoladi. Kutish yoki arzonroq izlash yaxshiroq.",af_no:'Hozir ~{0} yetmaydi ❌',af_wait:"Oyiga {0} jamg'arsangiz, taxminan {1} oyda yig'asiz.",af_noinc:'Daromadni kiriting — shunda yetish-yetmasligini aytaman.',af_nonum:"Narxini yozing, masalan: «3 mln lik telefonga yetadimi?»",af_tip:"Bir-ikki oyda yig'ish mumkin bo'lgan narsani kreditga olmang — ortiqcha to'lov butun foydani yeydi.",
dbt_title:'<b>Qarzlaringiz</b>',dbt_line:'{0}: qoldi {1}{2}',dbt_mon:", bu oy {0} to'lash kerak",dbt_total:'Jami qoldi: <b>{0}</b>.',dbt_none:"Qarz yo'q 🎉 Shunday davom eting.",dbt_tip:"Avval foizi eng yuqori qarzni yoping, qolganlariga minimal to'lov qiling.",
cu_title:'<b>Moliyaviy zaxira</b>',cu_line:"Bu daromad to'satdan to'xtasa, 3–6 oy yashash uchun zaxira.",cu_need:"Siz uchun bu <b>{0}</b> – <b>{1}</b> (xarajatlaringiz oyiga ~{2}).",cu_time:"Oyiga {0} jamg'arsangiz, minimal zaxirani ~{1} oyda yig'asiz.",cu_tip:'Uni sarflaydigan kartangizdan alohida saqlang.',
inv_title:'<b>Investitsiya haqida</b>',inv_1:"Avval 3–6 oylik xarajatga teng zaxira yig'ing.",inv_2:"Keyin qimmat qarzlarni yoping — ularning foizi deyarli har doim investitsiya daromadidan yuqori.",inv_3:"Shundan keyin bank omonatlari va boshqa variantlarni ko'rib chiqish mumkin, lekin hech qachon oxirgi pulni tikmang.",inv_d:"Men moliyaviy maslahatchi emasman — bu umumiy qoidalar. Aniq qarorlar uchun mutaxassisdan so'rang.",
rate_title:"<b>Qancha jamg'aryapsiz</b>",rate_line:"Bu oy kutilmoqda: daromad {0}, xarajat {1} — daromadning <b>{2}%</b> i zaxiraga.",rate_good:"Zo'r! 20% va undan ko'p — yaxshi daraja.",rate_mid:"Yomon emas, lekin 20% ni maqsad qiling.",rate_bad:"Hozircha deyarli hech narsa qolmayapti. Hech bo'lmasa 5–10% dan boshlang.",
help:"<b>Men nima qila olaman</b><ul><li>Oy oxirigacha va keyingi oy uchun xarajat va qoldiq prognozi</li><li>Qayerda tejash bo'yicha maslahatlar</li><li>Kunlik xarajat limiti</li><li>O'tgan oy bilan solishtirish va oylar bo'yicha o'zgarish</li><li>Kategoriyalar: «kafega qancha?», «transport»</li><li>Bugun, kecha, shu hafta, katta xarajatlar</li><li>Jamg'arma: «5 mln jamg'armoqchiman»</li><li>Xaridlar: «3 mln lik telefonga yetadimi?»</li><li>Qarzlar, zaxira, investitsiya, jamg'arish foizi</li></ul>",
thanks:"Arzimaydi 🙌 Kerak bo'lsa — shu yerdaman.",
unk:"Savolni to'liq tushunmadim 🤔 Masalan shunday so'rang: «prognoz», «qanday tejash», «kafega qancha», «o'tgan oy bilan solishtir», «5 mln jamg'armoqchiman», «3 mln lik telefonga yetadimi». Yoki «Nima qila olasan» ni bosing.",
ph:"Pulingiz haqida so'rang…",title:'✨ Xoma-yordamchi',card:'Xoma-yordamchi',cardsub:"Xoma tejashni o'rgatadi va xarajatlarni bashorat qiladi",send:'Yuborish',you:'Siz',
mo:'oy'
},en:{
hello:"Hi! It's Xoma 👋 I built this app, and I'll look at your money myself: where it leaks, how much will be left, and how to save more. Ask me anything about spending, income, savings and debts — or tap the buttons below.",
empty:"There's nothing to look at yet 🙂 Add a few expenses and your income, and I'll forecast right away and show where to save.",
demo:"The screen shows sample expenses, so I'm using those. Add your own and I'll switch to your data.",
q_fc:'📈 Forecast',q_tips:'💡 How to save',q_day:'🎯 Daily limit',q_next:'🔮 Next month',q_cmp:'⚖ Vs last month',q_goal:'🏦 Save 5 mln',q_trend:'📅 By month',q_sum:'📊 Month review',q_big:'💸 Big expenses',q_week:'🗓 This week',q_inc:'💵 Income',q_cush:'🛟 Safety net',q_help:'❓ What can you do',
fc_title:'<b>Forecast to month end</b>',fc_spent:"It's day {0} and you've already spent <b>{1}</b> — about {2} a day.",fc_end:"At this pace you'll reach about <b>{0}</b> by month end.",fc_vs:"That's {0}% {1} than your average of past months ({2}).",more:'more',less:'less',fc_cats:'Where the money will go by month end:',fc_inc:'Monthly income: <b>{0}</b>.',fc_debt:'Plus debt payments: {0}.',fc_left:'About <b>{0}</b> will be left 👍 I suggest saving at least half right away.',fc_over:"You'll be short about <b>{0}</b> ⚠ To make it, keep to <b>{1}</b> a day until month end.",fc_noinc:"This month's income isn't set — add it with the green «+» and I'll work out what's left.",
nx_title:'<b>Forecast for {0}</b>',nx_exp:'Expenses: about <b>{0}</b>',nx_inc:'Income: about <b>{0}</b>',nx_bal:'You can save: <b>{0}</b> 💰 That is {1}% of income.',nx_neg:'Shortfall: <b>{0}</b> — cut optional spending early.',nx_basis:'Based on the average of the last {0} months.',nx_basis1:'Not much data yet, so I used this month — the forecast gets sharper over time.',nx_cats:'Most likely the biggest items:',
day_ok:'Until month end ({0} days) you can spend up to <b>{1}</b> a day and stay within income.',day_save:'To save 10% of income ({0}) — keep to <b>{1}</b> a day.',day_now:"Right now you spend {0} a day on average.",day_over:"This month's budget is already over by <b>{0}</b>. Stick to essentials for a few days.",
sum_title:'<b>Review: {0}</b>',sum_line:'Spent <b>{0}</b>, income <b>{1}</b>, purchases: {2}.',sum_avg:'Average purchase — {0}, per day — {1}.',sum_rate:"You're keeping {0}% of income.",sum_top:'Where the money went:',sum_wd:'Most expensive weekday — <b>{0}</b>.',sum_big:'Biggest expense: {0} — {1}.',
tips_title:'<b>My tips for you 💡</b>',
t_over:"You're heading for an overspend of {0}. Keep to {1} a day until month end and you'll be fine.",
t_share:'«{0}» takes {1}% of all spending. Cut it by 20% and save ~{2} a month — ~{3} a year.',
t_grow:'Spending on «{0}» is up {1}% on a usual month (+{2}). Check what changed — often it is a couple of impulse buys.',
t_small:'{0} small purchases this month added up to {1}. Little things quietly eat the budget — try a week without snacks and takeaway coffee.',
t_fun:'Cafes, shopping and fun are {0}% of your spending. The 50/30/20 rule suggests keeping wants under 30%.',
t_save:'Put 10% of income (~{0}) aside on payday, before spending. That adds up to ~{1} in a year.',
t_good:"Well done! If it holds, ~{0} will be left at month end. Save part of it now, before it's spent.",
t_wd:'You spend the most on {0}. Plan that day ahead: a shopping list and a limit.',
t_noinc:"Add your income and I'll tell you how much to spend per day and how much to save.",
t_debt:'Debt payments this month: {0}. Pay off the highest-interest debt first.',
t_cafe:'Cooking at home 2–3 times a week instead of eating out is the easiest way to save.',
t_24h:"Before any purchase over {0}, wait 24 hours. Half of the 'must-haves' won't be needed later.",
t_default:"Log every expense — in a month I'll have precise tips.",
cat_line:'This month: <b>{0}</b> ({1} purchases, {2} on average).',cat_share:"That's {0}% of all your spending.",cat_avg:'Usually per month: {0}.',cat_fc:'Forecast to month end: {0}.',cat_none:'No «{0}» expenses this month.',cat_last:'Latest expenses:',cat_cut:'Cutting it by 20% saves ~{0} a month.',
inc_title:'<b>Income</b>',inc_line:'This month: <b>{0}</b>.',inc_avg:'Monthly average: {0}.',inc_none:'No income logged yet. Tap the green «+» to add it.',inc_by:'By source:',inc_next:'In {0} I expect about <b>{1}</b>.',
cmp_title:'<b>Compared with last month</b>',cmp_same:'First {0} days of this month: <b>{1}</b>, same days last month: <b>{2}</b>.',cmp_up:"You're spending {0}% more 📈",cmp_down:"You're spending {0}% less 📉 Keep it up!",cmp_eq:'About the same.',cmp_full:'All of last month: {0}.',cmp_cats:'Biggest changes:',cmp_none:'No data for last month yet — nothing to compare with.',
big_title:"<b>This month's biggest expenses</b>",big_share:'These {0} purchases are {1}% of all spending.',big_none:'No expenses this month yet.',
wk_title:'<b>{0}</b>',wk_today:'Today',wk_yday:'Yesterday',wk_week:'This week',wk_sum:'Spent <b>{0}</b> ({1} purchases).',wk_none:'No expenses 👌',wk_lim:'Your daily limit now is {0}.',
tr_title:'<b>Month by month</b>',tr_line:'{0}: spent {1}, income {2}',tr_avg:'Average: spent {0}, income {1}.',tr_up:'Spending is rising — worth a closer look.',tr_dn:'Spending is going down — great job 👏',
goal_title:'<b>Goal: save {0}</b>',goal_save:'Right now you can save about <b>{0}</b> a month.',goal_m:"At this pace you'll get there in about <b>{0} months</b>.",goal_plan:'To make it in 6 months, save {0} a month (~{1} a day); in 12 months — {2} a month.',goal_neg:'Right now almost all income goes on spending, so there is nothing to save. Start small: cut your biggest category by 20% — that is ~{0} a month.',goal_tip:'Tip: open a separate account and move money there on payday.',goal_nonum:"Tell me the target, e.g. 'I want to save 5 mln' — and I'll work out the time and plan.",
af_title:'<b>Can I afford {0}?</b>',af_yes:"Yes ✅ About {0} will be left at month end, ~{1} after the purchase.",af_tight:"Yes, but it's tight ⚠ Only ~{0} will be left after it. Better wait or look for cheaper.",af_no:"You're short ~{0} right now ❌",af_wait:"Saving {0} a month, you'll have it in about {1} months.",af_noinc:"Add your income and I'll tell you.",af_nonum:"Tell me the price, e.g. 'can I afford a phone for 3 mln?'",af_tip:"Don't take a loan for something you can save up for in a couple of months — interest eats the benefit.",
dbt_title:'<b>Your debts</b>',dbt_line:'{0}: {1} left{2}',dbt_mon:', pay {0} this month',dbt_total:'Total left: <b>{0}</b>.',dbt_none:'No debts 🎉 Keep it that way.',dbt_tip:'Pay off the highest-interest debt first, minimum payments on the rest.',
cu_title:'<b>Safety net</b>',cu_line:'This is 3–6 months of living costs in case income suddenly stops.',cu_need:'For you that is <b>{0}</b> – <b>{1}</b> (you spend ~{2} a month).',cu_time:"Saving {0} a month, you'll build the minimum in ~{1} months.",cu_tip:"Keep it separate from the card you spend from.",
inv_title:'<b>About investing</b>',inv_1:'First build a safety net of 3–6 months of expenses.',inv_2:'Then pay off expensive debts — their interest is almost always higher than investment returns.',inv_3:'After that you can look at bank deposits and other options, but never invest your last money.',inv_d:"I'm not a financial advisor — these are general rules. Ask a specialist for specific decisions.",
rate_title:'<b>How much you save</b>',rate_line:'Expected this month: income {0}, spending {1} — <b>{2}%</b> of income saved.',rate_good:'Great! 20% or more is a strong level.',rate_mid:'Not bad, but aim for 20%.',rate_bad:'Almost nothing is left for now. Start with at least 5–10%.',
help:"<b>What I can do</b><ul><li>Forecast spending and what's left to month end and for next month</li><li>Tips on where to save</li><li>Daily spending limit</li><li>Comparison with last month and month-by-month trends</li><li>Categories: 'how much on cafes?', 'transport'</li><li>Today, yesterday, this week, big expenses</li><li>Savings goals: 'I want to save 5 mln'</li><li>Purchases: 'can I afford a phone for 3 mln?'</li><li>Debts, safety net, investing, savings rate</li></ul>",
thanks:"You're welcome 🙌 I'm here if you need me.",
unk:"I didn't quite get that 🤔 Try: 'forecast', 'how to save', 'how much on cafes', 'compare with last month', 'I want to save 5 mln', 'can I afford a phone for 3 mln'. Or tap 'What can you do'.",
ph:'Ask about your money…',title:'✨ Xoma assistant',card:'Xoma assistant',cardsub:'Xoma shows where to save and forecasts your spending',send:'Send',you:'You',
mo:'mo.'
}};
const AX=AT[L]||AT.ru;
const at=(k,...a)=>(AX[k]||AT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const r0=v=>rub(Math.round(v));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const pct=(a,b)=>b>0?Math.round(a/b*100):0;
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const mName=mi=>{const m=((mi%12)+12)%12,y=Math.floor(mi/12);return MON[m]+(y!==new Date().getFullYear()?' '+y:'')};
const mLow=mi=>L==='en'?mName(mi):mName(mi).toLowerCase();
const cn=c=>(CAT[c]||CAT.other).n;
function aiStats(){
  const now=new Date(),cm=mIdx(now),d=now.getDate(),D=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),left=D-d;
  const own=items.filter(i=>!i.demo),isDemo=!own.length&&items.length>0,arr=own.length?own:items;
  const inM=(i,mi)=>mIdx(parse(i.date))===mi;
  const mSp=mi=>arr.filter(i=>inM(i,mi)).reduce((a,i)=>a+i.amt,0),mIn=mi=>incs.filter(i=>inM(i,mi)).reduce((a,i)=>a+i.amt,0);
  const cur=arr.filter(i=>inM(i,cm)),spent=cur.reduce((a,i)=>a+i.amt,0);
  const prevM=[];for(let k=1;k<=6&&prevM.length<3;k++){const s=mSp(cm-k);if(s>0)prevM.push({mi:cm-k,s})}
  const histAvg=avg(prevM.map(p=>p.s));
  const incCur=mIn(cm);
  const incPrev=[];for(let k=1;k<=6&&incPrev.length<3;k++){const s=mIn(cm-k);if(s>0)incPrev.push(s)}
  const incAvg=avg(incPrev),fcInc=Math.max(incCur,incAvg);
  const planned=debts.reduce((a,x)=>a+planFor(x,cm),0);
  const catCur={},catHist={},catN={};
  for(const i of cur){catCur[i.cat]=(catCur[i.cat]||0)+i.amt;catN[i.cat]=(catN[i.cat]||0)+1}
  for(const p of prevM)for(const i of arr)if(inM(i,p.mi))catHist[i.cat]=(catHist[i.cat]||0)+i.amt/prevM.length;
  const FIX={home:1,phone:1,debt:1};
  const catFc=c=>{const v=catCur[c]||0,H=catHist[c]||0;if(FIX[c])return Math.max(v,H);const h=H/30.4,r=H>0?(d>=10?.6*v/d+.4*h:.3*v/d+.7*h):v/d;return v+r*left};
  const fcCats=[...new Set([...Object.keys(catCur),...Object.keys(catHist)])];
  const fcExp=fcCats.reduce((a,c)=>a+catFc(c),0);
  const wd=[0,0,0,0,0,0,0],lim=Date.now()-90*864e5;for(const i of arr){const t=parse(i.date);if(t.getTime()>=lim)wd[t.getDay()]+=i.amt}
  const bal=fcInc-fcExp-planned;
  const pastSave=[];for(let k=1;k<=6;k++){const s=mSp(cm-k),n=mIn(cm-k);if(s>0&&n>0)pastSave.push(n-s)}
  const mSave=pastSave.length?avg([...pastSave,...(fcInc>0?[bal]:[])]):(fcInc>0?bal:0);
  const free=fcInc-spent-planned;
  return {now,cm,d,D,left,arr,cur,spent,prevM,histAvg,fcExp,fcCats,incCur,incAvg,incPrev,fcInc,planned,catCur,catHist,catN,catFc,wd,isDemo,own,inM,mSp,mIn,bal,mSave,free};
}
function aiForecast(S){
  const o=[at('fc_title'),at('fc_spent',S.d,r0(S.spent),r0(S.spent/S.d)),at('fc_end',r0(S.fcExp))];
  if(S.histAvg>0){const p=Math.round((S.fcExp/S.histAvg-1)*100);if(Math.abs(p)>=5)o.push(at('fc_vs',Math.abs(p),p>0?at('more'):at('less'),r0(S.histAvg)))}
  const top=S.fcCats.map(c=>[c,S.catFc(c)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5);
  if(top.length)o.push(at('fc_cats')+ul(top.map(([c,v])=>cn(c)+' — <b>'+r0(v)+'</b>'+((S.catCur[c]||0)<v-1?' <span style="opacity:.7">('+r0(S.catCur[c]||0)+' →)</span>':''))));
  if(S.fcInc>0){o.push(at('fc_inc',r0(S.fcInc)));if(S.planned>0)o.push(at('fc_debt',r0(S.planned)));
    if(S.bal>=0)o.push(at('fc_left',r0(S.bal)));else o.push(at('fc_over',r0(-S.bal),r0(Math.max(0,S.free)/(S.left+1))))}
  else o.push(at('fc_noinc'));
  return o.join('<br>');
}
function nextData(S){
  const base=S.prevM.length?(S.prevM.reduce((a,p)=>a+p.s,0)+S.fcExp)/(S.prevM.length+1):S.fcExp;
  const inc=S.incPrev.length?avg([...S.incPrev,...(S.incCur>0?[S.incCur]:[])]):S.incCur;
  const debt=debts.reduce((a,x)=>a+planFor(x,S.cm+1),0);
  return {base,inc,debt};
}
function aiNext(S){
  const {base,inc,debt}=nextData(S);
  const o=[at('nx_title',mLow(S.cm+1)),at('nx_exp',r0(base))];
  const cats=S.fcCats.map(c=>[c,S.prevM.length?((S.catHist[c]||0)*S.prevM.length+S.catFc(c))/(S.prevM.length+1):S.catFc(c)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4);
  if(inc>0){o.push(at('nx_inc',r0(inc)));if(debt>0)o.push(at('fc_debt',r0(debt)));const b=inc-base-debt;o.push(b>=0?at('nx_bal',r0(b),pct(b,inc)):at('nx_neg',r0(-b)))}else o.push(at('t_noinc'));
  if(cats.length)o.push(at('nx_cats')+ul(cats.map(([c,v])=>cn(c)+' — '+r0(v))));
  o.push(S.prevM.length?at('nx_basis',S.prevM.length+1):at('nx_basis1'));
  return o.join('<br>');
}
function aiDay(S){
  if(!(S.fcInc>0))return at('t_noinc');
  const days=S.left+1;
  if(S.free<=0)return at('day_over',r0(-S.free));
  const o=[at('day_ok',days,r0(S.free/days))];const sv=S.fcInc*.1;if(S.free-sv>0)o.push(at('day_save',r0(sv),r0((S.free-sv)/days)));
  if(S.spent>0)o.push(at('day_now',r0(S.spent/S.d)));
  return o.join('<br>');
}
function aiSum(S){
  const n=S.cur.length;
  const o=[at('sum_title',mName(S.cm)),at('sum_line',r0(S.spent),S.incCur>0?r0(S.incCur):'—',n)];
  if(n)o.push(at('sum_avg',r0(S.spent/n),r0(S.spent/S.d)));
  if(S.fcInc>0)o.push(at('sum_rate',Math.max(0,pct(S.bal,S.fcInc))));
  const cs=Object.entries(S.catCur).sort((a,b)=>b[1]-a[1]).slice(0,5);
  if(cs.length)o.push(at('sum_top')+ul(cs.map(([c,v])=>cn(c)+' — <b>'+r0(v)+'</b> ('+pct(v,S.spent)+'%)')));
  const big=S.cur.slice().sort((a,b)=>b.amt-a.amt)[0];if(big)o.push(at('sum_big',esc(big.note||cn(big.cat)),r0(big.amt)));
  const tot=S.wd.reduce((a,b)=>a+b,0);if(tot>0&&S.arr.length>=8){const i=S.wd.indexOf(Math.max(...S.wd));o.push(at('sum_wd',WD[i]))}
  return o.join('<br>');
}
function aiTips(S,max){
  const t=[],sum=S.spent;
  if(!(S.fcInc>0))t.push(at('t_noinc'));
  else if(S.bal<0)t.push(at('t_over',r0(-S.bal),r0(Math.max(0,S.free)/(S.left+1))));
  else if(S.bal>S.fcInc*.1)t.push(at('t_good',r0(S.bal)));
  if(sum>0){
    const cs=Object.entries(S.catCur).filter(([c])=>c!=='debt'&&c!=='home').sort((a,b)=>b[1]-a[1]);
    if(cs[0]&&cs[0][1]/sum>=.25){const m=S.catFc(cs[0][0])*.2;t.push(at('t_share',cn(cs[0][0]),pct(cs[0][1],sum),r0(m),r0(m*12)))}
    for(const [c] of Object.entries(S.catCur)){const h=S.catHist[c]||0;if(h>0){const f=S.catFc(c);if(f>h*1.25&&f-h>sum*.05){t.push(at('t_grow',cn(c),Math.round((f/h-1)*100),r0(f-h)));break}}}
    const fun=['cafe','shop','fun'].reduce((a,c)=>a+(S.catCur[c]||0),0);if(fun/sum>.35)t.push(at('t_fun',pct(fun,sum)));
    const am=S.cur.map(i=>i.amt).sort((a,b)=>a-b),thr=am[Math.floor(am.length/3)]||0,sm=S.cur.filter(i=>i.amt<=thr);
    if(sm.length>=6){const s=sm.reduce((a,i)=>a+i.amt,0);if(s/sum>.08)t.push(at('t_small',sm.length,r0(s)))}
    if((S.catCur.cafe||0)/sum>.12)t.push(at('t_cafe'));
  }
  if(S.planned>0)t.push(at('t_debt',r0(S.planned)));
  const tot=S.wd.reduce((a,b)=>a+b,0);if(tot>0&&S.arr.length>=10){const mx=Math.max(...S.wd);if(mx/tot>.25)t.push(at('t_wd',WD[S.wd.indexOf(mx)]))}
  if(S.fcInc>0){t.push(at('t_save',r0(S.fcInc*.1),r0(S.fcInc*1.2)));t.push(at('t_24h',r0(S.fcInc*.1)))}
  if(!t.length)t.push(at('t_default'));
  return at('tips_title')+ul(t.slice(0,max||8));
}
function aiInc(S){
  if(!(S.incCur>0)&&!S.incPrev.length)return at('inc_none');
  const o=[at('inc_title'),at('inc_line',r0(S.incCur))];
  const by={};for(const i of incs)if(S.inM(i,S.cm))by[i.t]=(by[i.t]||0)+i.amt;
  const bl=Object.entries(by).sort((a,b)=>b[1]-a[1]);if(bl.length>1)o.push(at('inc_by')+ul(bl.map(([t,v])=>(IT[t]||IT.other).n+' — '+r0(v))));
  if(S.incPrev.length)o.push(at('inc_avg',r0(avg(S.incPrev))));
  const {inc}=nextData(S);if(inc>0)o.push(at('inc_next',mLow(S.cm+1),r0(inc)));
  if(S.fcInc>0)o.push(at('rate_line',r0(S.fcInc),r0(S.fcExp+S.planned),Math.max(0,pct(S.bal,S.fcInc))));
  return o.join('<br>');
}
function aiCat(S,c){
  const v=S.catCur[c]||0,o=['<b>'+cn(c)+'</b>'];
  if(!v)o.push(at('cat_none',cn(c)));else{const n=S.catN[c]||1;o.push(at('cat_line',r0(v),n,r0(v/n)));o.push(at('cat_share',pct(v,S.spent)));o.push(at('cat_fc',r0(S.catFc(c))))}
  if(S.catHist[c])o.push(at('cat_avg',r0(S.catHist[c])));
  const last=S.arr.filter(i=>i.cat===c).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);
  if(last.length)o.push(at('cat_last')+ul(last.map(i=>{const t=parse(i.date);return t.getDate()+' '+MONG[t.getMonth()]+(i.note?' — '+esc(i.note):'')+' — '+r0(i.amt)})));
  if(v>0&&c!=='home'&&c!=='debt')o.push(at('cat_cut',r0(S.catFc(c)*.2)));
  return o.join('<br>');
}
function aiCmp(S){
  const pm=S.cm-1,pAll=S.mSp(pm);
  if(!(pAll>0))return at('cmp_none');
  const pSame=S.arr.filter(i=>S.inM(i,pm)&&parse(i.date).getDate()<=S.d).reduce((a,i)=>a+i.amt,0);
  const o=[at('cmp_title'),at('cmp_same',S.d,r0(S.spent),r0(pSame))];
  if(pSame>0){const p=Math.round((S.spent/pSame-1)*100);o.push(Math.abs(p)<5?at('cmp_eq'):p>0?at('cmp_up',p):at('cmp_down',-p))}
  o.push(at('cmp_full',r0(pAll)));
  const pc={};for(const i of S.arr)if(S.inM(i,pm)&&parse(i.date).getDate()<=S.d)pc[i.cat]=(pc[i.cat]||0)+i.amt;
  const ch=[...new Set([...Object.keys(pc),...Object.keys(S.catCur)])].map(c=>[c,(S.catCur[c]||0)-(pc[c]||0)]).filter(x=>Math.abs(x[1])>0).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4);
  if(ch.length)o.push(at('cmp_cats')+ul(ch.map(([c,v])=>cn(c)+' '+(v>0?'+':'−')+r0(Math.abs(v)))));
  return o.join('<br>');
}
function aiBig(S){
  const b=S.cur.slice().sort((a,c)=>c.amt-a.amt).slice(0,5);if(!b.length)return at('big_none');
  const s=b.reduce((a,i)=>a+i.amt,0);
  return at('big_title')+ul(b.map(i=>{const t=parse(i.date);return '<b>'+r0(i.amt)+'</b> — '+(i.note?esc(i.note)+' ('+cn(i.cat)+', ':cn(i.cat)+' (')+t.getDate()+' '+MONG[t.getMonth()]+')'}))+at('big_share',b.length,pct(s,S.spent));
}
function aiPeriod(S,kind){
  const now=S.now,t0=new Date(now.getFullYear(),now.getMonth(),now.getDate());let from=t0,to=t0,title=at('wk_today');
  if(kind==='y'){from=to=new Date(t0.getTime()-864e5);title=at('wk_yday')}
  if(kind==='w'){const k=(t0.getDay()+6)%7;from=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-k);title=at('wk_week')}
  const l=S.arr.filter(i=>{const d=parse(i.date);return d>=from&&d<=to}).sort((a,b)=>b.amt-a.amt);
  const o=[at('wk_title',title)];
  if(!l.length)o.push(at('wk_none'));else{o.push(at('wk_sum',r0(l.reduce((a,i)=>a+i.amt,0)),l.length));o.push(ul(l.slice(0,6).map(i=>esc(i.note||cn(i.cat))+' — '+r0(i.amt))))}
  if(S.fcInc>0&&S.free>0)o.push(at('wk_lim',r0(S.free/(S.left+1))));
  return o.join('<br>');
}
function aiTrend(S){
  const rows=[];for(let k=5;k>=0;k--){const mi=S.cm-k,s=S.mSp(mi),n=S.mIn(mi);if(s>0||n>0)rows.push([mi,s,n])}
  if(!rows.length)return at('empty');
  const o=[at('tr_title')+ul(rows.map(([mi,s,n])=>at('tr_line',mName(mi),'<b>'+r0(s)+'</b>',n>0?r0(n):'—')))];
  const done=rows.filter(r=>r[0]<S.cm);if(done.length){const ii=done.filter(r=>r[2]>0);o.push(at('tr_avg',r0(avg(done.map(r=>r[1]))),ii.length?r0(avg(ii.map(r=>r[2]))):'—'))}
  if(done.length>=2){const a=done[done.length-1][1],b=done[0][1];if(a>b*1.1)o.push(at('tr_up'));else if(a<b*.9)o.push(at('tr_dn'))}
  return o.join('<br>');
}
function aiGoal(S,x){
  if(!x)return at('goal_nonum');
  const o=[at('goal_title',r0(x))];
  if(!(S.fcInc>0))return o.concat(at('t_noinc')).join('<br>');
  if(S.mSave>0){o.push(at('goal_save',r0(S.mSave)));o.push(at('goal_m',Math.max(1,Math.ceil(x/S.mSave))))}
  else{const cs=Object.entries(S.catCur).filter(([c])=>c!=='home'&&c!=='debt').sort((a,b)=>b[1]-a[1]);o.push(at('goal_neg',r0(cs[0]?S.catFc(cs[0][0])*.2:S.fcExp*.1)))}
  o.push(at('goal_plan',r0(x/6),r0(x/6/30.4),r0(x/12)));o.push(at('goal_tip'));
  return o.join('<br>');
}
function aiAfford(S,x){
  if(!x)return at('af_nonum');
  const o=[at('af_title',r0(x))];
  if(!(S.fcInc>0))return o.concat(at('af_noinc')).join('<br>');
  const f=S.bal;
  if(f-x>=S.fcInc*.1)o.push(at('af_yes',r0(f),r0(f-x)));
  else if(f-x>=0)o.push(at('af_tight',r0(f-x)));
  else{o.push(at('af_no',r0(x-Math.max(0,f))));if(S.mSave>0)o.push(at('af_wait',r0(S.mSave),Math.ceil((x-Math.max(0,f))/S.mSave)))}
  o.push(at('af_tip'));
  return o.join('<br>');
}
function aiDebt(){
  const act=debts.filter(x=>dInfo(x).left>0);if(!act.length)return at('dbt_none');
  const tot=act.reduce((a,x)=>a+dInfo(x).left,0);
  return at('dbt_title')+ul(act.map(x=>{const i=dInfo(x);return at('dbt_line',esc(x.name),r0(i.left),i.need>0?at('dbt_mon',r0(i.need)):'')}))+at('dbt_total',r0(tot))+'<br>'+at('dbt_tip');
}
function aiCush(S){
  const m=S.histAvg>0?S.histAvg:S.fcExp;if(!(m>0))return at('empty');
  const o=[at('cu_title'),at('cu_line'),at('cu_need',r0(m*3),r0(m*6),r0(m))];
  if(S.mSave>0)o.push(at('cu_time',r0(S.mSave),Math.ceil(m*3/S.mSave)));
  o.push(at('cu_tip'));return o.join('<br>');
}
function aiRate(S){
  if(!(S.fcInc>0))return at('t_noinc');
  const p=Math.max(0,pct(S.bal,S.fcInc));
  return [at('rate_title'),at('rate_line',r0(S.fcInc),r0(S.fcExp+S.planned),p),p>=20?at('rate_good'):p>=8?at('rate_mid'):at('rate_bad')].join('<br>');
}
function aiNum(s){
  const m=s.replace(/(\d)[\s\u00a0](?=\d{3}\b)/g,'$1').match(/(\d+(?:[.,]\d+)?)\s*(млрд|mlrd|billion|bn|млн|mln|million|mio|m\b|тыс|ming|k\b|к(?![а-яё])|thousand)?/i);
  if(!m)return 0;let v=parseFloat(m[1].replace(',','.'));const u=(m[2]||'').toLowerCase();
  if(/млрд|mlrd|billion|bn/.test(u))v*=1e9;else if(/млн|mln|million|mio|^m$/.test(u))v*=1e6;else if(/тыс|ming|^k$|^к$|thousand/.test(u))v*=1e3;
  return v;
}
const SYN={food:/еда|еду|продукт|ovqat|oziq|food|grocer/,cafe:/кафе|ресторан|kafe|restoran|cafe|restaurant/,trans:/транспорт|такси|метро|бензин|taksi|transport|benzin|taxi|fuel/,home:/коммунал|квартир|аренд|kommunal|ijara|rent|utilit/,shop:/покупк|магазин|одежд|xarid|kiyim|shopping|clothes/,health:/здоров|аптек|врач|лекарств|salomat|dorixona|shifokor|health|pharm|doctor/,fun:/развлеч|кино|игр|ko'ngil|kino|o'yin|entertain|movie|games/,phone:/связь|телефон за|мобильн|интернет|aloqa|internet|phone bill/};
function aiAnswer(q){
  const S=aiStats(),s=q.toLowerCase().trim();
  if(/что (ты )?умеешь|помощ|help|nima qila|yordam|что можешь|возможност/.test(s))return at('help');
  if(/спасиб|благодар|rahmat|thank|thx/.test(s))return at('thanks');
  if(/^(привет|здравств|салом|salom|assalom|hello|hi|hey)(?=[\s!,.?)]|$)/.test(s)&&s.length<25)return at('hello');
  if(!S.arr.length&&!incs.length)return at('empty');
  const x=aiNum(s);
  if(/подушк|резерв|запас|emergency|safety net|zaxira/.test(s))return aiCush(S);
  if(/инвест|вклад|депозит|акци|invest|deposit|stock|omonat|aksiya/.test(s))return [at('inv_title'),ul([at('inv_1'),at('inv_2'),at('inv_3')]),at('inv_d')].join('');
  if(/накоп|копить|скопить|отложить на|цель|мечт|goal|save up|saving for|want to save|save \d|хочу отложить|jamg'ar|yig'moq|maqsad/.test(s))return aiGoal(S,x);
  if(/купить|куплю|покупка за|позволить|хватит|хватает|потян|afford|can i buy|sotib ol|yetadimi|yetarmi/.test(s))return aiAfford(S,x);
  if(cards.length&&/карт|баланс|karta|balans|card|balance/.test(s))return ct('cardsQ')+ul(cards.map(c=>esc(c.name)+(c.last4?' ·'+esc(c.last4):'')+' — <b>'+r0(cardBal(c))+'</b>'))+'<b>'+r0(cards.reduce((a,c)=>a+cardBal(c),0))+'</b>';
  if(/долг|кредит|займ|qarz|kredit|debt|loan/.test(s))return aiDebt();
  if(/сравн|прошл|прошед|compar|last month|vs |o'tgan|solishtir/.test(s))return aiCmp(S);
  if(/динамик|тренд|по месяц|истори|за полгода|trend|history|by month|oylar bo'yicha|dinamika/.test(s))return aiTrend(S);
  if(/крупн|больш[иа][ех] трат|самые дорог|biggest|largest|big expens|eng katta|yirik|katta xarajat/.test(s))return aiBig(S);
  if(/сегодня|bugun|today/.test(s))return aiPeriod(S,'t');
  if(/вчера|kecha|yesterday/.test(s))return aiPeriod(S,'y');
  if(/недел|hafta|week/.test(s))return aiPeriod(S,'w');
  if(/процент|норма сбереж|сколько (я )?сохран|savings rate|how much (do )?i save|foiz/.test(s))return aiRate(S);
  if(/след|next|keyingi|будущ|kelasi/.test(s))return aiNext(S);
  for(const c in SYN)if(SYN[c].test(s))return aiCat(S,c);
  for(const c of CATS)if(c.n&&c.n.length>=4&&s.includes(c.n.toLowerCase().slice(0,Math.max(4,c.n.length-2))))return aiCat(S,c.id);
  if(/прогноз|forecast|predict|prognoz|bashorat|сколько будет|сколько останется|останется|qoladi|left over/.test(s))return aiForecast(S);
  if(/совет|эконом|сократ|меньше тратить|tip|save|saving|spend less|tejash|tejay|maslahat|kamroq/.test(s))return aiTips(S);
  if(/куда (уход|ушл|идут|трач)|where.*money|qayerga ket/.test(s))return aiSum(S);
  if(/в день|на день|лимит|daily|a day|per day|limit|kuniga|kunlik/.test(s))return aiDay(S);
  if(/доход|зарплат|заработ|income|salary|earn|daromad|maosh/.test(s))return aiInc(S);
  if(/разбор|итог|анализ|месяц|потрат|куда уход|summary|review|month|spent|where.*money|tahlil|oy|sarf/.test(s))return aiSum(S);
  return at('unk');
}
function aiMsg(html,me){const c=$('achat'),w=document.createElement('div');w.className=me?'urow':'arow';
  if(me)w.innerHTML='<div class="um">'+html+'</div>';
  else w.innerHTML='<img class="aav" src="avatar.webp" alt="" width="34" height="34"><div class="am"><span class="an">'+ME_NAME+'</span>'+html+'</div>';
  c.appendChild(w);c.scrollTop=c.scrollHeight;return w.querySelector('.am,.um')}
function aiAsk(q,label){aiMsg(esc(label||q),true);const ty=aiMsg('<span class="typ"><i></i><i></i><i></i></span>');
  setTimeout(()=>{let a;try{a=aiAnswer(q)}catch(e){a=at('unk')}ty.innerHTML='<span class="an">'+ME_NAME+'</span>'+a;$('achat').scrollTop=$('achat').scrollHeight},600+Math.random()*500)}
const AQ=[['q_fc','прогноз'],['q_tips','совет'],['q_day','лимит'],['q_cmp','сравни'],['q_next','следующий'],['q_goal','накопить 5 млн'],['q_trend','динамика'],['q_sum','разбор'],['q_big','крупные'],['q_week','неделя'],['q_inc','доход'],['q_cush','подушка'],['q_help','что умеешь']];
$('aq').innerHTML=AQ.map(([k,q])=>'<button type="button" data-q="'+q+'">'+at(k)+'</button>').join('');
$('at').textContent=at('title');$('ain').placeholder=at('ph');$('asend').setAttribute('aria-label',at('send'));
$('aicard').innerHTML='<img class="aiic" src="avatar.webp" alt="" width="44" height="44"><span class="ait"><b>'+at('card')+'</b>'+at('cardsub')+'</span><span aria-hidden="true">›</span>';
function openAI(){$('ascrim').classList.add('on');if(!$('achat').children.length){const S=aiStats();aiMsg(at('hello'));
  if(!S.arr.length&&!incs.length)aiMsg(at('empty'));else{if(S.isDemo)aiMsg(at('demo'));aiMsg(aiTips(S,3))}}}
$('aicard').addEventListener('click',openAI);
$('aclose').addEventListener('click',()=>$('ascrim').classList.remove('on'));
$('ascrim').addEventListener('click',e=>{if(e.target===$('ascrim'))$('ascrim').classList.remove('on')});
$('aq').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)aiAsk(b.dataset.q,b.textContent)});
$('aform').addEventListener('submit',e=>{e.preventDefault();const q=$('ain').value.trim();if(!q)return;$('ain').value='';aiAsk(q)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('ascrim').classList.remove('on')});
/* ===== Tools: budgets, recurring, goals, charts, search, export, PIN, weekly report ===== */
const TT={ru:{
t_bud:'Бюджеты',t_rec:'Регулярные',t_goal:'Цели',t_chart:'Графики',t_find:'Поиск',t_exp:'Экспорт',t_pin:'PIN-код',t_wk:'Отчёт',
budT:'🎯 Бюджеты на месяц',budH:'Задай лимит для категорий — я предупрежу на 80% и при превышении. Пустое поле — без лимита.',save:'Сохранить',saved:'Сохранено ✓',
budWarn:'⚠ «{0}»: потрачено {1}% лимита ({2} из {3})',budOver:'🔴 «{0}»: лимит превышен на {1}',budOk:'Все траты в пределах бюджетов 👍',budNone:'Бюджеты не заданы. Открой «Бюджеты», чтобы задать лимиты.',budQ:'<b>Бюджеты этого месяца</b>',
recT:'🔁 Регулярные платежи',recH:'Аренда, связь, подписки, кредит — добавятся в траты сами в нужный день месяца.',recName:'Название',recNamePh:'Например, Интернет',recAmt:'Сумма',recDay:'День месяца',recCat:'Категория',recCard:'Карта',add:'Добавить',recNone:'Регулярных платежей пока нет.',recEvery:'каждое {0}-е число',recErr:'Заполни название, сумму и день (1–28)',recAdded:'Добавлено регулярных платежей: ',
goalT:'🏦 Цели',goalH:'Копи на мечту: задай цель и пополняй её. Я покажу прогресс и примерный срок.',goalName:'На что копим',goalNamePh:'Например, iPhone',goalAmt:'Сколько нужно',goalNone:'Целей пока нет.',goalPut:'Пополнить',goalLeft:'осталось {0}',goalEta:'≈ {0} мес. при твоём темпе',goalDone:'🎉 Цель достигнута!',goalErr:'Напиши название и сумму цели',
chT:'📊 Графики',ch1:'Траты и доходы по месяцам',ch2:'Куда ушли деньги в этом месяце',ch3:'Траты по дням',sp:'Траты',in:'Доход',noData:'Пока мало данных для графиков.',
fT:'🔍 Поиск',fPh:'Название, категория или сумма…',fFound:'Найдено: {0}, на сумму {1}',fNone:'Ничего не нашёл',
eT:'💾 Экспорт и копия',eH:'Сохрани траты в Excel или сделай резервную копию всех данных, чтобы ничего не потерять.',eCsv:'📄 Экспорт в Excel (CSV)',eBak:'💾 Скачать резервную копию',eRes:'♻ Восстановить из копии',eResH:'Восстановление заменит все текущие данные на данные из файла.',eResOk:'Данные восстановлены ✓',eResErr:'Не получилось прочитать файл копии',eSure:'Нажми ещё раз, чтобы заменить данные',
csvH:'Дата;Тип;Категория;Описание;Сумма;Валюта;Карта',tExp:'Трата',tInc:'Доход',
pT:'🔒 PIN-код',pH:'Приложение будет просить 4-значный код при открытии.',pNew:'Придумай PIN',pRep:'Повтори PIN',pOff:'Выключить PIN',pOn:'PIN включён ✓',pIsOn:'PIN-код включён.',pMis:'PIN не совпал, попробуй ещё раз',pEnter:'Введи PIN-код',pWrong:'Неверный PIN',pForgot:'Забыл PIN? Его можно сбросить, только удалив данные приложения в настройках Safari.',
wkReady:'📊 Твой отчёт за неделю готов — нажми на меня!',wkT:'<b>📅 Отчёт за неделю</b>',wkLine:'За 7 дней потрачено <b>{0}</b> (покупок: {1}).',wkUp:'Это на {0}% больше, чем неделей раньше ({1}) 📈',wkDn:'Это на {0}% меньше, чем неделей раньше ({1}) 📉 Отлично!',wkEq:'Примерно как неделей раньше.',wkTop:'Больше всего ушло на «{0}» — {1}.',wkBig:'Самая крупная покупка: {0} — {1}.',wkAvg:'В среднем {0} в день.',wkNone:'За последнюю неделю трат нет 👌',wkQ:'📅 Отчёт за неделю'
},uz:{
t_bud:'Byudjetlar',t_rec:'Doimiy',t_goal:'Maqsadlar',t_chart:'Grafiklar',t_find:'Qidiruv',t_exp:'Eksport',t_pin:'PIN-kod',t_wk:'Hisobot',
budT:'🎯 Oylik byudjetlar',budH:"Kategoriyalar uchun limit qo'ying — 80% da va oshib ketganda ogohlantiraman. Bo'sh maydon — limitsiz.",save:'Saqlash',saved:'Saqlandi ✓',
budWarn:"⚠ «{0}»: limitning {1}% i sarflandi ({2} / {3})",budOver:"🔴 «{0}»: limit {1} ga oshdi",budOk:"Barcha xarajatlar byudjet doirasida 👍",budNone:"Byudjetlar belgilanmagan. Limit qo'yish uchun «Byudjetlar» ni oching.",budQ:'<b>Shu oy byudjetlari</b>',
recT:"🔁 Doimiy to'lovlar",recH:"Ijara, aloqa, obunalar, kredit — oyning kerakli kunida xarajatlarga o'zi qo'shiladi.",recName:'Nomi',recNamePh:'Masalan, Internet',recAmt:'Summa',recDay:'Oy kuni',recCat:'Kategoriya',recCard:'Karta',add:"Qo'shish",recNone:"Hozircha doimiy to'lovlar yo'q.",recEvery:'har oyning {0}-kuni',recErr:"Nomi, summa va kunni (1–28) to'ldiring",recAdded:"Doimiy to'lovlar qo'shildi: ",
goalT:'🏦 Maqsadlar',goalH:"Orzu uchun yig'ing: maqsad qo'ying va to'ldirib boring. Jarayon va taxminiy muddatni ko'rsataman.",goalName:"Nima uchun yig'amiz",goalNamePh:'Masalan, iPhone',goalAmt:'Qancha kerak',goalNone:"Hozircha maqsadlar yo'q.",goalPut:"To'ldirish",goalLeft:'qoldi {0}',goalEta:"≈ {0} oy sizning sur'atingizda",goalDone:'🎉 Maqsadga erishildi!',goalErr:'Maqsad nomi va summasini yozing',
chT:'📊 Grafiklar',ch1:"Oylar bo'yicha xarajat va daromad",ch2:'Bu oy pul qayerga ketdi',ch3:"Kunlar bo'yicha xarajat",sp:'Xarajat',in:'Daromad',noData:"Grafiklar uchun ma'lumot hali kam.",
fT:'🔍 Qidiruv',fPh:'Nomi, kategoriya yoki summa…',fFound:'Topildi: {0}, jami {1}',fNone:'Hech narsa topilmadi',
eT:'💾 Eksport va nusxa',eH:"Xarajatlarni Excel ga saqlang yoki hech narsa yo'qolmasligi uchun barcha ma'lumotlarning zaxira nusxasini oling.",eCsv:'📄 Excel ga eksport (CSV)',eBak:'💾 Zaxira nusxani yuklab olish',eRes:'♻ Nusxadan tiklash',eResH:"Tiklash joriy ma'lumotlarni fayldagi ma'lumotlar bilan almashtiradi.",eResOk:"Ma'lumotlar tiklandi ✓",eResErr:"Nusxa faylini o'qib bo'lmadi",eSure:"Ma'lumotlarni almashtirish uchun yana bosing",
csvH:'Sana;Turi;Kategoriya;Izoh;Summa;Valyuta;Karta',tExp:'Xarajat',tInc:'Daromad',
pT:'🔒 PIN-kod',pH:"Ilova ochilganda 4 xonali kod so'raydi.",pNew:"PIN o'ylab toping",pRep:'PIN ni takrorlang',pOff:"PIN ni o'chirish",pOn:'PIN yoqildi ✓',pIsOn:'PIN-kod yoqilgan.',pMis:"PIN mos kelmadi, qayta urinib ko'ring",pEnter:'PIN-kodni kiriting',pWrong:"Noto'g'ri PIN",pForgot:"PIN ni unutdingizmi? Uni faqat Safari sozlamalarida ilova ma'lumotlarini o'chirib tiklash mumkin.",
wkReady:'📊 Haftalik hisobotingiz tayyor — meni bosing!',wkT:'<b>📅 Haftalik hisobot</b>',wkLine:'7 kunda <b>{0}</b> sarflandi (xaridlar: {1}).',wkUp:"Bu oldingi haftadan ({1}) {0}% ko'p 📈",wkDn:"Bu oldingi haftadan ({1}) {0}% kam 📉 Zo'r!",wkEq:'Taxminan oldingi hafta kabi.',wkTop:"Eng ko'p «{0}» ga ketdi — {1}.",wkBig:'Eng katta xarid: {0} — {1}.',wkAvg:"Kuniga o'rtacha {0}.",wkNone:"O'tgan haftada xarajat yo'q 👌",wkQ:'📅 Haftalik hisobot'
},en:{
t_bud:'Budgets',t_rec:'Recurring',t_goal:'Goals',t_chart:'Charts',t_find:'Search',t_exp:'Export',t_pin:'PIN code',t_wk:'Report',
budT:'🎯 Monthly budgets',budH:'Set limits for categories — I will warn you at 80% and when you go over. Empty field means no limit.',save:'Save',saved:'Saved ✓',
budWarn:'⚠ «{0}»: {1}% of the limit spent ({2} of {3})',budOver:'🔴 «{0}»: over the limit by {1}',budOk:'All spending is within budgets 👍',budNone:'No budgets set. Open “Budgets” to set limits.',budQ:'<b>This month’s budgets</b>',
recT:'🔁 Recurring payments',recH:'Rent, phone, subscriptions, loans — added to expenses by themselves on the right day of the month.',recName:'Name',recNamePh:'e.g. Internet',recAmt:'Amount',recDay:'Day of month',recCat:'Category',recCard:'Card',add:'Add',recNone:'No recurring payments yet.',recEvery:'every month on day {0}',recErr:'Fill in the name, amount and day (1–28)',recAdded:'Recurring payments added: ',
goalT:'🏦 Goals',goalH:'Save for a dream: set a goal and top it up. I will show progress and an estimated date.',goalName:'Saving for',goalNamePh:'e.g. iPhone',goalAmt:'How much is needed',goalNone:'No goals yet.',goalPut:'Top up',goalLeft:'{0} to go',goalEta:'≈ {0} mo. at your pace',goalDone:'🎉 Goal reached!',goalErr:'Enter the goal name and amount',
chT:'📊 Charts',ch1:'Spending and income by month',ch2:'Where the money went this month',ch3:'Spending by day',sp:'Spent',in:'Income',noData:'Not enough data for charts yet.',
fT:'🔍 Search',fPh:'Name, category or amount…',fFound:'Found: {0}, totalling {1}',fNone:'Nothing found',
eT:'💾 Export and backup',eH:'Save your expenses to Excel or make a backup of all data so nothing gets lost.',eCsv:'📄 Export to Excel (CSV)',eBak:'💾 Download a backup',eRes:'♻ Restore from backup',eResH:'Restoring replaces all current data with the data from the file.',eResOk:'Data restored ✓',eResErr:'Could not read the backup file',eSure:'Tap again to replace the data',
csvH:'Date;Type;Category;Note;Amount;Currency;Card',tExp:'Expense',tInc:'Income',
pT:'🔒 PIN code',pH:'The app will ask for a 4-digit code when it opens.',pNew:'Choose a PIN',pRep:'Repeat the PIN',pOff:'Turn PIN off',pOn:'PIN is on ✓',pIsOn:'PIN code is on.',pMis:'PINs did not match, try again',pEnter:'Enter your PIN',pWrong:'Wrong PIN',pForgot:'Forgot the PIN? It can only be reset by clearing the app data in Safari settings.',
wkReady:'📊 Your weekly report is ready — tap me!',wkT:'<b>📅 Weekly report</b>',wkLine:'In 7 days you spent <b>{0}</b> ({1} purchases).',wkUp:'That is {0}% more than the week before ({1}) 📈',wkDn:'That is {0}% less than the week before ({1}) 📉 Great!',wkEq:'About the same as the week before.',wkTop:'Most went on «{0}» — {1}.',wkBig:'Biggest purchase: {0} — {1}.',wkAvg:'{0} a day on average.',wkNone:'No spending in the last week 👌',wkQ:'📅 Weekly report'
}};
const tx=(k,...a)=>((TT[L]||TT.ru)[k]||TT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
let bud={},rec=[],goals=[];
try{const x=JSON.parse(localStorage.getItem('rashody.x')||'null');if(x){bud=x.bud||{};rec=x.rec||[];goals=x.goals||[]}}catch(e){}
const _fxA=fxAll;fxAll=function(){_fxA();for(const k in bud)fx(bud[k]);for(const r of rec)fx(r);for(const g of goals)fx(g)};
const _svL=saveLocal;saveLocal=function(){_svL();try{localStorage.setItem('rashody.x',JSON.stringify({bud,rec,goals}))}catch(e){}};
const numV=v=>{const x=parseFloat(String(v||'').replace(/\s/g,'').replace(',','.'));return isNaN(x)?0:x};
const r2=v=>Math.round(v*100)/100;
function openT(title,html){$('ttl').textContent=title;$('tbody').innerHTML=html;$('tscrim').classList.add('on')}
function closeT(){$('tscrim').classList.remove('on')}
$('tclose').addEventListener('click',closeT);
$('tscrim').addEventListener('click',e=>{if(e.target===$('tscrim'))closeT()});
const TOOLS=[['bud','🎯'],['rec','🔁'],['goal','🏦'],['chart','📊'],['find','🔍'],['exp','💾'],['pin','🔒'],['wk','📅']];
$('tools').innerHTML=TOOLS.map(([k,i])=>'<button type="button" class="tool" data-tool="'+k+'"><b>'+i+'</b><span>'+tx('t_'+k)+'</span></button>').join('');
$('tools').addEventListener('click',e=>{const b=e.target.closest('[data-tool]');if(!b)return;({bud:openBud,rec:openRec,goal:openGoals,chart:openCharts,find:openFind,exp:openExp,pin:openPin,wk:openWeek})[b.dataset.tool]()});
const curMonth=()=>{const t=new Date();return t.getFullYear()*12+t.getMonth()};
const catSpent=c=>items.filter(i=>!i.demo&&i.cat===c&&mIdx(parse(i.date))===curMonth()).reduce((a,i)=>a+i.amt,0);
/* budgets */
function budRows(){return CATS.filter(c=>c.id!=='debt').map(c=>{const lim=bud[c.id]?bud[c.id].amt:0,sp=catSpent(c.id),p=lim>0?Math.min(100,sp/lim*100):0,cl=lim>0&&sp>lim?'#ff4d6d':p>=80?'#ffb547':'var(--neon)';
  return '<div class="brow"><div class="bt"><span><i class="dot" style="background:'+c.c+'"></i>'+esc(c.n)+'</span><span class="bs">'+rub(Math.round(sp))+(lim>0?' / '+rub(Math.round(lim)):'')+'</span></div>'+(lim>0?'<div class="bbar"><i style="width:'+p+'%;background:'+cl+'"></i></div>':'')+'<input class="tin" inputmode="decimal" data-bud="'+c.id+'" value="'+(lim>0?String(r2(lim)).replace('.',','):'')+'" placeholder="—"></div>'}).join('')}
function openBud(){openT(tx('budT'),'<p class="ih" style="margin-top:0">'+tx('budH')+'</p>'+budRows()+'<button type="button" class="btn" id="budsave" style="width:100%;margin-top:14px">'+tx('save')+'</button>')}
function budWarn(){const w=[];for(const c of CATS){const b=bud[c.id];if(!b||!(b.amt>0))continue;const sp=catSpent(c.id);if(sp>b.amt)w.push(tx('budOver',c.n,rub(Math.round(sp-b.amt))));else if(sp>=b.amt*.8)w.push(tx('budWarn',c.n,Math.round(sp/b.amt*100),rub(Math.round(sp)),rub(Math.round(b.amt))))}return w}
/* recurring */
function cardSel(){return '<option value="">'+ct('cash')+'</option>'+cards.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+(c.last4?' ·'+esc(c.last4):'')+'</option>').join('')}
function recList(){return rec.length?rec.map(r=>{const c=CAT[r.cat]||CAT.other;return '<div class="irow"><i class="dot" style="background:'+c.c+'"></i><span class="rt"><b>'+esc(r.name)+'</b><span>'+esc(c.n)+' · '+tx('recEvery',r.day)+cardTag(r)+'</span></span><span class="amt">'+rub(r.amt)+'</span><button type="button" class="x" data-rdel="'+esc(r.id)+'">×</button></div>'}).join(''):'<p class="ih">'+tx('recNone')+'</p>'}
function openRec(){openT(tx('recT'),'<p class="ih" style="margin-top:0">'+tx('recH')+'</p><div id="reclist">'+recList()+'</div><p class="ih" style="margin-top:18px"><b>'+tx('add')+'</b></p>'+
  '<label class="fld">'+tx('recName')+'<input id="r-name" maxlength="40" placeholder="'+tx('recNamePh')+'"></label><div class="two"><label class="fld">'+tx('recAmt')+'<input id="r-amt" inputmode="decimal"></label><label class="fld">'+tx('recDay')+'<input id="r-day" inputmode="numeric" maxlength="2" placeholder="1–28"></label></div>'+
  '<div class="two"><label class="fld">'+tx('recCat')+'<select class="tsel" id="r-cat">'+CATS.map(c=>'<option value="'+c.id+'">'+esc(c.n)+'</option>').join('')+'</select></label><label class="fld">'+tx('recCard')+'<select class="tsel" id="r-card">'+cardSel()+'</select></label></div>'+
  '<p class="err" id="rerr2"></p><button type="button" class="btn" id="recadd" style="width:100%">'+tx('add')+'</button>');$('r-cat').value='home'}
function runRec(){const t=new Date(),cm=curMonth();let n=0;
  for(const r of rec){let lm=r.last;while(lm<cm){lm++;const y=Math.floor(lm/12),m=lm%12,dim=new Date(y,m+1,0).getDate(),d=Math.min(r.day,dim);if(lm===cm&&t.getDate()<d){lm--;break}
    const o={id:'rec-'+r.id+'-'+lm,cat:r.cat,note:r.name,date:y+'-'+pad2(m+1)+'-'+pad2(d),ts:Date.now(),card:r.card||'',src:'rec',amt:r.amt};o.oa=r.oa;o.oc=r.oc;fx(o);dropDemo();items.push(o);n++}r.last=lm}
  if(n){saveLocal();render();buddy(tx('recAdded')+n,'joy')}}
/* goals */
function goalList(){if(!goals.length)return '<p class="ih">'+tx('goalNone')+'</p>';const S=aiStats(),ms=S.mSave;
  return goals.map(g=>{const sv=conv(g.soa||0,g.oc,ccy),p=g.amt>0?Math.min(100,sv/g.amt*100):0,left=Math.max(0,g.amt-sv);
    return '<div class="goal"><div class="bt"><b>'+esc(g.name)+'</b><button type="button" class="x" data-gdel="'+esc(g.id)+'">×</button></div><div class="bbar big"><i style="width:'+p+'%"></i></div><div class="bt"><span class="bs">'+rub(Math.round(sv))+' / '+rub(Math.round(g.amt))+' · '+Math.round(p)+'%</span><span class="bs">'+(left<=0?tx('goalDone'):tx('goalLeft',rub(Math.round(left))))+'</span></div>'+(left>0&&ms>0?'<p class="ih" style="margin:4px 0 0">'+tx('goalEta',Math.ceil(left/ms))+'</p>':'')+
    (left>0?'<div class="dacts"><input class="tin" inputmode="decimal" data-gin="'+esc(g.id)+'" placeholder="0"><button type="button" class="sbtn" data-gput="'+esc(g.id)+'">'+tx('goalPut')+'</button></div>':'')+'</div>'}).join('')}
function openGoals(){openT(tx('goalT'),'<p class="ih" style="margin-top:0">'+tx('goalH')+'</p><div id="goallist">'+goalList()+'</div><p class="ih" style="margin-top:18px"><b>'+tx('add')+'</b></p><div class="two"><label class="fld">'+tx('goalName')+'<input id="g-name" maxlength="40" placeholder="'+tx('goalNamePh')+'"></label><label class="fld">'+tx('goalAmt')+'<input id="g-amt" inputmode="decimal"></label></div><p class="err" id="gerr"></p><button type="button" class="btn" id="goaladd" style="width:100%">'+tx('add')+'</button>')}
/* charts */
function svgBars(rows,keys,cols,H){const W=340,pad=26,n=rows.length,max=Math.max(1,...rows.flatMap(r=>keys.map(k=>r[k]))),bw=(W-10)/n,gw=Math.max(3,(bw-6)/keys.length);
  let s='<svg viewBox="0 0 '+W+' '+(H+pad)+'" class="chart">';rows.forEach((r,i)=>{keys.forEach((k,j)=>{const h=r[k]/max*H;s+='<rect x="'+(5+i*bw+3+j*gw).toFixed(1)+'" y="'+(H-h).toFixed(1)+'" width="'+(gw-1).toFixed(1)+'" height="'+Math.max(h,r[k]>0?2:0).toFixed(1)+'" rx="3" fill="'+cols[j]+'"><title>'+esc(r.l)+': '+rub(Math.round(r[k]))+'</title></rect>'});if(r.l)s+='<text x="'+(5+i*bw+bw/2).toFixed(1)+'" y="'+(H+17)+'" text-anchor="middle">'+esc(r.l)+'</text>'});return s+'</svg>'}
function svgDonut(parts){const tot=parts.reduce((a,p)=>a+p.v,0);if(!tot)return '';let a0=-Math.PI/2,s='<svg viewBox="0 0 120 120" class="donut">';for(const p of parts){const a1=a0+p.v/tot*Math.PI*2,lg=a1-a0>Math.PI?1:0,x0=60+50*Math.cos(a0),y0=60+50*Math.sin(a0),x1=60+50*Math.cos(a1-1e-4),y1=60+50*Math.sin(a1-1e-4);s+='<path d="M'+x0.toFixed(2)+' '+y0.toFixed(2)+' A50 50 0 '+lg+' 1 '+x1.toFixed(2)+' '+y1.toFixed(2)+'" stroke="'+p.c+'" stroke-width="18" fill="none"/>';a0=a1}return s+'<text x="60" y="64" text-anchor="middle" class="dt">'+esc(rub(Math.round(tot)))+'</text></svg>'}
function openCharts(){const S=aiStats(),cm=S.cm;if(!S.arr.length&&!incs.length)return openT(tx('chT'),'<p class="ih">'+tx('noData')+'</p>');
  const rows=[];for(let k=5;k>=0;k--){const mi=cm-k;rows.push({l:MON[((mi%12)+12)%12].slice(0,3),a:S.mSp(mi),b:S.mIn(mi)})}
  const cs=Object.entries(S.catCur).sort((a,b)=>b[1]-a[1]).map(([c,v])=>({c:(CAT[c]||CAT.other).c,n:(CAT[c]||CAT.other).n,v}));
  const days=[];for(let d=1;d<=S.D;d++){const k=S.now.getFullYear()+'-'+pad2(S.now.getMonth()+1)+'-'+pad2(d);days.push({l:d%5===1?String(d):'',a:S.cur.filter(i=>i.date===k).reduce((x,i)=>x+i.amt,0)})}
  openT(tx('chT'),'<p class="ch">'+tx('ch1')+'</p>'+svgBars(rows,['a','b'],['#ff6f8a',xInc()],120)+'<div class="leg"><span><i style="background:#ff6f8a"></i>'+tx('sp')+'</span><span><i style="background:'+xInc()+'"></i>'+tx('in')+'</span></div>'+
   (cs.length?'<p class="ch">'+tx('ch2')+'</p><div class="dwrap">'+svgDonut(cs)+'<ul class="cats">'+cs.slice(0,8).map(p=>'<li><i class="dot" style="background:'+p.c+'"></i><span class="n">'+esc(p.n)+'</span><span class="v">'+Math.round(p.v/S.spent*100)+'%</span></li>').join('')+'</ul></div>':'')+
   '<p class="ch">'+tx('ch3')+'</p>'+svgBars(days,['a'],['#4fd1ff'],90))}
/* search */
function openFind(){openT(tx('fT'),'<input class="tin big" id="fq" placeholder="'+tx('fPh')+'" autocomplete="off"><p class="ih" id="fsum"></p><div id="fres"></div>');setTimeout(()=>{const f=$('fq');if(f)f.focus()},80)}
function doFind(q){q=q.trim().toLowerCase();if(!q){$('fres').innerHTML='';$('fsum').textContent='';return}const qn=q.replace(/\s/g,'');
  const all=items.filter(i=>!i.demo).map(i=>({...i,inc:false,cn:(CAT[i.cat]||CAT.other).n})).concat(incs.map(i=>({...i,inc:true,cn:(IT[i.t]||IT.other).n})));
  const r=all.filter(i=>(i.note||'').toLowerCase().includes(q)||i.cn.toLowerCase().includes(q)||String(Math.round(i.amt)).includes(qn)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,100);
  $('fsum').textContent=r.length?tx('fFound',r.length,rub(Math.round(r.reduce((a,i)=>a+(i.inc?0:i.amt),0)))):tx('fNone');
  $('fres').innerHTML=r.map(i=>{const d=parse(i.date);return '<div class="irow"><span class="rt"><b>'+esc(i.note||i.cn)+'</b><span>'+d.getDate()+' '+MONG[d.getMonth()]+' '+d.getFullYear()+' · '+esc(i.cn)+cardTag(i)+'</span></span><span class="amt" style="'+(i.inc?'color:var(--neon)':'')+'">'+(i.inc?'+':'−')+rub(i.amt)+'</span></div>'}).join('')}
/* export / backup */
function openExp(){openT(tx('eT'),'<p class="ih" style="margin-top:0">'+tx('eH')+'</p><button type="button" class="btn" id="ecsv" style="width:100%;margin-top:6px">'+tx('eCsv')+'</button><button type="button" class="btn ghost" id="ebak" style="width:100%;margin-top:10px">'+tx('eBak')+'</button><p class="ih" style="margin-top:18px">'+tx('eResH')+'</p><button type="button" class="btn ghost" id="eres" style="width:100%">'+tx('eRes')+'</button><input type="file" id="efile" accept=".json,application/json" hidden><p class="ih" id="emsg"></p>')}
async function saveFile(name,text,type){const blob=new Blob([text],{type});try{const f=new File([blob],name,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
function csvCell(v){v=String(v==null?'':v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function exportCsv(){const cn=id=>{const c=cards.find(x=>x.id===id);return c?c.name+(c.last4?' *'+c.last4:''):''};
  const rows=items.filter(i=>!i.demo).map(i=>[i.date,tx('tExp'),(CAT[i.cat]||CAT.other).n,i.note||'',String(-r2(i.oa!=null?i.oa:i.amt)).replace('.',','),i.oc||ccy,cn(i.card)]).concat(incs.map(i=>[i.date,tx('tInc'),(IT[i.t]||IT.other).n,i.note||'',String(r2(i.oa!=null?i.oa:i.amt)).replace('.',','),i.oc||ccy,cn(i.card)])).sort((a,b)=>b[0].localeCompare(a[0]));
  saveFile('xomacheck-'+ymd(new Date())+'.csv','\ufeff'+tx('csvH')+'\n'+rows.map(r=>r.map(csvCell).join(';')).join('\n'),'text/csv')}
function exportBak(){saveFile('xomacheck-backup-'+ymd(new Date())+'.json',JSON.stringify({app:'xomacheck',v:1,ts:Date.now(),items:items.filter(i=>!i.demo),incs,debts,cards,bud,rec,goals,cur:ccy},null,1),'application/json')}
/* PIN lock */
async function pinHash(p){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('xoma:'+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const pinGet=()=>{try{return localStorage.getItem('rashody.pin')||''}catch(e){return ''}};
let pinBuf='',pinMode='',pinFirst='',hiddenAt=0;
function pinPad(title,sub){return '<div class="pinbox"><p class="pt">'+title+'</p><div class="pdots">'+[0,1,2,3].map(i=>'<i class="'+(i<pinBuf.length?'on':'')+'"></i>').join('')+'</div><p class="ih ps">'+(sub||'')+'</p><div class="pkeys">'+[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':'<button type="button" data-k="'+k+'">'+k+'</button>').join('')+'</div></div>'}
function showLock(sub){$('lock').innerHTML='<img src="avatar.webp" alt="" class="lav">'+pinPad(tx('pEnter'),sub)+'<p class="ih pf">'+tx('pForgot')+'</p>';$('lock').hidden=false}
function lockNow(){if(!pinGet())return;pinBuf='';pinMode='unlock';showLock('')}
function openPin(){pinBuf='';pinFirst='';if(pinGet()){pinMode='';openT(tx('pT'),'<p class="ih">'+tx('pIsOn')+'</p><button type="button" class="btn del" id="pinoff" style="width:100%">'+tx('pOff')+'</button>')}else{pinMode='set1';openT(tx('pT'),'<p class="ih" style="margin-top:0">'+tx('pH')+'</p><div id="pinset">'+pinPad(tx('pNew'),'')+'</div>')}}
async function pinKey(k,where){if(k==='⌫')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<4)pinBuf+=k;
  const draw=(t,s)=>{if(where==='lock')showLock(s);else $('pinset').innerHTML=pinPad(t,s)};
  if(pinBuf.length<4){draw(pinMode==='set2'?tx('pRep'):pinMode==='unlock'?tx('pEnter'):tx('pNew'),'');return}
  if(pinMode==='unlock'){if(await pinHash(pinBuf)===pinGet()){$('lock').hidden=true;pinBuf=''}else{pinBuf='';draw(tx('pEnter'),tx('pWrong'));$('lock').querySelector('.pdots').classList.add('shake')}return}
  if(pinMode==='set1'){pinFirst=pinBuf;pinBuf='';pinMode='set2';draw(tx('pRep'),'');return}
  if(pinMode==='set2'){if(pinBuf===pinFirst){try{localStorage.setItem('rashody.pin',await pinHash(pinBuf))}catch(e){}pinBuf='';closeT();buddy(tx('pOn'),'joy')}else{pinBuf='';pinMode='set1';draw(tx('pNew'),tx('pMis'))}}}
$('lock').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)pinKey(b.dataset.k,'lock')});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(hiddenAt&&Date.now()-hiddenAt>60000)lockNow()});
/* weekly report */
function aiWeekly(){const t0=new Date();t0.setHours(0,0,0,0);const d7=ymd(new Date(t0.getTime()-6*864e5)),d14=ymd(new Date(t0.getTime()-13*864e5)),td=ymd(t0);
  const own=items.filter(i=>!i.demo),w=own.filter(i=>i.date>=d7&&i.date<=td),pw=own.filter(i=>i.date>=d14&&i.date<d7);
  if(!w.length)return tx('wkT')+'<br>'+tx('wkNone');const s=w.reduce((a,i)=>a+i.amt,0),ps=pw.reduce((a,i)=>a+i.amt,0),o=[tx('wkT'),tx('wkLine',rub(Math.round(s)),w.length),tx('wkAvg',rub(Math.round(s/7)))];
  if(ps>0){const p=Math.round((s/ps-1)*100);o.push(Math.abs(p)<5?tx('wkEq'):p>0?tx('wkUp',p,rub(Math.round(ps))):tx('wkDn',-p,rub(Math.round(ps))))}
  const by={};for(const i of w)by[i.cat]=(by[i.cat]||0)+i.amt;const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];if(top)o.push(tx('wkTop',(CAT[top[0]]||CAT.other).n,rub(Math.round(top[1]))));
  const big=w.slice().sort((a,b)=>b.amt-a.amt)[0];if(big)o.push(tx('wkBig',esc(big.note||(CAT[big.cat]||CAT.other).n),rub(Math.round(big.amt))));
  const bw=budWarn();if(bw.length)o.push(ul(bw));return o.join('<br>')}
function openWeek(){closeT();openAI();setTimeout(()=>{aiMsg(esc(tx('wkQ')),true);aiMsg(aiWeekly())},300);try{localStorage.setItem('rashody.wk',weekKey())}catch(e){}}
const weekKey=()=>{const t=new Date(),d=(t.getDay()+6)%7,m=new Date(t.getFullYear(),t.getMonth(),t.getDate()-d);return ymd(m)};
let wkPending=false;
function checkWeek(){try{const day=new Date().getDay();if((day===0||day===1)&&items.some(i=>!i.demo)&&localStorage.getItem('rashody.wk')!==weekKey()){wkPending=true;setTimeout(()=>buddy(tx('wkReady'),'joy'),2500)}}catch(e){}}
$('buddy').querySelector('img').addEventListener('click',e=>{if(wkPending){wkPending=false;e.stopImmediatePropagation();openWeek()}},true);
/* AI: budgets + weekly report */
const _aA=aiAnswer;aiAnswer=function(q){const s=q.toLowerCase();if(/отч[её]т|hisobot|report|итоги недели/.test(s))return aiWeekly();
  if(/бюджет|byudjet|budget/.test(s)){const lim=CATS.filter(c=>bud[c.id]&&bud[c.id].amt>0);if(!lim.length)return tx('budNone');const w=budWarn();return tx('budQ')+ul(lim.map(c=>esc(c.n)+' — '+rub(Math.round(catSpent(c.id)))+' / '+rub(Math.round(bud[c.id].amt))))+(w.length?ul(w):tx('budOk'))}
  return _aA(q)};
const _aT=aiTips;aiTips=function(S,max){const w=budWarn();let h=_aT(S,max);if(w.length)h=h.replace('<ul>','<ul>'+w.map(x=>'<li>'+x+'</li>').join(''));return h};
$('aq').insertAdjacentHTML('afterbegin','<button type="button" data-q="отчёт">'+tx('wkQ')+'</button><button type="button" data-q="бюджет">🎯 '+tx('t_bud')+'</button>');
/* budget warning after adding an expense */
$('form').addEventListener('submit',()=>{const c=selCat;setTimeout(()=>{if($('scrim').classList.contains('on'))return;const b=bud[c];if(!b||!(b.amt>0))return;const sp=catSpent(c),n=(CAT[c]||CAT.other).n;
  if(sp>b.amt)setTimeout(()=>buddy(tx('budOver',n,rub(Math.round(sp-b.amt))),'sad'),3800);else if(sp>=b.amt*.8)setTimeout(()=>buddy(tx('budWarn',n,Math.round(sp/b.amt*100),rub(Math.round(sp)),rub(Math.round(b.amt))),'sad'),3800)},0)});
/* sheet events */
$('tbody').addEventListener('input',e=>{if(e.target.id==='fq')doFind(e.target.value)});
$('tbody').addEventListener('click',async e=>{const t=e.target;
  if(t.closest('#budsave')){for(const inp of $('tbody').querySelectorAll('[data-bud]')){const v=numV(inp.value);if(v>0)bud[inp.dataset.bud]=fxNew({amt:r2(v)});else delete bud[inp.dataset.bud]}saveLocal();openBud();buddy(tx('saved'),'joy');return}
  const rd=t.closest('[data-rdel]');if(rd){rec=rec.filter(r=>r.id!==rd.dataset.rdel);saveLocal();$('reclist').innerHTML=recList();return}
  if(t.closest('#recadd')){const name=$('r-name').value.trim(),a=numV($('r-amt').value),day=parseInt($('r-day').value,10);if(!name||!(a>0)||!(day>=1&&day<=28)){$('rerr2').textContent=tx('recErr');return}
    const now=new Date(),cm=curMonth();rec.push(fxNew({id:uid(),name,amt:r2(a),day,cat:$('r-cat').value,card:$('r-card').value,last:now.getDate()>=day?cm:cm-1}));saveLocal();runRec();openRec();return}
  const gd=t.closest('[data-gdel]');if(gd){if(!gd.dataset.sure){gd.dataset.sure=1;gd.textContent='✓?';return}goals=goals.filter(g=>g.id!==gd.dataset.gdel);saveLocal();$('goallist').innerHTML=goalList();return}
  const gp=t.closest('[data-gput]');if(gp){const g=goals.find(x=>x.id===gp.dataset.gput),inp=$('tbody').querySelector('[data-gin="'+gp.dataset.gput+'"]'),v=numV(inp&&inp.value);if(!g||!(v>0))return;g.soa=r2((g.soa||0)+conv(v,ccy,g.oc));saveLocal();$('goallist').innerHTML=goalList();buddy(conv(g.soa,g.oc,ccy)>=g.amt?tx('goalDone'):'💰 +'+rub(v),'joy');if(conv(g.soa,g.oc,ccy)>=g.amt){moneyRain();kaching()}return}
  if(t.closest('#goaladd')){const name=$('g-name').value.trim(),a=numV($('g-amt').value);if(!name||!(a>0)){$('gerr').textContent=tx('goalErr');return}goals.push(fxNew({id:uid(),name,amt:r2(a),soa:0}));saveLocal();openGoals();return}
  if(t.closest('#ecsv'))return exportCsv();if(t.closest('#ebak'))return exportBak();
  const er=t.closest('#eres');if(er){if(!er.dataset.sure){er.dataset.sure=1;er.textContent=tx('eSure');return}$('efile').click();return}
  if(t.closest('#pinoff')){try{localStorage.removeItem('rashody.pin')}catch(x){}closeT();return}
  const pk=t.closest('[data-k]');if(pk&&$('pinset'))pinKey(pk.dataset.k,'set')});
$('tbody').addEventListener('change',e=>{if(e.target.id!=='efile'||!e.target.files[0])return;const fr=new FileReader();fr.onload=()=>{try{const d=JSON.parse(fr.result);if(d.app!=='xomacheck'||!Array.isArray(d.items))throw 0;
  localStorage.setItem(LS,JSON.stringify({items:d.items,incs:d.incs||[],debts:d.debts||[]}));localStorage.setItem('rashody.cards',JSON.stringify(d.cards||[]));localStorage.setItem('rashody.x',JSON.stringify({bud:d.bud||{},rec:d.rec||[],goals:d.goals||[]}));if(d.cur)localStorage.setItem('rashody.cur',d.cur);
  $('emsg').textContent=tx('eResOk');setTimeout(()=>location.reload(),700)}catch(x){$('emsg').textContent=tx('eResErr')}};fr.readAsText(e.target.files[0])});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeT()});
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
const blob=()=>({items:items.filter(i=>!i.demo),incs,debts,cards,bud,rec,goals,del:DEL});
const blobStr=()=>JSON.stringify(blob(),(k,v)=>k==='amt'?undefined:v);
let mod=+(lsGet('rashody.mod')||0),synced=+(lsGet('rashody.synced')||0),pushT=0,lastSync=+(lsGet('rashody.lsync')||0);
const _svC=saveLocal;saveLocal=function(){_svC();trackDel();const h=bHash(blobStr());if(h!==lsGet('rashody.bh')){lsSet('rashody.bh',h);mod=Date.now();lsSet('rashody.mod',String(mod));if(auth||skey()){clearTimeout(pushT);pushT=setTimeout(()=>syncNow(),1500)}}};
function applyBlob(d){items=d.items||[];incs=d.incs||[];debts=d.debts||[];cards=d.cards||[];bud=d.bud||{};rec=d.rec||[];goals=d.goals||[];demo=false;DEL=delClean({...DEL,...delClean(d.del)});for(const id in DEL){if(id.startsWith('bud:'))delete bud[id.slice(4)]}const dl=a=>a.filter(x=>!(x&&x.id!=null&&String(x.id) in DEL));items=dl(items);incs=dl(incs);debts=dl(debts);cards=dl(cards);rec=dl(rec);goals=dl(goals);knownIds=allIds();lsSet('rashody.del',JSON.stringify(DEL));fxAll();_svC();lsSet('rashody.bh',bHash(blobStr()));render()}
function mergeArr(a,b){const m=new Map();for(const x of b||[])m.set(x.id,x);for(const x of a||[])m.set(x.id,x);return [...m.values()]}
function mergeBlob(loc,cl){return {items:mergeArr(loc.items,cl.items),incs:mergeArr(loc.incs,cl.incs),debts:mergeArr(loc.debts,cl.debts),cards:mergeArr(loc.cards,cl.cards),rec:mergeArr(loc.rec,cl.rec),goals:mergeArr(loc.goals,cl.goals),bud:{...(cl.bud||{}),...(loc.bud||{})},del:{...delClean(cl.del),...delClean(loc.del)}}}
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
function cloudHTML(){if(auth){const d=lastSync?new Date(lastSync):null;
    return '<p class="ih" style="margin-top:0">'+clt('acc')+'</p><p style="margin:2px 0 6px;font-weight:600">'+esc(auth.email||'')+'</p><p class="ih">'+clt('last',d?(d.toDateString()===new Date().toDateString()?pad2(d.getHours())+':'+pad2(d.getMinutes()):d.getDate()+' '+MONG[d.getMonth()]+' '+pad2(d.getHours())+':'+pad2(d.getMinutes())):clt('never'))+'</p><div id="cldbox"></div><button type="button" class="btn" id="cldsync" style="width:100%;margin-top:10px">'+clt('now')+'</button><button type="button" class="btn del" id="cldout" style="width:100%;margin-top:10px">'+clt('out')+'</button>'}
  const n=lsGet('rashody.hn'),em=lsGet('rashody.hemail')||'';
  if(n&&Date.now()<pollUntil)return '<div id="cldbox"><p style="line-height:1.5">'+clt('sent',esc(em))+'</p><label class="fld">'+clt('codeL')+'<input id="cl-code" class="codein" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="••••••"></label><p class="err" id="clerr"></p><button type="button" class="btn" id="cldcode" style="width:100%;margin-bottom:12px">'+clt('codeBtn')+'</button><p class="ih"><span class="typ"><i></i><i></i><i></i></span> '+clt('wait')+'</p><p class="ih">'+clt('spam')+'</p><button type="button" class="btn ghost" id="cldagain" style="width:100%">'+clt('again')+'</button></div>';
  return '<div id="cldbox"><p class="ih" style="margin-top:0">'+clt('why')+'</p><label class="fld">'+clt('email')+'<input id="cl-email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" value="'+esc(em)+'" placeholder="name@gmail.com"></label><p class="err" id="clerr"></p><button type="button" class="btn" id="cldsend" style="width:100%">'+clt('send')+'</button></div>'}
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
const kNorm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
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
openCloud=function(){openT(clt('title'),cloudHTML())};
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
/* ===== v3: безопасность, удобство, аналитика ===== */
const APPV='3.5.0';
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

/* ---------- 7. Аналитика ---------- */
const own=()=>items.filter(i=>!i.demo);
const monOf=(arr,y,m)=>arr.filter(i=>{const d=parse(i.date);return d.getFullYear()===y&&d.getMonth()===m});
const dShort=d=>d.getDate()+' '+MONG[d.getMonth()];
function anForecast(){const now=new Date(),y=view.getFullYear(),m=view.getMonth();if(y!==now.getFullYear()||m!==now.getMonth())return '<p class="ih">'+xt('fcPast')+'</p>';
  const inc=monOf(incs,y,m).reduce((a,i)=>a+i.amt,0);if(!(inc>0))return '<p class="ih">'+xt('fcNo')+'</p>';
  const spent=monOf(own(),y,m).reduce((a,i)=>a+i.amt,0),planned=debts.reduce((a,x)=>a+planFor(x,y*12+m),0),free=inc-spent-planned;
  const t0=new Date(y,m,now.getDate());let pay=null;const sal=incs.filter(i=>i.t==='salary').sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(sal){const D=parse(sal.date).getDate();for(let k=0;k<3&&!pay;k++){const yy=y,mm=m+k,dim=new Date(yy,mm+1,0).getDate(),c=new Date(yy,mm,Math.min(D,dim));if(c>t0)pay=c}}
  const end=pay||new Date(y,m+1,1),days=Math.max(1,Math.round((end-t0)/864e5));
  const c30=ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-29)),rec30=own().filter(i=>i.date>=c30&&i.date<=ymd(now)&&i.src!=='rec'&&i.cat!=='debt'),first=rec30.length?parse(rec30.reduce((a,i)=>i.date<a?i.date:a,ymd(now))):now;
  const span=Math.max(7,Math.min(30,Math.round((t0-first)/864e5)+1)),avg=rec30.reduce((a,i)=>a+i.amt,0)/span;
  let recSum=0;for(const r of rec){for(let d=new Date(t0.getTime()+864e5);d<end;d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)){const dim=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();if(d.getDate()===Math.min(r.day,dim)&&mIdx(d)>r.last)recSum+=r.amt}}
  const fin=free-avg*days-recSum,lim=(free-recSum)/days;
  return '<p class="xfc">'+(pay?xt('fcDays',days,dShort(pay)):xt('fcEnd',days))+' '+xt('fcFree',rub(Math.round(free)))+'<br>'+xt('fcAvg',rub(Math.round(avg)))+(recSum>0?xt('fcRec',rub(Math.round(recSum))):'')+'.<br>'+(fin>=0?xt('fcOk',rub(Math.round(fin))):xt('fcBad',rub(Math.round(-fin))))+(lim>0?'<br>'+xt('fcLim',rub(Math.floor(lim))):'')+'</p>'}
function anCompare(){const y=view.getFullYear(),m=view.getMonth(),p=new Date(y,m-1,1),a=monOf(own(),y,m),b=monOf(own(),p.getFullYear(),p.getMonth());
  const head='<p class="ch">'+xt('cmT',MON[m],MON[p.getMonth()])+'</p>';if(!a.length&&!b.length)return head+'<p class="ih">'+xt('cmNone')+'</p>';
  const s=arr=>{const o={};for(const i of arr)o[i.cat]=(o[i.cat]||0)+i.amt;return o},A=s(a),B=s(b),ks=[...new Set([...Object.keys(A),...Object.keys(B)])].sort((x,z)=>(A[z]||0)-(A[x]||0));
  const row=(n,c,va,vb,bold)=>{const d=vb>0?Math.round((va/vb-1)*100):null,cl=d==null?'':d>5?'up':d<-5?'dn':'';return '<div class="irow xcm'+(bold?' tot':'')+'">'+(c?'<i class="dot" style="background:'+c+'"></i>':'')+'<span class="rt"><b>'+esc(n)+'</b><span>'+rub(Math.round(vb))+' → '+rub(Math.round(va))+'</span></span><span class="xd '+cl+'">'+(d==null?(va>0?xt('cmNew'):''):(d>0?'+':'')+d+'%')+'</span></div>'};
  const TA=a.reduce((x,i)=>x+i.amt,0),TB=b.reduce((x,i)=>x+i.amt,0);
  return head+ks.map(k=>{const c=CAT[k]||CAT.other;return row(c.n,c.c,A[k]||0,B[k]||0)}).join('')+row(xt('cmTot'),'',TA,TB,1)}
let calSel='';
function anCal(){const y=view.getFullYear(),m=view.getMonth(),dim=new Date(y,m+1,0).getDate(),lead=(new Date(y,m,1).getDay()+6)%7,by={},cnt={};
  for(const i of monOf(own(),y,m)){by[i.date]=(by[i.date]||0)+i.amt;cnt[i.date]=(cnt[i.date]||0)+1}const mx=Math.max(1,...Object.values(by)),td=ymd(new Date());
  let h='<p class="ch">'+xt('calT')+'</p><div class="xcal">'+xt('wd').map(w=>'<span class="xw">'+w+'</span>').join('')+'<span></span>'.repeat(lead);
  for(let d=1;d<=dim;d++){const k=y+'-'+pad2(m+1)+'-'+pad2(d),v=by[k]||0,a=v?(.18+.82*Math.sqrt(v/mx)).toFixed(2):0;
    h+='<button type="button" class="xc'+(k===td?' td':'')+(k===calSel?' sel':'')+'" data-cal="'+k+'" style="'+(v?'--a:'+a:'')+'">'+d+'</button>'}
  return h+'</div><p class="ih" id="xcalinfo" style="margin-top:8px">'+(calSel&&calSel.startsWith(y+'-'+pad2(m+1))?calInfo(calSel,by,cnt):'')+'</p>'}
function calInfo(k,by,cnt){const d=parse(k);return by[k]?xt('calN',dShort(d),rub(Math.round(by[k])),cnt[k]):dShort(d)+' — '+xt('calNo')}
function anTags(){const y=view.getFullYear(),m=view.getMonth(),T=new Map();
  for(const i of own()){const tg=new Set(((i.note||'').match(TAGRE)||[]).map(t=>t.toLowerCase()));for(const t of tg){const e=T.get(t)||{all:0,mon:0};e.all+=i.amt;const d=parse(i.date);if(d.getFullYear()===y&&d.getMonth()===m)e.mon+=i.amt;T.set(t,e)}}
  const r=[...T.entries()].sort((a,b)=>b[1].all-a[1].all);
  return '<p class="ch">'+xt('tgT')+'</p>'+(r.length?r.map(([t,e])=>'<button type="button" class="irow xtag" data-tagq="'+esc(t)+'"><span class="rt"><b>'+esc(t)+'</b><span>'+xt('tgMon',rub(Math.round(e.mon)))+'</span></span><span class="amt">'+xt('tgAll',rub(Math.round(e.all)))+'</span></button>').join(''):'<p class="ih" style="margin-top:0">'+xt('tgH')+'</p>')}
function openAn(){calSel='';openT(xt('anT')+' · '+MON[view.getMonth()],'<p class="ch" style="margin-top:0">'+xt('fcT')+'</p>'+anForecast()+anCompare()+'<div id="xcalw">'+anCal()+'</div>'+anTags())}
$('tbody').addEventListener('click',e=>{const c=e.target.closest('[data-cal]');if(c){calSel=c.dataset.cal;$('xcalw').innerHTML=anCal();return}
  const tq=e.target.closest('[data-tagq]');if(tq){const q=tq.dataset.tagq;openFind();$('fq').value=q;doFind(q)}});

/* ---------- 8. Новые кнопки в панели инструментов ---------- */
$('tools').insertAdjacentHTML('beforeend','<button type="button" class="tool" data-xtool="an"><b>📈</b><span>'+xt('t_an')+'</span></button><button type="button" class="tool" data-xtool="theme"><b>🎨</b><span>'+xt('t_theme')+'</span></button>');
$('tools').addEventListener('click',e=>{const b=e.target.closest('[data-xtool]');if(!b)return;e.stopImmediatePropagation();({an:openAn,theme:openTheme})[b.dataset.xtool]()},true);
const _xR=render;render=function(){_xR();xBakCheck()};

/* ---------- 8b. Обнулить все траты и доходы ---------- */
const RZ={ru:{b:'🗑 Обнулить траты и доходы',t:'🗑 Обнулить всё',h:'Удалятся все траты ({0}) и доходы ({1}) за всё время. Долги, карты, цели, бюджеты и регулярные платежи останутся.',bak:'💾 Сначала скачать бэкап',go:'Удалить все траты и доходы',sure:'Точно? Нажми ещё раз',none:'Удалять нечего — трат и доходов нет.',done:'Всё обнулено',undo:'Вернуть'},
uz:{b:"🗑 Xarajat va daromadlarni tozalash",t:'🗑 Hammasini tozalash',h:"Barcha xarajatlar ({0}) va daromadlar ({1}) o'chiriladi. Qarzlar, kartalar, maqsadlar, byudjetlar va doimiy to'lovlar qoladi.",bak:'💾 Avval zaxirani yuklab olish',go:"Barcha xarajat va daromadlarni o'chirish",sure:'Rostdanmi? Yana bir marta bosing',none:"O'chiradigan narsa yo'q.",done:'Hammasi tozalandi',undo:'Qaytarish'},
en:{b:'🗑 Reset expenses and income',t:'🗑 Reset everything',h:'All expenses ({0}) and income ({1}) will be deleted. Debts, cards, goals, budgets and recurring payments stay.',bak:'💾 Download a backup first',go:'Delete all expenses and income',sure:'Sure? Tap again',none:'Nothing to delete — no expenses or income.',done:'Everything reset',undo:'Undo'}};
const rz=k=>(RZ[L]||RZ.ru)[k];
function openReset(){const n=items.filter(i=>!i.demo).length,m=incs.length;
  openT(rz('t'),n+m?'<p class="ih" style="margin-top:0">'+rz('h').replace('{0}',n).replace('{1}',m)+'</p><button type="button" class="btn ghost" id="rzbak" style="width:100%;margin-top:6px">'+rz('bak')+'</button><button type="button" class="btn del" id="rzgo" style="width:100%;margin-top:12px">'+rz('go')+'</button>':'<p class="ih" style="margin-top:0">'+rz('none')+'</p>')}
$('tbody').addEventListener('click',e=>{const t=e.target;if(t.closest('#rzbak')){exportBak();return}
  const g=t.closest('#rzgo');if(!g)return;if(!g.dataset.sure){g.dataset.sure=1;g.textContent=rz('sure');return}
  const snap={items:items.slice(),incs:incs.slice()};items=[];incs=[];demo=false;saveLocal();closeT();render();
  const old=document.querySelector('.xupd.rz');if(old)old.remove();
  document.body.insertAdjacentHTML('beforeend','<div class="xupd rz" data-nt><span>🗑 '+rz('done')+'</span><button type="button">'+rz('undo')+'</button></div>');
  const bar=document.querySelector('.xupd.rz'),tm=setTimeout(()=>{bar.remove();for(const i of snap.items)if(i.ph)rcpDel(i.id).catch(()=>{})},10000);
  bar.querySelector('button').addEventListener('click',()=>{clearTimeout(tm);bar.remove();items=snap.items.concat(items);incs=snap.incs.concat(incs);saveLocal();render()})});
$('rline').insertAdjacentHTML('afterend','<p class="sync" data-nt style="margin-top:10px"><button type="button" class="rzb" id="rzb">'+rz('b')+'</button></p>');
$('rzb').addEventListener('click',openReset);

/* ---------- 10. Красочные отчёты, итоги года, Excel ---------- */
const RPT={
ru:{bM:'🚀 Красочный отчёт за месяц',bY:'🌌 Итоги года',bX:'📊 Excel-файл (.xlsx)',hdr:'Отчёты',
 tagM:'XOMACHECK // ОТЧЁТ ЗА МЕСЯЦ',tagY:'XOMACHECK // ИТОГИ ГОДА',spent:'ПОТРАЧЕНО',inc:'ДОХОДЫ',left:'ОСТАЛОСЬ',saved:'отложено {0}%',over:'перерасход',
 byCat:'КУДА УШЛИ ДЕНЬГИ',daily:'ТРАТЫ ПО ДНЯМ',avg:'в среднем {0} в день',top:'САМЫЕ КРУПНЫЕ ТРАТЫ',vs:'ПО СРАВНЕНИЮ С ПРОШЛЫМ МЕСЯЦЕМ',more:'больше',less:'меньше',same:'столько же',
 months:'ПО МЕСЯЦАМ',hl:'ГЛАВНОЕ ЗА ГОД',best:'Самый экономный месяц',worst:'Самый затратный месяц',topCat:'Главная категория',avgM:'В среднем за месяц',big:'Самая крупная трата',cats:'КАТЕГОРИИ',
 rest:'Остальное',ops:'операций: {0}',empty:'За этот период трат нет',gen:'Создано в Xomacheck · {0}',
 png:'🖼 Картинка',pdf:'📄 PDF',pdfH:'В окне печати выбери «Сохранить в Файлы» или «Сохранить как PDF».',
 xs:['Траты','Доходы','Итоги по месяцам'],xc:['Дата','Категория','Сумма','Валюта','Сумма в исходной валюте','Исходная валюта','Заметка','Карта'],xi:['Дата','Тип','Сумма','Валюта','Заметка'],xm:['Месяц','Доходы','Траты','Остаток']},
uz:{bM:'🚀 Oy uchun rangli hisobot',bY:'🌌 Yil yakunlari',bX:'📊 Excel fayl (.xlsx)',hdr:'Hisobotlar',
 tagM:'XOMACHECK // OYLIK HISOBOT',tagY:'XOMACHECK // YIL YAKUNLARI',spent:'SARFLANDI',inc:'DAROMAD',left:'QOLDI',saved:'{0}% tejaldi',over:'ortiqcha sarf',
 byCat:'PUL QAYERGA KETDI',daily:'KUNLAR BO‘YICHA',avg:'kuniga o‘rtacha {0}',top:'ENG KATTA XARAJATLAR',vs:'O‘TGAN OY BILAN SOLISHTIRGANDA',more:'ko‘proq',less:'kamroq',same:'shuncha',
 months:'OYLAR BO‘YICHA',hl:'YILNING ASOSIYLARI',best:'Eng tejamkor oy',worst:'Eng qimmat oy',topCat:'Asosiy toifa',avgM:'Oyiga o‘rtacha',big:'Eng katta xarajat',cats:'TOIFALAR',
 rest:'Boshqalar',ops:'amallar: {0}',empty:'Bu davrda xarajat yo‘q',gen:'Xomacheck’da yaratildi · {0}',
 png:'🖼 Rasm',pdf:'📄 PDF',pdfH:'Chop etish oynasida «Fayllarga saqlash» yoki «PDF sifatida saqlash»ni tanlang.',
 xs:['Xarajatlar','Daromadlar','Oylar bo‘yicha'],xc:['Sana','Toifa','Summa','Valyuta','Asl valyutadagi summa','Asl valyuta','Izoh','Karta'],xi:['Sana','Turi','Summa','Valyuta','Izoh'],xm:['Oy','Daromad','Xarajat','Qoldiq']},
en:{bM:'🚀 Colorful monthly report',bY:'🌌 Year in review',bX:'📊 Excel file (.xlsx)',hdr:'Reports',
 tagM:'XOMACHECK // MONTHLY REPORT',tagY:'XOMACHECK // YEAR IN REVIEW',spent:'SPENT',inc:'INCOME',left:'LEFT',saved:'{0}% saved',over:'overspent',
 byCat:'WHERE THE MONEY WENT',daily:'SPENDING BY DAY',avg:'{0} a day on average',top:'BIGGEST EXPENSES',vs:'VS LAST MONTH',more:'more',less:'less',same:'the same',
 months:'BY MONTH',hl:'YEAR HIGHLIGHTS',best:'Most frugal month',worst:'Most expensive month',topCat:'Top category',avgM:'Monthly average',big:'Biggest expense',cats:'CATEGORIES',
 rest:'Others',ops:'transactions: {0}',empty:'No expenses in this period',gen:'Made with Xomacheck · {0}',
 png:'🖼 Image',pdf:'📄 PDF',pdfH:'In the print dialog choose “Save to Files” or “Save as PDF”.',
 xs:['Expenses','Income','Monthly totals'],xc:['Date','Category','Amount','Currency','Original amount','Original currency','Note','Card'],xi:['Date','Type','Amount','Currency','Note'],xm:['Month','Income','Expenses','Balance']}};
const rpt=(k,...a)=>{const v=(RPT[L]||RPT.ru)[k]??RPT.ru[k];return typeof v==='string'?v.replace(/\{(\d)\}/g,(_,i)=>a[i]):v};
const NEON={food:'#3dffb0',cafe:'#ff9f43',trans:'#00d4ff',home:'#b57bff',shop:'#ff4fa3',health:'#2ee6d6',fun:'#ffd23f',phone:'#8fa8ff',debt:'#ff6b6b',other:'#9aa5a1'};
const ncol=c=>NEON[c]||(CAT[c]||CAT.other).c;
const FF="'Space Grotesk','SF Pro Display',-apple-system,'Segoe UI',Roboto,sans-serif",FM="'SF Mono',Menlo,Consolas,monospace";
const cut=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n-1)+'…':s};
const R=v=>rub(Math.round(v));
const T=(x,y,s,o={})=>'<text x="'+x+'" y="'+y+'" font-family="'+(o.m?FM:FF)+'" font-size="'+(o.fs||28)+'" font-weight="'+(o.w||500)+'" fill="'+(o.f||'#eafff6')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.ls?' letter-spacing="'+o.ls+'"':'')+(o.op?' opacity="'+o.op+'"':'')+(o.flt?' filter="url(#'+o.flt+')"':'')+'>'+esc(s)+'</text>';
const fitFs=(s,max,w)=>Math.min(max,Math.floor(w/(String(s).length*.62)));
function svgFrame(W,H,body){
  let grid='';for(let x=0;x<=W;x+=60)grid+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="'+H+'"/>';for(let y=0;y<=H;y+=60)grid+='<line x1="0" y1="'+y+'" x2="'+W+'" y2="'+y+'"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><defs>'+
  '<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a12"/><stop offset=".5" stop-color="#06140f"/><stop offset="1" stop-color="#0a0618"/></linearGradient>'+
  '<linearGradient id="gN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dffb0"/><stop offset=".55" stop-color="#00d4ff"/><stop offset="1" stop-color="#b57bff"/></linearGradient>'+
  '<linearGradient id="gW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8ffcd6"/></linearGradient>'+
  '<linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.09)"/><stop offset="1" stop-color="rgba(255,255,255,.02)"/></linearGradient>'+
  '<linearGradient id="gB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00d4ff"/><stop offset="1" stop-color="#3dffb0"/></linearGradient>'+
  '<linearGradient id="gI" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5b3cff"/><stop offset="1" stop-color="#b57bff"/></linearGradient>'+
  '<radialGradient id="o1"><stop offset="0" stop-color="#3dffb0" stop-opacity=".45"/><stop offset="1" stop-color="#3dffb0" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="o2"><stop offset="0" stop-color="#b57bff" stop-opacity=".40"/><stop offset="1" stop-color="#b57bff" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="o3"><stop offset="0" stop-color="#00d4ff" stop-opacity=".35"/><stop offset="1" stop-color="#00d4ff" stop-opacity="0"/></radialGradient>'+
  '<filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>'+'<filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
  '</defs><rect width="'+W+'" height="'+H+'" fill="url(#bg)"/><g stroke="rgba(61,255,176,.06)" stroke-width="1">'+grid+'</g>'+
  '<circle cx="'+(W-80)+'" cy="120" r="420" fill="url(#o1)"/><circle cx="60" cy="'+Math.round(H*.45)+'" r="460" fill="url(#o2)"/><circle cx="'+(W-120)+'" cy="'+(H-260)+'" r="420" fill="url(#o3)"/>'+
  body+'</svg>'}
const card=(x,y,w,h,acc)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="34" fill="url(#gC)" stroke="'+(acc||'rgba(61,255,176,.28)')+'" stroke-width="2"/>';
const secT=(y,s)=>'<rect x="60" y="'+(y-26)+'" width="8" height="32" rx="4" fill="url(#gN)"/>'+T(86,y,s,{fs:30,w:700,ls:4,f:'#8ffcd6'});
function hdr(W,tag,title,sub){return T(60,110,tag,{m:1,fs:24,ls:5,f:'#3dffb0',op:.9})+'<rect x="60" y="132" width="180" height="4" rx="2" fill="url(#gN)"/>'+
  T(60,250,title,{fs:fitFs(title,104,W-120),w:800,f:'url(#gW)',flt:'gl'})+T(60,306,sub,{fs:30,f:'#9fb8b0'})+
  '<g transform="translate('+(W-150)+',70)" opacity=".9"><circle cx="45" cy="45" r="44" fill="none" stroke="url(#gN)" stroke-width="3"/><circle cx="45" cy="45" r="30" fill="none" stroke="rgba(61,255,176,.35)" stroke-width="2" stroke-dasharray="6 8"/><circle cx="45" cy="45" r="8" fill="#3dffb0" filter="url(#gl)"/></g>'}
function donut(cx,cy,r,parts,center,sub){const tot=parts.reduce((a,p)=>a+p.v,0)||1;let a0=-Math.PI/2,s='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="54"/>';
  for(const p of parts){const a1=a0+p.v/tot*Math.PI*2,gap=parts.length>1?.025:0,b0=a0+gap/2,b1=Math.max(b0+.001,a1-gap/2),lg=b1-b0>Math.PI?1:0;
    s+='<path d="M'+(cx+r*Math.cos(b0)).toFixed(1)+' '+(cy+r*Math.sin(b0)).toFixed(1)+' A'+r+' '+r+' 0 '+lg+' 1 '+(cx+r*Math.cos(b1)).toFixed(1)+' '+(cy+r*Math.sin(b1)).toFixed(1)+'" fill="none" stroke="'+p.c+'" stroke-width="54" stroke-linecap="butt"/>';a0=a1}
  return '<g opacity=".6" filter="url(#bl)">'+s+'</g>'+s+T(cx,cy+6,center,{fs:fitFs(center,46,r*1.45),w:800,a:'middle'})+T(cx,cy+48,sub,{fs:22,f:'#9fb8b0',a:'middle'})}
const sumBy=(arr,f)=>{const o={};for(const i of arr){const k=f(i);o[k]=(o[k]||0)+i.amt}return o};
const monItems=(y,m)=>items.filter(i=>{if(i.demo)return false;const d=parse(i.date);return d.getFullYear()===y&&d.getMonth()===m});
const monIncs=(y,m)=>incs.filter(i=>{const d=parse(i.date);return d.getFullYear()===y&&d.getMonth()===m});
function catParts(arr,n){const o=sumBy(arr,i=>i.cat),e=Object.entries(o).sort((a,b)=>b[1]-a[1]);const top=e.slice(0,n),rest=e.slice(n).reduce((a,x)=>a+x[1],0);
  const p=top.map(([c,v])=>({id:c,n:(CAT[c]||CAT.other).n,c:ncol(c),v}));if(rest>0)p.push({id:'rest',n:rpt('rest'),c:'#5d6b67',v:rest});return p}
const genLine=()=>{const d=new Date();return rpt('gen',d.getDate()+' '+MONG[d.getMonth()]+' '+d.getFullYear())};

function svgMonth(y,m){const W=1080,arr=monItems(y,m),ins=monIncs(y,m),sp=arr.reduce((a,i)=>a+i.amt,0),inc=ins.reduce((a,i)=>a+i.amt,0),left=inc-sp;
  let b=hdr(W,rpt('tagM'),MON[m].toUpperCase()+' '+y,rpt('ops',arr.length)),Y=360;
  // KPI
  b+=card(60,Y,W-120,250,'rgba(61,255,176,.45)')+T(100,Y+66,rpt('spent'),{m:1,fs:24,ls:4,f:'#8ffcd6'});const ss=R(sp);b+=T(100,Y+180,ss,{fs:fitFs(ss,116,W-200),w:800,f:'url(#gN)',flt:'gl'});Y+=280;
  const hw=(W-150)/2;b+=card(60,Y,hw,190,'rgba(0,212,255,.4)')+T(96,Y+60,rpt('inc'),{m:1,fs:22,ls:4,f:'#7fe3ff'})+T(96,Y+140,R(inc),{fs:fitFs(R(inc),58,hw-70),w:700});
  b+=card(90+hw,Y,hw,190,left>=0?'rgba(181,123,255,.45)':'rgba(255,107,107,.6)')+T(126+hw,Y+60,rpt('left'),{m:1,fs:22,ls:4,f:left>=0?'#d4b8ff':'#ff9b9b'})+T(126+hw,Y+128,R(left),{fs:fitFs(R(left),58,hw-70),w:700,f:left>=0?'#eafff6':'#ff8a8a'})+
    T(126+hw,Y+166,inc>0?(left>=0?rpt('saved',Math.round(left/inc*100)):rpt('over')):'—',{fs:24,f:'#9fb8b0'});Y+=250;
  if(!arr.length){b+=T(W/2,Y+80,rpt('empty'),{fs:36,a:'middle',f:'#9fb8b0'});Y+=160}
  else{
    // donut
    b+=secT(Y+20,rpt('byCat'));Y+=60;const parts=catParts(arr,6);b+=card(60,Y,W-120,520)+donut(300,Y+260,170,parts,R(sp),rpt('spent').toLowerCase());
    parts.forEach((p,k)=>{const yy=Y+86+k*58;b+='<circle cx="545" cy="'+(yy-9)+'" r="11" fill="'+p.c+'" filter="url(#gl)"/>'+T(570,yy,cut(p.n,13),{fs:28,w:600})+T(W-100,yy,Math.round(p.v/sp*100)+'%',{fs:28,w:700,a:'end',f:p.c})+T(570,yy+28,R(p.v),{fs:20,f:'#9fb8b0'})});Y+=560;
    // daily bars
    b+=secT(Y+20,rpt('daily'));Y+=60;const dim=new Date(y,m+1,0).getDate(),by={};for(const i of arr){const d=parse(i.date).getDate();by[d]=(by[d]||0)+i.amt}
    const mx=Math.max(...Object.values(by)),ch=300,x0=100,bw=(W-200)/dim,avg=sp/dim;b+=card(60,Y,W-120,440);
    for(let d=1;d<=dim;d++){const v=by[d]||0,h=v?Math.max(6,v/mx*ch):3;b+='<rect x="'+(x0+(d-1)*bw+bw*.18).toFixed(1)+'" y="'+(Y+60+ch-h).toFixed(1)+'" width="'+(bw*.64).toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+Math.min(6,bw*.3).toFixed(1)+'" fill="'+(v?'url(#gB)':'rgba(255,255,255,.12)')+'"'+(v===mx?' filter="url(#gl)"':'')+'/>';
      if(d===1||d%5===0)b+=T(x0+(d-.5)*bw,Y+60+ch+38,String(d),{fs:20,a:'middle',f:'#7d948d',m:1})}
    const ay=Y+60+ch-avg/mx*ch;b+='<line x1="'+x0+'" y1="'+ay.toFixed(1)+'" x2="'+(W-100)+'" y2="'+ay.toFixed(1)+'" stroke="#ffd23f" stroke-width="2" stroke-dasharray="10 8" opacity=".8"/>'+T(W-100,Y+44,rpt('avg',R(avg)),{fs:22,a:'end',f:'#ffd23f'});Y+=480;
    // top 5
    b+=secT(Y+20,rpt('top'));Y+=60;const top=arr.slice().sort((a,c)=>c.amt-a.amt).slice(0,5);b+=card(60,Y,W-120,top.length*96+30);
    top.forEach((i,k)=>{const yy=Y+72+k*96,c=CAT[i.cat]||CAT.other,d=parse(i.date);b+=T(100,yy,String(k+1).padStart(2,'0'),{m:1,fs:34,w:700,f:ncol(i.cat),flt:'gl'})+T(180,yy-8,cut(i.note||c.n,24),{fs:28,w:600})+T(180,yy+24,c.n+' · '+d.getDate()+' '+MONG[d.getMonth()],{fs:20,f:'#9fb8b0'})+T(W-100,yy,R(i.amt),{fs:30,w:700,a:'end'});
      if(k<top.length-1)b+='<line x1="100" y1="'+(yy+48)+'" x2="'+(W-100)+'" y2="'+(yy+48)+'" stroke="rgba(255,255,255,.07)"/>'});Y+=top.length*96+70;
    // vs previous month
    const p=new Date(y,m-1,1),pa=monItems(p.getFullYear(),p.getMonth()),ps=pa.reduce((a,i)=>a+i.amt,0);
    if(ps>0){b+=secT(Y+20,rpt('vs'));Y+=60;const d=Math.round((sp/ps-1)*100),up=d>0,col=d===0?'#9fb8b0':up?'#ff6b6b':'#3dffb1';
      const A=sumBy(arr,i=>i.cat),B=sumBy(pa,i=>i.cat),ks=Object.keys(A).concat(Object.keys(B)).filter((k,ix,s)=>s.indexOf(k)===ix).sort((a,c)=>Math.abs((A[c]||0)-(B[c]||0))-Math.abs((A[a]||0)-(B[a]||0))).slice(0,4);
      b+=card(60,Y,W-120,190+ks.length*62,col)+T(100,Y+100,(d>0?'+':'')+d+'%',{fs:80,w:800,f:col,flt:'gl'})+T(400,Y+72,R(Math.abs(sp-ps))+' '+(d===0?rpt('same'):up?rpt('more'):rpt('less')),{fs:30,w:600})+T(400,Y+110,MON[p.getMonth()]+' '+R(ps)+'  →  '+MON[m]+' '+R(sp),{fs:22,f:'#9fb8b0'});
      const mxd=Math.max(1,...ks.map(k=>Math.abs((A[k]||0)-(B[k]||0))));ks.forEach((k,ix)=>{const yy=Y+180+ix*62,dv=(A[k]||0)-(B[k]||0),w=Math.max(4,Math.abs(dv)/mxd*300);
        b+=T(100,yy,cut((CAT[k]||CAT.other).n,14),{fs:24,w:600})+'<rect x="420" y="'+(yy-20)+'" width="'+w.toFixed(1)+'" height="22" rx="11" fill="'+(dv>0?'#ff6b6b':'#3dffb1')+'" opacity=".85"/>'+T(W-100,yy,(dv>0?'+':dv<0?'−':'')+R(Math.abs(dv)),{fs:22,a:'end',f:dv>0?'#ff9b9b':'#8ffcd7'})});Y+=230+ks.length*62}}
  b+=T(W/2,Y+50,genLine(),{fs:22,a:'middle',f:'#5f7a72',m:1});Y+=100;
  return {svg:svgFrame(W,Y,b),w:W,h:Y}}

function svgYear(y){const W=1080,arr=items.filter(i=>!i.demo&&i.date.startsWith(y+'-')),ins=incs.filter(i=>i.date.startsWith(y+'-')),sp=arr.reduce((a,i)=>a+i.amt,0),inc=ins.reduce((a,i)=>a+i.amt,0),left=inc-sp;
  let b=hdr(W,rpt('tagY'),String(y),rpt('ops',arr.length)),Y=360;
  b+=card(60,Y,W-120,250,'rgba(61,255,176,.45)')+T(100,Y+66,rpt('spent'),{m:1,fs:24,ls:4,f:'#8ffcd6'});const ss=R(sp);b+=T(100,Y+180,ss,{fs:fitFs(ss,116,W-200),w:800,f:'url(#gN)',flt:'gl'});Y+=280;
  const hw=(W-150)/2;b+=card(60,Y,hw,190,'rgba(0,212,255,.4)')+T(96,Y+60,rpt('inc'),{m:1,fs:22,ls:4,f:'#7fe3ff'})+T(96,Y+140,R(inc),{fs:fitFs(R(inc),58,hw-70),w:700});
  b+=card(90+hw,Y,hw,190,left>=0?'rgba(181,123,255,.45)':'rgba(255,107,107,.6)')+T(126+hw,Y+60,rpt('left'),{m:1,fs:22,ls:4,f:left>=0?'#d4b8ff':'#ff9b9b'})+T(126+hw,Y+128,R(left),{fs:fitFs(R(left),58,hw-70),w:700,f:left>=0?'#eafff6':'#ff8a8a'})+T(126+hw,Y+166,inc>0?(left>=0?rpt('saved',Math.round(left/inc*100)):rpt('over')):'—',{fs:24,f:'#9fb8b0'});Y+=250;
  if(!arr.length&&!ins.length){b+=T(W/2,Y+80,rpt('empty'),{fs:36,a:'middle',f:'#9fb8b0'});Y+=160}
  else{
    const ms=[...Array(12)].map((_,m)=>({m,s:arr.filter(i=>+i.date.slice(5,7)===m+1).reduce((a,i)=>a+i.amt,0),i:ins.filter(i=>+i.date.slice(5,7)===m+1).reduce((a,i)=>a+i.amt,0)}));
    b+=secT(Y+20,rpt('months'));Y+=60;const ch=320,mx=Math.max(1,...ms.map(x=>Math.max(x.s,x.i))),gw=(W-200)/12;b+=card(60,Y,W-120,470);
    ms.forEach(x=>{const gx=100+x.m*gw,hs=x.s?Math.max(6,x.s/mx*ch):3,hi=x.i?Math.max(6,x.i/mx*ch):3,bw=gw*.3;
      b+='<rect x="'+(gx+gw*.16).toFixed(1)+'" y="'+(Y+60+ch-hi).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+hi.toFixed(1)+'" rx="6" fill="'+(x.i?'url(#gI)':'rgba(255,255,255,.1)')+'"/>'+
         '<rect x="'+(gx+gw*.16+bw+4).toFixed(1)+'" y="'+(Y+60+ch-hs).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+hs.toFixed(1)+'" rx="6" fill="'+(x.s?'url(#gB)':'rgba(255,255,255,.1)')+'" filter="url(#gl)"/>'+
         T(gx+gw/2,Y+60+ch+40,MON[x.m].slice(0,3),{fs:20,a:'middle',f:'#7d948d'})});
    b+='<rect x="100" y="'+(Y+438)+'" width="18" height="18" rx="5" fill="url(#gI)"/>'+T(128,Y+454,rpt('inc').toLowerCase(),{fs:20,f:'#9fb8b0'})+'<rect x="300" y="'+(Y+438)+'" width="18" height="18" rx="5" fill="url(#gB)"/>'+T(328,Y+454,rpt('spent').toLowerCase(),{fs:20,f:'#9fb8b0'});Y+=510;
    // highlights
    const nw=new Date(),act=ms.filter(x=>x.s>0&&!(y===nw.getFullYear()&&x.m===nw.getMonth()));b+=secT(Y+20,rpt('hl'));Y+=60;
    const hl=[];if(act.length){const best=act.reduce((a,x)=>x.s<a.s?x:a),worst=act.reduce((a,x)=>x.s>a.s?x:a);hl.push(['#3dffb0',rpt('best'),MON[best.m],R(best.s)],['#ff6b6b',rpt('worst'),MON[worst.m],R(worst.s)])}
    const C=Object.entries(sumBy(arr,i=>i.cat)).sort((a,c)=>c[1]-a[1]);if(C.length)hl.push([ncol(C[0][0]),rpt('topCat'),(CAT[C[0][0]]||CAT.other).n,R(C[0][1])+' · '+Math.round(C[0][1]/sp*100)+'%']);
    if(act.length)hl.push(['#00d4ff',rpt('avgM'),R(sp/act.length),'']);const bg=arr.slice().sort((a,c)=>c.amt-a.amt)[0];if(bg){const d=parse(bg.date);hl.push(['#ffd23f',rpt('big'),R(bg.amt),cut(bg.note||(CAT[bg.cat]||CAT.other).n,22)+' · '+d.getDate()+' '+MONG[d.getMonth()]])}
    hl.forEach((h,k)=>{const cx=k%2,ry=Math.floor(k/2),x=60+cx*(hw+30),yy=Y+ry*200;b+=card(x,yy,hw,176,h[0])+'<circle cx="'+(x+40)+'" cy="'+(yy+46)+'" r="8" fill="'+h[0]+'" filter="url(#gl)"/>'+T(x+60,yy+54,h[1],{fs:22,f:'#9fb8b0'})+T(x+30,yy+112,cut(h[2],18),{fs:fitFs(cut(h[2],18),44,hw-60),w:700})+(h[3]?T(x+30,yy+152,h[3],{fs:22,f:h[0]}):'')});Y+=Math.ceil(hl.length/2)*200+20;
    // category ranking
    if(C.length){b+=secT(Y+20,rpt('cats'));Y+=60;const top=C.slice(0,7);b+=card(60,Y,W-120,top.length*74+40);
      top.forEach(([c,v],k)=>{const yy=Y+64+k*74,w=v/C[0][1]*(W-460);b+=T(100,yy,cut((CAT[c]||CAT.other).n,12),{fs:26,w:600})+'<rect x="330" y="'+(yy-22)+'" width="'+(W-460)+'" height="26" rx="13" fill="rgba(255,255,255,.06)"/><rect x="330" y="'+(yy-22)+'" width="'+Math.max(8,w).toFixed(1)+'" height="26" rx="13" fill="'+ncol(c)+'" filter="url(#gl)"/>'+T(W-100,yy+30,R(v),{fs:20,a:'end',f:'#9fb8b0'})});Y+=top.length*74+80}}
  b+=T(W/2,Y+50,genLine(),{fs:22,a:'middle',f:'#5f7a72',m:1});Y+=100;
  return {svg:svgFrame(W,Y,b),w:W,h:Y}}

/* окно просмотра отчёта */
let rpS={k:'m',y:0,m:0,cur:null};
document.body.insertAdjacentHTML('beforeend','<div class="rpv" id="rpv" hidden data-nt><div class="rpbar"><button type="button" class="rpb" id="rpx" aria-label="×">✕</button><button type="button" class="rpb" id="rpp" aria-label="‹">‹</button><span id="rpt"></span><button type="button" class="rpb" id="rpn" aria-label="›">›</button><button type="button" class="rpb rpa" id="rpimg"></button><button type="button" class="rpb rpa" id="rppdf"></button></div><div class="rpbody" id="rpbody"></div><p class="rph" id="rph"></p></div>');
function rpDraw(){const r=rpS.k==='m'?svgMonth(rpS.y,rpS.m):svgYear(rpS.y);rpS.cur=r;$('rpbody').innerHTML=r.svg;$('rpt').textContent=rpS.k==='m'?MON[rpS.m]+' '+rpS.y:String(rpS.y);
  $('rpimg').textContent=rpt('png');$('rppdf').textContent=rpt('pdf');$('rph').textContent='';$('rpv').scrollTop=0}
function openReport(k){closeT();const v=view||new Date();rpS={k,y:v.getFullYear(),m:v.getMonth(),cur:null};$('rpv').hidden=false;document.documentElement.classList.add('rpon');rpDraw()}
$('rpx').addEventListener('click',()=>{$('rpv').hidden=true;document.documentElement.classList.remove('rpon');$('rpbody').innerHTML=''});
$('rpp').addEventListener('click',()=>{if(rpS.k==='m'){const d=new Date(rpS.y,rpS.m-1,1);rpS.y=d.getFullYear();rpS.m=d.getMonth()}else rpS.y--;rpDraw()});
$('rpn').addEventListener('click',()=>{if(rpS.k==='m'){const d=new Date(rpS.y,rpS.m+1,1);rpS.y=d.getFullYear();rpS.m=d.getMonth()}else rpS.y++;rpDraw()});
const rpName=ext=>'Xomacheck-'+(rpS.k==='m'?rpS.y+'-'+pad2(rpS.m+1):rpS.y)+'.'+ext;
async function shareBlob(blob,name){const f=new File([blob],name,{type:blob.type});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
async function svgToPng(r){const img=new Image(),url=URL.createObjectURL(new Blob([r.svg],{type:'image/svg+xml'}));
  try{await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});const c=document.createElement('canvas');c.width=r.w;c.height=r.h;c.getContext('2d').drawImage(img,0,0,r.w,r.h);return await new Promise(ok=>c.toBlob(ok,'image/png'))}finally{URL.revokeObjectURL(url)}}
$('rpimg').addEventListener('click',async()=>{try{const b=await svgToPng(rpS.cur);if(!b)throw 0;await shareBlob(b,rpName('png'))}catch(e){$('rph').textContent='⚠️ '+(e&&e.message||'PNG')}});
$('rppdf').addEventListener('click',()=>{$('rph').textContent=rpt('pdfH');const st=document.createElement('style');st.id='rppg';st.textContent='@page{size:'+rpS.cur.w+'px '+rpS.cur.h+'px;margin:0}';document.head.appendChild(st);
  const t=document.title;document.title=rpName('pdf').replace(/\.pdf$/,'');setTimeout(()=>{window.print();setTimeout(()=>{document.title=t;st.remove()},500)},50)});

/* ---- Excel (.xlsx) без библиотек ---- */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=-1;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return (c^-1)>>>0};
function zipStore(files,type){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
  for(const f of files){const nm=enc.encode(f.name),d=typeof f.data==='string'?enc.encode(f.data):f.data,crc=crc32(d);
    const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(h.buffer),nm,d);
    const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length}
  const cdl=cd.reduce((a,u)=>a+u.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdl,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cd,new Uint8Array(e.buffer)],{type})}
const xe=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');
const colL=n=>{let s='';n++;while(n){const r=(n-1)%26;s=String.fromCharCode(65+r)+s;n=Math.floor((n-1)/26)}return s};
const xDate=s=>{const [y,m,d]=s.split('-').map(Number);return (Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5};
function xSheet(head,rows,widths){const cell=(v,r,c)=>{const ref=colL(c)+r;if(v==null||v==='')return '';if(typeof v==='object'&&v.d)return '<c r="'+ref+'" s="2"><v>'+xDate(v.d)+'</v></c>';
    if(typeof v==='number'&&isFinite(v))return '<c r="'+ref+'" s="'+(Number.isInteger(v)?3:4)+'"><v>'+v+'</v></c>';return '<c r="'+ref+'" t="inlineStr"><is><t xml:space="preserve">'+xe(v)+'</t></is></c>'};
  let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+
    widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData><row r="1">'+head.map((h,c)=>'<c r="'+colL(c)+'1" s="1" t="inlineStr"><is><t>'+xe(h)+'</t></is></c>').join('')+'</row>';
  rows.forEach((row,i)=>{x+='<row r="'+(i+2)+'">'+row.map((v,c)=>cell(v,i+2,c)).join('')+'</row>'});
  return x+'</sheetData>'+(rows.length?'<autoFilter ref="A1:'+colL(head.length-1)+(rows.length+1)+'"/>':'')+'</worksheet>'}
function exportXlsx(){const cn=id=>{const c=cards.find(x=>x.id===id);return c?c.name+(c.last4?' *'+c.last4:''):''},own=items.filter(i=>!i.demo).slice().sort((a,b)=>b.date.localeCompare(a.date)),ic=incs.slice().sort((a,b)=>b.date.localeCompare(a.date));
  const r2=v=>Math.round(v*100)/100;
  const s1=xSheet(rpt('xc'),own.map(i=>[{d:i.date},(CAT[i.cat]||CAT.other).n,r2(i.amt),ccy,i.oc&&i.oc!==ccy?r2(i.oa):'',i.oc&&i.oc!==ccy?i.oc:'',i.note||'',cn(i.card)]),[12,16,16,9,20,14,34,18]);
  const s2=xSheet(rpt('xi'),ic.map(i=>[{d:i.date},(IT[i.t]||IT.other).n,r2(i.amt),ccy,i.note||'']),[12,16,16,9,34]);
  const ms=[...new Set(own.map(i=>i.date.slice(0,7)).concat(ic.map(i=>i.date.slice(0,7))))].sort().reverse(),cs=CATS.map(c=>c.id).filter(c=>own.some(i=>i.cat===c));
  const s3=xSheet(rpt('xm').concat(cs.map(c=>CAT[c].n)),ms.map(mk=>{const a=own.filter(i=>i.date.startsWith(mk)),b=ic.filter(i=>i.date.startsWith(mk)),sp=a.reduce((x,i)=>x+i.amt,0),inc=b.reduce((x,i)=>x+i.amt,0),[y,m]=mk.split('-').map(Number);
    return [MON[m-1]+' '+y,r2(inc),r2(sp),r2(inc-sp)].concat(cs.map(c=>r2(a.filter(i=>i.cat===c).reduce((x,i)=>x+i.amt,0))||''))}),[18,16,16,16].concat(cs.map(()=>14)));
  const sn=rpt('xs').map(s=>xe(s.slice(0,31)));
  const files=[
    {name:'[Content_Types].xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+[1,2,3].map(n=>'<Override PartName="/xl/worksheets/sheet'+n+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>'},
    {name:'_rels/.rels',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
    {name:'xl/workbook.xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sn.map((s,i)=>'<sheet name="'+s+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets>'+(own.length?'<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\''+sn[0]+'\'!$A$1:$H$'+(own.length+1)+'</definedName></definedNames>':'')+'</workbook>'},
    {name:'xl/_rels/workbook.xml.rels',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+[1,2,3].map(n=>'<Relationship Id="rId'+n+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+n+'.xml"/>').join('')+'<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'},
    {name:'xl/styles.xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd.mm.yyyy"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B5D49"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'},
    {name:'xl/worksheets/sheet1.xml',data:s1},{name:'xl/worksheets/sheet2.xml',data:s2},{name:'xl/worksheets/sheet3.xml',data:s3}];
  return shareBlob(zipStore(files,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),'Xomacheck-'+ymd(new Date())+'.xlsx')}

/* кнопки: в «Экспорт» и в «Анализ» */
const rpBtns=()=>'<p class="ch" style="margin-top:0">'+rpt('hdr')+'</p><button type="button" class="btn rpgo" data-rp="m" style="width:100%">'+rpt('bM')+'</button><button type="button" class="btn ghost" data-rp="y" style="width:100%;margin-top:10px">'+rpt('bY')+'</button><button type="button" class="btn ghost" data-rp="x" style="width:100%;margin-top:10px;margin-bottom:18px">'+rpt('bX')+'</button>';
const _rOE=openExp;openExp=function(){_rOE();$('tbody').insertAdjacentHTML('afterbegin',rpBtns())};
const _rOA=openAn;openAn=function(){_rOA();$('tbody').insertAdjacentHTML('afterbegin','<button type="button" class="btn rpgo" data-rp="m" style="width:100%;margin-bottom:16px">'+rpt('bM')+'</button>')};
$('tbody').addEventListener('click',e=>{const b=e.target.closest('[data-rp]');if(!b)return;const k=b.dataset.rp;if(k==='x'){exportXlsx();return}openReport(k)});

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

/* ---------- 12. Розовая тема «Pink Neon»: сердечки, вспышка, отчёты ---------- */
const isPink=()=>document.documentElement.dataset.theme==='pink';
function xInc(){return isPink()?'#c77dff':'#3dffb0'}
const HEART='M12 21s-7.5-4.6-9.6-9.1C.9 8.6 2.6 4.5 6.4 4.1c2.2-.2 4 1 5.6 3 1.6-2 3.4-3.2 5.6-3 3.8.4 5.5 4.5 4 7.8C19.5 16.4 12 21 12 21z';
/* парящие сердечки на фоне */
{const h=document.createElement('div');h.className='hearts';h.setAttribute('aria-hidden','true');let s='';
  for(let k=0;k<14;k++){const sz=10+Math.round(Math.random()*22),fill=k%3===0;
    s+='<i class="'+(fill?'f':'')+'" style="--x:'+Math.round(Math.random()*96)+'%;--y:'+Math.round(Math.random()*90)+'%;--s:'+sz+'px;--d:'+(14+Math.random()*16).toFixed(1)+'s;--dl:-'+(Math.random()*30).toFixed(1)+'s;--o:'+(.25+Math.random()*.45).toFixed(2)+'"></i>'}
  h.innerHTML=s;document.body.prepend(h)}
/* вспышка сердечек, когда добавлена трата */
function heartBurst(x,y){if(!isPink()||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const w=document.createElement('div');w.className='hburst';w.style.left=x+'px';w.style.top=y+'px';
  for(let k=0;k<12;k++){const a=Math.PI*2*k/12+Math.random()*.4,d=70+Math.random()*80,i=document.createElement('i');i.style.setProperty('--tx',(Math.cos(a)*d).toFixed(0)+'px');i.style.setProperty('--ty',(Math.sin(a)*d-40).toFixed(0)+'px');i.style.setProperty('--s',(12+Math.random()*14).toFixed(0)+'px');i.style.animationDelay=(Math.random()*.08).toFixed(2)+'s';w.appendChild(i)}
  document.body.appendChild(w);setTimeout(()=>w.remove(),1300)}
$('form').addEventListener('submit',()=>{const n=items.length,ed=editing;setTimeout(()=>{if(!$('scrim').classList.contains('on')&&!ed&&items.length>=n){const t=$('total')||document.body,r=t.getBoundingClientRect();heartBurst(r.left+Math.min(r.width,260)/2,r.top+r.height/2)}},30)});
/* отчёты в розовой гамме */
const PINKCAT={food:'#ff7ac8',cafe:'#ffb86b',trans:'#8fd3ff',home:'#c77dff',shop:'#ff4f8b',health:'#5ff2d6',fun:'#ffe07a',phone:'#a9b4ff',debt:'#ff5e6c',other:'#b9a3b3'};
const PINKSVG=[['#040a12','#14040f'],['#06140f','#1d0618'],['#0a0618','#100420'],['#3dffb0','#ff4fd8'],['#00d4ff','#ff8ad8'],['#b57bff','#c77dff'],['#8ffcd6','#ffb3ec'],['#eafff6','#fff0fa'],['#7fe3ff','#ffc2ee'],['#9fb8b0','#d6b1c8'],['#7d948d','#a8879b'],['#5f7a72','#8a6a7e'],['#5b3cff','#7a3cff'],
  ['rgba(61,255,176,','rgba(255,79,216,'],['#3dffb1','#5ff2d6'],['#8ffcd7','#a8fff0'],['rgba(0,212,255,','rgba(255,138,216,']];
function pinkify(r){let s=r.svg;for(const [a,b] of PINKSVG)s=s.split(a).join(b);
  const hp=(x,y,sc,op,f)=>'<path d="'+HEART+'" transform="translate('+x+','+y+') scale('+sc+')" fill="'+(f?'#ff4fd8':'none')+'" stroke="#ff4fd8" stroke-width="'+(1.6/sc*2).toFixed(2)+'" opacity="'+op+'" filter="url(#gl)"/>';
  let deco=hp(r.w-210,190,2.2,.55,0)+hp(r.w-120,250,1.3,.4,1)+hp(r.w-300,120,1,.35,0)+hp(40,r.h-140,1.6,.3,0)+hp(r.w-110,r.h-120,1.8,.3,1)+hp(r.w/2+330,r.h-70,1,.35,0);
  s=s.replace('</svg>',deco+'</svg>');return {...r,svg:s}}
{const sw=(f)=>function(...a){if(!isPink())return f(...a);const keep={...NEON};Object.assign(NEON,PINKCAT);try{return pinkify(f(...a))}finally{Object.assign(NEON,keep)}};
  svgMonth=sw(svgMonth);svgYear=sw(svgYear)}

/* ---------- 13. Удаление данных из облака ---------- */
const KD={ru:{b:'🗑 Удалить мои данные из облака',sure:'Точно удалить? Нажми ещё раз',ok:'Данные удалены из облака ✓ На этом телефоне всё осталось. Если облако включено на другом телефоне — отключи его там, иначе он загрузит свои данные снова.',err:'Не получилось удалить. Проверь интернет или напиши на Khmukhammadkhonov@gmail.com'},
uz:{b:"🗑 Ma'lumotlarimni bulutdan o'chirish",sure:"Rostdan o'chirilsinmi? Yana bosing",ok:"Ma'lumotlar bulutdan o'chirildi ✓ Bu telefonda hammasi qoldi. Agar bulut boshqa telefonda yoqilgan bo'lsa, u yerda ham o'chiring, aks holda u ma'lumotlarni qayta yuklaydi.",err:"O'chirib bo'lmadi. Internetni tekshiring yoki Khmukhammadkhonov@gmail.com ga yozing"},
en:{b:'🗑 Delete my data from the cloud',sure:'Sure? Tap again',ok:'Your data was deleted from the cloud ✓ Everything stays on this phone. If the cloud is on for another phone, turn it off there, or it will upload its data again.',err:"Couldn't delete. Check the internet or email Khmukhammadkhonov@gmail.com"}};
const kdt=k=>(KD[L]||KD.ru)[k];
const _kCH=cloudHTML;cloudHTML=function(){const h=_kCH();return skey()?h+'<button type="button" class="btn del" id="kdel" style="width:100%;margin-top:10px">'+kdt('b')+'</button><p class="ih" id="kdelm"></p>':h};
$('tbody').addEventListener('click',async e=>{const b=e.target.closest('#kdel');if(!b)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent=kdt('sure');return}
  const k=skey();if(!k)return;b.disabled=true;
  try{const row=await kGet(k),{kh,ak}=await kd(k),m0=row?row.mod:0;
    const r=await rpc('sync_put',{p_kh:kh,p_data:await encB(ak,{}),p_mod:m0});if(!r.ok)throw 0;
    const chk=await kGet(k);if(chk&&hasData(chk.data||{}))throw 0;
    lsSet('rashody.skey',null);synced=0;lsSet('rashody.synced','0');kView='';kdC=null;renderCloud();closeT();buddy(kdt('ok'),'joy')}
  catch(x){b.disabled=false;const m=$('kdelm');if(m)m.textContent=kdt('err')}});

/* ---------- 14. Настройки PIN и Face ID — только после ввода текущего PIN ---------- */
const PV={ru:{h:'Чтобы изменить защиту, сначала введи текущий PIN-код.',enter:'Текущий PIN-код',chg:'🔁 Сменить PIN-код',changed:'PIN-код изменён ✓'},
uz:{h:'Himoyani o‘zgartirish uchun avval joriy PIN-kodni kiriting.',enter:'Joriy PIN-kod',chg:'🔁 PIN-kodni almashtirish',changed:'PIN-kod almashtirildi ✓'},
en:{h:'To change protection, enter your current PIN first.',enter:'Current PIN',chg:'🔁 Change PIN',changed:'PIN changed ✓'}};
const pvt=k=>(PV[L]||PV.ru)[k];
let pinOk=false,pinChg=false;
new MutationObserver(()=>{if(!$('tscrim').classList.contains('on'))pinOk=false}).observe($('tscrim'),{attributes:true,attributeFilter:['class']});
const _vOP=openPin;openPin=async function(){
  if(pinGet()&&!pinOk){pinBuf='';pinFirst='';pinMode='verify';const w=pinWait();
    openT(tx('pT'),'<p class="ih" style="margin-top:0">'+pvt('h')+'</p><div id="pinset">'+pinPad(pvt('enter'),w>0?xt('pinWait',w):'')+'</div>');return}
  pinChg=false;const r=await _vOP();
  const off=$('pinoff');if(pinGet()&&off&&!$('pinchg'))off.insertAdjacentHTML('beforebegin','<button type="button" class="btn ghost" id="pinchg" style="width:100%;margin-bottom:10px">'+pvt('chg')+'</button>');
  return r};
const _vPK=pinKey;pinKey=async function(k,where){
  if(pinMode==='set2'&&pinChg&&pinBuf.length===3&&k!=='⌫'){const ok=pinBuf+k===pinFirst;await _vPK(k,where);if(ok){pinChg=false;$('buddy')&&buddy(pvt('changed'),'joy')}return}
  if(pinMode!=='verify'||where==='lock')return _vPK(k,where);
  const draw=s=>{const p=$('pinset');if(p)p.innerHTML=pinPad(pvt('enter'),s)};
  const w=pinWait();if(w>0){pinBuf='';draw(xt('pinWait',w));return}
  if(k==='⌫')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<4)pinBuf+=k;
  if(pinBuf.length<4){draw('');return}
  const p=pinBuf;pinBuf='';
  if(await pinCheck(p)){pinFail(0);pinOk=true;pinMode='';openPin()}
  else{const w2=pinFail(1);draw(w2>0?xt('pinWait',w2):tx('pWrong'));const d=$('pinset')&&$('pinset').querySelector('.pdots');if(d)d.classList.add('shake')}};
$('tbody').addEventListener('click',e=>{if(!e.target.closest('#pinchg'))return;pinBuf='';pinFirst='';pinMode='set1';pinChg=true;
  $('tbody').innerHTML='<p class="ih" style="margin-top:0">'+tx('pH')+'</p><div id="pinset">'+pinPad(tx('pNew'),'')+'</div>'});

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

}
