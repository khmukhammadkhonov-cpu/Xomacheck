/* Xomacheck · Розовая тема, удаление данных из облака, настройки PIN и Face ID */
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
