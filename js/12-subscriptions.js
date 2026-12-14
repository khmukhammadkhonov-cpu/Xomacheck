/* Xomacheck · Подписки: отметка у регулярных платежей, сумма в месяц и в год, ближайшие списания, напоминание на главном экране */
const SBT={
ru:{badge:'подписка',toggle:'Отметить как подписку',isSub:'Это подписка (Netflix, iCloud, связь…)',sumT:'Подписки',perM:'в месяц',perY:'в год',
  none:'Отметь звёздочкой ☆ платежи, которые являются подписками, — здесь появится, сколько они стоят в месяц и в год.',
  nextT:'Ближайшие списания',today:'сегодня',tmr:'завтра',inD:'через {0} дн.',bnr:'🔔 {0} спишется {1}: {2}',hide:'Скрыть'},
uz:{badge:'obuna',toggle:'Obuna deb belgilash',isSub:'Bu obuna (Netflix, iCloud, aloqa…)',sumT:'Obunalar',perM:'oyiga',perY:'yiliga',
  none:'Obuna bo‘lgan to‘lovlarni ☆ bilan belgilang — bu yerda ular oyiga va yiliga qancha turishi ko‘rinadi.',
  nextT:'Yaqin yechimlar',today:'bugun',tmr:'ertaga',inD:'{0} kundan keyin',bnr:'🔔 {0} {1} yechiladi: {2}',hide:'Yopish'},
en:{badge:'subscription',toggle:'Mark as subscription',isSub:'This is a subscription (Netflix, iCloud, phone…)',sumT:'Subscriptions',perM:'per month',perY:'per year',
  none:'Star ☆ the payments that are subscriptions — you will see what they cost per month and per year here.',
  nextT:'Upcoming charges',today:'today',tmr:'tomorrow',inD:'in {0} days',bnr:'🔔 {0} will be charged {1}: {2}',hide:'Hide'}};
const sbt=(k,...a)=>((SBT[L]||SBT.ru)[k]||SBT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
// названия, по которым подписку узнаём сами
const SUBRE=/netflix|spotify|youtube|icloud|apple|google ?one|yandex ?plus|яндекс ?плюс|kinopoisk|кинопоиск|okko|ivi|amediateka|megogo|telegram ?premium|chatgpt|openai|claude|disney|hbo|prime|playstation|xbox|steam|adobe|canva|notion|dropbox|подписк|obuna|beeline|ucell|uzmobile|mobiuz|humans|uztelecom|интернет|internet|связь|aloqa|sarkor|turon|comnet|tv/i;

/* следующая дата списания регулярного платежа */
function recNext(r,now){now=now||new Date();const cm=curMonth();let lm=Math.max(r.last==null?cm-1:r.last,cm-1)+1;
  for(;;){const y=Math.floor(lm/12),m=lm%12,d=Math.min(r.day,new Date(y,m+1,0).getDate()),dt=new Date(y,m,d);
    if(lm>cm||dt>=new Date(now.getFullYear(),now.getMonth(),now.getDate()))return dt;lm++}}
const dayDiff=(a,b)=>Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())-new Date(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
function whenTxt(dt){const n=dayDiff(dt,new Date());return n<=0?sbt('today'):n===1?sbt('tmr'):n<=6?sbt('inD',n):dt.getDate()+' '+MONG[dt.getMonth()]}
function recNextTxt(r){try{return whenTxt(recNext(r))}catch(e){return ''}}

/* сводка и ближайшие списания сверху экрана «Регулярные» */
function subsHTML(){const subs=rec.filter(r=>r.sub),m=subs.reduce((a,r)=>a+(+r.amt||0),0);
  let h='<div class="subsum"><div class="subh"><b>⭐ '+sbt('sumT')+(subs.length?' · '+subs.length:'')+'</b></div>'+
    (subs.length?'<div class="subn"><span><b>'+rub(Math.round(m))+'</b> '+sbt('perM')+'</span><span><b>'+rub(Math.round(m*12))+'</b> '+sbt('perY')+'</span></div>':'<p class="ih" style="margin:6px 0 0">'+sbt('none')+'</p>')+'</div>';
  const up=rec.map(r=>({r,dt:recNext(r)})).filter(x=>dayDiff(x.dt,new Date())<=31).sort((a,b)=>a.dt-b.dt).slice(0,6);
  if(up.length)h+='<p class="ih" style="margin:14px 0 4px"><b>'+sbt('nextT')+'</b></p>'+up.map(({r,dt})=>'<div class="irow"><span class="rt"><b>'+esc(r.name)+'</b><span>'+whenTxt(dt)+'</span></span><span class="amt">'+rub(r.amt)+'</span></div>').join('');
  return h}
const _sbOR=openRec;openRec=function(){_sbOR();const b=$('tbody');if(b&&!$('subwrap')){b.insertAdjacentHTML('afterbegin','<div id="subwrap">'+subsHTML()+'</div>')}
  const n=$('r-name'),c=$('r-sub');if(n&&c)n.addEventListener('input',()=>{if(!c.dataset.touched)c.checked=SUBRE.test(n.value)});if(c)c.addEventListener('change',()=>{c.dataset.touched=1})};

/* звёздочка: отметить или снять подписку */
$('tbody').addEventListener('click',e=>{if(e.target.closest('[data-rdel]')){setTimeout(()=>{const w=$('subwrap');if(w)w.innerHTML=subsHTML();subBanner()},0);return}
  const s=e.target.closest('[data-rsub]');if(!s)return;const r=rec.find(x=>x.id===s.dataset.rsub);if(!r)return;
  r.sub=!r.sub;saveLocal();$('reclist').innerHTML=recList();const w=$('subwrap');if(w)w.innerHTML=subsHTML();subBanner()});

/* напоминание на главном экране: что спишется сегодня или завтра */
$('demo').insertAdjacentHTML('afterend','<div class="note" id="subbnr" hidden data-nt><span id="subbt"></span><button type="button" id="subbx">'+sbt('hide')+'</button></div>');
function subBanner(){const b=$('subbnr');if(!b)return;const hid=lsGet('rashody.subhide')||'',now=new Date();
  const soon=rec.map(r=>({r,dt:recNext(r)})).filter(x=>{const n=dayDiff(x.dt,now);return n>=0&&n<=1}).sort((a,b)=>a.dt-b.dt);
  const key=soon.map(x=>x.r.id+'@'+ymd(x.dt)).join(',');
  if(!soon.length||key===hid){b.hidden=true;return}
  const x=soon[0],more=soon.length>1?' +'+(soon.length-1):'';
  $('subbt').textContent=sbt('bnr',x.r.name,whenTxt(x.dt),rub(x.r.amt))+more;b.hidden=false;b.dataset.key=key}
$('subbx').addEventListener('click',()=>{const b=$('subbnr');lsSet('rashody.subhide',b.dataset.key||'');b.hidden=true});
const _sbR=render;render=function(...a){const r=_sbR(...a);try{subBanner()}catch(e){}return r};
