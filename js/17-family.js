/* Xomacheck · Семейный бюджет: несколько телефонов на одном ключе облака (шифрование уже есть),
   у каждой записи — кто добавил, фильтр «Все / Я / …» на главном экране, приглашение ссылкой или QR-кодом */
const FMT={
ru:{tool:'Семья',t:'👨‍👩‍👧 Семейный бюджет',h:'Ведите учёт вместе: траты и доходы с обоих телефонов попадают в общий список, а у каждой записи видно, кто её добавил. Данные шифруются на телефоне — сервер их прочитать не может.',
  name:'Как тебя зовут?',namePh:'Например, Хонзод',nameErr:'Напиши имя — так тебя увидят остальные',save:'Сохранить',
  create:'Создать семейный бюджет',have:'У меня есть приглашение',members:'Участники',me:'ты',inv:'Пригласить в семью',
  invH:'Пусть второй человек откроет эту ссылку на своём iPhone или отсканирует QR-код камерой. Если Xomacheck у него уже установлен: «Семья» → «У меня есть приглашение» → вставить ссылку. Ссылка даёт полный доступ к вашим данным — отправляй только своим.',
  copy:'Скопировать ссылку',copied:'Скопировано ✓',share:'Отправить',shareT:'Приглашение в семейный бюджет Xomacheck',
  joinT:'Приглашение в семейный бюджет',joinH:'Тебя пригласили вести общий учёт расходов. Твои траты на этом телефоне объединятся с общими.',join:'Присоединиться',joinBad:'Ссылка-приглашение повреждена',
  all:'Все',mine:'Я',by:'👤 {0}',off:'Выйти из семейного бюджета',offH:'Данные останутся на этом телефоне, но перестанут обновляться.',qrErr:'QR-код не загрузился — отправь ссылку',
  ok:'Готово! Теперь вы ведёте бюджет вместе 👨‍👩‍👧',rename:'Имя'},
uz:{tool:'Oila',t:'👨‍👩‍👧 Oilaviy byudjet',h:'Hisobni birga yuriting: ikkala telefondagi xarajat va daromadlar umumiy ro‘yxatga tushadi, har bir yozuvda kim qo‘shgani ko‘rinadi. Ma’lumotlar telefonda shifrlanadi — server ularni o‘qiy olmaydi.',
  name:'Ismingiz nima?',namePh:'Masalan, Xonzod',nameErr:'Ismingizni yozing — boshqalar sizni shunday ko‘radi',save:'Saqlash',
  create:'Oilaviy byudjet yaratish',have:'Menda taklif bor',members:'A’zolar',me:'siz',inv:'Oilaga taklif qilish',
  invH:'Ikkinchi odam bu havolani o‘z iPhone’ida ochsin yoki QR-kodni kamera bilan skanerlasin. Agar Xomacheck o‘rnatilgan bo‘lsa: «Oila» → «Menda taklif bor» → havolani qo‘ying. Havola ma’lumotlaringizga to‘liq kirish beradi — faqat yaqinlaringizga yuboring.',
  copy:'Havolani nusxalash',copied:'Nusxalandi ✓',share:'Yuborish',shareT:'Xomacheck oilaviy byudjetiga taklif',
  joinT:'Oilaviy byudjetga taklif',joinH:'Sizni umumiy xarajatlar hisobini yuritishga taklif qilishdi. Bu telefondagi xarajatlaringiz umumiylari bilan birlashadi.',join:'Qo‘shilish',joinBad:'Taklif havolasi buzilgan',
  all:'Hammasi',mine:'Men',by:'👤 {0}',off:'Oilaviy byudjetdan chiqish',offH:'Ma’lumotlar telefonda qoladi, lekin yangilanmaydi.',qrErr:'QR-kod yuklanmadi — havolani yuboring',
  ok:'Tayyor! Endi byudjetni birga yuritasiz 👨‍👩‍👧',rename:'Ism'},
en:{tool:'Family',t:'👨‍👩‍👧 Family budget',h:'Track money together: expenses and income from both phones go into one list, and every entry shows who added it. Data is encrypted on the phone — the server cannot read it.',
  name:'What is your name?',namePh:'e.g. Khonzod',nameErr:'Enter your name — this is how others will see you',save:'Save',
  create:'Create a family budget',have:'I have an invitation',members:'Members',me:'you',inv:'Invite to the family',
  invH:'Ask the other person to open this link on their iPhone or scan the QR code with the camera. If Xomacheck is already installed: Family → “I have an invitation” → paste the link. The link gives full access to your data — send it only to family.',
  copy:'Copy link',copied:'Copied ✓',share:'Send',shareT:'Invitation to a Xomacheck family budget',
  joinT:'Family budget invitation',joinH:'You were invited to track expenses together. Your expenses on this phone will be merged with the shared ones.',join:'Join',joinBad:'The invitation link is damaged',
  all:'All',mine:'Me',by:'👤 {0}',off:'Leave the family budget',offH:'Data stays on this phone but stops updating.',qrErr:'QR code did not load — send the link',
  ok:'Done! You now share the budget 👨‍👩‍👧',rename:'Name'}};
