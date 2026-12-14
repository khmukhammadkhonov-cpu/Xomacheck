// Курсы валют: ЦБ Узбекистана, запасной вариант — международный сервис
const {test}=require('@playwright/test');const {openApp,ev,expect}=require('./helpers');
const CBU=[{Ccy:'USD',Rate:'12850.50',Nominal:'1',Date:'14.12.2026'},{Ccy:'RUB',Rate:'135.20',Nominal:'1'},{Ccy:'EUR',Rate:'14010.00',Nominal:'1'},{Ccy:'KZT',Rate:'25.70',Nominal:'1'}];
test('курс берётся с cbu.uz и подписан «Курс ЦБ»',async({page})=>{
  const errors=await openApp(page,{},{route:r=>r.request().url().includes('cbu.uz')?r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(CBU)}):null});
  await ev(page,'loadRates(true)');await page.waitForTimeout(300);
  const R=await ev(page,'RATES');
  expect(R.UZS).toBeCloseTo(12850.5,1);
  expect(R.RUB).toBeCloseTo(12850.5/135.2,3);
  expect(await page.locator('#rline').innerText()).toContain('Курс ЦБ');
  expect(errors).toEqual([]);
});
test('если ЦБ недоступен — международный курс',async({page})=>{
  const errors=await openApp(page,{},{route:r=>r.request().url().includes('er-api.com')?r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({rates:{USD:1,UZS:12700,RUB:90,EUR:0.9,KZT:480}})}):null});
  await ev(page,'loadRates(true)');await page.waitForTimeout(300);
  expect((await ev(page,'RATES')).UZS).toBe(12700);
  const t=await page.locator('#rline').innerText();expect(t).toContain('Курс');expect(t).not.toContain('ЦБ');
  expect(errors).toEqual([]);
});
