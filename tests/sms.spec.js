// Разбор SMS от банков: трата или доход, сумма, категория, тип дохода
const {test}=require('@playwright/test');const {openApp,ev,expect}=require('./helpers');
const cases=require('./sms-cases.json');
test('разбор SMS узбекских банков',async({page})=>{
  const errors=await openApp(page);
  const res=await page.evaluate(cs=>cs.map(([t])=>parseSms(t)),cases);
  const fails=[];
  cases.forEach(([text,type,amount,cat,it],i)=>{const r=res[i];const got=r?r.type:'skip';
    const ok=got===type&&(type==='skip'||(Math.abs(r.amount-amount)<0.01&&(cat==null||r.cat===cat)&&(it==null||r.it===it)));
    if(!ok)fails.push(text+'\n   ждали '+JSON.stringify([type,amount,cat,it])+'\n   вышло '+JSON.stringify(r))});
  expect(fails,fails.join('\n')).toEqual([]);expect(errors).toEqual([]);
});
test('SMS из облака: запись, тип «Зарплата», без дублей и кодов',async({page})=>{
  const S='HUMOCARD *1234: oplata 45000.00 UZS; EVOS; 14.12.26 13:05; Dostupno: 800000.00 UZS';
  const rows=[{id:1,body:S,created_at:'2026-12-14T08:05:00Z'},{id:2,body:S,created_at:'2026-12-14T08:05:02Z'},
    {id:3,body:'Ваша зарплата 7 200 000 сум поступила на карту *1234',created_at:'2026-12-14T09:00:00Z'},
    {id:4,body:'Kod podtverzhdeniya oplaty 50 000 UZS: 482913',created_at:'2026-12-14T09:01:00Z'}];
  let calls=0;
  const errors=await openApp(page,{'rashody.smsauto':'1','rashody.cards':[{id:'c1',name:'Humo',last4:'1234',color:0,amt:0}]},
    {route:r=>r.request().url().includes('sms_pull')?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(++calls<=2?rows:[])}):null});
  await ev(page,'pullSms()');await page.waitForTimeout(500);
  const st=JSON.parse(await ev(page,"JSON.stringify({it:items.filter(i=>i.src==='sms').map(i=>[i.amt,i.cat,i.card]),inc:incs.filter(i=>i.src==='sms').map(i=>[i.amt,i.t,i.card])})"));
  expect(st.it).toEqual([[45000,'cafe','c1']]);
  expect(st.inc).toEqual([[7200000,'salary','c1']]);
  expect(errors).toEqual([]);
});
