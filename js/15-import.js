/* Xomacheck · Импорт выписки банка (CSV или Excel): сами находим колонки, показываем предпросмотр, пропускаем повторы */
const IMT={
ru:{btn:'📥 Импорт выписки банка',t:'📥 Импорт выписки',h:'Выгрузи выписку из банка, Click или Payme в Excel (.xlsx) или CSV и выбери файл. Я сам найду дату, сумму и описание, разложу по категориям и пропущу то, что уже есть.',
  pick:'Выбрать файл',load:'Читаю файл…',noLib:'Не удалось загрузить модуль для Excel — нужен интернет. CSV читается и без него.',bad:'Не нашёл в файле дату и сумму. Попробуй выгрузить в другом формате (CSV или Excel).',
  found:'Найдено: {0}. Трат: {1}, доходов: {2}. Уже есть в приложении: {3} (сняты галочки).',card:'Карта для всех операций',go:'Импортировать: {0}',done:'Импортировано: {0}',more:'…и ещё {0} — они тоже будут импортированы, если отмечены',
  all:'Отметить все',none:'Снять все',exp:'Трата',inc:'Доход',again:'Другой файл'},
uz:{btn:'📥 Bank ko‘chirmasini import qilish',t:'📥 Ko‘chirmani import qilish',h:'Bank, Click yoki Payme ko‘chirmasini Excel (.xlsx) yoki CSV ko‘rinishida yuklab oling va faylni tanlang. Sana, summa va izohni o‘zim topaman, toifalarga ajrataman va borlarini o‘tkazib yuboraman.',
  pick:'Faylni tanlash',load:'Fayl o‘qilmoqda…',noLib:'Excel moduli yuklanmadi — internet kerak. CSV internetsiz ham o‘qiladi.',bad:'Faylda sana va summa topilmadi. Boshqa formatda (CSV yoki Excel) yuklab ko‘ring.',
  found:'Topildi: {0}. Xarajatlar: {1}, daromadlar: {2}. Ilovada allaqachon bor: {3} (belgi olib tashlangan).',card:'Barcha amallar uchun karta',go:'Import qilish: {0}',done:'Import qilindi: {0}',more:'…yana {0} ta — belgilangan bo‘lsa, ular ham import qilinadi',
  all:'Hammasini belgilash',none:'Belgilarni olish',exp:'Xarajat',inc:'Daromad',again:'Boshqa fayl'},
en:{btn:'📥 Import bank statement',t:'📥 Import statement',h:'Export a statement from your bank, Click or Payme as Excel (.xlsx) or CSV and pick the file. I will find the date, amount and description, sort them into categories and skip what is already here.',
  pick:'Choose file',load:'Reading the file…',noLib:'Could not load the Excel module — internet is needed. CSV works offline.',bad:'Could not find dates and amounts in the file. Try exporting in another format (CSV or Excel).',
  found:'Found: {0}. Expenses: {1}, income: {2}. Already in the app: {3} (unchecked).',card:'Card for all operations',go:'Import: {0}',done:'Imported: {0}',more:'…and {0} more — they will be imported too if checked',
  all:'Check all',none:'Uncheck all',exp:'Expense',inc:'Income',again:'Another file'}};
const imt=(k,...a)=>((IMT[L]||IMT.ru)[k]||IMT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const XLSX_SRC='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',XLSX_SRI='sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw';

/* ---- чтение файла в таблицу (массив строк) ---- */
function csvRows(text){text=String(text).replace(/^﻿/,'');const first=text.split(/\r?\n/).find(l=>l.trim())||'';
  const sep=[';','\t',',','|'].map(s=>[s,first.split(s).length]).sort((a,b)=>b[1]-a[1])[0][0];
  const rows=[];let row=[],cell='',q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=ch;continue}
    if(ch==='"'&&cell==='')q=true;else if(ch===sep){row.push(cell);cell=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell=''}else cell+=ch}
  if(cell!==''||row.length){row.push(cell);rows.push(row)}
  return rows.map(r=>r.map(c=>c.trim())).filter(r=>r.some(c=>c!==''))}
