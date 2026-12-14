// Импорт выписки: CSV и Excel, колонки находятся сами, повторы пропускаются
const {test}=require('@playwright/test');const {openApp,ev,expect}=require('./helpers');const path=require('path'),fs=require('fs');
const XLSX_JS=fs.readFileSync(require.resolve('xlsx/dist/xlsx.full.min.js'),'utf8');
const cdn=r=>r.request().url().includes('cdn.jsdelivr.net/npm/xlsx')?r.fulfill({status:200,contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:XLSX_JS}):null;
async function pick(page,file){await ev(page,'openImport()');await page.setInputFiles('#im-file',path.join(__dirname,'fixtures',file));await page.waitForSelector('#im-go')}
const base={'rashody.v2':{items:[],incs:[{id:'n',t:'salary',amt:1,date:'2026-11-01',ts:1}],debts:[]}};
test('CSV с заголовками: знаки сумм, повторы, категории',async({page})=>{
  const errors=await openApp(page,base);await pick(page,'statement.csv');
  const r=await ev(page,'JSON.stringify(imRows.map(x=>[x.date,x.type,x.amt,x.cat,x.dup]))');
  expect(JSON.parse(r)).toEqual([['2026-12-06','exp',18500,'health',false],['2026-12-06','exp',18500,'health',false],['2026-12-04','inc',1000000,'',false],['2026-12-03','exp',125000,'food',false]]);
  await page.click('#im-go');
  expect(await ev(page,"items.filter(i=>i.src==='import').length")).toBe(3);
  expect(await ev(page,"incs.filter(i=>i.src==='import').length")).toBe(1);
  // второй раз тот же файл — всё уже есть
  await pick(page,'statement.csv');
  expect(await ev(page,'imRows.every(x=>x.dup&&!x.on)')).toBe(true);
  expect(errors).toEqual([]);
});
test('Excel: заголовок не в первой строке, колонки Chiqim/Kirim, зарплата',async({page})=>{
  const errors=await openApp(page,base,{route:cdn});await pick(page,'statement.xlsx');
  const r=JSON.parse(await ev(page,'JSON.stringify(imRows.map(x=>[x.date,x.type,x.amt,x.cat||x.it]))'));
  expect(r).toEqual([['2026-12-09','exp',32000,'trans'],['2026-12-07','exp',45000,'cafe'],['2026-12-05','inc',5000000,'salary'],['2026-12-03','exp',125000,'food']]);
  // смена категории и снятие галочки перед импортом
  await page.selectOption('[data-imc="0"]','fun');await page.uncheck('[data-imi="1"]');
  await expect(page.locator('#im-go')).toContainText('3');
  await page.selectOption('#im-card','');await page.click('#im-go');
  expect(await ev(page,"JSON.stringify(items.filter(i=>i.src==='import').map(i=>[i.amt,i.cat]).sort())")).toBe('[[125000,"food"],[32000,"fun"]]');
  expect(errors).toEqual([]);
});
test('CSV без заголовков',async({page})=>{
  const errors=await openApp(page,base);await pick(page,'noheader.csv');
  expect(JSON.parse(await ev(page,'JSON.stringify(imRows.map(x=>[x.date,x.amt,x.cat]))'))).toEqual([['2026-12-03',129000,'fun'],['2026-12-02',55000,'cafe'],['2026-12-01',30000,'trans']]);
  expect(errors).toEqual([]);
});
