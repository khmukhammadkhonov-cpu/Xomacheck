/* Xomacheck · Быстрая запись голосом или одной фразой: «25 000 такси», «зарплата 7 млн».
   Работает тремя путями: кнопка 🎤 в приложении; Siri / кнопка действия через «Команды» (текст «XOMA: …» идёт тем же путём, что и SMS);
   ссылка ?say=… */
const VT={
ru:{btn:'Голосом',t:'🎤 Быстрая запись',h:'Скажи или напиши одной фразой: «25 000 такси», «обед 45 тысяч», «зарплата 7 млн». Чтобы говорить, нажми 🎤 на клавиатуре.',
  ph:'25 000 такси',add:'Записать',err:'Не нашёл сумму — скажи, например: «25 000 такси»',okE:'Записал трату: {0} · {1}',okI:'Записал доход: {0} · {1}',undo:'Отменить',
  siriT:'Как записывать через Siri, не открывая приложение',
  siri:'<ol class="xs"><li>«Команды» → <b>+</b> → назови команду <b>Xomacheck</b> (так её будет звать Siri).</li><li>Добавь действие <b>Диктовать текст</b>.</li><li>Добавь действие <b>Текст</b> и напиши в нём <b>XOMA:</b> и через пробел переменную <b>Диктованный текст</b>.</li><li>Добавь <b>Получить содержимое URL</b> — как для SMS: адрес, метод <b>POST</b>, заголовок <b>apikey</b>, JSON: <b>token</b> = код ниже, <b>body</b> = переменная <b>Текст</b>.</li><li>Готово: «Привет, Siri, Xomacheck» → «25 000 такси». Команду можно поставить и на кнопку действия iPhone.</li></ol>'},
uz:{btn:'Ovoz bilan',t:'🎤 Tez yozish',h:'Bir jumla bilan ayting yoki yozing: «25 000 taksi», «tushlik 45 ming», «oylik 7 mln». Gapirish uchun klaviaturadagi 🎤 ni bosing.',
  ph:'25 000 taksi',add:'Yozish',err:'Summa topilmadi — masalan: «25 000 taksi»',okE:'Xarajat yozildi: {0} · {1}',okI:'Daromad yozildi: {0} · {1}',undo:'Bekor qilish',
  siriT:'Siri orqali ilovani ochmasdan yozish',
  siri:'<ol class="xs"><li>«Shortcuts» → <b>+</b> → buyruq nomi <b>Xomacheck</b> (Siri shu nom bilan chaqiradi).</li><li><b>Dictate Text</b> amalini qo‘shing.</li><li><b>Text</b> amalini qo‘shing: <b>XOMA:</b> va bo‘sh joydan keyin <b>Dictated Text</b> o‘zgaruvchisi.</li><li><b>Get Contents of URL</b> — SMS dagidek: manzil, <b>POST</b>, <b>apikey</b> sarlavhasi, JSON: <b>token</b> = pastdagi kod, <b>body</b> = <b>Text</b>.</li><li>Tayyor: «Hey Siri, Xomacheck» → «25 000 taksi». Buyruqni iPhone’ning Action tugmasiga ham qo‘yish mumkin.</li></ol>'},
en:{btn:'Voice',t:'🎤 Quick entry',h:'Say or type one phrase: “25 000 taxi”, “lunch 45k”, “salary 7 mln”. To speak, tap 🎤 on the keyboard.',
  ph:'25 000 taxi',add:'Add',err:'No amount found — try “25 000 taxi”',okE:'Expense added: {0} · {1}',okI:'Income added: {0} · {1}',undo:'Undo',
  siriT:'Add with Siri without opening the app',
  siri:'<ol class="xs"><li>Shortcuts → <b>+</b> → name it <b>Xomacheck</b> (that is what you say to Siri).</li><li>Add the <b>Dictate Text</b> action.</li><li>Add a <b>Text</b> action: <b>XOMA:</b>, a space and the <b>Dictated Text</b> variable.</li><li>Add <b>Get Contents of URL</b> — same as for SMS: address, <b>POST</b>, header <b>apikey</b>, JSON: <b>token</b> = code below, <b>body</b> = <b>Text</b>.</li><li>Done: “Hey Siri, Xomacheck” → “25 000 taxi”. You can also put it on the iPhone Action button.</li></ol>'}};
