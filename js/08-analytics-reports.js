/* Xomacheck · Анализ, красочные отчёты, итоги года, Excel */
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