const fmt=(k,...a)=>((FMT[L]||FMT.ru)[k]||FMT.ru[k]||'').replace(/\{(\d)\}/g,(_,i)=>a[i]);
const QR_SRC='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',QR_SRI='sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k';

/* кто я на этом телефоне */
function famMe(){try{const o=JSON.parse(lsGet('rashody.who')||'null');return o&&o.id?o:null}catch(e){return null}}
const famOn=()=>!!(famMe()&&skey()&&lsGet('rashody.fam'));
function famSetName(n){let me=famMe();if(!me)me={id:'m'+uid()};me.n=String(n).trim().slice(0,30);lsSet('rashody.who',JSON.stringify(me));
  famMembers[me.id]={n:me.n,t:Date.now()};lsSet('rashody.fmem',JSON.stringify(famMembers));return me}
const famName=id=>{const m=famMembers[id];return m&&m.n||''};

/* каждая новая запись получает автора (только в семейном режиме) */
let famSwap=null;
const _fmSL=saveLocal;saveLocal=function(...a){if(famSwap)famRestore();const me=famOn()&&famMe();
  if(me){for(const x of items)if(!x.by&&!x.demo)x.by=me.id;for(const x of incs)if(!x.by)x.by=me.id}return _fmSL(...a)};

/* фильтр на главном экране: подменяем списки на время отрисовки */
let famSel=lsGet('rashody.fsel')||'';
function famRestore(){if(!famSwap)return;items=famSwap.items;incs=famSwap.incs;famSwap=null}
const _fmCB=cardBal;cardBal=function(c){if(!famSwap)return _fmCB(c);const s=famSwap;famRestore();try{return _fmCB(c)}finally{famSwap={items,incs};items=items.filter(famPass);incs=incs.filter(famPass)}};
const famPass=x=>!famSel||(x.by||'')===famSel||(!x.by&&famSel===(famMe()||{}).id);
const _fmR=render;render=function(...a){
  if(!famOn()||!famSel||!famMembers[famSel]){famSel='';const r=_fmR(...a);famChips();return r}
  famSwap={items,incs};items=items.filter(famPass);incs=incs.filter(famPass);
  try{return _fmR(...a)}finally{famRestore();famChips()}};
$('list').insertAdjacentHTML('beforebegin','<div class="cchips famf" id="famf" hidden data-nt></div>');
function famChips(){const w=$('famf');if(!w)return;const me=famMe(),ids=Object.keys(famMembers);
  if(!famOn()||ids.length<2){w.hidden=true;return}
  const others=ids.filter(id=>id!==me.id).sort((a,b)=>famName(a).localeCompare(famName(b)));
  w.innerHTML=[['',fmt('all')],[me.id,fmt('mine')],...others.map(id=>[id,famName(id)])].map(([id,n])=>'<button type="button" class="cchip" data-fsel="'+esc(id)+'" aria-pressed="'+(famSel===id)+'">'+esc(n)+'</button>').join('');w.hidden=false}
