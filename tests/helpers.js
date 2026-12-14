const {expect}=require('@playwright/test');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// Открыть приложение с данными в памяти телефона. Внешние запросы (курсы, облако, шрифты) блокируются.
async function openApp(page,seed={},opts={}){
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://127.0.0.1'))return r.continue();if(opts.route){const x=opts.route(r);if(x)return x}return r.abort()});
  await page.goto('/index.html');
  await page.evaluate(s=>{localStorage.clear();const base={'rashody.lang':'ru','rashody.onb':'1','rashody.cur':'UZS'};for(const k in base)localStorage.setItem(k,base[k]);for(const k in s)localStorage.setItem(k,typeof s[k]==='string'?s[k]:JSON.stringify(s[k]))},seed);
  await page.reload();await page.waitForFunction(()=>typeof render==='function'&&document.getElementById('xver'));
  return errors;
}
// Выполнить код внутри приложения (все переменные приложения глобальные)
const ev=(page,code)=>page.evaluate(c=>(0,eval)(c),code);
module.exports={openApp,ev,today,expect};
