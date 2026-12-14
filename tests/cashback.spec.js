// Кэшбэк: общий процент, повышенный по категории, строка на главном
const {test}=require('@playwright/test');const {openApp,ev,today,expect}=require('./helpers');
test('кэшбэк считается по картам и категориям',async({page})=>{
  const t=today();
  const items=[{id:'a',cat:'food',amt:100000,date:t,ts:1,card:'c1'},{id:'b',cat:'cafe',amt:50000,date:t,ts:2,card:'c1'},{id:'c',cat:'food',amt:70000,date:t,ts:3,card:''},{id:'d',cat:'fun',amt:20000,date:t,ts:4,card:'c2'}];
  const errors=await openApp(page,{'rashody.v2':{items,incs:[{id:'n',t:'salary',amt:9e6,date:t,ts:1}],debts:[]},
    'rashody.cards':[{id:'c1',name:'Humo',last4:'1111',color:0,amt:0,date:t},{id:'c2',name:'Visa',last4:'2222',color:1,amt:0,date:t}]});
  await expect(page.locator('#cbline')).toBeHidden();
  // карта 1: 1% на всё, 5% на кафе
  await page.evaluate(()=>document.querySelector('[data-card="c1"]').click());
  await page.fill('#c-cb','1');await page.evaluate(()=>document.querySelector('details.cbx').open=true);await page.fill('[data-cbc="cafe"]','5');
  await page.click('#csave');
  expect(await ev(page,"JSON.stringify([cards[0].cb,cards[0].cbx])")).toBe('[1,{"cafe":5}]');
  // 100 000 × 1% + 50 000 × 5% = 3 500; наличные и карта без кэшбэка не считаются
  expect(await ev(page,'cbSum(view.getFullYear(),view.getMonth())')).toBe(3500);
  await expect(page.locator('#cbline')).toContainText('3 500');
  // неверный процент не сохраняется
  await page.evaluate(()=>document.querySelector('[data-card="c2"]').click());
  await page.fill('#c-cb','150');await page.click('#csave');
  await expect(page.locator('#cerr')).toContainText('100');
  expect(await ev(page,'cards[1].cb')).toBeUndefined();
  // при повторном открытии поля заполнены
  await page.click('#cclose');await page.evaluate(()=>document.querySelector('[data-card="c1"]').click());
  expect(await page.inputValue('#c-cb')).toBe('1');expect(await page.inputValue('[data-cbc="cafe"]')).toBe('5');
  await expect(page.locator('#c-cbm')).toContainText('3 500');
  expect(errors).toEqual([]);
});
