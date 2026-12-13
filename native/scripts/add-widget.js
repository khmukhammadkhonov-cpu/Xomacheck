// Добавляет в Xcode-проект виджет XomacheckWidget (WidgetKit) и App Group.
// Запускается на сборке в Codemagic, когда ENABLE_WIDGET=true. Можно запускать повторно.
const xcode=require('xcode'),fs=require('fs'),path=require('path');
const P=path.resolve(__dirname,'../ios/App/App.xcodeproj/project.pbxproj');
const APP_ID=process.env.BUNDLE_ID||'uz.xomacheck.app',WID=APP_ID+'.widget',NAME='XomacheckWidget';
const proj=xcode.project(P);proj.parseSync();
if(Object.values(proj.pbxNativeTargetSection()).some(t=>typeof t==='object'&&String(t.name).replace(/"/g,'')===NAME)){console.log('виджет уже добавлен');process.exit(0)}
const q=s=>'"'+s+'"';
// 1. цель-расширение (node-xcode сам добавит этап «Embed App Extensions» и зависимость у App)
const t=proj.addTarget(NAME,'app_extension',NAME,WID);
const O=proj.hash.project.objects;O.PBXTargetDependency=O.PBXTargetDependency||{};O.PBXContainerItemProxy=O.PBXContainerItemProxy||{};
proj.addTargetDependency(proj.findTargetKey('App'),[t.uuid]);
// 2. группа с файлами
const g=proj.addPbxGroup(['XomacheckWidget.swift','Info.plist','XomacheckWidget.entitlements'],NAME,NAME);
proj.getPBXGroupByKey(proj.getFirstProject().firstProject.mainGroup).children.push({value:g.uuid,comment:NAME});
// 3. этапы сборки: исходники, фреймворки, ресурсы
const refOf=n=>g.pbxGroup.children.find(c=>c.comment===n).value;
const bfs=proj.pbxBuildFileSection(),bfOf=r=>Object.keys(bfs).find(k=>typeof bfs[k]==='object'&&bfs[k].fileRef===r);
const bf=bfOf(refOf('XomacheckWidget.swift'));
for(const n of ['Info.plist','XomacheckWidget.entitlements']){const k=bfOf(refOf(n));if(k){delete bfs[k];delete bfs[k+'_comment']}}
const src=proj.addBuildPhase([],'PBXSourcesBuildPhase','Sources',t.uuid);src.buildPhase.files.push({value:bf,comment:'XomacheckWidget.swift in Sources'});
proj.addBuildPhase([],'PBXFrameworksBuildPhase','Frameworks',t.uuid);
const res=proj.addBuildPhase([],'PBXResourcesBuildPhase','Resources',t.uuid);
{const fr=proj.generateUuid(),k=proj.generateUuid(),refs=proj.pbxFileReferenceSection();
  refs[fr]={isa:'PBXFileReference',lastKnownFileType:'text.xml',path:'PrivacyInfo.xcprivacy',sourceTree:'"<group>"'};refs[fr+'_comment']='PrivacyInfo.xcprivacy';
  g.pbxGroup.children.push({value:fr,comment:'PrivacyInfo.xcprivacy'});
  bfs[k]={isa:'PBXBuildFile',fileRef:fr,fileRef_comment:'PrivacyInfo.xcprivacy'};bfs[k+'_comment']='PrivacyInfo.xcprivacy in Resources';
  res.buildPhase.files.push({value:k,comment:'PrivacyInfo.xcprivacy in Resources'})}
// 4. настройки сборки виджета
const appCfgs=proj.pbxNativeTargetSection()[proj.findTargetKey('App')].buildConfigurationList;
const appBS=n=>{const l=proj.pbxXCConfigurationList()[appCfgs].buildConfigurations.map(c=>proj.pbxXCBuildConfigurationSection()[c.value]);return (l.find(c=>c.name===n)||l[0]).buildSettings};
const wl=proj.pbxXCConfigurationList()[t.pbxNativeTarget.buildConfigurationList];
for(const c of wl.buildConfigurations){const cfg=proj.pbxXCBuildConfigurationSection()[c.value],a=appBS(cfg.name);
  cfg.buildSettings={
    PRODUCT_NAME:'"$(TARGET_NAME)"',PRODUCT_BUNDLE_IDENTIFIER:WID,INFOPLIST_FILE:q(NAME+'/Info.plist'),CODE_SIGN_ENTITLEMENTS:q(NAME+'/XomacheckWidget.entitlements'),
    IPHONEOS_DEPLOYMENT_TARGET:'16.0',SWIFT_VERSION:'5.0',TARGETED_DEVICE_FAMILY:q('1,2'),SKIP_INSTALL:'YES',GENERATE_INFOPLIST_FILE:'NO',
    LD_RUNPATH_SEARCH_PATHS:q('$(inherited) @executable_path/Frameworks @executable_path/../../Frameworks'),
    MARKETING_VERSION:a.MARKETING_VERSION||'1.0',CURRENT_PROJECT_VERSION:a.CURRENT_PROJECT_VERSION||'1',
    CODE_SIGN_STYLE:a.CODE_SIGN_STYLE||'Automatic',SWIFT_EMIT_LOC_STRINGS:'YES',ASSETCATALOG_COMPILER_GLOBAL_ACCENT_COLOR_NAME:'AccentColor',
    ...(cfg.name==='Debug'?{SWIFT_ACTIVE_COMPILATION_CONDITIONS:'DEBUG',SWIFT_OPTIMIZATION_LEVEL:q('-Onone')}:{SWIFT_OPTIMIZATION_LEVEL:q('-O'),SWIFT_COMPILATION_MODE:'wholemodule'})}}
// 5. App Group у самого приложения
for(const c of proj.pbxXCConfigurationList()[appCfgs].buildConfigurations){proj.pbxXCBuildConfigurationSection()[c.value].buildSettings.CODE_SIGN_ENTITLEMENTS=q('App/App.entitlements')}
// 6. в группу App добавить файл entitlements (для наглядности)
const appGrp=proj.findPBXGroupKey({path:'App'});proj.addFile('App.entitlements',appGrp);
fs.writeFileSync(P,proj.writeSync().replace(/ (explicitFileType|fileEncoding|lastKnownFileType) = undefined;/g,'').replace(/ includeInIndex = 0;/g,'').replace(/(\.entitlements"; sourceTree = "<group>";) lastKnownFileType = unknown;/g,'$1 lastKnownFileType = text.plist.entitlements;').replace(/(Info\.plist"; sourceTree = "<group>";) lastKnownFileType = unknown;/g,'$1 lastKnownFileType = text.plist.xml;'));
console.log('виджет добавлен:',WID);
