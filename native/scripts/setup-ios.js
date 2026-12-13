// Добавляет наши Swift-файлы (мост для виджета) в цель App. Можно запускать повторно.
const xcode=require('xcode'),fs=require('fs'),path=require('path');
const P=path.resolve(__dirname,'../ios/App/App.xcodeproj/project.pbxproj');
const proj=xcode.project(P);proj.parseSync();
const app=proj.pbxTargetByName('App'),appKey=proj.findTargetKey('App');
const grp=proj.findPBXGroupKey({name:'App'})||proj.findPBXGroupKey({path:'App'});
const have=n=>Object.values(proj.pbxFileReferenceSection()).some(f=>f&&f.path&&f.path.replace(/"/g,'')===n);
for(const f of ['MainViewController.swift','WidgetBridgePlugin.swift']){
  if(have(f)){console.log('уже есть:',f);continue}
  proj.addSourceFile(f,{target:appKey},grp);console.log('добавлен:',f)}
if(!have('PrivacyInfo.xcprivacy')){proj.addResourceFile('PrivacyInfo.xcprivacy',{target:appKey},grp);console.log('добавлен: PrivacyInfo.xcprivacy')}
fs.writeFileSync(P,proj.writeSync().replace(/ (explicitFileType|fileEncoding|lastKnownFileType) = undefined;/g,"").replace(/ includeInIndex = 0;/g,"").replace(/(\.xcprivacy"; sourceTree = "<group>";) lastKnownFileType = unknown;/g,"$1 lastKnownFileType = text.xml;"));