$('famf').addEventListener('click',e=>{const b=e.target.closest('[data-fsel]');if(!b)return;famSel=b.dataset.fsel;lsSet('rashody.fsel',famSel||null);render()});
/* «кто добавил» в строках списка */
const _fmCT=cardTag;cardTag=function(i){const s=_fmCT(i);if(!i||!i.by||!famOn())return s;const me=famMe();if(i.by===me.id)return s;const n=famName(i.by);return n?s+' · '+esc(fmt('by',n)):s};

/* ссылка-приглашение: ключ в «#», чтобы он не попадал на сервер даже в логах */
const famLink=()=>location.origin+location.pathname.replace(/[^/]*$/,'')+'#join='+kFmt(skey());
let qrP=null;
function loadQR(){if(window.qrcode)return Promise.resolve(window.qrcode);if(qrP)return qrP;qrP=new Promise((ok,no)=>{const s=document.createElement('script');s.src=QR_SRC;s.integrity=QR_SRI;s.crossOrigin='anonymous';s.onload=()=>window.qrcode?ok(window.qrcode):no();s.onerror=()=>{qrP=null;no()};document.head.appendChild(s)});return qrP}
async function famQR(){const w=$('famqr');if(!w)return;try{const Q=await loadQR();const q=Q(0,'M');q.addData(famLink());q.make();w.innerHTML=q.createSvgTag({cellSize:5,margin:3,scalable:true})}catch(e){w.innerHTML='<p class="ih">'+fmt('qrErr')+'</p>'}}

/* экран «Семья» */
let famView='';
function famHTML(){const me=famMe(),k=skey();
  const nameBox=(v)=>'<label class="fld">'+fmt('name')+'<input id="fm-name" maxlength="30" autocomplete="given-name" placeholder="'+esc(fmt('namePh'))+'" value="'+esc(v||'')+'"></label><p class="err" id="fm-err"></p>';
  if(!me||famView==='name')return '<p class="ih" style="margin-top:0">'+fmt('h')+'</p>'+nameBox(me&&me.n)+'<button type="button" class="btn" id="fm-save" style="width:100%">'+fmt('save')+'</button>';
  if(!k||!lsGet('rashody.fam')){return '<p class="ih" style="margin-top:0">'+fmt('h')+'</p>'+
    '<button type="button" class="btn" id="fm-create" style="width:100%;margin-top:6px">'+fmt('create')+'</button><button type="button" class="btn ghost" id="fm-have" style="width:100%;margin-top:10px">'+fmt('have')+'</button><p class="err" id="fm-err"></p>'}
  const ids=Object.keys(famMembers).sort((a,b)=>a===me.id?-1:b===me.id?1:famName(a).localeCompare(famName(b)));
  return '<p class="ih" style="margin-top:0"><b>'+fmt('members')+'</b></p>'+ids.map(id=>'<div class="irow"><span class="rt"><b>👤 '+esc(famName(id)||'—')+(id===me.id?' <span class="ih" style="display:inline">('+fmt('me')+')</span>':'')+'</b></span>'+(id===me.id?'<button type="button" class="cchip" id="fm-ren">'+fmt('rename')+'</button>':'')+'</div>').join('')+
    '<p class="ih" style="margin-top:18px"><b>'+fmt('inv')+'</b></p><p class="ih">'+fmt('invH')+'</p><div class="famqr" id="famqr"></div>'+
    '<div class="acts" style="margin-top:10px"><button type="button" class="btn ghost" id="fm-copy" style="flex:1">'+fmt('copy')+'</button>'+(navigator.share?'<button type="button" class="btn ghost" id="fm-share" style="flex:1">'+fmt('share')+'</button>':'')+'</div>'+
    '<button type="button" class="btn del" id="fm-off" style="width:100%;margin-top:22px">'+fmt('off')+'</button><p class="ih">'+fmt('offH')+'</p>'}