const vt=(k,...a)=>((VT[L]||VT.ru)[k]||VT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);

/* слова → категории (вдобавок к тем, что узнаются в SMS) */
const VCAT=[['cafe',/обед|ужин|завтрак|кафе|кофе|ресторан|шаурм|пицц|бургер|lavash|osh\b|плов|tushlik|kechki ovqat|nonushta|choyxona|lunch|dinner|breakfast|coffee/i],
  ['food',/продукт|еда|магазин у дома|овощ|фрукт|хлеб|мясо|молок|bozor|базар|oziq|non\b|go'sht|sabzavot|grocer|food/i],
  ['trans',/такси|taksi|taxi|метро|metro|автобус|avtobus|бензин|benzin|заправк|парковк|проезд|yo'l kira|bus|fuel|gas station/i],
  ['health',/аптек|лекарств|врач|больниц|dorixona|dori|shifokor|pharmacy|doctor|medicine/i],
  ['phone',/связь|телефон|интернет|aloqa|telefon|internet|phone/i],
  ['fun',/кино|игр|концерт|подарок|kino|o'yin|sovg'a|cinema|game|gift/i],
  ['shop',/одежд|обув|кроссовк|покупк|kiyim|poyabzal|clothes|shoes|shopping/i],
  ['home',/коммунал|свет|газ\b|вода|аренд|квартир|kommunal|ijara|elektr|suv\b|rent|utilities/i]];
const VINC=/доход|зарплат|аванс|премия|подработ|вернули долг|daromad|kirim|oylik|maosh|ish haqi|avans|income|salary|bonus/i;
const VSIDE=/подработ|фриланс|qo'shimcha|freelance|side/i;
const VNUM=/(\d+(?:[ . ]\d{3})*(?:[.,]\d+)?)\s*(тыс(?:яч[аи]?)?\.?|тыщ|т\.?(?=\s|$)|k|к|ming|млн|миллион(?:а|ов)?|mln|million|m(?=\s|$))?/i;

function parseVoice(text){let t=String(text||'').replace(/ /g,' ').trim();if(!t)return null;
  const m=VNUM.exec(t);if(!m)return null;
  let v=numParse(m[1]);const mul=(m[2]||'').toLowerCase();if(/^(млн|миллион|mln|million)/.test(mul)||mul==='m')v*=1e6;else if(mul)v*=1e3;
  if(!(v>0))return null;
  const curW=/(\$|доллар|dollar|usd)/i.test(t)?'USD':/(руб|rub|₽)/i.test(t)?'RUB':/(евро|euro|eur|€)/i.test(t)?'EUR':/(тенге|tenge|kzt|₸)/i.test(t)?'KZT':/(сум|so'?m|sum|uzs)/i.test(t)?'UZS':'';
  const type=VINC.test(t)?'inc':'exp';
  let cat='other';for(const [c,r] of VCAT)if(r.test(t)){cat=c;break}if(cat==='other')cat=guessCat(t.toLowerCase());
  // карта: если назвали карту по имени или «наличные»
  let cardId=lastCard();const low=t.toLowerCase();
  if(/наличн|naqd|cash/.test(low))cardId='';else for(const c of cards){const w=(c.name||'').toLowerCase().split(/\s+/).filter(x=>x.length>2);if(w.some(x=>low.includes(x))){cardId=c.id;break}}
  let note=(t.slice(0,m.index)+' '+t.slice(m.index+m[0].length)).replace(/(\$|доллар[а-яё]*|dollar[a-z]*|usd|руб(?:л[а-яё]*)?\.?(?![а-яё])|rub|евро|euro|eur|тенге|tenge|kzt|сум(?:ов|ы|а)?(?![а-яё])|so'?m|\bsum\b|uzs|наличн[а-яё]*|naqd[a-z']*|cash|с карты|на карту|по карте)/gi,' ')
    .replace(/^\s*(трата|расход|xarajat|chiqim|expense|доход|daromad|kirim|income)\s*[:\-–]?\s*/i,'').replace(/\s+/g,' ').replace(/^[\s,.:;–-]+|[\s,.:;–-]+$/g,'');
  note=note.slice(0,40);if(note)note=note[0].toUpperCase()+note.slice(1);
  return {type,it:type==='inc'?(SMS_SAL.test(t)||/\boylik\b/i.test(t)?'salary':VSIDE.test(t)?'side':'other'):'',amount:Math.round(v*100)/100,cur:curW||ccy,note,cat,cardId,balance:null,src:'voice',voice:1}}

/* «XOMA: …» из «Команд» приходит тем же путём, что и SMS */
const _vPS=parseSms;parseSms=function(t){const m=/^\s*xoma\s*[:：]\s*/i.exec(String(t||''));if(m)return parseVoice(String(t).slice(m[0].length));return _vPS(t)};

/* запись + отмена */
let vLast=null;
function voiceAdd(text){const p=parseVoice(text);if(!p)return false;const n=items.length,k=incs.length;addParsed(p,ymd(new Date()));
  const o=p.type==='inc'?incs[incs.length-1]:items[items.length-1];if(incs.length===k&&items.length===n)return false;
  vLast=o;const t=new Date();view=new Date(t.getFullYear(),t.getMonth(),1);saveLocal();render();
  const lbl=o.note||(p.type==='inc'?(IT[o.t]||IT.other).n:(CAT[o.cat]||CAT.other).n);
  showToast(vt(p.type==='inc'?'okI':'okE',rub(o.amt),lbl));const u=$('undo');if(u){u.dataset.orig=u.dataset.orig||u.textContent;u.textContent=vt('undo');u.dataset.voice=1}buddy(vt(p.type==='inc'?'okI':'okE',rub(o.amt),lbl),'joy');return true}
document.addEventListener('click',e=>{const u=e.target.closest('#undo');if(!u||!u.dataset.voice||!vLast)return;e.stopImmediatePropagation();delete u.dataset.voice;
  items=items.filter(i=>i!==vLast);incs=incs.filter(i=>i!==vLast);vLast=null;saveLocal();render();$('toast').classList.remove('on')},true);

const _vST=showToast;showToast=function(m){const u=$('undo');if(u&&u.dataset.orig){u.textContent=u.dataset.orig;delete u.dataset.voice}return _vST(m)};
/* окно быстрой записи */
function openVoice(){const C=window.XOMA_CFG||{};
  openT(vt('t'),'<p class="ih" style="margin-top:0">'+vt('h')+'</p><label class="fld"><input id="v-in" autocomplete="off" enterkeyhint="done" placeholder="'+esc(vt('ph'))+'"></label><p class="err" id="v-err"></p>'+
    '<button type="button" class="btn" id="v-add" style="width:100%">'+vt('add')+'</button>'+
    '<details style="margin-top:16px"><summary class="ih" style="cursor:pointer">'+vt('siriT')+'</summary>'+vt('siri')+(C.url?crow(ct('lUrl'),C.url.replace(/\/$/,'')+'/rest/v1/sms_inbox')+crow('apikey',C.key||'')+crow(ct('lTok'),smsToken()):'')+'<p class="ih">'+ct('tokNote')+'</p></details>');
  try{localStorage.setItem('rashody.smsauto','1')}catch(e){}  // чтобы приложение забирало записи из «Команд»
  setTimeout(()=>{const i=$('v-in');if(i)i.focus()},80)}
function voiceSubmit(){const i=$('v-in');if(!i)return;if(voiceAdd(i.value)){closeT()}else $('v-err').textContent=vt('err')}
$('tbody').addEventListener('click',e=>{if(e.target.closest('#v-add'))voiceSubmit()});
$('tbody').addEventListener('keydown',e=>{if(e.target.id==='v-in'&&e.key==='Enter'){e.preventDefault();voiceSubmit()}});
/* кнопка 🎤 в ряду карт (рядом с SMS) */
const _vRC=renderCards;renderCards=function(){_vRC();const r=$('cardsrow');if(r&&!$('voicecard'))r.insertAdjacentHTML('beforeend','<button type="button" class="bcard addc" id="voicecard"><b>🎤</b><span>'+vt('btn')+'</span></button>')};
$('cardsrow').addEventListener('click',e=>{if(e.target.closest('#voicecard'))openVoice()});
/* ссылка ?say=25000+такси */
try{const q=new URLSearchParams(location.search).get('say');if(q){history.replaceState(null,'',location.pathname);setTimeout(()=>{if(!voiceAdd(q)){openVoice();const i=$('v-in');if(i)i.value=q}},500)}}catch(e){}