let xlsxP=null;
function loadXlsx(){if(window.XLSX)return Promise.resolve(window.XLSX);if(xlsxP)return xlsxP;
  xlsxP=new Promise((ok,no)=>{const s=document.createElement('script');s.src=XLSX_SRC;s.integrity=XLSX_SRI;s.crossOrigin='anonymous';s.onload=()=>window.XLSX?ok(window.XLSX):no(new Error('xlsx'));s.onerror=()=>{xlsxP=null;no(new Error('xlsx'))};document.head.appendChild(s)});return xlsxP}
async function fileRows(file){const name=(file.name||'').toLowerCase();
  if(/\.(xlsx|xls|xlsm|ods)$/.test(name)){const X=await loadXlsx();const wb=X.read(await file.arrayBuffer(),{type:'array',cellDates:true});
    let best=[];for(const n of wb.SheetNames){const r=X.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:''}).map(r=>r.map(c=>c instanceof Date?c:typeof c==='number'?c:String(c).trim())).filter(r=>r.some(c=>c!==''));if(r.length>best.length)best=r}
    return best}
  let text=await file.text();if(/�/.test(text.slice(0,2000))){try{text=new TextDecoder('windows-1251').decode(await file.arrayBuffer())}catch(e){}}
  return csvRows(text)}

/* ---- разбор значений ---- */
function imDate(v){if(v instanceof Date&&!isNaN(v))return ymd(v);
  const s=String(v||'').trim();let m=/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/.exec(s);if(m)return ok(+m[1],+m[2],+m[3]);
  m=/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/.exec(s);if(m){let y=+m[3];if(y<100)y+=2000;return ok(y,+m[2],+m[1])}
  return null;
  function ok(y,mo,d){if(y<2000||y>2100||mo<1||mo>12||d<1||d>31)return null;return y+'-'+pad2(mo)+'-'+pad2(d)}}
function imNum(v){if(typeof v==='number')return isFinite(v)?v:null;let s=String(v||'').replace(/ /g,' ').trim();if(!s)return null;
  const neg=/^[-−–]|^\(.*\)$|[-−]$/.test(s);s=s.replace(/[^\d.,\s]/g,'').trim();if(!/\d/.test(s))return null;
  const n=numParse(s);if(!isFinite(n))return null;return neg?-n:n}
const IH={date:/дата|date|sana|vaqt|время|kun\b/i,amt:/сумма|amount|summa|miqdor|sum\b|итого/i,out:/расход|списан|дебет|debit|chiqim|yechil|withdraw|outflow|\bout\b/i,inn:/приход|зачисл|поступл|кредит(?!н)|credit|kirim|tushum|inflow|\bin\b/i,
  desc:/описан|назначен|детал|description|details|merchant|магазин|получател|контрагент|izoh|tavsif|maqsad|место|наименов|operation|операци|комментар|payee/i,cur:/валют|currency|valyuta/i};
/* какие колонки что значат: по заголовку, а без него — по содержимому */
function imColumns(rows){let hi=-1,map=null;
  for(let r=0;r<Math.min(rows.length,30);r++){const m={};rows[r].forEach((c,i)=>{const s=String(c||'');if(s.length>60)return;for(const k of ['date','out','inn','amt','desc','cur'])if(m[k]==null&&IH[k].test(s)){m[k]=i;break}});
    if(m.date!=null&&(m.amt!=null||m.out!=null||m.inn!=null)){hi=r;map=m;break}}
  if(!map){const cols=Math.max(...rows.slice(0,50).map(r=>r.length)),score=(f)=>{const s=[];for(let i=0;i<cols;i++)s.push(rows.slice(0,200).filter(r=>f(r[i])).length);return s};
    const ds=score(v=>imDate(v)!=null),ns=score(v=>imNum(v)!=null&&imDate(v)==null),ts=score(v=>typeof v==='string'&&/[a-zа-яё]{3}/i.test(v)&&imDate(v)==null);
    const di=ds.indexOf(Math.max(...ds));ns[di]=-1;const ai=ns.indexOf(Math.max(...ns));ts[di]=ts[ai]=-1;const ti=ts.indexOf(Math.max(...ts));
    if(ds[di]<1||ns[ai]<1)return null;map={date:di,amt:ai,desc:ts[ti]>0?ti:null}}
  return {hi,map}}
