// Копирует веб-версию (корень репозитория) в native/www — её Capacitor кладёт внутрь iOS-приложения
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..','..'),out=path.resolve(__dirname,'..','www');
const FILES=['index.html','app.js','styles.css','config.js','manifest.json','privacy.html','icon-180.png','icon-512.png','icon-1024.png','me.webp','avatar.webp'];
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const f of FILES){const src=path.join(root,f);if(fs.existsSync(src))fs.copyFileSync(src,path.join(out,f));else console.warn('нет файла:',f)}
console.log('www готов:',fs.readdirSync(out).join(', '));
