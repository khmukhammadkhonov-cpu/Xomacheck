/* Xomacheck · Сумма с фото чека: распознавание текста прямо на телефоне (Tesseract), ищем «ИТОГО / Jami / Total».
   Фото никуда не отправляется. Модуль и языки (~10 МБ) скачиваются один раз при первом использовании. */
const OCT={
ru:{btn:'🔍 Найти сумму на чеке',first:' (один раз скачает ~10 МБ)',load:'Загружаю распознавание…',read:'Читаю чек… {0}%',found:'На чеке: {0}',put:'Подставить',
  none:'Не нашёл итоговую сумму — введи её вручную',err:'Не удалось распознать — нужен интернет для первой загрузки',again:'Ещё раз'},
uz:{btn:'🔍 Chekdagi summani topish',first:' (bir marta ~10 MB yuklaydi)',load:'Tanib olish yuklanmoqda…',read:'Chek o‘qilmoqda… {0}%',found:'Chekda: {0}',put:'Qo‘yish',
  none:'Jami summa topilmadi — qo‘lda kiriting',err:'Tanib bo‘lmadi — birinchi yuklash uchun internet kerak',again:'Yana'},
en:{btn:'🔍 Find the total on the receipt',first:' (downloads ~10 MB once)',load:'Loading recognition…',read:'Reading the receipt… {0}%',found:'On the receipt: {0}',put:'Use it',
  none:'Could not find the total — enter it manually',err:'Recognition failed — internet is needed for the first download',again:'Again'}};
