/* Xomacheck · Карты и SMS от банка: разбор SMS, автоматика через «Команды» iPhone */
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
function addParsed(p,date){dropDemo();const c=p.cardId?cards.find(x=>x.id===p.cardId):p.last4?cards.find(x=>x.last4===p.last4):null;
  const o={id:uid(),amt:p.amount,note:p.note,date,ts:Date.now(),card:c?c.id:'',src:p.src||'sms'};o.oa=p.amount;o.oc=CUR[p.cur]?p.cur:ccy;fx(o);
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