function imCat(t){const g=guessCat(String(t).toLowerCase());if(g!=='other')return g;for(const [c,r] of VCAT)if(r.test(t))return c;return 'other'}  // сначала по названию магазина, потом по общим словам
function parseStatement(rows){const c=imColumns(rows);if(!c)return null;const {hi,map}=c,out=[];
  const data=rows.slice(hi+1),amtVals=map.amt!=null?data.map(r=>imNum(r[map.amt])).filter(v=>v!=null):[];const signed=amtVals.some(v=>v<0)&&amtVals.some(v=>v>0);
  for(const r of data){const date=imDate(r[map.date]);if(!date)continue;const desc=map.desc!=null?String(r[map.desc]||'').replace(/\s+/g,' ').trim():'';
    let type=null,a=null;
    if(map.out!=null||map.inn!=null){const o=map.out!=null?imNum(r[map.out]):null,i=map.inn!=null?imNum(r[map.inn]):null;if(o&&Math.abs(o)>0){type='exp';a=Math.abs(o)}else if(i&&Math.abs(i)>0){type='inc';a=Math.abs(i)}}
    if(a==null&&map.amt!=null){const v=imNum(r[map.amt]);if(v==null||v===0)continue;a=Math.abs(v);type=signed?(v<0?'exp':'inc'):(smsType(desc)==='inc'&&SMS_INC.test(desc)?'inc':'exp')}
    if(!(a>0))continue;
    const cur=map.cur!=null?curOf(String(r[map.cur]||'').trim()):'';
    out.push({date,amt:Math.round(a*100)/100,cur:cur||ccy,type,note:desc.slice(0,60),cat:type==='exp'?imCat(desc):'',it:type==='inc'?(SMS_SAL.test(desc)?'salary':'other'):''})}
  return out}
/* уже есть в приложении: та же дата и сумма (в той же валюте) */
function imDup(x){const list=x.type==='inc'?incs:items;return list.some(i=>!i.demo&&i.date===x.date&&Math.abs((i.oc===x.cur?i.oa:i.amt)-x.amt)<0.01)}

/* ---- экран импорта ---- */
let imRows=[];const IM_SHOW=300;
function imView(){const n=imRows.length,e=imRows.filter(x=>x.type==='exp').length,d=imRows.filter(x=>x.dup).length;
  const catSel=(x,i)=>'<select class="tsel imcat" data-imc="'+i+'">'+CATS.map(c=>'<option value="'+c.id+'"'+(c.id===x.cat?' selected':'')+'>'+esc(c.n)+'</option>').join('')+'</select>';
  return '<p class="ih" style="margin-top:0">'+imt('found',n,e,n-e,d)+'</p><label class="fld">'+imt('card')+'<select class="tsel" id="im-card">'+cardSel()+'</select></label>'+
    '<div class="acts" style="margin:4px 0 8px"><button type="button" class="btn ghost" id="im-all" style="flex:1">'+imt('all')+'</button><button type="button" class="btn ghost" id="im-none" style="flex:1">'+imt('none')+'</button></div>'+
    '<div id="imlist">'+imRows.slice(0,IM_SHOW).map((x,i)=>{const d=parse(x.date);return '<div class="irow imrow'+(x.dup?' imdup':'')+'"><input type="checkbox" class="imchk" data-imi="'+i+'"'+(x.on?' checked':'')+'><span class="rt"><b>'+esc(x.note||(x.type==='inc'?imt('inc'):imt('exp')))+'</b><span>'+d.getDate()+' '+MONG[d.getMonth()]+' '+d.getFullYear()+(x.type==='inc'?' · '+esc((IT[x.it]||IT.other).n):'')+'</span>'+(x.type==='exp'?catSel(x,i):'')+'</span><span class="amt" style="color:'+(x.type==='inc'?'var(--neon)':'inherit')+'">'+(x.type==='inc'?'+':'−')+esc(nf.format(x.amt))+' '+esc((CUR[x.cur]||CUR[ccy]).s)+'</span></div>'}).join('')+
    (n>IM_SHOW?'<p class="ih">'+imt('more',n-IM_SHOW)+'</p>':'')+'</div>'+
    '<button type="button" class="btn" id="im-go" style="width:100%;margin-top:12px">'+imt('go',imRows.filter(x=>x.on).length)+'</button><button type="button" class="btn ghost" id="im-again" style="width:100%;margin-top:10px">'+imt('again')+'</button>'}
