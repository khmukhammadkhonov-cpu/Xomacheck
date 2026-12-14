// Сумма с фото чека: разбор распознанного текста
const {test}=require('@playwright/test');const {openApp,expect}=require('./helpers');
const R=[
[`"KORZINKA" MCHJ
Toshkent sh., Chilonzor t.
STIR 301234567
CHEK № 4521   14.12.2026 18:42
Non 2 x 4 000          8 000.00
Sut 1 l               14 500.00
Go'sht 1,2 kg        102 000.00
Jami:                124 500.00
shu jumladan QQS 12%  13 339.29
Naqd pul             150 000.00
Qaytim                25 500.00`,124500,'2026-12-14','Korzinka','food'],
[`ООО "EVOS"
Кассовый чек № 118
13.12.2026 13:05
Лаваш куриный 1 x 32 000,00
Кола 0,5      1 x 9 000,00
ИТОГО К ОПЛАТЕ =41 000,00
НДС 12%: 4 392,86
Оплата картой 41 000,00`,41000,'2026-12-13','Evos','cafe'],
[`APTEKA 999
ФИСКАЛЬНЫЙ ЧЕК
Дата: 10.12.26 09:12
Парацетамол  12 500
Витамин C    28 000
ВСЕГО: 40 5OO
Спасибо за покупку!`,40500,'2026-12-10','Apteka','health'],
[`Supermarket MAKRO
Total 1,250,000.00 UZS
VAT 133,928.57`,1250000,null,'Supermarket Makro','food'],
[`Привет, это просто фото кота`,null]];
test('разбор текста чека: итог, дата, магазин, категория',async({page})=>{
  const errors=await openApp(page);
  const res=await page.evaluate(rs=>rs.map(([t])=>parseReceipt(t)),R);
  R.forEach(([t,amt,date,shop,cat],i)=>{const r=res[i];const name=t.split('\n')[0];
    if(amt==null){expect(r,name).toBeNull();return}
    expect(r&&r.amount,name).toBe(amt);expect(r.date,name).toBe(date);expect(r.shop.toLowerCase(),name).toContain(shop.toLowerCase());expect(r.cat,name).toBe(cat)});
  expect(errors).toEqual([]);
});
