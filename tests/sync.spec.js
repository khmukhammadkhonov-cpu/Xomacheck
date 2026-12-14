// Синхронизация: удалённое не возвращается, регулярные платежи без дублей
const {test}=require('@playwright/test');const {openApp,ev,today,expect}=require('./helpers');
test('удалённая трата не возвращается после слияния с облаком',async({page})=>{
  const t=today();
  const items=[{id:'a1',cat:'food',amt:100,note:'A',date:t,ts:1},{id:'a2',cat:'food',amt:200,note:'B',date:t,ts:2}];
  const errors=await openApp(page,{'rashody.v2':{items,incs:[],debts:[]}});
  await ev(page,"items=items.filter(i=>i.id!=='a1');saveLocal()");
  expect(await ev(page,"'a1' in DEL")).toBe(true);
  await page.evaluate(c=>{applyBlob(mergeBlob(blob(),c))},{items:[...items,{id:'c9',cat:'cafe',amt:300,note:'C',date:t,ts:3}],incs:[],debts:[],cards:[],bud:{},rec:[],goals:[]});
  expect(await ev(page,'items.map(i=>i.id).sort().join()')).toBe('a2,c9');
  // отмена удаления снимает отметку
  await page.evaluate(t=>{items.push({id:'a1',cat:'food',amt:100,oa:100,note:'A',date:t,ts:1});saveLocal()},t);
  expect(await ev(page,"'a1' in DEL")).toBe(false);
  // другой телефон получает удаление из облака
  await ev(page,"applyBlob({...blob(),del:{a1:Date.now()}})");
  expect(await ev(page,"items.some(i=>i.id==='a1')")).toBe(false);
  expect(errors).toEqual([]);
});
test('регулярный платёж получает одинаковый id на всех телефонах',async({page})=>{
  const d=new Date(),last=d.getFullYear()*12+d.getMonth()-2;
  const errors=await openApp(page,{'rashody.x':{rec:[{id:'r1',name:'Интернет',cat:'phone',amt:50,day:1,last}]}});
  const ids=await ev(page,"items.filter(i=>i.src==='rec').map(i=>i.id)");
  expect(ids.length).toBeGreaterThanOrEqual(2);
  for(const id of ids)expect(id).toMatch(/^rec-r1-\d+$/);
  expect(errors).toEqual([]);
});
test('ключ синхронизации: 20 символов без похожих букв',async({page})=>{
  await openApp(page);
  expect(await ev(page,"[...Array(300)].every(()=>/^[A-HJKMNP-Z2-9]{20}$/.test(kNew()))")).toBe(true);
});