function imStart(){return '<p class="ih" style="margin-top:0">'+imt('h')+'</p><input type="file" id="im-file" accept=".csv,.txt,.xlsx,.xls,.xlsm,.ods,text/csv" hidden><button type="button" class="btn" id="im-pick" style="width:100%">'+imt('pick')+'</button><p class="err" id="im-err"></p>'}
function openImport(){imRows=[];openT(imt('t'),imStart())}
async function imFile(f){const er=$('im-err');if(er){er.className='ih';er.textContent=imt('load')}
  let rows;try{rows=await fileRows(f)}catch(e){if(er){er.className='err';er.textContent=imt('noLib')}return}
  const r=rows&&parseStatement(rows);if(!r||!r.length){if(er){er.className='err';er.textContent=imt('bad')}return}
  imRows=r.sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{x.dup=imDup(x);x.on=!x.dup;return x});$('tbody').innerHTML=imView()}
function imGo(){const card=($('im-card')||{}).value||'';let n=0;dropDemo();
  for(const x of imRows){if(!x.on)continue;const o={id:uid(),amt:x.amt,note:x.note,date:x.date,ts:Date.now()+n,card,src:'import'};o.oa=x.amt;o.oc=CUR[x.cur]?x.cur:ccy;fx(o);
    if(x.type==='inc'){o.t=IT[x.it]?x.it:'other';incs.push(o)}else{o.cat=CAT[x.cat]?x.cat:'other';items.push(o)}n++}
  saveLocal();render();closeT();showToast(imt('done',n));buddy(imt('done',n),'joy')}
$('tbody').addEventListener('click',e=>{const t=e.target;
  if(t.closest('#im-pick')){$('im-file').click();return}
  if(t.closest('#im-again')){openImport();return}
  if(t.closest('#im-go')){imGo();return}
  if(t.closest('#im-all')||t.closest('#im-none')){const on=!!t.closest('#im-all');imRows.forEach(x=>x.on=on);document.querySelectorAll('.imchk').forEach(c=>c.checked=on);$('im-go').textContent=imt('go',imRows.filter(x=>x.on).length);return}
  if(t.closest('#im-open')){openImport();return}});
$('tbody').addEventListener('change',e=>{const t=e.target;
  if(t.id==='im-file'&&t.files&&t.files[0]){imFile(t.files[0]);return}
  if(t.classList.contains('imchk')){const x=imRows[+t.dataset.imi];if(x)x.on=t.checked;$('im-go').textContent=imt('go',imRows.filter(x=>x.on).length);return}
  if(t.classList.contains('imcat')){const x=imRows[+t.dataset.imc];if(x)x.cat=t.value}});
/* кнопка в «Экспорт» */
const _imOE=openExp;openExp=function(){_imOE();$('tbody').insertAdjacentHTML('beforeend','<button type="button" class="btn ghost" id="im-open" style="width:100%;margin-top:18px">'+imt('btn')+'</button>')};
