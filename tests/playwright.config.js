// Автотесты Xomacheck. Локально: cd tests && npm ci && npx playwright install chromium && npm test
const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({
  testDir:'.',timeout:30000,retries:process.env.CI?1:0,reporter:process.env.CI?'list':'line',
  use:{baseURL:'http://127.0.0.1:4317',viewport:{width:390,height:844},serviceWorkers:'block',locale:'ru-RU',
    launchOptions:process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH,args:['--no-sandbox']}:{}},
  webServer:{command:'node server.js',url:'http://127.0.0.1:4317/index.html',reuseExistingServer:!process.env.CI}
});
