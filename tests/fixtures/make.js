// Создаёт пример выписки в Excel для тестов: node fixtures/make.js
const X=require('xlsx'),path=require('path');
const rows=[['Kapitalbank — karta hisobidan ko‘chirma'],['Davr: 01.12.2026 — 14.12.2026'],[],
 ['Sana','Izoh','Chiqim','Kirim','Valyuta'],
 [new Date(2026,11,3,12,30),'KORZINKA SUPERMARKET',125000,'','UZS'],
 [new Date(2026,11,5,9,0),'Ish haqi OOO AGROTEX','',5000000,'UZS'],
 [new Date(2026,11,7,19,10),'EVOS LAVASH',45000,'','UZS'],
 [new Date(2026,11,9,8,40),'YANDEX GO',32000,'','UZS']];
const ws=X.utils.aoa_to_sheet(rows,{cellDates:true});const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'Ko‘chirma');
X.writeFile(wb,path.join(__dirname,'statement.xlsx'));console.log('ok');
