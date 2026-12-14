/* Xomacheck · Кэшбэк: процент у карты (общий и повышенный по категориям), сколько вернётся за месяц */
const CBT={
ru:{pct:'Кэшбэк, %',more:'Повышенный кэшбэк по категориям',moreH:'Пусто — действует общий процент.',line:'💸 Кэшбэк за {0} ≈ {1}',card:'Кэшбэк в этом месяце ≈ {0}',err:'Кэшбэк — от 0 до 100%'},
uz:{pct:'Keshbek, %',more:'Toifalar bo‘yicha yuqori keshbek',moreH:'Bo‘sh — umumiy foiz amal qiladi.',line:'💸 {0} uchun keshbek ≈ {1}',card:'Bu oy keshbek ≈ {0}',err:'Keshbek 0 dan 100% gacha'},
en:{pct:'Cashback, %',more:'Higher cashback by category',moreH:'Empty — the general rate applies.',line:'💸 Cashback for {0} ≈ {1}',card:'Cashback this month ≈ {0}',err:'Cashback must be 0–100%'}};
const cbt=(k,...a)=>((CBT[L]||CBT.ru)[k]||CBT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const cbNum=v=>{const x=parseFloat(String(v==null?'':v).replace(/\s/g,'').replace(',','.'));return isFinite(x)&&x>=0&&x<=100?Math.round(x*100)/100:null};
const cbHas=c=>!!c&&((+c.cb>0)||(c.cbx&&Object.values(c.cbx).some(v=>+v>0)));
function cbRate(c,cat){const x=c&&c.cbx&&cbNum(c.cbx[cat]);return x!=null&&x>0?x:(cbNum(c&&c.cb)||0)}
/* сколько вернётся за месяц (y, m) — по всем картам или по одной */
function cbSum(y,m,card){const pre=y+'-'+pad2(m+1);let s=0;
  for(const i of items){if(i.demo||!i.card||i.cat==='debt'||!(i.date||'').startsWith(pre))continue;if(card&&i.card!==card.id)continue;
    const c=card||cards.find(x=>x.id===i.card);if(!cbHas(c))continue;s+=(+i.amt||0)*cbRate(c,i.cat)/100}
  return Math.round(s*100)/100}

/* поля в окне карты */
$('c-col').insertAdjacentHTML('beforebegin','<label class="fld"><span>'+cbt('pct')+'</span><input id="c-cb" inputmode="decimal" autocomplete="off" placeholder="0"></label>'+
  '<details class="cbx"><summary class="ih">'+cbt('more')+'</summary><p class="ih" style="margin:4px 0 8px">'+cbt('moreH')+'</p><div class="cbgrid" id="c-cbx">'+
  CATS.filter(c=>c.id!=='debt').map(c=>'<label class="cbrow"><i class="dot" style="background:'+c.c+'"></i><span>'+esc(c.n)+'</span><input data-cbc="'+c.id+'" inputmode="decimal" placeholder="—"></label>').join('')+'</div></details>'+
  '<p class="ih" id="c-cbm" style="margin:0 0 8px"></p>');
let cbEdit=null;
const _cbOC=openCard;openCard=function(c){_cbOC(c);cbEdit=c||null;
  $('c-cb').value=c&&+c.cb>0?String(c.cb).replace('.',','):'';
  for(const i of document.querySelectorAll('[data-cbc]')){const v=c&&c.cbx&&+c.cbx[i.dataset.cbc];i.value=v>0?String(v).replace('.',','):''}
  document.querySelector('details.cbx').open=!!(c&&c.cbx&&Object.values(c.cbx).some(v=>+v>0));
  const t=new Date();$('c-cbm').textContent=c&&cbHas(c)?cbt('card',rub(cbSum(t.getFullYear(),t.getMonth(),c))):''};
/* проверка до сохранения (раньше обработчика карты), запись — после */
$('cform').addEventListener('submit',e=>{const bad=[$('c-cb'),...document.querySelectorAll('[data-cbc]')].some(i=>i.value.trim()!==''&&cbNum(i.value)==null);
  if(bad){e.preventDefault();e.stopImmediatePropagation();$('cerr').textContent=cbt('err')}},true);
$('cform').addEventListener('submit',()=>{if($('cscrim').classList.contains('on'))return;const c=cbEdit||cards[cards.length-1];if(!c)return;
  const cb=cbNum($('c-cb').value),x={};for(const i of document.querySelectorAll('[data-cbc]')){const v=cbNum(i.value);if(v!=null&&v>0)x[i.dataset.cbc]=v}
  if(cb>0)c.cb=cb;else delete c.cb;if(Object.keys(x).length)c.cbx=x;else delete c.cbx;saveLocal();render()});

/* строка под картами на главном экране */
$('cardsrow').insertAdjacentHTML('afterend','<p class="cbline" id="cbline" hidden data-nt></p>');
function cbLine(){const e=$('cbline');if(!e)return;if(!cards.some(cbHas)){e.hidden=true;return}
  const y=view.getFullYear(),m=view.getMonth();e.textContent=cbt('line',L==='en'?MON[m]:MON[m].toLowerCase(),rub(Math.round(cbSum(y,m))));e.hidden=false}
const _cbR=render;render=function(...a){const r=_cbR(...a);try{cbLine()}catch(e){}return r};
