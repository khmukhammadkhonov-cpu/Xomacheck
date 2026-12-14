// Быстрая запись фразой / голосом / через Siri
const {test}=require('@playwright/test');const {openApp,ev,today,expect}=require('./helpers');
const CASES=[
 ['25 000 такси','exp',25000,'trans','Такси'],
 ['обед 45 тысяч','exp',45000,'cafe','Обед'],
 ['зарплата 7 млн','inc',7000000,null,'Зарплата','salary'],
 ['Трата: продукты 120к','exp',120000,'food','Продукты'],
 ['taksi 30 ming','exp',30000,'trans','Taksi'],
 ['oylik 5 mln','inc',5000000,null,'Oylik','salary'],
 ['подработка 300 000','inc',300000,null,'Подработка','side'],
 ['аптека 18 500 сум наличными','exp',18500,'health','Аптека'],
 ['кофе 3$','exp',3,'cafe','Кофе'],
 ['сумка 200 000','exp',200000,null,'Сумка'],
 ['просто текст без суммы',null]];
test('фраза → трата или доход',async({page})=>{
  const errors=await openApp(page);
  const r=await page.evaluate(c=>c.map(([t])=>parseVoice(t)),CASES);
  CASES.forEach(([t,type,amt,cat,note,it],i)=>{const x=r[i];
    if(type===null){expect(x,t).toBeNull();return}
    expect(x&&[x.type,x.amount],t).toEqual([type,amt]);if(cat)expect(x.cat,t).toBe(cat);expect(x.note,t).toBe(note);if(it)expect(x.it,t).toBe(it)});
  expect(r[8].cur).toBe('USD');
  expect(errors).toEqual([]);
});
test('кнопка 🎤: запись и отмена',async({page})=>{
  const t=today();
  const errors=await openApp(page,{'rashody.v2':{items:[],incs:[{id:'n',t:'salary',amt:9e6,date:t,ts:1}],debts:[]}});
  await page.click('#voicecard');await page.fill('#v-in','25 000 такси');await page.click('#v-add');
  expect(await ev(page,"JSON.stringify(items.map(i=>[i.amt,i.cat,i.note,i.src]))")).toBe('[[25000,"trans","Такси","voice"]]');
  await expect(page.locator('#toast')).toContainText('Такси');
  await page.click('#undo');expect(await ev(page,'items.length')).toBe(0);
  // ошибка без суммы
  await page.click('#voicecard');await page.fill('#v-in','такси');await page.press('#v-in','Enter');
  await expect(page.locator('#v-err')).not.toBeEmpty();
  expect(errors).toEqual([]);
});
test('Siri: «XOMA: …» из облака записывается как трата',async({page})=>{
  const errors=await openApp(page,{'rashody.smsauto':'1'},{route:r=>r.request().url().includes('sms_pull')?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{id:1,body:'XOMA: обед 45 тысяч',created_at:new Date().toISOString()}])}):null});
  await ev(page,'pullSms()');await page.waitForTimeout(400);
  expect(await ev(page,"JSON.stringify(items.filter(i=>!i.demo).map(i=>[i.amt,i.cat,i.note]))")).toBe('[[45000,"cafe","Обед"]]');
  expect(errors).toEqual([]);
});
