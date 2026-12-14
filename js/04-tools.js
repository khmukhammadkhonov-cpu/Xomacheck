/* Xomacheck · Инструменты: бюджеты, регулярные платежи, цели, графики, поиск, экспорт, PIN, недельный отчёт */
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
function recList(){return rec.length?rec.map(r=>{const c=CAT[r.cat]||CAT.other;return '<div class="irow"><i class="dot" style="background:'+c.c+'"></i><span class="rt"><b>'+esc(r.name)+'</b><span>'+esc(c.n)+' · '+tx('recEvery',r.day)+cardTag(r)+' · '+recNextTxt(r)+'</span></span><span class="amt">'+rub(r.amt)+'</span><button type="button" class="x substar" data-rsub="'+esc(r.id)+'" aria-pressed="'+!!r.sub+'" aria-label="'+esc(sbt('toggle'))+'">'+(r.sub?'★':'☆')+'</button><button type="button" class="x" data-rdel="'+esc(r.id)+'">×</button></div>'}).join(''):'<p class="ih">'+tx('recNone')+'</p>'}
function openRec(){openT(tx('recT'),'<p class="ih" style="margin-top:0">'+tx('recH')+'</p><div id="reclist">'+recList()+'</div><p class="ih" style="margin-top:18px"><b>'+tx('add')+'</b></p>'+
  '<label class="fld">'+tx('recName')+'<input id="r-name" maxlength="40" placeholder="'+tx('recNamePh')+'"></label><div class="two"><label class="fld">'+tx('recAmt')+'<input id="r-amt" inputmode="decimal"></label><label class="fld">'+tx('recDay')+'<input id="r-day" inputmode="numeric" maxlength="2" placeholder="1–28"></label></div>'+
  '<div class="two"><label class="fld">'+tx('recCat')+'<select class="tsel" id="r-cat">'+CATS.map(c=>'<option value="'+c.id+'">'+esc(c.n)+'</option>').join('')+'</select></label><label class="fld">'+tx('recCard')+'<select class="tsel" id="r-card">'+cardSel()+'</select></label></div>'+
  '<label class="ntrow"><span>'+sbt('isSub')+'</span><input type="checkbox" id="r-sub"></label><p class="err" id="rerr2"></p><button type="button" class="btn" id="recadd" style="width:100%">'+tx('add')+'</button>');$('r-cat').value='home'}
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
let pinKey; // ввод PIN — в 07-security.js (с солью и паузой после ошибок)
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
    const now=new Date(),cm=curMonth();rec.push(fxNew({id:uid(),name,amt:r2(a),day,cat:$('r-cat').value,card:$('r-card').value,sub:!!($('r-sub')&&$('r-sub').checked),last:now.getDate()>=day?cm:cm-1}));saveLocal();runRec();openRec();return}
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