function openFamily(){openT(fmt('t'),famHTML());if($('famqr'))famQR()}
async function famJoin(key){const k=kNorm(key);if(k.length!==20||[...k].some(c=>!KAB.includes(c)))throw new Error('bad');
  const row=await kGet(k);if(!row)throw new Error('none');
  lsSet('rashody.skey',k);lsSet('rashody.fam','1');synced=0;lsSet('rashody.synced','0');if(!mod){mod=Date.now();lsSet('rashody.mod',String(mod))}
  saveLocal();await syncNow();render();renderCloud()}
$('tbody').addEventListener('click',async e=>{const t=e.target;
  if(t.closest('#fm-save')){const n=($('fm-name').value||'').trim();if(!n){$('fm-err').textContent=fmt('nameErr');return}famSetName(n);famView='';
    if(famJoinKey){const k=famJoinKey;famJoinKey='';openJoin(k);return}if(famOn()){saveLocal();syncNow()}openFamily();render();return}
  if(t.closest('#fm-ren')){famView='name';openFamily();return}
  if(t.closest('#fm-create')){const b=t.closest('button');b.disabled=true;if(!skey()){lsSet('rashody.skey',kNew());synced=0;lsSet('rashody.synced','0')}lsSet('rashody.fam','1');if(!mod){mod=Date.now();lsSet('rashody.mod',String(mod))}
    saveLocal();await syncNow();openFamily();render();renderCloud();buddy(fmt('ok'),'joy');return}
  if(t.closest('#fm-have')){kView='enter';lsSet('rashody.fam','1');openCloud();setTimeout(()=>$('k-in')&&$('k-in').focus(),80);return}
  if(t.closest('#fm-copy')){try{await navigator.clipboard.writeText(famLink());t.closest('button').textContent=fmt('copied')}catch(x){prompt('',famLink())}return}
  if(t.closest('#fm-share')){try{await navigator.share({title:fmt('shareT'),text:fmt('shareT'),url:famLink()})}catch(x){}return}
  const off=t.closest('#fm-off');if(off){if(!off.dataset.sure){off.dataset.sure=1;off.textContent=kst('sure');return}lsSet('rashody.fam',null);famSel='';lsSet('rashody.fsel',null);lsSet('rashody.skey',null);synced=0;lsSet('rashody.synced','0');kdC=null;renderCloud();closeT();render();return}
  if(t.closest('#fm-join')){const b=t.closest('button'),k=b.dataset.k;b.disabled=true;try{await famJoin(k);closeT();buddy(fmt('ok'),'joy')}catch(x){b.disabled=false;$('fm-err').textContent=x.message==='net'?kst('net'):x.message==='none'?kst('none'):fmt('joinBad')}}});
/* подключение по ключу из экрана облака тоже включает семейный режим, если его начали отсюда */
$('tools').insertAdjacentHTML('beforeend','<button type="button" class="tool" data-ftool="1"><b>👨‍👩‍👧</b><span>'+fmt('tool')+'</span></button>');
$('tools').addEventListener('click',e=>{if(!e.target.closest('[data-ftool]'))return;e.stopImmediatePropagation();openFamily()},true);

/* открыли ссылку-приглашение */
let famJoinKey='';
function openJoin(k){if(!famMe()){famJoinKey=k;famView='';openT(fmt('joinT'),'<p class="ih" style="margin-top:0">'+fmt('joinH')+'</p>'+famHTML().replace(/^<p class="ih"[^>]*>.*?<\/p>/,''));return}
  openT(fmt('joinT'),'<p class="ih" style="margin-top:0">'+fmt('joinH')+'</p><div class="keybox">'+esc(kFmt(kNorm(k)))+'</div><p class="err" id="fm-err"></p><button type="button" class="btn" id="fm-join" data-k="'+esc(kNorm(k))+'" style="width:100%">'+fmt('join')+'</button>')}
try{const m=/[#&]join=([A-Za-z0-9-]{20,40})/.exec(location.hash);if(m){history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>openJoin(m[1]),700)}}catch(e){}
