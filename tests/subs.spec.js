// Подписки: отметка, сумма в месяц/год, ближайшие списания, баннер «спишется завтра»
const {test}=require('@playwright/test');const {openApp,ev,expect}=require('./helpers');
test('подписки: сводка, звёздочка, баннер на главном',async({page})=>{
  const d=new Date(),cm=d.getFullYear()*12+d.getMonth(),tm=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);
  const day=Math.min(28,tm.getDate());const soonOK=tm.getDate()<=28;
  const rec=[{id:'r1',name:'Netflix',cat:'fun',amt:129000,day,sub:true,last:tm.getMonth()===d.getMonth()?cm-1:cm},
             {id:'r2',name:'Аренда',cat:'home',amt:3000000,day:5,last:cm}];
  const t=new Date().toISOString().slice(0,10);
  const errors=await openApp(page,{'rashody.x':{rec},'rashody.v2':{items:[],incs:[{id:'n1',t:'salary',amt:9000000,note:'',date:t,ts:1}],debts:[]}});
  if(soonOK){await expect(page.locator('#subbnr')).toBeVisible();await expect(page.locator('#subbt')).toContainText('Netflix');
    await page.click('#subbx');await expect(page.locator('#subbnr')).toBeHidden();
    await ev(page,'render()');await expect(page.locator('#subbnr')).toBeHidden()} // скрытое не возвращается
  await page.evaluate(()=>document.querySelector('[data-tool="rec"]').click());
  await expect(page.locator('#subwrap')).toContainText('129');
  await expect(page.locator('#subwrap')).toContainText('1 548 000'); // 129 000 × 12
  // звёздочка у аренды → две подписки
  await page.click('[data-rsub="r2"]');
  expect(await ev(page,"rec.filter(r=>r.sub).length")).toBe(2);
  await expect(page.locator('#subwrap')).toContainText('· 2');
  // новое название узнаётся как подписка
  await page.fill('#r-name','Spotify');expect(await page.isChecked('#r-sub')).toBe(true);
  await page.fill('#r-amt','50000');await page.fill('#r-day','10');await page.click('#recadd');
  expect(await ev(page,"rec.find(r=>r.name==='Spotify').sub")).toBe(true);
  expect(errors).toEqual([]);
});
test('следующая дата списания',async({page})=>{
  await openApp(page);
  const r=await page.evaluate(()=>{const now=new Date(2026,11,14),cm=2026*12+11;const f=x=>ymd(recNext(x,now));
    return [f({day:20,last:cm-1}),f({day:10,last:cm}),f({day:14,last:cm-1}),f({day:28,last:cm})]});
  expect(r).toEqual(['2026-12-20','2027-01-10','2026-12-14','2027-01-28']);
});
