// Экраны открываются без ошибок; введённый текст не исполняется как код
const {test}=require('@playwright/test');const {openApp,ev,today,expect}=require('./helpers');
const P='<img src=x onerror="window.__pwn=(window.__pwn||0)+1">';
function seed(){const t=today();return{
  'rashody.v2':{items:['food','cafe','shop'].map((c,k)=>({id:'i'+k,cat:c,amt:1000+k,note:P+' #тег',date:t,ts:k,card:'c1',tags:[P]})),incs:[{id:'n1',t:'salary',amt:50000,note:P,date:t,ts:1}],debts:[{id:'d1',name:P,amt:5000,due:'2027-03-01',mon:true,pays:[]}]},
  'rashody.cards':[{id:'c1',name:P,last4:'1234',color:1}],
  'rashody.x':{bud:{food:{amt:3000}},rec:[{id:'r1',name:P,cat:'food',amt:200,day:3}],goals:[{id:'g1',name:P,amt:90000}]}}}
test('все инструменты и экраны открываются, XSS не срабатывает',async({page})=>{
  const errors=await openApp(page,seed());
  const tools=await page.$$eval('[data-tool]',b=>b.map(x=>x.dataset.tool));
  expect(tools.length).toBeGreaterThan(5);
  for(const t of tools){await page.evaluate(t=>document.querySelector('[data-tool="'+t+'"]').click(),t);await page.waitForTimeout(150);
    const f=page.locator('#fq');if(await f.count()){await f.fill('тег');await page.waitForTimeout(100)}
    await ev(page,'closeT()')}
  for(const code of ['openAn()','openCloud()','openExp()']){await ev(page,code);await page.waitForTimeout(150);await ev(page,'closeT()')}
  await page.evaluate(()=>document.getElementById('dcard').click());await page.waitForTimeout(150);
  await page.evaluate(()=>{const c=document.querySelector('.bcard[data-card]');c&&c.click()});await page.waitForTimeout(150);
  expect(await page.evaluate(()=>window.__pwn||0)).toBe(0);
  expect(errors).toEqual([]);
});
test('кнопка «+ Доход» открывает форму с последней картой и сбрасывает старую SMS',async({page})=>{
  const errors=await openApp(page,{'rashody.cards':[{id:'c1',name:'U',last4:'1',color:0},{id:'c2',name:'H',last4:'2',color:1}],'rashody.lastcard':'c2'});
  await ev(page,"pendSync={c:{id:'c1'},p:{balance:1}};selICard='c1'");
  await page.evaluate(()=>document.getElementById('addinc').click());
  expect(await ev(page,'pendSync')).toBe(null);
  expect(await ev(page,'selICard')).toBe('c2');
  expect(errors).toEqual([]);
});
test('PIN: установка и вход',async({page})=>{
  const errors=await openApp(page);
  expect(await ev(page,"pinCheck('1234')")).toBe(true); // PIN не задан
  await page.evaluate(async()=>localStorage.setItem('rashody.pin',await pinMake('2580')));
  expect(await ev(page,"pinCheck('2580')")).toBe(true);
  expect(await ev(page,"pinCheck('0000')")).toBe(false);
  expect(errors).toEqual([]);
});