const oct=(k,...a)=>((OCT[L]||OCT.ru)[k]||OCT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const TESS='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/',TESS_SRI='sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F';

/* ---- разбор текста чека ---- */
const RC_TOTAL=/(итого|итог\b|всего|к оплате|сумма к оплате|оплачено|jami ?to.?lov|jami|umumiy|to.?lov summasi|total|amount due|grand total)/i;
const RC_SKIP=/(ндс|qqs|vat|налог|soliq|сдача|qaytim|change|скидк|chegirma|discount|бонус|bonus|кешбэк|keshbek|cashback|итого скид)/i;
const RC_NUM=/(\d{1,3}(?:[ ,.'’]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)/g;
function rcNums(line){const out=[];let m;RC_NUM.lastIndex=0;const s=line.replace(/(\d[ ,.]?)([oOоО]+)(?![A-Za-zА-Яа-яЁё])/g,(_,d,o)=>d+'0'.repeat(o.length)).replace(/(\d)[lI|](?=\d)/g,(_,d)=>d+'1');
  while((m=RC_NUM.exec(s))){const raw=m[1];if(/^\d{1,2}[.:]\d{2}$/.test(raw)&&/[:]/.test(s.slice(m.index-1,m.index+raw.length+1)))continue;
    let v=numParse(raw.replace(/['’]/g,' '));if(/^\d{1,3}(\.\d{3})+$/.test(raw))v=+raw.replace(/\./g,'');if(v>0&&v<1e9)out.push(v)}return out}
function parseReceipt(text){const lines=String(text||'').split(/\r?\n/).map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean);if(!lines.length)return null;
  let total=null;
  for(let i=lines.length-1;i>=0&&total==null;i--){const l=lines[i];if(!RC_TOTAL.test(l)||RC_SKIP.test(l))continue;
    const n=rcNums(l.slice(l.search(RC_TOTAL)));if(n.length){total=Math.max(...n);break}
    const nx=lines[i+1]&&!RC_SKIP.test(lines[i+1])?rcNums(lines[i+1]):[];if(nx.length)total=Math.max(...nx)}
  if(total==null){const all=lines.filter(l=>!RC_SKIP.test(l)&&!/(инн|stir|чек ?№|chek ?№|tel|тел|фм|fm|rrn|id\b|№)/i.test(l)).flatMap(l=>/\d[.,]\d{2}\b/.test(l)?rcNums(l):[]);if(all.length)total=Math.max(...all)}
  if(!(total>0))return null;
  let date=null;for(const l of lines){const m=/(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/.exec(l)||/(\d{4})-(\d{2})-(\d{2})/.exec(l);if(m){let [_,a,b,c]=m;let y,mo,d;if(a.length===4){y=+a;mo=+b;d=+c}else{d=+a;mo=+b;y=+c;if(y<100)y+=2000}
    if(y>=2015&&y<=2100&&mo>=1&&mo<=12&&d>=1&&d<=31){date=y+'-'+pad2(mo)+'-'+pad2(d);break}}}
  const STOP=/(чек|кассов|fiskal|фискал|ккм|kkm|инн|stir|адрес|manzil|tel|тел|www|http|добро пожаловать|xush kelibsiz|спасибо|rahmat|^\W+$)/i;
  const LEGAL=/^(ooo|ооо|mchj|мчж|мсно|mcho|мчж|ao|ао|aj|аж|qk|ип|yatt|xk|чп|llc|ltd)$/i;
  let shop='';for(const l of lines.slice(0,6)){const q=/["«“„]([^"»”]{2,40})["»”]/.exec(l);if(q&&/[A-Za-zА-Яа-яЁё]{3}/.test(q[1])&&!STOP.test(q[1])){shop=q[1].trim();break}}
  if(!shop)for(const l of lines.slice(0,6)){const w=l.replace(/[^A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ'’ "«»&.-]/g,'').trim();if(w.replace(/[^A-Za-zА-Яа-яЁё]/g,'').length>=3&&!STOP.test(l)){shop=w.replace(/["«»]/g,' ').split(/\s+/).filter(x=>x&&!LEGAL.test(x)).join(' ').slice(0,40);break}}
  const cat=guessCat(lines.join(' ').toLowerCase());
  return {amount:Math.round(total*100)/100,date,shop,cat}}

/* ---- распознавание ---- */
let tessP=null,tessW=null,ocrFile=null;
function loadTess(){if(window.Tesseract)return Promise.resolve(window.Tesseract);if(tessP)return tessP;
  tessP=new Promise((ok,no)=>{const s=document.createElement('script');s.src=TESS+'tesseract.min.js';s.integrity=TESS_SRI;s.crossOrigin='anonymous';s.onload=()=>window.Tesseract?ok(window.Tesseract):no(new Error('tess'));s.onerror=()=>{tessP=null;no(new Error('tess'))};document.head.appendChild(s)});return tessP}
/* фото → чёрно-белое и достаточно крупное для распознавания */
async function ocrPrep(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  const k=Math.min(2,2200/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);
  const g=c.getContext('2d',{willReadFrequently:true});g.filter='grayscale(1) contrast(1.4)';g.drawImage(img,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(url)}}
let ocrProg=null;
async function ocrRun(file){const T=await loadTess();
  if(!tessW)tessW=await T.createWorker('rus+eng',1,{workerPath:TESS+'worker.min.js',corePath:'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1',logger:m=>{if(ocrProg&&m.status==='recognizing text')ocrProg(Math.round((m.progress||0)*100))}});
  const {data}=await tessW.recognize(await ocrPrep(file));lsSet('rashody.ocrok','1');return data&&data.text||''}

/* ---- кнопка под фото в форме траты ---- */
const _ocSh=shrink;shrink=async function(file){ocrFile=file;return _ocSh(file)};
document.querySelector('.xph').insertAdjacentHTML('afterend','<div class="xocr" id="xocr" hidden data-nt></div>');
let ocrRes=null;
function ocrUI(b){const w=$('xocr');if(!w)return;if(!b){w.hidden=true;w.innerHTML='';ocrFile=null;ocrRes=null;return}
  w.hidden=false;w.innerHTML='<button type="button" class="cchip" id="xocrb">'+oct('btn')+(lsGet('rashody.ocrok')?'':'<span class="ih" style="margin:0">'+oct('first')+'</span>')+'</button>'}
const _ocPS=xPhShow;xPhShow=function(b,other){_ocPS(b,other);try{ocrUI(other?null:b)}catch(e){}};
$('xocr').addEventListener('click',async e=>{const w=$('xocr');
  if(e.target.closest('#xocrput')&&ocrRes){const r=ocrRes,v=String(r.amount).replace('.',',');$('f-amt').value=v;$('f-amt').dispatchEvent(new Event('input',{bubbles:true}));
    if(r.shop&&!$('f-note').value.trim())$('f-note').value=r.shop;if(r.cat&&r.cat!=='other'){selCat=r.cat;chips()}
    if(r.date){const d=parse(r.date),age=(Date.now()-d)/864e5;if(age>=0&&age<62)$('f-date').value=r.date}
    w.innerHTML='<span class="ih" style="margin:0">✓ '+esc(oct('found',rub(r.amount)))+'</span>';return}
  if(!e.target.closest('#xocrb')&&!e.target.closest('#xocragain'))return;
  const f=ocrFile||xPh.blob;if(!f)return;w.innerHTML='<span class="ih" style="margin:0" id="xocrs">'+oct('load')+'</span>';
  ocrProg=p=>{const s=$('xocrs');if(s)s.textContent=oct('read',p)};
  try{const txt=await ocrRun(f);const r=parseReceipt(txt);ocrRes=r;
    w.innerHTML=r?'<span class="ih" style="margin:0">'+esc(oct('found',rub(r.amount)))+(r.shop?' · '+esc(r.shop):'')+'</span> <button type="button" class="cchip" id="xocrput" aria-pressed="true">'+oct('put')+'</button>'
      :'<span class="err" style="margin:0">'+oct('none')+'</span> <button type="button" class="cchip" id="xocragain">'+oct('again')+'</button>'}
  catch(x){w.innerHTML='<span class="err" style="margin:0">'+oct('err')+'</span> <button type="button" class="cchip" id="xocragain">'+oct('again')+'</button>'}
  finally{ocrProg=null}});
