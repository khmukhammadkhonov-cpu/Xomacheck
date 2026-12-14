// Семейный бюджет: два телефона, общий ключ, автор у записей, фильтр, приглашение ссылкой
const {test}=require('@playwright/test');const {openApp,ev,today,expect}=require('./helpers');const fs=require('fs');
const QR=fs.readFileSync(require.resolve('qrcode-generator/qrcode.js'),'utf8');
test('два телефона ведут общий бюджет',async({browser})=>{
  const store={};  // «облако»: sync_get / sync_put
  const cloud=r=>{const u=r.request().url();
    if(u.includes('/rpc/sync_get')){const b=JSON.parse(r.request().postData());const row=store[b.p_kh];return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(row?[row]:[])})}
    if(u.includes('/rpc/sync_put')){const b=JSON.parse(r.request().postData());store[b.p_kh]={mod:b.p_mod,data:b.p_data};return r.fulfill({status:200,contentType:'application/json',body:'null'})}
    if(u.includes('qrcode-generator'))return r.fulfill({status:200,contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:QR});
    return null};
  const t=today(),inc={items:[],incs:[{id:'n0',t:'salary',amt:9e6,date:t,ts:1}],debts:[]};
  const A=await (await browser.newContext({serviceWorkers:'block'})).newPage(),B=await (await browser.newContext({serviceWorkers:'block'})).newPage();
  const eA=await openApp(A,{'rashody.v2':inc},{route:cloud});
  // A: имя и создание
  await A.click('[data-ftool]');await A.fill('#fm-name','Хонзод');await A.click('#fm-save');
  await A.click('#fm-create');await expect(A.locator('#famqr svg')).toBeVisible();
  const link=await ev(A,'famLink()');expect(link).toContain('#join=');
  await ev(A,"closeT()");await ev(A,"items.push({id:'a1',cat:'food',amt:100000,oa:100000,date:'"+t+"',ts:5,note:'Korzinka'});saveLocal()");await ev(A,'syncNow()');
  // B: открыл ссылку-приглашение
  const eB=await openApp(B,{'rashody.v2':{items:[{id:'b0',cat:'cafe',amt:30000,date:t,ts:2,note:'Evos'}],incs:[],debts:[]}},{route:cloud});
  await B.goto('about:blank');await B.goto('http://127.0.0.1:4317/index.html'+link.slice(link.indexOf('#')));await B.waitForSelector('#fm-name');
  await B.fill('#fm-name','Аня');await B.click('#fm-save');await B.click('#fm-join');await B.waitForTimeout(400);
  expect(await ev(B,"items.map(i=>i.id).sort().join()")).toBe('a1,b0');
  expect(await ev(B,"items.find(i=>i.id==='b0').by===famMe().id")).toBe(true);
  // A получает траты Ани и видит фильтр
  await ev(A,'syncNow()');await A.waitForTimeout(200);
  expect(await ev(A,"items.map(i=>i.id).sort().join()")).toBe('a1,b0');
  await expect(A.locator('#famf')).toBeVisible();
  await expect(A.locator('#list')).toContainText('👤 Аня');
  await A.click('#famf [data-fsel]:has-text("Аня")');
  await expect(A.locator('#list')).toContainText('Evos');await expect(A.locator('#list')).not.toContainText('Korzinka');
  expect(await ev(A,"items.length")).toBe(2);  // фильтр не трогает сами данные
  await A.click('#famf [data-fsel]:has-text("Я")');await expect(A.locator('#list')).toContainText('Korzinka');await expect(A.locator('#list')).not.toContainText('Evos');
  // сохранение во время фильтра не теряет записи
  await ev(A,'saveLocal()');expect(JSON.parse(await A.evaluate(()=>localStorage.getItem('rashody.v2'))).items.length).toBe(2);
  // ключ можно вставить ссылкой
  expect(await ev(A,"kNorm('"+link+"')")).toBe(await ev(A,'skey()'));
  expect(eA).toEqual([]);expect(eB).toEqual([]);
});
