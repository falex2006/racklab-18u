import * as THREE from '../assets/vendor/three/build/three.module.min.js';
import { OrbitControls } from '../assets/vendor/three/examples/jsm/controls/OrbitControls.js';
import { GLTFExporter } from '../assets/vendor/three/examples/jsm/exporters/GLTFExporter.js';

import { drawExeGateWordmark, renderDahuaWordmark, renderHikvisionWordmark } from './device-wordmarks.js';

const modelRevision=document.querySelector('meta[name="racklab-revision"]')?.content
 ??new URL(import.meta.url).searchParams.get('v');
const cageClipFrontProjection=.45;
const organizerRailFaceZ=3.75,organizerSheetBackZ=organizerRailFaceZ+cageClipFrontProjection;
const organizerCoverBackZ=42.2,organizerCoverThickness=1.2,organizerFaceWidth=482.6;
const organizerForwardDepth=Number((organizerCoverBackZ+organizerCoverThickness-organizerRailFaceZ).toFixed(2));
const U=44.45,ORBIT_MIN_DISTANCE=70,ORBIT_MAX_DISTANCE=4200,ORTHO_MIN_ZOOM=.4,ORTHO_MAX_ZOOM=14, data=[
 {id:'fan',name:'Вентблок · временный placeholder',short:'Вентблок · placeholder',manufacturer:'Модель не выбрана',u:18,height:55,depth:250,width:410,mass:null,power:0,confidence:'Нейтральный габаритный блок для сохранения места U18. Размеры 410 × 250 × 55 мм временные и не являются подтверждёнными размерами выбранного оборудования; внешний вид и крепление не прорабатываются до выбора замены.'},
 {id:'ventBlank2',name:'SYSMATRIX BP 0018.900 · перфорированная фальш-панель №2',short:'SYSMATRIX BP 0018.900 №2',manufacturer:'SYSMATRIX',u:8,height:44.5,depth:5,width:490,mass:.192,power:0,source:'https://sysmatrix.ru/catalog/accessories/ventiliruemye-falshpaneli/bp-0018.900/',confidence:'Официальные габариты SYSMATRIX: 490 × 44,5 × 5 мм, 192 г, сталь 1,2 мм, RAL 9004. Перфорация — 3 ряда, просвет между стенками шестигранной ячейки 8 мм, перемычки 1,5 мм — по прямому размерному уточнению пользователя'},
 {id:'patch1',name:'KRAULER KRA-PB19-UN-5e-124 · №1',short:'KRAULER Cat.5e №1',manufacturer:'KRAULER',u:17,height:44.45,depth:100,width:482,mass:1.4,power:0,source:'https://www.algsoft.ru/product_info.php?products_id=101657282',confidence:'Пользователь выбрал 2 шт.; продавец указывает 19″, 1U, 24×RJ45, Cat.5e, dual IDC. Глубина и масса не указаны; глубина предварительная'},
 {id:'org1',name:'Кабельный организатор W&T WT-2049A №1',short:'W&T WT-2049A №1',manufacturer:'W&T',u:16,height:44.45,depth:organizerForwardDepth,width:organizerFaceWidth,mass:.7,power:0,ringCount:25,source:'https://wtlan.ru/catalog/glavnaya/1215/',confidence:'Производитель подтверждает 19″, 1U, чёрный цвет, металлическую крышку и монтаж вперемешку с патч-панелями; 25 колец указаны продавцом. В таблице указан вылет корпуса в 3D, фактическая глубина изделия не опубликована.'},
 {id:'dahua1',name:'Dahua DH-S3226-24ET-240 №1',short:'Dahua PoE №1',manufacturer:'Dahua',u:15,height:43.7,depth:220,width:440,mass:2.47,power:265,poeBudgetW:240,source:'https://www.dahuasecurity.com/it/products/Transmission/PoE-Switches/Desktop-PoE-Switch/S3226-24ET-240',confidence:'Корпус 440 × 220 × 43,7 мм, 2,47 кг; PoE-бюджет 240 Вт, потребление до 265 Вт при полной нагрузке. Пользовательские фото подтверждают компоновку 24 PoE, комбо 25/26, DIP, LED-матрицу, две боковые решётки справа и задние AC IN/PE. Передняя надпись Dahua/TECHNOLOGY и заводские легенды добавлены по фото. Справа две перфорированные решётки по фото, слева длинное поле отверстий по боковой проекции; размеры перфорации оценены по изображениям; форма rear AC/PE — визуальная реконструкция. Профиль ушей не размерен'},
 {id:'patch2',name:'KRAULER KRA-PB19-UN-5e-124 · №2',short:'KRAULER Cat.5e №2',manufacturer:'KRAULER',u:14,height:44.45,depth:100,width:482,mass:1.4,power:0,source:'https://www.algsoft.ru/product_info.php?products_id=101657282',confidence:'Пользователь выбрал 2 шт.; продавец указывает 19″, 1U, 24×RJ45, Cat.5e, dual IDC. Глубина и масса не указаны; глубина предварительная'},
 {id:'org2',name:'Кабельный организатор W&T WT-2049A №2',short:'W&T WT-2049A №2',manufacturer:'W&T',u:13,height:44.45,depth:organizerForwardDepth,width:organizerFaceWidth,mass:.7,power:0,ringCount:25,source:'https://wtlan.ru/catalog/glavnaya/1215/',confidence:'Производитель подтверждает 19″, 1U, чёрный цвет, металлическую крышку и монтаж вперемешку с патч-панелями; 25 колец указаны продавцом. В таблице указан вылет корпуса в 3D, фактическая глубина изделия не опубликована.'},
 {id:'org3',name:'Кабельный организатор W&T WT-2049A №3',short:'W&T WT-2049A №3',manufacturer:'W&T',u:11,height:44.45,depth:organizerForwardDepth,width:organizerFaceWidth,mass:.7,power:0,ringCount:25,source:'https://wtlan.ru/catalog/glavnaya/1215/',confidence:'Производитель подтверждает 19″, 1U, чёрный цвет, металлическую крышку и монтаж вперемешку с патч-панелями; 25 колец указаны продавцом. В таблице указан вылет корпуса в 3D, фактическая глубина изделия не опубликована.'},
 {id:'dahua2',name:'Dahua DH-S3226-24ET-240 №2',short:'Dahua PoE №2',manufacturer:'Dahua',u:12,height:43.7,depth:220,width:440,mass:2.47,power:265,poeBudgetW:240,source:'https://www.dahuasecurity.com/it/products/Transmission/PoE-Switches/Desktop-PoE-Switch/S3226-24ET-240',confidence:'Корпус 440 × 220 × 43,7 мм, 2,47 кг; PoE-бюджет 240 Вт, потребление до 265 Вт. Пользовательские фото подтверждают компоновку 24 PoE, комбо 25/26, DIP, LED-матрицу, две боковые решётки справа и задние AC IN/PE. Передняя надпись Dahua/TECHNOLOGY и заводские легенды добавлены по фото. Справа две перфорированные решётки по фото, слева длинное поле отверстий по боковой проекции; размеры перфорации оценены по изображениям; форма rear AC/PE — визуальная реконструкция. Профиль ушей не размерен'},
 {id:'gigabit',name:'Dahua DH-SG1016',short:'Dahua DH-SG1016',manufacturer:'Dahua',u:10,height:43.7,depth:155,width:440,mass:1.63,power:7,source:'https://www.dahuasecurity.com/in/products/Transmission/IT-Channel-Products/SOHO-Switch/SG1016',confidence:'Корпус 440 × 155 × 43,7 мм, масса 1,63 кг, до 7 Вт; производитель указывает rack mount. Габарит ушей не опубликован; чёрный профиль в модели реконструирован по 19-дюймовой посадке и запросу пользователя'},
 {id:'nvr16',name:'Hikvision DS-7616NI-Q2/16P',short:'Hikvision DS-7616NI-Q2/16P',manufacturer:'Hikvision',u:9,height:52,depth:315,width:385,mass:2.6,power:15,poeOutputW:150,source:'https://assets.hikvision.com/prd/public/all/doc/m000000580/Datasheet-of-DS-7616NI-Q2_16P-NVRD_V4.71.200_20230906.pdf',confidence:'Паспорт: 385 × 315 × 52 мм, до 2,6 кг без HDD, 1U; потребление ≤15 Вт без HDD и при выключенном PoE, PoE-выход ≤150 Вт. На передке подтверждены три индикатора POWER/HDD/Tx-Rx и один USB справа; передней красной кнопки питания нет. Цвета POWER/HDD/Tx-Rx подтверждены руководством серии Q2.'},
 {id:'nvr32',name:'Hikvision DS-7732NI-M4',short:'Hikvision DS-7732NI-M4',manufacturer:'Hikvision',u:6,height:72,depth:389,width:440,mass:5,power:15,source:'https://assets.hikvision.com/prd/public/all/doc/m000060962/DS-7732NI-M4_Datasheet_20250114.pdf',confidence:'Паспорт Hikvision от 14.01.2025: корпус 440 × 389 × 72 мм, шасси 19″ 1,5U, масса до 5 кг без HDD, потребление до 15 Вт без HDD. Фото подтверждает два USB слева, семь малых клавиш и отдельную красную квадратную кнопку питания справа; точные цвета LED M4 в доступном паспорте не заданы, поэтому анимация является демонстрационной.'},
 {id:'din',name:'ЦМО PS-3U КП-АВ-9005 · ZJBeny BB1-63 · DEKRON · Welrok · 2× Legrand 004285',short:'ЦМО PS-3U · ZJBeny + DEKRON + Welrok + 2× Legrand',manufacturer:'ЦМО · ZJBeny · DEKRON · Welrok · Legrand',u:3,height:133,depth:75,width:482.6,mass:2.42,power:0,source:'https://cmoshop.ru/wa-data/public/shop/docs/docs/Paneli-19-KP_AV-veb.pdf',confidence:'ЦМО PS-3U: 133 × 482,6 × 75 мм, 1,8 кг; чёрный вариант КП-АВ-9005, паспорт КП-АВ. На 35-мм рейке слева направо: ZJBeny BB1-63 1P 40A, DEKRON ОПВ-D-1P, Welrok VIP-63 bk, 11 заглушек, две чёрные розетки Legrand 004285 по 2,5 модуля с двумя DIN-заглушками между ними; итого 22 модуля. Legrand: 45 × 83 мм, 55,8 мм от плоскости рейки до лица и 6,2 мм назад по чертежу, исходный цвет серый; корпус перекрашен в чёрный по запросу. Глубина ZJBeny остаётся условной из-за неоднозначной оси в карточке. Экран Welrok показан с белыми цифрами на чёрном дисплее; входное напряжение синхронно с показанием INPUT ИБП и плавает вокруг 230 В примерно на ±8,5 В. Это общая демонстрационная симуляция, не телеметрия реальной сети.'},
 {id:'ups',name:'ИБП ExeGate ServerRM UNL-2000',short:'ИБП ExeGate UNL-2000',manufacturer:'ExeGate',u:1,height:86,depth:310,width:438,mass:12.4,power:1200,source:'https://www.exegate.com/catalogue/ups/powrm/ex293851.html',confidence:'ExeGate: 438 × 86 × 310 мм, 12,4 кг; лицевая панель детализирована по официальному фото. Входное напряжение LCD синхронно с Welrok и колеблется вокруг 230 В на ±8,5 В; выход UPS стабилизирован. Это симуляция, не телеметрия.'}
];
const defaultRackUnits=new Map(data.map(({id,u})=>[id,u]));
const organizerIds=['org1','org2','org3'];
const estimatedDeviceMass=new Set(['patch1','patch2','din',...organizerIds]);
const raisedPoeUnits=new Set(['patch1','org1','dahua1','patch2','org2','dahua2']);
const cabinetMassKg=27.4,cabinetLoadLimitKg=60;
const getBodySizeMm=device=>({width:device.width,depth:device.depth,height:device.height});
const rackFirstUnitY=50,rackHoleOffsets=[6.35,22.225,38.1];
const rackHoleCenterSpacing=465.1,rackHoleCenterX=rackHoleCenterSpacing/2;
const rackOpeningWidth=451;
const rearCableFitInputs=new Map();
let refreshRearCableFit=null;
let rearFitPreviewOn=false;
const rearCableFitDevices=new Set(['dahua1','dahua2','gigabit','nvr16','nvr32','ups','patch1','patch2']);
// One shared physical RJ45 aperture across switches, patch panels and NVRs.
// Factory bezel treatments may differ; the connector opening stays identical.
const RJ45_SIZE=Object.freeze({bezelWidth:13.2,bezelHeight:10.8,openingWidth:11.1,openingHeight:8.55,wellDepth:8.2});
const dahuaPoeJackFaceZ=5.13;
const patchJackFaceZ=7.32,patchJackPitch=16.2,patchBankCenters=[-157.5,-52.5,52.5,157.5];
const patchSheetFrontZ=5.4,integralSheetThickness=1.2;
const blankSheetFrontZ=patchSheetFrontZ;
const blankPanelWidth=482.6,blankCellWidth=8,blankCellWeb=1.5,blankCellsPerRow=45;
const blankCellPitch=blankCellWidth+blankCellWeb;
const blankCellMargin=(blankPanelWidth-((blankCellsPerRow-.5)*blankCellPitch+blankCellWidth))/2;
function blankMountedHeight(d){
 const tabHalf=U/2-.5,bodyHalf=d.height/2,offset=rackOffsetY(d)-blankQ2Lift(d);
 return Math.max(bodyHalf,tabHalf-offset)+Math.max(bodyHalf,tabHalf+offset);
}
function patchJackX(port){
 const index=port-1;
 return patchBankCenters[Math.floor(index/6)]+(index%6-2.5)*patchJackPitch;
}
const appShell=document.querySelector('.app-shell'),sidebarToggle=document.querySelector('#sidebar-toggle');
const rackProfilesLayer=document.querySelector('#rack-profiles-layer');
const rackFastenersLayer=document.querySelector('#rack-fasteners-layer');
const sidebarClose=document.querySelector('#sidebar-close');
const compactWorkspace=matchMedia('(max-width: 900px)');
const canvasFirstWorkspace=matchMedia('(max-width: 1440px)');
const compactViewSelect=document.querySelector('#compact-view');
const cabinetViewButtons=[...document.querySelectorAll('[data-view]')];
for(const button of cabinetViewButtons)compactViewSelect.add(new Option(button.textContent,button.dataset.view));
const sidebarStorageKey=()=>compactWorkspace.matches?'racklab-sidebar-compact-collapsed':'racklab-sidebar-collapsed';
function preferredSidebarCollapsed(){
 try{
  const stored=localStorage.getItem(sidebarStorageKey());
  if(stored!==null)return stored==='true';
 }catch{}
 // Preserve the whole canvas on typical laptop and in-app browser widths;
 // the panel stays one click away and explicit user preference still wins.
 return compactWorkspace.matches||canvasFirstWorkspace.matches;
}
let sidebarCollapsed=preferredSidebarCollapsed();
let sidebarBeforeFullscreen=null;
let rackInspection=null;
function syncSidebarButton(){
 const hidden=sidebarCollapsed||(compactWorkspace.matches&&rearFitPreviewOn);
 sidebarToggle.textContent=hidden?'Показать панель':'Свернуть панель';
 sidebarToggle.title=hidden?'Показать состав и свойства':'Скрыть панель состава';
 sidebarToggle.setAttribute('aria-expanded',String(!hidden));
}
function setSidebarCollapsed(collapsed,persist=sidebarBeforeFullscreen===null){
 sidebarCollapsed=collapsed;
 appShell.classList.toggle('sidebar-collapsed',collapsed);
 syncSidebarButton();
 if(persist)try{localStorage.setItem(sidebarStorageKey(),String(collapsed))}catch{}
 requestAnimationFrame(resize);
}
appShell.classList.toggle('sidebar-collapsed',sidebarCollapsed);
syncSidebarButton();
sidebarToggle.onclick=()=>{
 if(compactWorkspace.matches&&rearFitPreviewOn){
  closeRearFitPreview();
  if(sidebarCollapsed)setSidebarCollapsed(false);
  sidebarClose.focus({preventScroll:true});
  return;
 }
 setSidebarCollapsed(!sidebarCollapsed);
 if(!sidebarCollapsed&&compactWorkspace.matches)sidebarClose.focus({preventScroll:true});
};
sidebarClose.onclick=()=>{
 setSidebarCollapsed(true);
 sidebarToggle.focus({preventScroll:true});
};
compactWorkspace.addEventListener('change',()=>{
 if(!rackInspection&&sidebarBeforeFullscreen===null)setSidebarCollapsed(preferredSidebarCollapsed(),false);
});
const fileMenu=document.querySelector('.file-menu');
const inspectionMenu=document.querySelector('#inspection-menu');
const inspectionSummary=inspectionMenu.querySelector('summary');
const controlDisclosures=[...document.querySelectorAll('.control-disclosure')];
document.addEventListener('pointerdown',event=>{
 if(fileMenu.open&&!fileMenu.contains(event.target))fileMenu.open=false;
 if(inspectionMenu.open&&!inspectionMenu.contains(event.target))inspectionMenu.open=false;
 if(compactWorkspace.matches)for(const disclosure of controlDisclosures){
  if(disclosure.open&&!disclosure.contains(event.target))disclosure.open=false;
 }
});
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return;
 if(fileMenu.open){
  event.preventDefault();
  fileMenu.open=false;
  fileMenu.querySelector('summary').focus();
 }else if(controlDisclosures.some(disclosure=>disclosure.open)){
  event.preventDefault();
  const open=controlDisclosures.find(disclosure=>disclosure.open);
  open.open=false;
  open.querySelector('summary').focus();
 }else if(rearFitPreviewOn){
  event.preventDefault();
  closeRearFitPreview();
  const button=document.querySelector('#rear-fit-preview');
  if(button?.getClientRects().length)button.focus();
 }else if(inspectionMenu.open){
  event.preventDefault();
  inspectionMenu.open=false;
  inspectionSummary.focus();
 }else if(rackInspection){
  event.preventDefault();
  endRackInspection();
 }else if(deviceInspection){
  event.preventDefault();
  closeDeviceInspection();
  inspectionSummary.focus();
 }else if(compactWorkspace.matches&&!sidebarCollapsed){
  event.preventDefault();
  sidebarClose.click();
 }
});
function syncFullscreenSidebar(){
 const expanded=document.fullscreenElement===appShell||appShell.classList.contains('model-expanded');
 if(expanded&&sidebarBeforeFullscreen===null){
  sidebarBeforeFullscreen=sidebarCollapsed;
  setSidebarCollapsed(true,false);
 }else if(!expanded&&sidebarBeforeFullscreen!==null){
  const collapsed=sidebarBeforeFullscreen;
  sidebarBeforeFullscreen=null;
  setSidebarCollapsed(collapsed,false);
 }
}
document.addEventListener('fullscreenchange',syncFullscreenSidebar);
appShell.addEventListener('racklab:expanded-change',syncFullscreenSidebar);
const sceneEl=document.querySelector('#scene'), scene=new THREE.Scene(); scene.background=new THREE.Color('#b6c3cf'); scene.fog=new THREE.Fog(scene.background,1800,3600);
// A subtle procedural studio environment adds softbox reflections to painted
// metal, anodized trim, steel screws and gloss-black appliance fascias.
const studioCanvas=document.createElement('canvas');studioCanvas.width=512;studioCanvas.height=256;
const studioCtx=studioCanvas.getContext('2d'),studioGradient=studioCtx.createLinearGradient(0,0,0,256);
studioGradient.addColorStop(0,'#20282c');studioGradient.addColorStop(.24,'#687379');studioGradient.addColorStop(.38,'#394247');studioGradient.addColorStop(.52,'#22292d');studioGradient.addColorStop(.76,'#566166');studioGradient.addColorStop(1,'#161d20');
studioCtx.fillStyle=studioGradient;studioCtx.fillRect(0,0,512,256);
for(const [x,w,alpha] of [[42,58,.55],[186,34,.28],[326,76,.44],[452,28,.3]]){
 const soft=studioCtx.createLinearGradient(x,0,x+w,0);soft.addColorStop(0,'rgba(255,255,255,0)');soft.addColorStop(.35,`rgba(245,250,255,${alpha})`);soft.addColorStop(.68,`rgba(245,250,255,${alpha*.78})`);soft.addColorStop(1,'rgba(255,255,255,0)');
 studioCtx.fillStyle=soft;studioCtx.fillRect(x,18,w,220);
}
const studioEnv=new THREE.CanvasTexture(studioCanvas);studioEnv.mapping=THREE.EquirectangularReflectionMapping;studioEnv.colorSpace=THREE.SRGBColorSpace;scene.environment=studioEnv;scene.environmentIntensity=.72;
const DISPLAY_LIFT=180;
const roofVentCenterX=94,roofVentCenterZ=-62;
const sideVentBanks={
 roof:{count:30,pitch:10.2,height:19.4,width:3.5,lean:-4.2,centerZ:-30},
 base:{count:15,pitch:19.8,height:20.4,width:5.6,lean:10.2,centerZ:-17}
};
const perspectiveCamera=new THREE.PerspectiveCamera(37,1,1,5000);perspectiveCamera.position.set(980,1550+DISPLAY_LIFT,1700);
const orthographicCamera=new THREE.OrthographicCamera(-520,520,520,-520,1,5000);
let camera=perspectiveCamera,activeView='iso',focusFraming=null;
const sceneStatus=document.querySelector('#scene-status');
const pngButton=document.querySelector('#png');
let webglLost=false;
let waitingForRestoredFrame=false;
function showSceneStatus(message){
 sceneStatus.textContent=message;
 sceneStatus.hidden=!message;
}
function createRackRenderer(){
 try{
  return new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
 }catch(error){
  webglLost=true;
  showSceneStatus('Не удалось запустить 3D-просмотр. Для RackLab нужен браузер с поддержкой WebGL 2 и включённым аппаратным ускорением.');
  for(const id of ['png','glb','save','load'])document.getElementById(id).disabled=true;
  throw error;
 }
}
const renderer=createRackRenderer();
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
const sceneCanvas=renderer.domElement;
sceneCanvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();
 webglLost=true;waitingForRestoredFrame=false;pngButton.disabled=true;
 showSceneStatus('Браузер временно потерял 3D-контекст. Модель вернётся после восстановления. Если изображение не вернулось, перезагрузите страницу.');
});
sceneCanvas.addEventListener('webglcontextrestored',()=>{
 if(renderer.getContext().isContextLost())return;
 webglLost=false;waitingForRestoredFrame=true;
 resize();
});
sceneEl.appendChild(sceneCanvas);
const calloutSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');calloutSvg.setAttribute('aria-hidden','true');Object.assign(calloutSvg.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',overflow:'hidden',zIndex:'2'});sceneEl.appendChild(calloutSvg);
const calloutLayer=document.createElement('div');Object.assign(calloutLayer.style,{position:'absolute',inset:'0',pointerEvents:'none',overflow:'hidden',zIndex:'3'});sceneEl.appendChild(calloutLayer);let calloutRecords=[];
let controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.target.set(0,450+DISPLAY_LIFT,0);controls.minDistance=ORBIT_MIN_DISTANCE;controls.maxDistance=ORBIT_MAX_DISTANCE;controls.minZoom=ORTHO_MIN_ZOOM;controls.maxZoom=ORTHO_MAX_ZOOM;
const ambientStudio=new THREE.HemisphereLight(0xeaf5f5,0x4c565c,3.0);
scene.add(ambientStudio); const key=new THREE.DirectionalLight(0xffffff,3.65); key.position.set(700,1400,1000); key.castShadow=true; scene.add(key); const frontSoftbox=new THREE.DirectionalLight(0xeaf3f5,1.7);frontSoftbox.position.set(-220,700,1450);scene.add(frontSoftbox);const fill=new THREE.DirectionalLight(0xd5e8ed,2.2);fill.position.set(-800,500,-700);scene.add(fill);
// Rear service views need broad, overlapping diffuse light to reveal black
// chassis, connector wells and rear perforation without changing factory colors.
const rearSoftbox=new THREE.DirectionalLight(0xf2f5ff,4.4);
rearSoftbox.position.set(420,DISPLAY_LIFT+760,-1050);
rearSoftbox.target.position.set(0,DISPLAY_LIFT+400,-20);
const rearSideFill=new THREE.DirectionalLight(0xdde9ef,2.4);
rearSideFill.position.set(-700,DISPLAY_LIFT+500,-780);
rearSideFill.target.position.set(0,DISPLAY_LIFT+390,0);
scene.add(rearSoftbox,rearSoftbox.target,rearSideFill,rearSideFill.target);
const rearInspectionLight=new THREE.DirectionalLight(0xf7f7f5,1.8);
rearInspectionLight.position.set(-500,DISPLAY_LIFT+230,-1400);
rearInspectionLight.target.position.set(0,DISPLAY_LIFT+385,0);
rearInspectionLight.visible=false;
scene.add(rearInspectionLight,rearInspectionLight.target);
const baseInspectionLight=new THREE.DirectionalLight(0xeaf3f5,2.35);
baseInspectionLight.position.set(-250,DISPLAY_LIFT-900,680);
baseInspectionLight.target.position.set(0,DISPLAY_LIFT,0);
baseInspectionLight.visible=false;
scene.add(baseInspectionLight,baseInspectionLight.target);
const sideInspectionLights={};
for(const [side,sign,intensity] of [['left',-1,1.4],['right',1,2.4]]){
 const light=new THREE.DirectionalLight(0xf7f8fa,intensity);
 light.position.set(sign*1100,DISPLAY_LIFT+675,660);
 light.target.position.set(0,DISPLAY_LIFT+465,0);
 light.visible=false;
 scene.add(light,light.target);
 sideInspectionLights[side]=light;
}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(10000,10000),new THREE.MeshStandardMaterial({color:'#acb9c5',roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=-6;floor.receiveShadow=true;scene.add(floor);const grid=new THREE.GridHelper(1800,36,'#8b9eae','#a5b4c1');grid.position.y=-5.8;scene.add(grid);
const rack=new THREE.Group();rack.position.y=DISPLAY_LIFT;scene.add(rack);let equipmentGroup=new THREE.Group();rack.add(equipmentGroup);const ledPalette={red:'#ff2838',blue:'#268aff',white:'#f0f6ff',green:'#32ed76',purple:'#c477ff',warm:'#ffaf59'};
const ledPower=document.querySelector('#red-led');
const ledColor=document.querySelector('#led-color');
const ledBrightness=document.querySelector('#led-brightness');
const ledBrightnessValue=document.querySelector('#led-brightness-value');
const ledDimStudio=document.querySelector('#led-dim-studio');
const ledDisclosure=document.querySelector('#led-disclosure');
const studioIntensity=new Map([ambientStudio,key,frontSoftbox,fill,rearSoftbox,rearSideFill,rearInspectionLight,
 baseInspectionLight,...Object.values(sideInspectionLights)].map(light=>[light,light.intensity]));
const ledChannels=new THREE.Group();
ledChannels.name='Interior LED strips · original positions';
rack.add(ledChannels);
const ledDiffuser=new THREE.MeshStandardMaterial({color:'#485257',emissive:ledPalette.red,emissiveIntensity:0,roughness:.66});
ledDiffuser.name='Frosted LED channel diffuser';
const ledFixtures=[];
for(const side of [-1,1]){
 const strip=box(ledChannels,4,830,3,side*278,450,220,ledDiffuser,{shadow:false});
 strip.name=side<0?'Left original LED strip':'Right original LED strip';
 // Approximate the light reflected forward from the inner side wall.
 // These lights are rendering sources only. The physical tape stays at Z220.
 for(const y of [106,243,380,517,654,791]){
  const light=new THREE.SpotLight(ledPalette.red,0,395,Math.PI*.376,.60,1);
  light.name='Inward LED spill';
  light.position.set(side*277,y,270);
  light.target.position.set(side*115,y+5,235);
  ledChannels.add(light,light.target);
  ledFixtures.push(light);
 }
}
const ledTargetColor=new THREE.Color(ledPalette.red),ledDisplayColor=ledTargetColor.clone();
let ledLevel=0,ledTargetLevel=0,studioLevel=1,studioTargetLevel=1,ledLastFrame=null;
function syncLedSettings(){
 const color=ledPalette[ledColor.value]??ledPalette.red;
 const value=ledBrightness.valueAsNumber;
 ledTargetColor.set(color);
 ledTargetLevel=ledPower.checked?value/100:0;
 studioTargetLevel=ledPower.checked&&ledDimStudio.checked?.42:1;
 ledBrightness.setAttribute('aria-valuetext',value+' %');
 ledBrightnessValue.value=value+'%';
 ledDisclosure.style.setProperty('--led-swatch',color);
 ledDisclosure.classList.toggle('is-lit',ledPower.checked);
}
function updateCabinetLighting(now){
 const dt=Math.min(100,Math.max(0,now-(ledLastFrame??now)));
 ledLastFrame=now;
 const t=reducedCabinetMotion.matches?1:1-Math.exp(-dt/105);
 ledLevel=THREE.MathUtils.lerp(ledLevel,ledTargetLevel,t);
 if(Math.abs(ledLevel-ledTargetLevel)<.002)ledLevel=ledTargetLevel;
 ledDisplayColor.lerp(ledTargetColor,t);
 studioLevel=THREE.MathUtils.lerp(studioLevel,studioTargetLevel,t);
 if(Math.abs(studioLevel-studioTargetLevel)<.002)studioLevel=studioTargetLevel;
 scene.environmentIntensity=.72*(.35+.65*studioLevel);
 for(const [light,intensity] of studioIntensity)light.intensity=intensity*studioLevel;
 ledDiffuser.color.copy(ledDisplayColor);
 ledDiffuser.emissive.copy(ledDisplayColor);
 ledDiffuser.emissiveIntensity=ledLevel*1.7;
 for(const child of ledChannels.children)if(child.isMesh)child.visible=ledLevel>0;
 for(const light of ledFixtures){
  light.visible=ledLevel>0;
  light.intensity=785*ledLevel;
  light.color.copy(ledDisplayColor);
 }
}
let deviceMeshes=new Map(),activityLeds=[],selected='ups',transparent=false,exploded=false,airflow=false,labelsOn=true,doorRemoved=false,doorHingeRight=true,roofEntryOpen=true,baseEntryOpen=false,welrokScreen=null,welrokDisplayTick=0,fanThermostatScreen=null,fanThermostatTick=0,fanThermostatHigh=false,upsScreenTexture=null,upsScreenContext=null;
let rearPanelHidden=false,rearEntryOpen=false;
const removedSidePanels={left:false,right:false};
function syncSideInspectionLights(){
 sideInspectionLights.left.visible=removedSidePanels.left||activeView==='side-left';
 sideInspectionLights.right.visible=removedSidePanels.right||activeView==='side';
}
const sidePanelMotions=new Map();
let emptyCabinetView=false;
const removedOrganizerCovers=Object.fromEntries(organizerIds.map(id=>[id,false]));
let dinCoverRemoved=false;
const dinFaceZ=8.1,dinCoverThickness=1.8,dinSlotPitch=28.575;
const dinRailHalfHeight=17.5,dinRailLipBackZ=-51,dinRailLipFrontZ=-49.75;
const dinSeatFrontZ=dinRailLipFrontZ+.2;
const legrandRailToFace=55.8,legrandRearReach=6.2;
const legrandFaceZ=dinRailLipFrontZ+legrandRailToFace;
const mat=(color,roughness=.55,metalness=.1,opacity=1,transparentFlag=false)=>new THREE.MeshStandardMaterial({color,roughness,metalness,opacity,transparent:transparentFlag,depthWrite:!transparentFlag});
const coated=(color,roughness=.34,metalness=.34,opacity=1,transparentFlag=false)=>new THREE.MeshPhysicalMaterial({color,roughness,metalness,opacity,transparent:transparentFlag,depthWrite:!transparentFlag,clearcoat:.38,clearcoatRoughness:.24});
const powderCoatedSteel=(color,roughness=.79)=>new THREE.MeshPhysicalMaterial({
 color,roughness,metalness:.05,specularIntensity:.29
});
const jackPlastic=new THREE.MeshPhysicalMaterial({color:'#07090b',roughness:.85,specularIntensity:.14});
const black=mat('#17191b',.5,.32),edge=mat('#0d0f10',.48,.28),equipmat=mat('#191b1d',.58,.22),frontmat=coated('#0d0f10',.34,.38),silver=mat('#9da8aa',.4,.65),blue=mat('#2c9bce',.38,.25),led=mat('#65cbb1',.3,.1),glassmat=new THREE.MeshPhysicalMaterial({color:'#4d5658',roughness:.12,metalness:0,transmission:.42,transparent:true,opacity:.17,thickness:1.8,depthWrite:false});
const earMetal=mat('#b7c0c2',.36,.72),boltShank=mat('#c7ced0',.24,.9),boltWasher=mat('#25292b',.48,.02),boltHead=mat('#e5e9ea',.2,.92),boltRecess=mat('#34393a',.52,.32);
const dinShell=coated('#111315',.42,.34),dinFront=coated('#080a0c',.34,.28),dinRail=mat('#a6afb1',.32,.78),dinDark=mat('#07090a',.42,.18),spdWhite=mat('#e8e9e6',.48,.18),spdBlack=coated('#111416',.32,.2),spdGreen=mat('#35b744',.32,.12);
const cabinetSkin=mat('#17191b',.78,.28),cabinetFrame=mat('#202224',.62,.4);
const patchCableGroup=new THREE.Group();patchCableGroup.name='24 red patch cords · patch panel 1 to Dahua PoE 1';rack.add(patchCableGroup);
const yellowCableGroup=new THREE.Group();yellowCableGroup.name='12 yellow patch cords · patch panel 2 to Dahua PoE 2';rack.add(yellowCableGroup);
const incomingGroup=new THREE.Group();
incomingGroup.name='Three cable looms from roof';
rack.add(incomingGroup);
const incomingCableLayer=document.querySelector('#incoming-cables');
const powerCableLayer=document.querySelector('#power-cables');
const powerCordGroup=new THREE.Group();
powerCordGroup.name='AC power wiring · UPS and rear PDU';
rack.add(powerCordGroup);
const serviceCordGroup=new THREE.Group();
serviceCordGroup.name='Network patch cords · NVR and roof';
rack.add(serviceCordGroup);
let serviceCordsOn=true;
let patchCordsOn=true,secondPatchCordsOn=true,patchRouteValid=true,secondRouteValid=true;
const networkLinks={dahua1:true,dahua2:true};
const nvrPower={nvr16:true,nvr32:true};
const poeSwitchPower={dahua1:true,dahua2:true};
const poeLoadIndicators=new Map();
const poeDipModes={watchdog:'PoE Watchdog',extend:'Extend Mode',vip:'VIP Port · 1–8',isolation:'Port Isolation'};
const poeDipPositions={dahua1:{},dahua2:{}};
const sfpPorts=[25,26];
const removedSfpCaps={dahua1:new Set(),dahua2:new Set()};
function loadSfpCaps(saved){
 for(const [id,ports] of Object.entries(removedSfpCaps)){
  ports.clear();
  if(Array.isArray(saved?.[id]))for(const port of sfpPorts)if(saved[id].includes(port))ports.add(port);
 }
}
function syncSfpCaps(id){
 const removed=removedSfpCaps[id];
 for(const cap of deviceMeshes.get(id)?.userData.sfpCaps??[]){
  cap.visible=!removed.has(cap.userData.sfpCap.port);
 }
 if(selected!==id)return;
 for(const button of document.querySelectorAll('#details [data-sfp-cap]')){
  const port=Number(button.dataset.sfpCap),installed=!removed.has(port);
  button.textContent=`SFP ${port} · ${installed?'снять':'поставить'} заглушку`;
  button.setAttribute('aria-pressed',String(installed));
 }
}
function toggleSfpCap({id,port}){
 const removed=removedSfpCaps[id];
 if(!removed.delete(port))removed.add(port);
 if(selected!==id)setSelected(id);
 applyOptions();
}
function loadPoeDipPositions(saved){
 for(const [id,switches] of Object.entries(poeDipPositions)){
  for(const mode of Object.keys(poeDipModes))switches[mode]=saved?.[id]?.[mode]===true;
 }
}
loadPoeDipPositions();
function syncPoeDipSwitches(id){
 const switches=poeDipPositions[id];
 for(const lever of deviceMeshes.get(id)?.userData.dipLevers??[]){
  const {mode,centerY}=lever.userData.poeDipControl;
  lever.position.y=centerY+(switches[mode]?1.35:-1.35);
 }
 if(selected!==id)return;
 for(const input of document.querySelectorAll('[data-poe-dip-mode]')){
  input.checked=switches[input.dataset.poeDipMode];
 }
}
function setPoeDipSwitch(id,mode,enabled){
 poeDipPositions[id][mode]=enabled;
 syncPoeDipSwitches(id);
 applyOptions();
}
function togglePoeDipControl(control){
 if(!control)return false;
 const {id,mode}=control;
 if(selected!==id)setSelected(id);
 setPoeDipSwitch(id,mode,!poeDipPositions[id][mode]);
 return true;
}
function equipmentPowerOn(id){return nvrPower[id]!==false&&poeSwitchPower[id]!==false}
const sg1016Modes=['Green mode','Aggregation','Isolation','Default'];
const sg1016DefaultMode='Default';
let sg1016Power=true,sg1016Mode=sg1016DefaultMode;
let sg1016ModePressStart=null;
const sg1016ModePressDuration=180,sg1016ModeCapZ=3.11;
function syncSg1016Controls(){
 const mode=document.querySelector('#sg1016-mode');
 if(!mode)return;
 mode.value=sg1016Mode;
 mode.disabled=!sg1016Power;
 const button=document.querySelector('#sg1016-power');
 button.setAttribute('aria-pressed',String(sg1016Power));
 button.textContent=sg1016Power?'Питание в модели включено':'Питание в модели выключено';
}
function setSg1016Mode(mode){
 if(!sg1016Power||!sg1016Modes.includes(mode))return;
 sg1016Mode=mode;
 syncSg1016Controls();
 updateActivityLeds(performance.now());
 applyOptions();
}
function pressSg1016Mode(){
 if(!sg1016Power)return;
 if(selected!=='gigabit')setSelected('gigabit');
 // Follow the mode order in the guide, from Default up the printed legend.
 const index=sg1016Modes.indexOf(sg1016Mode);
 setSg1016Mode(sg1016Modes[(index+sg1016Modes.length-1)%sg1016Modes.length]);
 if(!reducedCabinetMotion.matches)sg1016ModePressStart=performance.now();
}
function updateSg1016ModeKey(now){
 const cap=deviceMeshes.get('gigabit')?.userData.sg1016ModeCap;
 if(!cap)return;
 const t=sg1016ModePressStart===null?1:Math.min(1,(now-sg1016ModePressStart)/sg1016ModePressDuration);
 if(t>=1)sg1016ModePressStart=null;
 cap.position.z=sg1016ModeCapZ-Math.sin(t*Math.PI)*.28;
}
let mainsPresent=true;
const welrokPowerCheckMs=3000;
let welrokReadyAt=0;
let dinBreakerOn=false;
const dinBreakerUpAngle=THREE.MathUtils.degToRad(-95);
const unpluggedPorts={dahua1:new Set(),dahua2:new Set()};
const patchBundleSizes={dahua1:24,dahua2:12};
const patchBundles={dahua1:patchCableGroup,dahua2:yellowCableGroup};
const patchOrganizerIds={dahua1:'org1',dahua2:'org2'};
const poePlanning=[
 ['dahua1',patchCableGroup],
 ['dahua2',yellowCableGroup],
].map(([id,group])=>({
 id,group,budget:data.find(device=>device.id===id).poeBudgetW,
 input:document.querySelector('#poe-load-'+id),result:document.querySelector('#poe-result-'+id),
}));
function box(parent,w,h,d,x,y,z,material,opts={}){let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=opts.shadow!==false;m.receiveShadow=true;parent.add(m);return m}
function addRecessedRj45(parent,shield,x,y,faceZ,shieldDepth,flipped,pins,cordPort){
 const halfW=RJ45_SIZE.openingWidth/2,halfH=RJ45_SIZE.openingHeight/2;
 const opening=[[-halfW,-halfH+1.1],[-2.25,-halfH+1.1],[-2.25,-halfH],
  [2.25,-halfH],[2.25,-halfH+1.1],[halfW,-halfH+1.1],[halfW,halfH],[-halfW,halfH]];
 const hole=new THREE.Path();
 opening.forEach(([px,py],index)=>{
  const v=y+(flipped?-py:py);
  if(index)hole.lineTo(x+px,v);else hole.moveTo(x+px,v);
 });
 hole.closePath();shield.holes.push(hole);
 // The stamped aperture forms the first part of the bore. Begin the
 // plastic walls at its rear edge, so both surfaces meet without overlap.
 const front=faceZ-shieldDepth,back=faceZ-RJ45_SIZE.wellDepth;
 const socketBack=box(parent,12,9,.35,x,y,back,jackPlastic,{shadow:false});
 socketBack.name='RJ45 socket back';
 const rim=opening.map(([px,py])=>[x+px,y+(flipped?-py:py)]);
 if(flipped)rim.reverse();
 const vertices=[];
 for(const [i,a] of rim.entries()){
  const b=rim[(i+1)%rim.length];
  vertices.push(...a,front,...b,front,...b,back,...a,front,...b,back,...a,back);
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 geometry.computeVertexNormals();
 const well=new THREE.Mesh(geometry,jackPlastic);
 well.name='Recessed RJ45 socket well';
 parent.add(well);
 if(cordPort)well.userData.cordPort=socketBack.userData.cordPort=cordPort;
 for(let pin=0;pin<8;pin++){
  const finger=box(parent,.32,1.05,1.75,x-3.15+pin*.9,y+(flipped?-2.3:2.3),back+1.15,pins,{shadow:false});
  finger.rotation.x=flipped?-.42:.42;
  finger.name='Recessed RJ45 contact';
  if(cordPort)finger.userData.cordPort=cordPort;
 }
}
function addRectHole(shape,x,y,w,h){const p=new THREE.Path();p.moveTo(x-w/2,y-h/2);p.lineTo(x-w/2,y+h/2);p.lineTo(x+w/2,y+h/2);p.lineTo(x+w/2,y-h/2);p.closePath();shape.holes.push(p)}
function addRoundHole(shape,x,y,r){const p=new THREE.Path();p.absarc(x,y,r,0,Math.PI*2,true);shape.holes.push(p)}
function traceCross(path,arm,halfWidth){
 const a=arm,b=halfWidth;
 const outline=[[-a,-b],[-b,-b],[-b,-a],[b,-a],[b,-b],[a,-b],[a,b],[b,b],[b,a],[-b,a],[-b,b],[-a,b]];
 outline.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));
 path.closePath();
 return path;
}
function addHorizontalSlot(shape,x,y,length,radius){
 const hole=new THREE.Path(),offset=length/2-radius;
 hole.absarc(x+offset,y,radius,Math.PI/2,-Math.PI/2,true);
 hole.lineTo(x-offset,y-radius);
 hole.absarc(x-offset,y,radius,-Math.PI/2,Math.PI/2,true);
 hole.closePath();shape.holes.push(hole);
}
function dinPanelOutline(width,height,offset){
 const path=new THREE.Shape(),w=width/2,h=height/2,r=3.55,clip=1.6;
 path.moveTo(-w+clip,h);path.lineTo(w-clip,h);path.quadraticCurveTo(w,h,w,h-clip);
 for(const side of [1,-1]){
  for(const row of [dinSlotPitch,0,-dinSlotPitch]){
   const y=side*row-offset,x=side*rackHoleCenterX;
   path.lineTo(side*w,y+side*r);path.lineTo(x,y+side*r);
   path.quadraticCurveTo(x-side*r,y+side*r,x-side*r,y);
   path.quadraticCurveTo(x-side*r,y-side*r,x,y-side*r);path.lineTo(side*w,y-side*r);
  }
  path.lineTo(side*w,-side*(h-clip));
  path.quadraticCurveTo(side*w,-side*h,side*(w-clip),-side*h);
  if(side>0){path.lineTo(-w+clip,-h);path.quadraticCurveTo(-w,-h,-w,-h+clip);}
 }
 path.closePath();return path;
}
function integralRackFace(width,faceHeight,rackOffset){
 const face=new THREE.Shape();
 const edge=width/2,halfHeight=faceHeight/2,tabHeight=U/2-.5;
 const bottom=-tabHeight-rackOffset,top=tabHeight-rackOffset;
 const points=[
  [-edge+1.5,bottom],[-226,bottom],[-219,-halfHeight],[219,-halfHeight],
  [226,bottom],[edge-1.5,bottom],[edge,bottom+1.5],[edge,top-1.5],[edge-1.5,top],
  [226,top],[219,halfHeight],[-219,halfHeight],[-226,top],[-edge+1.5,top],
  [-edge,top-1.5],[-edge,bottom+1.5]
 ];
 points.forEach(([x,y],index)=>index?face.lineTo(x,y):face.moveTo(x,y));
 face.closePath();
 for(const x of [-rackHoleCenterX,rackHoleCenterX])for(const y of [-15.875,15.875]){
  addHorizontalSlot(face,x,y-rackOffset,10.2,3.2);
 }
 return face;
}
function cylinder(parent,r,h,x,y,z,material,axis='y'){let o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),material);o.position.set(x,y,z);if(axis==='x')o.rotation.z=Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;parent.add(o);return o}
const rackRailThickness=1.5,frontRailFaceZ=240.75,rearRailFaceZ=-237.25,equipmentMountZ=237;
const profileMountSlotLength=14,profileMountSlotRadius=2.8,profileMountScrewRadius=2.35;
// DS-7732NI-M4 projects about 26 mm past its flange in the dimension drawing.
const nvr32FrontOffset=27;
const nvrSideFixings={nvr16:[[-11,-15],[11,-15]],nvr32:[[0,-45],[-18,-27],[18,-27]]};
// Both Dahua side views show a vertical pair close to the front fold.
const dahuaEarFixing={sideZ:-9,sideYs:[-15,15],returnEndZ:-15,holeRadius:1.65};
const upsEarFixing={depths:[7,22],sideYs:[-24,24],holeRadius:1.7};
const cageNutMaterial=mat('#acb6b8',.44,.67),cageClipMaterial=mat('#a2adb0',.48,.62);
const cageNutShape=new THREE.Shape();
cageNutShape.moveTo(-5,-5);
cageNutShape.lineTo(5,-5);
cageNutShape.lineTo(5,5);
cageNutShape.lineTo(-5,5);
cageNutShape.closePath();
addRoundHole(cageNutShape,0,0,3);
const cageNutDepth=3.9;
const cageNutGeometry=new THREE.ExtrudeGeometry(cageNutShape,{depth:cageNutDepth,bevelEnabled:false});
const frontWasherThickness=1.25;
const frontWasherRadius=6.25;
const teracomWasherHeight=3.13;
const frontWasherShape=new THREE.Shape();
frontWasherShape.absarc(0,0,frontWasherRadius,0,Math.PI*2,false);
addRoundHole(frontWasherShape,0,0,3.25);
const frontWasherGeometry=new THREE.ExtrudeGeometry(frontWasherShape,{
 depth:frontWasherThickness,bevelEnabled:false,curveSegments:24
});
const teracomKit={sku:'TRC-M6x16-s20',shankLengthMm:16,photoFit:true,modeledWasherOutsideDiameterMm:frontWasherRadius*2,
 source:'https://ekfgroup.com/ru/catalog/products/komplekt-vint-shajba-gajka-m6-15-teracom'};
const teracomZinc=mat('#dbe3e6',.28,.78);
const teracomCageSpring=(()=>{
 const shape=new THREE.Shape();
 const profile=[[4.72,-4.2],[5.42,-4.2],[5.42,-2.18],[4.59,-.05],[4.59,1.49],
  [5.92,1.73],[5.92,1.95],[5.54,1.95],[4.16,1.68],[4.16,-.09],[4.72,-2.18]];
 profile.forEach(([x,z],i)=>i?shape.lineTo(x,z):shape.moveTo(x,z));
 shape.closePath();
 const geometry=new THREE.ExtrudeGeometry(shape,{depth:7.2,bevelEnabled:false});
 geometry.rotateX(Math.PI/2);
 geometry.translate(0,3.6,0);
 return geometry;
})();
// The molded cup has a solid annular seat and a raised lip around the head.
const teracomCupGeometry=new THREE.LatheGeometry([
 [5.68,frontWasherThickness-.02],[5.68,2.73],[5.74,3.04],
 [5.84,teracomWasherHeight],[6.08,teracomWasherHeight],[frontWasherRadius,2.97],[frontWasherRadius,frontWasherThickness-.02]
].reverse().map(([r,z])=>new THREE.Vector2(r,z)),36);
teracomCupGeometry.rotateX(Math.PI/2);
const m6HeadHeight=2.4,m6HeadRadius=5.5;
const m6DriveDepth=.82,m6DriveEdge=.25;
const m6HeadFace=new THREE.Shape();
m6HeadFace.absarc(0,0,m6HeadRadius,0,Math.PI*2,false);
m6HeadFace.holes.push(traceCross(new THREE.Path(),2.35,.52));
const m6HeadRimGeometry=new THREE.ExtrudeGeometry(m6HeadFace,{
 depth:m6DriveDepth-2*m6DriveEdge,bevelEnabled:true,bevelThickness:m6DriveEdge,
 bevelSize:.31,bevelOffset:-.31,bevelSegments:3,curveSegments:16
});
const m6HeadBaseGeometry=new THREE.CylinderGeometry(m6HeadRadius,m6HeadRadius,m6HeadHeight-m6DriveDepth,32);
m6HeadBaseGeometry.rotateX(Math.PI/2);
const m6DriveFloorGeometry=new THREE.ShapeGeometry(traceCross(new THREE.Shape(),2.54,.71));
function addM6CrossHead(parent,x,y,baseZ){
 const floorZ=baseZ+m6HeadHeight-m6DriveDepth;
 const base=new THREE.Mesh(m6HeadBaseGeometry,teracomZinc);
 base.name='TERACOM zinc-plated M6 head base';
 base.position.set(x,y,(baseZ+floorZ)/2);
 const rim=new THREE.Mesh(m6HeadRimGeometry,teracomZinc);
 rim.name='TERACOM M6 pan head with recessed cross drive';
 rim.position.set(x,y,floorZ+m6DriveEdge);
 const floor=new THREE.Mesh(m6DriveFloorGeometry,boltRecess);
 floor.name='M6 cross drive inset floor';
 floor.position.set(x,y,floorZ+.005);
 for(const part of [base,rim])part.castShadow=part.receiveShadow=true;
 parent.add(base,rim,floor);
}
const teracomCoreGeometry=new THREE.LatheGeometry([[0,0],[2.34,0],[2.57,.48],[2.57,teracomKit.shankLengthMm],[0,teracomKit.shankLengthMm]]
 .map(([r,z])=>new THREE.Vector2(r,z)),24);
teracomCoreGeometry.rotateX(Math.PI/2);
const teracomThreadGeometry=(()=>{
 const positions=[],indices=[],steps=184;
 for(let i=0;i<=steps;i++){
  const z=.46+(15.53-.46)*i/steps,angle=z*2*Math.PI;
  const crest=2.57+.43*Math.min(1,z/.75);
  for(const [radius,offset] of [[2.53,-.36],[crest,-.08],[crest,.08],[2.53,.36]])
   positions.push(radius*Math.cos(angle),radius*Math.sin(angle),z+offset);
  if(i===0)continue;
  const a=(i-1)*4,b=i*4;
  for(let face=0;face<3;face++)indices.push(a+face,b+face,a+face+1,a+face+1,b+face,b+face+1);
 }
 const thread=new THREE.BufferGeometry();
 thread.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 thread.setIndex(indices);thread.computeVertexNormals();
 return thread;
})();

function rackHardware(parent,name){
 const group=new THREE.Group();
 group.name=name;
 group.userData.rackFastener=true;
 parent.add(group);
 return group;
}
function addTeracomShank(parent,x,y,headBaseZ,material){
 const screw=rackHardware(parent,'TERACOM M6x16 threaded shank');
 screw.position.set(x,y,headBaseZ-teracomKit.shankLengthMm);
 const core=new THREE.Mesh(teracomCoreGeometry,material),thread=new THREE.Mesh(teracomThreadGeometry,material);
 core.name='TERACOM chamfered screw core';thread.name='TERACOM 1 mm pitch thread';
 screw.add(core,thread);
 return screw;
}
function addRackNutAndShank(parent,x,y,railFaceZ,boltHeadSideZ,material=boltShank,teracom=false){
 const railBackZ=railFaceZ-rackRailThickness;
 const nutBackZ=railBackZ-cageNutDepth;
 const assembly=new THREE.Group();
 assembly.name='M6 cage nut and bolt shank';
 assembly.userData.rackFastener=true;
 assembly.position.set(x,y,railBackZ);
 parent.add(assembly);
 const nut=new THREE.Mesh(cageNutGeometry,cageNutMaterial);
 nut.name=teracom?'TERACOM square cage nut':'M6 square cage nut';
 nut.position.z=-cageNutDepth;
 assembly.add(nut);
 for(const side of [-1,1]){
  if(teracom){
   const spring=new THREE.Mesh(teracomCageSpring,cageClipMaterial);
   spring.name='TERACOM folded spring tab';spring.scale.x=side;
   assembly.add(spring);
   box(assembly,2.4,.5,3.7,side*4.15,-4.98,-2.1,cageClipMaterial,{shadow:false}).name='TERACOM cage retaining tongue';
   continue;
  }
  // The spring tabs hook onto the two side edges of the square cutout.
  box(assembly,.65,8.3,4.2,side*5.15,0,-2.1,cageClipMaterial,{shadow:false});
  box(assembly,.65,7.3,rackRailThickness,side*4.4,0,rackRailThickness/2,cageClipMaterial,{shadow:false});
  box(assembly,1.85,7.3,cageClipFrontProjection,side*4.89,0,rackRailThickness+cageClipFrontProjection/2,cageClipMaterial,{shadow:false});
 }
 if(teracom){
  return addTeracomShank(parent,x,y,boltHeadSideZ,material);
 }else{
  const tipZ=nutBackZ-.45;
  const shank=cylinder(parent,2.8,boltHeadSideZ-tipZ,x,y,(boltHeadSideZ+tipZ)/2,material,'z');
  shank.userData.rackFastener=true;
 }
}
function addTeracomWasher(parent,x,y,z,material=boltWasher){
 const seat=new THREE.Mesh(frontWasherGeometry,material),cup=new THREE.Mesh(teracomCupGeometry,material);
 seat.name='TERACOM black plastic cup washer seat';
 seat.userData.teracomWasherSeat=true;
 cup.name='TERACOM raised washer lip';
 for(const part of [seat,cup])part.position.set(x,y,z);
 parent.add(seat,cup);
}
function addFrontRackBoltHead(parent,x,y,plateFront){
 const hardware=rackHardware(parent,'EKF TERACOM M6x16 head and cup washer');
 const headBase=plateFront+frontWasherThickness;
 addTeracomWasher(hardware,x,y,plateFront);
 addM6CrossHead(hardware,x,y,headBase);
}
function addFrontRackFastener(parent,x,y,plateFront){
 addRackNutAndShank(parent,x,y,frontRailFaceZ-equipmentMountZ,plateFront+frontWasherThickness,boltShank,true);
 addFrontRackBoltHead(parent,x,y,plateFront);
}
function indicatorLens(parent,r,h,x,y,z,color,intensity=.85){const on=new THREE.Color(color),bezelMat=new THREE.MeshStandardMaterial({color:'#080a0b',roughness:.34,metalness:.42}),material=new THREE.MeshPhysicalMaterial({color:on,emissive:on,emissiveIntensity:intensity,roughness:.2,metalness:.04,clearcoat:.9,clearcoatRoughness:.12});cylinder(parent,r*1.52,h*.72,x,y,z-.28,bezelMat,'z');const ring=new THREE.Mesh(new THREE.TorusGeometry(r*1.18,Math.max(.22,r*.17),6,18),new THREE.MeshStandardMaterial({color:'#687174',roughness:.28,metalness:.72}));ring.position.set(x,y,z+.08);parent.add(ring);return cylinder(parent,r,h,x,y,z+.12,material,'z')}
function steadyCylinder(parent,r,h,x,y,z,color,intensity=.85){return indicatorLens(parent,r,h,x,y,z,color,intensity)}
function blinkCylinder(parent,r,h,x,y,z,color,phase=0,period=1180,duty=210,link=null){
 const on=new THREE.Color(color);
 const off=link?new THREE.Color('#30363a'):on.clone().multiplyScalar(.035);
 const idle=link?on.clone().multiplyScalar(.36):off;
 const mesh=link
  ?cylinder(parent,r,h,x,y,z,new THREE.MeshBasicMaterial({color:off,toneMapped:false}),'z')
  :indicatorLens(parent,r,h,x,y,z,color,.01);
 activityLeds.push({material:mesh.material,on,idle,off,phase,period,duty,state:null,link,connected:!link});
 return mesh;
}
function connectedPatchPorts(group,id){
 return new Set(group.children
  .map(cord=>cord.userData.switchPort)
  .filter(port=>Number.isInteger(port)&&!unpluggedPorts[id].has(port)));
}
function syncNetworkLinkLeds(){
 const routes=[
  ['dahua1',patchCableGroup,patchRouteValid],
  ['dahua2',yellowCableGroup,secondRouteValid]
 ];
 const connectedPorts=new Map();
 const connectedRecorders=new Set();
 for(const {switchId,nvrId} of serviceCordSpecs){
  if(nvrId&&networkLinks[switchId]&&equipmentPowerOn(switchId)&&equipmentPowerOn(nvrId)){
   connectedRecorders.add(nvrId);
  }
 }
 for(const [deviceId,group,valid] of routes){
  const ports=valid&&networkLinks[deviceId]?connectedPatchPorts(group,deviceId):new Set();
  const recorder=serviceCordSpecs.find(spec=>spec.switchId===deviceId&&connectedRecorders.has(spec.nvrId));
  if(recorder)ports.add(recorder.switchPort);
  connectedPorts.set(deviceId,ports);
 }
 // An installed LAN drop simulates a remote link. The free router uplink is a service cord.
 const lanPorts=new Set();
 for(const bundle of incomingGroup.children){
  if(bundle.userData.incomingBundle?.target!=='gigabit')continue;
  for(const wire of bundle.children){
   const line=wire.userData.incomingLine;
   if(line?.target==='gigabit'&&line.termination==='RJ45')lanPorts.add(line.port);
  }
 }
 connectedPorts.set('gigabit',lanPorts);
 for(const signal of activityLeds){
  if(signal.nvrNetwork){
   signal.connected=connectedRecorders.has(signal.nvrId);
   continue;
  }
  if(!signal.link)continue;
  const {deviceId,port}=signal.link;
  const connected=connectedPorts.get(deviceId)?.has(port)===true;
  if(signal.connected===connected)continue;
  signal.connected=connected;
  signal.state=null;
 }
 syncPoeSwitchControls(connectedPorts);
}
function syncPoeSwitchControls(activePorts){
 const button=document.querySelector('#poe-switch-power');
 if(!button)return;
 const id=selected;
 const first=id==='dahua1',group=first?patchCableGroup:yellowCableGroup;
 const powered=poeSwitchPower[id];
 const connected=connectedPatchPorts(group,id).size;
 const active=powered&&networkLinks[id]&&(first?patchRouteValid:secondRouteValid)
  ?(activePorts?.get(id)?[...activePorts.get(id)].filter(port=>port<=24).length:connected):0;
 button.setAttribute('aria-pressed',String(powered));
 button.textContent=powered?'Выключить питание в модели':'Включить питание в модели';
 document.querySelector('#poe-switch-status').textContent=`Патч-корды: ${connected} из 24 портов. Активная связь: ${active}.`;
}
function validPoeWatts(value){
 return Number.isFinite(value)&&value>=0&&Number.isFinite(value*24);
}
function renderPoePlanning(){
 for(const [index,{id,group,budget,input,result}] of poePlanning.entries()){
  const ports=connectedPatchPorts(group,id),count=ports.size;
  const prefix=`PoE №${index+1} · ${count}/24 подключено`;
  const value=input.valueAsNumber;
  const invalid=input.validity.badInput||Boolean(input.value&&!validPoeWatts(value));
  input.setAttribute('aria-invalid',String(invalid));
  const demand=validPoeWatts(value)?count*value:null;
  const excess=[...ports].filter(port=>value>(port<=2?90:30)).sort((a,b)=>a-b);
  const remaining=demand===null?null:budget-demand;
  const modelLoad=equipmentPowerOn(id)&&networkLinks[id]&&count>0
   &&(id==='dahua1'?patchRouteValid:secondRouteValid)?demand:null;
  let activeLamps=0;
  for(const {material,off,on,threshold} of poeLoadIndicators.get(id)??[]){
   const lit=modelLoad!==null&&modelLoad>=budget*threshold;
   material.color.copy(lit?on:off);
   if(lit)activeLamps++;
  }
  const isOverBudget=remaining<0||excess.length>0;
  result.classList.toggle('is-over-budget',isOverBudget||invalid);
  const budgetText=demand===null
   ?count?`При равной нагрузке бюджет позволяет в среднем до ${format(budget/count,2)} Вт на подключение.`:'Подключённых патч-кордов нет.'
   :`Расчёт ${format(demand,2)} из ${budget} Вт. ${remaining<0?'Превышение':'Запас'} ${format(Math.abs(remaining),2)} Вт.`;
  const portText=excess.length?` Превышен лимит портов ${excess.join(', ')}.`:'';
  const gaugeText=demand===null?'':activeLamps===0?' Шкала на панели выключена.'
   :` Шкала в модели: ${['','зелёный','зелёный и жёлтый','зелёный, жёлтый и красный'][activeLamps]}.`;
  const next=`${prefix}. ${invalid?'Введите неотрицательную мощность.':budgetText+portText+gaugeText}`;
  if(result.textContent!==next)result.textContent=next;
 }
}
for(const {input} of poePlanning)input.addEventListener('input',renderPoePlanning);
function updateActivityLeds(now){
 for(const signal of activityLeds){
  const powered=signal.sg1016?sg1016Power&&(!signal.mode||signal.mode===sg1016Mode)
   :equipmentPowerOn(signal.link?.deviceId??signal.poeSwitchId??signal.nvrId);
  const enabled=signal.connected&&powered;
  const steady=signal.steady||signal.link?.steady;
  const pulsing=enabled&&!steady&&signal.period>0&&(now+signal.phase)%signal.period<signal.duty;
  const state=!enabled?'off':steady?'steady':pulsing?'pulse':signal.link?'link':'off';
  if(state===signal.state)continue;
  signal.state=state;
  signal.material.color.copy(state==='pulse'||state==='steady'?signal.on:state==='link'?signal.idle:signal.off);
  if(signal.material.emissive){
   signal.material.emissive.copy(signal.on);
   signal.material.emissiveIntensity=pulsing?4.2:state==='steady'?.72:.008;
  }
 }
}
function addNvrStatusIcon(g,id,kind,x,y,z,size,color,phase=0,period=0,duty=0){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=96;
 const ctx=canvas.getContext('2d');
 ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.lineJoin='round';ctx.lineCap='round';
 ctx.beginPath();
 if(kind==='power'){
  ctx.arc(48,52,26,-Math.PI*.28,Math.PI*1.28);
  ctx.moveTo(48,17);ctx.lineTo(48,46);
 }else if(kind==='disk'){
  ctx.ellipse(48,29,21,10,0,0,Math.PI*2);
  ctx.moveTo(27,29);ctx.lineTo(27,66);
  ctx.ellipse(48,66,21,10,0,Math.PI,0,true);
  ctx.lineTo(69,29);
 }else{
  ctx.rect(40,12,16,15);ctx.rect(13,61,17,16);ctx.rect(66,61,17,16);
  ctx.moveTo(48,28);ctx.lineTo(48,46);ctx.moveTo(22,60);ctx.lineTo(22,46);
  ctx.lineTo(74,46);ctx.lineTo(74,60);
 }
 ctx.stroke();
 const map=new THREE.CanvasTexture(canvas);
 map.colorSpace=THREE.SRGBColorSpace;
 const on=new THREE.Color(color),off=new THREE.Color('#8a9293');
 const material=new THREE.MeshBasicMaterial({map,color:period?off:on,transparent:true,alphaTest:.03,depthWrite:false,toneMapped:false});
 const symbol=new THREE.Mesh(new THREE.PlaneGeometry(size,size),material);
 symbol.name=`NVR ${kind} status icon`;
 symbol.position.set(x,y,z);
 g.add(symbol);
 trackNvrIndicator(id,material,color,off,phase,period,duty,kind==='network');
}
function trackNvrIndicator(nvrId,material,color,off,phase=0,period=0,duty=0,nvrNetwork=false){
 const on=new THREE.Color(color);
 activityLeds.push({nvrId,nvrNetwork,material,on,off:new THREE.Color(off),phase,period,duty,steady:period===0,connected:true,state:null});
}
function syncDinBreaker(){
 const lever=deviceMeshes.get('din')?.userData.dinBreakerLever;
 if(lever)lever.rotation.x=dinBreakerOn?dinBreakerUpAngle:0;
 const button=document.querySelector('#din-breaker-toggle');
 if(!button)return;
 button.setAttribute('aria-pressed',String(dinBreakerOn));
 button.textContent=dinBreakerOn?'Рычаг BENY · I, вверх · механика':'Рычаг BENY · O, вниз · механика';
}
function toggleDinBreaker(){
 dinBreakerOn=!dinBreakerOn;
 if(selected!=='din')setSelected('din');
 applyOptions();
}
function syncNvrPowerButton(){
 const button=document.querySelector('#nvr-power-toggle');
 if(!button)return;
 button.setAttribute('aria-pressed',String(nvrPower[selected]));
 button.textContent=nvrPower[selected]?'Питание в модели включено':'Питание в модели выключено';
}
function toggleNvrPower(id){
 nvrPower[id]=!nvrPower[id];
 if(selected!==id)setSelected(id);else syncNvrPowerButton();
 updateActivityLeds(performance.now());
 applyOptions();
}
function textSprite(text,color='#d5e0e1'){const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='rgba(10,18,21,.85)';ctx.fillRect(0,0,512,96);ctx.fillStyle=color;ctx.font='bold 29px Arial';ctx.fillText(text,18,61);const tx=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false}));s.scale.set(160,30,1);return s}
const calloutOccluders=[];
const calloutRay=new THREE.Raycaster(),calloutPointer=new THREE.Vector2();
let lastCalloutLayout='';
function createCabinet(){const g=new THREE.Group();const H=901,W=600,D=600,zf=270,zb=-270,shellD=580,shellZ=-10;
// ExeGate EC-WM shell: closed steel sides/back with shallow top and bottom caps.
// The cabinet ends flush with the rear wall plane. The front lock and keys
// project separately from the folded cap and door.
// The factory caps are folded from 1.5 mm steel. Their horizontal faces and
// ventilated vertical returns are separate sheet surfaces, not solid blocks.
const sheet=1.5,capH=36,capClip=18;
const sidePanelCenterX=298.5;
rack.userData.sidePanelInnerX=sidePanelCenterX-sheet/2;
rack.userData.roofInnerY=H-sheet;
rack.userData.baseInnerY=sheet;
const doorPivotZ=287,doorFaceZ=5.5,doorRearZ=-5.5;
rack.userData.closedDoorBackZ=doorPivotZ+doorRearZ;
// The formed cap overhangs the closed door face by a small amount.
const roofFrontLipZ=doorPivotZ+doorFaceZ+1.5;
const roofDeckFrontZ=roofFrontLipZ-19,baseDeckFrontZ=roofFrontLipZ-25;
const roofApronHeight=20,roofApronBottomY=H-capH;
const roofSlopeEndY=roofApronBottomY+roofApronHeight;
const roofSlopeRise=H-roofSlopeEndY;
const roofHemRadius=2.4,roofHemDepth=6;
const roofBendSetback=1.6;
const roofDeckBendSetback=2.4;
const roofDeckEdgeZ=roofDeckFrontZ-roofDeckBendSetback;
const roofFinish=new THREE.MeshPhysicalMaterial({color:'#17191b',roughness:.86,metalness:.06,specularIntensity:.24});
// The horizontal underside meets the rear and side folds at y=0.
// At the front it stops at the start of the downward bevel.
const baseFront=baseDeckFrontZ-shellZ;
const baseShape=new THREE.Shape();baseShape.moveTo(-W/2,-shellD/2);baseShape.lineTo(W/2,-shellD/2);baseShape.lineTo(W/2,baseFront-capClip);baseShape.lineTo(W/2-capClip,baseFront);baseShape.lineTo(-W/2+capClip,baseFront);baseShape.lineTo(-W/2,baseFront-capClip);baseShape.closePath();
const entryWidth=172,entryDepth=58,entryZ=-220;
addRectHole(baseShape,0,entryZ-shellZ,entryWidth,entryDepth);
for(const x of [-266,266])for(const z of [-255,-189,144,210])addRoundHole(baseShape,x,z-shellZ,5.3);
const baseGeo=new THREE.ExtrudeGeometry(baseShape,{depth:sheet,bevelEnabled:false});baseGeo.rotateX(Math.PI/2);
const baseMesh=new THREE.Mesh(baseGeo,roofFinish);baseMesh.position.set(0,sheet,shellZ);baseMesh.castShadow=true;baseMesh.receiveShadow=true;g.add(baseMesh);
calloutOccluders.push(baseMesh);
function recessedDeckEntryCover(name,deckY,inward){
 const cover=new THREE.Group();
 cover.name=name;
 g.add(cover);
 const recess=.12;
 const panel=box(cover,entryWidth-.8,sheet-recess,entryDepth-.8,
  0,deckY+inward*(sheet+recess)/2,entryZ,roofFinish,{shadow:false});
 panel.name='Recessed cable-entry cover face';
 calloutOccluders.push(panel);
 const lap=box(cover,entryWidth+6,.9,entryDepth+6,
  0,deckY+inward*(sheet+.45),entryZ,roofFinish,{shadow:false});
 lap.name='Cable-entry cover inner overlap';
 return cover;
}
rack.userData.baseCableCover=recessedDeckEntryCover('bottom-cable-entry-cover',0,1);
const baseScrew=mat('#444849',.54,.43);
for(const x of [-266,266])for(const z of [-291,-273,-238,192,228,246]){
 cylinder(g,2.9,.5,x,-.25,z,baseScrew,'y');
 box(g,2.8,.06,.4,x,-.51,z,black,{shadow:false});
}
// Roof sheet has actual ventilation perforations, fan fixing holes, and a cable-entry cutout.
// The two optional 120 mm fans are not installed; only their punched grille fields are modelled.
// Only the two front corners are clipped. The rear edge is square; the front
// horizontal deck stops at the back of the perforated front slope.
const roofFrontU=shellZ-roofDeckEdgeZ,roofCornerU=shellZ-roofDeckFrontZ+capClip;
const roofDeckHalfAtBend=W/2-capClip+roofDeckBendSetback;
const roofShape=new THREE.Shape();roofShape.moveTo(-roofDeckHalfAtBend,roofFrontU);roofShape.lineTo(roofDeckHalfAtBend,roofFrontU);roofShape.lineTo(W/2,roofCornerU);roofShape.lineTo(W/2,290);roofShape.lineTo(-W/2,290);roofShape.lineTo(-W/2,roofCornerU);roofShape.closePath();
// The user's roof photo shows two separate fields, longer front to back.
// Punch size, stagger and mounting axes are photo-based approximations.
for(const cx of [-roofVentCenterX,roofVentCenterX]){
 for(let row=0;row<15;row++){
  const count=row%2?12:11,z=roofVentCenterZ+(row-7)*8;
  for(let col=0;col<count;col++){
   const x=cx+(col-(count-1)/2)*8.8;
   addRoundHole(roofShape,x,shellZ-z,2.5);
  }
 }
 for(const dx of [-52.5,52.5])for(const dz of [-52.5,52.5])addRoundHole(roofShape,cx+dx,shellZ-roofVentCenterZ-dz,2.8);
}
addRectHole(roofShape,0,shellZ-entryZ,entryWidth,entryDepth);
// The four corner screws are distinct from the optional fan mount holes.
const roofFixings=[-267,267].flatMap(x=>[-274,248].map(z=>({x,z})));
for(const {x,z} of roofFixings)addRoundHole(roofShape,x,shellZ-z,2.65);
const roofGeo=new THREE.ExtrudeGeometry(roofShape,{depth:sheet,bevelEnabled:false});roofGeo.rotateX(-Math.PI/2);
const roofMesh=new THREE.Mesh(roofGeo,roofFinish);roofMesh.name='Roof deck with paired ventilation fields';roofMesh.position.set(0,H-sheet,shellZ);roofMesh.castShadow=true;roofMesh.receiveShadow=true;g.add(roofMesh);
calloutOccluders.push(roofMesh);
// Model the dark cross recess through the upper head, with its floor below
// the face and a shank through the punched steel. Sizes are photo estimates.
const roofScrew=mat('#34383a',.57,.32),roofScrewSlot=mat('#181b1d',.72,.18);
const headShape=new THREE.Shape();
headShape.absarc(0,0,3.55,0,Math.PI*2,false);
headShape.holes.push(traceCross(new THREE.Path(),2.05,.42));
const roofHeadGeometry=new THREE.ExtrudeGeometry(headShape,{
 depth:.62,bevelEnabled:true,bevelSegments:2,bevelThickness:.17,bevelSize:.16,curveSegments:12
});
roofHeadGeometry.rotateX(-Math.PI/2);
for(const {x,z} of roofFixings){
 cylinder(g,2.35,2.9,x,H-1.45,z,roofScrew,'y').name='Roof corner screw shank';
 cylinder(g,3.42,.32,x,H+.16,z,roofScrewSlot,'y').name='Roof corner screw recess floor';
 const head=new THREE.Mesh(roofHeadGeometry,roofScrew);
 head.name='Recessed cross-drive roof screw';
 head.position.set(x,H+.32,z);
 head.castShadow=true;head.receiveShadow=true;g.add(head);
}
rack.userData.roofCableCover=recessedDeckEntryCover('roof-cable-entry-cover',H,-1);
const cornerPostX=286,cornerPostWidth=16,cornerPostDepth=14,rearPostZ=zb+12;
for(const side of [-1,1])for(const z of [zf-12,rearPostZ]){
 const post=box(g,cornerPostWidth,H-2*capH,cornerPostDepth,side*cornerPostX,H/2,z,cabinetFrame);
 if(z===rearPostZ)post.name='Fixed rear cabinet stiffener';
}
rack.userData.powerTiePost={
 innerX:cornerPostX-cornerPostWidth/2,
 outerX:cornerPostX+cornerPostWidth/2,
 rearZ:rearPostZ-cornerPostDepth/2,
 frontZ:rearPostZ+cornerPostDepth/2
};
// The wall-facing sections share one plane. Back the two seams with a
// recessed lap so they read as assembly joints without exposing the interior.
const rearZ=-D/2,rearFlangeHeight=40,rearSeamGap=1;
const rearSheetLow=rearFlangeHeight+rearSeamGap;
for(const top of [false,true]){
 const height=rearFlangeHeight,centerY=top?H-height/2:height/2;
 const profile=new THREE.Shape();
 profile.moveTo(-W/2,-height/2);profile.lineTo(W/2,-height/2);
 profile.lineTo(W/2,height/2);profile.lineTo(-W/2,height/2);profile.closePath();
 const keyY=(top?H-18:18)-centerY;
 for(const x of [-202,202]){
  const opening=new THREE.Path();
  const outline=[[-2.6,14],[2.6,14],[3.7,10],[3.7,5],[6.1,2],[6.1,-2],
   [3.7,-5],[3.7,-10],[2.6,-14],[-2.6,-14],[-3.7,-10],[-3.7,-5],
   [-6.1,-2],[-6.1,2],[-3.7,5],[-3.7,10]];
  outline.forEach(([u,v],i)=>i?opening.lineTo(x+u,keyY+v):opening.moveTo(x+u,keyY+v));
  opening.closePath();profile.holes.push(opening);
 }
 const flange=new THREE.Mesh(new THREE.ExtrudeGeometry(profile,{depth:sheet,bevelEnabled:false}),cabinetSkin);
 flange.position.set(0,centerY,rearZ);
 flange.name=top?'top-rear-mounting-flange':'bottom-rear-mounting-flange';
 flange.castShadow=true;flange.receiveShadow=true;g.add(flange);
 // Fold the edge inward and tie it to the roof or the bottom deck.
 const jointY=top?H-sheet/2:sheet/2;
 box(g,W,sheet,12,0,jointY,rearZ+7,cabinetSkin,{shadow:false});
 const seamY=top?H-height-rearSeamGap/2:height+rearSeamGap/2;
 box(g,W-2,9,sheet,0,seamY,rearZ+1.5*sheet,cabinetFrame,{shadow:false}).name='Recessed rear panel seam lap';
 // Short overlapping returns block light through the side joint.
 for(const side of [-1,1]){
  box(g,sheet,8,51,side*(W/2-4),top?H-capH:capH,rearZ+27,cabinetSkin,{shadow:false});
 }
}
// Screw-fixed rear sheet. ExeGate's assembly guide lists it as a separate part
// attached to the frame with M5.5×10 screws, so it can be removed for service.
const rearAssembly=new THREE.Group();rearAssembly.name='screw-mounted-rear-panel';rack.userData.rearPanel=rearAssembly;g.add(rearAssembly);
const rearSheetHalfHeight=H/2-rearSheetLow;
const rearShape=new THREE.Shape();rearShape.moveTo(-(W-2)/2,-rearSheetHalfHeight);rearShape.lineTo((W-2)/2,-rearSheetHalfHeight);rearShape.lineTo((W-2)/2,rearSheetHalfHeight);rearShape.lineTo(-(W-2)/2,rearSheetHalfHeight);rearShape.closePath();
const rearEntryYs=[116,783];
for(const y of rearEntryYs)addRectHole(rearShape,0,y-H/2,180,68);
const rearScrewXs=[-287,287],rearScrewYs=[116,H/2,783];
for(const x of rearScrewXs)for(const y of rearScrewYs)addRoundHole(rearShape,x,y-H/2,4.45);
for(const x of rearScrewXs){
 const support=new THREE.Shape(),halfWidth=12.25,halfHeight=rearSheetHalfHeight+2;
 support.moveTo(-halfWidth,-halfHeight);support.lineTo(halfWidth,-halfHeight);
 support.lineTo(halfWidth,halfHeight);support.lineTo(-halfWidth,halfHeight);support.closePath();
 for(const y of rearScrewYs)addRoundHole(support,0,y-H/2,2.65);
 const returnMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(support,{depth:sheet,bevelEnabled:false}),cabinetFrame);
 returnMesh.position.set(x,H/2,rearZ+sheet);
 returnMesh.name='Fixed rear panel fastening return';g.add(returnMesh);
}
const rearGeo=new THREE.ExtrudeGeometry(rearShape,{depth:sheet,bevelEnabled:false});
const rearPanel=new THREE.Mesh(rearGeo,cabinetSkin);rearPanel.position.set(0,H/2,rearZ);rearPanel.name='screw-fixed-rear-sheet';rearPanel.castShadow=true;rearPanel.receiveShadow=true;rearAssembly.add(rearPanel);
rack.userData.rearPanelInnerZ=rearPanel.position.z+sheet;
calloutOccluders.push(rearPanel);
// Both cover faces are recessed into the punched openings. Their retaining
// laps overlap the sheet on the inside, clear of the wall-facing plane.
const rearCableCovers=new THREE.Group();rearCableCovers.name='rear-cable-entry-covers';rack.userData.rearCableCover=rearCableCovers;rearAssembly.add(rearCableCovers);
const rearCoverFinish=mat('#212325',.82,.08);
for(const y of rearEntryYs){
 const cover=box(rearCableCovers,179,67,1.2,0,y,rearZ+1.25,rearCoverFinish,{shadow:false});
 cover.name='Recessed rear cable-entry cover face';calloutOccluders.push(cover);
 box(rearCableCovers,190,76,.8,0,y,rearZ+2.1,rearCoverFinish,{shadow:false}).name='Inner rear cable-entry cover lap';
}
// Three screw points per side are visible in ExeGate's straight rear photo.
const rearScrew=mat('#333638',.53,.3),rearScrewSlot=mat('#17191a',.7,.12);
for(const x of rearScrewXs)for(const y of rearScrewYs){
 cylinder(rearAssembly,2.6,4.2,x,y,rearZ+2.4,rearScrew,'z').name='Rear sheet screw shank';
 cylinder(rearAssembly,4.35,1.04,x,y,rearZ+.76,rearScrew,'z').name='Recessed rear sheet screw head';
 for(const [w,h] of [[3.8,.52],[.52,3.8]])box(rearAssembly,w,h,.08,x,y,rearZ+.21,rearScrewSlot,{shadow:false});
}
// Staggered circular punches on the front fascia.
// Both fasciae slope toward their respective horizontal deck. Their visible
// vertical bands sit against the door, as in the front and side photos.
const ventRecess=mat('#060809',.9,.12);
const ventCutWall=new THREE.MeshBasicMaterial({color:'#080a0b'});
for(const top of [false,true]){
 const fasciaMaterial=roofFinish,verticalSign=top?1:-1;
 const capFace=new THREE.Shape(),cy=top?H-capH/2:capH/2;
 const deckFrontZ=top?roofDeckFrontZ:baseDeckFrontZ;
 const slopeRun=roofFrontLipZ-deckFrontZ;
 const slopeAngle=Math.atan2(slopeRun,roofSlopeRise);
 const bendSin=Math.sin(slopeAngle),bendCos=Math.cos(slopeAngle);
 const bendStartDepth=bendSin*roofBendSetback;
 const bendStartY=roofApronHeight+bendCos*roofBendSetback;
 const fasciaHalf=Math.hypot(roofSlopeRise,slopeRun)/2;
 const cornerCut=12;
 const slopeY=top?H-roofSlopeRise/2:roofSlopeRise/2,slopeZ=deckFrontZ+slopeRun/2;
 const slopeBottom=-fasciaHalf+(top?roofBendSetback:0);
 const upperTrim=top?roofDeckBendSetback:0;
 const fasciaHalfAtBend=W/2-capClip+capClip*upperTrim/cornerCut;
 const outline=[[-300,slopeBottom],[300,slopeBottom],[300,fasciaHalf-cornerCut],[fasciaHalfAtBend,fasciaHalf-upperTrim],[-fasciaHalfAtBend,fasciaHalf-upperTrim],[-300,fasciaHalf-cornerCut]];
 outline.forEach(([x,y],i)=>i?capFace.lineTo(x,verticalSign*y):capFace.moveTo(x,verticalSign*y));capFace.closePath();
 if(top){
  // The straightened close-up resolves nine rows of 32 punches. Adjacent
  // rows are separated by half a pitch, with larger holes at the centre.
  const rowY=[9,7,5.15,2.58,0,-2.53,-5.13,-7,-9.05];
  const radii=[1.18,1.42,1.75,2.19,2.75,2.23,1.74,1.44,1.16];
  const pitch=14,count=32;
  rowY.forEach((y,row)=>{
   const offset=(row%2?-1:1)*pitch/4;
   for(let i=0;i<count;i++)addRoundHole(capFace,(i-(count-1)/2)*pitch+offset,y,radii[row]);
  });
 }else{
  [1.15,1.65,2.1,1.65,1.15].forEach((radius,row)=>{
   const count=row%2?53:54;
   for(let i=0;i<count;i++)addRoundHole(capFace,(i-(count-1)/2)*8.15,(row-2)*5.1,radius);
  });
 }
 const fasciaGeometry=new THREE.ExtrudeGeometry(capFace,{depth:sheet,bevelEnabled:false,curveSegments:8});
 fasciaGeometry.translate(0,0,-sheet);
 const front=new THREE.Mesh(fasciaGeometry,[fasciaMaterial,ventCutWall]);
 front.name=top?'Perforated front roof slope':'Perforated front base';
 front.position.set(0,slopeY,slopeZ);front.rotation.x=-verticalSign*slopeAngle;
 front.castShadow=true;front.receiveShadow=true;g.add(front);
 const deckBendOuter=[];
 if(top){
   const start=new THREE.Vector3(roofDeckHalfAtBend,H,roofDeckEdgeZ);
   const turn=new THREE.Vector3(W/2-capClip,H,roofDeckFrontZ);
   const end=new THREE.Vector3(fasciaHalfAtBend,H-upperTrim*bendCos,roofDeckFrontZ+upperTrim*bendSin);
   const outerCurve=new THREE.QuadraticBezierCurve3(start,turn,end);
   const innerCurve=new THREE.QuadraticBezierCurve3(
    start.clone().add(new THREE.Vector3(0,-sheet,0)),
    turn.clone().add(new THREE.Vector3(0,-sheet,-sheet*Math.tan(slopeAngle/2))),
    end.clone().add(new THREE.Vector3(0,-sheet*bendSin,-sheet*bendCos))
   );
   const positions=[],indices=[];
   const segments=10;
   for(let i=0;i<=segments;i++){
    const outer=outerCurve.getPoint(i/segments),inner=innerCurve.getPoint(i/segments);
    deckBendOuter.push(outer);
    positions.push(-outer.x,outer.y,outer.z,outer.x,outer.y,outer.z,
     -inner.x,inner.y,inner.z,inner.x,inner.y,inner.z);
    if(i===0)continue;
    const a=4*(i-1),b=4*i;
    indices.push(a,b,a+1,a+1,b,b+1,a+2,a+3,b+2,a+3,b+3,b+2);
   }
   const geometry=new THREE.BufferGeometry();
   geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
   geometry.setIndex(indices);geometry.computeVertexNormals();
   const bend=new THREE.Mesh(geometry,roofFinish);
   bend.name='Rounded fold from roof deck into perforated slope';
   g.add(bend);calloutOccluders.push(bend);
 }
  if(top){
   // Folded roof edge follows the hand sketch: the sloped sheet ends, turns
   // down into a 20 mm fixed apron, then folds a short distance inward.
   // Keep this profile behind the door sweep; it is cabinet metal, not a
   // widened glass bead or a shelf projecting toward the glazing.
    const apronProfile=new THREE.Shape();
    const innerRadius=roofHemRadius-sheet;
    // Meet the perforated slope at its trimmed edge with tangent outer and
    // inner bends. The apron and the hem are one continuous cross-section.
    const innerBendDepth=bendStartDepth+sheet*bendCos;
    const innerBendY=bendStartY-sheet*bendSin;
    const innerBendControlY=innerBendY+(sheet-innerBendDepth)*bendCos/bendSin;
    apronProfile.moveTo(bendStartDepth,bendStartY);
    apronProfile.quadraticCurveTo(0,roofApronHeight,0,roofApronHeight-roofBendSetback);
    apronProfile.lineTo(0,roofHemRadius);
    apronProfile.quadraticCurveTo(0,0,roofHemRadius,0);
    apronProfile.lineTo(roofHemDepth,0);
    apronProfile.lineTo(roofHemDepth,sheet);
    apronProfile.lineTo(roofHemRadius,sheet);
    apronProfile.quadraticCurveTo(sheet,sheet,sheet,sheet+innerRadius);
    apronProfile.lineTo(sheet,roofApronHeight-roofBendSetback);
    apronProfile.quadraticCurveTo(sheet,innerBendControlY,innerBendDepth,innerBendY);
    apronProfile.closePath();
    const apronGeometry=new THREE.ExtrudeGeometry(apronProfile,{depth:W,bevelEnabled:false,curveSegments:8});
    apronGeometry.rotateY(Math.PI/2);
    // The matching side returns close the ends. Leave out the extrusion's
    // end faces so their coincident polygons cannot flicker at the mitre.
    const endFaces=apronGeometry.groups[0].count;
    for(const [name,attribute] of Object.entries(apronGeometry.attributes)){
     apronGeometry.setAttribute(name,new THREE.BufferAttribute(
      attribute.array.subarray(endFaces*attribute.itemSize),attribute.itemSize
     ));
    }
    apronGeometry.clearGroups();
    const apron=new THREE.Mesh(apronGeometry,roofFinish);
    apron.position.set(-W/2,roofApronBottomY,roofFrontLipZ);
    apron.name='Folded roof apron and inward hem';
    apron.castShadow=true;
    apron.receiveShadow=true;
    g.add(apron);
   calloutOccluders.push(apron);
   // Set the inner return back from the punches so the vent stays open
   // while the rails do not catch the light directly through the front holes.
   const ventReturn=box(g,460,22,sheet,0,H-15,roofDeckFrontZ-10,ventRecess,{shadow:false});
   ventReturn.name='Recessed roof vent return';
  }else{
   const apron=box(g,W,roofApronHeight,sheet,0,capH-roofApronHeight/2,roofFrontLipZ-sheet/2,roofFinish);
   apron.name='Vertical front base apron';
   calloutOccluders.push(apron);
   const sill=box(g,W,sheet,22,0,capH-sheet/2,roofFrontLipZ-11,roofFinish);
   sill.name='Inward base sill under door';
   const ventReturn=box(g,460,14,sheet,0,8,baseDeckFrontZ-10,ventRecess,{shadow:false});
   ventReturn.name='Recessed base vent return';
  }
 // Perforated side returns: only the narrow upper/lower edge is slotted.
 // The removable side-panel sheet below stays unpunched as in the side photo.
 for(const side of [-1,1]){
  const sideFace=new THREE.Shape();
  // Only the forward end meets a clipped corner. The rear stays square.
  const fasciaSideY=fasciaHalf-cornerCut;
  const fasciaSideZ=slopeZ-Math.sin(slopeAngle)*fasciaSideY;
  const fasciaSideV=slopeY+verticalSign*Math.cos(slopeAngle)*fasciaSideY-cy;
  // The side return's coordinates are world-aligned: u maps to z and v to
  // y. Project the sloped fascia corners into that basis, then meet the deck
  // at its clipped front edge. This makes
  // one folded outline with no overlay, notch, or coordinate-space mismatch.
  const deckCornerZ=deckFrontZ-capClip,deckCornerU=shellZ-deckCornerZ;
  const fasciaSideU=shellZ-fasciaSideZ;
  {
   // One pressed corner joins the clipped deck to the end of the sloped
   // fascia. Use the exact three shared edges so no daylight shows behind it.
   const deckCorner=[side*(W/2-capClip),top?H:0,deckFrontZ];
   const sideCorner=[side*W/2,top?H:0,deckCornerZ];
   const fasciaCorner=[side*W/2,cy+fasciaSideV,fasciaSideZ];
   const foldEdge=top?deckBendOuter.map(point=>[side*point.x,point.y,point.z]):[deckCorner];
   const vertices=[];
   const cornerEdge=[...foldEdge,fasciaCorner];
   for(let i=1;i<cornerEdge.length;i++){
    const from=cornerEdge[i-1],to=cornerEdge[i];
    vertices.push(...(side*verticalSign>0?[from,to,sideCorner]:[from,sideCorner,to]));
   }
   const cornerGeometry=new THREE.BufferGeometry();
   cornerGeometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices.flat(),3));
   cornerGeometry.computeVertexNormals();
   const corner=new THREE.Mesh(cornerGeometry,fasciaMaterial);
   corner.name=top?'Formed front corner of roof':'Formed front corner of base';
   corner.castShadow=true;corner.receiveShadow=true;g.add(corner);
   // The inner return follows the mitre and stays below the sloped skin.
   const cornerLinerShape=new THREE.Shape();
   const linerProfile=[
    [deckCornerU,verticalSign*(capH/2-2)],[fasciaSideU,fasciaSideV-verticalSign*2],
    [shellZ-roofFrontLipZ+1.8,verticalSign*(roofSlopeEndY-(H-capH/2)-2)],
    [shellZ-roofFrontLipZ+1.8,verticalSign*(-capH/2-2)],
    [deckCornerU,verticalSign*(-capH/2-2)]
   ];
   linerProfile.forEach(([u,v],i)=>i?cornerLinerShape.lineTo(side*u,v):cornerLinerShape.moveTo(side*u,v));
   cornerLinerShape.closePath();
   const cornerLiner=new THREE.Mesh(new THREE.ExtrudeGeometry(cornerLinerShape,{depth:sheet,bevelEnabled:false}),fasciaMaterial);
   cornerLiner.position.set(side*(W/2-sheet*2),cy,shellZ);
   cornerLiner.rotation.y=side*Math.PI/2;
   cornerLiner.name=top?'Inner roof corner return':'Inner base corner return';
   g.add(cornerLiner);
  }
  const lipU=shellZ-roofFrontLipZ;
  const deckV=verticalSign*capH/2,lipV=verticalSign*(roofSlopeEndY-(H-capH/2));
  sideFace.moveTo(side*deckCornerU,deckV);
  sideFace.lineTo(side*fasciaSideU,fasciaSideV);
  if(top){
   const hemV=roofApronBottomY-cy;
   sideFace.lineTo(side*(lipU+bendStartDepth),hemV+bendStartY);
   sideFace.quadraticCurveTo(side*lipU,lipV,side*lipU,lipV-roofBendSetback);
   sideFace.lineTo(side*lipU,hemV+roofHemRadius);
   sideFace.quadraticCurveTo(side*lipU,hemV,side*(lipU+roofHemRadius),hemV);
  }else{
   sideFace.lineTo(side*lipU,lipV);
   sideFace.lineTo(side*lipU,-deckV);
  }
  sideFace.lineTo(side*290,-deckV);
  sideFace.lineTo(side*290,deckV);
  sideFace.closePath();
  // The supplied roof close-up and the factory side views show different
  // punch patterns. Use the close-up for the roof and the side views below.
  const {count:slotCount,pitch,height,width,lean:slant,centerZ}=top?sideVentBanks.roof:sideVentBanks.base;
  const halfHeight=height/2,halfWidth=width/2,slotBankU=shellZ-centerZ;
  for(let i=0;i<slotCount;i++){
   const center=slotBankU+(i-(slotCount-1)/2)*pitch;
   const p=new THREE.Path();
   const points=[
    [center-slant-halfWidth,-halfHeight],[center-slant+halfWidth,-halfHeight],
    [center+slant+halfWidth,halfHeight],[center+slant-halfWidth,halfHeight]
   ];
   points.forEach(([u,v],j)=>j?p.lineTo(side*u,v):p.moveTo(side*u,v));
   p.closePath();sideFace.holes.push(p);
  }
  const returnMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(sideFace,{depth:sheet,bevelEnabled:false}),[fasciaMaterial,ventCutWall]);
  returnMesh.name=`${top?'Roof':'Base'} ${side<0?'left':'right'} perforated side return`;
  returnMesh.rotation.y=side>0?Math.PI/2:-Math.PI/2;
  returnMesh.position.set(side*(W/2-sheet),cy,shellZ);returnMesh.castShadow=true;returnMesh.receiveShadow=true;g.add(returnMesh);
  // Inboard cap fold overlaps the fixed corner and removable side sheet.
  // The outer assembly seam stays visible but has a dark backing.
  const seamTop=top?roofApronBottomY:capH;
  const seamFold=box(g,sheet,9,576,side*(W/2-1.55),seamTop+(top?-2:2),-9,fasciaMaterial,{shadow:false});
  seamFold.name=top?'Roof side seam inner fold':'Base side seam inner fold';
  calloutOccluders.push(seamFold);
  const bankWidth=(slotCount-1)*pitch+2*Math.abs(slant)+width;
  box(g,1.2,capH-6,bankWidth+12,side*(W/2-7),cy,centerZ,ventRecess,{shadow:false});
 }
}
// The ExeGate assembly photo shows four bright folded steel profiles.
// Keep the existing bolt centers and contact planes for the mounted equipment.
const railHeight=18*U,railOutboard=9,railInboard=(rackHoleCenterSpacing-rackOpeningWidth)/2,railReturn=18;
const railMaterial=mat('#92999b',.48,.44);
const railFace=new THREE.Shape(),railSide=new THREE.Shape();
// The inside edge sets the clear opening. Keep the outer bend and cage-nut
// axes in place; the two face strips mirror about their hole rows.
for(const [shape,left,right] of [[railFace,-railInboard,railOutboard],[railSide,-railReturn/2,railReturn/2]]){
 shape.moveTo(left,0);
 shape.lineTo(right,0);
 shape.lineTo(right,railHeight);
 shape.lineTo(left,railHeight);
 shape.closePath();
}
for(let unit=0;unit<18;unit++)for(const offset of rackHoleOffsets){
 const y=unit*U+offset;
 addRectHole(railFace,0,y,9.5,9.5);
 addRectHole(railSide,0,y,7.5,7.5);
}
const railFaceGeometry=new THREE.ExtrudeGeometry(railFace,{depth:rackRailThickness,bevelEnabled:false});
const railSideGeometry=new THREE.ExtrudeGeometry(railSide,{depth:rackRailThickness,bevelEnabled:false});
// The unit stamps occupy the narrow outboard strip alongside the square row.
const railStampWidth=railOutboard-4.75;
const railStampCanvas=document.createElement('canvas');
railStampCanvas.width=32;railStampCanvas.height=4096;
const railStampInk=railStampCanvas.getContext('2d');
railStampInk.fillStyle='#293033';
railStampInk.font='bold 23px Arial';railStampInk.textAlign='center';railStampInk.textBaseline='middle';
for(let unit=1;unit<=18;unit++){
 const y=(18-unit+.5)*railStampCanvas.height/18;
 railStampInk.fillText(String(unit),railStampCanvas.width/2,y,railStampCanvas.width-3);
}
const railStampTexture=new THREE.CanvasTexture(railStampCanvas);
railStampTexture.colorSpace=THREE.SRGBColorSpace;
const railStampMaterial=new THREE.MeshBasicMaterial({map:railStampTexture,transparent:true,alphaTest:.25});
const railStampGeometry=new THREE.PlaneGeometry(railStampWidth,railHeight);
const profiles=new THREE.Group();profiles.name='Mounting profiles';rack.userData.mountingProfiles=profiles;g.add(profiles);
const railReturnCenterZ=faceZ=>faceZ+(faceZ>0?-railReturn/2:railReturn/2-rackRailThickness);
for(const x of [-rackHoleCenterX,rackHoleCenterX])for(const z of [frontRailFaceZ,rearRailFaceZ]){
 const isFront=z>0,side=Math.sign(x);
 const profile=new THREE.Group();
 profile.name=`${isFront?'front':'rear'}-${side<0?'left':'right'}-rack-profile`;
 profile.position.set(x,rackFirstUnitY,z);
 const face=new THREE.Mesh(railFaceGeometry,railMaterial);
 face.name='square-hole mounting face';
 face.scale.x=side;
 face.position.z=-rackRailThickness;
 const flange=new THREE.Mesh(railSideGeometry,railMaterial);
 flange.rotation.y=Math.PI/2;
 flange.position.set(side*railOutboard-(side>0?rackRailThickness:0),0,railReturnCenterZ(z)-z);
 face.receiveShadow=flange.receiveShadow=true;
 const stamps=new THREE.Mesh(railStampGeometry,railStampMaterial);
 stamps.name='Mounting unit marks 1–18';
 stamps.position.set(side*(4.75+railStampWidth/2),railHeight/2,.025);
 profile.add(face,flange,stamps);
 profiles.add(profile);
}
// The ExeGate assembly photo shows upper and lower depth beams in the
// side frames. The brackets bridge those beams to the narrower 19-inch rails.
const frameSupports=new THREE.Group();
frameSupports.name='cabinet-side-frames-and-rail-supports';
g.add(frameSupports);
const beamLength=526,beamHeight=17,beamCenterX=286,railOuterX=rackHoleCenterX+railOutboard;
const beamInnerX=beamCenterX-sheet/2;
const supportCenters=[frontRailFaceZ,rearRailFaceZ].map(railReturnCenterZ);
const beamWebShape=new THREE.Shape();
beamWebShape.moveTo(-beamLength/2,-beamHeight/2);
beamWebShape.lineTo(beamLength/2,-beamHeight/2);
beamWebShape.lineTo(beamLength/2,beamHeight/2);
beamWebShape.lineTo(-beamLength/2,beamHeight/2);
beamWebShape.closePath();
// Spaced rows on the upright web and long slots on its horizontal flange.
// Their dimensions are estimated from the interior photograph.
for(const direction of [-1,1]){
 for(let i=0;i<16;i++)addRoundHole(beamWebShape,direction*(30+i*12.4),0,2.25);
}
for(const z of supportCenters)addHorizontalSlot(beamWebShape,-z,0,profileMountSlotLength,profileMountSlotRadius);
const beamWebGeometry=new THREE.ExtrudeGeometry(beamWebShape,{depth:sheet,bevelEnabled:false,curveSegments:10});
const beamShelfWidth=26,beamShelfShape=new THREE.Shape();
beamShelfShape.moveTo(-beamLength/2,-beamShelfWidth/2);
beamShelfShape.lineTo(beamLength/2,-beamShelfWidth/2);
beamShelfShape.lineTo(beamLength/2,beamShelfWidth/2);
beamShelfShape.lineTo(-beamLength/2,beamShelfWidth/2);beamShelfShape.closePath();
for(const z of [-212,-158,-104,-50,50,104,158,212])addHorizontalSlot(beamShelfShape,z,0,36,3.5);
const beamShelfGeometry=new THREE.ExtrudeGeometry(beamShelfShape,{depth:sheet,bevelEnabled:false,curveSegments:10});
beamShelfGeometry.rotateY(-Math.PI/2);beamShelfGeometry.rotateZ(-Math.PI/2);
const supportScrew=mat('#61696b',.45,.56),supportScrewSlot=mat('#202426',.6,.18);
const railTop=rackFirstUnitY+railHeight;
function addProfileFastener(parent,side,y,z,face,nut){
 const outside=face*side;
 cylinder(parent,profileMountScrewRadius,Math.abs(face-nut)+1.25,side*(face+nut)/2,y,z,supportScrew,'x').name='Rail support screw shank';
 cylinder(parent,3.25,1.1,outside+side*1.1,y,z,supportScrew,'x').name='Rail support screw head';
 const washerX=outside+side*.28;
 cylinder(parent,3.65,.55,washerX,y,z,supportScrew,'x').name='Rail support washer';
 for(const [h,w] of [[2.5,.45],[.45,2.5]])box(parent,.12,h,w,outside+side*1.67,y,z,supportScrewSlot,{shadow:false});
 const nutMesh=new THREE.Mesh(new THREE.CylinderGeometry(3.35,3.35,2.5,6),supportScrew);
 nutMesh.rotation.z=Math.PI/2;
 nutMesh.position.set(side*nut,y,z);nutMesh.name='Rail support retaining nut';parent.add(nutMesh);
}
function makeSupportTab(parent,side,inboardX,mountY,fastenerY,z,name){
 const shape=new THREE.Shape(),low=Math.min(mountY,fastenerY)-3.8,high=Math.max(mountY,fastenerY)+3.8;
 shape.moveTo(-9,low);shape.lineTo(9,low);shape.lineTo(9,high);shape.lineTo(-9,high);shape.closePath();
 addRoundHole(shape,0,fastenerY,2.75);
 const geo=new THREE.ExtrudeGeometry(shape,{depth:sheet,bevelEnabled:false,curveSegments:12});
 geo.rotateY(Math.PI/2);
 const tab=new THREE.Mesh(geo,cabinetFrame);
 tab.name=name;tab.position.set(side*inboardX,0,z);tab.scale.x=side;
 tab.castShadow=tab.receiveShadow=true;parent.add(tab);
}
for(const side of [-1,1]){
 for(const top of [false,true]){
  const y=top?H-capH-beamHeight/2:capH+beamHeight/2;
  const beam=new THREE.Mesh(beamWebGeometry,cabinetFrame);
  beam.rotation.y=Math.PI/2;
  beam.position.set(side*beamCenterX-sheet/2,y,0);
  beam.name='Cabinet beam with slotted rail mounts';
  beam.castShadow=beam.receiveShadow=true;
  frameSupports.add(beam);
  const shelf=new THREE.Mesh(beamShelfGeometry,cabinetFrame);
  shelf.name='Depth beam slotted horizontal flange';
  shelf.position.set(side*beamCenterX,top?H-capH-sheet:capH,0);
  shelf.castShadow=shelf.receiveShadow=true;frameSupports.add(shelf);
  for(const z of supportCenters){
   const mountY=top?railTop+sheet/2:rackFirstUnitY-sheet/2;
   const holeY=top?railTop-U+rackHoleOffsets[2]:rackFirstUnitY+rackHoleOffsets[0];
   const bridgeStart=railOuterX+sheet,bridgeEnd=beamInnerX-sheet;
   box(frameSupports,bridgeEnd-bridgeStart,sheet,18,side*(bridgeStart+bridgeEnd)/2,mountY,z,cabinetFrame).name='Rail support bridge';
   makeSupportTab(frameSupports,side,railOuterX,mountY,holeY,z,'Punched rail-side support tab');
   makeSupportTab(frameSupports,side,beamInnerX-sheet,mountY,y,z,'Punched beam-side support tab');
   addProfileFastener(frameSupports,side,holeY,z,railOuterX+sheet,railOuterX-rackRailThickness-1.25);
   addProfileFastener(frameSupports,side,y,z,beamInnerX+sheet,beamInnerX-sheet-1.25);
  }
 }
}
// Side-panel seam and catch positions reconstructed from the straight side photo.
const sides=new THREE.Group();
rack.userData.sidePanels=[];
g.add(sides);
for(const normal of [-1,1]){
 const sidePiece=new THREE.Group();
 sidePiece.userData.side=normal>0?'right':'left';
 sidePiece.userData.outward=normal;
 sidePiece.userData.releaseButtons=[];
 sidePiece.userData.releaseTongues=[];
 sidePiece.name=`${sidePiece.userData.side}-detachable-side-panel`;
 sides.add(sidePiece);
 rack.userData.sidePanels.push(sidePiece);

 const x=normal*sidePanelCenterX,outer=x+normal*sheet/2,panelZ=-12;
 const panelDepth=470,panelHeight=H-2*capH-3,panelY=H/2;
 // Manufacturer side photo places the two quick-release catches and the
 // round fastener slightly lower than the top edge; these Y values are
 // photo-traced estimates, since the manual does not dimension their centers.
 const catchY=770,catchPositions=[panelZ-205,panelZ+205];
 const lockY=805;
 const seam=mat('#101214',.75,.18);
 const latchBezel=mat('#131517',.7,.12),latchWell=mat('#050607',.86,.05);
 const latchButton=mat('#23272a',.68,.12),lockBody=mat('#141617',.62,.18);

 // Fixed corner returns remain visible with the center panel removed.
 for(const [z,depth] of [[-273,51],[251,54]]){
  calloutOccluders.push(box(g,sheet,panelHeight,depth,x,panelY,z,cabinetSkin));
 }
 // Fixed inward laps back the hairline seams at the two vertical edges.
 for(const z of [-247.5,223.5]){
  const lap=box(g,1.2,panelHeight,8,x-normal*6.15,panelY,z,seam,{shadow:false});
  lap.name='Fixed side panel seam lap';
  calloutOccluders.push(lap);
 }
 for(const z of [-248.35,224.85]){
  const connector=box(g,5.4,panelHeight,1.5,normal*(sidePanelCenterX-3.45),panelY,z,seam,{shadow:false});
  connector.name='Fixed side seam return joining the corner sheet';
 }
 const sideShape=new THREE.Shape();
 sideShape.moveTo(-panelDepth/2,-panelHeight/2);
 sideShape.lineTo(panelDepth/2,-panelHeight/2);
 sideShape.lineTo(panelDepth/2,panelHeight/2);
 sideShape.lineTo(-panelDepth/2,panelHeight/2);
 sideShape.closePath();
 for(const z of catchPositions)addRectHole(sideShape,panelZ-z,catchY-panelY,24,21);
 addRoundHole(sideShape,0,lockY-panelY,11.5);
 const panel=new THREE.Mesh(new THREE.ExtrudeGeometry(sideShape,{depth:sheet,bevelEnabled:false,curveSegments:24}),cabinetSkin);
 panel.rotation.y=Math.PI/2;
 panel.position.set(x-sheet/2,panelY,panelZ);
 panel.castShadow=true;panel.receiveShadow=true;panel.userData.side=true;
 sidePiece.add(panel);
 calloutOccluders.push(panel);
 for(const z of [panelZ-panelDepth/2+1.5,panelZ+panelDepth/2-1.5]){
  box(sidePiece,4,panelHeight,1.2,x-normal*2,panelY,z,seam,{shadow:false});
 }

 // Pressed rims surround the deep finger pockets and opposed release buttons.
 for(const [index,z] of catchPositions.entries()){
  const latch=new THREE.Group();
  latch.name='Recessed side panel release';
  latch.userData.releaseSide=sidePiece.userData.side;
  latch.position.set(outer,catchY,z);
  latch.rotation.y=normal*Math.PI/2;
  sidePiece.add(latch);
  const towardCenter=(index===0?-1:1)*normal;
  const lip=new THREE.Shape();
  const outline=[[-23,-9],[-20,-13],[19,-13],[23,-10],[23,10],[19,13],[-20,13],[-23,9]]
   .map(([u,v])=>new THREE.Vector2(u*towardCenter,v));
  outline.forEach((corner,i)=>{
   const previous=outline[(i+outline.length-1)%outline.length],next=outline[(i+1)%outline.length];
   const entry=previous.clone().sub(corner).setLength(2.2).add(corner);
   const exit=next.clone().sub(corner).setLength(2.2).add(corner);
   if(i===0)lip.moveTo(entry.x,entry.y);
   else lip.lineTo(entry.x,entry.y);
   lip.quadraticCurveTo(corner.x,corner.y,exit.x,exit.y);
  });
  lip.closePath();
  addRectHole(lip,0,0,22,20);
  const rim=new THREE.Mesh(new THREE.ExtrudeGeometry(lip,{depth:1.25,bevelEnabled:true,bevelThickness:.28,bevelSize:.28,bevelSegments:1}),[latchBezel,latchButton]);
  rim.position.z=-.75;latch.add(rim);
  box(latch,24,21,1,0,0,-6.2,latchWell,{shadow:false});
  for(const y of [-10,10])box(latch,23,.8,5.4,0,y,-3.25,latchBezel,{shadow:false});
  const edgeSign=-towardCenter,tongueDepth=-5.05;
  box(latch,.8,20,5.4,-edgeSign*11,0,-3.25,latchBezel,{shadow:false});
  const pocketWall=new THREE.Shape();
  pocketWall.moveTo(.55,-10);pocketWall.lineTo(5.95,-10);pocketWall.lineTo(5.95,10);pocketWall.lineTo(.55,10);pocketWall.closePath();
  addRectHole(pocketWall,-tongueDepth,0,1.65,4.7);
  const wallGeometry=new THREE.ExtrudeGeometry(pocketWall,{depth:.8,bevelEnabled:false});
  wallGeometry.rotateY(Math.PI/2);
  const wall=new THREE.Mesh(wallGeometry,latchBezel);
  wall.name='Panel release pocket with latch passage';
  wall.position.x=edgeSign*11-.4;latch.add(wall);
  // The hidden catch is a restrained reconstruction. Its tongue clears
  // a stationary keeper before the panel can move sideways.
  const tongue=new THREE.Group();
  tongue.name='Retractable side-panel catch tongue';
  tongue.userData.sideCatchTongue=true;
  latch.add(tongue);
  sidePiece.userData.releaseTongues.push({tongue,direction:edgeSign});
  const tongueMetal=mat('#3a4042',.64,.26);
  box(tongue,20.4,4,1.2,edgeSign*20,0,tongueDepth,tongueMetal,{shadow:false}).name='Panel catch slide';
  const keeperShape=new THREE.Shape();
  keeperShape.moveTo(-2.9,-5.9);keeperShape.lineTo(2.9,-5.9);
  keeperShape.lineTo(2.9,5.9);keeperShape.lineTo(-2.9,5.9);keeperShape.closePath();
  addRectHole(keeperShape,0,0,1.8,5.2);
  const keeper=new THREE.Mesh(new THREE.ExtrudeGeometry(keeperShape,{depth:1.3,bevelEnabled:false}),seam);
  keeper.name='Fixed keeper for removable side-panel catch';
  const keeperZ=z-normal*edgeSign*26;
  keeper.position.set(outer+normal*tongueDepth,catchY,keeperZ-.65);
  g.add(keeper);
  const release=new THREE.Group();
  release.name='Side panel release button';
  release.userData.sideButton=true;
  latch.add(release);
  sidePiece.userData.releaseButtons.push(release);
  box(release,6.3,16.2,2.8,towardCenter*7.4,0,-2.5,latchButton,{shadow:false});
  box(release,4.15,16.2,.7,towardCenter*7.4,0,-.89,latchButton,{shadow:false});
  box(latch,7.4,.9,.12,towardCenter*17.4,0,.79,latchWell,{shadow:false});
 }
 // The round central fitting is dark and nearly flush in the side photo.
 cylinder(sidePiece,14.1,1.15,outer+normal*.18,lockY,panelZ,lockBody,'x');
 cylinder(sidePiece,10.1,.8,outer+normal*.83,lockY,panelZ,latchButton,'x');
 const lockSlot=box(sidePiece,.17,5.7,.9,outer+normal*1.24,lockY,panelZ,latchWell,{shadow:false});
 lockSlot.name='Side panel lock slot';
}
// ExeGate EC-WM-18U door, reconstructed against the maker's open-cabinet and
// detached-door photographs. The leaf is inset 20 mm from each cabinet side.
// The front reference has an even black reveal on both sides of the glass.
// Lock and top/bottom pivot details sit on that frame without shifting it.
const door=new THREE.Group();
const leafWidth=560,blackReveal=85,stripeW=5,glassW=leafWidth-2*blackReveal;
const pivotInset=2,pivotX=leafWidth/2-pivotInset,pivotZ=doorPivotZ;
door.name='front-glazed-door';door.position.set(pivotX,0,pivotZ);door.userData.pivotX=pivotX;
door.userData.widthDimensionsMm={cabinet:W,leaf:leafWidth,visibleGlass:glassW,sideInset:(W-leafWidth)/2,edgeToStripe:blackReveal,stripe:stripeW};
rack.userData.door=door;g.add(door);
const doorMetal=new THREE.MeshPhysicalMaterial({color:'#202123',roughness:.82,metalness:.06,specularIntensity:.22});
// The straight catalog view places the leaf between the two cap lips.
const doorH=822,doorMid=H/2,doorY0=doorMid-doorH/2,doorY1=doorMid+doorH/2,doorLockLocalX=-leafWidth+39;
// Closed front elevation, measured between sheet edges at the centreline.
rack.userData.closedDoorFrameMm={
 leafHeight:doorY1-doorY0,
 topSeam:roofApronBottomY-doorY1,
 bottomSeam:doorY0-capH,
 roofApron:roofApronHeight,
 roofHem:roofHemDepth,
 roofSlopeRise,
 roofSlopeRun:roofFrontLipZ-roofDeckFrontZ,
 roofOverhang:roofFrontLipZ-(doorPivotZ+doorFaceZ)
};
// One pressed leaf frame with small mitred outer corners. The 85 mm black
// reveal on each side follows the user's measured door-edge-to-blue-line
// distance; the glazed opening is centred independently of lock and pivots.
const glazingCrossRail=5;
const glassH=doorH-2*glazingCrossRail,glassMidY=doorMid,glassX=-leafWidth/2,glassLeft=glassX-glassW/2,glassRight=glassX+glassW/2;
const leaf=new THREE.Shape();
const leafClip=2.2;
const leafOutline=[[-leafWidth+leafClip,doorY0],[-leafClip,doorY0],[0,doorY0+leafClip],[0,doorY1-leafClip],[-leafClip,doorY1],[-leafWidth+leafClip,doorY1],[-leafWidth,doorY1-leafClip],[-leafWidth,doorY0+leafClip]];
// The black shoulders visible outside the flat stiles are formed in the
// door sheet. Their width and shallow setback are estimated from the photos.
const shoulderWidth=19,shoulderFlat=14,shoulderSetback=1.25;
const faceLeft=-leafWidth+shoulderWidth,faceRight=-shoulderWidth;
leaf.moveTo(faceLeft,doorY0);leaf.lineTo(faceRight,doorY0);
leaf.lineTo(faceRight,doorY1);leaf.lineTo(faceLeft,doorY1);leaf.closePath();
const windowCut=new THREE.Path();
[[glassLeft,glassMidY-glassH/2],[glassLeft,glassMidY+glassH/2],[glassRight,glassMidY+glassH/2],[glassRight,glassMidY-glassH/2]].forEach(([x,y],i)=>i?windowCut.lineTo(x,y):windowCut.moveTo(x,y));windowCut.closePath();leaf.holes.push(windowCut);
addRoundHole(leaf,doorLockLocalX,doorMid,7.8);
const doorEdge=new THREE.MeshPhysicalMaterial({color:'#17191b',roughness:.84,metalness:.04,specularIntensity:.14});
const doorEdgeBevel=.45,leafFront=doorFaceZ,leafBack=doorRearZ;
const leafGeometry=new THREE.ExtrudeGeometry(leaf,{
 depth:sheet,bevelEnabled:false,curveSegments:12
});
const leafMesh=new THREE.Mesh(leafGeometry,[doorMetal,doorEdge]);
leafMesh.position.z=leafFront-sheet;
leafMesh.name='Pressed steel front door face';
leafMesh.castShadow=true;leafMesh.receiveShadow=true;door.add(leafMesh);
calloutOccluders.push(leafMesh);
const doorShoulders=[];
for(const side of [-1,1]){
 const edgeX=side<0?-leafWidth:0;
 const section=new THREE.Shape();
 const profile=[
  [0,leafFront-shoulderSetback-sheet],[shoulderFlat,leafFront-shoulderSetback-sheet],
  [shoulderWidth,leafFront-sheet],[shoulderWidth,leafFront],
  [shoulderFlat,leafFront-shoulderSetback],[0,leafFront-shoulderSetback]
 ];
 profile.forEach(([inset,z],i)=>{
  const x=edgeX-side*inset;
  if(i===0)section.moveTo(x,z);else section.lineTo(x,z);
 });
 section.closePath();
 const geometry=new THREE.ExtrudeGeometry(section,{depth:doorH,bevelEnabled:false});
 geometry.rotateX(Math.PI/2);
 const vertices=geometry.attributes.position;
 for(let i=0;i<vertices.count;i++){
  const trim=Math.max(0,leafClip-Math.abs(vertices.getX(i)-edgeX));
  vertices.setY(i,vertices.getY(i)+(vertices.getY(i)>-doorH/2?-trim:trim));
 }
 geometry.computeVertexNormals();
 const shoulder=new THREE.Mesh(geometry,[doorEdge,doorMetal]);
 shoulder.position.y=doorY1;
 shoulder.name=side<0?'Formed left door shoulder':'Formed right door shoulder';
 shoulder.castShadow=true;shoulder.receiveShadow=true;
 door.add(shoulder);doorShoulders.push(shoulder);calloutOccluders.push(shoulder);
}
// The corner mitres remain intact on either side of the pin channel.
// The middle section is trimmed back into the stile to clear both pin ends.
const pinChannelHalfDepth=1.9,pinChannelLength=8;
const foldedFaceBack=leafFront-sheet+.2;
const endRailNotchX=-pivotInset-pinChannelHalfDepth;
const returnOpeningX=-leafWidth+sheet,returnInnerEdge=-sheet;
const stemChannelEdge=-pivotInset+.95,stemChannelStart=doorY1-49;
const leverChannelEdge=-pivotInset+1.2,leverChannelLow=doorY1-48.8,leverChannelHigh=doorY1-43.4;
const trimmedReturn=[
 [-leafWidth+leafClip,doorY0],[endRailNotchX,doorY0],
 [endRailNotchX,doorY0+sheet],[returnOpeningX,doorY0+sheet],
 [returnOpeningX,doorY1-sheet],[endRailNotchX,doorY1-sheet],
 [endRailNotchX,doorY1],...leafOutline.slice(5)
];
const leverChannel=[
 [leverChannelEdge,leverChannelHigh],
 [leverChannelEdge,leverChannelLow]
];
const hingeReturn=[
 [returnInnerEdge,doorY0+pinChannelLength],[0,doorY0+pinChannelLength],
 [0,doorY1-pinChannelLength],[stemChannelEdge,doorY1-pinChannelLength],
 [stemChannelEdge,leverChannelHigh],...leverChannel,[stemChannelEdge,leverChannelLow],
 [stemChannelEdge,stemChannelStart],[returnInnerEdge,stemChannelStart]
];
for(const [outline,z0,z1,name] of [
 [leafOutline,leafBack,-pinChannelHalfDepth,'Rear section of folded door perimeter'],
 [leafOutline,pinChannelHalfDepth,foldedFaceBack,'Front section of folded door perimeter'],
 [trimmedReturn,-pinChannelHalfDepth,pinChannelHalfDepth,'Middle section of folded door perimeter'],
 [hingeReturn,-pinChannelHalfDepth,pinChannelHalfDepth,'Middle hinge stile between pin channels']
]){
 const shape=new THREE.Shape();
 outline.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));
 shape.closePath();
 if(z0===leafBack){
  const opening=new THREE.Path();
  const points=[
   [returnOpeningX,doorY0+sheet],[returnOpeningX,doorY1-sheet],
   [returnInnerEdge,doorY1-sheet],[returnInnerEdge,leverChannelHigh],
   ...leverChannel,[returnInnerEdge,leverChannelLow],[returnInnerEdge,doorY0+sheet]
  ];
  points.forEach(([x,y],i)=>i?opening.lineTo(x,y):opening.moveTo(x,y));
  opening.closePath();shape.holes.push(opening);
 }else if(outline===leafOutline)addRectHole(shape,glassX,doorMid,leafWidth-2*sheet,doorH-2*sheet);
 const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:z1-z0,bevelEnabled:false}),[doorEdge,doorMetal]);
 mesh.position.z=z0;mesh.name=name;
 mesh.castShadow=true;mesh.receiveShadow=true;door.add(mesh);
 calloutOccluders.push(mesh);
}
// The glass and printed lines sit inside the metal face, with a concealed seat.
const glassSeat=leafFront-sheet+.25-2.6;
const glassFront=leafFront-.45,glassThickness=glassFront-glassSeat,glassOverlap=.65;
const doorGlass=box(door,glassW+2*glassOverlap,glassH+2*glassOverlap,glassThickness,glassX,glassMidY,glassFront-glassThickness/2,glassmat,{shadow:false});
doorGlass.name='glass';
const glazingHardware=[doorGlass];
// The cyan 5 mm lines start flush at the glass edges. The centered glass
// opening leaves the user-specified 85 mm black metal margin from each outer
// edge of the door leaf to the nearest blue line. Both lines mirror with the
// reversible leaf and remain independent of callout leaders.
const glassStripeMat=new THREE.MeshBasicMaterial({color:'#42abc5',toneMapped:false});
for(const [side,x] of [['left',glassLeft+stripeW/2],['right',glassRight-stripeW/2]]){
 const stripe=new THREE.Mesh(new THREE.PlaneGeometry(stripeW,glassH),glassStripeMat);
 stripe.position.set(x,glassMidY,glassFront+.025);
 stripe.name=`glass cyan edge line ${side}`;stripe.userData.glassDetail=true;door.add(stripe);
}
const gasket=mat('#090b0c',.86,.04);
// Set the continuous glazing seal behind the opening and printed strips.
const gasketShape=new THREE.Shape();
for(const [index,[x,y]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){
 const gx=glassX+x*(glassW/2+2),gy=glassMidY+y*(glassH/2+2);
 if(index===0)gasketShape.moveTo(gx,gy);else gasketShape.lineTo(gx,gy);
}
gasketShape.closePath();
addRectHole(gasketShape,glassX,glassMidY,glassW,glassH);
const glazingSeal=new THREE.Mesh(new THREE.ExtrudeGeometry(gasketShape,{depth:1.1,bevelEnabled:false}),gasket);
glazingSeal.position.z=glassSeat-1.1;
glazingSeal.name='Continuous rear glazing seal';
door.add(glazingSeal);
for(const sign of [-1,1]){
 const retainerZ=glassSeat-1.85;
 const retainer=box(door,4,glassH+2,1.5,glassX+sign*(glassW/2+1.9),glassMidY,retainerZ,doorEdge,{shadow:false});
 retainer.name='Inner vertical glass retainer';
 glazingHardware.push(retainer);
 const crossRetainer=box(door,glassW+4,3,1.5,glassX,glassMidY+sign*(glassH/2+1.35),retainerZ,doorEdge,{shadow:false});
 crossRetainer.name='Inner horizontal glass retainer';
 glazingHardware.push(crossRetainer);
}
// Captive pins run on the same axis as the door rotation. Their ends
// terminate below the outer faces of the fixed receiver plates.
const hingeDark=mat('#292d2f',.48,.55);
const pivotPin=mat('#3a4041',.66,.44);
const receiverDepth=1.5;
const upperPinAssembly=new THREE.Group();
upperPinAssembly.name='Upper sliding door pin assembly';
door.userData.upperPinAssembly=upperPinAssembly;
door.userData.lowerPivotY=doorY0;
door.userData.upperPivotY=doorY1;
door.userData.pivotZ=pivotZ;
door.add(upperPinAssembly);
for(const part of door.children)if(part!==upperPinAssembly)part.position.x+=pivotInset;
// Clearances refer to the installed leaf at its closed, centred datum.
// Use the full face bounding box as a conservative bound around the opening.
door.userData.closedCableBounds=[leafMesh,...doorShoulders,...glazingHardware].map(mesh=>meshBoundsInParent(mesh).translate(door.position));
const closedFrontSurfaces=glazingHardware.map(mesh=>({
 label:mesh===doorGlass?'стекло':'внутренний прижим стекла',
 bounds:meshBoundsInParent(mesh).translate(door.position)
}));
// Sample the solid frame strips independently of the open glass cutout.
const addDoorSurface=(label,x0,x1,y0,y1,z0,z1)=>closedFrontSurfaces.push({
 label,bounds:new THREE.Box3(new THREE.Vector3(x0,y0,pivotZ+z0),new THREE.Vector3(x1,y1,pivotZ+z1))
});
for(const side of [-1,1]){
 const edge=[side*glassW/2,side*leafWidth/2].sort((a,b)=>a-b);
 addDoorSurface('чёрная боковая рамка',...edge,doorY0,doorY1,leafFront-sheet,leafFront);
 const returnEdge=[side*(leafWidth/2-sheet),side*leafWidth/2].sort((a,b)=>a-b);
 addDoorSurface('отгиб створки',...returnEdge,doorY0,doorY1,leafBack,foldedFaceBack);
}
for(const top of [false,true]){
 const y=top?doorY1-glazingCrossRail:doorY0;
 addDoorSurface('поперечина рамки',-glassW/2,glassW/2,y,y+glazingCrossRail,leafFront-sheet,leafFront);
 const foldY=top?doorY1-sheet:doorY0;
 addDoorSurface('торцевой отгиб створки',-leafWidth/2,leafWidth/2,foldY,foldY+sheet,leafBack,foldedFaceBack);
}
door.userData.closedFrontSurfaces=closedFrontSurfaces;
for(const [edgeY,sign] of [[doorY0,-1],[doorY1,1]]){
 const pin=cylinder(sign>0?upperPinAssembly:door,1.6,sign>0?3.6:7.6,0,edgeY+(sign>0?0:2),0,pivotPin,'y');
 pin.name=sign>0?'Upper captive door pin':'Lower captive door pin';
 const guideShape=new THREE.Shape();
 guideShape.moveTo(-3.0,-2.6);guideShape.lineTo(1.95,-2.6);
 guideShape.lineTo(1.95,2.6);guideShape.lineTo(-3.0,2.6);guideShape.closePath();
 addRoundHole(guideShape,0,0,1.78);
 const guideGeometry=new THREE.ExtrudeGeometry(guideShape,{depth:1.7,bevelEnabled:false,curveSegments:20});
 guideGeometry.rotateX(-Math.PI/2);
 const guide=new THREE.Mesh(guideGeometry,doorEdge);
 guide.position.y=edgeY+(sign>0?-4.1:2.4);
 guide.name=sign>0?'Recessed upper pivot guide with through bore':'Recessed lower pivot guide with through bore';
 door.add(guide);
 for(const side of [-1,1]){
  const receiver=new THREE.Shape();
   receiver.moveTo(-3,-6.5);receiver.lineTo(3,-6.5);
   receiver.lineTo(3,6.5);receiver.lineTo(-3,6.5);receiver.closePath();
   const plateX=side*pivotX,plateZ=pivotZ-4;
   addRoundHole(receiver,0,plateZ-pivotZ,1.9);
  const geometry=new THREE.ExtrudeGeometry(receiver,{depth:receiverDepth,bevelEnabled:false,curveSegments:16});
  geometry.rotateX(-Math.PI/2);
  const plate=new THREE.Mesh(geometry,doorEdge);
  plate.name=sign>0?'upper-door-pin-receiver':'lower-door-pin-receiver';
  plate.position.set(plateX,edgeY+(sign>0?.4:-receiverDepth-.4),plateZ);
  g.add(plate);
  // The short fixed seat joins the recessed receiver to the cap behind it.
   const seat=box(g,8,2.7,12,plateX,edgeY+sign*2.4,275.5,doorEdge,{shadow:false});
  seat.name='Concealed door-pin receiver seat';
 }
}
// The detached-door photo shows a small blue pull tab on the inside of
// the upper pivot stile. Its offset and size are estimated from that photo.
const releaseY=doorY1-45;
const releaseStem=cylinder(upperPinAssembly,.85,43.5,0,doorY1-23.25,0,pivotPin,'y');
releaseStem.name='Upper door pin extension';
// The two rear edge returns are visible as narrow dark strips on the open
// leaf. The upper lever passes through a slot in the hinge-side return.
for(const pivotSide of [true,false]){
 const edgeX=pivotSide?0:-leafWidth+2*pivotInset;
 const x0=edgeX+(pivotSide?-10:-1.8),x1=edgeX+(pivotSide?1.8:10);
 const y0=doorY0+1.8,y1=doorY1-1.8;
 const returnShape=new THREE.Shape();
 returnShape.moveTo(x0,y0);returnShape.lineTo(x1,y0);returnShape.lineTo(x1,y1);returnShape.lineTo(x0,y1);returnShape.closePath();
 for(const edgeY of [doorY0,doorY1]){
  const direction=edgeY===doorY0?1:-1;
  for(const offset of [11,22])addRoundHole(returnShape,edgeX+(pivotSide?-4.5:4.5),edgeY+direction*offset,1.45);
 }
 if(pivotSide){
  const slot=new THREE.Path();
  slot.absarc(0,releaseY+4,1.48,0,Math.PI,false);
  slot.absarc(0,releaseY-4,1.48,Math.PI,2*Math.PI,false);
  slot.closePath();returnShape.holes.push(slot);
 }
 const returnMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(returnShape,{depth:1.2,bevelEnabled:false,curveSegments:8}),doorEdge);
 returnMesh.position.z=-5.15;
 returnMesh.name=pivotSide?'Inner hinge-stile return with pin lever slot':'Inner latch-stile return';
 door.add(returnMesh);
}
box(upperPinAssembly,2.2,2.2,6.8,0,releaseY,-3.3,pivotPin,{shadow:false}).name='Upper pin release lever return';
const leverCenterZ=-6.85;
const releaseArm=box(upperPinAssembly,8.5,2.2,2.2,-5,releaseY,leverCenterZ,pivotPin,{shadow:false});
releaseArm.name='Upper pin release lever';
const releaseGrip=box(upperPinAssembly,9,4.4,3.2,-13,releaseY,leverCenterZ,mat('#276b9c',.76,.02),{shadow:false});
releaseGrip.name='Blue upper pin release grip';
// Folded black front jamb returns meet the closed leaf edge and the side sheets,
// hiding the sight-line gap without obstructing the top/bottom pin swing.
const doorJambFinish=mat('#111214',.86,.06);
const doorSweepClearance=.8;
function punchedJamb(side,left,right,z,holesX,axisYs,name){
 const [x1,x2]=side===1?[left,right]:[-right,-left];
 const profile=new THREE.Shape();
 profile.moveTo(x1,doorY0);profile.lineTo(x2,doorY0);
 profile.lineTo(x2,doorY1);profile.lineTo(x1,doorY1);profile.closePath();
 for(const y of axisYs)addRoundHole(profile,side*holesX,y,2.5);
 const face=new THREE.Mesh(new THREE.ExtrudeGeometry(profile,{depth:1.2,bevelEnabled:false,curveSegments:12}),doorJambFinish);
 face.position.z=z-1.2;
 face.name=name;
 g.add(face);
 return face;
}
for(const side of [-1,1]){
 const jambInnerX=281.2,jambFrontZ=281.5-doorSweepClearance;
 const jamb=punchedJamb(side,jambInnerX,W/2,jambFrontZ,286,[112,451,789],'Fixed front door jamb punched face');
 calloutOccluders.push(jamb);
 box(g,sheet,doorH,18.8,side*(W/2-sheet/2),doorMid,jambFrontZ-10.6,doorJambFinish,{shadow:false}).name='Fixed jamb side fold';
 // The deeper overlapping stop masks the clearance from an oblique view.
 const lapWidth=26,lapOutside=leafWidth/2+2.3;
 const jambLap=punchedJamb(side,lapOutside-lapWidth,lapOutside,272.6,259.5,[112,442,789],'Recessed front door jamb punched overlap');
 calloutOccluders.push(jambLap);
 const keeperFinish=mat('#303336',.72,.22);
 const keeperShape=new THREE.Shape();
 const keeperProfile=[[254.5,277.35],[265.2,277.35],[265.2,271.8],[268.8,271.8],[268.8,278.55],[254.5,278.55]];
 keeperProfile.forEach(([x,z],i)=>i?keeperShape.lineTo(side*(x-267),275-z):keeperShape.moveTo(side*(x-267),275-z));
 keeperShape.closePath();
 const keeperGeometry=new THREE.ExtrudeGeometry(keeperShape,{depth:12,bevelEnabled:false});
 keeperGeometry.rotateX(-Math.PI/2);
 const keeper=new THREE.Mesh(keeperGeometry,keeperFinish);
 keeper.position.set(side*267,doorMid-6,275);
 keeper.name='Folded door cam keeper anchored to jamb';
 g.add(keeper);
}

// A recessed receiver rail backs the head seam without entering the door sweep.
const doorStop=mat('#0b0d0e',.83,.07);
const headStop=box(g,leafWidth+4,12,1.2,0,roofApronBottomY-1.8,280.55-doorSweepClearance,doorStop,{shadow:false});
headStop.name='Recessed upper door stop';
calloutOccluders.push(headStop);
box(g,leafWidth,19,1.2,0,capH-3,276.8,doorStop,{shadow:false});
for(const x of [-284.5,284.5]){
 // Dark lap behind the hinge-side seam, outside the rotating leaf's plane.
  box(g,27,9,1.2,x,doorY1+2.2,doorPivotZ-10.2,doorStop,{shadow:false});
 // The short return closes the end of the seam behind the fixed corner,
 // even when the adjacent removable side panel is off.
 const cornerReturn=box(g,sheet,11,19,Math.sign(x)*298.4,roofApronBottomY-1.5,roofFrontLipZ-9.5,roofFinish,{shadow:false});
 cornerReturn.name='Roof front corner seam backing';
 const underCap=box(g,21.4,1.2,25,Math.sign(x)*288.6,roofApronBottomY-.8,roofFrontLipZ-13.3,doorStop,{shadow:false});
 underCap.name='Recessed roof corner flange';
}
const brandCanvas=document.createElement('canvas');brandCanvas.width=512;brandCanvas.height=96;
const brandCtx=brandCanvas.getContext('2d');
brandCtx.fillStyle='#f0f2f2';brandCtx.font='bold 74px Arial';brandCtx.fillText('ExeGate',4,73);
brandCtx.fillRect(317,13,126,70);brandCtx.fillStyle='#17191b';brandCtx.font='bold 63px Arial';brandCtx.fillText('DG',328,72);
const brandTexture=new THREE.CanvasTexture(brandCanvas);brandTexture.colorSpace=THREE.SRGBColorSpace;
const brand=new THREE.Mesh(new THREE.PlaneGeometry(73,13.7),new THREE.MeshBasicMaterial({map:brandTexture,transparent:true,depthWrite:false}));
brand.name='ExeGate DG base marking';brand.position.set(-250,27.5,roofFrontLipZ+.04);g.add(brand);
// The inserted key holds a split ring. The spare hangs from that ring
// with its blade down, following the photographed assembly.
const lockX=doorLockLocalX+pivotInset,lockFaceZ=9.2;
const lockChrome=mat('#aeb4b5',.29,.65),keySteel=mat('#a3a5a4',.38,.72);
const keyGrip=coated('#141516',.7,.05),keyGripInset=mat('#222324',.79,.06);
const lock=new THREE.Group();
lock.name='Front door lock and keys';lock.userData.opensDoor=true;
lock.position.set(lockX,doorMid,0);door.add(lock);
const lockBezel=new THREE.Shape();
lockBezel.absarc(0,0,11.65,0,Math.PI*2,false);
addRoundHole(lockBezel,0,0,7.65);
const bezel=new THREE.Mesh(new THREE.ExtrudeGeometry(lockBezel,{
 depth:1.6,bevelEnabled:true,bevelThickness:.32,bevelSize:.3,bevelSegments:2,curveSegments:24
}),lockChrome);
bezel.position.z=7.25;lock.add(bezel);
const lockSeat=new THREE.Shape();
lockSeat.absarc(0,0,11.7,0,Math.PI*2,false);addRoundHole(lockSeat,0,0,7.7);
const seat=new THREE.Mesh(new THREE.ExtrudeGeometry(lockSeat,{depth:1.8,bevelEnabled:false,curveSegments:24}),hingeDark);
seat.position.z=5.5;lock.add(seat);
const barrel=new THREE.Shape();barrel.absarc(0,0,7.7,0,Math.PI*2,false);
const rotorBoreRadius=5.3,rotorCoreRadius=5.16;
addRoundHole(barrel,0,0,rotorBoreRadius);
const innerLock=new THREE.Mesh(new THREE.ExtrudeGeometry(barrel,{depth:18.1,bevelEnabled:false,curveSegments:24}),hingeDark);
innerLock.position.z=-9.7;lock.add(innerLock);
innerLock.name='Stationary lock sleeve with cylindrical bore';
const lockNut=new THREE.Shape();
for(let i=0;i<6;i++){
 const angle=i*Math.PI/3;
 const x=9.5*Math.cos(angle),y=9.5*Math.sin(angle);
 if(i)lockNut.lineTo(x,y);else lockNut.moveTo(x,y);
}
lockNut.closePath();addRoundHole(lockNut,0,0,8.0);
const washerShape=new THREE.Shape();
washerShape.absarc(0,0,9.9,0,Math.PI*2,false);
addRoundHole(washerShape,0,0,7.75);
const washerThickness=.55,washerBack=leafFront-sheet-washerThickness;
const lockWasher=new THREE.Mesh(new THREE.ExtrudeGeometry(washerShape,{
 depth:washerThickness,bevelEnabled:false,curveSegments:24
}),keySteel);
lockWasher.position.z=washerBack;
lockWasher.name='Door lock backing washer against steel';
lock.add(lockWasher);
const nutDepth=2.25,nutBevel=.24;
const nut=new THREE.Mesh(new THREE.ExtrudeGeometry(lockNut,{
 depth:nutDepth,bevelEnabled:true,bevelSize:nutBevel,bevelThickness:nutBevel,bevelSegments:1
}),keySteel);
nut.position.z=washerBack-nutDepth-nutBevel;nut.name='Hexagonal rear lock nut';lock.add(nut);
const camShape=new THREE.Shape();
camShape.moveTo(-4.2,14);camShape.quadraticCurveTo(-4.2,18.5,0,18.5);
camShape.quadraticCurveTo(4.2,18.5,4.2,14);camShape.lineTo(3.7,-2.6);
camShape.quadraticCurveTo(0,-5.2,-3.7,-2.6);camShape.closePath();
const lockCam=new THREE.Mesh(new THREE.ExtrudeGeometry(camShape,{depth:1.5,bevelEnabled:true,bevelSize:.2,bevelThickness:.2,bevelSegments:1}),keySteel);
lockCam.position.z=-11.6;lockCam.name='Rounded inner lock cam';lock.add(lockCam);
const closedCamMatrix=new THREE.Matrix4().makeRotationZ(Math.PI/2);
closedCamMatrix.setPosition(pivotX+lockX,doorMid,pivotZ+lockCam.position.z);
lockCam.geometry.computeBoundingBox();
door.userData.closedCamBounds=lockCam.geometry.boundingBox.clone().applyMatrix4(closedCamMatrix);
cylinder(lock,2,.55,0,0,-11.98,lockChrome,'z');
const rotorFace=new THREE.Shape();
rotorFace.absarc(0,0,7.35,0,Math.PI*2,false);
const keywayWidth=5.2,keywayHeight=1.85,rotorFaceZ=lockFaceZ-.65;
addRectHole(rotorFace,0,0,keywayWidth,keywayHeight);
const rotor=new THREE.Group();
rotor.name='Door key cylinder rotor';
const rotorCap=new THREE.Mesh(new THREE.ExtrudeGeometry(rotorFace,{
 depth:.52,bevelEnabled:true,bevelThickness:.09,bevelOffset:-.08,
 bevelSize:.08,bevelSegments:2,curveSegments:24
}),lockChrome);
rotorCap.name='Chamfered lock rotor face';
rotorCap.position.z=rotorFaceZ+.09;
rotor.add(rotorCap);
// The keyway belongs to the moving core, so the inserted blade follows
// the keyway all the way through the lock while the outer sleeve stays still.
const rotorCore=new THREE.Shape();
rotorCore.absarc(0,0,rotorCoreRadius,0,Math.PI*2,false);
addRectHole(rotorCore,0,0,keywayWidth,keywayHeight);
const rotorCoreZ=-10.24;
const core=new THREE.Mesh(new THREE.ExtrudeGeometry(rotorCore,{
 depth:rotorFaceZ-rotorCoreZ,bevelEnabled:false,curveSegments:24
}),hingeDark);
core.position.z=rotorCoreZ;
core.name='Rotating lock core with continuous keyway';
rotor.add(core);
lock.add(rotor);
const keyEye=new THREE.Vector3(-3.1,3.5,0);
const insertedKeySeat=1.4;
function lockKey(inserted=false){
 const key=new THREE.Group();
 const grip=new THREE.Shape();
 grip.moveTo(-3.5,-8.7);grip.lineTo(3.5,-8.7);grip.quadraticCurveTo(6.5,-6.3,6.6,-1.5);
 grip.lineTo(6.6,5.8);grip.quadraticCurveTo(6.6,8.2,4.4,8.2);grip.lineTo(-4.9,8.2);
 grip.quadraticCurveTo(-7.2,8.2,-7.2,5.9);grip.lineTo(-7.2,-2.5);
 grip.quadraticCurveTo(-7.2,-6.1,-3.5,-8.7);grip.closePath();
 addRoundHole(grip,keyEye.x,keyEye.y,2.65);
 const handle=new THREE.Mesh(new THREE.ExtrudeGeometry(grip,{depth:2.7,bevelEnabled:true,bevelSize:.3,bevelThickness:.3,bevelSegments:2,curveSegments:14}),keyGrip);
 handle.position.z=-1.35;handle.name='Moulded key grip';key.add(handle);
 for(const z of [-1.66,1.66])for(const y of [-5.4,-3.8,-2.2])box(key,6.5,.3,.09,.35,y,z,keyGripInset,{shadow:false});
 const blade=new THREE.Shape();
 const perimeter=[[-2.3,-8],[2.3,-8],[2.3,-26.8],[1.1,-29.8],[-1.1,-29.8],[-2.3,-27.4],
  [-1.4,-24.2],[-2.3,-22.5],[-1.1,-19.2],[-2.3,-17.1],[-1.5,-14.2],[-2.3,-12.1]];
 perimeter.forEach(([x,y],i)=>{
  const edge=inserted?y+insertedKeySeat*(-y-8)/21.8:y;
  if(i===0)blade.moveTo(x,edge);else blade.lineTo(x,edge);
 });
 blade.closePath();
 const metal=new THREE.Mesh(new THREE.ExtrudeGeometry(blade,{depth:1.25,bevelEnabled:false}),keySteel);
 metal.position.z=-.625;metal.name='Metal key blade';key.add(metal);
 return key;
}
const insertedKey=lockKey(true);
insertedKey.name='Inserted key';
insertedKey.position.z=lockFaceZ+10.8-insertedKeySeat;
insertedKey.rotation.x=Math.PI/2;
lock.add(insertedKey);
const ringRadius=9.5,ringTurns=1.84,ringPitch=1.02,keyRing=new THREE.Group();
keyRing.name='Split key ring';
keyRing.rotation.set(.11,-.24,0);
const ringWirePoint=angle=>new THREE.Vector3(
 ringRadius*Math.cos(angle),ringRadius*Math.sin(angle),(angle/(2*Math.PI)-ringTurns/2)*ringPitch
);
const ringPoint=angle=>ringWirePoint(angle).applyEuler(keyRing.rotation);
const insertedRingAngle=Math.PI*.24,spareRingAngle=Math.PI*1.47;
keyRing.position.copy(keyEye.clone().applyEuler(insertedKey.rotation).add(insertedKey.position)).sub(ringPoint(insertedRingAngle));
const ringWire=new THREE.Curve();
ringWire.getPoint=t=>ringWirePoint(t*Math.PI*2*ringTurns);
const wire=new THREE.Mesh(new THREE.TubeGeometry(ringWire,144,.44,8,false),keySteel);
wire.name='Continuous doubled split-ring wire';keyRing.add(wire);
lock.add(keyRing);
const spareKey=lockKey();
spareKey.name='Spare key';
spareKey.rotation.set(.06,1.31,-.035);
spareKey.position.copy(keyRing.position).add(ringPoint(spareRingAngle)).sub(keyEye.clone().applyEuler(spareKey.rotation));
lock.add(spareKey);
// The photographed open leaf has its cam pointing up. The quarter turn moves
// it under the opposite jamb keeper when closed. The ring remains pendulous.
const lockAxis=new THREE.Vector3(0,0,1);
const keyRest=insertedKey.quaternion.clone();
const ringOffset=ringPoint(insertedRingAngle);
const spareOffset=spareKey.position.clone().sub(keyRing.position);
door.userData.lockPose=angle=>{
 const camRotation=new THREE.Quaternion().setFromAxisAngle(lockAxis,angle);
 const keyRotation=new THREE.Quaternion().setFromAxisAngle(lockAxis,angle-Math.PI/2);
 const insertedRotation=keyRotation.clone().multiply(keyRest);
 const ringPosition=keyEye.clone().applyQuaternion(insertedRotation).add(insertedKey.position).sub(ringOffset);
 return new Map([
  [lockCam,{quaternion:camRotation}],
  [rotor,{quaternion:keyRotation}],
  [insertedKey,{quaternion:insertedRotation}],
  [keyRing,{position:ringPosition}],
  [spareKey,{position:ringPosition.clone().add(spareOffset)}]
 ]);
};
// Flat wall-mount cabinet base; no floor-standing feet.
return g}
const cabinet=createCabinet();rack.add(cabinet);
// Provisional internal horizontal PDU above the UPS on the lower rear rails.
// The user confirmed eight outlets and this placement; make/model and envelope
// remain unspecified, so the body size and outlet style are still generic.
function createInternalPDU(){
 const pdu=new THREE.Group();pdu.name='internal-8-outlet-PDU';pdu.userData.id='pdu8';rack.add(pdu);
 const shell=coated('#151819',.71,.15),face=coated('#202426',.73,.12);
 const socketMat=new THREE.MeshPhysicalMaterial({color:'#171a1b',roughness:.79,metalness:.02,specularIntensity:.22,side:THREE.DoubleSide});
 const socketFloorMat=mat('#111314',.82,0);
 const ground=mat('#b9bdbb',.42,.62),pinWell=mat('#050607',.95,0);
 const fastener=mat('#c2c9ca',.22,.88),washer=mat('#202426',.52,.12);
 const pz=-235,bodyH=44,bodyD=34,length=430,centerY=uY(3),faceZ=pz+bodyD/2+.7;
 const endWallThickness=1.4,caseScrewYs=[-10,10],caseScrewZ=rearRailFaceZ-4;
 const piercedEndSheet=(depth,height,thickness,holeZ)=>{
  const outline=new THREE.Shape(),w=depth/2,h=height/2;
  outline.moveTo(-w,-h);outline.lineTo(w,-h);
  outline.lineTo(w,h);outline.lineTo(-w,h);outline.closePath();
  for(const y of caseScrewYs)addRoundHole(outline,-holeZ,y,1.7);
  const geometry=new THREE.ExtrudeGeometry(outline,{depth:thickness,curveSegments:12,bevelEnabled:false});
  geometry.rotateY(Math.PI/2);
  return geometry;
 };
 // Form a hollow case so the socket wells remain visible through the panel.
 box(pdu,length,bodyH,1.5,0,centerY,pz-bodyD/2+.75,shell);
 const endWallGeometry=piercedEndSheet(bodyD,bodyH-2.8,endWallThickness,caseScrewZ-pz);
 for(const side of [-1,1]){
  box(pdu,length,1.4,bodyD,0,centerY+side*(bodyH/2-.7),pz,shell);
  const wall=new THREE.Mesh(endWallGeometry,shell);
  wall.name='PDU pierced case end wall';
  wall.position.set(side*(length/2-endWallThickness),centerY,pz);
  wall.scale.x=side;
  wall.castShadow=wall.receiveShadow=true;
  pdu.add(wall);
 }
 const panelShape=new THREE.Shape();
 panelShape.moveTo(-length/2,-bodyH/2);
 panelShape.lineTo(length/2,-bodyH/2);
 panelShape.lineTo(length/2,bodyH/2);
 panelShape.lineTo(-length/2,bodyH/2);
 panelShape.closePath();
 const socketCenters=Array.from({length:8},(_,i)=>(i-3.5)*49.5);
 for(const x of socketCenters)addRoundHole(panelShape,x,0,19);
 const panel=new THREE.Mesh(new THREE.ExtrudeGeometry(panelShape,{depth:1.4,curveSegments:24,bevelEnabled:false}),face);
 panel.position.set(0,centerY,faceZ-1.4);
 pdu.add(panel);

 const cupProfile=[[16.5,-13],[17.6,-10.4],[17.6,-1],[18.3,.35],[18.95,.35],[18.95,-1.4]];
 const cupGeometry=new THREE.LatheGeometry(cupProfile.map(([r,z])=>new THREE.Vector2(r,z)),48);
 const floorShape=new THREE.Shape();
 floorShape.absarc(0,0,16.55,0,Math.PI*2,false);
 for(const x of [-9.5,9.5])addRoundHole(floorShape,x,0,2.5);
 const floorGeometry=new THREE.ExtrudeGeometry(floorShape,{depth:2.2,curveSegments:24,bevelEnabled:false});
 // A folded spring contact follows the wall and rises into the plug recess.
 const clipShape=new THREE.Shape();
 clipShape.moveTo(11.5,17.5);
 clipShape.lineTo(8,15.95);
 clipShape.quadraticCurveTo(6.2,15.3,4.8,16);
 clipShape.lineTo(2.7,17.55);
 clipShape.lineTo(3.4,17.95);
 clipShape.lineTo(5.2,16.55);
 clipShape.quadraticCurveTo(6.5,16,7.7,16.5);
 clipShape.lineTo(11.5,18.1);
 clipShape.closePath();
 const contactGeometry=new THREE.ExtrudeGeometry(clipShape,{depth:4.4,curveSegments:8,bevelEnabled:false});
 contactGeometry.translate(0,0,-2.2);
 contactGeometry.rotateY(Math.PI/2);
 const keyShape=new THREE.Shape();
 keyShape.moveTo(14.3,2.2);keyShape.lineTo(17.65,2.2);
 keyShape.lineTo(16.18,7.05);keyShape.lineTo(14.3,5.9);keyShape.closePath();
 const keyGeometry=new THREE.ExtrudeGeometry(keyShape,{depth:8,bevelEnabled:false});
 const socketRoll=Math.PI/4;
 for(const [i,x] of socketCenters.entries()){
  const socket=new THREE.Group();
  socket.name='Schuko PDU socket '+(i+1)+' · 45 degrees';
  socket.position.set(x,centerY,faceZ);
  socket.rotation.z=socketRoll;
  pdu.add(socket);
  const cup=new THREE.Mesh(cupGeometry,socketMat);
  cup.name='PDU recessed socket cup';
  cup.rotation.x=Math.PI/2;
  socket.add(cup);
  const socketFloor=new THREE.Mesh(floorGeometry,socketFloorMat);
  socketFloor.position.z=-15.2;
  socket.add(socketFloor);
  for(const side of [-1,1]){
   const contact=new THREE.Mesh(contactGeometry,ground);
   contact.name='PDU earth spring';
   contact.rotation.z=side<0?Math.PI:0;
   socket.add(contact);
   cylinder(socket,2.65,1.5,side*9.5,0,-20,pinWell,'z');
   for(const sign of [-1,1]){
    const key=new THREE.Mesh(keyGeometry,socketMat);
    key.name='PDU socket plug guide';
    key.scale.set(side,sign,1);key.position.z=-10.2;
    socket.add(key);
   }
  }
 }
 // Each folded ear sits against the inward face of the rear EIA rail.
 const bracket=coated('#1d2022',.53,.24),postX=rackHoleCenterX;
 const plateDepth=2;
 const flangeBackZ=rearRailFaceZ+cageClipFrontProjection;
 const plateFrontZ=flangeBackZ+plateDepth,headBaseZ=plateFrontZ+frontWasherThickness;
 const screwOffsets=[-15.875,15.875];
 const earHalfHeight=21.75;
 const outerCaseX=length/2,outerBracketX=outerCaseX+plateDepth;
 const flangeInnerX=outerBracketX-postX;
 const earShape=new THREE.Shape();
 earShape.moveTo(flangeInnerX,-earHalfHeight);
 earShape.lineTo(6.5,-earHalfHeight);
 earShape.quadraticCurveTo(8.75,-earHalfHeight,8.75,-earHalfHeight+2.25);
 earShape.lineTo(8.75,earHalfHeight-2.25);
 earShape.quadraticCurveTo(8.75,earHalfHeight,6.5,earHalfHeight);
 earShape.lineTo(flangeInnerX,earHalfHeight);
 earShape.closePath();
 for(const y of screwOffsets)addRoundHole(earShape,0,y,3.45);
 const earGeometry=new THREE.ExtrudeGeometry(earShape,{depth:plateDepth,bevelEnabled:false,curveSegments:16});
 const sideReturnGeometry=piercedEndSheet(12,2*earHalfHeight,plateDepth,0);
 const backingShape=new THREE.Shape();
 for(let i=0;i<6;i++){
  const angle=i*Math.PI/3,x=3*Math.cos(angle),y=3*Math.sin(angle);
  if(i===0)backingShape.moveTo(x,y);else backingShape.lineTo(x,y);
 }
 backingShape.closePath();
 addRoundHole(backingShape,0,0,1.6);
 const backingGeometry=new THREE.ExtrudeGeometry(backingShape,{depth:1.4,bevelEnabled:false,curveSegments:12});
 backingGeometry.rotateY(Math.PI/2);
 for(const side of [-1,1]){
  const x=side*postX,ear=new THREE.Mesh(earGeometry,bracket);
  ear.name='PDU rack mounting flange';
  ear.position.set(x,centerY,flangeBackZ);
  ear.scale.x=side;
  pdu.add(ear);
  const sideReturn=new THREE.Mesh(sideReturnGeometry,bracket);
  sideReturn.name='PDU pierced bracket side return';
  sideReturn.position.set(side*outerCaseX,centerY,caseScrewZ);
  sideReturn.scale.x=side;
  sideReturn.castShadow=sideReturn.receiveShadow=true;
  pdu.add(sideReturn);
  for(const dy of caseScrewYs){
   const y=centerY+dy;
   const backing=new THREE.Mesh(backingGeometry,bracket);
   backing.name='PDU internal case-screw backing';
   backing.position.set(side*(outerCaseX-endWallThickness-1.4),y,caseScrewZ);
   backing.scale.x=side;
   pdu.add(backing);
   cylinder(pdu,1.55,4.9,side*(outerBracketX-2.45),y,caseScrewZ,fastener,'x').name='PDU case screw shank';
   cylinder(pdu,2.7,.72,side*(outerBracketX+.36),y,caseScrewZ,bracket,'x').name='PDU bracket case screw';
   for(const [h,w] of [[2.8,.48],[.48,2.8]])box(pdu,.06,h,w,side*(outerBracketX+.745),y,caseScrewZ,pinWell,{shadow:false});
  }
  for(const offset of screwOffsets){
   const hardware=rackHardware(pdu,'M6 · PDU bracket');
   const y=centerY+offset;
   addTeracomWasher(hardware,x,y,plateFrontZ,washer);
   addRackNutAndShank(hardware,x,y,rearRailFaceZ,headBaseZ,fastener,true);
   addM6CrossHead(hardware,x,y,headBaseZ);
  }
 }
 pdu.userData.envelopeMm={width:length,height:bodyH,depth:bodyD};
 pdu.userData.rackUnit=3;
 pdu.userData.serviceBounds={minX:-length/2,maxX:length/2,minY:centerY-bodyH/2,maxY:centerY+bodyH/2,minZ:pz-bodyD/2,maxZ:faceZ+.35};
 pdu.userData.serviceCenter=[0,centerY+DISPLAY_LIFT,faceZ];
 pdu.userData.cordEntry=[length/2,centerY,pz];
 pdu.userData.socketCenters=socketCenters.map((x,index)=>({number:index+1,x,y:centerY,z:faceZ+.35,roll:socketRoll}));
 pdu.userData.mounting='horizontal at U3 on the rear vertical posts, above the default UPS position';
 return pdu;
}
const internalPDU=createInternalPDU();
function mountUnits(d){return ({fan:1,nvr16:1,nvr32:2,din:3,ups:2})[d.id]||1}
function uY(u,height){return rackFirstUnitY+(u-1)*U+(height||U)/2}
function blankQ2Lift(d,layout=data){
 const q2=layout.find(item=>item.id==='nvr16');
 return q2 && d.id.startsWith('ventBlank') && d.u === (q2.u + 1) ? 0.19 : 0;
}
function rackOffsetY(d,layout=data){const nvr=layout.find(item=>item.id==='nvr16');if(!nvr||d.id==='nvr16')return 0;if(d.u+mountUnits(d)===nvr.u)return-4.1;if(d.u>=nvr.u+mountUnits(nvr))return 3.6+blankQ2Lift(d,layout)-(raisedPoeUnits.has(d.id)?.8:0);return 0}
function equipmentEnvelope(d,layout=data){
 const y=uY(d.u,mountUnits(d)*U)+(d.id==='fan'?(d.height-U)/2:0)+rackOffsetY(d,layout);
 const z=equipmentMountZ+(d.id==='nvr32'?nvr32FrontOffset:d.id==='din'?dinFaceZ:0);
 const isOrganizer=d.id.startsWith('org'),isBlank=d.id.startsWith('ventBlank');
 const halfWidth=(isOrganizer?organizerFaceWidth:isBlank?blankPanelWidth:d.width)/2;
 const maxZ=z+(isOrganizer?organizerCoverBackZ+organizerCoverThickness:isBlank?blankSheetFrontZ:0);
 const minZ=isOrganizer?z+organizerSheetBackZ:maxZ-d.depth;
 return {minX:-halfWidth,maxX:halfWidth,minY:y-d.height/2,maxY:y+d.height/2,minZ,maxZ};
}
function rearServiceClearance(device){
 return rearClearanceAt(equipmentEnvelope(device));
}
function routerFit(host,{width,height,depth,frontGap,rearGap,sideGap},layout=data){
 const anchor=equipmentEnvelope(host,layout);
 const centerY=(anchor.minY+anchor.maxY)/2;
 const hostBack=Math.min(anchor.minZ,...rearPorts(host).map(port=>equipmentMountZ+port.bounds.min.z));
 const front=hostBack-frontGap;
 const box={minX:-width/2,maxX:width/2,minY:centerY-height/2,maxY:centerY+height/2,minZ:front-depth,maxZ:front};
 const reserved={...box,minX:box.minX-sideGap,maxX:box.maxX+sideGap,minZ:box.minZ-rearGap,maxZ:hostBack};
 const intersects=(a,b)=>['X','Y','Z'].every(axis=>Math.min(a['max'+axis],b['max'+axis])-Math.max(a['min'+axis],b['min'+axis])>1e-6);
 const obstacles=[],reserveObstacles=[];
 const check=(name,bounds)=>{
  if(intersects(box,bounds))obstacles.push(name);
  else if(intersects(reserved,bounds))reserveObstacles.push(name);
 };
 for(const device of layout)if(device!==host)check(device.short,equipmentEnvelope(device,layout));
 for(const device of layout){
  const input=rearCableFitInputs.get(device.id);
  const port=rearPorts(device).find(candidate=>candidate.id===input?.portId);
  if(!port||!Number.isFinite(input.plugMm)||!Number.isFinite(input.bendMm))continue;
  const opening=rearConnectorBounds(port,input,equipmentEnvelope(device,layout));
  const connector={...opening,maxZ:opening.minZ,minZ:opening.minZ-input.plugMm-input.bendMm};
  if(intersects(box,connector))obstacles.push(`${device.short} · запас под ${port.label}`);
 }
 check('задний PDU',internalPDU.userData.serviceBounds);
 for(const kit of equipmentSupports.children){
  const {min,max}=new THREE.Box3().setFromObject(kit);
  const bounds={minX:min.x,maxX:max.x,minY:min.y-DISPLAY_LIFT,maxY:max.y-DISPLAY_LIFT,minZ:min.z,maxZ:max.z};
  check(kit.name,bounds);
 }
 const wallGap=reserved.minZ-rack.userData.rearPanelInnerZ;
 if(wallGap<0)(box.minZ<rack.userData.rearPanelInnerZ?obstacles:reserveObstacles).push('задняя стенка');
 if(reserved.maxX>rackOpeningWidth/2)(box.maxX>rackOpeningWidth/2?obstacles:reserveObstacles).push('проём между профилями');
 if(reserved.minY<rackFirstUnitY||reserved.maxY>rackFirstUnitY+18*U)obstacles.push('границы монтажной зоны 18U');
 return {box,reserved,wallGap,obstacles,reserveObstacles,hostClearance:hostBack-rack.userData.rearPanelInnerZ};
}
function rearClearanceAt(bounds){
 const pdu=internalPDU.userData.serviceBounds;
 const overlapsPdu=bounds.minX<pdu.maxX&&bounds.maxX>pdu.minX&&bounds.minY<pdu.maxY&&bounds.maxY>pdu.minY;
 const wallMm=bounds.minZ-rack.userData.rearPanelInnerZ;
 const pduMm=overlapsPdu?bounds.minZ-pdu.maxZ:null;
 return {wallMm,availableMm:pduMm??wallMm,limit:pduMm===null?'rear-panel':'pdu8'};
}
function addSg1016Rear(g,d,finish){
 // Scale the Dahua SG1016_PORT rear elevation to the 440 mm chassis.
 const z=-d.depth,inletX=122.7,inletY=-1;
 const contour=(x,y,outline,shape)=>{
  outline.forEach(([dx,dy],i)=>i?shape.lineTo(x+dx,y+dy):shape.moveTo(x+dx,y+dy));
  shape.closePath();
  return shape;
 };
 const rectangle=(x,y,w,h,path=new THREE.Shape())=>contour(x,y,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],path);
 const inletOpening=[[-12.6,-6.2],[-11.5,-8.3],[11.5,-8.3],[12.6,-6.2],
  [12.6,3.4],[7.3,8.8],[-7.3,8.8],[-12.6,3.4]];
 const panel=rectangle(0,0,d.width-2,d.height-2);
 panel.holes.push(contour(inletX,inletY,inletOpening,new THREE.Path()));
 const pitch=3.2;
 for(let row=0;row<9;row++){
  const count=row%2?13:14;
  const y=11.7-row*2.76;
  for(let col=0;col<count;col++){
   const x=62+(col-(count-1)/2)*pitch;
   const hex=Array.from({length:6},(_,i)=>{
    const angle=Math.PI/6+i*Math.PI/3;
    return [1.48*Math.cos(angle),1.48*Math.sin(angle)];
   });
   panel.holes.push(contour(x,y,hex,new THREE.Path()));
  }
 }
 const stamped=new THREE.Mesh(new THREE.ExtrudeGeometry(panel,{depth:1,bevelEnabled:false}),finish);
 stamped.name='SG1016 rear steel · punched IEC and honeycomb openings';
 stamped.position.z=z;
 stamped.castShadow=true;
 g.add(stamped);

 const trim=rectangle(inletX,inletY,31.5,24.2);
 trim.holes.push(contour(inletX,inletY,inletOpening,new THREE.Path()));
 const bezel=new THREE.Mesh(new THREE.ExtrudeGeometry(trim,{depth:2.6,bevelEnabled:false}),jackPlastic);
 bezel.name='SG1016 recessed IEC C14 surround';
 bezel.position.z=z-2.6;
 g.add(bezel);
 rearPort(bezel,'ac','Вход питания IEC C14');
 const floor=new THREE.Mesh(new THREE.ShapeGeometry(contour(0,0,inletOpening,new THREE.Shape())),jackPlastic);
 floor.rotation.y=Math.PI;
 floor.position.set(inletX,inletY,z+8.6);
 g.add(floor);
 for(const [x,y] of [[-7,-1.9],[7,-1.9],[0,2.1]])box(g,1.4,3.4,5.8,inletX+x,inletY+y,z+5.3,silver,{shadow:false}).name='Recessed C14 contact';
 box(g,46,27,1,62,.7,z+23,edge,{shadow:false}).name='SG1016 backing behind rear vent';

 const screw=(x,y,radius,depth,material)=>{
  cylinder(g,radius,depth,x,y,z-depth/2,material,'z');
  for(const angle of [-Math.PI/4,Math.PI/4]){
   box(g,radius*1.15,.55,.12,x,y,z-depth-.07,edge,{shadow:false}).rotation.z=angle;
  }
 };
 for(const x of [-100,100])screw(x,16.4,3.2,1,boltHead);
 cylinder(g,4.9,1.4,-150,-3.8,z-.7,silver,'z');
 screw(-150,-3.8,3.8,4.6,boltHead);
 rearPrint(g,'AC IN',96,-2.4,z,10,2.65,{color:'#aeb4b7'});
 rearPrint(g,'⏚',-137.5,-3.8,z,4,4,{color:'#aeb4b7'});
}
function rearPort(mesh,id,label){
 mesh.userData.rearPort={id,label};
}
function rearPorts(device){
 return deviceMeshes.get(device.id)?.userData.rearPorts??[];
}
function rearConnectorBounds(port,input,body){
 const {min,max}=port.bounds;
 const x=(min.x+max.x)/2,y=(min.y+max.y+body.minY+body.maxY)/2;
 const halfWidth=Math.max(max.x-min.x,input.widthMm??0)/2;
 const halfHeight=Math.max(max.y-min.y,input.heightMm??0)/2;
 return {minX:x-halfWidth,maxX:x+halfWidth,minY:y-halfHeight,maxY:y+halfHeight,minZ:min.z+equipmentMountZ};
}
function rearCableFitSpace(device,connectionBounds){
 const input=rearCableFitInputs.get(device.id);
 const port=rearPorts(device).find(port=>port.id===input?.portId);
 const body=equipmentEnvelope(device);
 const bounds=connectionBounds??(port?rearConnectorBounds(port,input,body):body);
 const wallMm=bounds.minZ-rack.userData.rearPanelInnerZ;
 let result={availableMm:wallMm,limitName:'задняя стенка',bounds};
 if(bounds.minX< -rack.userData.sidePanelInnerX||bounds.maxX>rack.userData.sidePanelInnerX){
  return {availableMm:Math.min(0,wallMm),limitName:'боковина шкафа',bounds};
 }
 if(bounds.minY<rack.userData.baseInnerY||bounds.maxY>rack.userData.roofInnerY){
  return {availableMm:Math.min(0,wallMm),limitName:'основание или крыша шкафа',bounds};
 }
 const epsilon=1e-4;
 const blockers=installedObstacles(device);
 if(!rearEntryOpen)for(const part of rack.userData.rearCableCover.children){
  blockers.push({name:'крышка кабельного ввода',bounds:installedMeshBounds(part)});
 }
 for(const {name,bounds:other} of blockers){
  if(other.maxX<=bounds.minX+epsilon||other.minX>=bounds.maxX-epsilon
   ||other.maxY<=bounds.minY+epsilon||other.minY>=bounds.maxY-epsilon||other.minZ>=bounds.minZ-epsilon)continue;
  const gap=Math.max(0,bounds.minZ-other.maxZ);
  if(gap<result.availableMm)result={availableMm:gap,limitName:name,bounds,obstacleBounds:other};
 }
 return result;
}
function installedPowerPlugFits(device){
 const fits=[];
 for(const cord of powerCordGroup.children){
  for(const plug of cord.children){
   const connection=plug.userData.powerConnection;
   if(connection?.device!==device.id)continue;
   const {min,max}=new THREE.Box3().setFromObject(plug,true);
   const faceZ=plug.position.z;
   const footprint={minX:min.x,maxX:max.x,minY:min.y-DISPLAY_LIFT,maxY:max.y-DISPLAY_LIFT,minZ:faceZ};
   const {availableMm,limitName}=rearCableFitSpace(device,footprint);
   const projectionMm=faceZ-min.z;
   fits.push({port:connection.port,type:connection.type,projectionMm,
    availableMm,remainingMm:availableMm-projectionMm,limit:limitName});
  }
 }
 return fits;
}
function installedPowerPlugMarkup(device){
 const fits=installedPowerPlugFits(device);
 if(!fits.length)return '';
 const ports=rearPorts(device);
 const rows=fits.map(({port,type,projectionMm,remainingMm,limit})=>{
  const label=ports.find(item=>item.id===port)?.label??port;
  const gap=(remainingMm<0?'наложение ':'зазор ')+format(Math.abs(remainingMm),1)+' мм';
  return '<div class="prop"><span>'+label+' · '+type+'</span><b>'+format(projectionMm,1)+' мм вылет · '+gap+' · '+limit+'</b></div>';
 }).join('');
 return '<details class="rear-cable-fit"><summary>Подключённые силовые штекеры · '+fits.length+'</summary>'+
  rows+'<p class="hint">Расчёт по проекции штекера и литого хвостовика. Изгиб проводов проверяется отдельно.</p></details>';
}
const format=(n,digits=0)=>n===null?'—':n.toLocaleString('ru-RU',{maximumFractionDigits:digits});
function rearCableFit(device,space){
 const input=rearCableFitInputs.get(device.id);
 if(input?.plugMm==null||input.bendMm==null)return null;
 return (space??rearCableFitSpace(device)).availableMm-input.plugMm-input.bendMm;
}
function readRearCableFit(raw){
 const entries=new Map();
 for(const id of rearCableFitDevices){
  const value=raw?.[id];
  if(!value)continue;
  const nonnegative=n=>Number.isFinite(n)&&n>=0?n:null;
  const plugMm=nonnegative(value.plugMm),bendMm=nonnegative(value.bendMm);
  const widthMm=nonnegative(value.widthMm),heightMm=nonnegative(value.heightMm);
  const portId=typeof value.portId==='string'?value.portId:'';
  if(plugMm!==null||bendMm!==null||portId)entries.set(id,{plugMm,bendMm,widthMm,heightMm,portId});
 }
 return entries;
}
function mountRearCableFit(container,device){
 const section=container.querySelector('#rear-cable-fit');
 if(!section){refreshRearCableFit=null;return;}
 const plug=section.querySelector('#rear-plug-depth'),bend=section.querySelector('#rear-bend-depth');
 const width=section.querySelector('#rear-plug-width'),height=section.querySelector('#rear-plug-height');
 const portSelect=section.querySelector('#rear-fit-port');
 const origin=section.querySelector('#rear-fit-origin');
 const output=section.querySelector('output');
 const previewButton=section.querySelector('#rear-fit-preview');
 const input=rearCableFitInputs.get(device.id);
 const ports=rearPorts(device);
 for(const port of ports)portSelect.add(new Option(port.label,port.id));
 portSelect.value=ports.some(port=>port.id===input?.portId)?input.portId:'';
 portSelect.parentElement.hidden=ports.length===0;
 plug.value=input?.plugMm??'';
 bend.value=input?.bendMm??'';
 width.value=input?.widthMm??'';
 height.value=input?.heightMm??'';
 section.open=Boolean(input);
 const updateResult=()=>{
  const used=rearCableFitInputs.get(device.id);
  const space=rearCableFitSpace(device);
  const remaining=rearCableFit(device,space);
  const required=used?.plugMm+used?.bendMm;
  const canPreview=Boolean(portSelect.value)&&remaining!==null&&Number.isFinite(required)&&required>0
   &&device.visible!==false&&!emptyCabinetView&&!exploded;
  if(!canPreview&&rearFitPreviewOn)closeRearFitPreview();
  previewButton.disabled=!canPreview;
  previewButton.textContent=rearFitPreviewOn?'Закрыть примерку':'Показать зону в 3D';
  previewButton.setAttribute('aria-pressed',String(rearFitPreviewOn));
  if(rearFitPreviewOn)renderRearFitPreview(space,required,remaining<0);
  width.disabled=height.disabled=!portSelect.value;
  origin.textContent=`Доступно ${format(space.availableMm,2)} мм. Ограничение: ${space.limitName}.`;
  output.classList.toggle('fit-shortfall',remaining!==null&&remaining<0);
  output.textContent=remaining===null?'Введите оба размера.':
   `Нужно ${format(used.plugMm+used.bendMm,2)} мм. ${remaining<0?'Не хватает':'Остаток'} ${format(Math.abs(remaining),2)} мм.`;
 };
 section.addEventListener('input',()=>{
  const read=el=>el.validity.valid&&Number.isFinite(el.valueAsNumber)?el.valueAsNumber:null;
  const plugMm=read(plug),bendMm=read(bend),widthMm=read(width),heightMm=read(height);
  const portId=portSelect.value;
  if(plugMm===null&&bendMm===null&&widthMm===null&&heightMm===null&&!portId)rearCableFitInputs.delete(device.id);
  else rearCableFitInputs.set(device.id,{plugMm,bendMm,widthMm,heightMm,portId});
  updateResult();
  updateMetrics();
  renderRouterFit();
 });
 refreshRearCableFit=updateResult;
 previewButton.onclick=()=>{
  if(rearFitPreviewOn){closeRearFitPreview();return;}
  closeDeviceInspection();
  closeRouterPreview();
  rearFitPreviewOn=true;
  controls.enabled=false;
  syncRearFitView();
  if(compactWorkspace.matches)document.querySelector('#rear-fit-return').focus({preventScroll:true});
  updateResult();
  updateCallouts();
 };
 updateResult();
}
function makePorts(parent,count,x0,y,width,kind='rj'){for(let i=0;i<count;i++){let x=x0+(i-(count-1)/2)*width/count;box(parent,kind==='rj'?RJ45_SIZE.openingWidth:13,kind==='rj'?RJ45_SIZE.openingHeight:10,1,x,y,4,mat('#070a0b',.42,.42),{shadow:false});if(kind==='rj'){box(parent,8,1.1,.5,x,y-4.1,4.85,mat('#7e898b',.42,.62),{shadow:false});box(parent,4,1.5,.5,x,y-6.2,4.85,led,{shadow:false});}}}
function frontPrint(parent,text,x,y,z,w,h,{color='#c4cbcc',font='bold',align='center',fontSize=74,physicalAspect=false}={}){const c=document.createElement('canvas');c.width=physicalAspect?Math.max(1,Math.round(160*w/h)):1024;c.height=160;const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle=color;ctx.font=`${font} ${fontSize}px Arial`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(text,align==='left'?16:c.width/2,80,c.width-34);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.001,depthWrite:false,toneMapped:false}));m.position.set(x,y,z);parent.add(m);return m}
const devicePrintTextures=new Map();
function deviceWordmark(parent,name,renderMark,color,x,y,z,w,h){
 let texture=devicePrintTextures.get(renderMark);
 if(!texture){
  texture=new THREE.CanvasTexture(renderMark());
  texture.colorSpace=THREE.SRGBColorSpace;
  devicePrintTextures.set(renderMark,texture);
 }
 const material=new THREE.MeshBasicMaterial({map:texture,color,transparent:true,alphaTest:.001,depthWrite:false,toneMapped:false});
 const mark=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);
 mark.name=name+' factory fascia wordmark';
 mark.position.set(x,y,z);
 parent.add(mark);
 return mark;
}
function rearPrint(parent,text,x,y,z,w,h,options={}){const m=frontPrint(parent,text,x,y,z-1.25,w,h,options);m.rotation.y=Math.PI;return m}
function addNvrFrontWithUsb(parent,layers,ports,usbFaceZ=5.07){
 const rectangle=(x,y,w,h)=>{
  const shape=new THREE.Shape();
  shape.moveTo(x-w/2,y-h/2);shape.lineTo(x+w/2,y-h/2);
  shape.lineTo(x+w/2,y+h/2);shape.lineTo(x-w/2,y+h/2);shape.closePath();
  return shape;
 };
 for(const {width,height,z,thickness,material} of layers){
  const panel=rectangle(0,0,width,height);
  for(const [x,y] of ports)addRectHole(panel,x,y,13.25,5.75);
  const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(panel,{depth:thickness,bevelEnabled:false}),material);
  mesh.position.z=z-thickness/2;
  mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);
 }

 const rim=mat('#8d9292',.43,.63),shield=mat('#303536',.62,.36);
 const dark=new THREE.MeshBasicMaterial({color:'#090b0c'});
 const insulator=mat('#b9b6a1',.76,.03),contact=mat('#b4a179',.48,.64);
 const offset=usbFaceZ-5.07;
 for(const [x,y] of ports){
  const lip=rectangle(x,y,13.7,6.05);
  addRectHole(lip,x,y,12.1,4.85);
  const flange=new THREE.Mesh(new THREE.ExtrudeGeometry(lip,{depth:.42,bevelEnabled:false}),rim);
  flange.name='Front USB-A aperture shield';
  flange.position.z=usbFaceZ-.42;parent.add(flange);
  box(parent,12.8,5.3,.25,x,y,.35+offset,dark,{shadow:false});
  for(const side of [-1,1]){
   box(parent,.35,5.05,4.1,x+side*6.22,y,2.52+offset,shield,{shadow:false});
   box(parent,12.4,.35,4.1,x,y+side*2.49,2.52+offset,shield,{shadow:false});
  }
  box(parent,9.8,.83,2.65,x,y+1.34,2.64+offset,insulator,{shadow:false});
  for(const dx of [-3.15,-1.05,1.05,3.15])box(parent,.63,.12,1.8,x+dx,y+.87,2.52+offset,contact,{shadow:false});
 }
}
function nvrFrameOutline(x,y,clip){
 return [[-x+clip,-y],[x-clip,-y],[x,-y+clip],[x,y-clip],
  [x-clip,y],[-x+clip,y],[-x,y-clip],[-x,-y+clip]];
}
function addNvrFormedFrame(parent,edge,windowOutline,material,z,name){
 const shape=new THREE.Shape();
 edge.forEach(([x,y],index)=>index?shape.lineTo(x,y):shape.moveTo(x,y));
 shape.closePath();
 const window=new THREE.Path();
 windowOutline(window);
 shape.holes.push(window);
 const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{
  depth:1.4,bevelEnabled:true,bevelThickness:.42,bevelSize:.42,bevelOffset:-.42,bevelSegments:2,curveSegments:8
 }),material);
 frame.name=name;
 frame.position.z=z;frame.castShadow=true;frame.receiveShadow=true;parent.add(frame);
}
const m4RearVent={x:175,width:70,height:59,outset:1.15};
function addNvr32Rear(g,d){
 // DS-7732NI-M4 rear I/O, traced in left-to-right order from Hikvision's
 // Physical Interface drawing. Rear hardware faces toward negative Z.
 const faceZ=-d.depth-.55,panel=coated('#202426',.55,.32),metal=mat('#9aa3a4',.35,.62),dark=mat('#07090a',.42,.52),ink='#c6cdce';
 const rearPanel=new THREE.Shape();
 const halfWidth=(d.width-8)/2,halfHeight=(d.height-6)/2;
 rearPanel.moveTo(-halfWidth,-halfHeight);rearPanel.lineTo(halfWidth,-halfHeight);
 rearPanel.lineTo(halfWidth,halfHeight);rearPanel.lineTo(-halfWidth,halfHeight);rearPanel.closePath();
 addRectHole(rearPanel,m4RearVent.x,0,m4RearVent.width-.4,m4RearVent.height-.4);
 for(const y of [-7,7])addRectHole(rearPanel,-77,y,RJ45_SIZE.bezelWidth,RJ45_SIZE.bezelHeight);
 const rearSheet=new THREE.Mesh(new THREE.ExtrudeGeometry(rearPanel,{depth:1,bevelEnabled:false}),panel);
 rearSheet.position.z=-d.depth-.8;g.add(rearSheet);
 for(const x of [-211,211])for(const y of [-27,27])cylinder(g,2.2,1,x,y,faceZ,boltHead,'z');
 const jack=(x,y,label)=>{
  const socket=new THREE.Group();
  socket.position.set(x,y,faceZ-.6);
  socket.rotation.y=Math.PI;
  g.add(socket);
  const hw=RJ45_SIZE.bezelWidth/2,hh=RJ45_SIZE.bezelHeight/2,shield=new THREE.Shape();
  shield.moveTo(-hw,-hh);shield.lineTo(hw,-hh);shield.lineTo(hw,hh);shield.lineTo(-hw,hh);shield.closePath();
  addRecessedRj45(socket,shield,0,0,0,1.15,false,mat('#b29a68',.35,.64));
  const bezel=new THREE.Mesh(new THREE.ExtrudeGeometry(shield,{depth:1.15,bevelEnabled:false}),[metal,jackPlastic]);
  bezel.position.z=-1.15;
  bezel.name='M4 rear LAN shield with opening';
  socket.add(bezel);
  rearPort(bezel,label==='LAN 1'?'lan1':'lan2',label);
  if(label)rearPrint(g,label,x,y+7.1,faceZ-.15,14,2,{color:ink,font:'600'});
 };
 // eSATA at the far left, followed by the vertically stacked Gigabit LAN pair.
 box(g,17,9,1.1,-104,0,faceZ,metal,{shadow:false});
 box(g,12.5,5.2,.7,-104,0,faceZ-1,dark,{shadow:false});
 rearPrint(g,'eSATA',-104,-7.2,faceZ-.15,20,2.2,{color:ink,font:'600'});
 jack(-77,7,'LAN 1');jack(-77,-7,'LAN 2');
 // Analog audio in/out RCA connectors.
 for(const [i,y] of [[0,8],[1,-8]]){
  cylinder(g,5,1.1,-50,y,faceZ,metal,'z');cylinder(g,3.1,.75,-50,y,faceZ-1,dark,'z');
  cylinder(g,1.25,.4,-50,y,faceZ-1.5,mat(i?'#d2d6d6':'#b8a15e',.3,.52),'z');
 }
 rearPrint(g,'AUDIO IN / OUT',-50,-17.2,faceZ-.15,34,2,{color:ink,font:'600'});
 // Two HDMI sockets are stacked above the serial/video connector group.
 for(const y of [8,-8]){
  rearPort(box(g,16,7,1.1,-23,y,faceZ,metal,{shadow:false}),y>0?'hdmi-upper':'hdmi-lower',y>0?'HDMI · верхний':'HDMI · нижний');
  box(g,11.5,3.3,.7,-23,y,faceZ-1,dark,{shadow:false});
 }
 rearPrint(g,'HDMI 1 / 2',-23,-17.2,faceZ-.15,30,2,{color:ink,font:'600'});
 // RS-232 DB9 above VGA; molded D-shells, inset cavities and visible pin rows.
 for(const [y,pins,w,h] of [[9,9,25,12],[-9,15,30,14]]){
  box(g,w,h,1.2,8,y,faceZ,metal,{shadow:false});box(g,w-5,h-4,.8,8,y,faceZ-1,dark,{shadow:false});
  for(let pin=0;pin<pins;pin++){
   const row=pins===9?Math.floor(pin/5):Math.floor(pin/5),col=pins===9?pin%5:pin%5;
   const rowCount=pins===9?[5,4][row]:[5,5,5][row];
   const px=8+(col-(rowCount-1)/2)*3;
   const py=y+(pins===9?(row===0?1.4:-1.4):(row-1)*2.7);
   cylinder(g,.68,.35,px,py,faceZ-1.55,mat('#c8b77e',.28,.74),'z');
  }
  for(const bx of [8-w/2+2,8+w/2-2])cylinder(g,1.25,.6,bx,y,faceZ-1.5,metal,'z');
 }
 rearPrint(g,'RS-232',8,19.5,faceZ-.15,24,2,{color:ink,font:'600'});
 rearPrint(g,'VGA',8,-20,faceZ-.15,20,2,{color:ink,font:'600'});
 // USB 3.0 and CVBS BNC are separate, labelled openings.
 box(g,13,7,1.1,42,-9,faceZ,metal,{shadow:false});box(g,9,3.8,.7,42,-9,faceZ-1,dark,{shadow:false});
 rearPrint(g,'USB 3.0',42,-16.7,faceZ-.15,25,2,{color:ink,font:'600'});
 cylinder(g,5.1,1.1,42,9,faceZ,metal,'z');cylinder(g,3.1,.7,42,9,faceZ-1,dark,'z');
 cylinder(g,1.4,.5,42,9,faceZ-1.55,mat('#c6c8c8',.3,.55),'z');
 rearPrint(g,'CVBS',42,16,faceZ-.15,21,2,{color:ink,font:'600'});
 // Removable alarm/control terminal blocks with two rows of screw positions.
 const terminal=coated('#303638',.4,.25),terminalTop=mat('#788182',.43,.42);
 for(const [x,label] of [[43,'ALARM OUT'],[68,'ALARM IN / RS-485']]){
  box(g,25,17,2,x,0,faceZ-1,terminal);
  for(let row=0;row<2;row++)for(let col=0;col<5;col++){
   const px=x+(col-2)*4.3,py=row===0?4.4:-4.4;
   cylinder(g,1.25,.55,px,py,faceZ-2.25,terminalTop,'z');
   box(g,1.55,.3,.25,px,py,faceZ-2.7,mat('#202426',.5,.36),{shadow:false});
  }
 }
 rearPrint(g,'ALARM / CONTROL',56,-12.1,faceZ-.15,42,2,{color:ink,font:'600'});
 // Earth stud, IEC C14 inlet and the adjacent mains rocker switch.
 cylinder(g,4.1,1.2,94,0,faceZ,metal,'z');cylinder(g,2.35,.7,94,0,faceZ-1,dark,'z');
 rearPrint(g,'GND',94,-7.1,faceZ-.15,15,2,{color:ink,font:'600'});
 rearPort(box(g,21,27,1.3,108,0,faceZ,metal),'ac','Вход питания');
 box(g,14,19,.8,108,0,faceZ-1,dark);
 box(g,4.5,9,.6,104.5,0,faceZ-1.6,metal,{shadow:false});box(g,4.5,9,.6,111.5,0,faceZ-1.6,metal,{shadow:false});
 rearPrint(g,'AC 100–240 V',108,-17.1,faceZ-.15,32,2,{color:ink,font:'600'});
 box(g,12,21,1.1,130,0,faceZ,metal);box(g,7,14,.7,130,0,faceZ-1,dark);
 box(g,3.3,7,.5,130,-3.5,faceZ-1.5,mat('#656d6e',.4,.35),{shadow:false});
 rearPrint(g,'I / O',130,-14.1,faceZ-.15,17,2,{color:ink,font:'600'});
 // The passive rear grille and its frame are cut through both metal sheets.
 const {x:grilleX,width:grilleW,height:grilleH,outset}=m4RearVent;
 const guard=mat('#a6adae',.38,.58),grilleShape=new THREE.Shape();
 grilleShape.moveTo(-grilleW/2,-grilleH/2);grilleShape.lineTo(grilleW/2,-grilleH/2);
 grilleShape.lineTo(grilleW/2,grilleH/2);grilleShape.lineTo(-grilleW/2,grilleH/2);grilleShape.closePath();
 for(let row=0;row<7;row++)for(let col=0;col<8;col++){
  const x=(col-3.5)*7.1+(row%2?1.775:-1.775),y=(row-3)*7.1;
  const punch=new THREE.Path();
  for(let corner=0;corner<6;corner++){
   const a=corner*Math.PI/3,px=x+2.05*Math.cos(a),py=y+2.05*Math.sin(a);
   if(corner===0)punch.moveTo(px,py);else punch.lineTo(px,py);
  }
  punch.closePath();grilleShape.holes.push(punch);
 }
 const grille=new THREE.Mesh(new THREE.ExtrudeGeometry(grilleShape,{depth:1.2,bevelEnabled:false}),guard);
 grille.name='Hikvision M4 rear perforated grille';
 grille.position.set(grilleX,0,-d.depth-outset);
 g.add(grille);
 for(const x of [grilleX-grilleW/2+4,grilleX+grilleW/2-4])for(const y of [-grilleH/2+4,grilleH/2-4])cylinder(g,1.3,.7,x,y,faceZ-1.1,boltHead,'z');
}
function addUsbMark(parent,x,y,z,material,facingRear=false){
 const mark=new THREE.Group();
 mark.position.set(x,y,z);
 if(facingRear)mark.rotation.y=Math.PI;
 const print=(w,h,x,y)=>box(mark,w,h,.06,x,y,0,material,{shadow:false});
 print(5.55,.20,0,0);
 print(2.6,.20,-.4,.53).rotation.z=.42;
 print(2.6,.20,.05,-.53).rotation.z=-.42;
 cylinder(mark,.37,.08,-2.77,0,.02,material,'z');
 print(.58,.58,.8,1.08);
 cylinder(mark,.28,.08,1.24,-1.04,.02,material,'z');
 const arrow=new THREE.Shape();
 arrow.moveTo(0,-.48);arrow.lineTo(.94,0);arrow.lineTo(0,.48);arrow.closePath();
 const tip=new THREE.Mesh(new THREE.ShapeGeometry(arrow),material);
 tip.position.x=2.6;
 mark.add(tip);
 parent.add(mark);
 return mark;
}
function addUpsRear(g,d,finish){
 const z=-d.depth,frontY=3;
 const dark=new THREE.MeshBasicMaterial({color:'#090a0b'});
 const polymer=new THREE.MeshPhysicalMaterial({color:'#191a1b',roughness:.74,specularIntensity:.24});
 const socketInsert=new THREE.MeshPhysicalMaterial({color:'#0f1112',roughness:.8,specularIntensity:.2});
 const metal=mat('#a2a6a5',.38,.65),pin=mat('#b2a687',.44,.55);
 const rear=new THREE.Shape();
 const polygon=(path,points)=>{
  points.forEach(([x,y],index)=>index?path.lineTo(x,y):path.moveTo(x,y));
  path.closePath();
  return path;
 };
 const socketCut=(x,y,w,h,corner,path=new THREE.Path())=>{
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2;
  return polygon(path,[[l,b+corner],[l+corner,b],[r-corner,b],[r,b+corner],
   [r,t-corner],[r-corner,t],[l+corner,t],[l,t-corner]]);
 };
 polygon(rear,[[-d.width/2,-d.height/2],[d.width/2,-d.height/2],
  [d.width/2,d.height/2],[-d.width/2,d.height/2]]);
 for(let row=0;row<8;row++)for(let col=0;col<15;col++){
  addRoundHole(rear,-62-col*8,29-row*8.4,1.4);
 }
 const iecOutputs=[143,118,94],schukoOutputs=[38,-4];
 const inletCut=()=>polygon(new THREE.Path(),[[176.5,-4],[201.5,-4],[201.5,10.2],[197.7,14],[180.3,14],[176.5,10.2]]);
 rear.holes.push(inletCut());
 for(const x of iecOutputs)rear.holes.push(socketCut(x,0,18,25,4));
 for(const x of schukoOutputs)addRoundHole(rear,x,frontY,18.5);
 rear.holes.push(socketCut(-47,-17,9,9.5,1.4));
 // Matte powder coat on the rear plate does not carry the gloss of the front fascia.
 const rearFinish=finish.clone();
 rearFinish.color.set('#171819');
 rearFinish.roughness=.78;
 rearFinish.metalness=.08;
 rearFinish.clearcoat=0;
 rearFinish.specularIntensity=.28;
 rearFinish.envMapIntensity=.42;
 const panel=new THREE.Mesh(new THREE.ExtrudeGeometry(rear,{depth:1.2,bevelEnabled:false,curveSegments:5}),rearFinish);
 panel.position.z=z;
 g.add(panel);
 box(g,d.width-2.4,d.height-2.4,1,0,0,z+23,dark,{shadow:false});

 const socketBezel=(x,y,w,h,holes,material=polymer,frontZ=z-1.35)=>{
  const shape=socketCut(x,y,w,h,2.2,new THREE.Shape());
  shape.holes.push(...holes);
  const bezel=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:1.4,bevelEnabled:false,curveSegments:24}),material);
  bezel.position.z=frontZ;
  g.add(bezel);
  return bezel;
 };
 rearPort(socketBezel(189,0,29,32,[inletCut()]),'ac','Вход питания');
 box(g,26,21,1,189,5,z+7,dark,{shadow:false});
 for(const [x,y] of [[189,9],[195.5,3],[182.5,3]])box(g,1.5,3,4,x,y,z+4,pin,{shadow:false});
 box(g,12,5,.55,189,-9,z-1.55,dark,{shadow:false});
 cylinder(g,4.9,.18,187,-30,z-.18,mat('#75ad60',.76,0),'z');

 socketBezel(118.5,0,76,35,iecOutputs.map(x=>socketCut(x,0,18,25,4)));
 const iecRim=new THREE.MeshPhysicalMaterial({color:'#0b0c0d',roughness:.72,specularIntensity:.16});
 const iecSocketFloor=new THREE.MeshPhysicalMaterial({color:'#141516',roughness:.82,specularIntensity:.14});
 for(const [i,x] of iecOutputs.entries()){
  rearPort(socketBezel(x,0,21.8,29.3,[socketCut(x,0,18,25,4)],iecRim,z-2.5),`iec-${i+1}`,`Выход IEC · ${i+1}`);
  const face=socketCut(x,0,17.7,24.7,3.9,new THREE.Shape());
  for(const [dx,y] of [[3,5],[3,-5],[-4,0]])face.holes.push(socketCut(x+dx,y,3.6,1.9,.3));
  const insert=new THREE.Mesh(new THREE.ExtrudeGeometry(face,{depth:1.2,bevelEnabled:false}),iecSocketFloor);
  insert.position.z=z+4.7;
  g.add(insert);
  box(g,19,26,1,x,0,z+9,dark,{shadow:false});
 }

 const schukoHoles=schukoOutputs.map(x=>{
  const opening=new THREE.Path();
  opening.absarc(x,frontY,18.5,0,Math.PI*2,true);
  return opening;
 });
 socketBezel(17,frontY,87,44,schukoHoles);
 const cupProfile=[[16.8,-9],[17.35,-6],[17.45,-2],[18.45,.15],[18.45,-1.45]];
 const cupGeometry=new THREE.LatheGeometry(cupProfile.map(([radius,depth])=>new THREE.Vector2(radius,depth)),48);
 const cupMaterial=mat('#121415',.64,.08);
 cupMaterial.side=THREE.DoubleSide;
 for(const [i,x] of schukoOutputs.entries()){
  const cup=new THREE.Mesh(cupGeometry,cupMaterial);
  cup.rotation.x=-Math.PI/2;
  cup.position.set(x,frontY,z-1.35);
  g.add(cup);
  rearPort(cup,`schuko-${i+1}`,`Выход Schuko · ${i+1}`);
  const face=new THREE.Shape();
  face.absarc(x,frontY,16.85,0,Math.PI*2,false);
  for(const sign of [-1,1]){
   addRoundHole(face,x+sign*6.7,frontY-sign*6.7,2.4);
   const contact=box(g,1.6,4.3,4.1,x+sign*10.6,frontY+sign*10.6,z+3,metal,{shadow:false});
   contact.rotation.z=-Math.PI/4;
  }
  const insert=new THREE.Mesh(new THREE.ExtrudeGeometry(face,{depth:1.3,curveSegments:24,bevelEnabled:false}),socketInsert);
  insert.position.z=z+7.5;
  g.add(insert);
  cylinder(g,18.5,1,x,frontY,z+11,dark,'z');
 }
 socketBezel(-47,-17,12,12,[socketCut(-47,-17,9,9.5,1.4)]);
 box(g,7.5,7.5,1,-47,-17,z+3,metal,{shadow:false});
 box(g,5.2,5,.5,-47,-17,z+2.15,dark,{shadow:false});
 box(g,3.7,1.5,.3,-47,-18,z+1.7,mat('#c8cbca',.45,.06),{shadow:false});
 cylinder(g,3.2,1,-46,-3,z-.6,metal,'z');
 box(g,3.1,.45,.24,-46,-3,z-1.24,dark,{shadow:false});
 rearPrint(g,'Вход',189,-21,z,22,5.3,{fontSize:104});
 rearPrint(g,'Выход 220В',118,-23,z,48,5.3,{fontSize:104});
 rearPrint(g,'Выход 220В',17,-28,z,49,5.3,{fontSize:104});
 addUsbMark(g,-36,-18,z-1.25,mat('#d0d3d1',.7,.04),true);
}

const equipmentFanRotors=new WeakMap();
const poeFanCenters=[-70,-137];
const q2RearFan={x:-166,plateOutset:.85,holeFieldRadius:16,guardDiameter:34.4,rotorRadius:16.2};
const fanBladeGeometry=(()=>{
 // Model an airfoil at each radius. The chord twists and sweeps back as
 // it approaches the shroud, where the blade has a narrow radial gap.
 const span=16,chord=12,columns=chord+1,faceSize=(span+1)*columns;
 const positions=[],indices=[];
 for(const skin of [1,-1])for(let row=0;row<=span;row++){
  const t=row/span,r=5.4+9.55*t;
  const sweep=.54*t**1.25-.20;
  const width=.64+.10*Math.sin(Math.PI*t)-.09*t;
  const pitch=2.65-.68*t;
  for(let col=0;col<=chord;col++){
   const u=col/chord,theta=sweep+(u-.5)*width;
   const camber=(.76-.24*t)*Math.sin(Math.PI*u);
   const thickness=.05+(.31-.13*t)*Math.sin(Math.PI*u)**.72;
   positions.push(r*Math.cos(theta),r*Math.sin(theta),pitch*(.5-u)+camber+skin*thickness);
  }
 }
 for(let row=0;row<span;row++)for(let col=0;col<chord;col++){
  const a=row*columns+col,b=a+columns,c=b+1,d=a+1;
  indices.push(a,b,c,a,c,d);
  indices.push(a+faceSize,c+faceSize,b+faceSize,a+faceSize,d+faceSize,c+faceSize);
 }
 const edge=(a,b)=>indices.push(a,a+faceSize,b+faceSize,a,b+faceSize,b);
 for(let row=0;row<span;row++){
  edge(row*columns,(row+1)*columns);
  edge((row+1)*columns+chord,row*columns+chord);
 }
 for(let col=0;col<chord;col++){
  edge(col+1,col);
  edge(span*columns+col,span*columns+col+1);
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 return geometry;
})();
const fanHubGeometry=new THREE.LatheGeometry([
 [0,-1.65],[5.48,-1.65],[5.95,-1.2],[6.05,.96],
 [5.98,1.31],[5.76,1.59],[5.45,1.72],[0,1.72]
].map(([r,z])=>new THREE.Vector2(r,z)),48);
fanHubGeometry.rotateX(Math.PI/2);
const fanBladeFinish=new THREE.MeshPhysicalMaterial({color:'#e9e8e0',roughness:.61,specularIntensity:.24});
fanBladeFinish.name='Warm white fan blade polymer';
const fanHubFinish=new THREE.MeshPhysicalMaterial({color:'#c6212c',roughness:.55,specularIntensity:.27});
fanHubFinish.name='Satin red fan hub polymer';
function addAxialFan(device,x,y,z,{yaw,radius,period}){
 const frame=new THREE.Group();
 frame.name='Axial fan housing';
 frame.position.set(x,y,z);
 frame.rotation.y=yaw;
 frame.scale.setScalar(radius/15);
 device.add(frame);
 const housing=mat('#15191b',.68,.12),rim=mat('#343b3d',.53,.22);
 const shroud=new THREE.Shape();
 shroud.moveTo(-19,-19);shroud.lineTo(19,-19);shroud.lineTo(19,19);
 shroud.lineTo(-19,19);shroud.closePath();
 addRoundHole(shroud,0,0,15.65);
 const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(shroud,{depth:6,bevelEnabled:false,curveSegments:24}),housing);
 shell.position.z=-6;
 frame.add(shell);
 const lip=new THREE.Mesh(new THREE.TorusGeometry(15.7,.48,6,48),rim);
 frame.add(lip);
 for(let i=0;i<3;i++){
  const arm=new THREE.Group();
  arm.rotation.z=i*Math.PI*2/3;
  box(arm,13.4,1.75,1.2,9.1,0,-5.15,housing,{shadow:false});
  frame.add(arm);
 }
 cylinder(frame,3.25,1.1,0,0,-5.4,housing,'z').name='Fixed center motor support';
 const rotor=new THREE.Group();
 rotor.name='White swept impeller with red hub';
 rotor.position.z=-2.72;
 frame.add(rotor);
 for(let i=0;i<7;i++){
  const blade=new THREE.Mesh(fanBladeGeometry,fanBladeFinish);
  blade.name='Swept axial fan airfoil';
  blade.rotation.z=i*Math.PI*2/7;
  rotor.add(blade);
 }
 const hub=new THREE.Mesh(fanHubGeometry,fanHubFinish);
 hub.name='Satin red motor hub';
 rotor.add(hub);
 const rotors=equipmentFanRotors.get(device)||[];
 rotor.rotation.z=rotors.length*.63;
 rotors.push({rotor,period});
 equipmentFanRotors.set(device,rotors);
}
const q2BezelBackZ=-12;
function nvrSideVentRanges(isQ2,side){
 return isQ2?(side<0?[[-167,-59]]:[[-278,-197],[-140,-58]]):[[-193,-129],[-117,-61]];
}
function joinBlankSheet(face,returnGeometry,halfHeight,halfWidth){
 const positions=[],normals=[],uvs=[];
 for(const geometry of [face,returnGeometry,returnGeometry.clone().rotateZ(Math.PI)]){
  const position=geometry.getAttribute('position'),normal=geometry.getAttribute('normal'),uv=geometry.getAttribute('uv');
  for(let i=0;i<position.count;i+=3){
   const y=position.getY(i);
   const atBend=Math.abs(Math.abs(y)-halfHeight)<1e-5&&[i,i+1,i+2].every(index=>
    Math.abs(position.getY(index)-y)<1e-5&&Math.abs(position.getX(index))<=halfWidth+1e-5);
   if(atBend)continue;
   for(let j=i;j<i+3;j++){
    positions.push(position.getX(j),position.getY(j),position.getZ(j));
    normals.push(normal.getX(j),normal.getY(j),normal.getZ(j));
    uvs.push(uv.getX(j),uv.getY(j));
   }
  }
  geometry.dispose();
 }
 const panel=new THREE.BufferGeometry();
 panel.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 panel.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
 panel.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 return panel;
}
function addM4TopLid(g,d,lidFinish){
 const wall=1.2,top=d.height/2;
 const halfWidth=d.width/2,lidShape=new THREE.Shape();
 lidShape.moveTo(-halfWidth,0);
 lidShape.lineTo(halfWidth,0);
 lidShape.lineTo(halfWidth,d.depth);
 lidShape.lineTo(-halfWidth,d.depth);
 lidShape.closePath();
 // Five staggered rows scaled from the top view in Hikvision's dimension sheet.
 for(let row=0;row<5;row++){
  const slotCount=row%2?13:14;
  for(let column=0;column<slotCount;column++){
   addRectHole(lidShape,(column-(slotCount-1)/2)*22,105+(row-2)*7.5,12,2.15);
  }
 }
 const gripDepth=332,gripWidth=76;
 const grip=new THREE.Path();
 grip.moveTo(-gripWidth/2+4,gripDepth+16);
 grip.quadraticCurveTo(0,gripDepth+19,gripWidth/2-4,gripDepth+16);
 grip.quadraticCurveTo(gripWidth/2,gripDepth+16,gripWidth/2,gripDepth+11);
 grip.bezierCurveTo(gripWidth/2,gripDepth-2,19,gripDepth-17,0,gripDepth-17);
 grip.bezierCurveTo(-19,gripDepth-17,-gripWidth/2,gripDepth-2,-gripWidth/2,gripDepth+11);
 grip.quadraticCurveTo(-gripWidth/2,gripDepth+16,-gripWidth/2+4,gripDepth+16);
 grip.closePath();
 lidShape.holes.push(grip);
 const lid=new THREE.Mesh(new THREE.ExtrudeGeometry(lidShape,{depth:wall,bevelEnabled:false}),lidFinish);
 lid.name='Hikvision M4 upper lid with 68 ventilation slots';
 lid.rotation.x=-Math.PI/2;
 lid.position.y=top-wall;
 lid.castShadow=true;
 lid.receiveShadow=true;
 g.add(lid);
 const lip=new THREE.Shape(grip.getPoints(18));
 lip.closePath();
 const bowlGeometry=new THREE.ShapeGeometry(lip,18);
 bowlGeometry.rotateX(-Math.PI/2);
 const bowl=new THREE.Mesh(bowlGeometry,mat('#161819',.78,.08));
 bowl.name='Hikvision M4 recessed grip floor';
 bowl.scale.set(.94,1,.89);
 bowl.position.set(0,top-4.2,-gripDepth*(1-bowl.scale.z));
 g.add(bowl);
 // The stamped walls close the pocket behind the sheet aperture.
 const rim=grip.getPoints(18).slice(0,-1),walls=[];
 const edgePoint=(p,inner)=>[p.x*(inner?.94:1),top-(inner?4.2:wall),-(gripDepth+(p.y-gripDepth)*(inner?.89:1))];
 for(let i=0;i<rim.length;i++){
  const a=rim[i],b=rim[(i+1)%rim.length];
  walls.push(...edgePoint(a,false),...edgePoint(a,true),...edgePoint(b,false),
   ...edgePoint(b,false),...edgePoint(a,true),...edgePoint(b,true));
 }
 const wallGeometry=new THREE.BufferGeometry();
 wallGeometry.setAttribute('position',new THREE.Float32BufferAttribute(walls,3));
 wallGeometry.computeVertexNormals();
 const gripWall=new THREE.Mesh(wallGeometry,lidFinish);
 gripWall.name='Hikvision M4 recessed grip stamped wall';
 g.add(gripWall);
}
function addNvrChassis(g,d){
 const isQ2=d.id==='nvr16',wall=1.2;
 const frontZ=isQ2?q2BezelBackZ:0;
 const topFinish=new THREE.MeshPhysicalMaterial({color:'#232426',roughness:.73,metalness:.08,specularIntensity:.28});
 const sideFinish=new THREE.MeshPhysicalMaterial({color:'#101315',roughness:.76,metalness:.08,specularIntensity:.22});
 const interior=mat('#090b0c',.79,.04);
 for(const sign of [-1,1]){
  if(sign===1&&!isQ2)continue;
  const skin=box(g,d.width,wall,d.depth+frontZ,0,sign*(d.height/2-wall/2),(frontZ-d.depth)/2,sign>0?topFinish:sideFinish);
  skin.name=sign>0?'Hikvision Q2 matte black lid':'Hikvision black chassis base';
 }
 if(!isQ2)addM4TopLid(g,d,topFinish);
 box(g,d.width-26,d.height-10,d.depth-17,0,0,-(d.depth-17)/2,interior,{shadow:false});
 for(const side of [-1,1]){
  const outline=new THREE.Shape(),halfDepth=d.depth/2,halfHeight=d.height/2-wall;
  outline.moveTo(-halfDepth,-halfHeight);outline.lineTo(halfDepth+frontZ,-halfHeight);
  outline.lineTo(halfDepth+frontZ,halfHeight);outline.lineTo(-halfDepth,halfHeight);outline.closePath();
  for(const [y,z] of nvrSideFixings[d.id])addRoundHole(outline,z+halfDepth,y,1.65);
  for(const [start,end] of nvrSideVentRanges(isQ2,side)){
   for(let z=start+2;z<=end-2;z+=4.4){
    for(let y=-7.6;y<=7.6;y+=3.8)addRectHole(outline,z+halfDepth,y,2.85,1.4);
   }
  }
  if(side<0){
   const center=d.depth/2+(isQ2?-250:-317),radius=isQ2?16:24;
   for(let y=-radius;y<=radius;y+=3.7)for(let x=-radius;x<=radius;x+=3.7){
    if(x*x+y*y<(radius-1.25)**2)addRoundHole(outline,center+x,y,1.14);
   }
  }
  const plate=new THREE.Mesh(new THREE.ExtrudeGeometry(outline,{depth:wall,bevelEnabled:false,curveSegments:5}),sideFinish);
  plate.name=`Hikvision perforated black side wall · ${side<0?'left':'right'}`;
  plate.rotation.y=-Math.PI/2;
  plate.position.set(side*d.width/2+(side<0?wall:0),0,-halfDepth);
  plate.castShadow=true;
  g.add(plate);
 }
}

const supportRailKit = {
 model:'Eaton SmartRack 4POSTRAILKITWM',
 source:'https://www.eaton.com/us/en-us/skuPage.4POSTRAILKITWM.html',
 massKg:1.18,
 depthMm:frontRailFaceZ-rearRailFaceZ,
 mountRangeMm:[14.5*25.4,23.5*25.4],
};
const nvrRearSupportKit={
 model:'AD-TEK ADRMSB-150',
 source:'https://network-cabs.co.uk/product/ad-tek-network-cabs-1u-short-shelf-rear-19-inch-rack-mount-support-kit-150mm-deep-119',
 depthMm:150,massKg:.45,massEstimated:true
};
const nvrSupportShelfWidth=41,nvrSupportWebX=222.3,nvrSupportPadWidth=22;
const nvrPadTipInset=1.5,nvrPadBackInset=7.5,nvrPadMinLedge=15;
const nvrSupportSeatZ=rearRailFaceZ-rackRailThickness-cageClipFrontProjection;
const upsRackEarThickness=2;
const upsRackEarFront=upsRackEarThickness+cageClipFrontProjection;
const supportRailThickness=1.5;
const upsLedge={
 innerWallX:222.25,width:22.2,length:312.4,frontInset:25,
 heightAboveUnitBottom:1.45,
 reliefCenters:[84,202],reliefLength:25,reliefWidth:12.8,reliefEdgeInset:1.15,
};
const supportedEquipment = new Set(['ups','nvr32']);
const supportKitFor=device=>device.id==='nvr32'?nvrRearSupportKit:supportRailKit;
const supportRowOffsets=[-15.875,0,15.875];
const supportWasherRadius=5.5;
const upsRackSlotRows=[-38.1,-22.225,-6.35,6.35,22.225,38.1];
function supportFrontRows(device){
 const center=-(mountUnits(device)-1)*U/2-rackOffsetY(device);
 return supportRowOffsets.map(offset=>center+offset);
}
function nvrRackFlangeHalfHeight(device){return device.height/2-1}
let nvr32FlangePreview=false;
const nvrFlangePreviewGap=.45;
function nvrFlangePreviewFloor(device){
 const center=uY(device.u,mountUnits(device)*U)+rackOffsetY(device);
 const rowY=rackFirstUnitY+(device.u+mountUnits(device)-2)*U+rackHoleOffsets[2];
 return rowY-center-frontWasherRadius-nvrFlangePreviewGap;
}
function nvrSupportBearing(device,overlapMm,spacerMm){
 const [minX,maxX]=[nvrSupportWebX-nvrSupportShelfWidth,nvrSupportWebX];
 const shelfWidth=Math.max(0,Math.min(maxX,device.width/2)-minX);
 const mountedPad=spacerMm>.001&&overlapMm>nvrPadMinLedge;
 const direct=Math.abs(spacerMm)<=.001&&overlapMm>0;
 const padWidth=mountedPad?nvrSupportPadWidth:0;
 const padLength=mountedPad?overlapMm-nvrPadTipInset-nvrPadBackInset:0;
 return {
  overlapMm,spacerMm,padWidthMm:padWidth,padLengthMm:padLength,
  contactType:spacerMm<-.001&&overlapMm>0?'interference':mountedPad?'spacer':direct?'shelf':'none',
  contactWidthMm:direct?shelfWidth:padWidth,contactLengthMm:direct?overlapMm:padLength,
 };
}
function upsSupportFit(device){
 const body=equipmentEnvelope(device);
 const shelfTopMm=uY(device.u,U)-U/2+upsLedge.heightAboveUnitBottom;
 const ledgeFront=frontRailFaceZ-upsLedge.frontInset,ledgeBack=ledgeFront-upsLedge.length;
 const ledgeMinX=upsLedge.innerWallX-upsLedge.width;
 const bodyClearanceMm=upsLedge.innerWallX-body.maxX;
 const overlap=(lo,hi,otherLo,otherHi)=>Math.max(0,Math.min(hi,otherHi)-Math.max(lo,otherLo));
 const contactWidthMm=overlap(ledgeMinX,upsLedge.innerWallX,body.minX,body.maxX);
 const contactLengthMm=overlap(ledgeBack,ledgeFront,body.minZ,body.maxZ);
 const reliefMaxX=upsLedge.innerWallX-upsLedge.reliefEdgeInset;
 const reliefOverlap=overlap(reliefMaxX-upsLedge.reliefWidth,reliefMaxX,body.minX,body.maxX);
 const cutoutArea=upsLedge.reliefCenters.reduce((sum,center)=>{
  const z=ledgeBack+center,half=upsLedge.reliefLength/2;
  return sum+reliefOverlap*overlap(z-half,z+half,body.minZ,body.maxZ);
 },0);
 const gap=body.minY-shelfTopMm;
 const verticalGapMm=Math.abs(gap)<.001?0:gap;
 return {
  status:'modeled-slot-alignment',rowsMm:supportFrontRows(device),
  shelfTopMm,verticalGapMm,sideClearanceMm:bodyClearanceMm,contactWidthMm,contactLengthMm,
  contactAreaPerRailMm2:verticalGapMm===0?contactWidthMm*contactLengthMm-cutoutArea:0,
 };
}
function inspectSupportFit(device){
 if(device.id==='ups')return upsSupportFit(device);
 const envelope=equipmentEnvelope(device);
 const shelfTopMm=uY(device.u,U)-U/2+2;
 const overlapMm=nvrSupportSeatZ+nvrRearSupportKit.depthMm-envelope.minZ;
 return {status:'rear-support-fit-candidate',shelfTopMm,...nvrSupportBearing(device,overlapMm,envelope.minY-shelfTopMm)};
}
function cabinetMountDepth(){
 const back=rack.userData.rearPanelInnerZ;
 return {frontToWallMm:frontRailFaceZ-back,rearToWallMm:rearRailFaceZ-back};
}
let frontMountFitBounds=[];
let pduFitParts=[];
let powerCoolingParts=[];
let frontDoorFitKey='',frontDoorFit=null;
function depthInFootprint(mesh,matrix,footprint,direction=1,plane=-Infinity,axis='z',planeSign=1){
 const [horizontal,vertical]=coolingPlaneAxes[axis];
 const {position}=mesh.geometry.attributes,index=mesh.geometry.index;
 const vertices=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
 let front=-Infinity;
 for(let k=0;k<(index?.count??position.count);k+=3){
  vertices.forEach((point,i)=>point.fromBufferAttribute(position,index?index.getX(k+i):k+i).applyMatrix4(matrix));
  if(vertices.every(point=>point[axis]*direction<=front))continue;
  let polygon=clipMountPolygon(vertices,horizontal,footprint.min.x,1);
  if(!polygon.length)continue;
  polygon=clipMountPolygon(polygon,horizontal,footprint.max.x,-1);
  if(!polygon.length)continue;
  polygon=clipMountPolygon(polygon,vertical,footprint.min.y,1);
  if(!polygon.length)continue;
  polygon=clipMountPolygon(polygon,vertical,footprint.max.y,-1);
  if(Number.isFinite(plane)&&polygon.length)polygon=clipMountPolygon(polygon,axis,plane,planeSign);
  for(const point of polygon)front=Math.max(point[axis]*direction,front);
 }
 return Number.isFinite(front)?front*direction:null;
}
function installedDoorSurfaces(){
 const {closedFrontSurfaces,closedCamBounds}=rack.userData.door.userData;
 const cam=closedCamBounds.clone();
 if(!doorHingeRight){
  const oldMin=cam.min.x;
  cam.min.x=-cam.max.x;
  cam.max.x=-oldMin;
 }
 return [...closedFrontSurfaces,{label:'язычок замка',bounds:cam}];
}
function measureFrontMountDoorGap(includeCables=true){
 const surfaces=installedDoorSurfaces();
 let closest=null;
 const inspect=(mesh,matrix,bounds,part)=>{
  for(const {label,bounds:door} of surfaces){
   if(bounds.max.x<=door.min.x||bounds.min.x>=door.max.x||
      bounds.max.y<=door.min.y||bounds.min.y>=door.max.y)continue;
   if(closest&&door.min.z-bounds.max.z>=closest.mm)continue;
   const front=depthInFootprint(mesh,matrix,door);
   if(front===null)continue;
   const mm=door.min.z-front;
   if(!closest||closest.mm>mm)closest={mm,part,doorSurface:label};
  }
 };
 for(const {mesh,matrix,bounds,part,id,removable,movesWithDinCover} of frontMountFitBounds){
  if(removable&&(removedOrganizerCovers[id]||id==='din'&&dinCoverRemoved))continue;
  if(dinCoverRemoved&&movesWithDinCover){
   const shifted=matrix.clone();
   shifted.elements[14]-=dinCoverThickness;
   const shiftedBounds=bounds.clone().translate(new THREE.Vector3(0,0,-dinCoverThickness));
   inspect(mesh,shifted,shiftedBounds,part);
   continue;
  }
  inspect(mesh,matrix,bounds,part);
 }
 if(!includeCables)return closest;
 for(const link of serviceCordGroup.children){
  for(const mesh of link.children)if(mesh.isMesh){
   mesh.updateMatrix();
   inspect(mesh,mesh.matrix,meshBoundsInParent(mesh),link.name);
  }
 }
 for(const bundle of incomingGroup.children){
  // The fit describes installed wiring even when the scene hides its layer.
  if(!bundle.userData.incomingBundle.via)continue;
  for(const mesh of bundle.children)if(mesh.userData.incomingLine){
   mesh.updateMatrix();
   inspect(mesh,mesh.matrix,meshBoundsInParent(mesh),'входящая линия SG1016 '+mesh.userData.incomingLine.port);
  }
 }
 for(const group of [patchCableGroup,yellowCableGroup]){
  const disconnected=unpluggedPorts[group.userData.switchId];
  for(const mesh of group.children){
   const port=mesh.userData.cableInspectionPort;
   if(!disconnected?.has(port))inspect(mesh,mesh.matrix,meshBoundsInParent(mesh),`патч-корд ${group===patchCableGroup?'1-й':'2-й'} группы, порт ${port}`);
  }
 }
 return closest;
}
function currentFrontDoorFit(){
 const cablePorts=Object.values(unpluggedPorts).map(ports=>[...ports].join(','));
 const key=[doorHingeRight,dinCoverRemoved,...organizerIds.map(id=>removedOrganizerCovers[id]),...cablePorts].join('|');
 if(key!==frontDoorFitKey||!frontDoorFit){
  frontDoorFitKey=key;
  frontDoorFit={closedFrameMm:rack.userData.closedDoorFrameMm,frameBasis:'photo-reconstruction',
   equipment:measureFrontMountDoorGap(false),assembly:measureFrontMountDoorGap()};
 }
 return frontDoorFit;
}
function renderFrontDoorFit(){
 const width=rack.userData.door.userData.widthDimensionsMm;
 document.querySelector('#front-door-width').textContent=`${width.leaf} мм по фото · стекло ${width.visibleGlass} мм · отступы створки по ${width.sideInset} мм`;
 const previous=frontDoorFit;
 const {equipment,assembly,closedFrameMm:frame}=currentFrontDoorFit();
 const mm=value=>format(value,2)+' мм';
 document.querySelector('#front-door-head').textContent='Сверху '+mm(frame.topSeam)+' · снизу '+mm(frame.bottomSeam);
 document.querySelector('#front-door-apron').textContent='Фартук '+mm(frame.roofApron)+' · подгиб '+mm(frame.roofHem);
 document.querySelector('#front-door-slope').textContent=mm(frame.roofSlopeRise)+' вверх · '+mm(frame.roofSlopeRun)+' вперёд';
 const describe=gap=>gap?`${gap.mm<0?'наложение ':''}${format(Math.abs(gap.mm),2)} мм · ${gap.part} / ${gap.doorSurface}`:'—';
 document.querySelector('#front-door-equipment').textContent=describe(equipment);
 document.querySelector('#front-door-assembly').textContent=describe(assembly);
 if(frontDoorFit!==previous)renderRackDepthResult();
}
function pduRearClearance(rearShiftMm=0){
 const pdu=internalPDU.userData.serviceBounds;
 const wallZ=rack.userData.rearPanelInnerZ,caseBack=pdu.minZ+rearShiftMm;
 const wallMm=caseBack-wallZ;
 let availableMm=wallMm,limit='rear-panel';
 if(!rearEntryOpen){
  for(const panel of rack.userData.rearCableCover.children){
   const cover=installedMeshBounds(panel);
   if(pdu.maxX<=cover.minX||pdu.minX>=cover.maxX||pdu.maxY<=cover.minY||pdu.minY>=cover.maxY)continue;
   const gap=caseBack-cover.maxZ;
   if(gap<availableMm){availableMm=gap;limit='rear-cable-cover';}
  }
 }
 return {wallMm,availableMm,limit};
}
function pduConnectedOutlets(){
 return new Map(powerCordGroup.children.flatMap(cord=>{
  const {from,to}=cord.userData.powerCord;
  return from.device==='pdu8'?[[from.port,to.device]]:[];
 }));
}
function pduSocketClearances(width,height){
 const connected=pduConnectedOutlets();
 const result=[];
 for(const socket of internalPDU.userData.socketCenters){
  const {x,y,z,number}=socket;
  const connectedDevice=connected.get(number);
  if(connectedDevice){
   result.push({number,occupied:true,connectedDevice,availableMm:null,limit:null});
   continue;
  }
  const footprint={min:{x:x-width/2,y:y-height/2},max:{x:x+width/2,y:y+height/2}};
  let limit='закрытая дверь',availableMm=rack.userData.closedDoorBackZ-z;
  if(footprint.min.x< -rack.userData.sidePanelInnerX||footprint.max.x>rack.userData.sidePanelInnerX){
   result.push({number,occupied:false,availableMm:0,limit:'боковина шкафа'});continue;
  }
  if(footprint.min.y<rack.userData.baseInnerY||footprint.max.y>rack.userData.roofInnerY){
   result.push({number,occupied:false,availableMm:0,limit:'основание или крыша шкафа'});continue;
  }
  for(const {mesh,matrix,bounds,part} of pduFitParts){
   if(bounds.max.z<z||bounds.min.z>=z+availableMm||
    bounds.max.x<=footprint.min.x||bounds.min.x>=footprint.max.x||
    bounds.max.y<=footprint.min.y||bounds.min.y>=footprint.max.y)continue;
   const nearZ=depthInFootprint(mesh,matrix,footprint,-1,z);
   if(nearZ===null||nearZ-z>=availableMm)continue;
   availableMm=nearZ-z;limit=part;
  }
  result.push({number,occupied:false,availableMm,limit});
 }
 return result;
}
const pduProbeDiameter=38;
const pduProbeFields=['width','height','depth','bend'];
function readPduProbe(){
 return Object.fromEntries(pduProbeFields.map(key=>{
  const field=document.querySelector('#pdu-plug-'+key);
  return [key,field.validity.valid&&Number.isFinite(field.valueAsNumber)?field.valueAsNumber:null];
 }));
}
function loadPduProbe(values){
 for(const key of pduProbeFields){
  const field=document.querySelector('#pdu-plug-'+key),value=values?.[key];
  field.value=Number.isFinite(value)&&value>=Number(field.min)?String(value):'';
 }
 renderPduSocketFit();
}
function pduSocketFit(){
 const probeMm=readPduProbe();
 const probeWidthMm=probeMm.width??pduProbeDiameter,probeHeightMm=probeMm.height??pduProbeDiameter;
 return {probeMm,probeWidthMm,probeHeightMm,results:pduSocketClearances(probeWidthMm,probeHeightMm)};
}
function renderPduSocketFit(){
 const {probeMm:{width,height,depth,bend},results:sockets}=pduSocketFit();
 const dimensionsEntered=[width,height,depth,bend].every(Number.isFinite);
 const sum=dimensionsEntered?depth+bend:null;
 const output=document.querySelector('#pdu-socket-results');
 output.innerHTML=sockets.map(({number,occupied,connectedDevice,availableMm,limit})=>{
  if(occupied){
   const label=data.find(device=>device.id===connectedDevice)?.short??connectedDevice;
   return '<div class="prop"><span>Розетка '+number+'</span><b>Занята · '+label+'</b></div>';
  }
  const remaining=sum===null?null:availableMm-sum;
  const fit=remaining===null?'':remaining<0?` · не хватает ${format(-remaining,1)} мм`:` · запас ${format(remaining,1)} мм`;
  return `<div class="prop"><span>Розетка ${number}</span><b>${format(availableMm,1)} мм · ${limit}${fit}</b></div>`;
 }).join('');
 const centers=internalPDU.userData.socketCenters;
 const pitch=centers[1].x-centers[0].x;
 document.querySelector('#pdu-plug-summary').textContent=
  (width===null||height===null?`Без размеров вилки используется проекция ${pduProbeDiameter} × ${pduProbeDiameter} мм. `:'')+
  `Между центрами соседних розеток ${format(pitch,1)} мм.`+
  (width>pitch?` Соседние вилки такой ширины перекрываются по габаритам на ${format(width-pitch,1)} мм.`:'');
}
document.querySelector('#pdu-socket-fit').addEventListener('input',renderPduSocketFit);
document.querySelector('#pdu-socket-view').onclick=()=>setView('pdu');
const dinAdapterFields=[
 ['width','Ширина',200],['height','Высота',200],['depth','Полный вылет',200],['neck','Отступ корпуса',200]
];
const dinAdapterInputs=[{},{}];
const dinAdapterBoxes=[0,1].map(()=>{
 const wire=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),
  new THREE.LineBasicMaterial({color:0x00a589,toneMapped:false}));
 wire.visible=false;
 scene.add(wire);
 return wire;
});
let dinAdapterPreview=false;
function readDinAdapter(input){
 return Object.fromEntries(dinAdapterFields.map(([key,,max])=>{
  const n=input?.[key];
  return [key,Number.isFinite(n)&&n<=max&&n>=(key==='neck'?0:.1)?n:null];
 }));
}
function overlapsAdapter(footprint,bounds){
 return footprint.min.x<bounds.max.x&&footprint.max.x>bounds.min.x&&
  footprint.min.y<bounds.max.y&&footprint.max.y>bounds.min.y;
}
function fitDinAdapters(){
 const din=deviceMeshes.get('din');
 if(!din)return [];
 const z=equipmentMountZ+legrandFaceZ,y=din.position.y;
 const surfaces=installedDoorSurfaces();
 return din.userData.legrandSocketXs.map((x,index)=>{
  const {width,height,depth,neck}=dinAdapterInputs[index];
  if(!width||!height)return null;
  const footprint={min:{x:x-width/2,y:y-height/2},max:{x:x+width/2,y:y+height/2}};
  const bodyStartZ=z+(neck??0);
  const door=surfaces.filter(surface=>overlapsAdapter(footprint,surface.bounds))
   .sort((a,b)=>a.bounds.min.z-b.bounds.min.z)[0];
  let available=door?door.bounds.min.z-z:null,limit=door?.label??'вне проекции двери';
  if(footprint.min.x< -rack.userData.sidePanelInnerX||footprint.max.x>rack.userData.sidePanelInnerX||
     footprint.min.y<rack.userData.baseInnerY||footprint.max.y>rack.userData.roofInnerY){
   available=0;limit='граница корпуса';
  }
  let requiredNeck=0;
  for(const {mesh,matrix,bounds,part,id,removable,movesWithDinCover} of frontMountFitBounds){
   if(removable&&(removedOrganizerCovers[id]||id==='din'&&dinCoverRemoved))continue;
   const shift=dinCoverRemoved&&movesWithDinCover?dinCoverThickness:0;
   if(bounds.max.z-shift<=z+.1||!overlapsAdapter(footprint,bounds))continue;
   const pose=shift?matrix.clone():matrix;
   if(shift)pose.elements[14]-=shift;
   if(id==='din'){
    const front=depthInFootprint(mesh,pose,footprint,1,z+.1);
    if(front!==null)requiredNeck=Math.max(requiredNeck,front-z);
    continue;
   }
   if(available!==null&&bounds.min.z-shift>=z+available)continue;
   const limitZ=depthInFootprint(mesh,pose,footprint,-1,Math.max(z+.1,bodyStartZ));
   if(limitZ!==null&&(available===null||limitZ-z<available)){available=limitZ-z;limit=part;}
  }
  const meetsPanel=(neck??0)>=requiredNeck;
  const validDepth=Number.isFinite(depth)&&depth>(neck??0);
  return {x,y,z,width,height,depth,neck:neck??0,available,limit,requiredNeck,meetsPanel,validDepth};
 });
}
function renderDinAdapterFit(){
 const host=document.querySelector('#din-adapter-fit');
 const active=dinAdapterPreview&&host?.open&&!emptyCabinetView&&!exploded&&deviceMeshes.get('din')?.visible;
 if(!host&&!dinAdapterBoxes.some(wire=>wire.visible))return;
 const fit=host?fitDinAdapters():[];
 const [left,right]=fit;
 const sharedWidth=left&&right?(left.width+right.width)/2-(right.x-left.x):0;
 const collision=sharedWidth>.001&&left.validDepth&&right.validDepth&&
  Math.min(left.depth,right.depth)>Math.max(left.neck,right.neck);
 for(const [i,wire] of dinAdapterBoxes.entries()){
  const item=fit[i];
  const status=host?.querySelector(`[data-din-adapter-result="${i}"]`);
  wire.visible=Boolean(active&&item?.validDepth);
  if(!item&&status)status.textContent='';
  if(!item)continue;
  const {x,y,z,width,height,depth,neck,available,limit,requiredNeck,meetsPanel,validDepth}=item;
  if(status){
   const clearance=available===null?'За пределами проекции двери':`До препятствия ${format(available,2)} мм · ${limit}`;
   const minNeck=requiredNeck<=.001?'':` Корпус должен начинаться дальше ${format(requiredNeck,2)} мм от лица розетки.`;
   const result=!validDepth?'':!meetsPanel?' Корпус задевает детали DIN-панели.':
    available===null?'':depth>available?` Не хватает ${format(depth-available,2)} мм.`:` Запас ${format(available-depth,2)} мм.`;
   status.textContent=clearance+'.'+minNeck+result;
  }
  if(wire.visible){
   wire.scale.set(width,height,depth-neck);
   wire.position.set(x,y+DISPLAY_LIFT,z+(depth+neck)/2);
   const blocked=collision||!meetsPanel||available!==null&&depth>available;
   wire.material.color.setHex(blocked?0xe64c37:0x00a589);
  }
 }
 const pair=host?.querySelector('#din-adapter-pair');
 if(pair)pair.textContent=collision?`Два корпуса перекрываются на ${format(sharedWidth,2)} мм по ширине.`:
  left?.validDepth&&right?.validDepth?'Два корпуса помещаются рядом по ширине.':'';
}
function mountDinAdapterFit(container){
 const fields=dinAdapterFields.map(([key,label,max])=>
  `<label>${label}, мм<input type="number" data-adapter-field="${key}" min="${key==='neck'?0:.1}" max="${max}" step="any" inputmode="decimal"></label>`).join('');
 container.insertAdjacentHTML('beforeend',`<details class="rear-cable-fit" id="din-adapter-fit">
  <summary>Примерить блоки питания</summary>
  <p class="hint">Ширина и высота корпуса считаются от центра вилки. Вылет измеряйте от лица розетки до дальнего края. Отступом укажите длину узкой шейки до начала широкого корпуса. Примерка рассчитывает прямоугольный габарит при закрытой двери.</p>
  ${[0,1].map(index=>`<fieldset data-din-adapter="${index}"><legend>${index===0?'Левая':'Правая'} розетка</legend>
  <div class="rear-cable-fields">${fields}</div><p class="hint" data-din-adapter-result="${index}" role="status"></p></fieldset>`).join('')}
  <p class="hint" id="din-adapter-pair" role="status"></p>
  <label><input id="din-adapter-preview" type="checkbox"> Показать габариты в 3D</label>
 </details>`);
 const host=container.querySelector('#din-adapter-fit'),preview=host.querySelector('#din-adapter-preview');
 preview.checked=dinAdapterPreview;
 host.open=dinAdapterInputs.some(input=>Number.isFinite(input.width));
 for(const [index,box] of [...host.querySelectorAll('[data-din-adapter]')].entries()){
  const inputs=[...box.querySelectorAll('[data-adapter-field]')];
  for(const field of inputs)field.value=dinAdapterInputs[index][field.dataset.adapterField]??'';
  box.addEventListener('input',()=>{
   Object.assign(dinAdapterInputs[index],readDinAdapter(Object.fromEntries(inputs.map(field=>
    [field.dataset.adapterField,field.validity.valid?field.valueAsNumber:null]))));
   renderDinAdapterFit();
  });
 }
 preview.addEventListener('change',()=>{dinAdapterPreview=preview.checked;renderDinAdapterFit()});
 host.addEventListener('toggle',renderDinAdapterFit);
}
function estimateRackMountDepth(frontToWallMm,rearToWallMm){
 if(!Number.isFinite(frontToWallMm)||!Number.isFinite(rearToWallMm)||rearToWallMm<0||frontToWallMm<=rearToWallMm)return null;
 const spanMm=frontToWallMm-rearToWallMm;
 const [min,max]=supportRailKit.mountRangeMm;
 const nvr=data.find(device=>device.id==='nvr32');
 const chassisBehindFront=frontRailFaceZ-equipmentEnvelope(nvr).minZ;
 const overlapMm=Math.min(nvrRearSupportKit.depthMm,chassisBehindFront+nvrRearSupportKit.depthMm-rackRailThickness-cageClipFrontProjection-spanMm);
 const baseline=cabinetMountDepth();
 const frontShiftMm=frontToWallMm-baseline.frontToWallMm,rearShiftMm=rearToWallMm-baseline.rearToWallMm;
 const slotTravelMm=profileMountSlotLength/2-profileMountScrewRadius;
 const pduClearance=pduRearClearance(rearShiftMm);
 return {
  spanMm,eatonSpanFits:spanMm>=min&&spanMm<=max,
  frontShiftMm,rearShiftMm,slotTravelMm,
  frontSlotFits:Math.abs(frontShiftMm)<=slotTravelMm+1e-8,
  rearSlotFits:Math.abs(rearShiftMm)<=slotTravelMm+1e-8,
  doorGap:frontDoorFitAfterShift(frontShiftMm),
  nvrBearing:nvrSupportBearing(nvr,overlapMm,inspectSupportFit(nvr).spacerMm),
  nvrToWallMm:frontToWallMm-chassisBehindFront,
  pduToWallMm:pduClearance.wallMm,
  pduRearClearance:pduClearance
 };
}
function frontDoorFitAfterShift(frontShiftMm){
 const gap=currentFrontDoorFit().assembly;
 return gap?{...gap,mm:gap.mm-frontShiftMm}:null;
}
function nvrSupportContactText(fit){
 const mm=value=>format(Math.abs(value),2);
 if(fit.contactType==='interference')return `Полка пересекает днище по высоте на ${mm(fit.spacerMm)} мм`;
 if(fit.contactType==='shelf')return `Две площадки по ${mm(fit.contactWidthMm)} × ${mm(fit.contactLengthMm)} мм`;
 if(fit.contactType==='spacer'){
  return `Две проставки по ${mm(fit.padWidthMm)} × ${mm(fit.padLengthMm)} мм, высота ${mm(fit.spacerMm)} мм`;
 }
 return fit.overlapMm>0?'Для проставки модели не хватает длины перекрытия':'Опорной площадки нет';
}
function readRackDepthInputs(){
 const read=id=>{
  const field=document.querySelector(id);
  return field.validity.valid&&Number.isFinite(field.valueAsNumber)?field.valueAsNumber:null;
 };
 return {frontToWallMm:read('#measured-front-depth'),rearToWallMm:read('#measured-rear-depth')};
}
function renderRackDepthResult(){
 const output=document.querySelector('#rack-depth-result');
 const {frontToWallMm,rearToWallMm}=readRackDepthInputs();
 if(frontToWallMm===null||rearToWallMm===null){
  output.innerHTML='<p class="hint">Введите оба замера для расчёта.</p>';
  return;
 }
 const result=estimateRackMountDepth(frontToWallMm,rearToWallMm);
 if(!result){
  output.innerHTML='<p class="hint">Расстояние от передних профилей до стенки должно быть больше, чем от задних.</p>';
  return;
 }
 const mm=value=>`${format(Math.abs(value),2)} мм`;
 const line=(label,value)=>`<div class="prop"><span>${label}</span><b>${value}</b></div>`;
 const shift=(value,fits)=>`${value===0?'0 мм':`${mm(value)} ${value>0?'к двери':'к задней стенке'}`} · ${fits?'в пазу модели':'вне паза модели'}`;
 const eatonRange=supportRailKit.mountRangeMm.map(value=>format(value,1)).join('–');
 const {nvrBearing}=result;
 const gap=value=>value>=0?mm(value):`Пересечение ${mm(value)}`;
 output.innerHTML=
  line('Передняя пара',shift(result.frontShiftMm,result.frontSlotFits))+
  line('Задняя пара',shift(result.rearShiftMm,result.rearSlotFits))+
  line('До закрытой двери в примерке',result.doorGap?
   `${result.doorGap.mm>=0?mm(result.doorGap.mm):`Наложение ${mm(result.doorGap.mm)}`} · ${result.doorGap.part} / ${result.doorGap.doorSurface}`:'—')+
  line('Пролёт между профилями',mm(result.spanMm))+
  line('Пролёт для Eaton',`${result.eatonSpanFits?'В диапазоне':'Вне диапазона'} ${eatonRange} мм`)+
  line('Полка AD-TEK под NVR',nvrBearing.overlapMm===0?'Нет перекрытия':
   nvrBearing.overlapMm>0?`Заходит на ${mm(nvrBearing.overlapMm)}`:`Не доходит на ${mm(nvrBearing.overlapMm)}`)+
  line('Контакт с днищем в примерке',nvrSupportContactText(nvrBearing))+
  line('Зазор NVR до стенки',result.nvrToWallMm>=0?mm(result.nvrToWallMm):`Пересечение ${mm(result.nvrToWallMm)}`)+
  line('Зазор PDU до стенки',gap(result.pduToWallMm))+
  (result.pduRearClearance.limit==='rear-cable-cover'?line('Зазор PDU до крышки ввода',gap(result.pduRearClearance.availableMm)):'')+
  `<p class="hint">Ход в смоделированном пазу ±${mm(result.slotTravelMm)}. Заводской диапазон не опубликован. Для двери проверяется продольный зазор между сеткой детали и её проекцией на стекло, прижимы или рамку. Размеры заднего PDU оценочные.</p>`;
}
const rackDepthControl=document.querySelector('#rack-depth-check');
const rackModelDepth=cabinetMountDepth();
document.querySelector('#rack-depth-model').textContent=`Проём между профилями ${format(rackOpeningWidth)} мм. Между осями отверстий ${format(rackHoleCenterSpacing,1)} мм. Расстояния в 3D до стенки: спереди ${format(rackModelDepth.frontToWallMm,2)} мм, сзади ${format(rackModelDepth.rearToWallMm,2)} мм. Пролёт ${format(supportRailKit.depthMm,2)} мм.`;
rackDepthControl.addEventListener('input',renderRackDepthResult);
document.querySelector('#use-model-depth').onclick=()=>{
 document.querySelector('#measured-front-depth').value=rackModelDepth.frontToWallMm;
 document.querySelector('#measured-rear-depth').value=rackModelDepth.rearToWallMm;
 renderRackDepthResult();
};
renderRackDepthResult();
const supportSteel = mat('#a4aaad',.64,.51);
const supportShim = mat('#505457',.7,.32);
const equipmentSupports = new THREE.Group();
equipmentSupports.name='Equipment support rails';
rack.add(equipmentSupports);

function addNvrRearSupport(device){
 const kit=new THREE.Group();
 kit.name=nvrRearSupportKit.model;
 kit.userData.supports=device.id;
 const {shelfTopMm,spacerMm,padWidthMm,padLengthMm}=inspectSupportFit(device);
 const depth=nvrRearSupportKit.depthMm,thickness=2,width=nvrSupportShelfWidth,wallX=nvrSupportWebX;
 const steel=mat('#222528',.83,.12);
 const bendRadius=3.5,bendCenterX=wallX+thickness-bendRadius;
 const bendCenterY=shelfTopMm-thickness+bendRadius;
 const web=new THREE.Shape();
 web.moveTo(0,0);web.lineTo(depth,0);web.lineTo(depth,33-bendRadius);
 web.quadraticCurveTo(depth,37-bendRadius,depth-3,37-bendRadius);
 web.lineTo(0,42-bendRadius);web.closePath();
 const webGeometry=new THREE.ExtrudeGeometry(web,{depth:thickness,bevelEnabled:false});
 webGeometry.rotateY(-Math.PI/2);
 const bend=new THREE.Shape();
 bend.absarc(bendCenterX,bendCenterY,bendRadius,-Math.PI/2,0,false);
 const insideRadius=bendRadius-thickness;
 bend.lineTo(bendCenterX+insideRadius,bendCenterY);
 bend.absarc(bendCenterX,bendCenterY,insideRadius,0,-Math.PI/2,true);
 bend.closePath();
 const bendGeometry=new THREE.ExtrudeGeometry(bend,{depth,bevelEnabled:false,curveSegments:10});
 const ledge=new THREE.Shape(),innerX=wallX-width,corner=2.5;
 ledge.moveTo(innerX+corner,0);ledge.lineTo(bendCenterX,0);ledge.lineTo(bendCenterX,-depth);
 ledge.lineTo(innerX+corner,-depth);ledge.quadraticCurveTo(innerX,-depth,innerX,-depth+corner);
 ledge.lineTo(innerX,-corner);ledge.quadraticCurveTo(innerX,0,innerX+corner,0);ledge.closePath();
 const ledgeGeometry=new THREE.ExtrudeGeometry(ledge,{depth:thickness,bevelEnabled:false,curveSegments:8});
 ledgeGeometry.rotateX(-Math.PI/2);
 const mountCenterY=uY(device.u,U),rearFaceBack=rearRailFaceZ-rackRailThickness;
 const flangeHalfHeight=21.75;
 const flange=new THREE.Shape();
 flange.moveTo(-10,-flangeHalfHeight);flange.lineTo(9,-flangeHalfHeight);
 flange.quadraticCurveTo(11,-flangeHalfHeight,11,-flangeHalfHeight+2);
 flange.lineTo(11,flangeHalfHeight-2);flange.quadraticCurveTo(11,flangeHalfHeight,9,flangeHalfHeight);
 flange.lineTo(-10,flangeHalfHeight);flange.closePath();
 for(const y of [supportRowOffsets[0],supportRowOffsets[2]])addHorizontalSlot(flange,0,y,9.2,3.25);
 const flangeGeometry=new THREE.ExtrudeGeometry(flange,{depth:thickness,bevelEnabled:false});
 for(const side of [-1,1]){
  const profileMesh=new THREE.Mesh(webGeometry,steel);
  profileMesh.name='Folded rear support web';
  profileMesh.position.set(side*(wallX+thickness),bendCenterY,nvrSupportSeatZ);
  profileMesh.scale.x=side;profileMesh.castShadow=profileMesh.receiveShadow=true;
  kit.add(profileMesh);
  const fold=new THREE.Mesh(bendGeometry,steel);
  fold.name='Rear support formed lower bend';
  fold.scale.x=side;fold.position.z=nvrSupportSeatZ;kit.add(fold);
  const shelf=new THREE.Mesh(ledgeGeometry,steel);
  shelf.name='Rear bearing ledge';
  shelf.scale.x=side;shelf.position.set(0,shelfTopMm-thickness,nvrSupportSeatZ);
  shelf.castShadow=shelf.receiveShadow=true;kit.add(shelf);
  const mount=new THREE.Mesh(flangeGeometry,steel);
  mount.name='Rear support mounting flange';
  mount.position.set(side*rackHoleCenterX,mountCenterY,nvrSupportSeatZ-thickness);
  mount.scale.x=side;kit.add(mount);
  for(const y of [supportRowOffsets[0],supportRowOffsets[2]]){
   const fastener=rackHardware(kit,'M6 · AD-TEK rear support');
   fastener.position.set(side*rackHoleCenterX,mountCenterY+y,rearFaceBack);
   fastener.rotation.y=Math.PI;
   const boltSeat=thickness+cageClipFrontProjection;
   addRackNutAndShank(fastener,0,0,0,boltSeat+frontWasherThickness,boltShank,true);
   addFrontRackBoltHead(fastener,0,0,boltSeat);
  }
  if(padLengthMm){
   const padZ=nvrSupportSeatZ+depth-nvrPadTipInset-padLengthMm/2;
   const pad=box(kit,padWidthMm,spacerMm,padLengthMm,side*(wallX-17),shelfTopMm+spacerMm/2,padZ,supportShim);
   pad.name='Provisional rear bearing spacer';
  }
 }
 equipmentSupports.add(kit);
}

function addEquipmentSupport(d){
 if(d.id==='nvr32'){addNvrRearSupport(d);return;}
 const kit=new THREE.Group();
 kit.name=`4POSTRAILKITWM · ${d.id}`;
 kit.userData.supports=d.id;
 kit.position.set(0,uY(d.u,mountUnits(d)*U)+rackOffsetY(d),equipmentMountZ);
 const frontZ=frontRailFaceZ-equipmentMountZ, rearZ=rearRailFaceZ-equipmentMountZ;
 const unitBottom=-mountUnits(d)*U/2-rackOffsetY(d);
 const shelfTop=unitBottom+upsLedge.heightAboveUnitBottom, thickness=supportRailThickness;
 const earHeight=43.68, earWidth=13.89, holeX=rackHoleCenterX;
 const {innerWallX,length:shelfLength,width:shelfWidth,frontInset,reliefCenters,reliefLength,reliefWidth,reliefEdgeInset}=upsLedge;
 const shelfFront=frontZ-frontInset,shelfBack=shelfFront-shelfLength;
 const rearExtensionFront=shelfBack+132;
 const [lowerRow,earCenterY,upperRow]=supportFrontRows(d);

 // The ledge has two square-edged reliefs next to the upright. Their
 // positions are read from the drawing, and the small forming radii are estimated.
 const shelfShape=new THREE.Shape();
 shelfShape.moveTo(0,0);
 shelfShape.lineTo(shelfLength,0);
 shelfShape.lineTo(shelfLength,shelfWidth);
 shelfShape.lineTo(0,shelfWidth);
 shelfShape.closePath();
 for(const center of reliefCenters)addRectHole(shelfShape,center,shelfWidth-reliefWidth/2-reliefEdgeInset,reliefLength,reliefWidth);
 const shelfGeometry=new THREE.ExtrudeGeometry(shelfShape,{depth:thickness,bevelEnabled:false});
 for(const side of [-1,1]){
  const rail=new THREE.Group();
  rail.name=side<0?'Left adjustable support':'Right adjustable support';
  kit.add(rail);
  const shelf=new THREE.Mesh(shelfGeometry,supportSteel);
  shelf.name='Punched support ledge';
  shelf.position.set(side*(innerWallX-shelfWidth),shelfTop-thickness,shelfBack);
  shelf.rotation.set(-Math.PI/2,0,Math.PI/2);
  shelf.scale.x=-1;
  shelf.scale.y=-side;
  shelf.castShadow=shelf.receiveShadow=true;
  rail.add(shelf);
  box(rail,thickness,34.92,shelfFront-shelfBack,side*(innerWallX+thickness/2),shelfTop+17.46,(shelfFront+shelfBack)/2,supportSteel);
  box(rail,thickness,31.14,rearExtensionFront-rearZ,side*(innerWallX+1.5*thickness),shelfTop+15.57,(rearExtensionFront+rearZ)/2,supportSteel);
  box(rail,thickness,34.92,frontInset,side*(innerWallX+thickness/2),shelfTop+17.46,(shelfFront+frontZ)/2,supportSteel);
  for(const center of reliefCenters){
   const z=shelfBack+center;
   box(rail,1.1,25.9,24,side*(innerWallX+3.55),shelfTop+12.95,z,supportSteel);
  }
  const bracketCenterX=side*(innerWallX+thickness+earWidth/2);
  const earShape=new THREE.Shape();
  earShape.moveTo(-earWidth/2,-earHeight/2);
  earShape.lineTo(earWidth/2,-earHeight/2);
  earShape.lineTo(earWidth/2,earHeight/2);
  earShape.lineTo(-earWidth/2,earHeight/2);
  earShape.closePath();
  for(const y of supportRowOffsets)addRoundHole(earShape,side*holeX-bracketCenterX,y,3.15);
  const earGeometry=new THREE.ExtrudeGeometry(earShape,{depth:thickness,bevelEnabled:false});
  for(const [z,name] of [[frontZ,'Front'],[rearZ,'Rear']]){
   const ear=new THREE.Mesh(earGeometry,supportSteel);
   ear.name=`${name} mounting flange`;
   // The front flange sits inside the post, behind the original device ears.
   ear.position.set(bracketCenterX,earCenterY,z+(name==='Front'?-rackRailThickness-thickness:0));
   rail.add(ear);
  }
  for(const y of [lowerRow,upperRow]){
   const x=side*holeX;
   const rearFastener=rackHardware(rail,'M6 · Eaton rear support');
   addRackNutAndShank(rearFastener,x,y,rearZ,rearZ+2.3);
   cylinder(rearFastener,5.1,.9,x,y,rearZ+1.9,boltWasher,'z');
   cylinder(rearFastener,4.1,1.65,x,y,rearZ+3,boltHead,'z');
   box(rearFastener,3.5,.6,.2,x,y,rearZ+3.9,boltRecess,{shadow:false});
   if(d.id==='ups'){
    const frontFastener=rackHardware(rail,'M6 · Eaton front support');
    frontFastener.position.set(x,y,frontZ);
    const head=new THREE.Group();
    head.name='M6 head and cup washer';
    frontFastener.add(head);
    const washerShape=new THREE.Shape();
    washerShape.absarc(0,0,supportWasherRadius,0,Math.PI*2,false);
    addRoundHole(washerShape,0,0,3.1);
    const washer=new THREE.Mesh(new THREE.ExtrudeGeometry(washerShape,{depth:1,bevelEnabled:false}),supportSteel);
    head.add(washer);
    cylinder(head,4.15,2,0,0,2,boltHead,'z');
    for(const [w,h] of [[3.8,.65],[.65,3.8]])box(head,w,h,.2,0,0,3.03,boltRecess,{shadow:false});
    // The shaft enters the threaded block behind the support flange.
    const threadedBlock=new THREE.Mesh(cageNutGeometry,cageNutMaterial);
    threadedBlock.position.z=-rackRailThickness-thickness-cageNutDepth;
    frontFastener.add(threadedBlock);
    const shank=cylinder(frontFastener,2.8,1,0,0,0,boltShank,'z');
    (kit.userData.frontFasteners??=[]).push({head,shank});
   }
  }
 }
 equipmentSupports.add(kit);
}

function equipmentShape(d){let g=new THREE.Group();g.userData.id=d.id;
if(d.id==='fan'){
 g.name='temporary-fan-placeholder';g.userData.placeholder=true;
 const material=coated('#202326',.72,.24);
 const {minY,maxZ}=equipmentEnvelope(d);
 g.position.set(0,minY+d.height/2,maxZ);
 box(g,d.width,d.height,d.depth,0,0,-d.depth/2,material,{shadow:true});
 return g;
}
const finishById={ventBlank:'#17191b',ventBlank2:'#17191b',patch1:'#111315',patch2:'#111315',org1:'#141617',org2:'#141617',nvr16:'#17191b',nvr32:'#17191b',din:'#111315'};
const isDahua=d.id.startsWith('dahua')||d.id==='gigabit';
const chassisMaterial=isDahua?powderCoatedSteel(d.id==='gigabit'?'#28292b':'#303032'):d.id==='ups'?powderCoatedSteel('#191a1b',.85):coated(finishById[d.id]||'#191b1d',.42,.32);
const isDirectMountPatch=d.id==='patch1'||d.id==='patch2';let body=null;
if(isDirectMountPatch){
 // One continuous punched front sheet, including both fixing ends. A narrower
 // 440 mm rear shell is folded behind it; there are no add-on rack ears.
 // The integral black face sheet must sit in front of the silver rack profile;
 // otherwise the profile reads as a wide silver mounting ear in the front view.
 const t=integralSheetThickness,rearWidth=440,frontZ=patchSheetFrontZ,shellDepth=d.depth+frontZ-t,shellZ=(-d.depth+frontZ-t)/2;
 box(g,rearWidth-2*t,t,shellDepth,0,d.height/2-t/2,shellZ,chassisMaterial);
 box(g,rearWidth-2*t,t,shellDepth,0,-d.height/2+t/2,shellZ,chassisMaterial);
 for(const side of [-1,1])box(g,t,d.height-2*t,shellDepth,side*(rearWidth/2-t/2),0,shellZ,chassisMaterial);
 const rearWeb=new THREE.Shape();
 rearWeb.moveTo(-rearWidth/2,-d.height/2);rearWeb.lineTo(rearWidth/2,-d.height/2);
 rearWeb.lineTo(rearWidth/2,d.height/2);rearWeb.lineTo(-rearWidth/2,d.height/2);rearWeb.closePath();
 addRectHole(rearWeb,0,0,418,14);
 const rearSheet=new THREE.Mesh(new THREE.ExtrudeGeometry(rearWeb,{depth:t,bevelEnabled:false}),chassisMaterial);
 rearSheet.name='KRAULER rear folded IDC access';rearSheet.position.z=-d.depth;g.add(rearSheet);
 const terminationHousing=mat('#e8dfcd',.71,.02),terminationSeat=mat('#363938',.75,.04);
 for(let port=1;port<=24;port++){
  const x=patchJackX(port),z=-d.depth+t+3;
  box(g,11,9,6,x,0,z,terminationHousing,{shadow:false}).name='IDC termination block '+port;
  for(const y of [-2,2])box(g,8,1.45,.5,x,y,z-3.18,terminationSeat,{shadow:false});
 }
 const face=integralRackFace(d.width,d.height,rackOffsetY(d));
 for(let port=1;port<=24;port++)addRectHole(face,patchJackX(port),0,13,10.1);
 const faceMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(face,{depth:t,bevelEnabled:false}),chassisMaterial);
 faceMesh.position.z=frontZ-t;faceMesh.castShadow=true;g.add(faceMesh);body=faceMesh;
}else if(isDahua){
 const isSg=d.id==='gigabit';
 const sheet=1,halfHeight=d.height/2,lidSeamWidth=1.15,shellWidth=d.width-2*sheet;
 box(g,shellWidth,sheet,d.depth,0,-halfHeight+sheet/2,-d.depth/2,chassisMaterial);
 box(g,shellWidth,sheet,d.depth-lidSeamWidth,0,halfHeight-sheet/2,-(d.depth+lidSeamWidth)/2,chassisMaterial).name='Dahua matte top cover';
 // A shallow overlap behind the seam closes the shell under the folded lid.
 box(g,shellWidth,.65,lidSeamWidth+1,0,halfHeight-1.18,-lidSeamWidth/2,
  powderCoatedSteel('#121416'),{shadow:false}).name='Dahua recessed lid seam';
 if(isSg)addSg1016Rear(g,d,chassisMaterial);
 else box(g,d.width-2*sheet,d.height-2*sheet,sheet,0,0,-d.depth+sheet/2,chassisMaterial);
 // The front skin is punched around each port bank. Only folded perimeter
 // returns join it to the chassis; a solid plate here occludes the wells.
 const rimDepth=3.75;
 for(const side of [-1,1]){
  box(g,d.width-2*sheet,sheet,rimDepth,0,side*(halfHeight-sheet/2),rimDepth/2,chassisMaterial).name='Dahua front horizontal return';
  box(g,sheet,d.height,rimDepth,side*(d.width/2-sheet/2),0,rimDepth/2,chassisMaterial).name='Dahua front side return';
 }
 const screw=mat('#636a6d',.42,.64),slot=mat('#252a2c',.54,.38);
 const inner=mat('#101314',.78,.24);
 for(const side of [-1,1]){
  const wall=new THREE.Shape();
  wall.moveTo(-d.depth/2,-halfHeight);
  wall.lineTo(d.depth/2,-halfHeight);
  wall.lineTo(d.depth/2,halfHeight);
  wall.lineTo(-d.depth/2,halfHeight);
  wall.closePath();
  for(const y of dahuaEarFixing.sideYs)addRoundHole(wall,d.depth/2+dahuaEarFixing.sideZ,y,dahuaEarFixing.holeRadius);
  if(isSg){
   const rows=[6,7,8,9,10,11,10,9,8,7,6];
   rows.forEach((count,row)=>{
    for(let col=0;col<count;col++){
     const u=d.depth/2-85+(col-(count-1)/2)*3.3;
     addRoundHole(wall,u,(row-5)*2.8,1.23);
    }
   });
  }else if(side<0){
   // The left vent is the long field shown on the dimensional drawing.
   for(let row=0;row<7;row++)for(let col=0;col<45;col++){
    addRoundHole(wall,-2+(col-22)*3.08+(row%2?1.54:0),2+(row-3)*3.1,1.13);
   }
  }else{
   // The right side in the product photo has two separate punched guards.
   for(const z of poeFanCenters)for(let row=-4;row<=4;row++)for(let col=-4;col<=4;col++){
    const u=col*4.35+(Math.abs(row)%2?2.175:0),y=row*3.8;
    if(u*u+y*y>16*16)continue;
    const aperture=new THREE.Path();
    for(let point=0;point<6;point++){
     const angle=Math.PI/6+point*Math.PI/3;
     const x=d.depth/2+z+u+2*Math.cos(angle),v=y+2*Math.sin(angle);
     if(point===0)aperture.moveTo(x,v);else aperture.lineTo(x,v);
    }
    aperture.closePath();
    wall.holes.push(aperture);
   }
  }
  const wallGeometry=new THREE.ExtrudeGeometry(wall,{depth:sheet,bevelEnabled:false,curveSegments:4});
  const sideWall=new THREE.Mesh(wallGeometry,chassisMaterial);
  sideWall.rotation.y=-Math.PI/2;
  sideWall.position.set(side*d.width/2+(side<0?sheet:0),0,-d.depth/2);
  sideWall.castShadow=true;
  g.add(sideWall);
  const screwPositions=isSg?[-127.5,-37.5]:side<0?[-193,-107,-38]:[-186,-109,-32];
  for(const z of screwPositions){
   const y=-15.5;
   cylinder(g,2.55,.48,side*(d.width/2+.23),y,z,screw,'x');
   box(g,.20,.48,2.55,side*(d.width/2+.49),y,z,slot,{shadow:false});
   box(g,.20,2.55,.48,side*(d.width/2+.49),y,z,slot,{shadow:false});
  }
  if(isSg||side<0)cylinder(g,1.15,.25,side*(d.width/2+.12),0,-24.5,slot,'x');
 }
 if(isSg){
  box(g,d.width-18,32,41,0,0,-85,inner,{shadow:false});
 }else{
  box(g,d.width-22,36,150,0,0,-112,inner,{shadow:false});
  for(const [index,z] of poeFanCenters.entries())addAxialFan(g,d.width/2-2.2,0,z,{yaw:Math.PI/2,radius:16,period:7900+index*620});
 }
}else if(d.id==='nvr16'||d.id==='nvr32'){
 addNvrChassis(g,d);
}else if(d.id==='ups'){
 const sheet=1.2;
 const shellDepth=d.depth+1.5,shellZ=(1.5-d.depth)/2;
 for(const y of [-d.height/2+sheet/2,d.height/2-sheet/2]){
  box(g,d.width,sheet,shellDepth,0,y,shellZ,chassisMaterial);
 }
 const wallShape=new THREE.Shape(),halfHeight=d.height/2-sheet;
 wallShape.moveTo(-1.5,-halfHeight);wallShape.lineTo(d.depth,-halfHeight);
 wallShape.lineTo(d.depth,halfHeight);wallShape.lineTo(-1.5,halfHeight);wallShape.closePath();
 for(const y of upsEarFixing.sideYs)for(const depth of upsEarFixing.depths){
  addRoundHole(wallShape,depth,y,upsEarFixing.holeRadius);
 }
 const wallGeometry=new THREE.ExtrudeGeometry(wallShape,{depth:sheet,bevelEnabled:false,curveSegments:16});
 wallGeometry.rotateY(Math.PI/2);
 for(const side of [-1,1]){
  const wall=new THREE.Mesh(wallGeometry,chassisMaterial);
  wall.name='ExeGate side panel with mounting bores';
  wall.position.x=side*(d.width/2-sheet);
  wall.scale.x=side;wall.castShadow=true;wall.receiveShadow=true;
  g.add(wall);
 }
 addUpsRear(g,d,chassisMaterial);
}else if(!(d.id==='din'||d.id==='fan'||d.id==='ventBlank'||d.id==='ventBlank2'||d.id.startsWith('org')))body=box(g,d.width,d.height,d.depth,0,0,-d.depth/2,chassisMaterial);if(body)body.userData.pick=d.id;let faceZ=2;
if(d.id==='din'){
 const trayW=d.width-38,trayH=d.height-2,backZ=dinFaceZ-d.depth,metal=1.5;
 const frontBack=dinFaceZ-dinCoverThickness,railFace=frontRailFaceZ-equipmentMountZ;
 const panelSheet=(parent,shape,z,depth,name,material=dinShell)=>{
  const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:8}),material);
  mesh.name=name;mesh.position.z=z;mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);
 };
 const trayBack=new THREE.Shape();
 trayBack.moveTo(-trayW/2,-trayH/2);trayBack.lineTo(trayW/2,-trayH/2);
 trayBack.lineTo(trayW/2,trayH/2);trayBack.lineTo(-trayW/2,trayH/2);trayBack.closePath();
 for(const x of [-106,106])for(const y of [-49,49])addHorizontalSlot(trayBack,x,y,200,7.5);
 for(const x of [-133,-44,44,133])for(const y of [-29,29])addHorizontalSlot(trayBack,x,y,10,1.9);
 const railScrewXs=[-147,0,147];
 for(const x of railScrewXs)addRoundHole(trayBack,x,0,2.45);
 panelSheet(g,trayBack,backZ,metal,'CMO rear tray with punched cable entries and mounting holes');
 const trayDepth=frontBack-backZ-metal,wallZ=backZ+metal+trayDepth/2;
 for(const side of [-1,1]){
  box(g,trayW,metal,trayDepth,0,side*(trayH/2-metal/2),wallZ,dinShell);
  box(g,metal,trayH-2*metal,trayDepth,side*(trayW/2-metal/2),0,wallZ,dinShell);
 }
 const frame=dinPanelOutline(d.width,d.height,rackOffsetY(d));
 addRectHole(frame,0,0,trayW-3,trayH-3);
 const bracketBack=railFace+cageClipFrontProjection;
 panelSheet(g,frame,bracketBack,frontBack-bracketBack,'CMO fixed tray mounting flanges');
 // The actual aperture is undimensioned; this one clears the 389.5 mm row.
 const shape=dinPanelOutline(d.width,d.height,rackOffsetY(d));
 addRectHole(shape,0,0,395,46.6);
 const cover=new THREE.Group();cover.name='CMO removable DIN cover';
 g.userData.dinCover=cover;g.add(cover);
 panelSheet(cover,shape,frontBack,dinCoverThickness,'CMO faceplate with open rack slots',dinFront);
 for(const side of [-1,1])box(cover,trayW-2,.9,6,0,side*(d.height/2-.7),frontBack-3,dinFront);

 // TS35 web with punched slots, two folded flanges and three rear supports.
 const railWeb=new THREE.Shape();
 railWeb.moveTo(-195,-12.5);railWeb.lineTo(195,-12.5);railWeb.lineTo(195,12.5);railWeb.lineTo(-195,12.5);railWeb.closePath();
 for(let x=-168;x<=168;x+=21)addHorizontalSlot(railWeb,x,0,11,2.35);
 const railBack=dinRailLipFrontZ-7.5,railThickness=1.2;
 panelSheet(g,railWeb,railBack,railThickness,'TS35 slotted web',dinRail);
 for(const side of [-1,1]){
  const flange=new THREE.Shape();
  const section=[[12.4,railBack],[14.7,railBack+1.85],[14.7,dinRailLipBackZ],[dinRailHalfHeight,dinRailLipBackZ],
   [dinRailHalfHeight,dinRailLipFrontZ],[13.5,dinRailLipFrontZ],[13.5,railBack+2.4],[12.4,railBack+railThickness]];
  section.forEach(([y,z],i)=>i?flange.lineTo(side*y,z):flange.moveTo(side*y,z));flange.closePath();
  const geometry=new THREE.ExtrudeGeometry(flange,{depth:390,bevelEnabled:false});
  geometry.applyMatrix4(new THREE.Matrix4().set(0,0,1,-195,1,0,0,0,0,1,0,0,0,0,0,1));
  const railLip=new THREE.Mesh(geometry,dinRail);railLip.name='TS35 folded edge';g.add(railLip);
 }
 const postDepth=railBack-(backZ+metal);
 const postShape=new THREE.Shape();
 postShape.absarc(0,0,5.8,0,Math.PI*2,false);
 addRoundHole(postShape,0,0,2.3);
 const postGeometry=new THREE.ExtrudeGeometry(postShape,{depth:postDepth,bevelEnabled:false,curveSegments:16});
 const nutShape=new THREE.Shape();
 for(let i=0;i<6;i++){
  const angle=i*Math.PI/3,px=3.55*Math.cos(angle),py=3.55*Math.sin(angle);
  if(i===0)nutShape.moveTo(px,py);else nutShape.lineTo(px,py);
 }
 nutShape.closePath();
 addRoundHole(nutShape,0,0,2.15);
 const nutDepth=2.05;
 const nutGeometry=new THREE.ExtrudeGeometry(nutShape,{depth:nutDepth,bevelEnabled:false,curveSegments:16});
 const railFront=railBack+railThickness,shankTip=backZ-nutDepth-.35;
 for(const x of railScrewXs){
  const spacer=new THREE.Mesh(postGeometry,earMetal);
  spacer.name='TS35 bored mounting spacer';spacer.position.set(x,0,backZ+metal);g.add(spacer);
  const nut=new THREE.Mesh(nutGeometry,earMetal);
  nut.name='TS35 rear retaining nut';nut.position.set(x,0,backZ-nutDepth);g.add(nut);
  cylinder(g,2.1,railFront-shankTip,x,0,(railFront+shankTip)/2,boltHead,'z').name='TS35 continuous mounting shank';
  cylinder(g,3.65,1.4,x,0,railFront+.7,boltHead,'z').name='TS35 rail screw head';
  for(const [w,h] of [[3.5,.55],[.55,3.5]])box(g,w,h,.06,x,0,railFront+1.42,boltRecess,{shadow:false});
 }
}else if(d.id==='fan'){
 // Keep the 1U rack ears on the EIA hole axis; the retailer lists a 55 mm
 // case for a 1U assembly, so raise the product envelope just enough to clear
 // the 1U SYSMATRIX blank immediately below it.
 const fanBody=new THREE.Group();fanBody.position.y=(d.height-U)/2;g.add(fanBody);
 // PVC-1U-2 has a shallow tray: two axial fans are mounted on its TOP face;
 // its front edge carries the centered digital thermostat, not fan apertures.
 const fanBlack=mat('#07090a',.56,.22),fanEdge=mat('#202426',.42,.48),fanRotor=mat('#141819',.08,.86),fanHub=mat('#252a2b',.18,.72);
 // Folded tray shell. The top is built as a frame around two 112 mm openings,
 // so the impellers sit visibly below the protective wire grilles.
 box(fanBody,d.width-4,2,d.depth-4,0,-d.height/2+1,-d.depth/2,chassisMaterial);
 for(const x of [-d.width/2+1,d.width/2-1])box(fanBody,2,d.height-4,d.depth-4,x,0,-d.depth/2,chassisMaterial);
 box(fanBody,d.width-4,d.height-4,2,0,0,-1,chassisMaterial);
 box(fanBody,d.width-4,d.height-4,2,0,0,-d.depth+1,chassisMaterial);
 const topY=d.height/2-1;
 for(const [length,z] of [[69,-34.5],[69,-215.5]])box(fanBody,d.width-4,2,length,0,topY,z,chassisMaterial);
 for(const [width,x] of [[53,-178.5],[80,0],[53,178.5]])box(fanBody,width,2,112,x,topY,-125,chassisMaterial);
 box(fanBody,d.width-4,d.height-6,2,0,0,faceZ,mat('#111315',.52,.3));
 // Thermostat bezel and red LED display, based on the front elevation in the vendor photo.
 box(fanBody,70,28,1.8,0,0,faceZ+1.4,mat('#282c2d',.38,.42));
 box(fanBody,34,19,1,-11,1,faceZ+2.45,fanBlack,{shadow:false});
 const tc=document.createElement('canvas');tc.width=340;tc.height=180;const tx=tc.getContext('2d');
 const thermoTex=new THREE.CanvasTexture(tc);thermoTex.colorSpace=THREE.SRGBColorSpace;fanThermostatScreen={ctx:tx,texture:thermoTex};fanThermostatHigh=false;fanThermostatTick=performance.now()+2500;updateFanThermostat(26.5);
 const thermoFace=new THREE.Mesh(new THREE.PlaneGeometry(32,17),new THREE.MeshBasicMaterial({map:thermoTex,toneMapped:false}));thermoFace.position.set(-11,1,faceZ+3.15);fanBody.add(thermoFace);
 for(let i=0;i<4;i++){const bx=12+(i%2)*9,by=5-Math.floor(i/2)*9;box(fanBody,5,5,1.2,bx,by,faceZ+3.1,fanEdge,{shadow:false});box(fanBody,2,1,0.4,bx,by,faceZ+3.85,silver,{shadow:false});}
 box(fanBody,2,d.height-8,2,-d.width/2+2,0,faceZ,fanEdge);box(fanBody,2,d.height-8,2,d.width/2-2,0,faceZ,fanEdge);
 // Two 120-ish axial fan assemblies lie flat under concentric curved-slot guards.
 const fanTop=d.height/2+.45,fanZ=-d.depth/2,guardMat=mat('#707778',.58,.62);
 for(const cx of [-96,96]){
  const rotor=new THREE.Group();rotor.position.set(cx,fanTop-5,fanZ);fanBody.add(rotor);
  const bladeShape=new THREE.Shape();bladeShape.moveTo(4,3);bladeShape.bezierCurveTo(12,8,25,25,42,31);bladeShape.bezierCurveTo(35,16,23,4,7,2);bladeShape.closePath();
  const bladeGeo=new THREE.ShapeGeometry(bladeShape,12);
  for(let i=0;i<7;i++){const pivot=new THREE.Group();pivot.rotation.y=i*Math.PI*2/7;const blade=new THREE.Mesh(bladeGeo,fanRotor);blade.rotation.x=-Math.PI/2;blade.castShadow=false;pivot.add(blade);rotor.add(pivot);}
  cylinder(rotor,7,4,0,0,0,fanHub,'y');
  // Five concentric open rings and two support bars reproduce the distinctive grille, not a star-shaped fan face.
  for(const radius of [17,25,33,41,49]){const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,1.7,5,64),guardMat);ring.rotation.x=Math.PI/2;ring.position.set(cx,fanTop+1.4,fanZ);ring.castShadow=false;fanBody.add(ring);}
  box(fanBody,2.2,1.5,92,cx,fanTop+1.8,fanZ,fanEdge,{shadow:false});
  for(const [dx,dz] of [[-55,-55],[55,-55],[-55,55],[55,55]]){cylinder(fanBody,3.4,1.3,cx+dx,fanTop+1.5,fanZ+dz,silver,'y');box(fanBody,3.2,.55,.5,cx+dx,fanTop+2.3,fanZ+dz,boltRecess,{shadow:false});}
 }
 // Tray perimeter screws and shallow folded side lips, as shown in the top/rear product views.
 for(const x of [-194,194])for(const z of [-235,-15])cylinder(fanBody,2.7,1.2,x,fanTop,z,silver,'y');
 // Rear service edge: IEC C14 inlet and two fan rocker switches.
 box(fanBody,30,19,1.5,-20,-2,-d.depth-1,fanEdge);box(fanBody,22,13,1,-20,-2,-d.depth-2,fanBlack);
 for(let i=0;i<3;i++)cylinder(fanBody,2.2,1.1,-26+i*6,-2,-d.depth-2.7,silver,'z');
 for(const x of [48,72]){box(fanBody,15,11,1.5,x,0,-d.depth-1,fanEdge);box(fanBody,10,7,1,x,0,-d.depth-2,black);box(fanBody,5,5,1,x,1.5,-d.depth-2.6,silver);}
}else if(d.id==='ventBlank'||d.id==='ventBlank2'){
 // The factory photo shows a single punched sheet with rounded top/bottom
 // bends ending before the mounting tabs. The three-row grid is user-specified.
 const sheetThickness=integralSheetThickness,panelMountZ=blankSheetFrontZ-sheetThickness;
 const bendWidth=438,bendRadius=2,innerRadius=bendRadius-sheetThickness;
 const flatHeight=d.height-2*bendRadius;
 const bend=new THREE.Shape();
 bend.moveTo(0,0);
 bend.absarc(bendRadius,0,bendRadius,Math.PI,Math.PI/2,true);
 bend.lineTo(d.depth,bendRadius);
 bend.lineTo(d.depth,innerRadius);
 bend.lineTo(bendRadius,innerRadius);
 bend.absarc(bendRadius,0,innerRadius,Math.PI/2,Math.PI,false);
 bend.closePath();
 const bendGeometry=new THREE.ExtrudeGeometry(bend,{depth:bendWidth,bevelEnabled:false,curveSegments:12});
 bendGeometry.rotateY(Math.PI/2);
 bendGeometry.translate(-bendWidth/2,flatHeight/2,blankSheetFrontZ);
 // A small lift uses the existing fastener clearance. Keep the tabs and
 // slots in the unmodified panel stamping, with bolts on the EIA axes.
 const panelShape=integralRackFace(blankPanelWidth,flatHeight,rackOffsetY(d)-blankQ2Lift(d));
 const r=blankCellWidth/Math.sqrt(3),rowPitch=blankCellPitch*Math.sqrt(3)/2;
 for(let row=0;row<3;row++){
  const y=(row-1)*rowPitch,x0=-(blankCellsPerRow-1)*blankCellPitch/2+(row===1?1:-1)*blankCellPitch/4;
  for(let col=0;col<blankCellsPerRow;col++){
   const x=x0+col*blankCellPitch,hex=new THREE.Path();
   for(let k=0;k<6;k++){
    const angle=Math.PI/6+k*Math.PI/3;
    const px=x+r*Math.cos(angle),py=y+r*Math.sin(angle);
    if(k===0)hex.moveTo(px,py);else hex.lineTo(px,py);
   }
   hex.closePath();panelShape.holes.push(hex);
  }
 }
 const perforatedGeo=new THREE.ExtrudeGeometry(panelShape,{depth:sheetThickness,bevelEnabled:false,curveSegments:8});
 perforatedGeo.translate(0,0,panelMountZ);
 // The two sheet returns share the same seam edges as the perforated face.
 const formedSheet=joinBlankSheet(perforatedGeo,bendGeometry,flatHeight/2,bendWidth/2);
 const perforatedFace=new THREE.Mesh(formedSheet,chassisMaterial);
 perforatedFace.name='SYSMATRIX bent one-piece perforated blank';
 perforatedFace.castShadow=perforatedFace.receiveShadow=true;g.add(perforatedFace);
}else if(!isDirectMountPatch&&!d.id.startsWith('org')&&!d.id.startsWith('dahua')&&!['ups','nvr16','nvr32','gigabit'].includes(d.id))box(g,d.width-3,d.height-5,2,0,0,faceZ,frontmat); // face plane toward viewer (+z)
if(d.id.startsWith('dahua')){
 // DH-S3226-24ET-240 fascia reconstructed from Dahua's full-size official render:
 // three 4×2 port bays, white number windows, two combo pairs, two red dual
 // selector blocks, the Link/PoE matrix, PoE-level legend and maker wordmark.
 const fascia=powderCoatedSteel('#292c32',.72),portFrame=mat('#70787c',.49,.59),numberBand=new THREE.MeshBasicMaterial({color:'#f7f6f1',toneMapped:false}),redMark=new THREE.MeshBasicMaterial({color:'#cf3037',toneMapped:false}),dipRed=mat('#bd252a',.36,.16),dipWhite=mat('#e4e7e4',.34,.18),legendInk=mat('#202426',.68,.02),chartLine=mat('#c1c8c9',.42,.34),chartDot=mat('#8b9496',.46,.25);
 const pins=mat('#655c42',.53,.49),shieldDepth=.68;
 const fasciaFrontZ=3.75,fasciaThickness=1.4;
 const inkZ=fasciaFrontZ+.035,numberZ=fasciaFrontZ+.065;
 const mark=(w,h,x,y,material,name)=>{
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);
  plane.position.set(x,y,inkZ);
  plane.name=name;
  g.add(plane);
 };
 const sfpCenters=[32,53],sfpY=-7.5;
 const groupCenters=[-167,-108,-49],groupW=58.7,groupH=24.6,portPitch=14.5;
 const comboCopperCenters=[-9,12],comboCopperY=-5.5;
 const rect=(x,y,w,h)=>{
  const path=new THREE.Shape();
  path.moveTo(x-w/2,y-h/2);path.lineTo(x+w/2,y-h/2);
  path.lineTo(x+w/2,y+h/2);path.lineTo(x-w/2,y+h/2);path.closePath();
  return path;
 };
 const socketSurround=coated('#131619',.65,.23);
 const shieldBackZ=dahuaPoeJackFaceZ-shieldDepth;
 function seatRj45Shield(x,y,width,height){
  // The black surround meets the steel face and overlaps the back of the
  // stamped shield. Keep its inner edge outside the jack openings.
  const surround=rect(x,y,width+.22,height+.36);
  addRectHole(surround,x,y,width-.72,height-.60);
  const backZ=fasciaFrontZ-.1;
  const seat=new THREE.Mesh(new THREE.ExtrudeGeometry(surround,{
   depth:shieldBackZ+.06-backZ,bevelEnabled:false
  }),socketSurround);
  seat.position.z=backZ;
  seat.name='Dahua RJ45 shield seat';
  g.add(seat);
 }
 const face=rect(0,0,d.width-2,d.height-2);
 for(const x of groupCenters)addRectHole(face,x,0,groupW+.14,groupH+.25);
 for(const x of comboCopperCenters)addRectHole(face,x,comboCopperY,RJ45_SIZE.bezelWidth+.2,RJ45_SIZE.bezelHeight+.2);
 for(const x of sfpCenters)addRectHole(face,x,sfpY,14.6,9.5);
 const faceMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(face,{depth:fasciaThickness,bevelEnabled:false}),fascia);
 faceMesh.position.z=fasciaFrontZ-fasciaThickness;
 faceMesh.name='Dahua S3226 front fascia';
 g.add(faceMesh);
 // Scaled from the 4000 px manufacturer fascia: the 24-port bank occupies
 // about 176 mm of the 440 mm front, not half the chassis width.
 for(let gi=0;gi<3;gi++){
  const cx=groupCenters[gi];
  const shield=rect(cx,0,groupW,groupH);
  for(let col=0;col<4;col++){
   const x=cx+(col-1.5)*portPitch,portEven=2+gi*8+col*2,portOdd=portEven-1;
   for(const [n,y,labelY] of [[portEven,5.7,15.1],[portOdd,-5.7,-15.1]]){
    const flipped=y>0;
    const isFirstPair=n<=2,labelMat=isFirstPair?redMark:numberBand;
    mark(portPitch-.65,3.4,x,labelY,labelMat,`Dahua PoE port ${n} printed field`);
    frontPrint(g,String(n),x,labelY,numberZ,12.2,2.35,{color:'#25292b',font:'700',fontSize:140});
    const cordPort=n<=patchBundleSizes[d.id]?{switchId:d.id,port:n}:undefined;
    addRecessedRj45(g,shield,x,y,dahuaPoeJackFaceZ,shieldDepth,flipped,pins,cordPort);
   }
  }
  const metal=new THREE.Mesh(new THREE.ExtrudeGeometry(shield,{depth:shieldDepth,bevelEnabled:false}),[portFrame,jackPlastic]);
  seatRj45Shield(cx,0,groupW,groupH);
  metal.position.z=shieldBackZ;
  metal.name=`S3226 shared PoE shield ${gi+1}`;g.add(metal);
 }
 const printed=(text,x,y,w,h,options={})=>frontPrint(g,text,x,y,inkZ,w,h,
  {color:'#d0d5d5',font:'600',fontSize:128,physicalAspect:true,...options});
 const comboNumber=(port,x,y,type)=>{
  mark(16,2.55,x,y,numberBand,`Dahua ${type} port ${port} printed field`);
  frontPrint(g,String(port),x,y,numberZ,13,2.1,{color:'#25292b',font:'700',fontSize:128,physicalAspect:true});
 };
 // The speed legend begins at the end of the main port bank. A printed
 // bracket groups the copper and fibre rates above the lower combo ports.
 printed('Port 1-24:10/100Mbps (PoE)',.9,16.9,36,2.2,{align:'left'});
 printed('Port 25-26:10/100/1000Mbps',.9,14.2,36,2.2,{align:'left'});
 printed('1000Mbps',11.3,11.5,12.2,2.2);
 const comboInk=new THREE.MeshBasicMaterial({color:'#aeb6b8',toneMapped:false});
 mark(.2,3,19.1,12.85,comboInk,'Dahua Combo bracket');
 for(const y of [11.35,14.35])mark(1.55,.2,18.4,y,comboInk,'Dahua Combo bracket end');
 mark(1.5,.2,19.8,12.85,comboInk,'Dahua Combo bracket tick');
 printed('Combo',25.1,12.85,8.8,2.1);

 for(const [i,x] of comboCopperCenters.entries()){
  const port=25+i,y=comboCopperY,tagY=3.4;
  const shield=rect(x,y,RJ45_SIZE.bezelWidth,RJ45_SIZE.bezelHeight);
  addRecessedRj45(g,shield,x,y,dahuaPoeJackFaceZ,shieldDepth,true,pins);
  const flange=new THREE.Mesh(new THREE.ExtrudeGeometry(shield,{depth:shieldDepth,bevelEnabled:false}),[portFrame,jackPlastic]);
  seatRj45Shield(x,y,RJ45_SIZE.bezelWidth,RJ45_SIZE.bezelHeight);
  flange.name=`Dahua Combo RJ45 shield ${port}`;
  flange.position.z=shieldBackZ;g.add(flange);
  g.userData.serviceJacks??={};
  g.userData.serviceJacks[port]={x,y,z:dahuaPoeJackFaceZ};
  comboNumber(port,x,tagY,'copper');
 }
 const cageShell=mat('#42494b',.45,.67);
 const cageEdge=mat('#8a9090',.39,.73);
 const cageInner=mat('#202729',.64,.45);
 const cageBack=new THREE.MeshBasicMaterial({color:'#07090a'});
 const dustCapRed=new THREE.MeshPhysicalMaterial({color:'#c41e27',roughness:.76,specularIntensity:.27});
 const capFace=new THREE.ExtrudeGeometry(rect(0,0,14.15,8.35),{
  depth:1.07,bevelEnabled:true,bevelSize:.22,bevelThickness:.22,bevelSegments:2
 });
 g.userData.sfpCaps=[];
 for(const [i,x] of sfpCenters.entries()){
  const port=sfpPorts[i],y=sfpY,tagY=1.2;
  const frame=rect(x,y,15.5,10.1);
  addRectHole(frame,x,y,13.2,8.35);
  const flange=new THREE.Mesh(new THREE.ExtrudeGeometry(frame,{depth:.5,bevelEnabled:false}),cageShell);
  flange.position.z=3.72;
  flange.name='Dahua SFP cage mouth';
  g.add(flange);

  // An open shield folds into the fascia. Retaining springs stay below
  // the top edge and the insertion guide sits inside the lower wall.
  const cageFront=4.22,cageDepth=10,cageFloor=cageFront-cageDepth;
  box(g,13.65,8.9,.26,x,y,cageFloor,cageBack,{shadow:false}).name='Dahua SFP recessed cage end';
  for(const side of [-1,1]){
   box(g,.45,8.85,cageDepth,x+side*6.81,y,cageFront-cageDepth/2,cageInner,{shadow:false});
   box(g,13.6,.45,cageDepth,x,y+side*4.4,cageFront-cageDepth/2,cageInner,{shadow:false});
   box(g,.65,.28,5.4,x+side*5.8,y-3.94,.18,cageEdge,{shadow:false});
   box(g,.24,7.95,.28,x+side*6.73,y,4.28,cageEdge,{shadow:false});
   box(g,1.35,.28,1.25,x+side*5.56,y+3.75,3.28,cageEdge,{shadow:false});
   box(g,.65,1.1,1.8,x+side*5.9,y-3.45,2.85,cageShell,{shadow:false});
  }
  box(g,13.4,.22,.28,x,y+4.25,4.28,cageEdge,{shadow:false});
  box(g,5.4,.38,1.95,x,y-3.63,3.32,cageShell,{shadow:false});
  box(g,4.55,.24,.45,x,y-4.45,4.34,cageEdge,{shadow:false});
  for(let pin=0;pin<10;pin++)box(g,.28,.18,1.32,x+(pin-4.5)*.66,y+3.78,cageFloor+1.05,pins,{shadow:false});

  const cap=new THREE.Group();
  cap.name=`Red SFP dust cap ${port}`;
  cap.position.set(x,y,0);
  cap.userData.sfpCap={id:d.id,port};
  cap.visible=!removedSfpCaps[d.id].has(port);
  box(cap,12,5.8,3.71,0,.2,3.005,dustCapRed,{shadow:false}).name='SFP dust cap insert';
  const face=new THREE.Mesh(capFace,dustCapRed);
  face.position.z=4.86;
  face.name='SFP dust cap face';
  cap.add(face);
  for(const side of [-1,1]){
   box(cap,.30,5,.52,side*7.08,0,4.48,dustCapRed,{shadow:false}).name='SFP dust cap stop';
  }
  box(cap,5.4,2.4,1.5,0,0,6.72,dustCapRed,{shadow:false}).name='SFP dust cap grip';
  for(const offset of [-1.4,0,1.4]){
   box(cap,.35,1.8,.22,offset,0,7.55,dustCapRed,{shadow:false}).name='SFP dust cap grip rib';
  }
  g.add(cap);
  g.userData.sfpCaps.push(cap);
  comboNumber(port,x,tagY,'SFP');
 }

 g.userData.dipLevers=[];
 function dipAssembly(x,firstMode,secondMode,legendSide){
  const y=-6.8,w=7.3,h=10.2,z=4.37;
  box(g,w+1,h+1,.72,x,y,z,mat('#151819',.5,.3),{shadow:false});
  const block=rect(0,0,w,h),offsets=[-1.55,1.55];
  for(const offset of offsets)addRectHole(block,offset,-.15,1.9,5.3);
  const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(block,{depth:.75,bevelEnabled:false}),dipRed);
  frame.position.set(x,y,z+.105);g.add(frame);
  frame.name='Dahua red DIP housing with lever slots';
  const dipInk={color:'#fff4f2',font:'700',fontSize:124,physicalAspect:true};
  frontPrint(g,'ON',x,y+3.35,z+1,3.8,1.55,dipInk);
  for(const [i,offset] of offsets.entries()){
   const sx=x+offset;
   const mode=i===0?firstMode:secondMode,centerY=y-.15;
   const control={id:d.id,mode,centerY};
   const slot=box(g,1.85,5.25,.15,sx,centerY,z+.4,mat('#43171a',.62,.06),{shadow:false});
   slot.userData.poeDipControl=control;
   slot.name=`Dahua DIP track ${mode}`;
   const lever=box(g,1.35,2.1,.86,sx,centerY+(poeDipPositions[d.id][mode]?1.35:-1.35),z+.87,dipWhite,{shadow:false});
   lever.userData.poeDipControl=control;
   lever.name=`Dahua DIP lever ${mode}`;
   g.userData.dipLevers.push(lever);
   frontPrint(g,String(i+1),sx,y-3.75,z+1.1,1.7,1.5,dipInk);
  }
  const legendX=x+legendSide*6.1;
  printed('ON',legendX,y+2.35,3.5,1.6);
  printed('OFF',legendX,y-2.3,4,1.6);
  mark(.16,1,x+offsets[0],y+5.98,comboInk,'Dahua DIP upper legend tick');
  mark(.16,1,x+offsets[1],y-5.98,comboInk,'Dahua DIP lower legend tick');
  printed(firstMode==='vip'?'VIP Port: Port 1-8':poeDipModes[firstMode],x,y+7.8,14.5,1.65);
  printed(poeDipModes[secondMode],x,y-7.35,14.5,1.65);
 }
 dipAssembly(83,'watchdog','extend',-1);
 dipAssembly(96,'vip','isolation',1);
 // Large factory Link/PoE indicator chart, including the 25/26 uplink row.
 const chartX=153,chartY=-1.0,chartW=66,chartH=27.2,chartLeft=chartX-chartW/2,chartRight=chartX+chartW/2;
 for(const y of [chartY+chartH/2,chartY-chartH/2])mark(chartW,.42,chartX,y,chartLine,'Dahua LED chart horizontal rule');
 for(const x of [chartLeft,chartRight])mark(.42,chartH,x,chartY,chartLine,'Dahua LED chart vertical rule');
 const chartRows=[
  {y:9,first:2,count:12,caption:'PoE'},
  {y:4,first:2,count:13,caption:'Link'},
  {y:-4,first:1,count:12,caption:'PoE'},
  {y:-9,first:1,count:13,caption:'Link'}
 ];
 const legendWidth=4.2;
 mark(.25,23.2,chartLeft+legendWidth,-.4,chartLine,'Dahua LED chart caption divider');
 mark(chartW,.25,chartX,-11.8,chartLine,'Dahua LED chart power divider');
 for(const [row,{y,first,count,caption}] of chartRows.entries()){
  const rowLegend=printed(caption,chartLeft+2,y+.1,5.3,2.4,
   {color:'#d2d7d7',fontSize:132});
  rowLegend.rotation.z=Math.PI/2;
  for(let col=0;col<count;col++){
   const x=chartLeft+6.4+col*4.62,port=first+2*col;
   cylinder(g,.58,.38,x,y+1.35,fasciaFrontZ+.12,chartDot,'z');
   const steady=caption==='PoE';
   const led=blinkCylinder(g,.6,.18,x,y+1.35,fasciaFrontZ+.37,steady?'#29994f':'#39df78',((port*197+row*263)%811),1040+(port%7)*109,190,{deviceId:d.id,port,steady});
   led.name=`Dahua S3226 ${caption} LED ${port}`;
   printed(String(port),x,y-1,3.1,1.35,
    {color:port<=2?'#c55757':'#d5dad9',fontSize:144});
  }
 }
 const powerLamp=cylinder(g,.65,.38,chartRight-16,-13.2,fasciaFrontZ+.15,new THREE.MeshBasicMaterial({color:'#329b56',toneMapped:false}),'z');
 powerLamp.name='Dahua S3226 PWR LED';
 activityLeds.push({poeSwitchId:d.id,material:powerLamp.material,on:new THREE.Color('#329b56'),
  off:new THREE.Color('#30363a'),steady:true,connected:true,state:null});
 printed('PWR',chartRight-10,-13.2,10,1.9,{color:'#cbd1d1',fontSize:132});
 // Three-stage PoE gauge in Dahua's guide, Table 2-3, item 7.
 printed('PoE',193,8.3,11,2.2,{color:'#e1e5e4',font:'700'});
 const loadIndicators=[];
 for(const [i,[label,threshold,color]] of [
  ['100%',.8,'#eb403b'],['80%',.5,'#f5c43e'],['50%',0,'#3ed478']
 ].entries()){
  const y=4-i*4.8,off=new THREE.Color('#30363a'),on=new THREE.Color(color);
  const material=new THREE.MeshBasicMaterial({color:off,toneMapped:false});
  const lamp=cylinder(g,1.05,.42,191,y,fasciaFrontZ+.18,material,'z');
  lamp.name=`Dahua S3226 PoE load LED ${label}`;
  loadIndicators.push({material,off,on,threshold});
  printed(label,196,y,12,1.8,{color:'#d1d6d6',align:'left'});
 }
 poeLoadIndicators.set(d.id,loadIndicators);
 // The front photo shows a compact italic Dahua wordmark with a small
 // centered TECHNOLOGY line. Keep both on one properly proportioned print
 // plate so the two lines stay aligned as a single factory mark.
 deviceWordmark(g,'Dahua',renderDahuaWordmark,0xffffff,207,16.4,inkZ,18.9,6);
 // Rear face from the supplied orthogonal photo: IEC AC inlet at left,
 // restrained AC IN marking, a shallow removable-panel seam, two upper
 // retaining screws and a PE stud near the right edge.
 const rearZ=-d.depth-.82,rearMetal=powderCoatedSteel('#24262a'),rearInk=mat('#d0d5d5',.5,.16);
 box(g,d.width-2,d.height-2,1.1,0,0,rearZ,rearMetal,{shadow:false});
 box(g,220,.55,.45,0,d.height/2-4,rearZ-.62,mat('#111416',.6,.18),{shadow:false});
 const iecBezel=mat('#090b0c',.42,.28),iecRecess=mat('#030405',.3,.12),iecContact=mat('#aaaead',.32,.7);
 rearPort(box(g,39,30,1.2,-184,0,rearZ-.8,iecBezel,{shadow:false}),'ac','Вход питания');
 box(g,30,22,.7,-184,0,rearZ-1.6,iecRecess,{shadow:false});
 // IEC C14 inlet: earth contact centred above the paired line/neutral slots.
 // Shallow metallic lips catch light around the three dark contact apertures.
 for(const [cx,cy,w,h] of [[-184,5.2,4.8,4.0],[-189,-4.2,4.1,5.2],[-179,-4.2,4.1,5.2]]){
  box(g,w+1.5,h+1.5,.28,cx,cy,rearZ-2.03,iecContact,{shadow:false});
  box(g,w,h,.22,cx,cy,rearZ-2.19,iecRecess,{shadow:false});
 }
 for(const sx of [-15,15])for(const sy of [-10,10])cylinder(g,1.05,.48,-184+sx,sy,rearZ-2.2,mat('#737b7d',.38,.62),'z');
 rearPrint(g,'AC IN',-151,-1,rearZ-1.7,20,3,{color:'#c9cecf',font:'600'});
 for(const x of [-48,48])cylinder(g,2.1,.9,x,d.height/2-5,rearZ-1.0,mat('#666d6f',.36,.62),'z');
 rearPrint(g,'⏚',178,0,rearZ-1.5,7,4,{color:'#d4d8d8',font:'600'});
 cylinder(g,7,1.4,199,0,rearZ-1.1,mat('#9ba3a4',.3,.72),'z');
 cylinder(g,2.4,.6,199,0,rearZ-2.0,mat('#24292b',.42,.28),'z');
}
else if(d.id.startsWith('patch')){
 const patchFaceDetails=new THREE.Group();g.add(patchFaceDetails);
 // Four framed groups of six, white individual write-on windows above every
 // socket, printed numbers below, and clear end zones. Layout follows the
 // user's NIKOMAX photo; the model legend remains Krauler Cat.5e per BOM.
 const panelBlack=coated('#24272a',.46,.27),groupEdge=mat('#33373a',.48,.31);
 const pins=mat('#655c42',.53,.49);
 const bankThickness=1.5,bankBevel=.2,bankDepth=bankThickness+2*bankBevel;
 const paper=new THREE.MeshBasicMaterial({color:'#f7f6f1',toneMapped:false});
 const divisions=new THREE.MeshBasicMaterial({color:'#d4d5d2',toneMapped:false});
 const labelY=11.75,labelHeight=7.8,labelHalfWidth=47.65,labelCorner=.7;
 const labelStrip=new THREE.Shape();
 const left=-labelHalfWidth,right=labelHalfWidth,bottom=-labelHeight/2,top=labelHeight/2;
 labelStrip.moveTo(left+labelCorner,bottom);
 labelStrip.lineTo(right-labelCorner,bottom);
 labelStrip.quadraticCurveTo(right,bottom,right,bottom+labelCorner);
 labelStrip.lineTo(right,top-labelCorner);
 labelStrip.quadraticCurveTo(right,top,right-labelCorner,top);
 labelStrip.lineTo(left+labelCorner,top);
 labelStrip.quadraticCurveTo(left,top,left,top-labelCorner);
 labelStrip.lineTo(left,bottom+labelCorner);
 labelStrip.quadraticCurveTo(left,bottom,left+labelCorner,bottom);
 labelStrip.closePath();
 const labelGeometry=new THREE.ExtrudeGeometry(labelStrip,{depth:.33,bevelEnabled:false,curveSegments:8});
 const topFold=box(patchFaceDetails,416,1.25,1.25,0,18.55,5.92,panelBlack,{shadow:false});
 topFold.name='Patch panel upper fold';
 for(const [group,cx] of patchBankCenters.entries()){
  const bank=new THREE.Shape();
  bank.moveTo(cx-50.5,-16.5);bank.lineTo(cx+50.5,-16.5);
  bank.lineTo(cx+50.5,16.5);bank.lineTo(cx-50.5,16.5);bank.closePath();
  addRectHole(bank,cx,labelY,97,8.45);
  box(patchFaceDetails,97,8.5,.3,cx,labelY,6.26,groupEdge,{shadow:false});
  const field=new THREE.Mesh(labelGeometry,paper);
  field.name=`Patch panel write-on labels ${group*6+1}–${group*6+6}`;
  field.position.set(cx,labelY,6.79);patchFaceDetails.add(field);
  for(let j=0;j<6;j++){
   const n=group*6+j+1,x=patchJackX(n);
   const switchId=d.id==='patch1'?'dahua1':'dahua2';
   const cordPort=n<=patchBundleSizes[switchId]?{switchId,port:n}:undefined;
   addRecessedRj45(patchFaceDetails,bank,x,0,patchJackFaceZ,bankDepth,false,pins,cordPort);
   if(j<5){
    const splitX=x+patchJackPitch/2;
    box(patchFaceDetails,.35,11.15,.12,splitX,0,patchJackFaceZ+.04,groupEdge,{shadow:false});
    box(patchFaceDetails,.19,labelHeight,.04,splitX,labelY,7.15,divisions,{shadow:false});
   }
   frontPrint(patchFaceDetails,String(n),x,-18.55,5.48,11,5.3,{color:'#f4f3ee',font:'700',fontSize:140,physicalAspect:true});
  }
  const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(bank,{
   depth:bankThickness,bevelEnabled:true,bevelSize:bankBevel,bevelThickness:bankBevel,bevelOffset:-bankBevel,bevelSegments:1
  }),[panelBlack,jackPlastic]);
  shell.position.z=patchJackFaceZ-bankThickness-bankBevel;
  shell.name=`Patch panel bank ${group+1} · six recessed RJ45 ports`;patchFaceDetails.add(shell);
 }
 // The ordered KRAULER panel has a white shield and a single CAT.5e mark.
 const shield=new THREE.Shape();
 shield.moveTo(-2.65,2.3);shield.lineTo(2.65,2.3);shield.lineTo(2.65,-.15);
 shield.quadraticCurveTo(2.65,-1.75,0,-2.75);
 shield.quadraticCurveTo(-2.65,-1.75,-2.65,-.15);shield.closePath();
 const notch=new THREE.Path();
 [[.8,1.55],[1.75,1.55],[.02,-.04],[1.5,-1.5],[.35,-1.5],[-1.32,-.02]].forEach(([x,y],i)=>
  i?notch.lineTo(x,y):notch.moveTo(x,y));
 notch.closePath();shield.holes.push(notch);
 const mark=new THREE.Mesh(new THREE.ShapeGeometry(shield,8),paper);
 mark.name='KRAULER shield';mark.position.set(-226.5,3.1,5.49);patchFaceDetails.add(mark);
 frontPrint(patchFaceDetails,'KRAULER',-226.5,-2.9,5.48,20,3.4,{color:'#f3f3ef',font:'700',fontSize:100,physicalAspect:true});
 frontPrint(patchFaceDetails,'CAT.5e',226.5,0,5.48,14.5,3.2,{color:'#e9eae7',font:'700',fontSize:100,physicalAspect:true});
}
else if(d.id.startsWith('org')){
 // The factory stamping has two long passages and integral rack ends.
 const steel=new THREE.MeshPhysicalMaterial({color:'#141618',roughness:.8,metalness:.09,specularIntensity:.26});
 const coverMat=new THREE.MeshPhysicalMaterial({color:'#151618',roughness:.86,metalness:.06,specularIntensity:.23});
 const trayW=440,faceW=organizerFaceWidth,plateT=integralSheetThickness,mountBackZ=organizerSheetBackZ;
 const fingerRootZ=mountBackZ+plateT,fingerTipZ=42.05;
 const face=integralRackFace(faceW,31.4,rackOffsetY(d));
 for(const x of [-102,102])addHorizontalSlot(face,x,0,174,9.5);
 const mountingPlate=new THREE.Mesh(new THREE.ExtrudeGeometry(face,{depth:plateT,bevelEnabled:false}),steel);
 mountingPlate.name='Punched W&T mounting plate and integral rack ends';
 mountingPlate.position.z=mountBackZ;
 mountingPlate.castShadow=true;
 g.add(mountingPlate);
 // One formed finger section, mirrored in the lower bank. The bent end is
 // behind the removable strip and the 24 cable lanes keep the existing pitch.
 const finger=new THREE.Shape();
 finger.moveTo(fingerRootZ,13.6);
 finger.lineTo(36.5,13.6);
 finger.quadraticCurveTo(38.25,13.6,38.9,12.05);
 finger.lineTo(39.35,10.8);
 finger.quadraticCurveTo(39.63,10.2,40.4,10.2);
 finger.lineTo(fingerTipZ,10.2);
 finger.lineTo(fingerTipZ,11.55);
 finger.lineTo(40.85,11.55);
 finger.quadraticCurveTo(40.55,11.55,40.33,12.05);
 finger.lineTo(39.95,13.3);
 finger.quadraticCurveTo(39.2,14.95,36.5,14.95);
 finger.lineTo(fingerRootZ,14.95);
 finger.closePath();
 const fingerGeometry=new THREE.ExtrudeGeometry(finger,{depth:8,bevelEnabled:false,curveSegments:5});
 const count=d.ringCount||25;
 const combFirstX=-212,combPitch=424/(count-1);
 g.userData.comb={profile:finger.getPoints(5),halfWidth:4,count,firstX:combFirstX,pitch:combPitch};
 // The fingers grow out of the bent sheet. Round the closed end of each
 // lane at the mounting plate, leaving the rest of the lane unchanged.
 const rootFront=fingerRootZ+1.55,slotBottom=fingerRootZ+.15,slotRadius=1.15;
 const rootShape=new THREE.Shape();
 rootShape.moveTo(-trayW/2,fingerRootZ-.25);
 rootShape.lineTo(trayW/2,fingerRootZ-.25);
 rootShape.lineTo(trayW/2,rootFront-.8);
 rootShape.quadraticCurveTo(trayW/2-.65,rootFront-.8,trayW/2-.9,rootFront);
 for(let index=count-2;index>=0;index--){
  const left=combFirstX+index*combPitch+4,right=left+combPitch-8;
  rootShape.lineTo(right,rootFront);
  rootShape.lineTo(right,slotBottom+slotRadius);
  rootShape.quadraticCurveTo(right,slotBottom,right-slotRadius,slotBottom);
  rootShape.lineTo(left+slotRadius,slotBottom);
  rootShape.quadraticCurveTo(left,slotBottom,left,slotBottom+slotRadius);
  rootShape.lineTo(left,rootFront);
 }
 rootShape.lineTo(-trayW/2+.9,rootFront);
 rootShape.quadraticCurveTo(-trayW/2+.65,rootFront-.8,-trayW/2,rootFront-.8);
 rootShape.closePath();
 const rootGeometry=new THREE.ExtrudeGeometry(rootShape,{depth:1.35,bevelEnabled:false,curveSegments:8});
 rootGeometry.rotateX(Math.PI/2);
 const roots=[];
 for(const side of [-1,1]){
  const root=new THREE.Mesh(rootGeometry,steel);
  root.name='W&T continuous comb root with rounded slots';
  root.position.y=side*14.95;root.scale.y=side;
  root.castShadow=true;g.add(root);
  roots.push(meshBoundsInParent(root));
  for(let index=0;index<count;index++){
   const rib=new THREE.Mesh(fingerGeometry,steel);
   rib.name=side>0?'Upper comb finger':'Lower comb finger';
   rib.rotation.y=-Math.PI/2;
   rib.scale.y=side;
   rib.position.x=combFirstX+index*combPitch+4;
   rib.castShadow=true;
   g.add(rib);
  }
 }
 g.userData.comb.rootBounds=roots;
 const lid=new THREE.Group();
 lid.name='Removable flat metal front cover';
 g.add(lid);
 g.userData.organizerCover=lid;
 const cover=new THREE.Shape(),coverHalfW=trayW/2,coverHalfH=16.25,r=1.15;
 cover.moveTo(-coverHalfW+r,-coverHalfH);
 cover.lineTo(coverHalfW-r,-coverHalfH);
 cover.quadraticCurveTo(coverHalfW,-coverHalfH,coverHalfW,-coverHalfH+r);
 cover.lineTo(coverHalfW,coverHalfH-r);
 cover.quadraticCurveTo(coverHalfW,coverHalfH,coverHalfW-r,coverHalfH);
 cover.lineTo(-coverHalfW+r,coverHalfH);
 cover.quadraticCurveTo(-coverHalfW,coverHalfH,-coverHalfW,coverHalfH-r);
 cover.lineTo(-coverHalfW,-coverHalfH+r);
 cover.quadraticCurveTo(-coverHalfW,-coverHalfH,-coverHalfW+r,-coverHalfH);
 cover.closePath();
 const coverBackZ=organizerCoverBackZ;
 const lidEdge=.12;
 const panel=new THREE.Mesh(new THREE.ExtrudeGeometry(cover,{
  depth:organizerCoverThickness-2*lidEdge,bevelEnabled:true,bevelThickness:lidEdge,
  bevelSize:lidEdge,bevelOffset:-lidEdge,bevelSegments:2
 }),coverMat);
 panel.name='W&T flat cover skin';
 panel.position.z=coverBackZ+lidEdge;
 panel.userData.organizerCoverDevice=d.id;
 panel.castShadow=panel.receiveShadow=true;
 lid.add(panel);
 // On the loose cover in the factory photos, both long edges fold back.
 // Keep those lips at the very front so cables still clear the comb slots.
 const lipBackZ=39.4,lipHalfLength=coverHalfW-1,lipThickness=.8;
 const lipShape=new THREE.Shape();
 lipShape.moveTo(lipBackZ,coverHalfH-lipThickness);
 lipShape.lineTo(coverBackZ,coverHalfH-lipThickness);
 lipShape.quadraticCurveTo(coverBackZ+.25,coverHalfH-lipThickness,coverBackZ+.25,coverHalfH-.4);
 lipShape.quadraticCurveTo(coverBackZ+.25,coverHalfH-.08,coverBackZ,coverHalfH);
 lipShape.lineTo(lipBackZ,coverHalfH);
 lipShape.closePath();
 const lipGeometry=new THREE.ExtrudeGeometry(lipShape,{depth:2*lipHalfLength,bevelEnabled:false,curveSegments:4});
 lipGeometry.rotateY(-Math.PI/2);
 for(const side of [-1,1]){
  const lip=new THREE.Mesh(lipGeometry,coverMat);
  lip.name=side>0?'W&T upper folded cover lip':'W&T lower folded cover lip';
  lip.position.x=lipHalfLength;
  lip.scale.y=side;
  lip.castShadow=lip.receiveShadow=true;
  lid.add(lip);
 }
 // Short returns pocket the two end fingers behind the flat front strip.
 const catchShape=new THREE.Shape();
 const pocketEndZ=fingerTipZ+.06;
 [[39.4,9.55],[coverBackZ,9.55],[coverBackZ,12.25],[40.85,12.25],
  [40.85,11.8],[pocketEndZ,11.8],[pocketEndZ,10],[39.4,10]].forEach(([z,y],i)=>
  i?catchShape.lineTo(z,y):catchShape.moveTo(z,y));
 catchShape.closePath();
 const catchWidth=7.6;
 const catchGeometry=new THREE.ExtrudeGeometry(catchShape,{depth:catchWidth,bevelEnabled:false});
 catchGeometry.rotateY(-Math.PI/2);
 for(const x of [-212,212])for(const y of [-11.05,11.05]){
  const catchMesh=new THREE.Mesh(catchGeometry,steel);
  catchMesh.name='W&T concealed cover catch';
  catchMesh.position.x=x+catchWidth/2;
  catchMesh.scale.y=Math.sign(y);
  lid.add(catchMesh);
 }
}
else if(d.id==='gigabit'){
 // DH-SG1016 front reconstructed against Dahua's official front render and
 // PORT drawing: two banks of eight ports, even numbers above, odd below,
 // individual cyan uplink tags on 15/16, a central MODE key, printed port
 // speed legend, and the right-side 16-port status/mode legend.
 const fascia=powderCoatedSteel('#262a30',.72),frame=mat('#5a6267',.51,.55);
 const paper=new THREE.MeshBasicMaterial({color:'#bfc8d4',toneMapped:false});
 const uplinkBlue=new THREE.MeshBasicMaterial({color:'#57bbec',toneMapped:false});
 const pinMaterial=mat('#655c42',.53,.49);
 const rectangle=(x,y,width,height)=>{
  const shape=new THREE.Shape(),left=x-width/2,right=x+width/2,top=y+height/2,bottom=y-height/2;
  shape.moveTo(left,bottom);shape.lineTo(right,bottom);shape.lineTo(right,top);shape.lineTo(left,top);shape.closePath();
  return shape;
 };
 const banks=[-105.9,-46.65],bankWidth=58.3,bankHeight=25;
 const shieldThickness=.62,jackFaceZ=3.95;
 const modeX=-5.4,modeY=-8;
 const left=144.4,right=189.2,divider=167.4,top=10.7,footer=-11.5,bottom=-15;
 const matrix=[[4,8,12,16],[3,7,11,15],[2,6,10,14],[1,5,9,13]];
 const statusRows=matrix.map((ports,row)=>({y:top-2.55-row*4.9,ports}));
 const footerY=(footer+bottom)/2;
 const footerLamps=[[left+2.9,'PWR'],[left+12.7,'SYS']];
 const front=rectangle(0,0,d.width-2,d.height-2);
 for(const center of banks)addRectHole(front,center,0,bankWidth+.4,bankHeight+.4);
 addRoundHole(front,modeX,modeY,2.05);
 for(const {y,ports} of statusRows){
  ports.forEach((_,col)=>addRoundHole(front,left+3.05+col*5,y,.92));
  addRoundHole(front,divider+3.7,y,.92);
 }
 for(const [x] of footerLamps)addRoundHole(front,x,footerY,.92);
 const fasciaZ=3.75,fasciaThickness=1.4;
 const skin=new THREE.Mesh(new THREE.ExtrudeGeometry(front,{depth:fasciaThickness,bevelEnabled:false}),fascia);
 skin.position.z=fasciaZ-fasciaThickness;g.add(skin);
 for(const [bay,center] of banks.entries()){
  const shield=rectangle(center,0,bankWidth,bankHeight);
  for(const y of [7,-7])for(let col=0;col<4;col++){
   const x=center+(col-1.5)*14,flipped=y>0;
   const n=bay*8+col*2+(flipped?2:1),isUplink=n>=15;
   addRecessedRj45(g,shield,x,y,jackFaceZ,shieldThickness,flipped,pinMaterial);
   (g.userData.serviceJacks??={})[n]={x,y,z:jackFaceZ};
   const tagY=flipped?15.35:-15.35,tagW=13.55;
   box(g,tagW,2.55,.13,x,tagY,3.83,isUplink?uplinkBlue:paper,{shadow:false});
   frontPrint(g,isUplink?`${n} (Uplink)`:String(n),x,tagY,3.92,tagW-1,2.12,
    {color:isUplink?'#142932':'#22282a',font:'700',fontSize:128,physicalAspect:true});
  }
  const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shield,{depth:shieldThickness,bevelEnabled:false}),[frame,jackPlastic]);
  mesh.position.z=jackFaceZ-shieldThickness;
  mesh.name=`SG1016 shared RJ45 shield ${bay+1}`;
  g.add(mesh);
 }
 const printed=(text,x,y,w,h,options={})=>frontPrint(g,text,x,y,fasciaZ+.06,w,h,
  {color:'#d0d5d5',font:'600',fontSize:130,physicalAspect:true,...options});
 printed('Port 1-14:10/100/1000 Mbps',5.8,17.1,38,2.65,{align:'left'});
 printed('Port 15-16:10/100/1000 Mbps',5.8,14.4,38,2.65,{align:'left'});
 printed('Mode',modeX,-4.15,9,2.45,{font:'700'});
 const modeWell=cylinder(g,2,.7,modeX,modeY,2.45,mat('#0b0d0e',.55,.12),'z');
 modeWell.name='SG1016 Mode key well';
 modeWell.userData.sg1016ModeControl=true;
 const modeCap=cylinder(g,1.35,.38,modeX,modeY,sg1016ModeCapZ,mat('#1b2022',.4,.25),'z');
 modeCap.name='SG1016 recessed Mode key';
 modeCap.userData.sg1016ModeControl=true;
 g.userData.sg1016ModeCap=modeCap;

 // One ruled block encloses both the port and mode lamps and the power footer.
 const chartLine=new THREE.MeshBasicMaterial({color:'#b6bec0',toneMapped:false});
 const line=(x,y,w,h)=>{
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),chartLine);
  mesh.position.set(x,y,fasciaZ+.045);g.add(mesh);
 };
 for(const y of [top,footer,bottom])line((left+right)/2,y,right-left,.2);
 for(const x of [left,right])line(x,(top+bottom)/2,.2,top-bottom);
 line(divider,(top+footer)/2,.2,top-footer);
 const statusLens=mat('#303638',.42,.05);
 const lens=(x,y,material)=>cylinder(g,.88,.5,x,y,fasciaZ-.31,material,'z');
 const pilot=(x,y,name,mode)=>{
  const material=statusLens.clone();
  lens(x,y,material).name=`SG1016 ${name} indicator`;
  const period=name==='SYS'?1160:0;
  activityLeds.push({sg1016:true,mode,material,connected:true,steady:!period,phase:0,period,duty:320,state:null,
   on:new THREE.Color('#3adc69'),off:statusLens.color.clone()});
 };
 for(const {y,ports} of statusRows){
  for(const [col,n] of ports.entries()){
   const x=left+3.05+col*5;
   const material=new THREE.MeshBasicMaterial({color:statusLens.color,toneMapped:false});
   activityLeds.push({sg1016:true,link:{deviceId:'gigabit',port:n},material,connected:false,
    on:new THREE.Color('#48fa83'),idle:new THREE.Color('#1a9548'),off:statusLens.color.clone(),
    period:580+n*53,phase:n*137,duty:150+(n%4)*38,state:null});
   lens(x,y,material).name=`SG1016 port ${n} link indicator`;
   printed(String(n),x,y-2.15,3.4,1.65,{color:n>=15?'#54c5e6':'#d0d5d5'});
  }
 }
 for(const [i,label] of sg1016Modes.entries()){
  const {y}=statusRows[i];
  pilot(divider+3.7,y,label,label);
  printed(label,divider+14.25,y,15.5,2.05,{align:'left'});
 }
 for(const [x,label] of footerLamps){
  pilot(x,footerY,label);
  printed(label,x+4.0,footerY,6.4,2.0);
 }
 deviceWordmark(g,'Dahua',renderDahuaWordmark,0xffffff,207,16,fasciaZ+.06,18.4,5.9);

}
else if(d.id==='nvr16'){
 // Q2/16P satin bezel surrounds a recessed face with a raised lower centre.
 const bezel=coated('#aeb2b5',.44,.48),sideTrim=coated('#9fa4a6',.52,.4);
 const fascia=new THREE.MeshPhysicalMaterial({
  color:'#101112',roughness:.48,metalness:.08,clearcoat:.16,clearcoatRoughness:.34,specularIntensity:.28
 });
 const seatMaterial=mat('#111416',.76,.08);
 const usbX=157.4,controlsY=-1.7,fasciaFrontZ=4.6,usbFaceZ=fasciaFrontZ-.08;
 addNvrFrontWithUsb(g,[
  {width:d.width-3,height:d.height-3,z:2,thickness:2.3,material:frontmat}
 ],[[usbX,controlsY]],usbFaceZ);
 const windowOutline=path=>{
  path.moveTo(-182.5,17.4);path.lineTo(182.5,17.4);
  path.quadraticCurveTo(185,17.4,185,14.9);
  path.lineTo(185,-21.2);path.quadraticCurveTo(185,-23.4,182.8,-23.4);
  path.lineTo(130,-23.4);path.quadraticCurveTo(128,-23.4,126.4,-22.5);
  path.lineTo(122.4,-20);path.quadraticCurveTo(121.1,-19.1,119.4,-19.1);
  path.lineTo(-119.4,-19.1);path.quadraticCurveTo(-121.1,-19.1,-122.4,-20);
  path.lineTo(-126.4,-22.5);path.quadraticCurveTo(-128,-23.4,-130,-23.4);
  path.lineTo(-182.8,-23.4);path.quadraticCurveTo(-185,-23.4,-185,-21.2);
  path.lineTo(-185,14.9);path.quadraticCurveTo(-185,17.4,-182.5,17.4);
  path.closePath();
 };
 const frameBaseZ=3.15;
 const faceEdge=nvrFrameOutline(d.width/2-1,d.height/2-.2,2);
 addNvrFormedFrame(g,faceEdge,windowOutline,bezel,frameBaseZ,'Q2 silver bezel with formed lower lip');
 // The silver molding wraps around the chassis before it meets black metal.
 const frontEdge=faceEdge.map(([x,y])=>[x,y,frameBaseZ]);
 const backEdge=nvrFrameOutline(d.width/2,d.height/2,.25).map(([x,y])=>[x,y,q2BezelBackZ]);
 const bezelVertices=frontEdge.flatMap((a,i)=>{
  const next=(i+1)%frontEdge.length;
  return [a,backEdge[i],backEdge[next],a,backEdge[next],frontEdge[next]].flat();
 });
 const returnGeometry=new THREE.BufferGeometry();
 returnGeometry.setAttribute('position',new THREE.Float32BufferAttribute(bezelVertices,3));
 returnGeometry.computeVertexNormals();
 const bezelReturn=new THREE.Mesh(returnGeometry,sideTrim);
 bezelReturn.name='Q2 molded bezel return';
 bezelReturn.castShadow=true;bezelReturn.receiveShadow=true;g.add(bezelReturn);
 const pane=new THREE.Shape();windowOutline(pane);
 addRectHole(pane,usbX,controlsY,13.25,5.75);
 const q2Indicators=[
  {x:97.5,kind:'power',color:'#48bd72'},
  {x:114.7,kind:'disk',color:'#e24842',phase:310,period:1870,duty:125},
  {x:132.1,kind:'network',color:'#48a9dc',phase:1040,period:1460,duty:92}
 ];
 for(const {x} of q2Indicators)addRoundHole(pane,x,controlsY,4.35);
 const insert=new THREE.Mesh(new THREE.ExtrudeGeometry(pane,{depth:.8,bevelEnabled:false,curveSegments:10}),fascia);
 insert.name='Q2 recessed black fascia';
 insert.position.z=3.8;insert.receiveShadow=true;g.add(insert);
 // The shield sits in a dark rim that bridges its thin gap to the fascia.
 const usbSeatOutline=new THREE.Shape();
 usbSeatOutline.moveTo(-6.88,-3.07);usbSeatOutline.lineTo(6.88,-3.07);
 usbSeatOutline.lineTo(6.88,3.07);usbSeatOutline.lineTo(-6.88,3.07);usbSeatOutline.closePath();
 addRectHole(usbSeatOutline,0,0,12.95,5.55);
 const usbSeat=new THREE.Mesh(new THREE.ExtrudeGeometry(usbSeatOutline,{depth:.24,bevelEnabled:false}),seatMaterial);
 usbSeat.name='Q2 USB shield seat';
 usbSeat.position.set(usbX,controlsY,usbFaceZ-.54);g.add(usbSeat);
 addUsbMark(g,167.9,controlsY,fasciaFrontZ+.04,mat('#8e9699',.65,.19)).rotation.z=Math.PI/2;
 deviceWordmark(g,'Hikvision Q2',renderHikvisionWordmark,'#bdc2c4',-155.3,8.8,4.64,36.5,4.95);
 // Official Q2-series manual defines Power (green), HDD (flashing red), and
 // Tx/Rx (flashing blue). Keep lenses small and individually animated.
 const ringShape=new THREE.Shape();
 ringShape.absarc(0,0,4.16,0,Math.PI*2,false);
 addRoundHole(ringShape,0,0,3.66);
 const statusRing=new THREE.ExtrudeGeometry(ringShape,{
  depth:.38,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:2,curveSegments:16
 });
 const seatOutline=new THREE.Shape();
 seatOutline.absarc(0,0,4.36,0,Math.PI*2,false);
 addRoundHole(seatOutline,0,0,3.52);
 const statusSeat=new THREE.ExtrudeGeometry(seatOutline,{depth:.73,bevelEnabled:false,curveSegments:16});
 const statusRim=mat('#909597',.58,.33),statusLens=coated('#151a1c',.46,.08);
 for(const lamp of q2Indicators){
  const seat=new THREE.Mesh(statusSeat,seatMaterial);
  seat.name='Q2 status lens seat';
  seat.position.set(lamp.x,controlsY,3.55);g.add(seat);
  cylinder(g,3.67,.3,lamp.x,controlsY,4.18,statusLens,'z').name='Q2 recessed status lens';
  const ring=new THREE.Mesh(statusRing,statusRim);
  ring.name='Q2 status lens retaining ring';
  ring.position.set(lamp.x,controlsY,4.12);g.add(ring);
  addNvrStatusIcon(g,d.id,lamp.kind,lamp.x,controlsY,4.36,4.4,lamp.color,lamp.phase,lamp.period,lamp.duty);
 }
 // Rear I/O follows the manufacturer physical-interface drawing: 2×8 PoE,
 // Gigabit LAN, audio, HDMI, VGA, USB, earth, AC inlet/switch and fan at right.
 const rearZ=-d.depth-1.1,portDark=mat('#07090a',.52,.18),metal=mat('#9aa3a4',.35,.55);
 const rearPlate=new THREE.MeshPhysicalMaterial({color:'#1a1c1e',roughness:.78,metalness:.07,specularIntensity:.18});
 const rearGroup=new THREE.Group();
 rearGroup.name='Q2 rear panel and fan';
 rearGroup.scale.x=-1;
 g.add(rearGroup);
 const rearSteel=new THREE.Shape(),halfWidth=d.width/2-4,halfHeight=d.height/2-3;
 rearSteel.moveTo(-halfWidth,-halfHeight);rearSteel.lineTo(halfWidth,-halfHeight);
 rearSteel.lineTo(halfWidth,halfHeight);rearSteel.lineTo(-halfWidth,halfHeight);rearSteel.closePath();
 const rearNetwork=[];
 for(let row=0;row<2;row++)for(let col=0;col<8;col++){
  rearNetwork.push({x:-160.8+col*16.5,y:7-row*14,flipped:row===0,id:`poe-${row}-${col}`,
   label:`PoE · ${row===0?'верхний':'нижний'} ряд, ${col+1}-й слева`});
 }
 rearNetwork.push({x:-23,y:-8.4,flipped:true,id:'lan',label:'LAN'});
 for(const {x,y} of rearNetwork)addRectHole(rearSteel,x,y,RJ45_SIZE.bezelWidth,RJ45_SIZE.bezelHeight);
 // The fan guard is punched into the rear steel instead of painted on it.
 const fanCenter=-q2RearFan.x;
 for(let row=-4;row<=4;row++)for(let col=-4;col<=4;col++){
  const x=col*4.35+(Math.abs(row)%2?2.175:0),y=row*3.8;
  if(x*x+y*y>q2RearFan.holeFieldRadius**2)continue;
  const hole=new THREE.Path();
  for(let i=0;i<6;i++){
   const angle=Math.PI/6+i*Math.PI/3;
   const px=fanCenter+x+1.91*Math.cos(angle),py=y+1.91*Math.sin(angle);
   if(i===0)hole.moveTo(px,py);else hole.lineTo(px,py);
  }
  hole.closePath();rearSteel.holes.push(hole);
 }
 const rearSkin=new THREE.Mesh(new THREE.ExtrudeGeometry(rearSteel,{depth:1,bevelEnabled:false,curveSegments:4}),rearPlate);
 rearSkin.name='Q2 pierced rear interface plate';
 rearSkin.position.z=-d.depth-q2RearFan.plateOutset;
 rearGroup.add(rearSkin);
 const printRear=(text,x,y,w)=>{rearPrint(rearGroup,text,x,y,rearZ,w,3.5,{color:'#aeb6b7',font:'600'}).scale.x=-1};
 const shieldFinish=mat('#737a7b',.58,.4),pinFinish=mat('#a79362',.49,.43),inactiveLens=mat('#2a3030',.8,.03);
 const shieldThickness=1.2;
 const [hw,hh]=[RJ45_SIZE.bezelWidth/2,RJ45_SIZE.bezelHeight/2];
 for(const {x,y,flipped,id,label} of rearNetwork){
  const socket=new THREE.Group();
  socket.position.set(x,y,rearZ-.6);
  socket.rotation.y=Math.PI;
  rearGroup.add(socket);
  const shield=new THREE.Shape();
  shield.moveTo(-hw,-hh);shield.lineTo(hw,-hh);
  shield.lineTo(hw,hh);shield.lineTo(-hw,hh);shield.closePath();
  addRecessedRj45(socket,shield,0,0,0,shieldThickness,flipped,pinFinish);
  const bezel=new THREE.Mesh(new THREE.ExtrudeGeometry(shield,{depth:shieldThickness,bevelEnabled:false}),[shieldFinish,jackPlastic]);
  bezel.position.z=-shieldThickness;
  bezel.name='Q2 rear RJ45 shield with opening';
  rearPort(bezel,id,label);
  socket.add(bezel);
  if(id!=='lan')for(const dx of [-2,2])box(rearGroup,1.1,1.2,.5,x+dx,y+(flipped?6:-6),rearZ-.3,inactiveLens,{shadow:false});
 }
 printRear('POE',-103,19,32);
 printRear('LAN',-23,-16,18);
 for(const y of [5.5,-8.4]){cylinder(rearGroup,4.2,1.2,-4.8,y,rearZ,metal,'z');cylinder(rearGroup,2.2,.7,-4.8,y,rearZ-1,portDark,'z');}
 box(rearGroup,13,7,1.2,14,7,rearZ,metal);box(rearGroup,9,4,1,14,7,rearZ-1,portDark);
 box(rearGroup,13,10,1.2,34,7,rearZ,metal);box(rearGroup,8,5,1,34,7,rearZ-1,portDark);
 box(rearGroup,9,5,1.2,51,7,rearZ,metal);box(rearGroup,5,2.5,1,51,7,rearZ-1,portDark);
 for(const x of [69,81]){cylinder(rearGroup,3,1.2,x,7,rearZ,metal,'z');cylinder(rearGroup,1.3,.7,x,7,rearZ-1,portDark,'z');}
 rearPort(box(rearGroup,23,17,1.2,111,3,rearZ,mat('#111516',.45,.38)),'ac','Вход питания');
 box(rearGroup,15,10,1,111,3,rearZ-1,portDark);
 box(rearGroup,11,7,1.2,131,7,rearZ,metal);box(rearGroup,7,3,1,131,7,rearZ-1,portDark);
 for(const y of [-17,17])for(const x of [fanCenter-17,fanCenter+17])cylinder(rearGroup,1.65,.7,x,y,rearZ,boltHead,'z');
 addAxialFan(g,q2RearFan.x,0,-d.depth+1.5,{yaw:Math.PI,radius:q2RearFan.rotorRadius,period:9250});
}
else if(d.id==='nvr32'){
 // DS-7732NI-M4: the user's straight-on product photographs set the fascia.
 // Two USB-A ports sit low at the far left. Five circular keys form a row,
 // with one above and one below between its third and fourth keys; a separate
 // red square power button and three small status indicators sit at the right.
 const edge=coated('#a8afb1',.38,.47),fascia=coated('#090a0b',.22,.17),dark=mat('#050708',.28,.4);
 const frontUsb=[[-194,-24.4],[-170.7,-24.4]];
 // Coordinates below are traced from the supplied straight-on Hikvision
 // product photo (440 mm body width / 72 mm chassis height). Manufacturer
 // drawings do not dimension the keys; allow roughly ±2–3 mm for perspective.
 const keyPositions=[
  [36.8,4.5,'Menu'],[70,4.5,'Back'],[100.2,4.5,'Left'],[133.3,4.5,'Right'],
  [163.4,4.5,'Enter'],[116.6,21,'Up'],[116.6,-12.5,'Down']
 ];
 const controlX=202.8,powerKeyY=22;
 const darkWindow={x:181.5,y:4,radius:3.25};
 const powerOutline=(path,x,y,half,radius)=>{
  const flat=half-radius;
  path.moveTo(x-flat,y-half);
  path.lineTo(x+flat,y-half);path.quadraticCurveTo(x+half,y-half,x+half,y-flat);
  path.lineTo(x+half,y+flat);path.quadraticCurveTo(x+half,y+half,x+flat,y+half);
  path.lineTo(x-flat,y+half);path.quadraticCurveTo(x-half,y+half,x-half,y+flat);
  path.lineTo(x-half,y-flat);path.quadraticCurveTo(x-half,y-half,x-flat,y-half);
  path.closePath();
 };
 addNvrFrontWithUsb(g,[{width:d.width-3,height:d.height-3,z:2,thickness:2.3,material:frontmat}],frontUsb);
 // The lower shoulders are cut into the same silver frame as the top and sides.
 const windowOutline=(path,inset=0)=>{
  const r=1-inset/2.5;
  path.moveTo(-211,26.6-inset);path.lineTo(211,26.6-inset);
  path.quadraticCurveTo(211+2.5*r,26.6-inset,213.5-inset,24.1);path.lineTo(213.5-inset,-30.7);
  path.quadraticCurveTo(213.5-inset,-33.1+inset,211,-33.1+inset);path.lineTo(156,-33.1+inset);
  path.quadraticCurveTo(153,-33.1+inset,151,-31.2+inset);path.lineTo(144,-26.3+inset);
  path.quadraticCurveTo(142.7,-25.6+inset,141,-25.6+inset);path.lineTo(-141,-25.6+inset);
  path.quadraticCurveTo(-142.7,-25.6+inset,-144,-26.3+inset);path.lineTo(-151,-31.2+inset);
  path.quadraticCurveTo(-153,-33.1+inset,-156,-33.1+inset);path.lineTo(-211,-33.1+inset);
  path.quadraticCurveTo(-213.5+inset,-33.1+inset,-213.5+inset,-30.7);path.lineTo(-213.5+inset,24.1);
  path.quadraticCurveTo(-211-2.5*r,26.6-inset,-211,26.6-inset);path.closePath();
 };
 const faceEdge=nvrFrameOutline(d.width/2-1,d.height/2-.2,2.3);
 addNvrFormedFrame(g,faceEdge,windowOutline,edge,3.25,'M4 silver bezel with formed lower lip');
 const pane=new THREE.Shape();
 windowOutline(pane);
 for(const [x,y] of frontUsb)addRectHole(pane,x,y,13.25,5.75);
 for(const [x,y] of keyPositions)addRoundHole(pane,x,y,6.13);
 addRoundHole(pane,darkWindow.x,darkWindow.y,darkWindow.radius+.12);
 const powerOpening=new THREE.Path();
 powerOutline(powerOpening,controlX,powerKeyY,5.85,1.9);
 pane.holes.push(powerOpening);
 const insert=new THREE.Mesh(new THREE.ExtrudeGeometry(pane,{depth:.85,bevelEnabled:false,curveSegments:10}),fascia);
 insert.name='M4 recessed black fascia';
 insert.position.z=3.8;insert.receiveShadow=true;g.add(insert);
 const innerTrim=new THREE.Shape(),trimOpening=new THREE.Path();
 windowOutline(innerTrim);windowOutline(trimOpening,.48);innerTrim.holes.push(trimOpening);
 const trim=new THREE.Mesh(new THREE.ShapeGeometry(innerTrim,12),coated('#c6cdd0',.29,.42));
 trim.position.z=4.83;trim.name='M4 satin inner bezel edge';g.add(trim);
 deviceWordmark(g,'Hikvision M4',renderHikvisionWordmark,'#aeb9c2',-182.4,17.8,4.7,36.8,5);
 // The trident sits midway between the two front connectors.
 const usbMark=mat('#aeb6b6',.72,.03);
 addUsbMark(g,-182.35,-24.4,4.71,usbMark);
 // The straight-on reference fixes five keys in one row, plus one above and
 // one below the middle of the right-hand navigation cluster.
 const navigationTrim=mat('#b8c1c3',.35,.59);
 const navigationFace=mat('#070809',.56,.08);
 const navigationDot=mat('#dce1e2',.45,.18);
 const navigationRing=new THREE.Shape();
 navigationRing.absarc(0,0,5.98,0,Math.PI*2,false);
 addRoundHole(navigationRing,0,0,5.62);
 const ringGeometry=new THREE.ExtrudeGeometry(navigationRing,{depth:.56,bevelEnabled:false,curveSegments:20});
 for(const [x,y,label] of keyPositions){
  cylinder(g,6.25,.4,x,y,3.72,dark,'z').name='M4 key backing seat';
  const rim=new THREE.Mesh(ringGeometry,navigationTrim);
  rim.name='M4 navigation key retaining ring';rim.position.set(x,y,4.24);g.add(rim);
  cylinder(g,5.54,.84,x,y,4.49,navigationFace,'z').name=`M4 ${label} key`;
  cylinder(g,1.25,.15,x,y,4.97,navigationDot,'z');
 }
 const navigationMarks=[
  [36.8,[[[4,11],[4,4],[23,4],[23,11]],[[7,7],[20,7]],[[7,10],[20,10]]]],
  [70,[[[6,7],[20,7],[22,9],[22,11],[19,13],[16,13]],[[10,3],[5,7],[10,11]]]],
  [163.4,[[[22,4],[22,10],[6,10]],[[10,6],[5,10],[10,14]]]]
 ];
 for(const [x,strokes] of navigationMarks){
  const graphic=document.createElement('canvas');
  graphic.width=112;graphic.height=64;
  const ink=graphic.getContext('2d');
  ink.scale(4,4);ink.strokeStyle='#858f94';ink.lineWidth=1.28;
  ink.lineCap='round';ink.lineJoin='round';
  ink.beginPath();
  for(const points of strokes)points.forEach(([px,py],i)=>i?ink.lineTo(px,py):ink.moveTo(px,py));
  ink.stroke();
  const map=new THREE.CanvasTexture(graphic);map.colorSpace=THREE.SRGBColorSpace;
  const mark=new THREE.Mesh(new THREE.PlaneGeometry(7.2,4.1),
   new THREE.MeshBasicMaterial({map,transparent:true,alphaTest:.02,depthWrite:false,toneMapped:false}));
  mark.name='M4 navigation legend';mark.position.set(x,14.8,4.72);g.add(mark);
 }

 // The three factory status symbols are separate from the navigation keys.
 const darkWindowFinish=new THREE.MeshBasicMaterial({color:'#111315',toneMapped:false});
 cylinder(g,darkWindow.radius,.5,darkWindow.x,darkWindow.y,4.38,darkWindowFinish,'z').name='M4 dark circular panel window';
 addNvrStatusIcon(g,d.id,'power',controlX,4.5,4.7,3.45,'#65d98b');
 addNvrStatusIcon(g,d.id,'disk',controlX,-7.5,4.7,3.45,'#f14d46',420,1960,160);
 addNvrStatusIcon(g,d.id,'network',controlX,-17.5,4.7,3.45,'#56b9ef',1190,1570,160);

 const powerButton=new THREE.Shape();
 powerOutline(powerButton,0,0,5.55,1.7);
 box(g,11.9,11.9,.5,controlX,powerKeyY,3.7,dark,{shadow:false}).name='M4 power key backing seat';
 const key=new THREE.Mesh(new THREE.ExtrudeGeometry(powerButton,{
  depth:1.55,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,bevelOffset:-.15,bevelSegments:2,curveSegments:10
 }),mat('#c91c2d',.4,.1));
 key.name='M4 physical power key';
 key.userData.nvrPowerButton=d.id;
 key.position.set(controlX,powerKeyY,4.33);
 g.add(key);
 const pwrWhite=new THREE.MeshBasicMaterial({color:'#f2f3f3',toneMapped:false});
 const pwrRing=new THREE.Mesh(new THREE.TorusGeometry(2.1,.21,6,28,Math.PI*1.59),pwrWhite);
 pwrRing.rotation.z=Math.PI*.70;
 pwrRing.position.set(controlX,powerKeyY-.2,6.15);
 pwrRing.userData.nvrPowerButton=d.id;
 g.add(pwrRing);
 box(g,.42,2.3,.28,controlX,powerKeyY+1.3,6.17,pwrWhite,{shadow:false}).userData.nvrPowerButton=d.id;
 addNvr32Rear(g,d);
}
else if(d.id==='fan'){/* Detail is modeled on the upper tray and front thermostat above. */}
else if(d.id==='din'){
 // Place by actual front widths: the 2.5M Legrand bodies are 45 mm wide,
 // while single DIN modules use the 17.5 mm module pitch.
 let dinCursor=-194.75;const placeDIN=width=>{const x=dinCursor+width/2;dinCursor+=width;return x;};
 const breakerX=placeDIN(18),spdX=placeDIN(18),relayX=placeDIN(36);
 const seatedDinBody=(width,height,x,back,front,material)=>{
  const recessFront=dinSeatFrontZ,recessHalfHeight=18.2;
  box(g,width,height,front-recessFront,x,0,(front+recessFront)/2,material);
  const heelHeight=height/2-recessHalfHeight,heelDepth=recessFront-back;
  for(const side of [-1,1])box(g,width,heelHeight,heelDepth,x,side*(recessHalfHeight+heelHeight/2),(back+recessFront)/2,material);
 };
 const addRailCatch=(x,side,width,bodyBack,material,name)=>{
  const outer=dinRailHalfHeight+.15,behind=dinRailLipBackZ-.18;
  const shape=new THREE.Shape();
  const outline=[[outer,bodyBack+.35],[outer+2.6,bodyBack+.35],[outer+2.6,behind-.65],
   [outer+1.45,behind-1.4],[outer-1.4,behind-1.4],[outer-1.4,behind],[outer,behind]];
  outline.forEach(([y,z],i)=>i?shape.lineTo(side*y,z):shape.moveTo(side*y,z));
  shape.closePath();
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false});
  geometry.applyMatrix4(new THREE.Matrix4().set(
   0,0,1,x-width/2,1,0,0,0,0,1,0,0,0,0,0,1
  ));
  const catchMesh=new THREE.Mesh(geometry,material);
  catchMesh.name=name;
  catchMesh.castShadow=true;g.add(catchMesh);
 };
 const addSnapPair=(x,width,back,material,model)=>{
  addRailCatch(x,1,width,back,material,`${model} upper TS35 hook`);
  addRailCatch(x,-1,width,back,material,`${model} lower TS35 catch`);
 };
 // BB1-63 1P: the actuator pivots across the opening and sweeps down and out.
 // Keep the dark actuator specified for this cabinet.
 const breakerCase=mat('#101213',.67,.11),breakerFace=mat('#151718',.67,.08);
 const breakerWell=mat('#070809',.83,.03),breakerPaddle=mat('#232627',.52,.12);
 const breakerHeight=98.5,breakerWidth=17.8,breakerBack=-62.8;
 const breakerProfile=new THREE.Shape();
 // Local X is height and local Y is depth. The rear recess seats over TS35.
 const sideOutline=[
  [-breakerHeight/2,breakerBack+3],[-breakerHeight/2,-21],[-39,-12.8],[-22.5,-12.8],
  [-22.5,-5.6],[22.5,-5.6],[22.5,-12.8],[39,-12.8],[breakerHeight/2,-20],
  [breakerHeight/2,breakerBack+3],[44,breakerBack],[18.2,breakerBack],
  [18.2,dinSeatFrontZ],[-18.2,dinSeatFrontZ],[-18.2,breakerBack],[-44,breakerBack]
 ];
 sideOutline.forEach(([y,z],i)=>i?breakerProfile.lineTo(y,z):breakerProfile.moveTo(y,z));
 breakerProfile.closePath();
 const breakerGeometry=new THREE.ExtrudeGeometry(breakerProfile,{depth:breakerWidth,bevelEnabled:false});
 breakerGeometry.applyMatrix4(new THREE.Matrix4().set(
  0,0,1,breakerX-breakerWidth/2,1,0,0,0,0,1,0,0,0,0,0,1
 ));
 const breakerBody=new THREE.Mesh(breakerGeometry,breakerCase);
 breakerBody.name='ZJBeny BB1-63 stepped body with TS35 recess';
 breakerBody.castShadow=true;g.add(breakerBody);
 addSnapPair(breakerX,10,dinSeatFrontZ,breakerPaddle,'ZJBeny BB1-63');
 const rockerY=1.0;
 // Raised shoulders frame the rocker pocket above and below the hinge axis.
 for(const [y,h] of [[15.75,13.5],[-15.25,14.5]]){
  box(g,17.6,h,11.5,breakerX,y,-.12,breakerFace);
 }
 for(const side of [-1,1]){
  box(g,2.9,17.8,11.2,breakerX+side*7.15,rockerY,-.2,breakerFace);
  cylinder(g,3.25,.58,breakerX,side*35.5,-12.55,breakerWell,'z');
  cylinder(g,1.8,.5,breakerX,side*35.5,-12.25,boltHead,'z');
 }
 box(g,11.4,17.8,1.4,breakerX,rockerY,-4.7,breakerWell,{shadow:false});
 const rockerAxisZ=4.75,rockerWidth=10.15;
 // Side silhouette: round axle boss, short downward lever and softened tip.
 // Extrude transversely so the visible lever is one uninterrupted molding.
 const rockerProfile=new THREE.Shape();
 rockerProfile.moveTo(rockerY+2.1,rockerAxisZ-.4);
 rockerProfile.quadraticCurveTo(rockerY+2.5,rockerAxisZ+1.4,rockerY+.3,rockerAxisZ+2.1);
 rockerProfile.lineTo(-4.65,10.55);
 rockerProfile.quadraticCurveTo(-5.6,11.04,-6.05,10.2);
 rockerProfile.lineTo(-6.0,9.25);
 rockerProfile.lineTo(rockerY-1.8,rockerAxisZ-1.05);
 rockerProfile.quadraticCurveTo(rockerY+.4,rockerAxisZ-2.45,rockerY+2.1,rockerAxisZ-.4);
 rockerProfile.closePath();
 addRoundHole(rockerProfile,rockerY,rockerAxisZ,1.13);
 const rockerGeometry=new THREE.ExtrudeGeometry(rockerProfile,{
  depth:rockerWidth,bevelEnabled:true,bevelThickness:.19,bevelSize:.19,bevelSegments:2,curveSegments:14
 });
 rockerGeometry.applyMatrix4(new THREE.Matrix4().set(
  0,0,1,-rockerWidth/2,1,0,0,-rockerY,0,1,0,-rockerAxisZ,0,0,0,1
 ));
 const rocker=new THREE.Mesh(rockerGeometry,breakerPaddle);
 rocker.name='ZJBeny BB1-63 dark molded lever and pivot bore';
 rocker.position.set(breakerX,rockerY,rockerAxisZ);
 rocker.rotation.x=dinBreakerOn?dinBreakerUpAngle:0;
 rocker.receiveShadow=true;
 rocker.userData.dinBreakerControl=true;
 g.userData.dinBreakerLever=rocker;
 g.add(rocker);
 cylinder(g,.74,8.4,breakerX,rockerY,rockerAxisZ,breakerWell,'x').name='Recessed BB1-63 lever axle';

 const breakerInk={color:'#b8b5a1',font:'700',fontSize:122,physicalAspect:true};
 frontPrint(g,'ZJBENY',breakerX,18,5.69,13.4,2.55,breakerInk);
 frontPrint(g,'BB1-63',breakerX,13.95,5.69,12.7,2.1,breakerInk);
 const breakerSmall={...breakerInk,align:'left'};
 frontPrint(g,'40A',breakerX-1.1,-10.8,5.69,13.6,2.4,breakerSmall);
 frontPrint(g,'Ue=300V⎓',breakerX-1.1,-13.8,5.69,13.6,1.7,breakerSmall);
 frontPrint(g,'IEC 60947-2',breakerX-1.1,-16.05,5.69,13.6,1.65,breakerSmall);
 frontPrint(g,'GB/T 14048.2',breakerX-1.1,-18.2,5.69,13.6,1.6,breakerSmall);
 frontPrint(g,'Icu=6kA',breakerX-1.1,-20.45,5.69,13.6,1.75,breakerSmall);
 box(g,15.2,.28,.06,breakerX,12.25,5.69,mat('#92815c',.76,.04),{shadow:false});
 box(g,3.6,2.6,.45,breakerX+5.65,-13.1,5.79,breakerWell,{shadow:false});
 box(g,2.45,1.5,.23,breakerX+5.65,-13.1,6.08,mat('#3f9f52',.68,.06),{shadow:false});
 // The reference photo shows a white specification label on the wide casing side.
 const sideLabelCanvas=document.createElement('canvas');sideLabelCanvas.width=768;sideLabelCanvas.height=512;const sideCtx=sideLabelCanvas.getContext('2d');
 sideCtx.fillStyle='#e7e8e6';sideCtx.fillRect(0,0,768,512);sideCtx.fillStyle='#17191a';sideCtx.textAlign='left';
 sideCtx.font='bold 75px Arial';sideCtx.fillText('ZJBENY',32,100);
 sideCtx.font='40px Arial';
 ['BB1-63','Ui=1200V','Ii=5.5In','Ics=100%Icu','Uimp=6kV','Category: A   +40°C'].forEach((line,i)=>sideCtx.fillText(line,34,168+i*51));
 sideCtx.font='34px Arial';sideCtx.fillText('Made in China',483,468);
 const sideTexture=new THREE.CanvasTexture(sideLabelCanvas);sideTexture.colorSpace=THREE.SRGBColorSpace;
 const sideLabel=new THREE.Mesh(new THREE.PlaneGeometry(34,23),new THREE.MeshBasicMaterial({map:sideTexture,side:THREE.FrontSide}));
 sideLabel.rotation.set(0,Math.PI/2,Math.PI/2,'YXZ');
 sideLabel.position.set(breakerX+breakerWidth/2+.025,0,-31);g.add(sideLabel);
 // The raised 45 mm fascia follows the front photo. The terminal shoulders
 // retreat into the CMO panel, and the molded relay is 66 mm deep overall.
 const relayBody=mat('#151617',.72,.07),relayFascia=mat('#101112',.68,.08);
 const rectangle=(x0,y0,x1,y1)=>{
  const shape=new THREE.Shape();
  shape.moveTo(x0,y0);shape.lineTo(x1,y0);
  shape.lineTo(x1,y1);shape.lineTo(x0,y1);shape.closePath();
  return shape;
 };
 const capsule=(path,x,y,w,h)=>{
  const r=h/2,left=x-w/2+r,right=x+w/2-r;
  path.absarc(left,y,r,Math.PI/2,Math.PI*1.5,false);
  path.lineTo(right,y-r);
  path.absarc(right,y,r,Math.PI*1.5,Math.PI*2.5,false);
  path.closePath();
  return path;
 };
 seatedDinBody(36,85,relayX,-61.5,-16.4,relayBody);
 addSnapPair(relayX,20,dinSeatFrontZ,relayBody,'Welrok VIP-63');
 const relayFront=rectangle(-17.9,-22.4,17.9,22.4);
 for(const x of [-7,7])relayFront.holes.push(capsule(new THREE.Path(),x,-15.1,8.8,5.4));
 relayFront.holes.push(capsule(new THREE.Path(),0,-13.1,2.55,1.45));
 const faceplate=new THREE.Mesh(new THREE.ExtrudeGeometry(relayFront,{
  depth:17.7,bevelEnabled:false,curveSegments:12
 }),relayFascia);
 faceplate.position.set(relayX,0,-13.5);
 faceplate.name='Welrok fascia with recessed controls';
 g.add(faceplate);
 for(const sign of [-1,1]){
  const shoulder=rectangle(-18,sign>0?22.4:-42.5,18,sign>0?42.5:-22.4);
  for(const x of (sign>0?[-8.8,8.8]:[-8.8]))addRoundHole(shoulder,x,sign*35,3.6);
  const plate=new THREE.Mesh(new THREE.ExtrudeGeometry(shoulder,{
   depth:2.9,bevelEnabled:false,curveSegments:18
  }),relayBody);
  plate.position.set(relayX,0,-16.4);
  plate.name='Welrok terminal shoulder with screw wells';
  g.add(plate);
 }
 box(g,36,44.8,2.9,relayX,0,-14.95,relayBody,{shadow:false});
 const relayTerminalSteel=mat('#56585a',.48,.55);
 for(const [x,y] of [[-8.8,35],[8.8,35],[-8.8,-35]]){
  cylinder(g,3.56,.45,relayX+x,y,-16.15,dinDark,'z');
  cylinder(g,2.75,.6,relayX+x,y,-15.1,relayTerminalSteel,'z').name='Welrok recessed terminal screw';
  for(const angle of [.7,.7+Math.PI/2]){
   box(g,3.5,.52,.09,relayX+x,y,-14.77,dinDark,{shadow:false}).rotation.z=angle;
  }
 }
 box(g,27.4,32.5,.6,relayX,5.3,4.24,dinDark,{shadow:false});
 const displayCanvas=document.createElement('canvas');displayCanvas.width=312;displayCanvas.height=372;
 const displayCtx=displayCanvas.getContext('2d'),displayTexture=new THREE.CanvasTexture(displayCanvas);displayTexture.colorSpace=THREE.SRGBColorSpace;
 const displayPlane=new THREE.Mesh(new THREE.PlaneGeometry(26,31),new THREE.MeshBasicMaterial({map:displayTexture,toneMapped:false}));
 displayPlane.position.set(relayX,5.3,4.56);g.add(displayPlane);welrokScreen={ctx:displayCtx,texture:displayTexture};
 const relayInk={color:'#aeb0b1',font:'normal',physicalAspect:true};
 for(const [label,y] of [['U',15.4],['I',5.4],['P',-4.6]])frontPrint(g,label,relayX-15.25,y,4.24,3.1,3.2,relayInk);
 const keySeat=new THREE.ExtrudeGeometry(capsule(new THREE.Shape(),0,0,8.72,5.32),{depth:.55,bevelEnabled:false,curveSegments:12});
 const keyCap=new THREE.ExtrudeGeometry(capsule(new THREE.Shape(),0,0,7.96,4.52),{depth:.61,bevelEnabled:false,curveSegments:12});
 const keyOutlineInk=mat('#303236',.7,.02);
 for(const [bx,label] of [[-7,'− ≡'],[7,'+ i']]){
  const seat=new THREE.Mesh(keySeat,keyOutlineInk);
  seat.position.set(relayX+bx,-15.1,3.27);
  seat.name='Welrok inset button surround';
  const key=new THREE.Mesh(keyCap,relayBody);
  key.position.set(relayX+bx,-15.1,3.54);
  key.name='Welrok rounded button cap';
  g.add(seat,key);
  frontPrint(g,label,relayX+bx,-15.1,4.17,6.75,3.12,relayInk);
 }
 const relayIndicator=new THREE.MeshBasicMaterial({color:'#3ca051',toneMapped:false});
 const lens=new THREE.Mesh(new THREE.ShapeGeometry(capsule(new THREE.Shape(),0,0,2.25,1.22),12),relayIndicator);
 lens.position.set(relayX,-13.1,4.11);
 lens.name='Welrok oval load status lens';
 g.add(lens);
 welrokScreen.indicator=relayIndicator;
 const contactInk=new THREE.MeshBasicMaterial({color:'#aeb0b1',toneMapped:false});
 for(const bx of [-1.12,1.12])box(g,.55,.11,.025,relayX+bx,-11.6,4.23,contactInk,{shadow:false});
 box(g,1.6,.12,.025,relayX-.18,-11.19,4.23,contactInk,{shadow:false}).rotation.z=.51;
 frontPrint(g,'welrok',relayX-9.3,-19.65,4.24,11,2.9,{...relayInk,font:'600'});
 frontPrint(g,'VIP-63 bk  63 A',relayX+6,-19.65,4.24,18,2.05,relayInk);
 // Standard black 1-module DIN fillers close every unused slot: eleven after
 // the switchgear and two between the Legrand outlets. Each outlet is 2.5M.
 const fillerXs=Array.from({length:11},()=>placeDIN(17.5)),socketXs=[placeDIN(45)];
 const socketGapXs=[placeDIN(17.5),placeDIN(17.5)];socketXs.push(placeDIN(45));
 g.userData.legrandSocketXs=socketXs;
 const blankShell=mat('#050607',.38,.24),blankFace=coated('#111416',.36,.22),blankEdge=mat('#24292b',.48,.22);
 const addDINBlank=x=>{
  // The clip fingers catch the inner edge of the removable cover aperture.
  const cover=g.userData.dinCover;
  const filler=new THREE.Group();
  filler.name='CMO cover-mounted blank 1M';cover.add(filler);
  box(filler,17.5,45,2.2,x,0,dinFaceZ-1.1,blankShell,{shadow:false});
  box(filler,15.8,42.8,.6,x,0,dinFaceZ-.08,blankFace,{shadow:false});
  for(const side of [-1,1]){
   box(filler,10,1.65,1.2,x,side*22.05,dinFaceZ-2.1,blankShell,{shadow:false});
   box(filler,8.6,2.45,.65,x,side*23.5,dinFaceZ-dinCoverThickness-.325,blankShell,{shadow:false});
  }
  for(const dx of [-7.7,7.7])box(filler,.65,39,.18,x+dx,0,dinFaceZ+.17,blankEdge,{shadow:false});
  box(filler,7,.65,.16,x,18.4,dinFaceZ+.17,blankEdge,{shadow:false});
 };
 [...fillerXs,...socketGapXs].forEach(addDINBlank);
 // The 45 mm face rises from the stepped 83 mm housing in the OEM drawing.
 // The requested black finish applies to the housing and plug well.
 const socketBody=mat('#17191b',.66,.08),socketFace=mat('#242629',.72,.09);
 const socketRecess=mat('#121415',.78,.05),socketShield=mat('#08090a',.82,.02);
 const socketGround=mat('#77716a',.49,.64),socketMark=mat('#a92e39',.66,.03);
 const socketFrontZ=legrandFaceZ,socketBackZ=dinRailLipFrontZ-legrandRearReach;
 const socketShoulderZ=socketFrontZ-11.7;
 const shoulderDepth=4.5,coreFront=socketShoulderZ-shoulderDepth;
 const socketFront=new THREE.Shape();
 const noseOutline=[[-21.8,-22.5],[21.8,-22.5],[22.5,-21.8],[22.5,21.8],[21.8,22.5],[-21.8,22.5],[-22.5,21.8],[-22.5,-21.8]];
 noseOutline.forEach(([x,y],i)=>i?socketFront.lineTo(x,y):socketFront.moveTo(x,y));
 socketFront.closePath();
 addRoundHole(socketFront,0,0,19.2);
 const trimBackZ=socketShoulderZ+3.5;
 const socketFrontGeometry=new THREE.ExtrudeGeometry(socketFront,{depth:socketFrontZ-trimBackZ,bevelEnabled:false,curveSegments:30});
 const socketNose=new THREE.Shape();
 socketNose.moveTo(-21.4,-21.4);socketNose.lineTo(21.4,-21.4);
 socketNose.lineTo(21.4,21.4);socketNose.lineTo(-21.4,21.4);socketNose.closePath();
 addRoundHole(socketNose,0,0,18.6);
 const noseGeometry=new THREE.ExtrudeGeometry(socketNose,{depth:trimBackZ-coreFront,bevelEnabled:false,curveSegments:30});
 const cupContour=[[17.55,-11.6],[18.45,-9.8],[18.45,-1.2],[19.2,0]];
 const cupGeometry=new THREE.LatheGeometry(cupContour.map(([r,z])=>new THREE.Vector2(r,z)),48);
 const cupMaterial=socketRecess.clone();cupMaterial.side=THREE.DoubleSide;
 // The two molded plug guides on each side leave a central relief in the well.
 const guide=new THREE.Shape();
 guide.moveTo(15.7,2.2);guide.lineTo(18.6,2.2);
 guide.lineTo(17.2,7.8);guide.lineTo(15.7,6.4);guide.closePath();
 const guideGeometry=new THREE.ExtrudeGeometry(guide,{depth:8.8,bevelEnabled:false});
 // Folded earth springs sit at 12 and 6 o'clock with their tips inside the well.
 const spring=new THREE.Shape();
 spring.moveTo(10.8,17.8);spring.lineTo(7.9,17.8);
 spring.quadraticCurveTo(5.6,15.1,3.7,15.8);
 spring.quadraticCurveTo(2.6,16.1,3.0,17.0);
 spring.lineTo(3.5,17.25);spring.quadraticCurveTo(3.2,16.55,4.0,16.4);
 spring.quadraticCurveTo(5.8,16.0,7.7,18.35);
 spring.lineTo(10.8,18.35);spring.closePath();
 const springGeometry=new THREE.ExtrudeGeometry(spring,{depth:3.3,curveSegments:8,bevelEnabled:false});
 springGeometry.rotateY(Math.PI/2);
 const floorShape=new THREE.Shape();
 floorShape.absarc(0,0,17.65,0,Math.PI*2,false);
 for(const pinX of [-9.5,9.5])addRoundHole(floorShape,pinX,0,2.45);
 for(const sign of [-1,1])addRectHole(floorShape,0,sign*15.65,4.3,2.95);
 const floorGeometry=new THREE.ExtrudeGeometry(floorShape,{depth:1.35,bevelEnabled:false,curveSegments:26});
 const shoulderShape=new THREE.Shape();
 shoulderShape.moveTo(-22.5,22.5);shoulderShape.lineTo(22.5,22.5);
 shoulderShape.lineTo(22.5,41.5);shoulderShape.lineTo(10.4,41.5);
 shoulderShape.quadraticCurveTo(0,34,-10.4,41.5);shoulderShape.lineTo(-22.5,41.5);
 shoulderShape.closePath();
 const shoulderSlot=new THREE.Path();
 shoulderSlot.moveTo(-9.3,34.7);shoulderSlot.quadraticCurveTo(0,30,9.3,34.7);
 shoulderSlot.quadraticCurveTo(10,35,9.7,35.6);
 shoulderSlot.quadraticCurveTo(0,31.35,-9.7,35.6);
 shoulderSlot.quadraticCurveTo(-10,35,-9.3,34.7);shoulderSlot.closePath();
 shoulderShape.holes.push(shoulderSlot);
 const shoulderGeometry=new THREE.ExtrudeGeometry(shoulderShape,{depth:shoulderDepth,bevelEnabled:false,curveSegments:12});
 // The catalog photo shows three separate recessed chambers on the upper
 // shoulder. Their visible widths and depths are estimated from the image.
 const terminalTop=new THREE.Shape(),terminalXs=[-13,0,13],terminalZ=-32;
 terminalTop.moveTo(-22.5,-coreFront);terminalTop.lineTo(22.5,-coreFront);
 terminalTop.lineTo(22.5,-socketBackZ);terminalTop.lineTo(-22.5,-socketBackZ);terminalTop.closePath();
 for(const x of terminalXs)addRectHole(terminalTop,x,-terminalZ,10.8,19);
 const terminalTopGeometry=new THREE.ExtrudeGeometry(terminalTop,{depth:1.25,bevelEnabled:false});
 terminalTopGeometry.rotateX(-Math.PI/2);
 for(const x of socketXs){
  const coreDepth=coreFront-socketBackZ,coreZ=(socketBackZ+coreFront)/2;
  const heelDepth=dinSeatFrontZ-socketBackZ,heelZ=(dinSeatFrontZ+socketBackZ)/2;
  box(g,45,76.5,coreFront-dinSeatFrontZ,x,-3.25,(coreFront+dinSeatFrontZ)/2,socketBody).name='Legrand 004285 molded base';
  for(const [bottom,top] of [[-41.5,-18.2],[18.2,35]]){
   box(g,45,top-bottom,heelDepth,x,(bottom+top)/2,heelZ,socketBody).name='Legrand 004285 body shoulder behind rail face';
  }
  const upperDeck=new THREE.Mesh(terminalTopGeometry,socketBody);
  upperDeck.name='Legrand 004285 upper terminal openings';
  upperDeck.position.set(x,40.25,0);g.add(upperDeck);
  for(const wallX of [-21.95,-6.5,6.5,21.95]){
   box(g,1.1,5.25,coreDepth,x+wallX,37.625,coreZ,socketBody,{shadow:false});
  }
  for(const wallZ of [socketBackZ+.55,coreFront-.55]){
   box(g,42.8,5.25,1.1,x,37.625,wallZ,socketBody,{shadow:false});
  }
  for(const terminalX of terminalXs){
   box(g,7.4,.75,11.8,x+terminalX,35.45,terminalZ,socketShield,{shadow:false}).name='Legrand 004285 recessed terminal seat';
  }
  for(const sign of [-1,1]){
   const shoulder=new THREE.Mesh(shoulderGeometry,socketBody);
   shoulder.position.set(x,0,coreFront);shoulder.scale.y=sign;g.add(shoulder);
  }
  addRailCatch(x,1,30,dinSeatFrontZ,socketBody,'Legrand 004285 upper TS35 hook');
  addRailCatch(x,-1,21,dinSeatFrontZ,socketRecess,'Legrand 004285 lower TS35 catch');
  box(g,9,23.8,2.8,x,-31.4,heelZ,socketRecess,{shadow:false}).name='Legrand 004285 release slider';
  const release=box(g,10.5,5.9,3.2,x,-44.45,socketBackZ+1.6,socketRecess,{shadow:false});
  release.name='Legrand 004285 DIN release tab';
  const nose=new THREE.Mesh(noseGeometry,socketBody);
  nose.name='Legrand 004285 inset front support';
  nose.position.set(x,0,coreFront);g.add(nose);
  const trim=new THREE.Mesh(socketFrontGeometry,socketFace);
  trim.name='Legrand 004285 separate front trim';
  trim.position.set(x,0,trimBackZ);g.add(trim);
  const cup=new THREE.Mesh(cupGeometry,cupMaterial);
  cup.rotation.x=Math.PI/2;
  cup.position.set(x,0,socketFrontZ);g.add(cup);
  const markZ=socketFrontZ+.045;
  const socketInk={color:'#a6a8a7',font:'700',fontSize:112,physicalAspect:true};
  frontPrint(g,'legrand',x-13.4,-19.6,markZ,11.2,2.7,socketInk);
  frontPrint(g,'16A',x-16.7,-14.3,markZ,5.1,2.1,socketInk);
  frontPrint(g,'250V~',x-16.4,-16.8,markZ,5.6,1.65,socketInk);
  const modelMark=frontPrint(g,'0 042 85',x+20.3,-13.8,markZ,7,1.7,socketInk);
  modelMark.rotation.z=Math.PI/2;
  box(g,.62,9.2,.09,x-20.8,-15.2,markZ,socketMark,{shadow:false});
  box(g,1.35,.62,.09,x-20.45,-19.5,markZ,socketMark,{shadow:false});
  box(g,11.4,.62,.09,x+15.7,-20.6,markZ,socketMark,{shadow:false});
  const floor=new THREE.Mesh(floorGeometry,socketRecess);
  floor.name='Legrand 004285 well floor with earth contact recesses';
  floor.position.set(x,0,socketFrontZ-12.95);g.add(floor);
  for(const sign of [-1,1]){
   box(g,4.7,3.2,.65,x,sign*15.65,socketFrontZ-14,socketShield,{shadow:false}).name='Legrand 004285 earth contact recess back';
  }
  for(const pinX of [-9.5,9.5])cylinder(g,2.47,.38,x+pinX,0,socketFrontZ-13.05,socketShield,'z');
  for(const sign of [-1,1]){
   const clip=new THREE.Mesh(springGeometry,socketGround);
   clip.name='Legrand 004285 recessed earth contact';
   clip.position.set(x-1.65,0,socketFrontZ);clip.scale.y=sign;g.add(clip);
   for(const side of [-1,1]){
    const key=new THREE.Mesh(guideGeometry,socketRecess);
    key.position.set(x,0,socketFrontZ-9.6);key.scale.set(side,sign,1);g.add(key);
   }
  }
 }
 // DEKRON ОПВ-D-1P: white base, removable black cartridge and a
 // rectangular mechanical condition window. The casing depth is estimated.
 const cartridge=mat('#101213',.64,.12),conditionDark=mat('#070a08',.78,.04);
 const terminalFace=mat('#dbdedb',.66,.06),terminalInk='#252a2b';
 const terminalRearZ=-2.5,terminalFrontZ=4.7;
 const terminalBlock=new THREE.Shape();
 const outline=[[-8.17,-7.6],[8.17,-7.6],[8.85,-6.92],[8.85,6.92],
  [8.17,7.6],[-8.17,7.6],[-8.85,6.92],[-8.85,-6.92]];
 outline.forEach(([x,y],i)=>i?terminalBlock.lineTo(x,y):terminalBlock.moveTo(x,y));
 terminalBlock.closePath();
 addRoundHole(terminalBlock,0,0,3.1);
 const terminalGeometry=new THREE.ExtrudeGeometry(terminalBlock,{
  depth:terminalFrontZ-terminalRearZ,bevelEnabled:false,curveSegments:18
 });
 seatedDinBody(18,73,spdX,-59.5,-2.5,spdWhite);
 addSnapPair(spdX,11,dinSeatFrontZ,spdWhite,'DEKRON');
 box(g,16.8,45.6,8.4,spdX,0,1.5,terminalFace);
 for(const [sign,label] of [[1,'L/N'],[-1,'PE/PEN']]){
  const y=sign*30;
  const block=new THREE.Mesh(terminalGeometry,terminalFace);
  block.position.set(spdX,y,terminalRearZ);
  block.name=`DEKRON ${label} terminal block with a screw well`;
  g.add(block);
  cylinder(g,3.07,.4,spdX,y,2.74,conditionDark,'z').name=`DEKRON ${label} terminal well floor`;
  cylinder(g,1.98,.52,spdX,y,3.15,boltHead,'z').name=`DEKRON ${label} recessed terminal screw`;
  for(const angle of [Math.PI/5,Math.PI/5+Math.PI/2]){
   const slot=box(g,2.65,.33,.08,spdX,y,3.43,boltRecess,{shadow:false});
   slot.rotation.z=angle;
  }
  frontPrint(g,label,spdX,y+sign*5.4,terminalFrontZ+.04,11,2.3,{color:terminalInk,physicalAspect:true,fontSize:118});
 }
 const signalBlock=new THREE.Shape();
 signalBlock.moveTo(-7.1,-2.8);signalBlock.lineTo(7.1,-2.8);
 signalBlock.lineTo(7.1,2.8);signalBlock.lineTo(-7.1,2.8);signalBlock.closePath();
 for(const dx of [-4.15,0,4.15])addRoundHole(signalBlock,dx,0,1.35);
 const signalHousing=new THREE.Mesh(new THREE.ExtrudeGeometry(signalBlock,{
  depth:6,bevelEnabled:false,curveSegments:12
 }),spdGreen);
 signalHousing.position.set(spdX,39,-1.2);
 signalHousing.name='DEKRON green signalling terminal housing';
 g.add(signalHousing);
 for(const dx of [-4.15,0,4.15]){
  cylinder(g,1.33,.35,spdX+dx,39,3.58,conditionDark,'z');
  cylinder(g,.98,.32,spdX+dx,39,3.93,boltHead,'z').name='DEKRON recessed signalling terminal screw';
  box(g,1.33,.18,.06,spdX+dx,39,4.11,boltRecess,{shadow:false}).rotation.z=.52;
 }
 const cartridgeFace=new THREE.Shape();
 cartridgeFace.moveTo(-7.95,-20.9);cartridgeFace.lineTo(7.95,-20.9);
 cartridgeFace.lineTo(7.95,20.1);cartridgeFace.lineTo(7.1,21.2);
 cartridgeFace.lineTo(-7.1,21.2);cartridgeFace.lineTo(-7.95,20.1);cartridgeFace.closePath();
 const flagX=.4,flagY=-13.25;
 addRectHole(cartridgeFace,flagX,flagY,4.55,2.95);
 const frontCartridge=new THREE.Mesh(new THREE.ExtrudeGeometry(cartridgeFace,{depth:1.3,bevelEnabled:false}),cartridge);
 frontCartridge.position.set(spdX,0,9.65);g.add(frontCartridge);
 box(g,15.9,41.9,4.7,spdX,0,7.3,cartridge);
 box(g,5.5,3.7,.42,spdX+flagX,flagY,9.94,conditionDark,{shadow:false});
 box(g,3.6,2.05,.42,spdX+flagX,flagY,10.17,mat('#277a3b',.61,.04),{shadow:false}).name='DEKRON passive green cartridge status flag';
 box(g,15,.26,.18,spdX,12.2,11.05,conditionDark,{shadow:false});
 const cartridgeInk={color:'#e1e4e1',font:'700',fontSize:126,physicalAspect:true};
 frontPrint(g,'DEKRON',spdX,16.2,11.08,13.7,2.85,cartridgeInk);
 const dataInk={...cartridgeInk,align:'left'};
 frontPrint(g,'OPV-D',spdX,8.9,11.08,12.7,2.1,dataInk);
 frontPrint(g,'ОПВ-Д',spdX,6.1,11.08,12.7,1.85,dataInk);
 frontPrint(g,'In = 5 kA',spdX,2.0,11.08,12.7,1.9,dataInk);
 frontPrint(g,'Uc ~275 V',spdX,-3.45,11.08,12.7,1.9,dataInk);
 frontPrint(g,'Up ≤ 1 kV',spdX,-6.55,11.08,12.7,1.85,dataInk);
 frontPrint(g,'(8/20 мкс)',spdX,-.65,11.08,12.7,1.7,dataInk);
 frontPrint(g,'T2',spdX-4.7,-18.1,11.08,4.5,1.9,cartridgeInk);

 const lineInk=new THREE.MeshBasicMaterial({color:'#cbd0cc',toneMapped:false});
 for(const y of [-19.75,-16.5])box(g,4.2,.18,.08,spdX-4.7,y,11.09,lineInk,{shadow:false});
 for(const x of [spdX-6.8,spdX-2.6])box(g,.18,3.3,.08,x,-18.1,11.09,lineInk,{shadow:false});
 for(const y of [-18.6,-12.6])box(g,.19,2.6,.08,spdX+4.8,y,11.09,lineInk,{shadow:false});
 box(g,2.15,4.15,.08,spdX+4.8,-15.65,11.09,lineInk,{shadow:false}).rotation.z=-.46;
 box(g,3.4,.22,.08,spdX+4.8,-15.65,11.15,cartridge,{shadow:false}).rotation.z=.66;

}
else if(d.id==='ups'){
 // ExeGate ServerRM UNL-2000 2U front: left perforated cooling field,
 // recessed dark control fascia, colour LCD, round key, and gold wordmark.
 {
  const fascia=new THREE.MeshPhysicalMaterial({color:'#090a0b',roughness:.84,metalness:.04,specularIntensity:.16});
  const lcdFrame=coated('#252725',.55,.16),lcdGlass=coated('#15180f',.16,.1),buttonRing=mat('#343739',.44,.44),buttonFace=coated('#161819',.36,.24);
  // The supplied product photo shows a tall, dense perforation matrix and a
  // broad inset control field with narrow ribbed vertical trims at both ends.
  const rect=(x,y,w,h)=>{
   const shape=new THREE.Shape();
   shape.moveTo(x-w/2,y-h/2);shape.lineTo(x+w/2,y-h/2);
   shape.lineTo(x+w/2,y+h/2);shape.lineTo(x-w/2,y+h/2);shape.closePath();
   return shape;
  };
  const front=rect(0,0,d.width,d.height-2);
  const frontZ=3,insertX=25.6,insertY=-.5,lcdX=.5,lcdY=.2,buttonX=71.2,buttonY=.5;
  const handleXs=[-189.5,191.2];
  addRectHole(front,insertX,insertY,140,69);
  for(const x of handleXs)addRectHole(front,x,0,20.6,79.8);
  for(let row=0;row<8;row++)for(let col=0;col<15;col++){
   addRoundHole(front,-173+col*8.07,-28+row*8,1.58);
  }
  const faceFinish=powderCoatedSteel('#282a2b',.85);
  const face=new THREE.Mesh(new THREE.ExtrudeGeometry(front,{depth:1.5,bevelEnabled:false,curveSegments:6}),[faceFinish,fascia]);
  face.name='ExeGate pierced steel facade';
  face.position.z=frontZ-1.5;
  face.castShadow=true;
  g.add(face);
  const ventInterior=mat('#070809',.92,.05);
  box(g,125,65,1,-116.5,0,-10,ventInterior,{shadow:false});
  const control=rect(insertX,insertY,139.9,68.9);
  addRectHole(control,lcdX,lcdY,73.4,45.4);
  addRoundHole(control,buttonX,buttonY,7.05);
  const recess=new THREE.Mesh(new THREE.ExtrudeGeometry(control,{depth:1.2,bevelEnabled:false}),fascia);
  recess.name='ExeGate recessed control panel';recess.position.z=frontZ-1.38;g.add(recess);
  const trim=coated('#181a1b',.58,.21),trimInset=mat('#08090a',.76,.08),handleGrip=mat('#202223',.67,.12);
  const gripDots=mat('#111314',.8,.02);
  const pullShape=new THREE.Shape();
  pullShape.moveTo(1.7,.72);
  pullShape.lineTo(-21,.72);
  pullShape.bezierCurveTo(-35,.72,-42,-3.8,-45,-11);
  pullShape.bezierCurveTo(-48,-20,-40,-28.4,-30,-28);
  pullShape.bezierCurveTo(-21,-28,-16,-23,-13,-17.6);
  pullShape.lineTo(-1.1,-4.4);
  pullShape.quadraticCurveTo(2.6,-2.3,1.7,.72);
  pullShape.closePath();
  addRoundHole(pullShape,-30,-14,9.35);
  const pullGeometry=new THREE.ExtrudeGeometry(pullShape,{
   depth:9.1,bevelEnabled:true,bevelSize:.24,bevelThickness:.24,bevelSegments:2,curveSegments:22
  });
  pullGeometry.applyMatrix4(new THREE.Matrix4().set(
   0,0,1,-4.55, 1,0,0,0, 0,1,0,0, 0,0,0,1
  ));
  g.userData.upsHandles=[];
  for(const x of handleXs){
   const bezelShape=rect(x,0,21,80.2);
   addRectHole(bezelShape,x,0,11.5,55.5);
   const bezel=new THREE.Mesh(new THREE.ExtrudeGeometry(bezelShape,{depth:1.35,bevelEnabled:true,bevelThickness:.36,bevelSize:.36,bevelSegments:1}),trim);
   bezel.name='ExeGate folding handle surround';bezel.position.z=frontZ-.6;g.add(bezel);
   for(const side of [-1,1]){
    box(g,.75,56.3,32,x+side*6.12,0,frontZ-16.75,trimInset,{shadow:false}).name='ExeGate handle pocket side';
    box(g,12.3,.7,32,x,side*28.1,frontZ-16.75,trimInset,{shadow:false}).name='ExeGate handle pocket end';
   }
   box(g,12.3,56.3,.8,x,0,frontZ-33,trimInset,{shadow:false}).name='ExeGate deep handle pocket';
   const pivotZ=frontZ-.82,pivotY=24;
   cylinder(g,1.05,11.4,x,pivotY,pivotZ,trimInset,'x').name='ExeGate handle pivot pin';
   const hinge=new THREE.Group();
   hinge.name='ExeGate folding handle hinge';
   hinge.position.set(x,pivotY,pivotZ);
   const handle=new THREE.Mesh(pullGeometry,handleGrip);
   handle.name='ExeGate folding handle with open finger ring';
   hinge.add(handle);
   for(const y of [-12,-14.2,-16.4,-18.6,-20.8]){
    box(hinge,8.6,.72,.24,0,y,.78,handleGrip,{shadow:false}).name='ExeGate handle grip rib';
   }
   for(const dx of [-2.5,0,2.5])for(const y of [-1,-3.2,-5.4]){
    cylinder(hinge,.38,.14,dx,y,.86,gripDots,'z');
   }
   hinge.traverse(part=>{part.userData.upsHandle=hinge});
   g.add(hinge);
   g.userData.upsHandles.push(hinge);
  }
  const lcdBorder=rect(lcdX,lcdY,73.35,45.35);
  addRectHole(lcdBorder,lcdX,lcdY,70.15,42.15);
  const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(lcdBorder,{depth:1.05,bevelEnabled:false}),lcdFrame);
  frame.position.z=frontZ-1.4;g.add(frame);
  box(g,71,43,.8,lcdX,lcdY,frontZ-1.3,lcdGlass,{shadow:false});
  const c=document.createElement('canvas');c.width=570;c.height=340;const ctx=c.getContext('2d');upsScreenContext=ctx;
  drawUpsLcd(ctx,230,230,48,82);
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.needsUpdate=true;upsScreenTexture=tx;
  const display=new THREE.Mesh(new THREE.PlaneGeometry(70.2,42.2),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}));
  display.name='ExeGate inset LCD';display.position.set(lcdX,lcdY,frontZ-.62);g.add(display);
  const screenCover=new THREE.Mesh(new THREE.PlaneGeometry(70.15,42.15),new THREE.MeshPhysicalMaterial({
   color:'#32342f',roughness:.25,transparent:true,opacity:.065,depthWrite:false,specularIntensity:.3
  }));
  screenCover.name='ExeGate LCD protective window';
  screenCover.position.set(lcdX,lcdY,frontZ-.42);
  g.add(screenCover);
  cylinder(g,7.3,1.1,buttonX,buttonY,frontZ-.27,buttonRing,'z');
  cylinder(g,6.25,.84,buttonX,buttonY,frontZ+.33,buttonFace,'z');
  const powerInk=mat('#535a5b',.58,.21);
  const powerRing=new THREE.Mesh(new THREE.TorusGeometry(3.1,.29,6,22,Math.PI*1.55),powerInk);
  powerRing.rotation.z=Math.PI*.725;
  powerRing.position.set(buttonX,buttonY-.45,frontZ+.84);
  g.add(powerRing);
  box(g,.54,3.4,.2,buttonX,buttonY+1.9,frontZ+.86,powerInk,{shadow:false});
  // Silver-gold print dimensions follow the EX293851 front photograph.
  const logo=document.createElement('canvas');
  logo.width=512;logo.height=96;
  drawExeGateWordmark(logo.getContext('2d'),8,4,496,88,'#e6dda8');
  const logoTx=new THREE.CanvasTexture(logo);
  logoTx.colorSpace=THREE.SRGBColorSpace;
  const logoMesh=new THREE.Mesh(new THREE.PlaneGeometry(37.5,7.4),
   new THREE.MeshBasicMaterial({map:logoTx,transparent:true,alphaTest:.001,depthWrite:false,toneMapped:false}));
  logoMesh.name='ExeGate factory fascia wordmark';
  logoMesh.position.set(140.3,-31.5,frontZ+.04);
  g.add(logoMesh);
  const lidScrew=mat('#25282a',.42,.34),lidSlot=mat('#090b0b',.63,.06);
  const lidLabel=document.createElement('canvas');lidLabel.width=560;lidLabel.height=460;
  const labelInk=lidLabel.getContext('2d');
  labelInk.fillStyle='#eeece4';labelInk.fillRect(0,0,560,460);
  labelInk.fillStyle='#171918';labelInk.font='bold 42px Arial';
  drawExeGateWordmark(labelInk,26,30,177,32,'#171918');
  labelInk.font='22px Arial';
  labelInk.fillText('ServerRM UNL-2000',26,109);
  labelInk.fillText('LCD · AVR · 2U',26,143);
  labelInk.fillRect(26,173,508,2);
  labelInk.font='21px Arial';
  labelInk.fillText('2000 VA / 1200 W',26,225);
  labelInk.fillText('Model EX293851',26,262);
  labelInk.fillRect(26,286,508,2);
  labelInk.font='bold 30px Arial';
  labelInk.fillText('UPS',26,345);
  const lidLabelTexture=new THREE.CanvasTexture(lidLabel);
  lidLabelTexture.colorSpace=THREE.SRGBColorSpace;
  const sticker=new THREE.Mesh(new THREE.PlaneGeometry(70,57),new THREE.MeshBasicMaterial({map:lidLabelTexture}));
  sticker.name='ExeGate upper identification label';
  sticker.rotation.x=-Math.PI/2;
  sticker.position.set(113,d.height/2+.04,-279);
  g.add(sticker);
  for(const x of [-178,-62,59,178]){
   cylinder(g,2.35,.34,x,d.height/2+.17,-7,lidScrew,'y');
   box(g,2.45,.08,.35,x,d.height/2+.35,-7,lidSlot,{shadow:false});
   box(g,.35,.08,2.45,x,d.height/2+.36,-7,lidSlot,{shadow:false});
  }
 }
}
if(d.id==='nvr32'){
 for(const part of g.children)part.position.z+=nvr32FrontOffset;
 g.updateMatrixWorld(true);
 g.userData.doorClearanceMm=rack.userData.closedDoorBackZ-equipmentMountZ-new THREE.Box3().setFromObject(g).max.z;
}
// Rack ears match each device's finish and overlap the front rack profiles.
// Two chrome M6 fasteners per side clamp each 1U unit to the rails.
const rackX=rackHoleCenterX, mountH=mountUnits(d)*U, flangeW=d.id.startsWith('ventBlank')?25:18;
const earMaterial=chassisMaterial;
const earCrease=mat('#303537',.48,.34),earStamp=mat('#252a2c',.5,.3);
const lowerBoltOffset=supportedEquipment.has(d.id)?U/2:6.35;
const upperBoltOffset=d.id==='nvr32'?U/2:6.35;
const boltYs=(d.id==='din'?[-dinSlotPitch,dinSlotPitch]:[-mountH/2+lowerBoltOffset,mountH/2-upperBoltOffset]).map(y=>y-rackOffsetY(d));
if(d.id!=='fan')g.userData.frontBoltYs=boltYs;
 const isDahuaSwitch=d.id==='dahua1'||d.id==='dahua2'||d.id==='gigabit';
if(isDahuaSwitch){
 // The Dahua chassis is 440 mm wide; 465.1 mm post spacing plus 8.75 mm
 // margins gives the standard 482.6 mm outside width of a 19-inch flange.
 // Dahua's linked installation sheet shows two rack screws per side but does
 // not dimension the ear kit. Reconstruct a compact 19-inch flange: clipped
 // front plate, short formed side return and two small dark chassis screws.
 const bodyEdge=d.width/2,outerEdge=rackX+8.75,earThickness=2;
 const flangeBack=frontRailFaceZ-equipmentMountZ+cageClipFrontProjection,flangeFront=flangeBack+earThickness;
 const tabBottom=-U/2+.5-rackOffsetY(d),tabTop=U/2-.5-rackOffsetY(d);
 const innerHalfHeight=d.height/2-1.2;
 const sideScrewMat=coated('#34393b',.38,.58),sideScrewSlot=mat('#171a1b',.48,.22);
 for(const side of [-1,1]){
  const shape=new THREE.Shape();
  const corners=[[bodyEdge-.4,-innerHalfHeight+1.5],[bodyEdge+1.6,-innerHalfHeight],
   [bodyEdge+6,tabBottom],[outerEdge-2,tabBottom],[outerEdge,tabBottom+2],
   [outerEdge,tabTop-2],[outerEdge-2,tabTop],[bodyEdge+6,tabTop],
   [bodyEdge+1.6,innerHalfHeight],[bodyEdge-.4,innerHalfHeight-1.5]];
  corners.forEach(([x,y],i)=>i?shape.lineTo(side*x,y):shape.moveTo(side*x,y));shape.closePath();
  for(const yy of boltYs)addHorizontalSlot(shape,side*rackX,yy,8.1,3.2);
  const flangeGeo=new THREE.ExtrudeGeometry(shape,{depth:earThickness,bevelEnabled:false,steps:1});
  const flange=new THREE.Mesh(flangeGeo,earMaterial);
  flange.name='Dahua front mounting flange';
  flange.position.z=flangeBack;flange.castShadow=true;g.add(flange);
  const returnHalfHeight=d.height/2-1.3,returnThickness=1.6;
  const rear=-dahuaEarFixing.returnEndZ,front=-flangeBack;
  const leg=new THREE.Shape();
  leg.moveTo(front,-returnHalfHeight);leg.lineTo(rear-1,-returnHalfHeight);
  leg.lineTo(rear,-returnHalfHeight+1);leg.lineTo(rear,returnHalfHeight-1);
  leg.lineTo(rear-1,returnHalfHeight);leg.lineTo(front,returnHalfHeight);leg.closePath();
  for(const y of dahuaEarFixing.sideYs)addRoundHole(leg,-dahuaEarFixing.sideZ,y,dahuaEarFixing.holeRadius);
  const legGeometry=new THREE.ExtrudeGeometry(leg,{depth:returnThickness,bevelEnabled:false,curveSegments:16});
  legGeometry.rotateY(Math.PI/2);
  const legMesh=new THREE.Mesh(legGeometry,earMaterial);
  legMesh.name='Dahua folded side bracket with vertical fixing pair';
  legMesh.position.x=side*bodyEdge;legMesh.scale.x=side;legMesh.castShadow=true;g.add(legMesh);
  for(const y of dahuaEarFixing.sideYs){
   const outer=bodyEdge+returnThickness,z=dahuaEarFixing.sideZ,shankLength=returnThickness+1.2;
   cylinder(g,1.49,shankLength,side*(outer-shankLength/2),y,z,sideScrewMat,'x').name='Dahua side screw shank';
   cylinder(g,2.25,.72,side*(outer+.36),y,z,sideScrewMat,'x').name='Dahua side screw head';
   for(const [h,w] of [[1.85,.34],[.34,1.85]])box(g,.07,h,w,side*(outer+.73),y,z,sideScrewSlot,{shadow:false});
  }
  for(const yy of boltYs)addFrontRackFastener(g,side*rackX,yy,flangeFront);
 }
}else if(d.id==='nvr16'||d.id==='nvr32'){
 const isM4=d.id==='nvr32',bodyEdge=d.width/2,outerEdge=rackX+8.75;
 const offset=isM4?nvr32FrontOffset:0;
 const flangeBack=frontRailFaceZ-equipmentMountZ+cageClipFrontProjection,flangeFront=flangeBack+2;
 const halfH=isM4?nvrRackFlangeHalfHeight(d):U/2-.5;
 const cutFloor=isM4?nvrFlangePreviewFloor(d):null;
 const relieved=isM4&&nvr32FlangePreview&&cutFloor<halfH-.5;
 const foldThickness=isM4?2.1:1.6,foldBack=isM4?-55+offset:-32;
 const bendWidth=foldThickness+1.25,bendStartX=bodyEdge+bendWidth;
 const bendEndZ=flangeBack-1.25;
 const returnHalfH=halfH-(isM4?.7:2);
 const bracketFinish=new THREE.MeshPhysicalMaterial({color:'#101315',roughness:.76,metalness:.08,specularIntensity:.22});
 const attachment=nvrSideFixings[d.id].map(([y,z])=>[y,z+offset]);
 const attachHead=mat('#41474a',.45,.58),attachSlot=mat('#111416',.5,.15);
 for(const side of [-1,1]){
  const flange=new THREE.Shape();
  const edge=[[bendStartX,-returnHalfH],[bendStartX+1.5,-halfH],[outerEdge-1.5,-halfH],
   [outerEdge,-halfH+1.5],[outerEdge,halfH-1.5],[outerEdge-1.5,halfH]];
  if(relieved){
   const edgeInset=5.5,corner=.5;
   edge.push([rackX+edgeInset+corner,halfH],[rackX+edgeInset,halfH-corner],
    [rackX+edgeInset,cutFloor+corner],[rackX+edgeInset-corner,cutFloor],
    [rackX-edgeInset+corner,cutFloor],[rackX-edgeInset,cutFloor+corner],
    [rackX-edgeInset,halfH-corner],[rackX-edgeInset-corner,halfH]);
  }
  edge.push([bendStartX+1.5,halfH],[bendStartX,returnHalfH]);
  edge.forEach(([x,y],i)=>i?flange.lineTo(side*x,y):flange.moveTo(side*x,y));
  flange.closePath();
  for(const yy of boltYs)addHorizontalSlot(flange,side*rackX,yy,9.2,3.2);
  const wing=new THREE.Mesh(new THREE.ExtrudeGeometry(flange,{depth:2,bevelEnabled:false}),bracketFinish);
  wing.name=relieved?'Hikvision front flange clearance preview':'Hikvision front mounting flange';
  wing.position.z=flangeBack;wing.castShadow=true;g.add(wing);
  const returnFace=new THREE.Shape();
  returnFace.moveTo(-bendEndZ,-returnHalfH);returnFace.lineTo(-foldBack,-returnHalfH);
  returnFace.lineTo(-foldBack,returnHalfH);returnFace.lineTo(-bendEndZ,returnHalfH);returnFace.closePath();
  for(const [y,z] of attachment)addRoundHole(returnFace,-z,y,1.65);
  const foldGeometry=new THREE.ExtrudeGeometry(returnFace,{depth:foldThickness,bevelEnabled:false,curveSegments:18});
  foldGeometry.rotateY(Math.PI/2);
  const fold=new THREE.Mesh(foldGeometry,bracketFinish);
  fold.name='Hikvision folded side mount';
  fold.position.x=side*bodyEdge;fold.scale.x=side;fold.castShadow=true;g.add(fold);
  const bend=new THREE.Shape();
  bend.moveTo(side*bendStartX,-flangeFront);
  bend.quadraticCurveTo(side*bodyEdge,-flangeFront,side*bodyEdge,-bendEndZ);
  bend.lineTo(side*(bodyEdge+foldThickness),-bendEndZ);
  bend.quadraticCurveTo(side*(bodyEdge+foldThickness),-flangeBack,side*bendStartX,-flangeBack);
  bend.closePath();
  const bendGeometry=new THREE.ExtrudeGeometry(bend,{depth:2*returnHalfH,bevelEnabled:false,curveSegments:12});
  bendGeometry.rotateX(-Math.PI/2);
  const bendMesh=new THREE.Mesh(bendGeometry,bracketFinish);
  bendMesh.name='Hikvision formed corner joining flange and side return';
  bendMesh.position.y=-returnHalfH;
  bendMesh.castShadow=true;g.add(bendMesh);
  // The M4 side drawing is rotated: the pair is across chassis height at
  // one depth, and the third screw sits farther back at mid-height.
  for(const [y,z] of attachment){
   const x=bodyEdge+foldThickness;
   const shankLength=foldThickness+1.65;
   cylinder(g,1.49,shankLength,side*(x-shankLength/2),y,z,attachHead,'x').name='Hikvision chassis fastener shank';
   cylinder(g,2.65,.74,side*(x+.37),y,z,attachHead,'x').name='Hikvision chassis fastener head';
   for(const [h,w] of [[2.2,.38],[.38,2.2]])box(g,.055,h,w,side*(x+.745),y,z,attachSlot,{shadow:false});
  }
  for(const yy of boltYs)addFrontRackFastener(g,side*rackX,yy,flangeFront);
 }
}else{
 for(const side of [-1,1]){
  // The W&T tray is 440 mm across even though its 482 mm overall width
  // includes the rack ears; bridge its formed side channels to those ears.
  const bodyEdge=d.id.startsWith('org')?220:d.width/2,outerEdge=rackX+8.75,earThickness=d.id==='ups'?upsRackEarThickness:2;
  const innerEdge=d.id==='ups'?bodyEdge:outerEdge-flangeW;
  const earHalfH=supportedEquipment.has(d.id)?d.height/2:mountH/2;
   const plateFront=isDirectMountPatch?patchSheetFrontZ:d.id.startsWith('ventBlank')?blankSheetFrontZ:
    d.id.startsWith('org')?organizerSheetBackZ+integralSheetThickness:null;
 // The KRAULER patch panel is a one-piece chassis which bolts directly to the
 // posts; it has no separate ears or decorative flange seam. The CMO DIN face
 // is also kept clear of any second plate over its module faces.
  const integralFront=d.id.startsWith('ventBlank')||isDirectMountPatch||d.id==='din'||organizerIds.includes(d.id);
  if(!integralFront){
   const earShape=new THREE.Shape();
   const points=side>0
    ?[[innerEdge,-earHalfH+2.4],[innerEdge+2,-earHalfH],[outerEdge-2,-earHalfH],[outerEdge,-earHalfH+2],[outerEdge,earHalfH-2],[outerEdge-2,earHalfH],[innerEdge+2,earHalfH],[innerEdge,earHalfH-2.4]]
    :[[-innerEdge,-earHalfH+2.4],[-innerEdge-2,-earHalfH],[-outerEdge+2,-earHalfH],[-outerEdge,-earHalfH+2],[-outerEdge,earHalfH-2],[-outerEdge+2,earHalfH],[-innerEdge-2,earHalfH],[-innerEdge,earHalfH-2.4]];
   points.forEach(([x,y],i)=>i?earShape.lineTo(x,y):earShape.moveTo(x,y));earShape.closePath();
   if(d.id==='ups'){
    // The installed bracket has six horizontal slots with rounded ends.
    for(const y of upsRackSlotRows)addHorizontalSlot(earShape,side*rackX,y-rackOffsetY(d),13.2,3.35);
   }else for(const yy of boltYs){const hole=new THREE.Path();hole.absellipse(side*rackX,yy,3.45,5.2,0,Math.PI*2,false,0);earShape.holes.push(hole);}
   const earGeo=new THREE.ExtrudeGeometry(earShape,{depth:earThickness,bevelEnabled:false,steps:1});
   const earPlate=new THREE.Mesh(earGeo,earMaterial);
   earPlate.position.z=d.id==='ups'?frontRailFaceZ-equipmentMountZ+cageClipFrontProjection:5-earThickness/2;
   earPlate.castShadow=true;g.add(earPlate);
  }
  const bridgeW=innerEdge-bodyEdge;
  if(d.id==='din'){
   const seamX=side*(innerEdge-1.2);
   box(g,.5,mountH-5,.42,seamX,0,5.08,earCrease,{shadow:false});
   for(const yy of boltYs){
    // A shallow stamped lip around the slotted hole makes the built-in ear
    // read as formed sheet metal; the M6 washer remains visible above it.
    const rim=new THREE.Shape();rim.absellipse(side*rackX,yy,4.15,5.9,0,Math.PI*2,false,0);
    const aperture=new THREE.Path();aperture.absellipse(side*rackX,yy,3.45,5.2,0,Math.PI*2,false,0);rim.holes.push(aperture);
    const rimMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(rim,{depth:.22,bevelEnabled:false,steps:1}),earStamp);
    rimMesh.position.z=5.95;g.add(rimMesh);
   }
  }
  if(bridgeW>2&&!integralFront){
   const armH=Math.min(8,Math.max(5,mountH*.12));
   for(const yy of [-mountH/2+armH/2,mountH/2-armH/2])
    box(g,bridgeW,armH,2,side*(bodyEdge+bridgeW/2),yy,4.7,earMaterial);
  }
  // Separate L-return ears are tied into the side wall with two small painted
  // screws on the shallow units that do not have a full-width front chassis.
  if(d.id==='ups'){
   // Four chassis screws in two pairs. Depth and offsets are photo estimates.
   const sideLeaf=new THREE.Shape(),sideThickness=1.6;
   sideLeaf.moveTo(-4.2,-earHalfH+1.8);
   sideLeaf.lineTo(30,-earHalfH+1.8);
   sideLeaf.lineTo(30,earHalfH-1.8);
   sideLeaf.lineTo(-4.2,earHalfH-1.8);
   sideLeaf.closePath();
   const attachHead=mat('#a6a094',.38,.62),attachSlot=mat('#353431',.5,.25);
   const headGeometry=new THREE.CylinderGeometry(2.4,1.52,.8,24);
   const shankLength=sideThickness+2.55;
   for(const y of upsEarFixing.sideYs)for(const depth of upsEarFixing.depths){
    addRoundHole(sideLeaf,depth,y,upsEarFixing.holeRadius);
    const outer=bodyEdge+sideThickness;
    cylinder(g,1.49,shankLength,side*(outer-shankLength/2),y,-depth,attachHead,'x').name='ExeGate bracket screw shank';
    const head=new THREE.Mesh(headGeometry,attachHead);
    head.name='ExeGate bracket screw head';
    head.rotation.z=-side*Math.PI/2;
    head.position.set(side*(outer+.16),y,-depth);g.add(head);
    for(const [h,w] of [[2.3,.46],[.46,2.3]])box(g,.08,h,w,side*(outer+.58),y,-depth,attachSlot,{shadow:false});
   }
   const leaf=new THREE.Mesh(new THREE.ExtrudeGeometry(sideLeaf,{depth:sideThickness,bevelEnabled:false}),earMaterial);
   leaf.rotation.y=Math.PI/2;
   leaf.position.x=side>0?bodyEdge:-bodyEdge-sideThickness;
   leaf.name='ExeGate L bracket side return';
   leaf.castShadow=true;
   g.add(leaf);
  }else if(d.id==='fan'){
   const bodyOffset=(d.height-U)/2,returnH=Math.min(mountH-6,d.height-6),returnD=32;
   const attachHead=mat('#303537',.38,.58),attachSlot=mat('#171a1b',.48,.22);
   box(g,1.4,returnH,returnD,side*(bodyEdge+.7),bodyOffset,-returnD/2,earMaterial);
   for(const yy of [bodyOffset-returnH/2+6.5,bodyOffset+returnH/2-6.5]){
    cylinder(g,2.2,1.25,side*(bodyEdge+1.05),yy,-15,attachHead,'x');
    box(g,.35,1.35,.5,side*(bodyEdge+1.72),yy,-15,attachSlot,{shadow:false});
   }
  }
  for(const yy of boltYs){
    if(d.id==='din'){
     const shank=addRackNutAndShank(g,side*rackX,yy,frontRailFaceZ-equipmentMountZ,dinFaceZ+frontWasherThickness,boltShank,true);
     const screw=rackHardware(g,'CMO movable TERACOM screw and washer');
     screw.userData.movesWithDinCover=true;
     screw.position.z=dinFaceZ;
     shank.position.z-=dinFaceZ;
     screw.add(shank);
     addFrontRackBoltHead(screw,side*rackX,yy,0);
     (g.userData.dinRackFasteners??=[]).push(screw);
     continue;
    }
    if(plateFront!==null){
     addFrontRackFastener(g,side*rackX,yy,plateFront);
     continue;
    }
    const upsFlangeFront=frontRailFaceZ-equipmentMountZ+upsRackEarFront;
    const shankFront=d.id==='ups'?upsFlangeFront+frontWasherThickness:7.2;
    if(supportedEquipment.has(d.id)&&yy===boltYs[0]){
    const hardware=rackHardware(g,'M6 · UPS through support');
    const backZ=frontRailFaceZ-equipmentMountZ-rackRailThickness-supportRailThickness;
    const threadedBlock=new THREE.Mesh(cageNutGeometry,cageNutMaterial);
    threadedBlock.position.set(side*rackX,yy,backZ-cageNutDepth);
    hardware.add(threadedBlock);
    addTeracomShank(hardware,side*rackX,yy,shankFront,boltShank);
   }else addRackNutAndShank(g,side*rackX,yy,frontRailFaceZ-equipmentMountZ,shankFront,boltShank,d.id==='ups');
   if(d.id==='ups'){
    addFrontRackBoltHead(g,side*rackX,yy,upsFlangeFront);
    continue;
   }
   const hardware=rackHardware(g,'M6 head and washer');
   cylinder(hardware,6.4,1.25,side*rackX,yy,6.8,boltWasher,'z');
   cylinder(hardware,4.8,2.3,side*rackX,yy,8.2,boltHead,'z');
   box(hardware,5.2,.8,.4,side*rackX,yy,9.42,boltRecess,{shadow:false});
   box(hardware,.8,5.2,.4,side*rackX,yy,9.43,boltRecess,{shadow:false});
  }
 }
}
const calloutNames={fan:'Временный вентблок',ventBlank:'Фальш-панель 1U',ventBlank2:'Фальш-панель 1U №2',patch1:'Патч-панель №1',org1:'Органайзер W&T №1',dahua1:'Dahua PoE №1',patch2:'Патч-панель №2',org2:'Органайзер W&T №2',org3:'Органайзер W&T №3',dahua2:'Dahua PoE №2',gigabit:'Dahua SG1016',nvr16:'NVR 16 каналов',nvr32:'NVR 32 канала',din:'DIN-панель',ups:'ExeGate UPS'};
const labelElement=document.createElement('div');labelElement.className='component-label';labelElement.textContent=calloutNames[d.id]||d.short;
calloutLayer.append(labelElement);const leader=document.createElementNS('http://www.w3.org/2000/svg','line');leader.setAttribute('stroke','#526c81');leader.setAttribute('stroke-width','0.9');leader.setAttribute('stroke-opacity','.72');calloutSvg.append(leader);g.userData.callout={element:labelElement,line:leader,id:d.id};calloutRecords.push({object:g,element:labelElement,line:leader,id:d.id});
if(rearCableFitDevices.has(d.id)){
 g.updateMatrixWorld(true);
 g.userData.rearPorts=[];
 g.traverse(object=>{
  if(object.userData.rearPort)g.userData.rearPorts.push({...object.userData.rearPort,bounds:new THREE.Box3().setFromObject(object)});
 });
}
g.position.set(0,uY(d.u,mountUnits(d)*U)+rackOffsetY(d),equipmentMountZ);return g}
const patchCordColors={red:{label:'Красный',jacket:'#d92331',boot:'#9f1723'},blue:{label:'Синий',jacket:'#2567b5',boot:'#174273'},yellow:{label:'Жёлтый',jacket:'#e4bb25',boot:'#a98516'},green:{label:'Зелёный',jacket:'#168456',boot:'#0d5939'},gray:{label:'Серый',jacket:'#7b858a',boot:'#50595d'},pink:{label:'Розовый',jacket:'#d64d8d',boot:'#92355f'},lime:{label:'Салатовый',jacket:'#81ae35',boot:'#587822'},cyan:{label:'Голубой',jacket:'#39aabb',boot:'#24717c'},violet:{label:'Фиолетовый',jacket:'#7952a5',boot:'#50376d'}};
let patchCordColor='scheme';
const cordJacket=mat('#c51d27',.73,.03),cordBoot=mat('#a9151f',.68,.02),yellowJacket=mat('#e4bb25',.69,.03),yellowBoot=mat('#c39b16',.64,.02),plugBody=mat('#aeb8ba',.34,.12),plugLatch=mat('#7d888a',.38,.14);
const serviceJacket=mat(patchCordColors.violet.jacket,.72,.03),serviceBoot=mat(patchCordColors.violet.boot,.68,.02);
function applyPatchCordPalette(){const scheme=patchCordColor==='scheme',red=patchCordColors.red,yellow=patchCordColors.yellow,first=scheme?red:patchCordColors[patchCordColor],second=scheme?yellow:first;cordJacket.color.set(first.jacket);cordBoot.color.set(first.boot);yellowJacket.color.set(second.jacket);yellowBoot.color.set(second.boot);const service=scheme?patchCordColors.violet:first;serviceJacket.color.set(service.jacket);serviceBoot.color.set(service.boot);const select=document.querySelector('#patch-cord-color');if(select)select.value=patchCordColor}
const plugOutline=new THREE.Shape();plugOutline.moveTo(-4.15,-2.9);plugOutline.lineTo(-4.75,-2.25);plugOutline.lineTo(-4.75,2.25);plugOutline.lineTo(-4.15,2.9);plugOutline.lineTo(4.15,2.9);plugOutline.lineTo(4.75,2.25);plugOutline.lineTo(4.75,-2.25);plugOutline.lineTo(4.15,-2.9);plugOutline.closePath();
const plugShellGeometry=new THREE.ExtrudeGeometry(plugOutline,{depth:8.8,bevelEnabled:false});
const patchCordLengthOptionsMm=[150,250,500,1000,1500,2000,3000];
const plugInsertionMm=2.1,bootExitMm=18.2;
const patchCordEstimate={connectorAllowanceMm:2*(plugInsertionMm+bootExitMm),routingAllowanceMm:30,shortLengthTolerance:.05};
const patchCordDiameter=4.3;
const cableClearanceSampleMm=.17;
const cordFitInputs=new Map();
// Profiles per port for the two bundles with the panel, organizer and switch
// in adjacent units. Offsets are in mm relative to each comb guide.
// Columns: upper/lower sweep depth, upper/lower guide depth, vertical tangent,
// upper/lower depth tangent, sweep height and guide height. The optional
// next values trim lateral tangent on the tightest entry/exit. Two final
// optional multipliers tune the length of the handles at the entry and exit.
const redTrayProfiles=[
 [-10.17,-3.45,2.03,2.85,11.02,4.21,-3.07,10.24,26.79],
 [-1.18,-11.89,-2.25,-7.29,7.34,-2.41,-3.83,7.93,27.69,0,0,1,1.352],
 [-5.74,-4.97,3.32,-4.17,5.6,-5.01,4.99,7.8,26.49],
 [-12.91,-7.26,1.47,-6.31,13.54,-6.29,-1.85,9.42,25.98,0,0,1.352],
 [-7.38,2.06,1.36,2.37,15.55,4.65,7.27,9.41,25.62],
 [-14.32,-7.35,-1.41,-5.36,10.91,-6.57,3.04,6.41,24.46,0,0,1.352],
 [-6.85,2.3,0.01,-0.93,12.03,-5.95,2.5,10.6,27.81],
 [-14.67,0.3,-3.55,-3.56,16.57,-4.87,7.41,5.82,23.21],
 [-2.64,0.22,2.8,-0.26,17.28,3.87,6.62,10.57,27.25],
 [-4,-1.63,1.79,-1.69,12.43,-7.92,5.95,6.84,25.05,0,0,1,0.84],
 [3,2.53,-2.47,3,16.42,5.69,-3.62,10.46,27.02],
 [2.86,2.49,3.92,2.36,15.97,-8.04,2.42,10.6,26,0,0,1,0.648],
 [1.24,0.87,-3.86,2,17,1.43,2.14,10.6,26.12,0,0,1.352],
 [-8.7,-8.14,-1.24,-3.14,9.65,-9.9,9.38,6.91,24.04,0,0,1,0.648],
 [-2.49,-2.26,1.61,1.79,13.11,-3.22,1.87,10.6,28.85],
 [2.38,-4.82,-0.6,-2.06,14.71,-9.9,-0.8,10.59,26.88,0,0,1,0.648],
 [3,1.9,-2.53,-3.96,12.9,4.47,-6.96,10.6,28.82],
 [-6.05,-8.31,-2.8,-4.07,15.89,1.2,4.81,10.6,27.78,0,0,1,0.648],
 [1.57,1.23,-2.97,-0.42,15.72,4.66,6.5,10.6,28.17],
 [-3.63,-11.92,3.54,-5.67,12.16,-8.22,4.07,10.6,28.66],
 [2.71,-4.09,1.4,-0.78,12.73,-5.52,1.18,10.47,28.7,0.24,0.1,0.968,0.936],
 [2.44,-3.7,0.17,-5.3,12.35,-5.06,-0.93,10.6,29.76],
 [1.68,1.7,2.81,-0.01,13.55,10,-3.34,10.53,29],
 [0.31,-15.08,2.37,-5.82,14.83,-7.01,11.12,12.75,29.84,1.64,1.9],
];
const yellowTrayProfiles=[
 [-10.04,-5.30,-3.55,.51,9.20,-1.52,8.85,9.44,24.00],
 [-6.45,-13.24,-3.91,.55,13.34,-.65,3.42,8.84,25.34],
 [.43,-8.55,1.17,-5.10,14.26,-2.91,4.77,9.38,28.20],
 [1.04,-11.89,-1.36,-5.63,16.97,2.38,6.98,8.65,27.82],
 [-3.40,-3.21,-3.62,2.36,9.89,7.40,-1.61,10.13,29.00],
 [.79,-12.23,-2.30,-1.26,14.69,-3.23,2.04,10.60,26.78],
 [-5.26,.65,-2.22,-.09,15.04,-9.20,-2.96,10.60,28.16],
 [-13.38,-7.41,-3.18,-1.90,22.37,-9.27,8.39,13.85,25.23,5.74,5.99],
 [-5.34,3.00,-.44,1.67,15.86,1.98,6.79,6.55,24.14],
 [-10.50,-2.01,-3.15,1.65,10.76,-8.82,6.84,7.29,24.00],
 [-1.04,3.00,3.40,2.31,15.00,2.20,-9.75,6.19,24.62],
 [-.79,-3.03,-1.44,-.33,13.32,-3.54,2.95,6.67,24.26]
];
const defaultTrayProfile=[0,0,0,0,14.7,0,0,7.66,24.48];
const cableInspectionLayer=31;
let cableInspection=null;
const inspectedCordToggle=document.querySelector('#inspected-cord-toggle');
const cableContactMarker=new THREE.Mesh(
 new THREE.RingGeometry(3.2,4,32),
 new THREE.MeshBasicMaterial({color:'#51e5ff',side:THREE.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false})
);
cableContactMarker.visible=false;
cableContactMarker.renderOrder=10;
scene.add(cableContactMarker);
const cableEndpointGeometry=new THREE.RingGeometry(5.1,5.8,32);
const cableEndpointMaterial=new THREE.MeshBasicMaterial({color:'#51e5ff',side:THREE.DoubleSide,toneMapped:false});
const cableEndpointMarkers=[0,1].map(()=>{
 const marker=new THREE.Mesh(cableEndpointGeometry,cableEndpointMaterial);
 marker.visible=false;
 scene.add(marker);
 return marker;
});
function applyCableInspectionLayers(){
 const {group,port}=cableInspection??{};
 const isolate=group&&(!port||!unpluggedPorts[group.userData.switchId].has(port));
 for(const bundle of [patchCableGroup,yellowCableGroup]){
  const isActive=group===bundle;
  const ports=!isolate?null:port?isActive?[port]:[]:isActive?closestConnectedCablePair(bundle)?.ports:null;
  for(const mesh of bundle.children){
   mesh.layers.set(ports&&!ports.includes(mesh.userData.cableInspectionPort)?cableInspectionLayer:0);
  }
 }
}
function updateCableContactView(){
 const group=cableInspection?.group;
 if(group&&!group.visible){
  cableInspection=null;
  applyCableInspectionLayers();
 }
 const activeGroup=cableInspection?.group;
 const port=cableInspection?.port;
 const openJack=Boolean(port&&unpluggedPorts[activeGroup.userData.switchId].has(port));
 const contact=activeGroup&&!port?closestConnectedCablePair(activeGroup):null;
 cableContactMarker.visible=!!contact;
 if(contact)cableContactMarker.position.copy(rack.localToWorld(contact.position.clone()));
 const anchors=activeGroup?.userData.portAnchors.get(port);
 const endpoints=openJack?anchors?.jacks:anchors?.boots;
 cableEndpointMarkers.forEach((marker,index)=>{
  marker.visible=!!endpoints;
  if(endpoints)marker.position.copy(rack.localToWorld(endpoints[index].clone()));
 });
 for(const id of organizerIds){
  const group=organizerBundle(id);
  const cover=deviceMeshes.get(id)?.userData.organizerCover;
  if(cover)cover.visible=!renderedCoverRemoved(id)&&(!group||activeGroup!==group||openJack);
 }
 inspectedCordToggle.hidden=!endpoints;
 if(endpoints)inspectedCordToggle.textContent=`${openJack?'Подключить':'Отключить'} патч-корд ${port}`;
 syncOrganizerCoverControls();
 const chosenGroup=selected==='org1'?patchCableGroup:yellowCableGroup;
 const button=document.querySelector('#inspect-cable-pair');
 if(button){
  button.disabled=!chosenGroup.visible||!closestConnectedCablePair(chosenGroup);
  button.textContent=activeGroup===chosenGroup&&!cableInspection?.port?'Вернуть общий вид шнуров':'Показать ближайшую пару';
 }
 const select=document.querySelector('#inspect-cable-port');
 if(!select)return;
 select.disabled=!chosenGroup.visible;
 select.value=activeGroup===chosenGroup&&port?String(port):'';
 document.querySelector('#cable-inspection-status').textContent=endpoints
  ?openJack?`Патч-корд ${port} отключён. Кольца отмечают оба свободных гнезда.`
   :`Патч-корд ${port} подключён. Кольца отмечают оба штекера.`:'';
}
function syncOrganizerCoverControls(){
 const allRemoved=organizerIds.every(renderedCoverRemoved);
 document.querySelector('#organizer-cover-toggle').textContent=allRemoved?'Поставить крышки органайзеров':'Снять крышки органайзеров';
 const control=document.querySelector('#selected-organizer-cover');
 if(!control)return;
 const removed=renderedCoverRemoved(selected);
 control.textContent=removed?'Поставить крышку органайзера':'Снять крышку органайзера';
 control.setAttribute('aria-pressed',String(removed));
}
function organizerBundle(id){return id==='org1'?patchCableGroup:id==='org2'?yellowCableGroup:null}
function toggleOrganizerCover(id){
 if(rackInspection){toggleInspectionCover(id);return;}
 removedOrganizerCovers[id]=!removedOrganizerCovers[id];
 const bundle=organizerBundle(id);
 if(bundle&&!removedOrganizerCovers[id]&&cableInspection?.group===bundle)setCableInspection(null);
 applyOptions();
}
function setCableInspection(group,port=null){
 cableInspection=group?{group,port}:null;
 applyCableInspectionLayers();
 updateCableContactView();
}
function inspectRackCord(switchId,port){
 const bundle=patchBundles[switchId];
 if(!bundle?.visible||!bundle.userData.portAnchors.has(port))return false;
 if(cableInspection?.group===bundle&&cableInspection.port===port){
  setCableInspection(null);
 }else{
  const organizerId=patchOrganizerIds[switchId];
  if(selected!==organizerId)setSelected(organizerId);
  setCableInspection(bundle,port);
 }
 return true;
}
function closestCablePair(tracks){
 let closestDistanceSq=Infinity;
 let ports=null,position=null;
 for(let i=0;i<tracks.length;i++){
  for(let j=i+1;j<tracks.length;j++){
   for(const a of tracks[i].points)for(const b of tracks[j].points){
    const dy=a.y-b.y;
    if(dy*dy>=closestDistanceSq)continue;
    const dz=a.z-b.z;
    if(dy*dy+dz*dz>=closestDistanceSq)continue;
    const dx=a.x-b.x,distanceSq=dx*dx+dy*dy+dz*dz;
    if(distanceSq>=closestDistanceSq)continue;
    closestDistanceSq=distanceSq;
    ports=[tracks[i].port,tracks[j].port];
    position=a.clone().add(b).multiplyScalar(.5);
   }
  }
 }
 return ports?{ports,position,sampledCenterDistanceMm:Math.sqrt(closestDistanceSq)}:null;
}
function cableRouteMeasurements(route,connectorAllowanceMm=patchCordEstimate.connectorAllowanceMm){
 const centerlineLengthMm=route.getLength();
 const {routingAllowanceMm,shortLengthTolerance}=patchCordEstimate;
 const endToEndLengthMm=centerlineLengthMm+connectorAllowanceMm;
 const requiredLength=endToEndLengthMm+routingAllowanceMm;
 const trialLengthMm=patchCordLengthOptionsMm.find(length=>length*(1-shortLengthTolerance)>=requiredLength)??null;
 let minimumRadius=Infinity;
 const velocity=new THREE.Vector3(),acceleration=new THREE.Vector3(),cross=new THREE.Vector3();
 for(const {v0,v1,v2,v3} of route.curves){
  const first=v1.clone().sub(v0),second=v2.clone().sub(v1),third=v3.clone().sub(v2);
  const firstChange=second.clone().sub(first),secondChange=third.clone().sub(second);
  for(let sample=0;sample<=2000;sample++){
   const t=sample/2000,u=1-t;
   velocity.copy(first).multiplyScalar(3*u*u).addScaledVector(second,6*u*t).addScaledVector(third,3*t*t);
   acceleration.copy(firstChange).multiplyScalar(6*u).addScaledVector(secondChange,6*t);
   const numerator=cross.crossVectors(velocity,acceleration).length();
   if(numerator>0)minimumRadius=Math.min(minimumRadius,velocity.length()**3/numerator);
  }
 }
 return {
  centerlineLengthMm:Number(centerlineLengthMm.toFixed(1)),
  endToEndLengthMm:Number(endToEndLengthMm.toFixed(1)),
  minimumPathBendMm:Number.isFinite(minimumRadius)?Number(minimumRadius.toFixed(1)):null,
  sampledMinimumBendMm:Number.isFinite(minimumRadius)?minimumRadius:null,
  curveControlPointsMm:route.curves.map(({v0,v1,v2,v3})=>[v0,v1,v2,v3].map(point=>point.toArray())),
  trialLengthMm,
 };
}
function meshBoundsInParent(mesh){
 mesh.geometry.computeBoundingBox();
 mesh.updateMatrix();
 return mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrix);
}
function cableClearance(points,bounds){
 let distance=Infinity;
 for(const point of points){
  for(const bound of bounds)distance=Math.min(distance,bound.distanceToPoint(point));
 }
 // An unsampled point is at most half a step away from a sample.
 return distance-patchCordDiameter/2-cableClearanceSampleMm/2;
}
function combClearance(points,organizer,step){
 const {profile,halfWidth,count,firstX,pitch,rootBounds}=organizer.userData.comb;
 const origin=organizer.position;
 let minimumSq=Infinity;
 for(const point of points){
  const x=point.x-origin.x,z=point.z-origin.z,localY=point.y-origin.y,y=Math.abs(localY);
  // Use the root's bounding box to give a conservative distance estimate.
  for(const root of rootBounds){
   const dx=Math.max(root.min.x-x,0,x-root.max.x),dy=Math.max(root.min.y-localY,0,localY-root.max.y);
   const dz=Math.max(root.min.z-z,0,z-root.max.z);
   minimumSq=Math.min(minimumSq,dx*dx+dy*dy+dz*dz);
  }
  const index=THREE.MathUtils.clamp(Math.round((x-firstX)/pitch),0,count-1);
  const lateral=Math.max(0,Math.abs(x-firstX-index*pitch)-halfWidth);
  if(lateral*lateral>=minimumSq)continue;
  let inside=false,profileSq=Infinity;
  for(let i=0;i<profile.length-1;i++){
   const a=profile[i],b=profile[i+1],dx=b.x-a.x,dy=b.y-a.y;
   if((a.y>y)!==(b.y>y)&&z<a.x+dx*(y-a.y)/dy)inside=!inside;
   const lengthSq=dx*dx+dy*dy;
   if(!lengthSq)continue;
   const t=THREE.MathUtils.clamp(((z-a.x)*dx+(y-a.y)*dy)/lengthSq,0,1);
   profileSq=Math.min(profileSq,(z-a.x-t*dx)**2+(y-a.y-t*dy)**2);
  }
  minimumSq=Math.min(minimumSq,lateral*lateral+(inside?0:profileSq));
 }
 return Math.sqrt(minimumSq)-patchCordDiameter/2-step/2;
}
function samplePatchRoute(route,step){
 return route.curves.flatMap(curve=>{
  // The Bézier speed is bounded by three times the longest control edge.
  const maxEdge=Math.max(curve.v0.distanceTo(curve.v1),curve.v1.distanceTo(curve.v2),curve.v2.distanceTo(curve.v3));
  return curve.getPoints(Math.max(1,Math.ceil(3*maxEdge/step)));
 });
}
function cordRoutes(group){
 return group.children.map(cord=>cord.userData).filter(route=>Number.isInteger(route.patchPort));
}
function connectedCordRoutes(group){
 const disconnected=unpluggedPorts[group.userData.switchId];
 return cordRoutes(group).filter(route=>!disconnected?.has(route.switchPort));
}
function closestConnectedCablePair(group){
 const disconnected=unpluggedPorts[group.userData.switchId],nearest=group.userData.closestPair;
 if(!nearest?.ports.some(port=>disconnected?.has(port)))return nearest;
 const key=[...disconnected].sort((a,b)=>a-b).join(',');
 if(group.userData.connectedPair?.key!==key){
  group.userData.connectedPair={key,pair:closestCablePair(group.userData.routeTracks.filter(track=>!disconnected.has(track.port)))};
 }
 return group.userData.connectedPair.pair;
}
function countCordLengths(routes){
 const counts=new Map();
 for(const {trialLengthMm} of routes)counts.set(trialLengthMm,(counts.get(trialLengthMm)||0)+1);
 return [...counts].sort(([a],[b])=>(a??Infinity)-(b??Infinity)).map(([lengthMm,count])=>({lengthMm,count}));
}
function cableInventory(){
 const first=connectedCordRoutes(patchCableGroup),second=connectedCordRoutes(yellowCableGroup);
 return {dahua1:countCordLengths(first),dahua2:countCordLengths(second),total:countCordLengths([...first,...second])};
}
function cordLengthSummary(counts){
 return counts.map(({lengthMm,count})=>lengthMm===null?`${count} шт. вне диапазона`:`${count} × ${format(lengthMm/10)} см`).join(' · ')||'Нет подключённых шнуров';
}
function renderCableInventory(){
 const counts=cableInventory();
 document.querySelector('#patch-cord-inventory-result').innerHTML=
  [['PoE №1',counts.dahua1],['PoE №2',counts.dahua2],['Всего',counts.total]].map(([label,group])=>
   `<div class="prop"><span>${label}</span><b>${cordLengthSummary(group)}</b></div>`).join('');
}
function checkPatchCordFit(group,{diameterMm,bendRadiusMm}){
 const routes=connectedCordRoutes(group);
 if(!routes.length)return null;
 const byPort=routes.map(route=>{
  const {door,cover,comb}=route.clearanceLowerBoundMm;
  const clearanceMm=diameterMm===null?null:Math.min(door,cover,comb)+(patchCordDiameter-diameterMm)/2;
  const bendTooTight=bendRadiusMm!==null&&route.sampledMinimumBendMm!==null&&route.sampledMinimumBendMm<bendRadiusMm;
  const clearanceLimited=clearanceMm!==null&&clearanceMm<=0;
  return {port:route.switchPort,clearanceMm,bendTooTight,clearanceLimited};
 });
 const nearestPair=closestConnectedCablePair(group);
 const pairClearanceMm=nearestPair&&diameterMm!==null?nearestPair.sampledCenterDistanceMm-diameterMm-cableClearanceSampleMm:null;
 return {byPort,pairClearanceMm,pairPorts:nearestPair?.ports??[]};
}
function mountPatchCordFit(container,group){
 const section=container.querySelector('#patch-cord-fit');
 if(!section)return;
 const id=group.userData.switchId;
 const diameter=section.querySelector('#candidate-cord-diameter'),bend=section.querySelector('#candidate-cord-bend');
 const output=section.querySelector('#candidate-cord-result');
 const input=cordFitInputs.get(id);
 diameter.value=input?.diameterMm??'';
 bend.value=input?.bendRadiusMm??'';
 if(input)section.closest('.cord-measurements').open=section.open=true;
 const update=()=>{
  const entry=cordFitInputs.get(id);
  if(!entry){output.textContent='Введите диаметр и минимальный радиус шнура.';return;}
  const result=checkPatchCordFit(group,entry);
  if(!result){output.textContent='В этой группе нет подключённых шнуров.';return;}
  const tooTight=result.byPort.filter(row=>row.bendTooTight).map(row=>row.port);
  const blocked=result.byPort.filter(row=>row.clearanceLimited).map(row=>row.port);
  const showPorts=ports=>ports.join(', ');
  const mm=value=>`${format(Math.floor(value*100)/100,2)} мм`;
  const summary=[];
  if(entry.diameterMm!==null){
   const closest=result.byPort.reduce((a,b)=>a.clearanceMm<b.clearanceMm?a:b);
   summary.push(blocked.length
    ?`Зазор до деталей не подтверждён на портах ${showPorts(blocked)}.`
    :`До деталей от ${mm(closest.clearanceMm)} на порту ${closest.port}.`);
   if(result.pairClearanceMm!==null)summary.push(result.pairClearanceMm>0
    ?`Между оболочками от ${mm(result.pairClearanceMm)} (порты ${showPorts(result.pairPorts)}).`
    :`Зазор между оболочками не подтверждён для портов ${showPorts(result.pairPorts)}.`);
  }
  if(entry.bendRadiusMm!==null)summary.push(tooTight.length
   ?`Изгиб теснее паспортного на портах ${showPorts(tooTight)}.`
   :'В выборке нет изгибов теснее указанного радиуса.');
  output.textContent=summary.join(' ');
 };
 section.addEventListener('input',()=>{
  const read=field=>field.validity.valid&&Number.isFinite(field.valueAsNumber)&&field.valueAsNumber>0?field.valueAsNumber:null;
  const diameterMm=read(diameter),bendRadiusMm=read(bend);
  if(diameterMm===null&&bendRadiusMm===null)cordFitInputs.delete(id);
  else cordFitInputs.set(id,{diameterMm,bendRadiusMm});
  update();
 });
 section.querySelector('#slim-cat6-preset')?.addEventListener('click',()=>{
  diameter.value='3.8';bend.value='29';
  section.dispatchEvent(new Event('input',{bubbles:true}));
 });
 section.querySelector('#kordz-pro-preset')?.addEventListener('click',()=>{
  diameter.value='3.9';bend.value='11.7';
  section.dispatchEvent(new Event('input',{bubbles:true}));
 });
 update();
 return update;
}
function patchCordMeasurementsMarkup(group){
 const routes=cordRoutes(group);
 if(!routes.length)return '';
 const disconnected=unpluggedPorts[group.userData.switchId];
 const tightestRadius=Math.min(...routes.map(route=>route.minimumPathBendMm));
 const rows=routes.map(({patchPort,switchPort,endToEndLengthMm,minimumPathBendMm,trialLengthMm})=>
  `<tr><td><button class="patch-port-toggle" type="button" data-patch-port="${switchPort}" aria-label="Патч-корд ${patchPort} → ${switchPort}" aria-pressed="${!disconnected.has(switchPort)}" title="Подключить или отключить шнур">${patchPort}→${switchPort}</button></td><td>${format(endToEndLengthMm,1)}</td><td>${format(minimumPathBendMm,1)}</td><td>${format(trialLengthMm,0)}</td></tr>`).join('');
 return `<details class="cord-measurements"><summary id="patch-length-summary">Длины патч-кордов</summary>
  <label class="cable-inspection-field">Осмотреть кабель или гнёзда
   <select id="inspect-cable-port" aria-describedby="cable-inspection-status">
    <option value="">Все патч-корды</option>
    ${routes.map(({patchPort,switchPort})=>`<option value="${switchPort}">Панель ${patchPort} → коммутатор ${switchPort}</option>`).join('')}
   </select>
  </label>
  <p class="hint" id="cable-inspection-status" role="status"></p>
  <p class="hint">Подключено <span id="patch-connected-count"></span> из ${routes.length}. Нажмите на номер порта для подключения или отключения шнура.</p>
  <p class="hint">Длина от кончика до кончика штекеров. Пробный номинал включает 30 мм запаса и допуск −5 %. Радиус изгиба выбранного шнура нужно проверить на примерке.</p>
  <p class="hint" role="note">Самый тесный изгиб в этой группе — ${format(tightestRadius,2)} мм. Это меньше 29 мм для контрольного профиля FS Cat.6 28 AWG; соответствие кабеля не подтверждено.</p>
  <p class="hint" id="patch-clearance-summary"></p>
  <p class="hint">От крышки органайзера до ближайшей детали закрытой двери: ${format(group.userData.coverToDoorMm,2)} мм.</p>
  <details id="patch-cord-fit" class="rear-cable-fit">
   <summary>Проверить выбранный шнур</summary>
   <button class="secondary" id="kordz-pro-preset" type="button">Kordz PRO SlimCat · Ø3,9 мм · радиус 11,7 мм</button>
   <p class="hint">У производителя есть красный и жёлтый Cat.6 28 AWG в длинах 15, 25 и 50 см. Совместимость маршрута с радиусом ещё проверяется.</p>
   <button class="secondary" id="slim-cat6-preset" type="button">FS Cat.6 28 AWG · Ø3,8 мм · радиус 27 ± 2 мм</button>
   <p class="hint">Проверка использует 29 мм — верхнюю границу паспортного допуска радиуса.</p>
   <div class="rear-cable-fields">
    <label>Наружный диаметр, мм<input id="candidate-cord-diameter" type="number" min="0" step="any" inputmode="decimal"></label>
    <label>Минимальный радиус по оси, мм<input id="candidate-cord-bend" type="number" min="0" step="any" inputmode="decimal"></label>
   </div>
   <p class="hint" id="candidate-cord-result" role="status"></p>
   <p class="hint">Введите размеры одного типа кабеля для всей группы. Если паспорт даёт радиус по внутренней кромке, прибавьте половину диаметра. Штекеры и укладку проверяйте на образце.</p>
  </details>
  <p class="hint" id="patch-pair-summary"></p>
  <button class="cord-inspect" id="inspect-cable-pair" type="button">Показать ближайшую пару</button>
  <table aria-label="Измерения патч-кордов"><thead><tr><th scope="col">Порты</th><th scope="col">Длина, мм</th><th scope="col">Радиус, мм</th><th scope="col">Проба, мм</th></tr></thead><tbody>${rows}</tbody></table></details>`;
}
function renderConnectedCordDetails(container,group){
 const routes=connectedCordRoutes(group);
 container.querySelector('#patch-length-summary').textContent=`Длины патч-кордов · ${cordLengthSummary(countCordLengths(routes))}`;
 container.querySelector('#patch-connected-count').textContent=String(routes.length);
 const floorMm=n=>format(Math.floor(n*100)/100,2);
 const limits=[['Дверь','door'],['Крышка','cover'],['Гребёнка','comb']];
 container.querySelector('#patch-clearance-summary').textContent=routes.length
  ?limits.map(([label,key])=>{
   const nearest=routes.reduce((a,b)=>a.clearanceLowerBoundMm[key]<=b.clearanceLowerBoundMm[key]?a:b);
   return `${label}: от ${floorMm(nearest.clearanceLowerBoundMm[key])} мм (порт ${nearest.switchPort}).`;
  }).join(' '):'';
 const pair=closestConnectedCablePair(group);
 const gap=pair?pair.sampledCenterDistanceMm-patchCordDiameter:null;
 container.querySelector('#patch-pair-summary').textContent=pair?
  `Ближайшие подключённые шнуры: ${pair.ports.join(' и ')}. ${gap<0?'Оболочки пересекаются.':gap>cableClearanceSampleMm?
   `Оценка зазора от ${floorMm(gap-cableClearanceSampleMm)} мм.`:'Зазор в пределах точности расчёта.'}`:'';
 container.querySelector('#inspect-cable-pair').hidden=!pair;
}
function buildPatchCords({patchId,organizerId,switchId,count,group,jacket,boot,label}){
 group.traverse(o=>{if(o.isMesh&&o.geometry!==plugShellGeometry)o.geometry.dispose()});group.clear();
 group.userData.closestPair=null;
 group.userData.connectedPair=null;
 group.userData.routeTracks=[];
 group.userData.coverToDoorMm=null;
 group.userData.switchId=switchId;
 group.userData.portAnchors=new Map();
 const patch=deviceMeshes.get(patchId),organizer=deviceMeshes.get(organizerId),networkSwitch=deviceMeshes.get(switchId);
 const routeValid=!!(patch&&organizer&&networkSwitch&&patch.position.y>organizer.position.y&&organizer.position.y>networkSwitch.position.y&&patch.position.y-organizer.position.y<90&&organizer.position.y-networkSwitch.position.y<90);
 if(!routeValid)return false;
 const coverBounds=organizer.userData.organizerCover.children.map(mesh=>meshBoundsInParent(mesh).translate(organizer.position));
 const doorBounds=rack.userData.door.userData.closedCableBounds;
 const point=(x,y,z)=>new THREE.Vector3(x,y,z),orgY=organizer.position.y,orgZ=organizer.position.z;
 const adjacentUnits=Math.abs(patch.position.y-orgY-U)<.01
  &&Math.abs(orgY-networkSwitch.position.y-U)<.01;
 const trayProfiles=organizerId==='org1'?redTrayProfiles:yellowTrayProfiles;
 // The 25 fingers form 24 clear lanes. Patch port n enters upper lane n;
 // two vertically separated cords leave each lower lane for one switch column.
 const laneX=i=>-212+(i+.5)*424/24;
 const tracks=[];
 function connector(x,y,faceZ,latchSide){
  // The clear-plastic plug nose is inserted 2.1 mm into the RJ45 opening.
  // Its eight gold contacts are internal and deliberately not drawn on the
  // outside surface; the socket contacts are occluded by this inserted body.
  const shell=new THREE.Mesh(plugShellGeometry,plugBody);shell.position.set(x,y,faceZ-plugInsertionMm);shell.castShadow=false;group.add(shell);
  // A low spring tongue on the plug's upper/lower side, with a raised press
  // pad at the cable end so it can be pinched to release the connector.
  box(group,3.8,.58,7.6,x,y+latchSide*3.95,faceZ+3.8,plugLatch,{shadow:false});
  box(group,4.5,.78,2.0,x,y+latchSide*4.3,faceZ+6.55,plugLatch,{shadow:false});
  // Keep the release tongue visible between the socket and the strain relief.
  box(group,7.0,5.0,5.0,x,y,faceZ+10.5,boot,{shadow:false});
  box(group,5.2,3.2,6.0,x,y,faceZ+15.5,boot,{shadow:false});
 }
 for(let n=1;n<=count;n++){
  const meshStart=group.children.length;
  const patchX=patchJackX(n);
  const switchColumn=Math.floor((n-1)/2),switchBay=Math.floor(switchColumn/4),switchCol=switchColumn%4;
  const switchX=[-167,-108,-49][switchBay]+(switchCol-1.5)*14.5;
  const patchY=patch.position.y,switchY=networkSwitch.position.y+(n%2===0?5.7:-5.7);
  // The upper switch port exits behind its lower partner in the shared lane.
  const upperX=laneX(n-1),lowerX=laneX(switchColumn),layer=n%2===0?-3.1:3.1;
  const patchFaceZ=patch.position.z+patchJackFaceZ,switchFaceZ=networkSwitch.position.z+dahuaPoeJackFaceZ;
  connector(patchX,patchY,patchFaceZ,-1);connector(switchX,switchY,switchFaceZ,n%2===0?1:-1);
  group.userData.portAnchors.set(n,{
   boots:[point(patchX,patchY,patchFaceZ+10.5),point(switchX,switchY,switchFaceZ+10.5)],
   jacks:[point(patchX,patchY,patchFaceZ+.35),point(switchX,switchY,switchFaceZ+.35)]
  });
  // Keep the leads centred at the comb edges and give the sideways turn
  // room in the tray below the upper fingers and above the lower fingers.
  const profile=adjacentUnits?trayProfiles[n-1]:defaultTrayProfile;
  const [upperSweepZ,lowerSweepZ,upperGuideZ,lowerGuideZ,sweepTangentY,
   upperTangentZ,lowerTangentZ,laneSweepY,laneGuideY,upperSweepTrim=0,lowerSweepTrim=0,entryHandleScale=1,exitHandleScale=1]=profile;
  const laneGuideZ=34.87,laneSweepZ=28.4;
  const channelZ=orgZ+laneSweepZ+layer;
  const a=point(patchX,patchY,patchFaceZ+bootExitMm),b=point(upperX,orgY+laneGuideY,orgZ+laneGuideZ+upperGuideZ);
  const c=point(upperX,orgY+laneSweepY,channelZ+upperSweepZ);
  const d=point(lowerX,orgY-laneSweepY,channelZ+lowerSweepZ);
  const e=point(lowerX,orgY-laneGuideY,orgZ+laneGuideZ+layer+lowerGuideZ),f=point(switchX,switchY,switchFaceZ+bootExitMm);
  const route=new THREE.CurvePath();
  // Match tangent directions across every joint. The plug ends are straight
  // along the connector axes so the jacket flows out of each strain relief.
  const sweep=Math.max(-17,(lowerX-upperX)*.263);
  const upperTangent=point(sweep+upperSweepTrim,-sweepTangentY,upperTangentZ);
  const lowerTangent=point(sweep+lowerSweepTrim,-sweepTangentY,lowerTangentZ);
  const pocketLead=Math.min(.872,(adjacentUnits?5.8:5.92)/Math.max(1,Math.abs(sweep)));
  const inletTangent=point(0,-4.95,-4.1),outletTangent=point(0,-6.15,5);
  const patchBootLead=point(0,0,8),switchBootLead=point(0,0,10);
  route.add(new THREE.CubicBezierCurve3(a,a.clone().add(patchBootLead),b.clone().addScaledVector(inletTangent,-1.3*entryHandleScale),b));
  route.add(new THREE.CubicBezierCurve3(b,b.clone().addScaledVector(inletTangent,entryHandleScale),c.clone().addScaledVector(upperTangent,-pocketLead),c));
  route.add(new THREE.CubicBezierCurve3(c,c.clone().add(upperTangent),d.clone().sub(lowerTangent),d));
  route.add(new THREE.CubicBezierCurve3(d,d.clone().addScaledVector(lowerTangent,pocketLead),e.clone().addScaledVector(outletTangent,-exitHandleScale),e));
  route.add(new THREE.CubicBezierCurve3(e,e.clone().addScaledVector(outletTangent,1.3*exitHandleScale),f.clone().add(switchBootLead),f));
  const cord=new THREE.Mesh(new THREE.TubeGeometry(route,Math.ceil(route.getLength()/1.2),patchCordDiameter/2,9,false),jacket);
  cord.name=`${label} патч-корд ${n}: ${patchId}/${n} → ${switchId}/${n}`;
  cord.userData={patchId,switchId,patchPort:n,switchPort:n,upperLane:n,lowerLane:switchColumn+1,
   ...cableRouteMeasurements(route)};
  cord.castShadow=false;cord.receiveShadow=true;group.add(cord);
  for(let index=meshStart;index<group.children.length;index++)group.children[index].userData.cableInspectionPort=n;
  const routePoints=samplePatchRoute(route,cableClearanceSampleMm);
  let comb=combClearance(routePoints,organizer,cableClearanceSampleMm);
  if(comb<.20){
   const fineStep=.04;
   comb=combClearance(samplePatchRoute(route,fineStep),organizer,fineStep);
  }
  const clearance={door:cableClearance(routePoints,doorBounds),cover:cableClearance(routePoints,coverBounds),comb};
  cord.userData.clearanceLowerBoundMm=clearance;
  tracks.push({port:n,points:routePoints});
 }
 group.userData.closestPair=closestCablePair(tracks);
 group.userData.routeTracks=tracks;
 const coverDoorGaps=coverBounds.flatMap(cover=>doorBounds.filter(door=>
  cover.max.x>door.min.x&&cover.min.x<door.max.x&&cover.max.y>door.min.y&&cover.min.y<door.max.y
 ).map(door=>door.min.z-cover.max.z));
 group.userData.coverToDoorMm=Math.min(...coverDoorGaps);
 return true;
}
const serviceCordSpecs=[
 {switchId:'dahua1',switchPort:25,nvrId:'nvr32',lan:'lan1',organizerId:'org1',lane:14,trayY:-8,entryZ:37,trayZ:10,sideX:255,rearZ:-176},
 {switchId:'dahua2',switchPort:25,nvrId:'nvr16',lan:'lan',organizerId:'org2',lane:12,trayY:-7,entryZ:37,trayZ:18,sideX:278,rearZ:-130},
 {switchId:'dahua1',switchPort:26,organizerId:'org1',lane:15,trayY:-8,entryZ:37,trayZ:16,sideX:279,rearZ:-234,roofX:-42},
 {switchId:'dahua2',switchPort:26,organizerId:'org2',lane:13,trayY:7,entryZ:37,trayZ:18,sideX:261,rearZ:-220,roofX:-9},
 {switchId:'gigabit',switchPort:16,organizerId:'org3',lane:11,trayY:3,entryZ:36,trayZ:36,sideX:269,rearZ:-206,roofX:27},
];
const serviceFrontBootExitMm=10.8;
function serviceRj45(parent,face,yaw,latchSide,compact=false,boot=serviceBoot){
 const plug=new THREE.Group();
 plug.name='RJ45 plug with latch and strain relief';
 plug.position.copy(face);
 plug.rotation.y=yaw;
 parent.add(plug);
 const shell=new THREE.Mesh(plugShellGeometry,plugBody);
 shell.position.z=-plugInsertionMm;
 plug.add(shell);
 box(plug,3.8,.58,7.6,0,latchSide*3.95,3.8,plugLatch,{shadow:false});
 box(plug,4.5,.78,2,0,latchSide*4.3,6.55,plugLatch,{shadow:false});
 if(compact){
  box(plug,7,5,2.4,0,0,7.8,boot,{shadow:false});
  box(plug,5.2,3.2,2,0,0,9.9,boot,{shadow:false});
 }else{
  box(plug,7,5,5,0,0,10.5,boot,{shadow:false});
  box(plug,5.2,3.2,6,0,0,15.5,boot,{shadow:false});
 }
}
function roundedServiceCord(points,radii){
 const route=new THREE.CurvePath();
 let cursor=points[0];
 const straight=(a,b)=>{
  if(a.distanceToSquared(b)<1e-8)return;
  route.add(new THREE.CubicBezierCurve3(a,a.clone().lerp(b,1/3),a.clone().lerp(b,2/3),b));
 };
 for(let i=1;i<points.length-1;i++){
  const corner=points[i],before=points[i-1],after=points[i+1];
  const entry=corner.clone().sub(before).normalize(),exit=after.clone().sub(corner).normalize();
  const radius=Math.min(radii[i-1],corner.distanceTo(before)*.97,corner.distanceTo(after)*(i===points.length-2?.97:.48));
  const start=corner.clone().addScaledVector(entry,-radius),end=corner.clone().addScaledVector(exit,radius);
  const handle=radius*.55228475;
  straight(cursor,start);
  route.add(new THREE.CubicBezierCurve3(start,start.clone().addScaledVector(entry,handle),end.clone().addScaledVector(exit,-handle),end));
  cursor=end;
 }
 straight(cursor,points.at(-1));
 return route;
}
function buildServiceCords(){
 const retired=sceneResources(serviceCordGroup);
 serviceCordGroup.clear();
 const point=(x,y,z)=>new THREE.Vector3(x,y,z);
 const roofY=rack.userData.roofInnerY+1.5;
 for(const spec of serviceCordSpecs){
  const {switchId,switchPort,nvrId,lan,organizerId,lane,trayY,entryZ,trayZ,sideX,rearZ,roofX}=spec;
  const sw=deviceMeshes.get(switchId),jack=sw.userData.serviceJacks[switchPort];
  const source=point(jack.x,sw.position.y+jack.y,sw.position.z+jack.z);
  const start=source.clone().add(point(0,0,serviceFrontBootExitMm));
  const organizer=deviceMeshes.get(organizerId);
  const {firstX,pitch}=organizer.userData.comb;
  const laneX=firstX+(lane-.5)*pitch;
  const exitY=organizer.position.y+trayY,frontZ=organizer.position.z+entryZ,innerZ=organizer.position.z+trayZ;
  // Lift directly toward the nearest usable comb slot. The lateral run
  // starts only inside the tray, behind the removable cover.
  const direction=Math.sign(organizer.position.y-start.y)||1;
  const approach=point(laneX,organizer.position.y-direction*(organizerId==='org3'?16:22),frontZ);
  const ascent=new THREE.CurvePath();
  if(switchId==='gigabit'&&Math.abs(approach.y-start.y)>46){
   // Start with a full turn out of the plug, then correct depth gradually
   // as the lead climbs past the switch above the SG1016.
   const radius=22,handle=radius*.55228475;
   const turn=point(laneX,start.y+direction*radius,start.z+radius);
   const rise=Math.abs(approach.y-turn.y)/3;
   ascent.add(new THREE.CubicBezierCurve3(start,start.clone().add(point(0,0,handle)),
    turn.clone().add(point(0,-direction*handle,0)),turn));
   ascent.add(new THREE.CubicBezierCurve3(turn,turn.clone().add(point(0,direction*rise,0)),
    approach.clone().add(point(0,-direction*rise,0)),approach));
  }else{
   const lateral=Math.abs(laneX-start.x),travel=Math.abs(approach.y-start.y);
   const lead=(frontZ-start.z)*(organizerId==='org3'?.55228475:lateral>10?(switchPort===25?.74:.65):.46);
   const rise=Math.min(travel*.98,travel*(organizerId==='org3'?.55228475:lateral>10?.95:.75));
   ascent.add(new THREE.CubicBezierCurve3(start,start.clone().add(point(0,0,lead)),
    approach.clone().add(point(0,-direction*rise,0)),approach));
  }
  const points=[approach,point(laneX,exitY,frontZ)];
  const radii=[18,18];
  if(innerZ!==frontZ){
   points.push(point(laneX,exitY,innerZ));
   radii.push(18);
  }
  points.push(point(sideX,exitY,innerZ));
  let destination;
  if(nvrId){
   const recorder=deviceMeshes.get(nvrId),port=recorder.userData.rearPorts.find(item=>item.id===lan);
   destination=port.bounds.getCenter(point(0,0,0)).add(recorder.position);
   destination.z=port.bounds.min.z+recorder.position.z;
   points.push(point(sideX,exitY,rearZ),point(sideX,destination.y,rearZ),
    point(destination.x,destination.y,rearZ),destination.clone().add(point(0,0,-bootExitMm)));
   radii.push(22,22,20);
  }else{
   const turnY=roofY-46;
   destination=point(roofX,roofY+(roofX<0?94:82),rearZ);
   points.push(point(sideX,exitY,rearZ),point(sideX,turnY,rearZ),point(roofX,turnY,rearZ),
    destination.clone().add(point(0,-bootExitMm,0)));
   radii.push(22,22,20);
  }
  const link=new THREE.Group();
  link.name=nvrId?`${switchId} RJ45 ${switchPort} → ${nvrId} ${lan}`:`${switchId} RJ45 ${switchPort} → roof · free plug`;
  serviceCordGroup.add(link);
  serviceRj45(link,source,0,1,true);
  if(nvrId)serviceRj45(link,destination,Math.PI,nvrId==='nvr16'?1:-1);
  else{
   // A free plug points upward. Its nose is exposed above the jacket.
   const holder=new THREE.Group();
   holder.position.copy(destination);
   holder.rotation.x=Math.PI/2;
   link.add(holder);
   serviceRj45(holder,point(0,0,plugInsertionMm),0,1);
   points.at(-1).y-=plugInsertionMm;
  }
  const route=ascent;
  for(const curve of roundedServiceCord(points,radii).curves)route.add(curve);
  const tube=new THREE.Mesh(new THREE.TubeGeometry(route,Math.ceil(route.getLength()/2),patchCordDiameter/2,10,false),serviceJacket);
  tube.name='Violet network patch cord';
  tube.receiveShadow=true;
  link.add(tube);
  const step=.25, samples=samplePatchRoute(route,step);
  const coverBounds=organizer.userData.organizerCover.children.map(mesh=>meshBoundsInParent(mesh).translate(organizer.position));
  link.userData.networkCord={switchId,switchPort,nvrId:nvrId??null,lan:lan??null,roof:!nvrId,
   organizerId,organizerEntry:direction>0?'lower':'upper',organizerSlot:lane,sourceMm:source.toArray(),destinationMm:destination.toArray(),
   organizerClearanceMm:{
    comb:combClearance(samples,organizer,step),
    cover:cableClearance(samples,coverBounds),
   },
   ...cableRouteMeasurements(route,serviceFrontBootExitMm+bootExitMm+plugInsertionMm*(nvrId?2:1))};
 }
 disposeRetiredEquipmentResources(retired,scene);
}
const incomingSpecs=[
 {id:'camera1',count:24,columns:6,roofX:-64,roofZ:-205,side:-1,crownY:850,target:'patch1'},
 {id:'camera2',count:12,columns:4,roofX:60,roofZ:-232,side:1,crownY:878,trunkZ:-270,target:'patch2'},
 {id:'lan',count:12,columns:4,roofX:-64,roofZ:-231,side:-1,crownY:870,target:'gigabit',via:'org3'},
];
const grayIncoming=mat('#61676d',.76,.03);
const incomingBoot=mat('#484d52',.74,.02);
const exteriorLoomLengthMm=1500,roofRunwayMm=32;
const incomingTieMaterial=mat('#1b2024',.72,.08);
const incomingMountMaterial=mat('#41474c',.63,.15);
const point3=(x,y,z)=>new THREE.Vector3(x,y,z);

function addLoomTie(group,x,minY,maxY,minZ,maxZ,atRoof=true){
 // The clasp surrounds the complete cross-section, with a fixture above it.
 const pad=2.7,y0=minY-pad,y1=maxY+pad,z0=minZ-pad,z1=maxZ+pad;
 const depth=z1-z0,height=y1-y0,midY=(y0+y1)/2,midZ=(z0+z1)/2;
 const tie=new THREE.Group();
 tie.name=atRoof?'Black cable tie around the overhead loom':'Cable tie around the rear patch loom';
 group.add(tie);
 for(const h of [y0,y1])box(tie,5,.9,depth,x,h,midZ,incomingTieMaterial,{shadow:false});
 for(const z of [z0,z1])box(tie,5,height,.9,x,midY,z,incomingTieMaterial,{shadow:false});
 box(tie,7,3.2,5,x,y1+.8,z1-2.8,incomingTieMaterial,{shadow:false}).name='Tie head';
 if(!atRoof)return;
 const roofInner=rack.userData.roofInnerY;
 box(tie,5,roofInner-y1,3,x,(roofInner+y1)/2,z1+2,incomingMountMaterial,{shadow:false}).name='Tie saddle support';
 box(tie,13,1.35,15,x,roofInner-.68,z1+2,incomingMountMaterial,{shadow:false}).name='Tie saddle foot';
}

function buildIncomingCables(){
 const retired=sceneResources(incomingGroup);
 incomingGroup.clear();
 const roofY=rack.userData.roofInnerY+1.5;
 for(const spec of incomingSpecs){
  const {id,count,columns,roofX,roofZ,side,crownY,trunkZ,target,via}=spec;
  const equipment=deviceMeshes.get(target),organizer=via?deviceMeshes.get(via):null;
  const rows=Math.ceil(count/columns);
  const bundle=new THREE.Group();
  bundle.name=via?'LAN loom · 12 gray to SG1016':'Gray roof loom · '+target;
  bundle.userData.incomingBundle={id,target,via:via??null,count};
  incomingGroup.add(bundle);
  const crowns=[],patchLanes=[];
  for(let port=1;port<=count;port++){
   const col=(port-1)%columns,row=Math.floor((port-1)/columns);
   const dx=(col-(columns-1)/2)*6.2,dz=(row-(rows-1)/2)*6.2;
   const shaftX=side*267+dx,zRoof=roofZ+dz;
   const rearTurn=trunkZ!==undefined;
   const yCrown=crownY+side*dx-(rearTurn?dz:0);
   let terminal,wire,endpoint;
   if(organizer){
    const pair=Math.floor((port-1)/2),lowerPort=port%2===1;
    const laneX=organizer.userData.comb.firstX+(pair+4.5)*organizer.userData.comb.pitch;
    const throatY=organizer.position.y+(lowerPort?3.1:-3.1);
    terminal=point3(laneX,throatY,organizer.position.z+4.4);
    const jack=equipment.userData.serviceJacks[port];
    const face=point3(jack.x,jack.y,jack.z).add(equipment.position);
    const boot=face.clone().add(point3(0,0,serviceFrontBootExitMm));
    const radius=12,turnZ=organizer.position.z+(lowerPort?24.2:18);
    const endTurn=point3(laneX,throatY-radius,turnZ+radius);
    const abovePlug=point3(laneX,organizer.position.y-21,endTurn.z);
    const startTurn=point3(laneX,throatY,turnZ);
    const handle=radius*.55228475;
    wire=new THREE.CurvePath();
    wire.add(new THREE.LineCurve3(terminal,startTurn));
    wire.add(new THREE.CubicBezierCurve3(startTurn,startTurn.clone().add(point3(0,0,handle)),
     endTurn.clone().add(point3(0,handle,0)),endTurn));
    wire.add(new THREE.LineCurve3(endTurn,abovePlug));
    const leadZ=(abovePlug.z-boot.z)*.64;
    const leadY=(abovePlug.y-boot.y)*.54;
    wire.add(new THREE.CubicBezierCurve3(abovePlug,abovePlug.clone().add(point3(0,-leadY,0)),
     boot.clone().add(point3(0,0,leadZ)),boot));
    endpoint=face;
    serviceRj45(bundle,face,0,lowerPort?-1:1,true,incomingBoot);
   }else{
    const device=data.find(item=>item.id===target);
    terminal=point3(patchJackX(port),0,-device.depth+.95).add(equipment.position);
   }
   const fanZ=via?-12-(port-1)*6.4:rearTurn?75+col*6.2:102-col*6.2;
   const levelY=via?organizer.position.y+13+(port-1)*6.2:
    terminal.y+2.7+(rearTurn?rows-1-row:row)*5.5;
   const roofStart=point3(roofX+dx,roofY,zRoof);
   const runway=roofStart.clone().add(point3(0,roofRunwayMm,0));
   const points=[runway,point3(roofStart.x,yCrown,zRoof)];
   const roofSpanZ=rearTurn?trunkZ+dz:zRoof;
   if(rearTurn)points.push(point3(roofStart.x,yCrown,roofSpanZ));
   // Right-side cables cross the rear post behind its fastening plane.
   points.push(point3(shaftX,yCrown,roofSpanZ));
   const rearExitY=rearTurn?terminal.y+13+(count-port)*6.2:levelY;
   points.push(point3(shaftX,rearExitY,roofSpanZ));
   const fanX=rearTurn?211+dx:shaftX;
   if(rearTurn){
    const dropZ=12-row*13;
    points.push(point3(fanX,rearExitY,roofSpanZ),point3(fanX,rearExitY,dropZ),
     point3(fanX,levelY,dropZ));
   }
   points.push(point3(fanX,levelY,fanZ),point3(terminal.x,levelY,fanZ));
   const radii=rearTurn?[14,16,19,20,20,16,16,14,12]:[19,19,20,18,12];
   let breakout;
   if(wire){
    points.push(point3(terminal.x,terminal.y,fanZ),terminal);
    radii.push(10);
   }else{
    // Keep the longest run at the back of the panel in one compact stack.
    // Short individual leads turn into the IDC row after leaving that stack.
    breakout=point3(terminal.x,levelY,fanZ+14);
    points.push(breakout);
    patchLanes.push([levelY,fanZ]);
   }
   const route=roundedServiceCord(points,radii);
   if(wire)for(const curve of wire.curves)route.add(curve);
   else{
    const lead=(terminal.z-breakout.z)*.42;
    route.add(new THREE.CubicBezierCurve3(breakout,breakout.clone().add(point3(0,0,lead)),
     terminal.clone().add(point3(0,0,-lead)),terminal));
   }
   const length=route.getLength(),diameter=via?4.3:5.0;
   const mesh=new THREE.Mesh(new THREE.TubeGeometry(route,Math.ceil(length/4),diameter/2,8,false),grayIncoming);
   mesh.name=(via?'Gray LAN ':'Gray camera feed ')+port+' · '+target;
   const exteriorRemainder=exteriorLoomLengthMm-roofRunwayMm;
   const exteriorEnd=runway.clone().add(point3(0,exteriorRemainder,0));
   let external;
   if(via){
    // The LAN tail fans left after clearing the entry so all three looms
    // remain distinguishable when viewed from the back.
    const endOfSweep=runway.clone().add(point3(-92,320,0));
    const sweep=new THREE.CubicBezierCurve3(runway,runway.clone().add(point3(0,130,0)),
     endOfSweep.clone().add(point3(0,-130,0)),endOfSweep);
    exteriorEnd.copy(endOfSweep).add(point3(0,exteriorRemainder-sweep.getLength(),0));
    const outside=new THREE.CurvePath();
    outside.add(sweep);
    outside.add(new THREE.LineCurve3(endOfSweep,exteriorEnd));
    external=new THREE.Mesh(new THREE.TubeGeometry(outside,Math.ceil(exteriorRemainder/12),diameter/2,8,false),grayIncoming);
   }else{
    external=new THREE.Mesh(new THREE.CylinderGeometry(diameter/2,diameter/2,exteriorRemainder,8),grayIncoming);
    external.position.copy(runway).lerp(exteriorEnd,.5);
   }
   mesh.userData.incomingLine={id,target,via:via??null,port,diameterMm:diameter,color:'gray',roofMm:roofStart.toArray(),
    externalEndMm:exteriorEnd.toArray(),externalLengthMm:exteriorLoomLengthMm,
    termination:via?'RJ45':'IDC',endpointMm:(endpoint??terminal).toArray(),modeledLengthMm:Math.round(length+exteriorRemainder)};
   mesh.receiveShadow=true;
   bundle.add(mesh);
   external.name='1500 mm outside roof · '+id+' · '+port;
   bundle.add(external);
   crowns.push([yCrown,roofSpanZ]);
  }
  const ys=crowns.map(([y])=>y),zs=crowns.map(([,z])=>z);
  for(const x of [side*123,side*192])addLoomTie(bundle,x,Math.min(...ys),Math.max(...ys),Math.min(...zs),Math.max(...zs));
  if(patchLanes.length){
   const levels=patchLanes.map(([y])=>y),depths=patchLanes.map(([,z])=>z);
   for(const x of (side<0?[-232,-220]:[105,25])){
    addLoomTie(bundle,x,Math.min(...levels),Math.max(...levels),Math.min(...depths),Math.max(...depths),false);
   }
  }
 }
 disposeRetiredEquipmentResources(retired,scene);
}
function incomingBundleInstalled(bundle){
 const {target,via}=bundle.userData.incomingBundle;
 return incomingCableLayer.checked&&roofEntryOpen&&!emptyCabinetView&&[target,via].filter(Boolean).every(installedDeviceVisible);
}
function syncIncomingCables(){
 for(const bundle of incomingGroup.children){
  const {target,via}=bundle.userData.incomingBundle;
  bundle.visible=incomingBundleInstalled(bundle)&&!exploded&&![target,via].some(heldForInspection);
 }
}
function serviceCordInstalled(link){
 const {switchId,nvrId,roof,organizerId}=link.userData.networkCord;
 return [switchId,organizerId,nvrId].filter(Boolean).every(installedDeviceVisible)&&(!roof||roofEntryOpen);
}
function syncServiceCords(){
 serviceCordGroup.visible=serviceCordsOn&&!emptyCabinetView&&!exploded;
 for(const link of serviceCordGroup.children){
  const {switchId,nvrId,organizerId}=link.userData.networkCord;
  link.visible=serviceCordInstalled(link)&&![switchId,nvrId,organizerId].some(heldForInspection);
 }
}
const powerJacket=mat('#22272b',.86,.02);
const powerPlug=mat('#171b1e',.74,.04);
const powerBand=mat('#9f652c',.69,.06);
const powerPin=mat('#c2b7a0',.44,.64);

function rearPowerPoint(id,portId){
 const object=deviceMeshes.get(id);
 const port=object?.userData.rearPorts?.find(entry=>entry.id===portId);
 if(!port)return null;
 const point=port.bounds.getCenter(new THREE.Vector3()).add(object.userData.mountPosition);
 point.z=port.bounds.min.z+object.userData.mountPosition.z;
 if(id==='ups'&&portId==='ac')point.y+=5;
 return point;
}
function angledSchuko(group,face,axis,roll,recessDepth=0){
 const body=new THREE.Group();
 body.userData.powerPlugType='Schuko CEE 7/7';
 body.name='Schuko CEE 7/7 · angled moulded plug';
 body.position.copy(face);
 body.quaternion.setFromUnitVectors(point3(0,0,1),axis);
 body.rotateZ(roll);
 group.add(body);

 // The shell bulges over the head and narrows into the lateral cable boot.
 const outline=new THREE.Shape();
 outline.moveTo(-6,-25);outline.quadraticCurveTo(-11,-22,-15,-15);
 outline.quadraticCurveTo(-19,-10,-19,1);outline.quadraticCurveTo(-19,16,-7,18);
 outline.quadraticCurveTo(0,20,7,18);outline.quadraticCurveTo(19,16,19,1);
 outline.quadraticCurveTo(19,-10,15,-15);outline.quadraticCurveTo(11,-22,6,-25);
 outline.closePath();
 const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(outline,{depth:11,bevelThickness:2,bevelSize:1.1,bevelSegments:3,curveSegments:10}),powerPlug);
 shell.position.z=2;
 body.add(shell);
 const nose=recessDepth?Math.max(5,recessDepth-3):8;
 cylinder(body,14.1,nose+.55,0,0,-nose/2,powerPlug,'z');
 for(const sign of [-1,1]){
  const pinLength=recessDepth?recessDepth+4-nose:19;
  cylinder(body,2.35,pinLength,sign*9.5,0,-nose-pinLength/2,powerPin,'z').name='Schuko mains pin';
  box(body,4.4,1.7,nose-1,0,sign*14.75,-nose/2,powerPin,{shadow:false}).name='Schuko protective earth strip';
 }
 // Grip ribs are part of the black moulding.
 for(const y of [5,9,13])box(body,15,.85,.65,0,y,15.2,powerPlug,{shadow:false});
 const bootZ=7.5;
 const boot=new THREE.Mesh(new THREE.CylinderGeometry(6.7,4.15,16,16),powerPlug);
 boot.position.set(0,-31,bootZ);
 body.add(boot);
 for(const [y,r] of [[-26,7],[-29,6.5],[-32,6],[-35,5.5],[-38,4.9]]){
  cylinder(body,r,1.65,0,y,bootZ,powerPlug,'y');
 }
 const transform=y=>face.clone().add(point3(0,y,bootZ).applyQuaternion(body.quaternion));
 return {end:transform(-39),lead:transform(-53)};
}
function acPlug(group,face,axis,type,orientation=0){
 const body=new THREE.Group();
 body.userData.powerPlugType=type;
 body.name=type+' moulded plug';
 body.position.copy(face);
 body.quaternion.setFromUnitVectors(point3(0,0,1),axis);
 group.add(body);
 const strainRelief=type==='PDU captive input';
 const depth=strainRelief?13:24;
 if(strainRelief){
  cylinder(body,6.5,depth,0,0,depth/2,powerPlug,'z');
 }else{
  const plug=new THREE.Shape();
  const [w,h]=[13.2,8.6];
  plug.moveTo(-w,-h+2.5);plug.lineTo(-w+2.5,-h);plug.lineTo(w-2.5,-h);
  plug.lineTo(w,-h+2.5);plug.lineTo(w,h-2.5);plug.lineTo(w-2.5,h);
  plug.lineTo(-w+2.5,h);plug.lineTo(-w,h-2.5);plug.closePath();
  const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(plug,{depth:depth-2,bevelThickness:1,bevelSize:1,bevelSegments:2,steps:1}),powerPlug);
  shell.rotation.z=orientation;
  shell.position.z=1;
  body.add(shell);
  box(body,21,13,5,0,0,-2,powerPlug,{shadow:false}).rotation.z=orientation;
 }
 cylinder(body,5.5,10,0,0,depth+5,powerPlug,'z');
 for(const z of [1.5,4.5,7.5])cylinder(body,6.1,1.4,0,0,depth+z,powerPlug,'z');
 cylinder(body,4.45,3.2,0,0,depth+11,powerBand,'z');
 return face.clone().addScaledVector(axis,depth+12);
}
function addPowerCord(group,id,from,to,plugs,makePoints,{roof=false}={}){
 const cord=new THREE.Group();
 cord.name='AC · '+id;
 group.add(cord);
 const tail=new THREE.CurvePath();
 const points=makePoints(cord,tail);
 for(const [index,plug] of cord.children.filter(part=>part.userData.powerPlugType).entries()){
  const endpoint=index===0?from:to;
  plug.userData.powerConnection={...endpoint,type:plug.userData.powerPlugType};
 }
 const path=new THREE.CurvePath();
 let start=points[0];
 for(let i=1;i<points.length-1;i++){
  const corner=points[i],next=points[i+1];
  const radius=Math.min(27,corner.distanceTo(points[i-1])*.42,corner.distanceTo(next)*.42);
  if(radius<.1)continue;
  const enter=corner.clone().lerp(points[i-1],radius/corner.distanceTo(points[i-1]));
  const exit=corner.clone().lerp(next,radius/corner.distanceTo(next));
  path.add(new THREE.LineCurve3(start,enter));
  path.add(new THREE.QuadraticBezierCurve3(enter,corner,exit));
  start=exit;
 }
 path.add(new THREE.LineCurve3(start,points.at(-1)));
 for(const segment of tail.curves)path.add(segment);
 const length=path.getLength(),diameter=7.4;
 const wire=new THREE.Mesh(new THREE.TubeGeometry(path,Math.ceil(length/7),diameter/2,8,false),powerJacket);
 wire.name='Black AC cable jacket';
 wire.receiveShadow=true;
 cord.add(wire);
 cord.userData.powerCord={id,from,to,plugs,roof,jacketDiameterMm:diameter,
  routeLengthMm:Math.round(length),
  routing:'bottom channel → fixed cabinet frame → rear equipment connection',
  centerlineMm:[...points,...tail.getPoints(8).slice(1)].map(p=>p.toArray()),
  renderedCenterlineMm:path.getPoints(Math.ceil(length/8)).map(p=>p.toArray()),
  tiePointsMm:[]};
 return cord;
}
const powerTieBracket=mat('#33383b',.68,.22);
function addPowerRunTies(cord,x,z,lowY,highY){
 const post=rack.userData.powerTiePost;
 const side=Math.sign(x),absX=Math.abs(x),outsidePostDepth=z<post.rearZ||z>post.frontZ;
 const faceZ=z<post.rearZ?post.rearZ:post.frontZ;
 const anchorX=side*(outsidePostDepth?THREE.MathUtils.clamp(absX,post.innerX+3,post.outerX-2):post.innerX);
 for(const y of [85,225,380,535,690,815]){
  if(y<lowY+35||y>highY-35)continue;
  const tie=new THREE.Mesh(new THREE.TorusGeometry(4,0.55,4,12),powerPlug);
  tie.rotation.x=Math.PI/2;
  tie.scale.z=3;
  tie.position.set(x,y,z);
  tie.name='Power loom cable tie';
  cord.add(tie);

  // An offset saddle attaches to the fixed post and stays with the cables
  // when a side panel or the rear wall is hidden for inspection.
  const depthOnly=Math.abs(anchorX-x)<1;
  const buckleX=depthOnly?x:x+side*4.4;
  const buckleZ=depthOnly?z+Math.sign(faceZ-z)*4.4:z;
  box(cord,3,2.8,2.8,buckleX,y,buckleZ,powerPlug,{shadow:false}).name='Power loom tie buckle';
  if(!depthOnly)box(cord,Math.abs(anchorX-buckleX)+.6,3.8,2.2,(anchorX+buckleX)/2,y,z,
   powerTieBracket,{shadow:false}).name='Power tie offset saddle';
  if(outsidePostDepth){
   box(cord,2.2,3.8,Math.abs(faceZ-buckleZ)+.6,anchorX,y,(faceZ+buckleZ)/2,
    powerTieBracket,{shadow:false}).name='Power tie saddle return';
   box(cord,5.4,6,1.3,anchorX,y,faceZ,powerTieBracket,{shadow:false}).name='Power tie seat on fixed rear post';
  }else{
   box(cord,1.3,6,5.4,anchorX,y,z,powerTieBracket,{shadow:false}).name='Power tie seat on fixed rear post';
  }
 }
 cord.userData.powerCord.tiePointsMm=cord.children
  .filter(part=>part.name==='Power loom cable tie')
  .map(tie=>tie.position.toArray());
}
function buildPowerCords(){
 const retired=sceneResources(powerCordGroup);
 powerCordGroup.clear();
 const rear=point3(0,0,-1),front=point3(0,0,1),side=point3(1,0,0);
 const direct=[
  {id:'dahua1',outlet:'iec-1',label:'Dahua PoE №1',x:-268,z:-288,floorY:12,floorZ:-179},
  {id:'dahua2',outlet:'iec-2',label:'Dahua PoE №2',x:-254,z:-276,floorY:24,floorZ:-165},
  {id:'nvr16',outlet:'iec-3',label:'Hikvision NVR 16',x:-242,z:-263,floorY:36,floorZ:-150},
  {id:'nvr32',outlet:'schuko-1',label:'Hikvision NVR 32',x:252,z:-286,floorY:12,floorZ:-137},
 ];
 for(const {id,outlet,label,x,z,floorY,floorZ} of direct){
  const output=rearPowerPoint('ups',outlet),input=rearPowerPoint(id,'ac');
  if(!output||!input)continue;
  const sourcePlug=outlet.startsWith('iec')?'IEC C14':'Schuko';
  const cord=addPowerCord(powerCordGroup,'ИБП → '+label,{device:'ups',port:outlet},{device:id,port:'ac'},
   [sourcePlug,'IEC C13'],(group,tail)=>{
    const angled=sourcePlug==='Schuko'?angledSchuko(group,output,rear,Math.PI*1.25,9):null;
    const from=angled?.end??acPlug(group,output,rear,sourcePlug,Math.PI/2);
    const lead=angled?.lead??point3(from.x,from.y,from.z-10);
    const end=acPlug(group,input,rear,'IEC C13',id.startsWith('nvr')?Math.PI/2:0);
    const ceilingOfLan=id==='dahua2'?49:0;
    const branchY=end.y+ceilingOfLan;
    const points=[from,lead,point3(lead.x,floorY+24,floorZ),point3(lead.x,floorY,floorZ),
     point3(x,floorY,floorZ),point3(x,floorY,z),point3(x,branchY,z),point3(end.x,branchY,z)];
    if(id!=='dahua2')return [...points,end];

    // Two R22 turns keep the cable above the LAN comb and enter C13 axially.
    const turnRadius=22,control=turnRadius*.55228475;
    const turnStart=point3(end.x,branchY,end.z-2*turnRadius);
    const upper=point3(end.x,branchY-turnRadius,end.z-turnRadius);
    const lower=point3(end.x,end.y+turnRadius,end.z-turnRadius);
    tail.add(new THREE.CubicBezierCurve3(turnStart,turnStart.clone().add(point3(0,0,control)),
     upper.clone().add(point3(0,control,0)),upper));
    tail.add(new THREE.LineCurve3(upper,lower));
    tail.add(new THREE.CubicBezierCurve3(lower,lower.clone().add(point3(0,-control,0)),
     end.clone().add(point3(0,0,-control)),end));
    return [...points,turnStart];
   });
  addPowerRunTies(cord,x,z,floorY,input.y);
 }
 const pduFeed=rearPowerPoint('ups','schuko-2');
 const mains=rearPowerPoint('ups','ac');
 const sg=rearPowerPoint('gigabit','ac');
 if(pduFeed){
  const x=276,floorY=46,z=-235;
  const cord=addPowerCord(powerCordGroup,'ИБП → PDU',{device:'ups',port:'schuko-2'},{device:'pdu8',port:'feed'},
   ['Schuko','captive'],group=>{
    const {end:from,lead}=angledSchuko(group,pduFeed,rear,Math.PI/4,9);
    const end=acPlug(group,point3(...internalPDU.userData.cordEntry),side,'PDU captive input');
    return [from,lead,point3(lead.x,floorY,-153),point3(lead.x,floorY,z),point3(x,floorY,z),
     point3(x,end.y,z),end];
   });
  addPowerRunTies(cord,x,z,floorY,internalPDU.userData.cordEntry[1]);
 }
 if(sg){
  const socket=internalPDU.userData.socketCenters.at(-1);
  const x=260,floorY=24,z=-250;
  const cord=addPowerCord(powerCordGroup,'PDU → Dahua SG1016',{device:'pdu8',port:socket.number},{device:'gigabit',port:'ac'},
   ['Schuko','IEC C13'],group=>{
    const {end:from,lead}=angledSchuko(group,point3(socket.x,socket.y,socket.z),front,socket.roll,13.5);
    const end=acPlug(group,sg,rear,'IEC C13');
    // The PDU down-leg and the SG1016 up-leg follow separate depths.
    return [from,lead,point3(x,lead.y,lead.z),point3(x,floorY,lead.z),point3(x,floorY,z),
     point3(x,end.y,z),point3(end.x,end.y,z),end];
   });
  addPowerRunTies(cord,x,z,floorY,sg.y);
 }
 if(mains){
  const laneX=287,laneZ=-290,floorY=23;
  const top=rack.userData.roofInnerY;
  const cord=addPowerCord(powerCordGroup,'Ввод крыши → ИБП',{device:'mains',port:'roof',external:true},{device:'ups',port:'ac'},
   ['Schuko','IEC C13'],group=>{
    const outlet=point3(0,top+93,-217),down=point3(0,-1,0);
    const {end:from,lead}=angledSchuko(group,outlet,down,Math.PI/2);
    const end=acPlug(group,mains,rear,'IEC C13');
    const underRoof=top-13;
    return [from,lead,point3(lead.x,underRoof,lead.z),point3(laneX,underRoof,lead.z),
     point3(laneX,top-32,laneZ),point3(laneX,floorY,laneZ),
     point3(laneX,floorY,-119),point3(end.x,floorY,-119),point3(end.x,end.y,-119),end];
   },{roof:true});
  addPowerRunTies(cord,laneX,laneZ,floorY,top-32);
 }
 disposeRetiredEquipmentResources(retired,scene);
}
function powerCordInstalled(cord){
 const {from,to,roof}=cord.userData.powerCord;
 return (from.external||from.device==='pdu8'||installedDeviceVisible(from.device))&&
  (to.device==='pdu8'||installedDeviceVisible(to.device))&&(!roof||roofEntryOpen);
}
function syncPowerCords(){
 powerCordGroup.visible=powerCableLayer.checked&&!emptyCabinetView&&!exploded;
 for(const cord of powerCordGroup.children){
  const {from,to}=cord.userData.powerCord;
  cord.visible=powerCordInstalled(cord)&&![from.device,to.device].some(heldForInspection);
 }
}
function sceneResources(root,resources=new Set()){
 root.traverse(object=>{
  if(object.geometry)resources.add(object.geometry);
  const {material}=object;
  if(!material)return;
  for(const entry of Array.isArray(material)?material:[material]){
   if(resources.has(entry))continue;
   resources.add(entry);
   for(const value of Object.values(entry))if(value?.isTexture)resources.add(value);
  }
 });
 return resources;
}
function disposeRetiredEquipmentResources(retired,scene){
 if(!retired.size)return;
 // Hidden parts and the replacement scene may still share a resource.
 const live=sceneResources(scene);
 live.add(scene.environment);
 live.add(scene.background);
 for(const resource of retired)if(!live.has(resource))resource.dispose();
}
const washerDiameterInput=document.querySelector('#rack-washer-diameter');
const washerFitOutput=document.querySelector('#rack-washer-result');
let installedWasherSeats=[];
function collectWasherSeat(mesh,matrix,part){
 if(!mesh.userData.teracomWasherSeat)return;
 const {x,y,z}=new THREE.Vector3().setFromMatrixPosition(matrix);
 installedWasherSeats.push({x,y,z,part});
}
function rackWasherFit(){
 const modelDiameterMm=teracomKit.modeledWasherOutsideDiameterMm;
 const diameterMm=washerDiameterInput.validity.valid&&Number.isFinite(washerDiameterInput.valueAsNumber)
  ?washerDiameterInput.valueAsNumber:null;
 const result={diameterMm,modelDiameterMm,seats:installedWasherSeats.length,minimumGapMm:null,overlaps:[]};
 if(diameterMm===null)return result;
 for(let i=0;i<installedWasherSeats.length;i++){
  const a=installedWasherSeats[i];
  for(let j=i+1;j<installedWasherSeats.length;j++){
   const b=installedWasherSeats[j];
   if(Math.abs(a.z-b.z)>=teracomWasherHeight-1e-6)continue;
   const pitchMm=Math.hypot(a.x-b.x,a.y-b.y),gapMm=Number((pitchMm-diameterMm).toFixed(3));
   if(result.minimumGapMm===null||gapMm<result.minimumGapMm)result.minimumGapMm=gapMm;
   if(gapMm<0)result.overlaps.push({first:a.part,second:b.part,side:a.x<0?'left':'right',
    levelMm:Number(Math.min(a.y,b.y).toFixed(3)),pitchMm:Number(pitchMm.toFixed(3)),overlapMm:-gapMm});
  }
 }
 result.overlaps.sort((a,b)=>b.overlapMm-a.overlapMm||b.levelMm-a.levelMm);
 return result;
}
function renderRackWasherFit(){
 const fit=rackWasherFit();
 if(fit.minimumGapMm===null){
  washerFitOutput.textContent='Введите наружный диаметр от 6,5 до 40 мм.';
  return;
 }
 const gap=format(Math.abs(fit.minimumGapMm),3),count=fit.overlaps.length;
 const side=code=>code==='left'?'Левая стойка':'Правая стойка';
 const list=count?`<details><summary>Пары с пересечением · ${count}</summary>${fit.overlaps.map(pair=>
  `<div class="prop"><span>${side(pair.side)} · ${format(pair.levelMm,2)} мм от основания</span><b>${pair.first} / ${pair.second} · ${format(pair.overlapMm,3)} мм</b></div>`).join('')}</details>`:'';
 washerFitOutput.innerHTML=`<div class="prop"><span>${count?'Наибольшее пересечение':'Минимальный зазор'}</span><b>${gap} мм</b></div>
 <div class="prop"><span>Креплений проверено</span><b>${fit.seats} · пар с пересечением ${count}</b></div>${list}`;
}
washerDiameterInput.addEventListener('input',renderRackWasherFit);
function rebuildEquipment(){
 closeDeviceInspection();
 if(cableInspection)setCableInspection(null);
 const retired=sceneResources(equipmentSupports,sceneResources(equipmentGroup));
 welrokScreen=null;fanThermostatScreen=null;upsScreenTexture=null;upsScreenContext=null;
 equipmentGroup.clear();equipmentSupports.clear();deviceMeshes.clear();poeLoadIndicators.clear();activityLeds.length=0;
 for(const {element,line} of calloutRecords){element.remove();line.remove();}
 calloutRecords=[];
 for(const device of data){
  const mesh=equipmentShape(device);
  mesh.userData.mountPosition=mesh.position.clone();
  mesh.visible=device.visible!==false;
  equipmentGroup.add(mesh);deviceMeshes.set(device.id,mesh);
  if(supportedEquipment.has(device.id))addEquipmentSupport(device);
 }
 frontMountFitBounds=[];
 installedWasherSeats=[];
 pduFitParts=[];
 powerCoolingParts=[];
 frontDoorFit=null;
 const collectFitParts=(root,part,callback)=>{
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
   if(!mesh.isMesh)return;
   if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
   const matrix=mesh.matrixWorld.clone();
   matrix.elements[13]-=DISPLAY_LIFT;
   const bounds=mesh.geometry.boundingBox.clone().applyMatrix4(matrix);
   const entry={mesh,matrix,bounds,part};
   collectWasherSeat(mesh,matrix,part);
   if(bounds.max.z>=internalPDU.userData.serviceBounds.maxZ)pduFitParts.push(entry);
   callback?.(entry);
  });
 };
 for(const device of data){
  const object=deviceMeshes.get(device.id);
  const cover=object.userData.organizerCover??object.userData.dinCover;
  const mounted=new THREE.Box3();
  collectFitParts(object,device.short,entry=>{
   const {mesh,bounds}=entry;
   mounted.union(bounds);
   if(bounds.max.z<frontRailFaceZ-4)return;
   let removable=false,movesWithDinCover=false;
   if(cover)for(let parent=mesh;parent!==object;parent=parent.parent){
    removable||=parent===cover;
    movesWithDinCover||=parent.userData.movesWithDinCover===true;
   }
   frontMountFitBounds.push({...entry,id:device.id,removable,movesWithDinCover});
  });
  object.userData.mountedSizeMm=readSizeMm(mounted);
 }
 collectFitParts(equipmentSupports,'монтажная опора');
 collectFitParts(rack.userData.mountingProfiles,'монтажный профиль');
 internalPDU.updateWorldMatrix(true,true);
 internalPDU.traverse(mesh=>{
  if(!mesh.userData.teracomWasherSeat)return;
  const matrix=mesh.matrixWorld.clone();
  matrix.elements[13]-=DISPLAY_LIFT;
  collectWasherSeat(mesh,matrix,'Задний PDU');
 });
 renderRackWasherFit();
 disposeRetiredEquipmentResources(retired,scene);
 updateNvrMountInspection();
 patchRouteValid=buildPatchCords({patchId:'patch1',organizerId:'org1',switchId:'dahua1',count:24,group:patchCableGroup,jacket:cordJacket,boot:cordBoot,label:'Патч-корд'});
 secondRouteValid=buildPatchCords({patchId:'patch2',organizerId:'org2',switchId:'dahua2',count:12,group:yellowCableGroup,jacket:yellowJacket,boot:yellowBoot,label:'Патч-корд'});
 buildServiceCords();
 buildIncomingCables();
 buildPowerCords();
 for(const cord of powerCordGroup.children){
  const {from,to}=cord.userData.powerCord;
  const device=data.find(item=>item.id===to.device);
  const label=from.device==='pdu8'?'вилка и шнур '+(device?.short??to.device):'силовая разводка';
  collectFitParts(cord,label,entry=>powerCoolingParts.push({
   ...entry,
   bounds:{minX:entry.bounds.min.x,maxX:entry.bounds.max.x,minY:entry.bounds.min.y,maxY:entry.bounds.max.y,minZ:entry.bounds.min.z,maxZ:entry.bounds.max.z},
   name:'Силовая трасса · '+cord.userData.powerCord.id
  }));
 }
 renderFrontDoorFit();renderPduSocketFit();
 applyPatchCordPalette();updateMetrics();setSelected(selected);
}
function readSizeMm(bounds){
 const size=bounds.getSize(new THREE.Vector3());
 const mm=value=>Math.round(value*1000)/1000;
 return {width:mm(size.x),depth:mm(size.z),height:mm(size.y)};
}
function mountedEquipmentSizeMm(id){
 return deviceMeshes.get(id)?.userData.mountedSizeMm;
}
function massSummary(){
 const itemsKg=data.reduce((sum,d)=>sum+(d.mass??0),0);
 const supportsKg=data.filter(d=>supportedEquipment.has(d.id)).reduce((sum,d)=>sum+supportKitFor(d).massKg,0);
 const equipmentKg=itemsKg+supportsKg;
 return {itemsKg,supportsKg,equipmentKg,cabinetKg:cabinetMassKg,assemblyKg:equipmentKg+cabinetMassKg,
  capacityKg:cabinetLoadLimitKg,remainingKg:cabinetLoadLimitKg-equipmentKg,
  excluded:['pdu8','fan','hdd','patch-cords','din-blanking-modules']};
}
function updateDeviceList(){const list=document.querySelector('#device-list'),query=(document.querySelector('#device-search')?.value||'').trim().toLocaleLowerCase('ru');list.innerHTML='';let shown=0;data.forEach(d=>{const match=!query||`${d.name} ${d.short} ${d.manufacturer} ${d.id}`.toLocaleLowerCase('ru').includes(query);if(!match)return;shown++;const el=document.createElement('div');el.className='device'+(selected===d.id?' active':'')+(d.visible===false?' is-hidden':'');el.innerHTML=`<button class="device-select" type="button" aria-pressed="${selected===d.id}"><span class="badge">${d.u}U</span><span class="device-copy"><b>${d.short}</b><small>${d.width} × ${d.depth} × ${d.height} мм</small></span></button><button class="visibility-toggle" type="button" aria-label="${d.visible===false?'Показать':'Скрыть'} ${d.short} в 3D" aria-pressed="${d.visible!==false}" title="${d.visible===false?'Показать в модели':'Скрыть в модели'}">${d.visible===false?'○':'◉'}</button>`;el.querySelector('.device-select').onclick=()=>setSelected(d.id);el.querySelector('.visibility-toggle').onclick=()=>{d.visible=d.visible===false;const object=deviceMeshes.get(d.id);if(object)object.visible=d.visible;updateDeviceList();applyOptions()};list.append(el)});if(query&&!shown){const empty=document.createElement('p');empty.className='hint';empty.textContent='Совпадений нет';list.append(empty)}document.querySelector('#count').textContent=query?`${shown}/${data.length}`:data.length}
let nvrMountInspection;
function clipMountPolygon(polygon,axis,limit,sign){
 const result=[];
 for(let i=0;i<polygon.length;i++){
  const a=polygon[i],b=polygon[(i+1)%polygon.length];
  const da=(a[axis]-limit)*sign,db=(b[axis]-limit)*sign;
  if(da>=0)result.push(a);
  if((da>=0)!==(db>=0))result.push(a.clone().lerp(b,da/(da-db)));
 }
 return result;
}
function mountPolygonTouchesCircle(polygon,x,y,radius){
 let positive=false,negative=false,area=0;
 for(let i=0;i<polygon.length;i++){
  const a=polygon[i],b=polygon[(i+1)%polygon.length];
  const dx=b.x-a.x,dy=b.y-a.y,px=x-a.x,py=y-a.y;
  const length=dx*dx+dy*dy;
  if(length<=1e-12)continue;
  const edge=dx*py-dy*px;
  positive||=edge>1e-9;negative||=edge< -1e-9;
  area+=(a.x-x)*(b.y-y)-(a.y-y)*(b.x-x);
  const t=THREE.MathUtils.clamp((px*dx+py*dy)/length,0,1);
  if((px-t*dx)**2+(py-t*dy)**2<=radius*radius+1e-9)return true;
 }
 return Math.abs(area)>1e-9&&!(positive&&negative);
}
function inspectMountRow(meshes,y){
 const row={axisClear:true,squareClear:true,washerClear:true,blockedBy:[]};
 const squareHalf=4.75;
 for(const x of [-rackHoleCenterX,rackHoleCenterX]){
  const blockers=new Set();
  for(const {mesh,bounds,device} of meshes){
   if(bounds.min.x>x+frontWasherRadius||bounds.max.x<x-frontWasherRadius||
      bounds.min.y>y+frontWasherRadius||bounds.max.y<y-frontWasherRadius)continue;
   const {geometry,matrixWorld}=mesh;
   const vertex=geometry.attributes.position,index=geometry.index;
   const count=index?.count??vertex.count;
   const points=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
   for(let i=0;i+2<count;i+=3){
    for(let k=0;k<3;k++)points[k].fromBufferAttribute(vertex,index?index.getX(i+k):i+k).applyMatrix4(matrixWorld);
    const clipped=clipMountPolygon(points,'z',frontRailFaceZ,1);
    if(!clipped.length)continue;
    if(mountPolygonTouchesCircle(clipped,x,y,0)){row.axisClear=false;blockers.add(device);}
    if(mountPolygonTouchesCircle(clipped,x,y,frontWasherRadius)){
     row.washerClear=false;
     blockers.add(device);
    }
    let square=clipMountPolygon(clipped,'x',x-squareHalf,1);
    square=clipMountPolygon(square,'x',x+squareHalf,-1);
    square=clipMountPolygon(square,'y',y-squareHalf,1);
    square=clipMountPolygon(square,'y',y+squareHalf,-1);
    if(square.length){row.squareClear=false;blockers.add(device);}
   }
  }
  for(const device of blockers)row.blockedBy.push({id:device.id,name:device.short,side:x<0?'left':'right'});
 }
 return row;
}
function updateNvrMountInspection(){
 const q2=data.find(device=>device.id==='nvr16');
 const m4=data.find(device=>device.id==='nvr32');
 const boltRows=device=>deviceMeshes.get(device.id).userData.frontBoltYs.map(y=>
  y+uY(device.u,mountUnits(device)*U)+rackOffsetY(device));
 const [lower,upper]=m4.u<q2.u?[m4,q2]:[q2,m4];
 const lowerBolt=Math.max(...boltRows(lower)),upperBolt=Math.min(...boltRows(upper));
 const installedRows=data.filter(device=>deviceMeshes.get(device.id).userData.frontBoltYs).flatMap(boltRows);
 const rows=[],meshes=[];
 equipmentGroup.updateWorldMatrix(true,true);
 const minY=lowerBolt+DISPLAY_LIFT-frontWasherRadius,maxY=upperBolt+DISPLAY_LIFT+frontWasherRadius;
 for(const device of data)deviceMeshes.get(device.id).traverse(mesh=>{
  if(!mesh.isMesh)return;
  if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
  const bounds=mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
  if(bounds.max.z<frontRailFaceZ||bounds.max.y<minY||bounds.min.y>maxY)return;
  if(![-rackHoleCenterX,rackHoleCenterX].some(x=>bounds.min.x<=x+frontWasherRadius&&bounds.max.x>=x-frontWasherRadius))return;
  meshes.push({mesh,bounds,device});
 });
 for(let unit=1;unit<=18;unit++)for(const [index,offset] of rackHoleOffsets.entries()){
  const y=rackFirstUnitY+(unit-1)*U+offset;
  if(y<=lowerBolt+.01||y>=upperBolt-.01||installedRows.some(row=>Math.abs(row-y)<.01))continue;
  rows.push({unit,row:['нижнее','среднее','верхнее'][index],yMm:y,...inspectMountRow(meshes,y+DISPLAY_LIFT)});
 }
 const fullyClearRows=rows.filter(row=>row.axisClear&&row.squareClear&&row.washerClear).length;
 nvrMountInspection={lower:lower.id,upper:upper.id,rows,fullyClearRows,m4DoorClearanceMm:deviceMeshes.get(m4.id).userData.doorClearanceMm};
}
function nvrNeighborGaps(device,layout=data){
 const body=equipmentEnvelope(device,layout);
 const centerY=(body.minY+body.maxY)/2;
 const gaps={below:null,above:null};
 for(const neighbor of layout){
  if(neighbor===device)continue;
  const other=equipmentEnvelope(neighbor,layout);
  if(other.maxX<=body.minX||other.minX>=body.maxX||other.maxZ<=body.minZ||other.minZ>=body.maxZ)continue;
  const key=(other.minY+other.maxY)/2<centerY?'below':'above';
  const mm=key==='below'?body.minY-other.maxY:other.minY-body.maxY;
  if(!gaps[key]||mm<gaps[key].mm)gaps[key]={id:neighbor.id,name:neighbor.short,mm};
 }
 return gaps;
}
const q2SpacingGuide='https://us-legacy.hikvision.com/en/system/files_force/manual/qsg_ds-76xxni-qxxp_062618na.pdf?download=1#page=7';
function q2RackSpacing(gaps=nvrNeighborGaps(data.find(device=>device.id==='nvr16'))){
 const minimumMm=20;
 const assess=gap=>gap?{
  ...gap,mm:Number(gap.mm.toFixed(3)),
  shortfallMm:Number(Math.max(0,minimumMm-gap.mm).toFixed(3)),
  meetsGuide:gap.mm+1e-6>=minimumMm
 }:null;
 return {minimumMm,source:q2SpacingGuide,above:assess(gaps.above),below:assess(gaps.below)};
}
function nvrMountInspectionMarkup(device){
 const {below,above}=nvrNeighborGaps(device);
 const spacing=device.id==='nvr16'?q2RackSpacing({above,below}):null;
 const gapText=(direction,gap)=>gap
  ?`<div class="prop"><span>${direction}</span><b>${gap.name} · ${gap.mm<0?'пересечение':'зазор'} ${format(Math.abs(gap.mm),2)} мм${gap.meetsGuide===false?` · до 20 мм не хватает ${format(gap.shortfallMm,2)} мм`:''}</b></div>`
  :'';
 const rows=nvrMountInspection?.rows??[];
 const fullyClear=nvrMountInspection?.fullyClearRows??0;
 const clearAxis=rows.find(row=>row.axisClear&&row.blockedBy.length&&row.blockedBy.every(blocker=>blocker.id==='nvr32'));
 const m4=data.find(item=>item.id==='nvr32');
 const earTop=uY(m4.u,mountUnits(m4)*U)+rackOffsetY(m4)+nvrRackFlangeHalfHeight(m4);
 const overlap=clearAxis?earTop-(clearAxis.yMm-frontWasherRadius):0;
 const bracketFit=overlap>0
  ?`<p class="hint">Для верхнего ряда U${clearAxis.unit} нужен фланец с верхней кромкой у ряда на ${format(overlap,2)} мм ниже текущей или с дополнительным зазором. Оси штатных болтов остаются на своих местах.</p>`
  :'<p class="hint">Свободный ряд требует открытого квадрата стойки и площадки под шайбу.</p>';
 const rowsMarkup=rows.length?rows.map(row=>{
  const blockers=[...new Set(row.blockedBy.map(device=>device.name))].join(', ');
  const status=!row.axisClear?'ось закрыта':row.washerClear&&row.squareClear?'отверстие и шайба помещаются':'ось открыта, зона крепежа перекрыта';
  return `<div class="prop"><span>U${row.unit} · ${row.row}</span><b>${status}${blockers?` · ${blockers}`:''}</b></div>`;
 }).join('')
  :'<p class="hint">Рядов без винта между креплениями нет.</p>';
 return `<details class="nvr-mount-inspection">
  <summary>Зазоры и крепёжные отверстия${spacing&&(spacing.above?.meetsGuide===false||spacing.below?.meetsGuide===false)?' · зазор меньше 20 мм':''}</summary>
  ${gapText('Снизу',spacing?.below??below)}${gapText('Сверху',spacing?.above??above)}
  ${spacing?`<p class="hint">Hikvision указывает для серии Q не менее ${spacing.minimumMm} мм между стоечными устройствами. Здесь проверяются только корпуса, перекрывающиеся в плане. Лицевая фальш-панель перед зазором учитывается отдельно при проверке крепёжных отверстий. <a href="${spacing.source}" target="_blank" rel="noreferrer">Руководство, § 2.1 ↗</a></p>`:''}
  <p class="hint">Без винтов: ${rows.length}. Полностью доступны на обеих стойках: ${fullyClear}.</p>
  ${rowsMarkup}
  ${fullyClear===0?bracketFit:''}
  <button type="button" id="nvr-flange-preview" class="secondary" aria-pressed="${nvr32FlangePreview}">${nvr32FlangePreview?'Вернуть штатные фланцы':'Примерить фланцы с выемкой'}</button>
  ${nvr32FlangePreview?'<p class="hint">Вариант геометрической примерки. Для установки требуется подтверждение прочности и совместимости кронштейна.</p>':''}
  <p class="hint">Проверка использует геометрию 3D. Допуски реального крепежа требуют примерки.</p>
 </details>`;
}
function frontRackOccupancy(){
 const units=new Map();
 for(const device of data)for(let index=0;index<mountUnits(device);index++)units.set(device.u+index,device);
 return units;
}
function updateRackUnitMap(){
 const occupied=frontRackOccupancy(),rear=new Map();
 rear.set(internalPDU.userData.rackUnit,{id:'pdu8',short:'PDU · 8 розеток'});
 for(const device of data.filter(item=>supportedEquipment.has(item.id))){
  rear.set(device.u,{id:device.id,short:device.id==='ups'?'Опора Eaton':'Опора AD-TEK'});
 }
 const free=Array.from({length:18},(_,i)=>i+1).filter(unit=>!occupied.has(unit));
 document.querySelector('#rack-units-free').textContent=`· свободно спереди ${free.length}`;
 const rows=document.querySelector('#rack-unit-rows');
 rows.replaceChildren();
 for(let unit=18;unit>=1;unit--){
  const row=rows.insertRow();
  const number=document.createElement('th');number.scope='row';number.textContent=`U${unit}`;row.append(number);
  for(const [isFront,device] of [[true,occupied.get(unit)],[false,rear.get(unit)]]){
   const units=isFront&&device?mountUnits(device):1;
   if(isFront&&device&&unit!==device.u+units-1)continue;
   const cell=row.insertCell();
   cell.rowSpan=units;
   if(!device){cell.textContent='Свободно';cell.className='free-unit';continue;}
   const button=document.createElement('button');
   button.type='button';button.textContent=device.short;
   const unitLabel=units===1?`U${unit}`:`U${device.u}–U${unit}`;
   button.setAttribute('aria-label',`${unitLabel}: ${device.short}`);
   if(device.id!=='pdu8')button.setAttribute('aria-pressed',String(device.id===selected));
   button.onclick=()=>{
    const disclosure=document.querySelector('#rack-units');
    disclosure.open=false;disclosure.querySelector('summary').focus();
    if(device.id==='pdu8')startRackInspection('rear');else setSelected(device.id);
   };
   cell.append(button);
  }
 }
}
function updateMetrics(){
 document.querySelector('#fill').textContent=`${frontRackOccupancy().size}/18 U`;
 const {equipmentKg:mass,remainingKg:remaining,assemblyKg}=massSummary();
 const poeDevices=data.filter(d=>d.poeBudgetW||d.poeOutputW),poeBudget=poeDevices.reduce((sum,d)=>sum+(d.poeBudgetW||d.poeOutputW),0),ups=data.find(d=>d.id==='ups');
 document.querySelector('#mass').textContent=`${mass.toFixed(1)} кг`;
 document.querySelector('#reserve').textContent=`${remaining<0?'−':''}${Math.abs(remaining).toFixed(1)} кг`;
 document.querySelector('#assembly-mass').textContent=`${assemblyKg.toFixed(1)} кг`;
 document.querySelector('#poe-budget').textContent=`${poeBudget} Вт`;
 const switchPoe=poeDevices.filter(d=>d.poeBudgetW).reduce((sum,d)=>sum+d.poeBudgetW,0),nvrPoe=poeDevices.filter(d=>d.poeOutputW).reduce((sum,d)=>sum+d.poeOutputW,0);document.querySelector('#poe-note').textContent=`коммутаторы ${switchPoe} Вт + NVR ${nvrPoe} Вт по паспортам`;
 const ratedLoads=data.filter(d=>d.power>0&&d.id!=='ups'),knownLoad=ratedLoads.reduce((sum,d)=>sum+d.power,0);
 document.querySelector('#known-load').textContent=`${knownLoad} Вт`;
 document.querySelector('#known-load-note').textContent='Включает оба Dahua при полной нагрузке. Без вентблока, HDD и PoE на NVR.';
 document.querySelector('#ups-capacity').textContent=`${ups?ups.power:0} Вт`;
 const upsPercent=ups&&ups.power>0?knownLoad/ups.power*100:0,upsHeadroom=ups?ups.power-knownLoad:0;
 document.querySelector('#ups-utilization').textContent=`${format(upsPercent,2)} %`;
 document.querySelector('#ups-utilization-note').textContent=ups?`${knownLoad} / ${ups.power} Вт в паспортном сценарии · запас сценария ${upsHeadroom} Вт`:'ИБП не выбран';
 const over=data.some(d=>d.u<1||d.u+mountUnits(d)-1>18),warnings=[];
 if(over)warnings.push('Выход за пределы 18U');if(remaining<0)warnings.push(`Превышен лимит массы шкафа на ${Math.abs(remaining).toFixed(1)} кг`);
 for(let i=0;i<data.length;i++)for(let j=i+1;j<data.length;j++){
  const a=data[i],b=data[j],a0=a.u,a1=a.u+mountUnits(a)-1,b0=b.u,b1=b.u+mountUnits(b)-1;
  if(a0<=b1&&b0<=a1)warnings.push(`Пересечение по U: ${a.short} / ${b.short}`);
  const ea=equipmentEnvelope(a),eb=equipmentEnvelope(b),dx=Math.min(ea.maxX,eb.maxX)-Math.max(ea.minX,eb.minX),dy=Math.min(ea.maxY,eb.maxY)-Math.max(ea.minY,eb.minY),dz=Math.min(ea.maxZ,eb.maxZ)-Math.max(ea.minZ,eb.minZ);
  if(dx>1&&dy>1&&dz>1)warnings.push(`Пересечение корпусов: ${a.short} / ${b.short} · минимум ${Math.min(dx,dy,dz).toFixed(1)} мм`);
 }
 for(const device of data){
  const {wallMm,availableMm,limit}=rearServiceClearance(device);
  if(wallMm<0)warnings.push(`${device.short}: пересечение с задней стенкой на ${Math.abs(wallMm).toFixed(1)} мм`);
  else if(limit==='pdu8'&&availableMm<0)warnings.push(`${device.short}: пересечение с задним PDU на ${Math.abs(availableMm).toFixed(1)} мм`);
  const cableFit=rearCableFit(device);
  if(availableMm>=0&&cableFit!==null&&cableFit<0)warnings.push(`${device.short}: по габариту не хватает ${format(-cableFit,2)} мм под задний штекер и изгиб`);
 }
 document.querySelector('#warning').textContent=[...new Set(warnings)].join(' · ');
}
const patchLayoutGroups=[['patch1','org1','dahua1'],['patch2','org2','dahua2']];
const fixedRackPosition={
 ups:'ИБП закреплён под задним PDU.',
 fan:'Место верхнего вентблока закреплено.'
};
function rackPlacementIssue(layout){
 const used=new Set();
 const rearUnit=internalPDU.userData.rackUnit;
 for(const device of layout){
  const first=device.u,end=first+mountUnits(device)-1;
  if(!Number.isInteger(first)||first<1||end>18)return `${device.short}: позиция выходит за пределы шкафа 18U.`;
  if(fixedRackPosition[device.id]&&first!==defaultRackUnits.get(device.id))return fixedRackPosition[device.id];
  if(supportedEquipment.has(device.id)&&first===rearUnit){
   return `Задний U${rearUnit}: опора ${device.short} и PDU используют одни и те же крепёжные отверстия.`;
  }
  for(let u=first;u<=end;u++){
   if(used.has(u))return `В конфигурации несколько устройств занимают U${u}.`;
   used.add(u);
  }
 }
 for(const [index,group] of patchLayoutGroups.entries()){
  const [patch,organizer,networkSwitch]=group.map(id=>layout.find(device=>device.id===id).u);
  if(patch!==organizer+1||organizer!==networkSwitch+1)return `Группа PoE №${index+1}: патч-панель, органайзер и коммутатор должны занимать три соседних U подряд сверху вниз.`;
 }
 const q2=layout.find(device=>device.id==='nvr16'),m4=layout.find(device=>device.id==='nvr32');
 if(q2.u<m4.u+mountUnits(m4))return '16-канальный Hikvision должен находиться выше 32-канального.';
 const defaultLayout=data.map(device=>({...device,u:defaultRackUnits.get(device.id)}));
 const nextBoxes=layout.map(device=>equipmentEnvelope(device,layout));
 const defaultBoxes=defaultLayout.map(device=>equipmentEnvelope(device,defaultLayout));
 const currentBoxes=data.map(device=>equipmentEnvelope(device));
 const bodyOverlap=(a,b)=>Math.min(
  Math.min(a.maxX,b.maxX)-Math.max(a.minX,b.minX),
  Math.min(a.maxY,b.maxY)-Math.max(a.minY,b.minY),
  Math.min(a.maxZ,b.maxZ)-Math.max(a.minZ,b.minZ)
 );
 for(let i=0;i<layout.length;i++)for(let j=i+1;j<layout.length;j++){
  const priorOverlap=Math.max(bodyOverlap(defaultBoxes[i],defaultBoxes[j]),bodyOverlap(currentBoxes[i],currentBoxes[j]));
  const overlap=bodyOverlap(nextBoxes[i],nextBoxes[j]);
  if(overlap>Math.max(1,priorOverlap+1e-6)){
   return `Корпуса пересекаются: ${layout[i].short} и ${layout[j].short}, ${format(overlap,2)} мм по габаритам модели.`;
  }
 }
 return '';
}
function rackSection(device){
 const groupIndex=patchLayoutGroups.findIndex(group=>group.includes(device.id));
 if(groupIndex<0)return {devices:[device],start:device.u,height:mountUnits(device),name:device.short};
 const devices=patchLayoutGroups[groupIndex].map(id=>data.find(item=>item.id===id));
 return {devices,start:devices.at(-1).u,height:devices.length,name:`Группа PoE №${groupIndex+1}`};
}
function rackUnitRange(start,height){
 return height===1?`U${start}`:`U${start}–U${start+height-1}`;
}
function rackMoveAt(section,start){
 const {devices,height}=section,end=start+height;
 const fixed=devices.find(device=>fixedRackPosition[device.id]);
 if(fixed)return {issue:fixedRackPosition[fixed.id]};
 if(!Number.isInteger(start)||start<1||end>19)return {issue:'Позиция выходит за пределы шкафа 18U.'};
 if(start===section.start)return {issue:''};
 const occupied=data.filter(other=>!devices.includes(other)&&other.u<end&&other.u+mountUnits(other)>start);
 const swap=occupied.length?rackSection(occupied[0]):null;
 if(swap){
  const fixedSwap=swap.devices.find(device=>fixedRackPosition[device.id]);
  if(fixedSwap)return {issue:fixedRackPosition[fixedSwap.id]};
  if(swap.start!==start||swap.height!==height||occupied.length!==swap.devices.length){
   return {issue:`${rackUnitRange(swap.start,swap.height)} занимает ${swap.name}. Для обмена нужен целый блок такого же размера.`};
  }
 }
 const delta=start-section.start,positions=new Map();
 for(const device of devices)positions.set(device.id,device.u+delta);
 for(const device of swap?.devices??[])positions.set(device.id,device.u-delta);
 const next=data.map(device=>positions.has(device.id)?{...device,u:positions.get(device.id)}:device);
 const issue=rackPlacementIssue(next);
 return issue?{issue}:{positions,swap};
}
function updateMoveButton(){
 const position=document.querySelector('#position');
 const button=document.querySelector('#move-btn');
 const option=position.selectedOptions[0];
 const swapName=option?.dataset.swap;
 button.disabled=position.disabled||!option||option.defaultSelected||Boolean(option.dataset.issue);
 button.textContent=swapName?'Обменять':'Переместить';
 button.title=swapName?`Поменять местами с ${swapName}`:'Переместить на выбранную позицию';
 document.querySelector('#move-status').textContent=option?.dataset.issue||position.dataset.hint||'';
}
function setSelected(id){
 const movedSelection=selected!==id&&rackInspection?.mode==='pull';
 if(selected!==id&&rearFitPreviewOn)closeRearFitPreview();
 if(selected!==id&&cableInspection)setCableInspection(null);
 selected=id;const d=data.find(x=>x.id===id);if(!d)return;updateDeviceList();updateRackUnitMap();
 const mountedSize=mountedEquipmentSizeMm(id);
 const mountedDetails=mountedSize&&d.id!=='fan'? `<div class="prop"><span>Габарит 3D с крепежом, Ш × Г × В</span><b>${[mountedSize.width,mountedSize.depth,mountedSize.height].map(v=>format(v,2)).join(' × ')} мм</b></div>`:'';
 const massText=d.mass===null?'Уточняется':`${format(d.mass,3)} кг${estimatedDeviceMass.has(id)?' · оценочно':''}${['nvr16','nvr32'].includes(id)?' · без HDD':''}`;
 document.querySelector('#selected-name').textContent=d.short;
 const dinDetails=d.id==='din'?`<div class="prop"><span>Порядок на рейке слева направо</span><b>ZJBeny → DEKRON → Welrok → 11 чёрных заглушек → Legrand 004285 → 2 чёрные заглушки → Legrand 004285</b></div>
 <div class="prop"><span>Использование рейки</span><b>22/22 позиции в окне · 13 заглушек 1M на съёмной крышке</b></div>
 <div class="prop"><span>DIN-рейка и окно</span><b>TS35, 390 мм · узкое окно 395 × 46,6 мм по модели · видны только выступающие фасады модулей; корпуса остаются за крышкой</b></div>
 <div class="prop"><span>ZJBeny BB1-63 1P 40A</span><b>300 В DC · Icu и Ics по 6 кА · 17,8 × 98,5 × 74 мм (Ш × В × Г) по чертежу BENY</b></div>
 <div class="prop"><span>Welrok VIP-63 bk</span><b>36 × 85 × 66 мм (Ш × В × Г) · 2 модуля · 63 А</b></div>
 <div class="prop"><span>DEKRON ОПВ-D-1P</span><b>1P · In 5 кА · Uc 275 В · с сигнализацией</b></div>
 <div class="prop"><span>Индикация Welrok</span><b>Напряжение, ток и мощность меняются в 3D как имитация</b></div>
 <div class="prop"><span>Legrand 004285, 2 шт.</span><b>Schuko 2P+E · 16 A / 250 V · 2,5 модуля · корпус 45 × 83 мм · от плоскости TS35 до лица 55,8 мм · чёрный цвет</b></div>
 <div class="prop"><span>Посадка розеток в модели</span><b>Лицо утоплено на ${format(dinFaceZ-legrandFaceZ,2)} мм · между центрами 80 мм · между корпусами 35 мм</b></div>
 <p class="hint" role="note">DIN-проводка не соединена. BENY указывает BB1-63 1P/300 В как DC-автомат; рейтинг выбранного аппарата на 230 В AC не подтверждён. Рычаг ниже меняет только механическое положение в 3D, без коммутации имитации сети.</p>
 <a class="source" href="https://www.beny.com/product-item/dc-mini-circuit-breaker-up-to-1200v/" target="_blank" rel="noreferrer">BB1-63 · страница производителя BENY ↗</a>
 <a class="source" href="https://www.welrok.com/support/welrok-vip" target="_blank" rel="noreferrer">Welrok VIP · схема подключения производителя ↗</a>
 <p class="hint">Вылет в собранном лотке зависит от положения TS35 относительно крышки ЦМО.</p>
 <div class="prop"><span>Крепление аппаратов</span><b>Аппараты зацеплены за полки TS35. Заглушки закреплены в крышке.</b></div>`:'';
 const fanMountDetails=d.id==='fan'?`<div class="prop"><span>Временный placeholder</span><b>Положение и зазор до крыши предварительные; модуль не прорабатывается до выбора замены</b></div><div class="prop"><span>Паспортная оговорка</span><b>Карточка продавца одновременно указывает монтаж 1U и корпус высотой 55 мм; точное положение ушей к корпусу не опубликовано</b></div>`:'';
 const organizerDetails=d.id.startsWith('org')?`<div class="prop"><span>Ориентация</span><b>Две гребёнки направлены к передней двери</b></div><div class="prop"><span>Кабельный канал</span><b>Продольный металлический лоток с боковыми вводами и выводами</b></div><div class="prop"><span>Гребёнка</span><b>Два ряда по 25 рёбер шириной 8 мм. В монтажной стенке два длинных сквозных ввода.</b></div><div class="prop"><span>Лицевая крышка</span><b>Плоская матовая планка со скрытыми фиксаторами и короткими отгибами кромок. Кабельные проходы сверху и снизу открыты.</b></div><button type="button" id="selected-organizer-cover" class="secondary" aria-pressed="false">Снять крышку органайзера</button><div class="prop"><span>Вылет перед профилем</span><b>${format(organizerForwardDepth,2)} мм в модели. Глубина изделия не опубликована.</b></div><div class="prop"><span>Кабели</span><b>${d.id==='org1'?'24 красных: панель №1 → Dahua PoE №1':d.id==='org2'?'12 жёлтых: панель №2 → Dahua PoE №2':'12 серых линий от крыши в порты 1–12 SG1016. Отдельный фиолетовый шнур от порта 16 выведен к крыше.'}</b></div>`:'';
 const organizerCameraBundle=organizerBundle(d.id);
 const cordMeasurements=organizerCameraBundle?patchCordMeasurementsMarkup(organizerCameraBundle):'';
 const blankPanelDetails=d.id.startsWith('ventBlank')?`<div class="prop"><span>Посадка на направляющие</span><b>Цельная панель шириной ${format(blankPanelWidth,1)} мм в модели · кромки на линии соседних стоечных ушей · в карточке SYSMATRIX 490 мм</b></div>
 <div class="prop"><span>Высота листа в модели</span><b>${format(blankMountedHeight(d),2)} мм по крайним точкам со смещёнными монтажными краями. Высота средней части ${format(d.height,1)} мм.</b></div>
 <div class="prop"><span>Сквозная перфорация</span><b>3 ряда · ${blankCellWidth} мм между стенками ячейки · перемычки ${format(blankCellWeb,1)} мм · боковые поля ${format(blankCellMargin,3)} мм</b></div>`:'';
 const patchPanelDetails=d.id.startsWith('patch')?`<div class="prop"><span>Лицевая раскладка</span><b>4 × 6 по вашему референсу · белые поля над портами · номера 1–24</b></div><p class="hint">На фото выбранной KRAULER — 3 × 8. Маркировка в модели взята с этого артикула.</p>`:'';
 const nvrFrontDetails=d.id==='nvr16'?`<div class="prop"><span>Индикация Q2</span><b>POWER — постоянный зелёный, HDD — короткие красные вспышки, Tx/Rx — короткие синие вспышки</b></div>`:d.id==='nvr32'?`<div class="prop"><span>Индикация M4</span><b>Питание горит постоянно. HDD и сеть мигают независимо. Цвета в модели демонстрационные. Красная клавиша переключает питание в 3D.</b></div>`:'';
 const nvrPowerControl=nvrFrontDetails?'<button type="button" id="nvr-power-toggle" aria-label="Питание NVR в модели"></button>':'';
 const coolingDetails=d.id==='nvr16'?`<div class="prop"><span>Охлаждение</span><b>Встроенный вентилятор на задней панели. Направление потока требует проверки на приборе</b></div>`:d.id==='nvr32'?`<div class="prop"><span>Охлаждение</span><b>На заводской схеме показана задняя вентиляционная решётка; наличие вентилятора не подтверждено</b></div>`:'';
 const dahuaMountDetails=['dahua1','dahua2','gigabit'].includes(d.id)?`<div class="prop"><span>Уши коммутатора</span><b>Чёрная сталь · короткий отгиб вдоль боковины · по 2 винта к корпусу с каждой стороны</b></div><div class="prop"><span>Посадка на профиль</span><b>Передний фланец перекрывает зазор от корпуса 440 мм до оси стойки 232,55 мм; по 2 хромированных болта M6 с пластиковыми шайбами на сторону</b></div>`:'';
 const nvrMountDetails=d.id==='nvr32'?`<div class="prop"><span>Боковая площадка NVR-32</span><b>Чёрный отгиб около 32 мм · 3 винта треугольником · 2 отверстия на переднем фланце с шагом 44,45 мм</b></div><div class="prop"><span>Положение и зазор в модели</span><b>Фасад примерно на 26 мм впереди фланцев · до закрытой двери ${format(nvrMountInspection.m4DoorClearanceMm,1)} мм</b></div>`:'';
 const mountingFasteners=d.id==='fan'?`<div class="prop"><span>Крепление</span><b>Не задано; временный placeholder без детализации крепежа</b></div>`:d.id==='din'?`<div class="prop"><span>Крепление к профилям</span><b>Передняя панель поверх планок · 4 оцинкованных болта M6 с чёрными чашечными шайбами</b></div>`:d.id==='ups'?`<div class="prop"><span>Крепление к профилям</span><b>Пара штатных чёрных L-кронштейнов · по 4 винта к боковинам ИБП · 4 оцинкованных болта M6 с чёрными чашечными шайбами к стойкам</b></div>`:['fan','nvr16'].includes(d.id)?`<div class="prop"><span>Крепление к профилям</span><b>Уши в цвет корпуса с боковыми возвратами; по 2 тёмных винта к корпусу с каждой стороны · 4 оцинкованных болта M6 с шайбами к стойкам</b></div>`:d.id.startsWith('ventBlank')?`<div class="prop"><span>Крепление к профилям</span><b>Уши выполнены в цельном листе панели · 4 оцинкованных болта M6 с чёрными чашечными шайбами</b></div>`:['patch1','patch2'].includes(d.id)?`<div class="prop"><span>Крепление к профилям</span><b>Цельный корпус без отдельных ушей · 4 болта M6 проходят через боковые продольные прорези прямо в стойки</b></div>`:organizerIds.includes(d.id)?`<div class="prop"><span>Крепление к профилям</span><b>Монтажные уши выполнены в цельном листе · 4 оцинкованных болта M6 с шайбами</b></div>`:`<div class="prop"><span>Крепление к профилям</span><b>Уши/фланцы в цвет корпуса, поверх планок · 4 оцинкованных болта M6 с чёрными чашечными шайбами на устройство</b></div>`;
 const rackOffset=rackOffsetY(d);const rackAdjustmentDetails=rackOffset?`<div class="prop"><span>Регулировка по стойке</span><b>${rackOffset>0?'Вверх':'Вниз'} на ${Math.abs(rackOffset).toFixed(1)} мм в продольных пазах; болты остаются на стандартных EIA-осях</b></div>`:'';
 const supportFit=supportedEquipment.has(d.id)?inspectSupportFit(d):null;
 const supportDetails=d.id==='nvr32'?`<div class="prop"><span>Дополнительная опора</span><b>${nvrRearSupportKit.model} · пара кронштейнов глубиной 150 мм на задних стойках U${d.u}</b></div>
 <div class="prop"><span>Перекрытие полки и днища</span><b>${format(supportFit.overlapMm,2)} мм по глубине</b></div>
 <div class="prop"><span>Контакт с днищем в модели</span><b>${nvrSupportContactText(supportFit)}</b></div><a class="source" href="${nvrRearSupportKit.source}" target="_blank" rel="noreferrer">Карточка AD-TEK ↗</a>`:supportFit?`<div class="prop"><span>Дополнительная опора</span><b>${supportRailKit.model} · 1 пара на четырёх стойках · U${d.u} · ${supportRailKit.depthMm} мм между стойками в модели</b></div>
 <div class="prop"><span>Посадка переднего крепежа</span><b>На каждой стороне два крайних винта опоры и средний винт ИБП совпадают с прорезями уха в U1.</b></div>
 <div class="prop"><span>Опирание днища в модели</span><b>По ${format(supportFit.contactWidthMm,2)} × ${format(supportFit.contactLengthMm,2)} мм на полку. С учётом вырезов ${format(supportFit.contactAreaPerRailMm2,1)} мм² на сторону.</b></div>
 <div class="prop"><span>Зазоры на полках</span><b>По высоте ${format(supportFit.verticalGapMm,2)} мм, до каждой боковой стенки ${format(supportFit.sideClearanceMm,2)} мм. Посадку нужно сверить на реальных деталях.</b></div><a class="source" href="${supportRailKit.source}" target="_blank" rel="noreferrer">Паспорт опор Eaton ↗</a>`:'';
 const rearSpace=rearServiceClearance(d);
 const serviceLabel=rearSpace.limit==='pdu8'?'до лицевой плоскости заднего PDU':'до внутренней плоскости задней стенки';
 const serviceDepth=rearSpace.availableMm.toLocaleString('ru-RU',{maximumFractionDigits:1});
 const rearCableFitControl=rearCableFitDevices.has(d.id)?`
  <details id="rear-cable-fit" class="rear-cable-fit">
   <summary>Проверить запас под задний кабель</summary>
   <label class="rear-fit-port">Точка отсчёта<select id="rear-fit-port"><option value="">Вся задняя панель</option></select></label>
   <p class="hint" id="rear-fit-origin"></p>
   <div class="rear-cable-fields">
    <label>Вылет штекера, мм<input id="rear-plug-depth" type="number" min="0" step="any" inputmode="decimal"></label>
    <label>Место под изгиб, мм<input id="rear-bend-depth" type="number" min="0" step="any" inputmode="decimal"></label>
    <label>Ширина зоны, мм<input id="rear-plug-width" type="number" min="0" step="any" inputmode="decimal"></label>
    <label>Высота зоны, мм<input id="rear-plug-height" type="number" min="0" step="any" inputmode="decimal"></label>
   </div>
   <output for="rear-plug-depth rear-bend-depth"></output>
   <button id="rear-fit-preview" type="button" aria-pressed="false">Показать зону в 3D</button>
   <p class="hint">Укажите вылет штекера и запас на изгиб. Для выбранного порта ширина и высота задают общую зону штекера и изгиба, центрированную на разъёме. Расчёт берёт прямоугольные габариты деталей.</p>
  </details>`:'';
 const rearClearanceDetails=`<div class="prop"><span>Доступная глубина за корпусом</span><b>${serviceDepth} мм · ${serviceLabel}</b></div>${installedPowerPlugMarkup(d)}${rearCableFitControl}`;
 const srcLinks=['dahua1','dahua2'].includes(d.id)?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Dahua DH-S3226 ↗</a><a class="source" href="https://materialfile.dahuasecurity.com/uploads/cpq/80211/drawings/S3226-24ET-240_DIMENSIONS.pdf" target="_blank" rel="noreferrer">Чертёж габаритов ↗</a><a class="source" href="https://materialfile.dahuasecurity.com/uploads/cpq/88440/drawings/1_0_01_20_12182_919581255.pdf" target="_blank" rel="noreferrer">Лист установки ↗</a>`:d.id==='gigabit'?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Dahua DH-SG1016 ↗</a><a class="source" href="https://materialfile.dahuasecurity.com/uploads/cpq/77807/drawings/SG1016_DIMENSIONS.pdf" target="_blank" rel="noreferrer">Чертёж габаритов ↗</a><a class="source" href="https://materialfile.dahuasecurity.com/uploads/cpq/77807/drawings/SG1016_PORT.pdf" target="_blank" rel="noreferrer">Панели и разъёмы ↗</a><a class="source" href="https://materialfile.dahuasecurity.com/uploads/cpq/88440/drawings/1_0_01_20_12182_919581255.pdf" target="_blank" rel="noreferrer">Лист установки ↗</a>`:d.id==='din'?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Паспорт ЦМО ↗</a><a class="source" href="https://www.vseinstrumenti.ru/product/avtomaticheskij-vyklyuchatel-postoyannogo-toka-1p-40a-v-300v-harakteristika-v-1-5-ka-zjbeny-bb1-63-1p-40-300v-13560415/" target="_blank" rel="noreferrer">ZJBeny BB1-63 ↗</a><a class="source" href="https://www.beny.com/wp-content/uploads/2021/04/DC-circuit-breaker-BB1-63-datasheet-IEC-2021-BENY-New.pdf" target="_blank" rel="noreferrer">Чертёж и паспорт BENY ↗</a><a class="source" href="https://www.welrok.com/relay/welrok-vip-63-bk" target="_blank" rel="noreferrer">Welrok ↗</a><a class="source" href="https://assets.legrand.com/pim/NP-FT-GT/F02438EN-00.pdf" target="_blank" rel="noreferrer">Чертёж Legrand 004285 ↗</a><a class="source" href="https://www.elec.ru/news/2026/10/30/novinki-dekron-professionalnaja-serija-modulnogo-o.html" target="_blank" rel="noreferrer">DEKRON / Анкрон ↗</a>`:d.id==='nvr16'?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Паспорт Hikvision DS-7616NI-Q2/16P ↗</a><a class="source" href="https://us-legacy.hikvision.com/en/system/files_force/manual/ud12055b_baseline_user_manual_76_77_8600ni-q_k_network_video_recorder_v3.4.100_20181009.pdf?download=1" target="_blank" rel="noreferrer">Руководство Q2 · индикаторы ↗</a><a class="source" href="https://cdn.salla.sa/PdWZXq/GrxxtpQBLMxybm7DD2dBQBArx7X2hEJ5LNNR6xeY.png" target="_blank" rel="noreferrer">Крупное фото Q2/16P ↗</a>`:d.id==='nvr32'?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Паспорт Hikvision DS-7732NI-M4 ↗</a><a class="source" href="https://www.ipcenter.es/es/large/DS-7732NI-M4-%7C-HIKVISION-Grabador-NVR-de-32-canales-%7C-Resoluci%C3%B3n-m%C3%A1xima-32Mpx%402ch-%7C-Alarmas-%7C-Audio-%7C-320-Mbps-%7C-POS-i31107.jpg" target="_blank" rel="noreferrer">Крупное фото M4 ↗</a><a class="source" href="https://assets.hikvision.com/prd/public/all/doc/m000148067/UD37586B-A_Network-Video-Recorder_User-Manual_V5.03.000_20250523.pdf" target="_blank" rel="noreferrer">Руководство M4 · индикаторы ↗</a>`:d.id.startsWith('org')?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Карточка W&T и фотографии ↗</a><a class="source" href="https://www.wtlan.ru/%D0%9A%D0%90%D0%A2%D0%90%D0%9B%D0%9E%D0%93%20WT.pdf" target="_blank" rel="noreferrer">Каталог W&T ↗</a>`:d.source?`<a class="source" href="${d.source}" target="_blank" rel="noreferrer">Источник ↗</a>`:'<span class="hint">Источник производителя не определён</span>';
 let de=document.querySelector('#details');
 const powerDetail=d.power>0?`<div class="prop"><span>${d.id==='ups'?'Предельная выходная мощность ИБП':d.id.startsWith('dahua')?'Потребление на полной нагрузке':'Паспортное потребление'}</span><b>${d.id==='ups'?'до ':d.id.startsWith('dahua')?'до ':'≤'}${d.power} Вт${d.id==='ups'?' · не потребление':''}${d.id==='nvr16'?' · без HDD и с отключённым PoE':''}${d.id==='nvr32'?' · без HDD':''}</b></div>`:'';
 const poeDetail=d.poeBudgetW?`<div class="prop"><span>Бюджет PoE коммутатора</span><b>${d.poeBudgetW} Вт · учтён внутри полной входной мощности</b></div>`:d.poeOutputW?`<div class="prop"><span>Выход PoE NVR</span><b>до ${d.poeOutputW} Вт · выходная нагрузка, отдельно от его потребления без PoE</b></div>`:'';
 de.innerHTML=`<div class="prop"><span>Модель</span><b>${d.name}</b></div><div class="prop"><span>Производитель</span><b>${d.manufacturer}</b></div><div class="prop"><span>${d.id.startsWith('org')?'Корпус в 3D, Ш × вылет × В':'Корпус, Ш × Г × В'}</span><b>${d.width} × ${d.depth} × ${d.height} мм</b></div>${mountedDetails}<div class="prop"><span>Положение / занято</span><b>U${d.u} · ${mountUnits(d)}U по креплению</b></div>${fanMountDetails}${dinDetails}${organizerDetails}${cordMeasurements}${blankPanelDetails}${nvrFrontDetails}${coolingDetails}${coolingClearanceMarkup(d)}${dahuaMountDetails}${nvrMountDetails}<div class="prop"><span>Межосевое отверстий профилей</span><b>${format(rackHoleCenterSpacing,1)} мм · между левым и правым рядом</b></div>${mountingFasteners}${d.id!=='fan'?`<a class="source" href="${teracomKit.source}" target="_blank" rel="noreferrer">Крепёж EKF TERACOM M6×16 ↗</a>`:''}${supportDetails}${rackAdjustmentDetails}${rearClearanceDetails}${powerDetail}${poeDetail}<div class="prop"><span>Масса устройства</span><b>${massText}</b></div><p class="hint">${d.confidence}</p>${srcLinks}`;
 mountRearCableFit(de,d);
 if(d.id==='ups'){
  de.insertAdjacentHTML('beforeend','<button id="ups-handles-toggle" type="button" title="Доступно при отдельном осмотре ИБП"></button>');
  de.querySelector('#ups-handles-toggle').onclick=()=>{
   const handles=deviceMeshes.get('ups').userData.upsHandles;
   const open=!handles.some(hinge=>hinge.rotation.x!==0);
   for(const hinge of handles)hinge.rotation.x=open?upsHandleOpenAngle:0;
   syncUpsHandleButton();
  };
 }
 if(patchPanelDetails)de.insertAdjacentHTML('beforeend',patchPanelDetails);
 if(d.id==='nvr16'||d.id==='nvr32'){
  de.insertAdjacentHTML('beforeend',nvrMountInspectionMarkup(d));
  de.querySelector('#nvr-flange-preview').onclick=()=>{
   nvr32FlangePreview=!nvr32FlangePreview;
   const inspectionView=deviceInspection?.view;
   rebuildEquipment();applyOptions();
   if(inspectionView){deviceInspectionButton.click();setDeviceInspectionView(inspectionView);}
   de.querySelector('.nvr-mount-inspection').open=true;
   de.querySelector('#nvr-flange-preview').focus({preventScroll:true});
  };
 }
 if(d.id==='gigabit'){
  de.insertAdjacentHTML('beforeend',`<label class="prop"><span>Режим SG1016 в модели</span><select id="sg1016-mode">${sg1016Modes.map(mode=>`<option>${mode}</option>`).join('')}</select></label>
   <button type="button" id="sg1016-power" aria-label="Питание SG1016 в модели"></button>
   <p class="hint">Щелчок по кнопке Mode на фасаде меняет режим в 3D. Линии локальной сети заведены в порты 1–12 через W&T №3. Порт 16 выведен к будущему роутеру.</p>
   <a class="source" href="https://materialfile.dahuasecurity.com/uploads/cpq/71937/user_manual/Dahua_Ethernet_Switch_%28Unmanaged_Desktop_Switch%29_Quick_Start_Guide_V1.0.0.pdf" target="_blank" rel="noreferrer">Руководство · индикация ↗</a>`);
  const modeSelect=de.querySelector('#sg1016-mode'),powerButton=de.querySelector('#sg1016-power');
  modeSelect.onchange=()=>setSg1016Mode(modeSelect.value);
  powerButton.onclick=()=>{sg1016Power=!sg1016Power;syncSg1016Controls();updateActivityLeds(performance.now());applyOptions();};
  syncSg1016Controls();
 }
 if(Object.hasOwn(poeSwitchPower,d.id)){
  de.insertAdjacentHTML('beforeend',
   '<button type="button" id="poe-switch-power" aria-label="Питание PoE-коммутатора в модели"></button><p class="hint" id="poe-switch-status" role="status"></p>');
  syncPoeSwitchControls();
  const sfpMarkup=sfpPorts.map(port=>`<button type="button" data-sfp-cap="${port}"></button>`).join(' ');
  de.insertAdjacentHTML('beforeend',`<div class="prop"><span>Заглушки SFP</span><div>${sfpMarkup}</div></div>`);
  for(const button of de.querySelectorAll('[data-sfp-cap]')){
   button.onclick=()=>toggleSfpCap({id:d.id,port:Number(button.dataset.sfpCap)});
  }
  syncSfpCaps(d.id);
  de.querySelector('#poe-switch-power').onclick=()=>{
   poeSwitchPower[d.id]=!poeSwitchPower[d.id];
   applyOptions();updateActivityLeds(performance.now());
  };
  const toggles=Object.entries(poeDipModes).map(([mode,label])=>
   `<label><input type="checkbox" data-poe-dip-mode="${mode}"> ${label}</label>`).join('');
  de.insertAdjacentHTML('beforeend',`<details class="rear-cable-fit"><summary>DIP-переключатели</summary>
   <div class="poe-dip-switches">${toggles}</div>
   <p class="hint">Щёлкните по белому рычажку на фасаде или измените положение здесь. Режимы показаны как настройки модели.</p></details>`);
  for(const input of de.querySelectorAll('[data-poe-dip-mode]')){
   input.onchange=()=>setPoeDipSwitch(d.id,input.dataset.poeDipMode,input.checked);
  }
  syncPoeDipSwitches(d.id);
 }
 if(d.id==='din'||d.id==='ups'){
  const button=document.createElement('button');
  button.id='mains-demo-toggle';button.type='button';
  button.setAttribute('aria-label','Имитация входной сети');
  de.append(button);
  syncMainsDemoButton();
  button.onclick=()=>{
   mainsPresent=!mainsPresent;
   const now=performance.now();
   welrokReadyAt=mainsPresent?now+welrokPowerCheckMs:0;
   syncMainsDemoButton();updatePowerDisplays(now);applyOptions();
  };
 }
 if(d.id==='din'){
  mountDinAdapterFit(de);
  de.insertAdjacentHTML('beforeend','<p class="hint" id="welrok-demo-state" role="status"></p>');
  syncWelrokDemoStatus(performance.now());
  de.insertAdjacentHTML('beforeend','<button type="button" id="din-breaker-toggle" aria-label="Положение рычага BENY"></button>');
  de.querySelector('#din-breaker-toggle').onclick=toggleDinBreaker;
  syncDinBreaker();
 }
 if(nvrPowerControl){
  de.insertAdjacentHTML('beforeend',nvrPowerControl);
  syncNvrPowerButton();
  de.querySelector('#nvr-power-toggle').onclick=()=>toggleNvrPower(d.id);
 }
 let updateCordFit;
 if(organizerIds.includes(d.id))de.querySelector('#selected-organizer-cover').onclick=()=>toggleOrganizerCover(d.id);
 if(organizerCameraBundle){
  const bundle=organizerCameraBundle;
  const pairButton=de.querySelector('#inspect-cable-pair');
  if(pairButton){
   pairButton.onclick=()=>setCableInspection(cableInspection?.group===bundle&&!cableInspection.port?null:bundle);
   renderConnectedCordDetails(de,bundle);
  }
  const portSelect=de.querySelector('#inspect-cable-port');
  if(portSelect)portSelect.onchange=()=>setCableInspection(portSelect.value?bundle:null,Number(portSelect.value)||null);
  updateCordFit=mountPatchCordFit(de,bundle);
  updateCableContactView();
 }
 const portButtons=de.querySelectorAll('[data-patch-port]');
 if(portButtons.length){
  const bundle=organizerCameraBundle;
  const disconnected=unpluggedPorts[bundle.userData.switchId];
  const toggleCord=button=>{
   const port=Number(button.dataset.patchPort),connected=disconnected.delete(port);
   if(!connected)disconnected.add(port);
   button.setAttribute('aria-pressed',String(connected));
   renderConnectedCordDetails(de,bundle);
   updateCordFit?.();
   if(cableInspection?.group===bundle){
    if(cableInspection.port)applyCableInspectionLayers();
    else setCableInspection(null);
   }
   applyOptions();
   renderRackDepthResult();
  };
  for(const button of portButtons)button.onclick=()=>toggleCord(button);
  inspectedCordToggle.onclick=()=>{
   const button=[...portButtons].find(item=>Number(item.dataset.patchPort)===cableInspection?.port);
   if(button)toggleCord(button);
  };
 }
 const position=document.querySelector('#position');
 const section=rackSection(d),grouped=section.devices.length>1;
 const {start:current,height}=section;
 document.querySelector('#position-label').textContent=grouped?section.name:'Позиция';
 position.dataset.hint=grouped?'Патч-панель, органайзер и коммутатор перемещаются вместе.':'';
 position.replaceChildren();
 for(let start=1;start<=18-height+1;start++){
  const label=rackUnitRange(start,height),plan=rackMoveAt(section,start);
  const option=new Option(plan.swap?`${label} ↔ ${plan.swap.name}`:label,start,start===current,start===current);
  if(plan.issue)option.dataset.issue=plan.issue;
  if(plan.swap)option.dataset.swap=plan.swap.name;
  position.add(option);
 }
 position.disabled=Boolean(fixedRackPosition[d.id]);
 updateMoveButton();
 syncDeviceInspection();
 renderDinAdapterFit();
 syncInspectionTools();
 if(movedSelection){
  rackInspection.amount=0;
  poseRackInspection();
  focusSelected();
 }
}
const originalMaterialDisplay=new WeakMap();
let exportRevision=0;
let preparedGlb=null;
let doorMotion=null;
let doorRemovalMotion=null;
let doorCamAngle=Math.PI/2;
let doorOpeningDegrees=0;
const doorAngleInput=document.querySelector('#door-angle');
const doorAngleValue=document.querySelector('#door-angle-value');
const reducedCabinetMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function renderedDoorAngle(){return rackInspection?.mode==='pull'||exploded?180:doorOpeningDegrees}
function doorTargetAngle(){return THREE.MathUtils.degToRad(renderedDoorAngle())}
function doorTargetCam(){return renderedDoorAngle()>0?0:Math.PI/2}
function applyDoorPose(angle,cam){
 const door=rack.userData.door;
 door.rotation.y=(doorHingeRight?1:-1)*angle;
 doorCamAngle=cam;
 for(const [part,pose] of door.userData.lockPose(cam)){
  if(pose.position)part.position.copy(pose.position);
  if(pose.quaternion)part.quaternion.copy(pose.quaternion);
 }
}
function setDoorMountPose(pin=0,tilt=0,lift=0,pull=0){
 const door=rack.userData.door,{upperPinAssembly,lowerPivotY,pivotZ}=door.userData;
 upperPinAssembly.position.y=-pin;
 door.rotation.x=tilt;
 door.position.y=lowerPivotY*(1-Math.cos(tilt))+lift;
 door.position.z=pivotZ-lowerPivotY*Math.sin(tilt)+pull;
}
function toggleDoorMount(){
 if(rackInspection||doorRemovalMotion)return;
 const door=rack.userData.door,removing=!doorRemoved;
 const start=[Math.abs(door.rotation.y),doorCamAngle,0,0,0,0];
 const target=[doorTargetAngle(),doorTargetCam(),0,0,0,0];
 const square=[Math.PI/2,0,0,0,0,0];
 const released=[Math.PI/2,0,2.2,0,0,0];
 const tilted=[...released.slice(0,3),THREE.MathUtils.degToRad(1.1),0,0];
 const lifted=[...tilted.slice(0,4),3,0];
 const free=[...lifted.slice(0,5),52];
 const phases=removing?[
  [start,[start[0],0,0,0,0,0],120],[[start[0],0,0,0,0,0],square,250],
  [square,released,170],[released,tilted,180],[tilted,lifted,160],[lifted,free,230]
 ]:[
  [free,lifted,230],[lifted,tilted,160],[tilted,released,180],[released,square,170],
  [square,[target[0],0,0,0,0,0],250],[[target[0],0,0,0,0,0],target,120]
 ];
 doorMotion=null;doorRemoved=removing;
 if(!reducedCabinetMotion.matches){
  doorRemovalMotion={start:performance.now(),phases};
  const [angle,cam,...mount]=phases[0][0];
  applyDoorPose(angle,cam);setDoorMountPose(...mount);
 }
 syncCabinetControlLabels();applyOptions();
}
function updateDoorMountMotion(now){
 if(!doorRemovalMotion)return;
 let elapsed=now-doorRemovalMotion.start;
 for(const [from,to,duration] of doorRemovalMotion.phases){
  if(elapsed>duration){elapsed-=duration;continue;}
  const t=THREE.MathUtils.clamp(elapsed/duration,0,1),ease=t*t*(3-2*t);
  const [angle,cam,...mount]=from.map((value,i)=>THREE.MathUtils.lerp(value,to[i],ease));
  applyDoorPose(angle,cam);setDoorMountPose(...mount);
  return;
 }
 doorRemovalMotion=null;
 syncCabinetControlLabels();applyOptions();
}
function updateDoorSwing(now){
 if(!doorMotion)return;
 let elapsed=now-doorMotion.start;
 for(const {from,to,duration} of doorMotion.phases){
  if(elapsed>duration){elapsed-=duration;continue;}
  const t=THREE.MathUtils.clamp(elapsed/duration,0,1),ease=t*t*(3-2*t);
  applyDoorPose(THREE.MathUtils.lerp(from.angle,to.angle,ease),THREE.MathUtils.lerp(from.cam,to.cam,ease));
  return;
 }
 doorMotion=null;
 applyDoorPose(doorTargetAngle(),doorTargetCam());
}
function setDoorOpening(degrees,inspectionOnly=false){
 if(doorRemoved||doorRemovalMotion||!inspectionOnly&&rackInspection)return;
 const from={angle:Math.abs(rack.userData.door.rotation.y),cam:doorCamAngle};
 if(!inspectionOnly)doorOpeningDegrees=degrees;
 const target={angle:doorTargetAngle(),cam:doorTargetCam()};
 const unlocked={angle:target.angle>0?from.angle:0,cam:0};
 const waypoints=target.angle===0&&from.angle===0?[from,target]:[from,unlocked,target];
 const phases=waypoints.slice(1).map((to,i)=>{
  const from=waypoints[i];
  return {from,to,duration:Math.max(540*Math.abs(to.angle-from.angle)/Math.PI,360*Math.abs(to.cam-from.cam)/Math.PI)};
 }).filter(phase=>phase.duration>.1);
 doorMotion=!reducedCabinetMotion.matches&&phases.length?{start:performance.now(),to:target.angle,phases}:null;
 syncCabinetControlLabels();
 applyOptions();
}
function toggleDoorOpening(){
 setDoorOpening(doorOpeningDegrees>0?0:180);
}
function applyOptions(){
 exportRevision++;
 syncDinBreaker();
 for(const id of Object.keys(poeDipPositions)){
  syncPoeDipSwitches(id);
  syncSfpCaps(id);
 }
 if(preparedGlb){
  preparedGlb=null;
  resetGlbButton();
 }
 for(const bundle of [patchCableGroup,yellowCableGroup]){
  const disconnected=unpluggedPorts[bundle.userData.switchId];
  if(disconnected)for(const mesh of bundle.children)mesh.visible=!disconnected.has(mesh.userData.cableInspectionPort);
 }
 syncInspectionShell();
 document.body.classList.toggle('empty-cabinet',emptyCabinetView);
 equipmentGroup.visible=!emptyCabinetView;
 equipmentSupports.visible=!emptyCabinetView;
 const dinMount=deviceMeshes.get('din').userData;
 const renderedDinCoverRemoved=renderedCoverRemoved('din');
 dinMount.dinCover.visible=!renderedDinCoverRemoved;
 for(const screw of dinMount.dinRackFasteners)screw.position.z=dinFaceZ-(renderedDinCoverRemoved?dinCoverThickness:0);
 const upsInPosition=data.find(d=>d.id==='ups')?.visible!==false;
 for(const kit of equipmentSupports.children){
  for(const {head,shank} of kit.userData.frontFasteners||[]){
   head.position.z=upsInPosition?upsRackEarFront:0;
   const shaftStart=-rackRailThickness-supportRailThickness-cageNutDepth-.4;
   const shaftEnd=head.position.z+1.25;
   shank.scale.y=shaftEnd-shaftStart;
   shank.position.z=(shaftStart+shaftEnd)/2;
  }
 }
 internalPDU.visible=!emptyCabinetView;
 document.querySelector('#focus-btn').disabled=emptyCabinetView;
 document.querySelector('[data-view="pdu"]').disabled=emptyCabinetView;
 compactViewSelect.querySelector('option[value="pdu"]').disabled=emptyCabinetView||Boolean(deviceInspection);
 const doorObj=rack.userData.door;
 applyPatchCordPalette();
 syncLedSettings();
 for(const panel of rack.userData.sidePanels){
 const side=panel.userData.side;
 if(sidePanelMotions.has(panel))panel.visible=true;
 else settleSidePanel(panel);
}
syncSideInspectionLights();
rack.userData.roofCableCover.visible=!roofEntryOpen;rack.userData.rearCableCover.visible=!rearEntryOpen;rack.userData.baseCableCover.visible=!baseEntryOpen;
refreshRearCableFit?.();
const hingeSide=doorHingeRight?1:-1;
doorObj.visible=!doorRemoved||!!doorRemovalMotion;
doorObj.position.x=hingeSide*doorObj.userData.pivotX;
doorObj.scale.x=hingeSide;
if(doorRemoved||doorMotion?.to!==doorTargetAngle())doorMotion=null;
if(!doorRemovalMotion){
 setDoorMountPose();
 if(!doorMotion)applyDoorPose(doorTargetAngle(),doorTargetCam());
}
const glassVisible=document.querySelector('#glass').checked;
for(const child of doorObj.children){
 if(child.name==='glass'||child.userData.glassDetail)child.visible=glassVisible;
}
const cableMaterials=[cordJacket,cordBoot,yellowJacket,yellowBoot,plugBody,plugLatch];
const changedMaterials=new Set();
rack.userData.mountingProfiles.visible=rackProfilesLayer.checked;
rack.traverse(object=>{
 if(object.userData.rackFastener)object.visible=rackFastenersLayer.checked;
 if(!object.isMesh||object.userData.side===true)return;
 const materials=Array.isArray(object.material)?object.material:[object.material];
 for(const material of materials){
  if(material===glassmat||cableMaterials.includes(material)||changedMaterials.has(material))continue;
  changedMaterials.add(material);
  if(!originalMaterialDisplay.has(material)){
   originalMaterialDisplay.set(material,{
    transparent:material.transparent,
    opacity:material.opacity,
    depthWrite:material.depthWrite
   });
  }
  const original=originalMaterialDisplay.get(material);
  const nextTransparent=transparent||original.transparent;
  if(material.transparent!==nextTransparent){
   material.transparent=nextTransparent;
   material.needsUpdate=true;
  }
  material.opacity=transparent?original.opacity*.14:original.opacity;
  material.depthWrite=!transparent&&original.depthWrite;
 }
});
for(const [id,object] of deviceMeshes)object.visible=installedDeviceVisible(id);
poseRackInspection();
for(const bundle of [patchCableGroup,yellowCableGroup]){
 bundle.visible=patchBundleInstalled(bundle)&&!exploded&&!cameraBundleMembers(bundle).some(heldForInspection);
}
syncServiceCords();syncIncomingCables();syncPowerCords();syncDeviceInspection();updateCableContactView();syncNetworkLinkLeds();renderPoePlanning();renderCableInventory();updateCoolingOverlay();renderRouterFit();renderFrontDoorFit();renderDinAdapterFit();updateCallouts();
syncInspectionTools();
}
function installedDeviceVisible(id){return data.find(device=>device.id===id)?.visible!==false}
function cameraBundleMembers(bundle){
 return bundle===patchCableGroup?['patch1','org1','dahua1']:['patch2','org2','dahua2'];
}
function patchBundleInstalled(bundle){
 const enabled=bundle===patchCableGroup?patchCordsOn&&patchRouteValid:secondPatchCordsOn&&secondRouteValid;
 return !emptyCabinetView&&enabled&&cameraBundleMembers(bundle).every(installedDeviceVisible);
}
function heldForInspection(id){return rackInspection?.mode==='pull'&&selected===id}

function updateCallouts(){
 const width=sceneEl.clientWidth,height=sceneEl.clientHeight;
 const setOverlayVisible=visible=>{
  const display=visible?'block':'none';
  if(calloutLayer.style.display===display)return;
  calloutLayer.style.display=display;
  calloutSvg.style.display=display;
 };
 if(deviceInspection||rearFitPreviewOn||routerPreviewOn||!labelsOn||emptyCabinetView||activeView==='pdu'||activeView==='hinge'||activeView==='looms'||!width||!height||!calloutRecords.length){
  lastCalloutLayout='';
  setOverlayVisible(false);
  return;
 }
 camera.updateMatrixWorld();
 const layoutKey=[
  width,height,exportRevision,selected,rack.userData.door.rotation.y,
  ...camera.matrixWorld.elements,...camera.projectionMatrix.elements
 ].join(',');
 if(layoutKey===lastCalloutLayout)return;
 lastCalloutLayout=layoutKey;
 rack.updateWorldMatrix(true,false);
 const occluders=transparent?[]:calloutOccluders.filter(mesh=>{
  for(let part=mesh;part;part=part.parent)if(!part.visible)return false;
  mesh.updateWorldMatrix(true,false);
  return true;
 });
 const projected=new THREE.Vector3();
 const towardViewer=new THREE.Vector3(),target=new THREE.Vector3(),viewCenter=new THREE.Vector3();
 camera.getWorldDirection(towardViewer).negate();
 function visibleAnchor(object,device,front){
  viewCenter.set(0,0,-device.depth/2).applyMatrix4(object.matrixWorld);
  if(camera.isPerspectiveCamera)towardViewer.copy(camera.position).sub(viewCenter).normalize();
  const anchors=[];
  if(Math.abs(towardViewer.z)>.02){
   const z=towardViewer.z>0?front:-device.depth;
   anchors.push([0,0,z],[device.width*.29,0,z],[-device.width*.29,0,z]);
  }
  if(Math.abs(towardViewer.x)>.02)anchors.push([Math.sign(towardViewer.x)*device.width/2,0,-device.depth/2]);
  if(Math.abs(towardViewer.y)>.02)anchors.push([0,Math.sign(towardViewer.y)*device.height/2,-device.depth/2]);
  for(const [x,y,z] of anchors){
   target.set(x,y,z).applyMatrix4(object.matrixWorld);
   projected.copy(target).project(camera);
   if(Math.abs(projected.x)>1||Math.abs(projected.y)>1||Math.abs(projected.z)>1)continue;
   calloutRay.setFromCamera(calloutPointer.set(projected.x,projected.y),camera);
   calloutRay.far=target.sub(calloutRay.ray.origin).dot(calloutRay.ray.direction)-.5;
   if(!calloutRay.intersectObjects(occluders,false).length){
    return {x:(projected.x*.5+.5)*width,y:(.5-projected.y*.5)*height};
   }
  }
  return null;
 }
 function projectBox(min,max,matrix){
  const bounds={minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity,inside:0};
  for(const x of [min.x,max.x])for(const y of [min.y,max.y])for(const z of [min.z,max.z]){
   projected.set(x,y,z);
   if(matrix)projected.applyMatrix4(matrix);
   projected.project(camera);
   if(projected.z<-1||projected.z>1)continue;
   const sx=(projected.x*.5+.5)*width,sy=(.5-projected.y*.5)*height;
   bounds.minX=Math.min(bounds.minX,sx);
   bounds.maxX=Math.max(bounds.maxX,sx);
   bounds.minY=Math.min(bounds.minY,sy);
   bounds.maxY=Math.max(bounds.maxY,sy);
   bounds.inside++;
  }
  return bounds;
 }
 const cabinetBounds=projectBox({x:-300,y:0,z:-305},{x:300,y:901,z:305},rack.matrixWorld);
 // The cabinet intersects a camera clipping plane on some close views.
 // Its visible silhouette cannot be bounded using only the visible corners.
 if(cabinetBounds.inside!==8){
  setOverlayVisible(false);
  return;
 }
 function extendWidth(bounds){
  if(!bounds.inside)return;
  cabinetBounds.minX=Math.min(cabinetBounds.minX,bounds.minX);
  cabinetBounds.maxX=Math.max(cabinetBounds.maxX,bounds.maxX);
 }
 const detachedPanels=[];
 if(doorRemovalMotion||((doorOpeningDegrees>0||doorMotion)&&!doorRemoved))detachedPanels.push(rack.userData.door);
 for(const panel of detachedPanels){
  const panelBox=new THREE.Box3().setFromObject(panel);
  const screenBox=projectBox(panelBox.min,panelBox.max);
  if(screenBox.inside>0&&screenBox.inside<8){
   setOverlayVisible(false);
   return;
  }
  extendWidth(screenBox);
 }
 const rows=[];
 for(const record of calloutRecords){
  if(!record.object.visible)continue;
  const d=data.find(device=>device.id===record.id);
  record.object.updateWorldMatrix(false,false);
  const w=d.width/2+25,h=mountUnits(d)*U/2,front=d.id.startsWith('org')?95:12;
  const box=projectBox({x:-w,y:-h,z:-d.depth},{x:w,y:h,z:front},record.object.matrixWorld);
  if(exploded)extendWidth(box);
  if(!box.inside||box.maxY<0||box.minY>height||box.maxX<0||box.minX>width)continue;
  const anchor=visibleAnchor(record.object,d,front);
  if(anchor)rows.push({record,anchorX:anchor.x,anchorY:anchor.y});
 }
 const edge=10,gap=18,minLabelWidth=118;
 const rightSpace=width-edge-cabinetBounds.maxX-gap,leftSpace=cabinetBounds.minX-edge-gap;
 const right=rightSpace>=minLabelWidth||rightSpace>=leftSpace;
 const labelWidth=Math.min(195,right?rightSpace:leftSpace);
 const top=51,bottom=height-51,rowPitch=22;
 const capacity=Math.max(0,Math.floor((bottom-top)/rowPitch)+1);
 if(labelWidth<minLabelWidth||!capacity||!rows.length){
  setOverlayVisible(false);
  return;
 }
 setOverlayVisible(true);
 const labelX=right?cabinetBounds.maxX+gap:cabinetBounds.minX-gap;
 const lineEnd=labelX+(right?-4:4);
 if(rows.length>capacity){
  rows.sort((a,b)=>(a.record.id===selected?-1:b.record.id===selected?1:0)||
   Math.abs(a.anchorY-height/2)-Math.abs(b.anchorY-height/2));
  rows.length=capacity;
 }
 rows.sort((a,b)=>a.anchorY-b.anchorY);
 const byRecord=new Map();
 let previousY=top-rowPitch;
 rows.forEach((row,index)=>{
  const lastPossibleY=bottom-(rows.length-1-index)*rowPitch;
  row.labelY=THREE.MathUtils.clamp(row.anchorY,previousY+rowPitch,lastPossibleY);
  previousY=row.labelY;
  byRecord.set(row.record,row);
 });
 for(const record of calloutRecords){
  const row=byRecord.get(record),{element,line}=record;
  element.style.display=row?'block':'none';
  line.style.display=row?'block':'none';
  if(!row)continue;
  element.style.maxWidth=labelWidth+'px';
  element.style.left=labelX+'px';
  element.style.top=row.labelY+'px';
  element.style.whiteSpace='nowrap';
  element.style.overflow='hidden';
  element.style.textOverflow='ellipsis';
  element.style.transform=right?'translateY(-50%)':'translate(-100%,-50%)';
  const clampX=x=>THREE.MathUtils.clamp(x,0,width);
  line.setAttribute('x1',String(clampX(row.anchorX)));
  line.setAttribute('y1',String(THREE.MathUtils.clamp(row.anchorY,0,height)));
  line.setAttribute('x2',String(lineEnd));
  line.setAttribute('y2',String(row.labelY));
 }
}
const coolingOverlay=new THREE.Group();
coolingOverlay.position.y=DISPLAY_LIFT;
scene.add(coolingOverlay);
const airflowPaths=new THREE.Group();
airflowPaths.name='Illustrative cabinet airflow';
airflowPaths.position.y=DISPLAY_LIFT;
airflowPaths.visible=false;
scene.add(airflowPaths);
const airflowArrows=[],airflowArrowGeometry=new THREE.ConeGeometry(3.3,11,10);
const vertical=new THREE.Vector3(0,1,0);
const fanAirflowPaths=new THREE.Group();
airflowPaths.add(fanAirflowPaths);
const fanAirflowArrows=[];
const fanAirflowMaterial=new THREE.MeshBasicMaterial({color:0x9360e8,toneMapped:false});
const fanAirflowTrail=new THREE.MeshBasicMaterial({color:0x9360e8,transparent:true,opacity:.55,depthWrite:false,toneMapped:false});
// The intake turns around the inner baffle above the lower side grille.
// The exhaust passes through a real staggered punch in each roof field.
const lowerSlotZ=sideVentBanks.base.centerZ,roofPunchX=roofVentCenterX+4.4;
for(const [color,routes] of [
 [0x25bfd1,[-1,1].map(side=>[[side*325,18,lowerSlotZ],[side*296,18,lowerSlotZ],[side*296,34.5,lowerSlotZ],
  [side*255,34.5,lowerSlotZ],[side*255,361,lowerSlotZ]])],
 [0xffb260,[-1,1].map(side=>[[side*255,361,lowerSlotZ],[side*255,875,lowerSlotZ],
  [side*roofPunchX,884,roofVentCenterZ],[side*roofPunchX,926,roofVentCenterZ]])]
]){
 const material=new THREE.MeshBasicMaterial({color,toneMapped:false});
 const trail=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.42,depthWrite:false,toneMapped:false});
 for(const coordinates of routes){
  const points=coordinates.map(point=>new THREE.Vector3(...point));
  const route=new THREE.CurvePath();
  points.slice(1).forEach((point,i)=>route.add(new THREE.LineCurve3(points[i],point)));
  for(const segment of route.curves){
   airflowPaths.add(new THREE.Mesh(new THREE.TubeGeometry(segment,1,.9,6,false),trail));
  }
  for(let i=0;i<3;i++){
   const arrow=new THREE.Mesh(airflowArrowGeometry,material);
   airflowPaths.add(arrow);
   airflowArrows.push({arrow,route,offset:i/3,apertureRoute:true});
  }
 }
}
const stillAirflow=window.matchMedia('(prefers-reduced-motion: reduce)');
function updateAirflowPaths(now){
 if(!airflowPaths.visible)return;
 for(const arrows of [airflowArrows,fanAirflowArrows]){
  for(const {arrow,route,offset,apertureRoute} of arrows){
   const t=(offset+(stillAirflow.matches?.11:now*.000115))%1;
   arrow.position.copy(route.getPoint(t));
   arrow.quaternion.setFromUnitVectors(vertical,route.getTangent(t));
   if(apertureRoute)arrow.scale.setScalar(arrow.position.y<49||arrow.position.y>893?.20:1);
  }
 }
}
function rebuildFanAirflow(){
 for(const part of fanAirflowPaths.children)if(part.geometry!==airflowArrowGeometry)part.geometry.dispose();
 fanAirflowPaths.clear();
 fanAirflowArrows.length=0;
 if(!airflowPaths.visible)return;
 const blockers=installedObstacles();
 for(const device of data){
  if(device.visible===false||!equipmentPowerOn(device.id))continue;
  for(const opening of coolingOpenings(device)){
   if(!opening.fan)continue;
   const center=installedCoolingCenter(device,opening);
   const {gap}=coolingFit(device,opening,blockers,center);
   const length=Math.min(48,gap-7);
   if(length<15)continue;
   const start=new THREE.Vector3(center.x,center.y,center.z);
   start[opening.axis]+=opening.sign*6;
   const end=start.clone();
   end[opening.axis]+=opening.sign*(length-6);
   const route=new THREE.LineCurve3(start,end);
   fanAirflowPaths.add(new THREE.Mesh(new THREE.TubeGeometry(route,1,.9,6,false),fanAirflowTrail));
   const arrow=new THREE.Mesh(airflowArrowGeometry,fanAirflowMaterial);
   fanAirflowPaths.add(arrow);
   fanAirflowArrows.push({arrow,route,offset:fanAirflowArrows.length*.19});
  }
 }
}

// The outline and the clearance probe share the same aperture footprint.
const coolingPlaneAxes={x:['z','y'],y:['x','z'],z:['x','y']};
function coolingOpenings(d){
 const openings=[];
 const add=(label,axis,sign,x,y,z,width,height,shape='rect',fan=false)=>
  openings.push({label,axis,sign,center:{x,y,z},width,height,shape,fan});
 if(d.id.startsWith('dahua')){
  poeFanCenters.forEach((z,index)=>add(`Вентилятор справа №${index+1}`,'x',1,d.width/2,0,z,36,36,'ellipse',true));
  add('Левые прорези','x',-1,-d.width/2,2,-d.depth/2-2,144,23);
 }else if(d.id==='gigabit'){
  for(const side of [-1,1])add(side<0?'Левая решётка':'Правая решётка','x',side,side*d.width/2,0,-85,38,33);
  add('Задняя решётка','z',-1,62,.66,-d.depth,44.3,25.1);
 }else if(d.id==='nvr16'||d.id==='nvr32'){
  const isQ2=d.id==='nvr16',offset=isQ2?0:nvr32FrontOffset;
  for(const side of [-1,1])nvrSideVentRanges(isQ2,side).forEach(([start,end],index)=>{
   add(`${side<0?'Левые':'Правые'} прорези ${index+1}`,'x',side,side*d.width/2,0,(start+end)/2+offset,end-start,17);
  });
  add('Круглая решётка слева','x',-1,-d.width/2,0,(isQ2?-250:-317)+offset,isQ2?34:50,isQ2?34:50,'ellipse');
  if(isQ2)add('Задний вентилятор','z',-1,q2RearFan.x,0,-d.depth-q2RearFan.plateOutset,
   q2RearFan.guardDiameter,q2RearFan.guardDiameter,'ellipse',true);
  else{
   add('Задняя решётка','z',-1,m4RearVent.x,0,-d.depth-m4RearVent.outset+offset,m4RearVent.width,m4RearVent.height);
   add('Прорези на крышке','y',1,0,d.height/2,-105+offset,298,32.2);
  }
 }else if(d.id==='ups'){
  add('Передняя перфорация','z',1,-116.5,0,3,117,60);
  add('Задняя перфорация','z',-1,-118,0,-d.depth-1.5,120,63);
 }
 return openings;
}
function installedCoolingCenter(d,opening){
 const center={...opening.center};
 const installed=equipmentEnvelope(d);
 center.y+=(installed.minY+installed.maxY)/2;
 center.z+=equipmentMountZ;
 return center;
}
function coolingObstacleGap({axis,sign,width,height},center,bounds){
 const [u,v]=coolingPlaneAxes[axis];
 const cap=key=>key.toUpperCase();
 if(bounds['max'+cap(u)]<=center[u]-width/2||bounds['min'+cap(u)]>=center[u]+width/2
  ||bounds['max'+cap(v)]<=center[v]-height/2||bounds['min'+cap(v)]>=center[v]+height/2)return null;
 const near=bounds[(sign>0?'min':'max')+cap(axis)],far=bounds[(sign>0?'max':'min')+cap(axis)];
 return sign*(far-center[axis])>1e-6?Math.max(0,sign*(near-center[axis])):null;
}
function coolingFit(d,opening,blockers,center=installedCoolingCenter(d,opening)){
 const {axis,sign}=opening;
 const sideWall=sign<0?'Левая боковина':'Правая боковина';
 const shell=axis==='x'?[sideWall,sign*rack.userData.sidePanelInnerX]
  :axis==='y'?['Крыша',rack.userData.roofInnerY]
  :sign<0?['Задняя стенка',rack.userData.rearPanelInnerZ]:['Закрытая дверь',rack.userData.closedDoorBackZ];
 let result={name:shell[0],gap:Math.max(0,sign*(shell[1]-center[axis]))};
 for(const {name,bounds,deviceId} of blockers){
  if(deviceId===d.id)continue;
  const gap=coolingObstacleGap(opening,center,bounds);
  if(gap!==null&&gap<result.gap)result={name,gap};
 }
 const [u,v]=coolingPlaneAxes[axis];
 const footprint={
  min:{x:center[u]-opening.width/2,y:center[v]-opening.height/2},
  max:{x:center[u]+opening.width/2,y:center[v]+opening.height/2}
 };
 for(const {name,mesh,matrix,bounds} of powerCoolingParts){
  const broadGap=coolingObstacleGap(opening,center,bounds);
  if(broadGap===null||broadGap>=result.gap)continue;
  const closest=depthInFootprint(mesh,matrix,footprint,-sign,center[axis],axis,sign);
  if(closest===null)continue;
  const gap=Math.max(0,sign*(closest-center[axis]));
  if(gap<result.gap)result={name,gap};
 }
 return result;
}
function installedMeshBounds(part){
 const {min,max}=new THREE.Box3().setFromObject(part);
 return {minX:min.x,maxX:max.x,minY:min.y-DISPLAY_LIFT,maxY:max.y-DISPLAY_LIFT,minZ:min.z,maxZ:max.z};
}
function installedObstacles(d){
 const blockers=data.filter(other=>other!==d).map(other=>({deviceId:other.id,name:other.short,bounds:equipmentEnvelope(other)}));
 blockers.push({name:'Задний PDU',bounds:internalPDU.userData.serviceBounds});
 for(const group of [rack.userData.mountingProfiles,equipmentSupports]){
  group.traverse(part=>{
   if(!part.isMesh)return;
   const bounds=installedMeshBounds(part);
   blockers.push({name:group===equipmentSupports?'Монтажная опора':'Монтажный профиль',bounds});
  });
 }
 return blockers;
}
function routerCoolingImpact(box){
 const changes=[];
 let blockers;
 for(const device of data)for(const opening of coolingOpenings(device)){
  const center=installedCoolingCenter(device,opening);
  const after=coolingObstacleGap(opening,center,box);
  if(after===null)continue;
  blockers??=installedObstacles();
  const {gap:before}=coolingFit(device,opening,blockers,center);
  if(before-after>.01)changes.push({device,opening,center,before,after});
 }
 return changes.sort((a,b)=>a.after-b.after||b.before-a.before);
}
function installedCoolingClearances(device){
 const openings=coolingOpenings(device);
 if(!openings.length)return [];
 const blockers=installedObstacles(device);
 return openings.map(opening=>({
  opening:opening.label,fan:opening.fan,...coolingFit(device,opening,blockers)
 }));
}
function coolingClearanceMarkup(d){
 const clearances=installedCoolingClearances(d);
 if(!clearances.length)return '';
 const rows=clearances.map(({opening,name,gap})=>{
  return `<div class="prop"><span>${opening}</span><b>${format(gap,2)} мм · ${name}</b></div>`;
 }).join('');
 return `<details class="rear-cable-fit"><summary>Зазоры у вентиляции</summary>${rows}
  <p class="hint">Кратчайший зазор по нормали в пределах прямоугольной проекции решётки, при закрытом шкафе. Учитываются установленные силовые кабели и держатели. Расчёт проверяет геометрию проёма, без моделирования воздушного потока.</p></details>`;
}
function addCoolingOutline(device,{axis,sign,center,width,height,shape,fan}){
 const outline=shape==='ellipse'
  ?Array.from({length:48},(_,i)=>[Math.cos(i*Math.PI/24),Math.sin(i*Math.PI/24)])
  :[[-1,-1],[1,-1],[1,1],[-1,1]];
 const [horizontal,vertical]=coolingPlaneAxes[axis];
 const points=outline.map(([u,v])=>{
  const point=new THREE.Vector3();
  point[horizontal]=u*width/2;
  point[vertical]=v*height/2;
  return point;
 });
 const geometry=new THREE.BufferGeometry().setFromPoints(points);
 const material=fan?(equipmentPowerOn(device.userData.id)?fanOutlineMaterial:fanOffOutlineMaterial):coolingOutlineMaterial;
 const marker=new THREE.LineLoop(geometry,material);
 marker.position.copy(device.position).add(new THREE.Vector3(center.x,center.y,center.z));
 marker.position[axis]+=.8*sign;
 marker.userData.device=device;
 marker.userData.fan=fan;
 coolingOverlay.add(marker);
}
const coolingOutlineMaterial=new THREE.LineBasicMaterial({color:0x39d3e7,toneMapped:false});
const fanOutlineMaterial=new THREE.LineBasicMaterial({color:0x9360e8,toneMapped:false});
const fanOffOutlineMaterial=new THREE.LineBasicMaterial({color:0x868397,toneMapped:false});
function syncCoolingInspection(){
 let showVents=false,showFans=false;
 for(const marker of coolingOverlay.children){
  const inspected=marker.userData.device===deviceInspection?.object;
  if(inspected)marker.layers.enable(deviceInspectionLayer);
  else marker.layers.disable(deviceInspectionLayer);
  if(!deviceInspection||inspected){
   showVents||=!marker.userData.fan;
   showFans||=marker.userData.fan;
  }
 }
 document.querySelector('#cooling-legend').hidden=!showVents;
 document.querySelector('#fan-legend').hidden=!showFans;
 document.querySelector('#airflow-legend').hidden=!airflowPaths.visible||!!deviceInspection;
}
function updateCoolingOverlay(){
 for(const marker of coolingOverlay.children)marker.geometry.dispose();
 coolingOverlay.clear();
 airflowPaths.visible=airflow&&!emptyCabinetView&&!exploded;
 rebuildFanAirflow();
 if(airflow&&!emptyCabinetView){
  for(const d of data){
   const device=deviceMeshes.get(d.id);
   if(!device?.visible)continue;
   for(const opening of coolingOpenings(d))addCoolingOutline(device,opening);
  }
 }
 syncCoolingInspection();
}
function fitCamera(){
 const aspect=Math.max(.01,sceneEl.clientWidth/Math.max(1,sceneEl.clientHeight));
 if(camera.isOrthographicCamera){
  const viewHeight=Math.max(activeView==='looms'?1150:990,700/aspect),halfH=viewHeight/2,halfW=halfH*aspect;
  camera.left=-halfW;camera.right=halfW;camera.top=halfH;camera.bottom=-halfH;
  if(focusFraming){
   const fittedZoom=Math.min(ORTHO_MAX_ZOOM,2*halfW/focusFraming.width,viewHeight/focusFraming.height);
   const zoomRatio=focusFraming.fit?camera.zoom/focusFraming.fit:1;
   camera.zoom=THREE.MathUtils.clamp(fittedZoom*zoomRatio,ORTHO_MIN_ZOOM,ORTHO_MAX_ZOOM);
   focusFraming.fit=fittedZoom;
  }
 }else{
  camera.aspect=aspect;
  if(focusFraming){
   const verticalFov=THREE.MathUtils.degToRad(camera.fov),horizontalFov=2*Math.atan(Math.tan(verticalFov/2)*aspect);
   const distance=THREE.MathUtils.clamp(focusFraming.radius/Math.sin(Math.min(verticalFov,horizontalFov)/2)*1.12,ORBIT_MIN_DISTANCE,ORBIT_MAX_DISTANCE);
   const offset=camera.position.clone().sub(controls.target);
   const distanceRatio=focusFraming.fit?offset.length()/focusFraming.fit:1;
   const targetDistance=THREE.MathUtils.clamp(distance*distanceRatio,ORBIT_MIN_DISTANCE,ORBIT_MAX_DISTANCE);
   camera.position.copy(controls.target).add(offset.setLength(targetDistance));
   focusFraming.fit=distance;
  }
 }
 camera.updateProjectionMatrix();
}
const deviceInspectionLayer=2;
const inspectionDirections={iso:[.65,.72,1],front:[0,0,1],rear:[0,0,-1],side:[1,0,0],'side-left':[-1,0,0],top:[0,1,0],bottom:[0,-1,0]};
const cabinetViewLabels={front:'ФРОНТ',side:'ПРАВО','side-left':'ЛЕВО',top:'СВЕРХУ',bottom:'СНИЗУ',rear:'СЗАДИ',looms:'ВХОДЯЩИЕ КОСЫ · 1,5 М СНАРУЖИ',roof:'УЗЕЛ КРЫШИ',hinge:'ВЕРХНИЙ ШТИФТ ДВЕРИ',pdu:'ЗАДНИЙ PDU · U3'};
const cabinetPerspectiveViews=new Set(['iso','roof','hinge']);
const deviceInspectionButton=document.querySelector('#device-inspection-toggle');
let deviceInspection=null;
const upsHandleOpenAngle=THREE.MathUtils.degToRad(-72);
function foldUpsHandles(){
 for(const hinge of deviceMeshes.get('ups')?.userData.upsHandles??[])hinge.rotation.x=0;
}
function syncUpsHandleButton(){
 const button=document.querySelector('#ups-handles-toggle');
 if(!button)return;
 const ups=deviceMeshes.get('ups');
 const opened=ups.userData.upsHandles.some(hinge=>hinge.rotation.x!==0);
 button.disabled=deviceInspection?.object!==ups;
 button.setAttribute('aria-pressed',String(opened));
 button.textContent=opened?'Сложить ручки ИБП':'Разложить ручки ИБП';
}
for(const light of scene.children.filter(node=>node.isLight))light.layers.enable(deviceInspectionLayer);
function showViewLabel(view){
 cabinetViewButtons.forEach((button,index)=>{
  const target=button.dataset.view;
  button.classList.toggle('active',target===view);
  button.disabled=deviceInspection?!Object.hasOwn(inspectionDirections,target):target==='pdu'&&emptyCabinetView;
  compactViewSelect.options[index].disabled=button.disabled;
 });
 compactViewSelect.value=view;
 const label=view==='rear'&&rearPanelHidden&&!deviceInspection?'ОСМОТР СЗАДИ':cabinetViewLabels[view];
 document.querySelector('#orientation-label').textContent=deviceInspection
  ?`ОСМОТР УСТРОЙСТВА · ${label||'3D'}`
  :view==='iso'?'ОРБИТАЛЬНАЯ КАМЕРА':`${cabinetPerspectiveViews.has(view)?'ПЕРСПЕКТИВА':'ОРТОГРАФИЯ'} · ${label}`;
}
function fitDeviceInspection(){
 if(!deviceInspection)return;
 const {camera:preview,span}=deviceInspection;
 const aspect=Math.max(1,sceneEl.clientWidth)/Math.max(1,sceneEl.clientHeight);
 const halfHeight=Math.max(span.y,span.x/aspect)*.57;
 Object.assign(preview,{left:-halfHeight*aspect,right:halfHeight*aspect,top:halfHeight,bottom:-halfHeight});
 preview.updateProjectionMatrix();
}
function setDeviceInspectionView(view){
 if(!Object.hasOwn(inspectionDirections,view))return;
 const inspect=deviceInspection,{camera:preview,object}=inspect;
 object.updateWorldMatrix(true,true);
 const bounds=new THREE.Box3().setFromObject(object);
 const center=bounds.getCenter(new THREE.Vector3());
 const radius=bounds.getBoundingSphere(new THREE.Sphere()).radius;
 const size=bounds.getSize(new THREE.Vector3());
 const direction=inspectionDirections[view];
 // Orthographic presets use the projected enclosure dimensions.
 inspect.span=view==='iso'?new THREE.Vector2(2*radius,2*radius)
  :new THREE.Vector2(direction[0]?size.z:size.x,direction[1]?size.z:size.y);
 inspect.view=view;
 inspect.controls?.dispose();
 preview.up.set(0,1,0);
 if(view==='top'||view==='bottom')preview.up.set(0,0,view==='top'?-1:1);
 preview.position.copy(center).add(new THREE.Vector3(...direction).setLength(radius*2.6));
 preview.zoom=1;
 const orbit=new OrbitControls(preview,renderer.domElement);
 inspect.controls=orbit;
 orbit.target.copy(center);
 orbit.minZoom=.5;orbit.maxZoom=16;
 orbit.update();orbit.enableDamping=true;
 fitDeviceInspection();
 showViewLabel(view);
}
function syncDeviceInspection(){
 const object=deviceMeshes.get(selected);
  const available=!!object?.visible&&!emptyCabinetView;
 deviceInspectionButton.disabled=!available;
 if(!deviceInspection){syncUpsHandleButton();return;}
 if(!available){closeDeviceInspection();return;}
 if(deviceInspection.object!==object){
  foldUpsHandles();
  deviceInspection.object.traverse(part=>part.layers.disable(deviceInspectionLayer));
  object.traverse(part=>part.layers.enable(deviceInspectionLayer));
  deviceInspection.object=object;
  setDeviceInspectionView(deviceInspection.view);
 }else{
  // Exploded view and U-position changes can move the original device.
  const delta=object.position.clone().sub(deviceInspection.position);
  deviceInspection.camera.position.add(delta);
  deviceInspection.controls.target.add(delta);
 }
 deviceInspection.position.copy(object.position);
 showViewLabel(deviceInspection.view);
 syncUpsHandleButton();
}
function closeDeviceInspection(){
 if(!deviceInspection)return;
 deviceInspection.object.traverse(part=>part.layers.disable(deviceInspectionLayer));
 deviceInspection.controls.dispose();
 deviceInspection=null;
 foldUpsHandles();
 syncUpsHandleButton();
 controls.enabled=true;
 document.body.classList.remove('device-inspection');
 deviceInspectionButton.setAttribute('aria-pressed','false');
 deviceInspectionButton.textContent='Осмотреть отдельно';
 showViewLabel(activeView);
 syncCoolingInspection();
}
deviceInspectionButton.onclick=()=>{
 if(deviceInspection){closeDeviceInspection();return;}
 if(cableInspection)setCableInspection(null);
 closeRouterPreview();
 closeRearFitPreview();
 const object=deviceMeshes.get(selected);
 const preview=new THREE.OrthographicCamera(-1,1,1,-1,.5,3000);
 preview.layers.set(deviceInspectionLayer);
 deviceInspection={object,camera:preview,position:object.position.clone()};
 object.traverse(part=>part.layers.enable(deviceInspectionLayer));
 controls.enabled=false;
 document.body.classList.add('device-inspection');
 deviceInspectionButton.setAttribute('aria-pressed','true');
 deviceInspectionButton.textContent='Вернуться к шкафу';
 setDeviceInspectionView('iso');
 syncUpsHandleButton();
 syncCoolingInspection();
};
const inspectionTools=document.querySelector('#inspection-tools');
const inspectionPrev=document.querySelector('#inspection-prev');
const inspectionNext=document.querySelector('#inspection-next');
const inspectionAmount=document.querySelector('#inspection-amount');
const inspectionAmountLabel=document.querySelector('#inspection-amount-label');
const inspectionReturn=document.querySelector('#inspection-return');
const inspectionCover=document.querySelector('#inspection-cover');
function renderedCoverRemoved(id){
 return rackInspection?.covers.get(id)??(id==='din'?dinCoverRemoved:removedOrganizerCovers[id]);
}
function toggleInspectionCover(id){
 rackInspection.covers.set(id,!renderedCoverRemoved(id));
 applyOptions();
}
const inspectionNote=document.querySelector('#inspection-note');
const pullButton=document.querySelector('#inspect-pull');
const isolateButton=document.querySelector('#inspect-isolate');
const allButton=document.querySelector('#inspect-all');
function rackCameraState(){
 return {view:activeView,position:camera.position.toArray(),target:controls.target.toArray(),
  zoom:camera.zoom,framing:focusFraming?{...focusFraming}:null};
}
function inspectableRackDevices(){
 return data.filter(device=>installedDeviceVisible(device.id)).sort((a,b)=>b.u-a.u);
}
function syncInspectionTools(){
 const available=!emptyCabinetView&&!doorRemovalMotion&&inspectableRackDevices().length>0;
 pullButton.disabled=!available||!installedDeviceVisible(selected);
 isolateButton.disabled=pullButton.disabled;
 allButton.disabled=!available;
 const state=rackInspection;
 inspectionTools.hidden=!state;
 document.body.classList.toggle('rack-inspecting',Boolean(state));
 if(!state)return;
 const all=state.mode==='all',rear=state.mode==='rear';
 const movable=state.mode==='pull'||all;
 const order=inspectableRackDevices();
 const index=order.findIndex(device=>device.id===selected);
 inspectionPrev.hidden=inspectionNext.hidden=all||rear;
 inspectionPrev.disabled=index<=0||state.closing;
 inspectionNext.disabled=index===order.length-1||state.closing;
 inspectionAmount.hidden=inspectionAmountLabel.hidden=!movable;
 const coverAvailable=!all&&!rear&&(selected==='din'||organizerIds.includes(selected));
 inspectionCover.hidden=!coverAvailable;
 inspectionCover.disabled=state.closing;
 if(coverAvailable){
  const removed=renderedCoverRemoved(selected);
  inspectionCover.textContent=removed?'Вернуть крышку':'Снять крышку';
  inspectionCover.setAttribute('aria-pressed',String(removed));
 }
 inspectionAmount.disabled=inspectionReturn.disabled=state.closing;
 inspectionAmount.value=String(Math.round(state.target*100));
 inspectionAmountLabel.textContent=all?'Разборка':'Выдвижение';
 inspectionAmount.setAttribute('aria-valuetext',inspectionAmount.value+' %');
 inspectionNote.textContent=rear?'Задний PDU · осмотр розеток на месте':all?'Разборка 18U · кабели скрыты для обзора':
  movable?'Виртуальное выдвижение · связанные трассы скрыты для обзора':'Отдельный осмотр · ракурсы над сценой';
}
function poseRackInspection(follow=false){
 const state=rackInspection;
 const amount=state?.amount??0;
 const moving=state?.mode==='pull'||exploded;
 for(const device of data){
  const object=deviceMeshes.get(device.id);
  if(!object)continue;
  const move=moving&&(exploded||device.id===selected);
  const lift=exploded?THREE.MathUtils.smoothstep(amount,.47,1):0;
  const pull=exploded?THREE.MathUtils.smoothstep(amount,0,.53):amount;
  const mount=object.userData.mountPosition;
  const z=mount.z+(move?(exploded?485:device.depth+65)*pull:0);
  if(follow&&move&&!exploded){
   const change=z-object.position.z;
   camera.position.z+=change;
   controls.target.z+=change;
  }
  object.position.set(mount.x,mount.y+(move?(mount.y-450)*.72*lift:0),z);
  if(move||state){
   object.traverse(part=>{
    if(part.userData.rackFastener)part.visible=rackFastenersLayer.checked&&!(move&&amount>.001);
   });
  }
 }
}
function updateRackInspection(now){
 const state=rackInspection;
 if(!state||!(state.mode==='pull'||exploded))return;
 if(!doorRemoved&&(doorMotion||doorRemovalMotion))return;
 const delta=Math.min(50,Math.max(0,now-state.tick));
 state.tick=now;
 if(state.amount===state.target)return;
 const distance=state.target-state.amount;
 state.amount=reducedCabinetMotion.matches?state.target:state.amount+Math.sign(distance)*Math.min(Math.abs(distance),delta/560);
 poseRackInspection(true);
 if(state.closing&&state.amount===0)finishRackInspection();
}
function startRackInspection(mode){
 if(emptyCabinetView||doorRemovalMotion)return;
 if(rackInspection)finishRackInspection(false);
 if(mode!=='rear'&&!installedDeviceVisible(selected))return;
 closeRouterPreview();
 closeRearFitPreview();
 closeDeviceInspection();
 if(cableInspection)setCableInspection(null);
 rackInspection={mode,original:{camera:rackCameraState(),sidebar:sidebarCollapsed},
  amount:0,target:mode==='pull'?.72:mode==='all'?1:0,tick:performance.now(),closing:false,covers:new Map()};
 exploded=mode==='all';
 if(exploded){scene.fog.near=3750;scene.fog.far=6200;}
 inspectionMenu.open=false;
 setSidebarCollapsed(true,false);
 if(mode==='isolate')deviceInspectionButton.click();
 else if(mode==='rear')setView('pdu');
 else{
  setView('iso');
  if(mode==='pull')focusSelected();
  else{
   const target=new THREE.Vector3(0,450+DISPLAY_LIFT,315);
   camera.position.add(target.clone().sub(controls.target));
   controls.target.copy(target);
   focusFraming={radius:810};
   fitCamera();
   controls.update();
  }
  setDoorOpening(180,true);
 }
 applyOptions();
 syncCabinetControlLabels();
 inspectionReturn.focus({preventScroll:true});
}
function endRackInspection(){
 if(!rackInspection||rackInspection.closing)return;
 if(reducedCabinetMotion.matches||!rackInspection.amount){finishRackInspection();return;}
 rackInspection.target=0;
 rackInspection.closing=true;
 syncInspectionTools();
}
function finishRackInspection(restoreFocus=true){
 if(!rackInspection)return;
 const {original}=rackInspection;
 rackInspection=null;
 exploded=false;
 scene.fog.near=1800;scene.fog.far=3600;
 closeDeviceInspection();
 setSidebarCollapsed(sidebarBeforeFullscreen===null?original.sidebar:true,false);
 setView(original.camera.view);
 const {position,target,zoom,framing}=original.camera;
 camera.position.fromArray(position);
 controls.target.fromArray(target);
 camera.zoom=zoom;
 focusFraming=framing;
 camera.updateProjectionMatrix();
 controls.update();
 setDoorOpening(doorOpeningDegrees,true);
 applyOptions();
 syncCabinetControlLabels();
 if(restoreFocus)inspectionSummary.focus({preventScroll:true});
}
for(const [button,mode] of [[pullButton,'pull'],[isolateButton,'isolate'],[allButton,'all']]){
 button.onclick=()=>startRackInspection(mode);
}
inspectionReturn.onclick=endRackInspection;
inspectionCover.onclick=()=>toggleInspectionCover(selected);
inspectionAmount.oninput=()=>{
 if(!rackInspection)return;
 rackInspection.target=inspectionAmount.valueAsNumber/100;
 inspectionAmount.setAttribute('aria-valuetext',inspectionAmount.value+' %');
};
for(const [button,step] of [[inspectionPrev,-1],[inspectionNext,1]]){
 button.onclick=()=>{
  const order=inspectableRackDevices();
  const id=order[order.findIndex(device=>device.id===selected)+step]?.id;
  if(id)setSelected(id);
 };
}
const routerFitFields=document.querySelector('#router-fit');
const routerHost=document.querySelector('#router-host');
const routerFitView=document.querySelector('#router-fit-view');
for(const id of ['gigabit','dahua1','dahua2']){
 const device=data.find(item=>item.id===id);
 routerHost.add(new Option(device.short,id));
}
const routerVolumeGeometry=new THREE.BoxGeometry(1,1,1);
const routerVolumeMaterial=new THREE.MeshBasicMaterial({color:'#087d8a',transparent:true,opacity:.35,depthWrite:false});
const routerVolume=new THREE.Mesh(routerVolumeGeometry,routerVolumeMaterial);
const routerVolumeEdges=new THREE.LineSegments(new THREE.EdgesGeometry(routerVolumeGeometry),new THREE.LineBasicMaterial({color:'#087d8a'}));
routerVolume.add(routerVolumeEdges);
routerVolume.visible=false;
scene.add(routerVolume);
const routerReserve=new THREE.LineSegments(routerVolumeEdges.geometry,new THREE.LineBasicMaterial({color:'#d49235'}));
routerReserve.visible=false;
scene.add(routerReserve);
const routerVentMarkers=new THREE.Group();
scene.add(routerVentMarkers);
const routerVentMaterial=new THREE.LineBasicMaterial({color:'#bf327e',depthTest:false});
const routerCamera=new THREE.OrthographicCamera(-1,1,1,-1,.5,3500);
let routerPreviewOn=false;
function closeRouterPreview(){
 if(!routerPreviewOn)return;
 routerPreviewOn=false;
 routerVolume.visible=false;
 routerReserve.visible=false;
 routerVentMarkers.visible=false;
 controls.enabled=!deviceInspection&&!rearFitPreviewOn;
 syncInspectionShell();
 routerFitView.textContent='Посмотреть сзади';
 routerFitView.setAttribute('aria-pressed','false');
 updateCallouts();
}
function fitRouterCamera(){
 if(!routerPreviewOn)return;
 const aspect=Math.max(.01,sceneEl.clientWidth/Math.max(1,sceneEl.clientHeight));
 const halfHeight=Math.max(130,routerReserve.scale.length()*.65)/Math.min(1,aspect);
 Object.assign(routerCamera,{left:-halfHeight*aspect,right:halfHeight*aspect,top:halfHeight,bottom:-halfHeight});
 routerCamera.updateProjectionMatrix();
}
function showRouterVentMarkers(changes,box){
 for(const marker of [...routerVentMarkers.children]){
  marker.geometry.dispose();
  routerVentMarkers.remove(marker);
 }
 for(const {opening,center,after} of changes){
  const {axis,sign,width,height,shape}=opening;
  const [u,v]=coolingPlaneAxes[axis],origin=new THREE.Vector3(center.x,center.y+DISPLAY_LIFT,center.z);
  origin[axis]+=.6*sign;
  const outline=shape==='ellipse'
   ?Array.from({length:24},(_,i)=>[Math.cos(i*Math.PI/12),Math.sin(i*Math.PI/12)])
   :[[-1,-1],[1,-1],[1,1],[-1,1]];
  const points=outline.map(([x,y])=>{
   const point=origin.clone();point[u]+=x*width/2;point[v]+=y*height/2;return point;
  });
  const marker=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points),routerVentMaterial);
  marker.renderOrder=20;
  routerVentMarkers.add(marker);
  if(after<=1)continue;
  const start=origin.clone();
  for(const [planeAxis,span] of [[u,width],[v,height]]){
   const key=planeAxis.toUpperCase();
   const lo=Math.max(center[planeAxis]-span/2,box['min'+key]);
   const hi=Math.min(center[planeAxis]+span/2,box['max'+key]);
   start[planeAxis]=(lo+hi)/2+(planeAxis==='y'?DISPLAY_LIFT:0);
  }
  const end=start.clone();end[axis]=center[axis]+sign*after+(axis==='y'?DISPLAY_LIFT:0);
  const gapLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints([start,end]),routerVentMaterial);
  gapLine.renderOrder=20;
  routerVentMarkers.add(gapLine);
 }
 routerVentMarkers.visible=changes.length>0;
}
function renderRouterFit(){
 const host=data.find(device=>device.id===routerHost.value);
 const fields=['width','height','depth','front-gap','rear-gap','side-gap'].map(name=>document.querySelector('#router-'+name));
 const [width,height,depth,frontGap,rearGap,sideGap]=fields.map(field=>field.validity.valid?field.valueAsNumber:NaN);
 const valid=[width,height,depth,frontGap,rearGap,sideGap].every(Number.isFinite);
 const status=document.querySelector('#router-fit-result');
 const coolingStatus=document.querySelector('#router-cooling-result');
 const previewAvailable=valid&&!emptyCabinetView&&!exploded;
 if(!previewAvailable)closeRouterPreview();
 routerFitView.disabled=!previewAvailable;
 if(!valid){
  status.textContent='Введите габариты и запасы.';
  coolingStatus.textContent='';
  return;
 }
 const {box,reserved,wallGap,obstacles,reserveObstacles,hostClearance}=routerFit(host,{width,height,depth,frontGap,rearGap,sideGap});
 status.textContent=obstacles.length
  ?`Не помещается: ${obstacles.join(', ')}. Глубина за коммутатором до стенки ${format(hostClearance,1)} мм.`
  :reserveObstacles.length?`Корпус помещается за U${host.u}. Заданные запасы пересекаются с другими деталями: ${reserveObstacles.join(', ')}.`
  :`По габаритам помещается за U${host.u}. После заданного заднего запаса остаётся ${format(wallGap,1)} мм до стенки.`;
 const coolingChanges=routerCoolingImpact(box);
 coolingStatus.textContent=coolingChanges.length
  ?`Зазоры у вентиляции уменьшаются: ${coolingChanges.map(({device,opening,before,after})=>`${device.short}, ${opening.label.toLowerCase()} — с ${format(before,1)} до ${format(after,1)} мм`).join('; ')}.`
  :'Зазоры у смоделированных решёток сохраняются.';
 routerVolume.position.set(0,(box.minY+box.maxY)/2+DISPLAY_LIFT,(box.minZ+box.maxZ)/2);
 routerVolume.scale.set(width,height,depth);
 const color=obstacles.length?'#b64335':coolingChanges.length?'#bf327e':'#087d8a';
 routerVolumeMaterial.color.set(color);
 routerVolumeEdges.material.color.set(color);
 if(routerPreviewOn){
  showRouterVentMarkers(coolingChanges,box);
  routerVolume.visible=true;
  routerReserve.material.color.set(reserveObstacles.length?'#b64335':'#d49235');
  routerReserve.visible=frontGap+rearGap+sideGap>0;
  routerReserve.position.set(0,routerVolume.position.y,(reserved.minZ+reserved.maxZ)/2);
  routerReserve.scale.set(reserved.maxX-reserved.minX,height,reserved.maxZ-reserved.minZ);
  routerCamera.position.copy(routerReserve.position).add(new THREE.Vector3(-125,150,-720));
  routerCamera.lookAt(routerReserve.position);
  fitRouterCamera();
 }
}
routerFitFields.addEventListener('input',renderRouterFit);
routerFitView.onclick=()=>{
 if(routerPreviewOn){closeRouterPreview();return;}
 closeDeviceInspection();
 closeRearFitPreview();
 routerPreviewOn=true;
 controls.enabled=false;
 routerFitView.textContent='Скрыть габарит';
 routerFitView.setAttribute('aria-pressed','true');
 renderRouterFit();syncInspectionShell();updateCallouts();
};
const rearFitCamera=new THREE.OrthographicCamera(-1,1,1,-1,.5,2500);
const rearFitBox=new THREE.BoxGeometry(1,1,1);
const rearFitMaterial=new THREE.MeshBasicMaterial({transparent:true,opacity:.3,depthWrite:false});
const rearFitVolume=new THREE.Mesh(rearFitBox,rearFitMaterial);
rearFitVolume.name='Rear connector fit preview';
const rearFitEdges=new THREE.LineSegments(new THREE.EdgesGeometry(rearFitBox),new THREE.LineBasicMaterial());
rearFitVolume.add(rearFitEdges);
rearFitVolume.visible=false;
scene.add(rearFitVolume);
const rearFitObstacle=new THREE.LineSegments(rearFitEdges.geometry,new THREE.LineBasicMaterial({color:'#edac4a'}));
rearFitObstacle.name='Rear fit limiting obstacle';
rearFitObstacle.visible=false;
scene.add(rearFitObstacle);
function syncInspectionShell(){
 const preview=rearFitPreviewOn||routerPreviewOn;
 rack.userData.rearPanel.visible=!rearPanelHidden&&!preview&&rackInspection?.mode!=='rear'&&activeView!=='looms';
 rearInspectionLight.visible=rearPanelHidden||preview||activeView==='pdu'||activeView==='looms';
 document.querySelector('#rear-fit-return').hidden=!preview;
 if(preview)document.querySelector('#orientation-label').textContent=routerPreviewOn?'ПРИМЕРКА РОУТЕРА':'ПРИМЕРКА ШТЕКЕРА';
 else showViewLabel(deviceInspection?.view||activeView);
}
function syncRearFitView(){
 syncInspectionShell();
 appShell.classList.toggle('rear-fit-preview',rearFitPreviewOn);
 syncSidebarButton();
}
document.querySelector('#rear-fit-return').onclick=()=>{
 if(routerPreviewOn){closeRouterPreview();(routerFitView.getClientRects().length?routerFitView:sidebarToggle).focus({preventScroll:true});return;}
 closeRearFitPreview();
 const trigger=document.querySelector('#rear-fit-preview');
 (trigger?.getClientRects().length?trigger:sidebarToggle).focus({preventScroll:true});
};
function fitRearFitCamera(){
 if(!rearFitVolume.visible)return;
 const aspect=Math.max(.01,sceneEl.clientWidth/Math.max(1,sceneEl.clientHeight));
 const radius=rearFitVolume.scale.length()/2;
 const halfHeight=Math.max(95,radius+25)/Math.min(1,aspect);
 Object.assign(rearFitCamera,{left:-halfHeight*aspect,right:halfHeight*aspect,top:halfHeight,bottom:-halfHeight});
 rearFitCamera.updateProjectionMatrix();
}
function renderRearFitPreview({bounds,obstacleBounds},required,blocked){
 const x0=Math.max(-300,bounds.minX),x1=Math.min(300,bounds.maxX);
 const y0=Math.max(0,bounds.minY),y1=Math.min(rack.userData.roofInnerY,bounds.maxY);
 const length=Math.min(required,Math.max(40,bounds.minZ-rack.userData.rearPanelInnerZ+40));
 const target=rearFitVolume.position.set((x0+x1)/2,(y0+y1)/2+DISPLAY_LIFT,bounds.minZ-length/2);
 rearFitVolume.scale.set(x1-x0,y1-y0,length);
 rearFitVolume.visible=true;
 const color=blocked?'#bd4730':'#077d87';
 rearFitMaterial.color.set(color);
 rearFitEdges.material.color.set(color);
 rearFitObstacle.visible=Boolean(blocked&&obstacleBounds);
 if(rearFitObstacle.visible){
  const {minX,minY,minZ,maxX,maxY,maxZ}=obstacleBounds;
  rearFitObstacle.position.set((minX+maxX)/2,(minY+maxY)/2+DISPLAY_LIFT,(minZ+maxZ)/2);
  rearFitObstacle.scale.set(maxX-minX,maxY-minY,maxZ-minZ);
 }
 rearFitCamera.position.copy(target).add(new THREE.Vector3(-420,275,-720));
 rearFitCamera.lookAt(target);
 fitRearFitCamera();
}
function closeRearFitPreview(){
 if(!rearFitPreviewOn)return;
 rearFitPreviewOn=false;
 rearFitVolume.visible=false;
 rearFitObstacle.visible=false;
 controls.enabled=!deviceInspection;
 syncRearFitView();
 refreshRearCableFit?.();
 updateCallouts();
}
function visibleCamera(){
 return rearFitPreviewOn?rearFitCamera:routerPreviewOn?routerCamera:deviceInspection?.camera||camera;
}
rebuildEquipment();applyOptions();
function setView(view){
 closeRouterPreview();
 closeRearFitPreview();
 if(deviceInspection){setDeviceInspectionView(view);return;}
 const positions={iso:[980,1550+DISPLAY_LIFT,1700],front:[0,450+DISPLAY_LIFT,1550],side:[1550,450+DISPLAY_LIFT,0],'side-left':[-1550,450+DISPLAY_LIFT,0],top:[0,1900+DISPLAY_LIFT,0],bottom:[0,-1900+DISPLAY_LIFT,0],rear:[0,450+DISPLAY_LIFT,-1550],roof:[-680,1270+DISPLAY_LIFT,1000]};
 const pduView=view==='pdu';
 const loomView=view==='looms';
 document.body.classList.toggle('loom-view',loomView);
 const fullLoomMidY=(rack.userData.roofInnerY+1.5+exteriorLoomLengthMm)/2+DISPLAY_LIFT;
 positions.looms=[0,fullLoomMidY,-1650];
 const pduCenter=internalPDU.userData.serviceCenter;
 const doorHingeSign=doorHingeRight?1:-1;
 const door=rack.userData.door.userData;
 const hingeTarget=new THREE.Vector3(doorHingeSign*door.pivotX,door.upperPivotY+DISPLAY_LIFT-20,door.pivotZ+8);
 positions.hinge=hingeTarget.clone().add(new THREE.Vector3(-doorHingeSign*102,-40,139)).toArray();
 positions.pdu=[0,pduCenter[1]+43,120];
 camera=cabinetPerspectiveViews.has(view)?perspectiveCamera:orthographicCamera;
 // Recreate OrbitControls on a preset change so drag inertia from the previous
 // view cannot leave the camera aimed at the old side after its label changes.
 if(controls)controls.dispose();controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=ORBIT_MIN_DISTANCE;controls.maxDistance=ORBIT_MAX_DISTANCE;controls.minZoom=ORTHO_MIN_ZOOM;controls.maxZoom=ORTHO_MAX_ZOOM;

 activeView=view;rearInspectionLight.visible=rearPanelHidden||pduView;baseInspectionLight.visible=view==='bottom';camera.zoom=1;camera.position.set(...positions[view]);camera.up.set(0,1,0);if(view==='top')camera.up.set(0,0,-1);if(view==='bottom')camera.up.set(0,0,1);controls.target.set(0,450+DISPLAY_LIFT,0);if(view==='roof')controls.target.set(0,858+DISPLAY_LIFT,0);
 syncSideInspectionLights();
 if(pduView)controls.target.set(...pduCenter);
 if(loomView)controls.target.set(0,fullLoomMidY,0);
 if(view==='hinge')controls.target.copy(hingeTarget);
 camera.lookAt(controls.target);
 focusFraming=loomView?{width:980,height:2550}:pduView?{width:545,height:155}:view==='hinge'?{radius:66}:view==='roof'?{radius:430}:null;
 fitCamera();
 controls.update();controls.enableDamping=true;
 floor.visible=view!=='bottom';grid.visible=view!=='bottom';syncInspectionShell();
}
function focusSelected(){
 closeRouterPreview();
 closeRearFitPreview();
 if(emptyCabinetView)return;
 const object=deviceMeshes.get(selected);if(!object)return;object.updateWorldMatrix(true,true);
 const bounds=new THREE.Box3().setFromObject(object);
 const support=equipmentSupports.children.find(kit=>kit.userData.supports===selected);
 if(support&&['side','side-left'].includes(activeView)&&!exploded)bounds.expandByObject(support);
 const center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3()),direction=camera.position.clone().sub(controls.target).normalize();
 controls.target.copy(center);
 if(camera.isOrthographicCamera){
  camera.position.copy(center.clone().addScaledVector(direction,850));camera.lookAt(center);
  camera.updateMatrixWorld();
  const span=axis=>Math.abs(axis.x)*size.x+Math.abs(axis.y)*size.y+Math.abs(axis.z)*size.z;
  const horizontal=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0);
  const vertical=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1);
  focusFraming={width:(span(horizontal)+28)/.9,height:(span(vertical)+28)/.9};
 }else{
  camera.position.copy(center).add(direction);camera.lookAt(center);
  focusFraming={radius:size.length()/2};
 }
 fitCamera();
 controls.update();updateCallouts();
}
function resize(){
 if(webglLost)return;
 const w=sceneEl.clientWidth,h=sceneEl.clientHeight;
 renderer.setSize(w,h);fitCamera();fitDeviceInspection();fitRearFitCamera();fitRouterCamera();updateCallouts();
}
new ResizeObserver(resize).observe(sceneEl);resize();
const ray=new THREE.Raycaster(), pointer=new THREE.Vector2();
let canvasDown=null;
renderer.domElement.addEventListener('pointerdown',event=>{
 canvasDown=!rearFitPreviewOn&&!routerPreviewOn&&event.isPrimary&&event.button===0?[event.clientX,event.clientY]:null;
});
renderer.domElement.addEventListener('pointermove',event=>{
 if(canvasDown&&event.isPrimary&&Math.hypot(event.clientX-canvasDown[0],event.clientY-canvasDown[1])>4)canvasDown=null;
});
renderer.domElement.addEventListener('pointercancel',()=>{canvasDown=null});
renderer.domElement.addEventListener('click',event=>{
 const start=canvasDown;canvasDown=null;
 if(event.button!==0||!start)return;
 const rect=renderer.domElement.getBoundingClientRect();
 pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
 if(deviceInspection){
  ray.layers.set(deviceInspectionLayer);
  ray.setFromCamera(pointer,deviceInspection.camera);
  const hit=ray.intersectObject(deviceInspection.object,true).find(({object})=>{
   for(let part=object;part;part=part.parent)if(!part.visible)return false;
   return true;
  });
  ray.layers.set(0);
  const upsHandle=hit?.object.userData.upsHandle;
  if(upsHandle){
   upsHandle.rotation.x=upsHandle.rotation.x===0?upsHandleOpenAngle:0;
   syncUpsHandleButton();
   return;
  }
  const sfpCap=hit?.object.parent?.userData.sfpCap;
  if(sfpCap){toggleSfpCap(sfpCap);return;}
  if(hit?.object.userData.dinBreakerControl){toggleDinBreaker();return;}
  const powerButton=hit?.object.userData.nvrPowerButton;
  if(powerButton)toggleNvrPower(powerButton);
  if(hit?.object.userData.sg1016ModeControl)pressSg1016Mode();
  if(togglePoeDipControl(hit?.object.userData.poeDipControl))return;
  const cover=hit?.object.userData.organizerCoverDevice;
  if(cover)toggleOrganizerCover(cover);
  return;
 }
 ray.setFromCamera(pointer,camera);
 const shellHit=ray.intersectObject(cabinet,true).find(({object})=>{
  if(object.name==='glass'||object.userData.glassDetail)return false;
  for(let part=object;part;part=part.parent)if(!part.visible)return false;
  return true;
 });
 for(let part=shellHit?.object;part;part=part.parent){
  if(part.userData.releaseSide){
   const panel=part.parent;
   if(!sidePanelMotions.has(panel))toggleSidePanel(part.userData.releaseSide);
   return;
  }
  if(part.userData.opensDoor){if(!rackInspection)toggleDoorOpening();return;}
 }
 if(emptyCabinetView)return;
 const blocker=transparent?null:shellHit;
 const pickable=[...equipmentGroup.children,...Object.values(patchBundles)].filter(object=>object.visible);
 for(const hit of ray.intersectObjects(pickable,true)){
  if(blocker&&hit.distance>blocker.distance)break;
  let part=hit.object;
  while(part&&part.visible&&!part.userData.id)part=part.parent;
  if(part&&!part.visible)continue;
  if(exploded&&part?.userData.id){
   setSelected(part.userData.id);
   startRackInspection('isolate');
   return;
  }
  const sfpCap=hit.object.parent?.userData.sfpCap;
  if(sfpCap&&(doorRemoved||renderedDoorAngle()>0)){toggleSfpCap(sfpCap);return;}
  const cordPort=hit.object.userData.cordPort;
  if(cordPort&&inspectRackCord(cordPort.switchId,cordPort.port))return;
  const patchPort=hit.object.userData.cableInspectionPort;
  if(patchPort&&inspectRackCord(hit.object.parent.userData.switchId,patchPort))return;
  if(hit.object.userData.dinBreakerControl&&(doorRemoved||renderedDoorAngle()>0)){toggleDinBreaker();return;}
  if(hit.object.userData.nvrPowerButton){toggleNvrPower(hit.object.userData.nvrPowerButton);return;}
  if(hit.object.userData.sg1016ModeControl){pressSg1016Mode();return;}
  if(togglePoeDipControl(hit.object.userData.poeDipControl))return;
  const cover=hit.object.userData.organizerCoverDevice;
  if(cover===selected&&(doorRemoved||renderedDoorAngle()>0)&&!removedOrganizerCovers[cover]&&hit.object.parent.visible){
   toggleOrganizerCover(cover);return;
  }
  if(part?.visible && part.userData.id){setSelected(part.userData.id);break}
 }
});
function chooseCabinetView(view){
 if(view==='pdu'){startRackInspection('rear');return;}
 if(rackInspection&&['hinge','roof','looms'].includes(view))finishRackInspection();
 if(view==='hinge'&&!doorRemoved&&!doorRemovalMotion)setDoorOpening(90);
 setView(view);
}
cabinetViewButtons.forEach(b=>b.onclick=()=>chooseCabinetView(b.dataset.view));
compactViewSelect.onchange=()=>chooseCabinetView(compactViewSelect.value);
document.querySelector('#focus-btn').onclick=()=>{
 if(deviceInspection){setDeviceInspectionView(deviceInspection.view);return;}
 if(activeView==='rear'&&!rearPanelHidden){
  rearPanelHidden=true;
  syncCabinetControlLabels();
  applyOptions();
 }
 focusSelected();
};
document.querySelector('#glass').onchange=applyOptions;ledPower.onchange=ledColor.onchange=ledBrightness.oninput=ledDimStudio.onchange=()=>{
 syncLedSettings();
 exportRevision++;
 if(preparedGlb){
  preparedGlb=null;
  resetGlbButton();
 }
};document.querySelector('#transparent').onchange=e=>{transparent=e.target.checked;applyOptions()};document.querySelector('#air').onchange=e=>{airflow=e.target.checked;applyOptions()};document.querySelector('#labels').onchange=e=>{labelsOn=e.target.checked;applyOptions()};
rackProfilesLayer.onchange=applyOptions;
rackFastenersLayer.onchange=applyOptions;
incomingCableLayer.onchange=applyOptions;
powerCableLayer.onchange=()=>applyOptions();
document.querySelector('#service-cords').onchange=e=>{serviceCordsOn=e.target.checked;applyOptions()};
document.querySelector('#patch-cords').onchange=e=>{patchCordsOn=e.target.checked;applyOptions()};
document.querySelector('#yellow-cords').onchange=e=>{secondPatchCordsOn=e.target.checked;applyOptions()};
const networkLinkInputs={dahua1:document.querySelector('#network-link-1'),dahua2:document.querySelector('#network-link-2')};
for(const [id,input] of Object.entries(networkLinkInputs)){
 input.onchange=()=>{networkLinks[id]=input.checked;applyOptions();};
}
function loadNetworkLinks(links,disconnected){
 for(const [id,input] of Object.entries(networkLinkInputs))input.checked=networkLinks[id]=links?.[id]!==false;
 for(const [id,ports] of Object.entries(unpluggedPorts)){
  ports.clear();
  if(Array.isArray(disconnected?.[id])){
   for(const port of disconnected[id])if(Number.isInteger(port)&&port>=1&&port<=patchBundleSizes[id])ports.add(port);
  }
 }
}
document.querySelector('#patch-cord-color').onchange=e=>{patchCordColor=e.target.value;applyOptions()};
document.querySelector('#device-search').oninput=updateDeviceList;
document.querySelector('#door-remove-toggle').onclick=toggleDoorMount;
function toggleSidePanel(side){
 const panel=rack.userData.sidePanels.find(part=>part.userData.side===side);
 const wasRemoved=removedSidePanels[side];
 removedSidePanels[side]=!wasRemoved;
 sidePanelMotions.delete(panel);
 if(!reducedCabinetMotion.matches){
  const outward=panel.userData.outward;
  const from=panel.visible?panel.position.x:outward*42;
  panel.position.x=from;
  sidePanelMotions.set(panel,{start:performance.now(),from,to:wasRemoved?0:outward*42,
   fromPress:panel.userData.catchPress??0,removing:!wasRemoved});
 }
 syncCabinetControlLabels();
 applyOptions();
}
function updateSidePanelMotions(now){
 for(const [panel,motion] of sidePanelMotions){
  const t=THREE.MathUtils.clamp((now-motion.start)/420,0,1);
  const slide=THREE.MathUtils.clamp(motion.removing?(t-.25)/.75:t/.75,0,1);
  const eased=slide*slide*(3-2*slide);
  panel.position.x=THREE.MathUtils.lerp(motion.from,motion.to,eased);
  const pressed=motion.removing?Math.min(1,4*(1-t),THREE.MathUtils.lerp(motion.fromPress,1,t*4)):Math.min(1,4*(1-t));
  poseSidePanelCatches(panel,pressed);
  if(t===1){
   sidePanelMotions.delete(panel);
   settleSidePanel(panel);
  }
 }
}
function poseSidePanelCatches(panel,pressed){
 panel.userData.catchPress=pressed;
 for(const button of panel.userData.releaseButtons)button.position.z=-1.35*pressed;
 for(const {tongue,direction} of panel.userData.releaseTongues)tongue.position.x=-direction*6.2*pressed;
}
function settleSidePanel(panel){
 panel.position.x=0;
 poseSidePanelCatches(panel,0);
 panel.visible=!removedSidePanels[panel.userData.side];
}
for(const side of ['left','right'])document.querySelector('#side-'+side+'-toggle').onclick=()=>toggleSidePanel(side);
document.querySelector('#empty-cabinet-toggle').onclick=()=>{
 emptyCabinetView=!emptyCabinetView;
 if(emptyCabinetView&&activeView==='pdu')setView('iso');
 syncCabinetControlLabels();
 applyOptions();
};
document.querySelector('#door-toggle').onclick=toggleDoorOpening;
doorAngleInput.oninput=()=>{doorAngleValue.value=doorAngleInput.value+'°'};
doorAngleInput.onchange=()=>setDoorOpening(doorAngleInput.valueAsNumber);
document.querySelector('#door-side-toggle').onclick=()=>{doorHingeRight=!doorHingeRight;syncCabinetControlLabels();applyOptions();if(activeView==='hinge')setView('hinge')};
document.querySelector('#rear-toggle').onclick=()=>{rearPanelHidden=!rearPanelHidden;syncCabinetControlLabels();applyOptions()};document.querySelector('#rear-entry-toggle').onclick=e=>{rearEntryOpen=!rearEntryOpen;e.currentTarget.textContent=rearEntryOpen?'Закрыть вводы задней стенки':'Открыть вводы задней стенки';applyOptions();renderRackDepthResult();updateMetrics()};
document.querySelector('#roof-entry-toggle').onclick=e=>{roofEntryOpen=!roofEntryOpen;e.currentTarget.textContent=roofEntryOpen?'Закрыть ввод крыши':'Открыть ввод крыши';applyOptions()};document.querySelector('#base-entry-toggle').onclick=e=>{baseEntryOpen=!baseEntryOpen;e.currentTarget.textContent=baseEntryOpen?'Закрыть ввод основания':'Открыть ввод основания';applyOptions()};document.querySelector('#organizer-cover-toggle').onclick=()=>{
 const remove=!organizerIds.every(renderedCoverRemoved);
 for(const id of organizerIds){
  if(rackInspection)rackInspection.covers.set(id,remove);
  else removedOrganizerCovers[id]=remove;
 }
 if(!remove&&cableInspection)setCableInspection(null);
 applyOptions();
};
document.querySelector('#din-cover-toggle').onclick=()=>{if(rackInspection){toggleInspectionCover('din');return;}dinCoverRemoved=!dinCoverRemoved;syncCabinetControlLabels();applyOptions();};
document.querySelector('#position').onchange=updateMoveButton;
function applyRackMove(plan){
 if(rackInspection||emptyCabinetView||!plan?.positions)return false;
 for(const item of data)if(plan.positions.has(item.id))item.u=plan.positions.get(item.id);
 rebuildEquipment();
 applyOptions();
 return true;
}
document.querySelector('#move-btn').onclick=()=>{
 const device=data.find(d=>d.id===selected);
 const start=Number(document.querySelector('#position').value);
 const plan=device&&rackMoveAt(rackSection(device),start);
 applyRackMove(plan);
};
document.querySelector('#reset').onclick=()=>{finishRackInspection();closeRouterPreview();closeDeviceInspection();if(cableInspection)setCableInspection(null);doorMotion=null;doorRemovalMotion=null;emptyCabinetView=false;transparent=false;exploded=false;airflow=false;doorOpeningDegrees=0;doorRemoved=false;doorHingeRight=true;sidePanelMotions.clear();removedSidePanels.left=removedSidePanels.right=false;rearPanelHidden=false;rearEntryOpen=false;roofEntryOpen=true;baseEntryOpen=false;for(const id of organizerIds)removedOrganizerCovers[id]=false;dinCoverRemoved=false;data.forEach(d=>d.visible=true);patchCordColor='scheme';document.querySelector('#transparent').checked=false;document.querySelector('#air').checked=false;ledPower.checked=false;ledBrightness.value='70';ledColor.value='red';ledDimStudio.checked=true;syncCabinetControlLabels();document.querySelector('#rear-entry-toggle').textContent='Открыть вводы задней стенки';document.querySelector('#roof-entry-toggle').textContent='Закрыть ввод крыши';document.querySelector('#base-entry-toggle').textContent='Открыть ввод основания';document.querySelector('#labels').checked=true;labelsOn=true;rackProfilesLayer.checked=true;rackFastenersLayer.checked=true;patchCordsOn=true;secondPatchCordsOn=true;serviceCordsOn=true;incomingCableLayer.checked=true;powerCableLayer.checked=true;document.querySelector('#service-cords').checked=true;document.querySelector('#patch-cords').checked=true;document.querySelector('#yellow-cords').checked=true;loadNetworkLinks();loadPoeDipPositions();loadSfpCaps();dinAdapterInputs.forEach(input=>Object.assign(input,readDinAdapter()));dinAdapterPreview=false;mainsPresent=true;welrokReadyAt=0;dinBreakerOn=false;sg1016Power=true;sg1016Mode=sg1016DefaultMode;Object.assign(nvrPower,{nvr16:true,nvr32:true});Object.assign(poeSwitchPower,{dahua1:true,dahua2:true});if(nvr32FlangePreview){nvr32FlangePreview=false;rebuildEquipment()}else setSelected(selected);setView('iso');applyOptions();renderRackDepthResult()};
function mountingTypeFor(id){
 if(['patch1','patch2'].includes(id))return 'integral-chassis-slots-direct-to-rails';
 if(id.startsWith('org'))return 'formed-organizer-cheeks-with-rack-flanges';
 if(id.startsWith('ventBlank'))return 'integral-false-panel-flanges';
 if(id==='din')return 'integral-din-panel-flanges';
 if(['dahua1','dahua2','gigabit'].includes(id))return 'chassis-mounted-rack-ear-reconstruction';
 if(id==='nvr32')return 'manufacturer-side-mount-plates-with-three-screw-triangle';
 if(id==='fan')return 'temporary-placeholder-no-mounting-detail';
 if(['nvr16','ups'].includes(id))return 'device-finish-chassis-ears';
 return 'manufacturer-rack-mount';
}
function syncCabinetControlLabels(){
 document.querySelector('#empty-cabinet-toggle').textContent=emptyCabinetView?'Вернуть оборудование':'Показать пустой шкаф';
 const visibilityButton=document.querySelector('#door-remove-toggle');
 const doorControlsLocked=doorRemoved||!!doorRemovalMotion||!!rackInspection;
 visibilityButton.textContent=doorRemovalMotion?(doorRemoved?'Снимаю дверь…':'Устанавливаю дверь…'):(doorRemoved?'Вернуть дверь':'Убрать дверь');
 visibilityButton.disabled=!!doorRemovalMotion||!!rackInspection;
 document.querySelector('#door-toggle').disabled=doorControlsLocked;
 document.querySelector('#door-side-toggle').disabled=doorControlsLocked;
 document.querySelector('#door-toggle').textContent=doorOpeningDegrees>0?'Закрыть дверь':'Открыть дверь';
 doorAngleInput.disabled=doorControlsLocked;
 doorAngleInput.value=String(doorOpeningDegrees);
 doorAngleValue.value=String(doorOpeningDegrees)+'°';
 document.querySelector('#door-side-toggle').textContent=`Штифты ${doorHingeRight?'справа':'слева'}`;
 for(const [side,label] of [['left','левую'],['right','правую']]){
  document.querySelector('#side-'+side+'-toggle').textContent=(removedSidePanels[side]?'Вернуть':'Снять')+' '+label+' боковину';
 }
 document.querySelector('#rear-toggle').textContent=rearPanelHidden?'Показать заднюю стенку':'Скрыть заднюю стенку';
 document.querySelector('#rear-entry-toggle').textContent=rearEntryOpen?'Закрыть вводы задней стенки':'Открыть вводы задней стенки';
 document.querySelector('#roof-entry-toggle').textContent=roofEntryOpen?'Закрыть ввод крыши':'Открыть ввод крыши';
 document.querySelector('#base-entry-toggle').textContent=baseEntryOpen?'Закрыть ввод основания':'Открыть ввод основания';
 syncOrganizerCoverControls();
 document.querySelector('#din-cover-toggle').textContent=dinCoverRemoved?'Вернуть крышку DIN-панели':'Снять крышку DIN-панели';
}
function buildConfiguration(){
 const measuredDepthMm=readRackDepthInputs();
 const measuredDepthFit=estimateRackMountDepth(measuredDepthMm.frontToWallMm,measuredDepthMm.rearToWallMm);
 return {
  schema:'racklab-18u-v3',modelRevision,units:'mm',
  workspace:{sidebarCollapsed:sidebarBeforeFullscreen??rackInspection?.original.sidebar??sidebarCollapsed},
  camera:rackInspection?.original.camera??rackCameraState(),selection:selected,
  cabinet:{doorOpen:doorOpeningDegrees>0,doorAngleDeg:doorOpeningDegrees,doorRemoved,doorHingeRight,sidePanelsRemoved:removedSidePanels.left&&removedSidePanels.right,leftSidePanelRemoved:removedSidePanels.left,rightSidePanelRemoved:removedSidePanels.right,rearPanelHidden,rearCableEntriesOpen:rearEntryOpen,roofCableEntryOpen:roofEntryOpen,baseCableEntryOpen:baseEntryOpen,organizerCoversRemoved:organizerIds.every(id=>removedOrganizerCovers[id]),organizer1CoverRemoved:removedOrganizerCovers.org1,organizer2CoverRemoved:removedOrganizerCovers.org2,organizer3CoverRemoved:removedOrganizerCovers.org3,dinCoverRemoved},
  layers:{emptyCabinet:emptyCabinetView,glass:document.querySelector('#glass').checked,rackProfiles:rackProfilesLayer.checked,rackFasteners:rackFastenersLayer.checked,patchCords:patchCordsOn,yellowCords:secondPatchCordsOn,serviceCords:serviceCordsOn,incomingCables:incomingCableLayer.checked,powerCables:powerCableLayer.checked,transparent,exploded:false,airflow,labels:labelsOn},
  lighting:{ledEnabled:ledPower.checked,ledColor:ledColor.value,ledBrightness:ledBrightness.valueAsNumber,dimStudio:ledDimStudio.checked},
  nvrPower:{...nvrPower},
  powerDemo:{mainsPresent,dinBreakerOn,sg1016Power,sg1016Mode,poeSwitchPower:{...poeSwitchPower}},
  powerPlanning:{poeWattsPerPort:Object.fromEntries(poePlanning.flatMap(({id,input})=>
   validPoeWatts(input.valueAsNumber)?[[id,input.valueAsNumber]]:[])),
   dinAdapters:dinAdapterInputs.map(readDinAdapter)},
  rearCableFit:Object.fromEntries(rearCableFitInputs),
  network:{patchCordColor,incomingLines:incomingGroup.children.flatMap(bundle=>bundle.children.flatMap(item=>item.userData.incomingLine?[item.userData.incomingLine]:[])),serviceRoutes:serviceCordGroup.children.map(link=>link.userData.networkCord),removedSfpCaps:Object.fromEntries(Object.entries(removedSfpCaps).map(([id,ports])=>[id,[...ports].sort()])),poeDipPositions:Object.fromEntries(Object.entries(poeDipPositions).map(([id,switches])=>[id,{...switches}])),links:{...networkLinks},unpluggedPorts:Object.fromEntries(Object.entries(unpluggedPorts).map(([id,ports])=>[id,[...ports].sort((a,b)=>a-b)])),cordFit:Object.fromEntries(cordFitInputs),patchCordLengthOptionsMm,patchCordEstimate,trialInventory:cableInventory(),routes:[patchCableGroup,yellowCableGroup].flatMap(group=>
   group.children.filter(cord=>Number.isInteger(cord.userData.patchPort)).map(({userData:{cableInspectionPort,...route}})=>route))},
  mounting:{railCenterSpacingMm:rackHoleCenterSpacing,railOpeningWidthMm:rackOpeningWidth,eiaHolePitchMm:[15.875,15.875,12.7],nvr32FlangeVariant:nvr32FlangePreview?'clearance-preview':'stock',rackFastenerKit:teracomKit,rackWasherFit:rackWasherFit(),nvrInspection:nvrMountInspection,q2RackSpacing:q2RackSpacing(),frontDoorInspection:currentFrontDoorFit(),modelDepthMm:rackModelDepth,measuredDepthMm,measuredDepthFit},
  mass:massSummary(),
  equipment:data.map(device=>({
   id:device.id,u:device.u,visible:device.visible!==false,mounting:mountingTypeFor(device.id),rearServiceClearance:rearServiceClearance(device),
   bodySizeMm:getBodySizeMm(device),mountedSizeMm:mountedEquipmentSizeMm(device.id),massKg:device.mass,
   powerPlugFits:installedPowerPlugFits(device),
   coolingClearances:installedCoolingClearances(device),
  })),
  powerRoutes:powerCordGroup.children.map(cord=>cord.userData.powerCord),
  auxiliaryEquipment:[
   {id:'pdu8',mounted:true,outlets:8,bodySizeMm:internalPDU.userData.envelopeMm,mountedSizeMm:readSizeMm(new THREE.Box3().setFromObject(internalPDU)),rearClearance:pduRearClearance(),socketClearance:pduSocketFit(),location:'horizontal across the lower rear, directly above the UPS',mounting:'end brackets span between both lower rear vertical posts; exact PDU model not specified'},
   ...data.filter(d=>supportedEquipment.has(d.id)).map(d=>({id:`support-${d.id}`,supports:d.id,u:d.u,quantity:1,...supportKitFor(d),fit:inspectSupportFit(d)})),
  ]
 };
}
function readRackPlacement(equipment=[]){
 if(!Array.isArray(equipment))throw new RangeError('Список оборудования в JSON должен быть массивом.');
 const placement=new Map(data.map(({id})=>[id,{u:defaultRackUnits.get(id),visible:true}]));
 const listed=new Set();
 for(const entry of equipment){
  if(!entry||typeof entry.id!=='string')throw new RangeError('В списке оборудования есть запись без идентификатора.');
  const device=placement.get(entry.id);
  if(!device)continue;
  if(listed.has(entry.id))throw new RangeError('В JSON дважды указано одно устройство.');
  listed.add(entry.id);
  if(entry.u!==undefined){
   const u=typeof entry.u==='string'&&/^\d+$/.test(entry.u)?Number(entry.u):entry.u;
   if(!Number.isInteger(u))throw new RangeError('Позиция оборудования должна быть целым номером U.');
   device.u=u;
  }
  device.visible=entry.visible!==false;
 }
 const legacyStock=[...raisedPoeUnits].every(id=>listed.has(id)&&placement.get(id).u===defaultRackUnits.get(id)-1);
 if(!listed.has('org3')&&legacyStock){
  for(const id of raisedPoeUnits)placement.get(id).u=defaultRackUnits.get(id);
  const obsoleteBlank=equipment.find(entry=>entry?.id==='ventBlank');
  if(placement.get('gigabit').u===17&&Number(obsoleteBlank?.u)===10)placement.get('gigabit').u=10;
 }
 const issue=rackPlacementIssue(data.map(device=>({...device,...placement.get(device.id)})));
 if(issue)throw new RangeError(issue);
 return placement;
}
const configStatus=document.querySelector('#config-status');
let configStatusTimeout;
function showConfigStatus(message){
 clearTimeout(configStatusTimeout);
 configStatus.textContent=message;
 configStatus.hidden=!message;
 if(message)configStatusTimeout=setTimeout(()=>{configStatus.hidden=true;},8500);
}
document.querySelector('#save').onclick=()=>{
 try{
  const blob=new Blob([JSON.stringify(buildConfiguration(),null,2)],{type:'application/json'});
  download(blob,'rack-18u-configuration.json');
  showConfigStatus('Файл JSON подготовлен к скачиванию.');
 }catch(error){
  console.error('Configuration export failed',error);
  showConfigStatus('Не удалось сохранить конфигурацию JSON.');
 }
};
function readFocusFraming(value,orthographic){
 const positive=n=>Number.isFinite(n)&&n>0;
 if(!positive(value?.fit))return null;
 if(orthographic&&positive(value.width)&&positive(value.height))return {width:value.width,height:value.height,fit:value.fit};
 if(!orthographic&&positive(value.radius))return {radius:value.radius,fit:value.fit};
 return null;
}
document.querySelector('#load').onchange=async e=>{
 try{
  const file=e.target.files?.[0];if(!file)return;
  showConfigStatus('');
  const c=JSON.parse(await file.text());
  if(!c||typeof c!=='object'||Array.isArray(c))throw new Error('Invalid configuration');
  const placement=readRackPlacement(c.equipment);
  finishRackInspection();
  closeDeviceInspection();
  const layoutChanged=data.some(device=>placement.get(device.id).u!==device.u);
  const flangePreview=c.mounting?.nvr32FlangeVariant==='clearance-preview';
  const flangeChanged=flangePreview!==nvr32FlangePreview;
  nvr32FlangePreview=flangePreview;
  if(cableInspection)setCableInspection(null);
  const measuredDepth=c.mounting?.measuredDepthMm;
  for(const [id,value] of [['#measured-front-depth',measuredDepth?.frontToWallMm],['#measured-rear-depth',measuredDepth?.rearToWallMm]]){
   document.querySelector(id).value=Number.isFinite(value)&&value>=0?String(value):'';
  }
  if(Object.values(readRackDepthInputs()).some(value=>value!==null))rackDepthControl.open=true;
  const washerDiameter=c.mounting?.rackWasherFit?.diameterMm;
  washerDiameterInput.value=Number.isFinite(washerDiameter)&&washerDiameter>=6.5&&washerDiameter<=40
   ?String(washerDiameter):washerDiameter===null?'':washerDiameterInput.defaultValue;
  renderRackWasherFit();
  const importedCableFit=readRearCableFit(c.rearCableFit);
  rearCableFitInputs.clear();
  for(const [id,value] of importedCableFit)rearCableFitInputs.set(id,value);
  emptyCabinetView=c.layers?.emptyCabinet===true;
  sidebarCollapsed=typeof c.workspace?.sidebarCollapsed==='boolean'?c.workspace.sidebarCollapsed:compactWorkspace.matches;
  if(sidebarBeforeFullscreen!==null)sidebarBeforeFullscreen=sidebarCollapsed;
  appShell.classList.toggle('sidebar-collapsed',sidebarCollapsed);
  syncSidebarButton();
  try{localStorage.setItem(sidebarStorageKey(),String(sidebarCollapsed))}catch{}
  requestAnimationFrame(resize);
  for(const d of data)Object.assign(d,placement.get(d.id));
  const cab=c.cabinet||{};
  doorMotion=null;doorRemovalMotion=null;
  doorRemoved=cab.doorRemoved===true;
  doorOpeningDegrees=Number.isFinite(cab.doorAngleDeg)
   ?Math.round(THREE.MathUtils.clamp(cab.doorAngleDeg,0,180))
   :cab.doorOpen===true?180:0;
  doorHingeRight=cab.doorHingeRight!==false;
  sidePanelMotions.clear();
  const allSidesRemoved=cab.sidePanelsRemoved===true;
  removedSidePanels.left=typeof cab.leftSidePanelRemoved==='boolean'?cab.leftSidePanelRemoved:allSidesRemoved;
  removedSidePanels.right=typeof cab.rightSidePanelRemoved==='boolean'?cab.rightSidePanelRemoved:allSidesRemoved;
  const legacyRearOffset=typeof cab.rearPanelHidden!=='boolean'&&cab.rearPanelRemoved===true;
  rearPanelHidden=typeof cab.rearPanelHidden==='boolean'?cab.rearPanelHidden:legacyRearOffset;
  rearEntryOpen=cab.rearCableEntriesOpen===true;
  roofEntryOpen=c.network?.serviceRoutes?cab.roofCableEntryOpen!==false:true;
  baseEntryOpen=cab.baseCableEntryOpen===true;
  removedOrganizerCovers.org1=(cab.organizer1CoverRemoved??cab.organizerCoversRemoved)===true;
  removedOrganizerCovers.org2=(cab.organizer2CoverRemoved??cab.organizerCoversRemoved)===true;
  removedOrganizerCovers.org3=cab.organizer3CoverRemoved===true;
  dinCoverRemoved=cab.dinCoverRemoved===true;
  const layers=c.layers||{};
  document.querySelector('#glass').checked=layers.glass!==false;
  rackProfilesLayer.checked=layers.rackProfiles!==false;
  rackFastenersLayer.checked=layers.rackFasteners!==false;
  incomingCableLayer.checked=layers.incomingCables!==false;
 document.querySelector('#service-cords').checked=serviceCordsOn=layers.serviceCords!==false;
 powerCableLayer.checked=layers.powerCables!==false;
 document.querySelector('#patch-cords').checked=patchCordsOn=layers.patchCords!==false;
  document.querySelector('#yellow-cords').checked=secondPatchCordsOn=layers.yellowCords!==false;
  document.querySelector('#transparent').checked=transparent=layers.transparent===true;
  exploded=false;
  document.querySelector('#air').checked=airflow=layers.airflow===true;
  document.querySelector('#labels').checked=labelsOn=layers.labels!==false;
  const lighting=c.lighting||{};
  mainsPresent=c.powerDemo?.mainsPresent!==false;
  welrokReadyAt=0;
  dinBreakerOn=c.powerDemo?.dinBreakerOn===true;
  sg1016Power=c.powerDemo?.sg1016Power!==false;
  sg1016Mode=sg1016Modes.includes(c.powerDemo?.sg1016Mode)?c.powerDemo.sg1016Mode:sg1016DefaultMode;
  for(const id of Object.keys(nvrPower))nvrPower[id]=c.nvrPower?.[id]!==false;
  for(const id of Object.keys(poeSwitchPower))poeSwitchPower[id]=c.powerDemo?.poeSwitchPower?.[id]!==false;
  ledPower.checked=lighting.ledEnabled===true;
  ledBrightness.value=Number.isFinite(lighting.ledBrightness)?THREE.MathUtils.clamp(lighting.ledBrightness,5,100):70;
  ledDimStudio.checked=lighting.dimStudio!==false;
  const validColor=(palette,key)=>typeof key==='string'&&Object.hasOwn(palette,key);
  ledColor.value=validColor(ledPalette,lighting.ledColor)?lighting.ledColor:'red';
  const cordColor=c.network?.patchCordColor;
  loadNetworkLinks(c.network?.links,c.network?.unpluggedPorts);
  loadPoeDipPositions(c.network?.poeDipPositions);
  loadSfpCaps(c.network?.removedSfpCaps);
  dinAdapterInputs.forEach((input,i)=>Object.assign(input,readDinAdapter(c.powerPlanning?.dinAdapters?.[i])));
  dinAdapterPreview=false;
  loadPduProbe(c.auxiliaryEquipment?.find?.(item=>item?.id==='pdu8')?.socketClearance?.probeMm);
  for(const {id,input} of poePlanning){
   const value=c.powerPlanning?.poeWattsPerPort?.[id];
   input.value=validPoeWatts(value)?String(value):'';
  }
  cordFitInputs.clear();
  for(const id of Object.keys(unpluggedPorts)){
   const entry=c.network?.cordFit?.[id];
   const positive=value=>Number.isFinite(value)&&value>0?value:null;
   const diameterMm=positive(entry?.diameterMm),bendRadiusMm=positive(entry?.bendRadiusMm);
   if(diameterMm!==null||bendRadiusMm!==null)cordFitInputs.set(id,{diameterMm,bendRadiusMm});
  }
  patchCordColor=validColor(patchCordColors,cordColor)?cordColor:'scheme';
 const allowedViews=['iso','front','side','side-left','top','bottom','rear','roof','looms','hinge','pdu'];
  const cameraState=c.camera;
  const savedView=allowedViews.includes(cameraState?.view)?cameraState.view:'iso';
  const view=emptyCabinetView&&savedView==='pdu'?'iso':savedView;
  setView(view);
  const importedSelection=placement.has(c.selection)?c.selection:'ups';
  if(layoutChanged||flangeChanged){
   selected=importedSelection;
   rebuildEquipment();
  }else{
   setSelected(importedSelection);
  }
  syncCabinetControlLabels();applyOptions();
  renderRackDepthResult();
  updatePowerDisplays(performance.now());
  const isVector=value=>Array.isArray(value)&&value.length===3&&value.every(Number.isFinite);
  // New files store cabinet-centred camera coordinates. A legacy rear-off
  // preset framed a displaced sheet. Keep already-centred close-ups.
 const legacyCameraFramedSheet=legacyRearOffset&&!['roof','hinge','pdu'].includes(view)&&cameraState?.target?.[0]<-160;
  if(!legacyCameraFramedSheet&&view===cameraState?.view&&isVector(cameraState.position)&&isVector(cameraState.target)){
   const position=new THREE.Vector3().fromArray(cameraState.position);
   const target=new THREE.Vector3().fromArray(cameraState.target);
   const distance=position.distanceTo(target);
   if(Number.isFinite(distance)&&distance>0){
    camera.position.copy(position);
    controls.target.copy(target);
    focusFraming=readFocusFraming(cameraState.framing,camera.isOrthographicCamera);
    if(camera.isOrthographicCamera&&Number.isFinite(cameraState.zoom)){
     camera.zoom=THREE.MathUtils.clamp(cameraState.zoom,ORTHO_MIN_ZOOM,ORTHO_MAX_ZOOM);
    }
    fitCamera();
    controls.update();updateCallouts();
   }
  }
  showConfigStatus('Конфигурация загружена.');
 }catch(error){
  showConfigStatus(error instanceof RangeError?error.message:'Не удалось прочитать конфигурацию JSON');
 }
 finally{e.target.value=''}
};
function pngWithCallouts(){
 if(calloutLayer.style.display==='none')return sceneCanvas;
 const rows=calloutRecords.filter(({element})=>element.style.display==='block');
 const bounds=calloutLayer.getBoundingClientRect();
 if(!rows.length||!bounds.width||!bounds.height)return sceneCanvas;
 const png=document.createElement('canvas');
 png.width=sceneCanvas.width;png.height=sceneCanvas.height;
 const ctx=png.getContext('2d');
 if(!ctx)return sceneCanvas;
 ctx.drawImage(sceneCanvas,0,0);
 // SVG and HTML positions are CSS pixels, while the backing canvas may
 // render at a different pixel density.
 ctx.scale(png.width/bounds.width,png.height/bounds.height);
 for(const {line} of rows){
  const coordinate=name=>Number(line.getAttribute(name));
  ctx.strokeStyle=line.getAttribute('stroke');
  ctx.lineWidth=coordinate('stroke-width');
  ctx.globalAlpha=coordinate('stroke-opacity');
  ctx.beginPath();
  ctx.moveTo(coordinate('x1'),coordinate('y1'));
  ctx.lineTo(coordinate('x2'),coordinate('y2'));
  ctx.stroke();
 }
 ctx.globalAlpha=1;
 for(const {element} of rows){
  const label=element.getBoundingClientRect(),style=getComputedStyle(element);
  const x=label.left-bounds.left,y=label.top-bounds.top;
  const border=parseFloat(style.borderLeftWidth),padding=parseFloat(style.paddingLeft);
  ctx.beginPath();
  ctx.roundRect(x+border/2,y+border/2,label.width-border,label.height-border,parseFloat(style.borderRadius));
  ctx.fillStyle=style.backgroundColor;ctx.fill();
  ctx.lineWidth=border;ctx.strokeStyle=style.borderLeftColor;ctx.stroke();
  ctx.fillStyle=style.color;
  ctx.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.textBaseline='middle';
  const maxWidth=label.width-2*(border+padding);
  let text=element.textContent;
  if(ctx.measureText(text).width>maxWidth){
   let shortened=text;
   while(shortened&&ctx.measureText(shortened+'…').width>maxWidth)shortened=shortened.slice(0,-1);
   text=shortened+'…';
  }
  ctx.fillText(text,x+border+padding,y+label.height/2,maxWidth);
 }
 return png;
}
pngButton.onclick=()=>{
 const context=renderer.getContext();
 if(webglLost||context.isContextLost()||!sceneCanvas.width||!sceneCanvas.height)return;
 renderer.render(scene,visibleCamera());
 updateCallouts();
 pngWithCallouts().toBlob(blob=>{
  if(blob&&!webglLost&&!context.isContextLost())download(blob,'rack-18u-view.png');
 });
};
function resetGlbButton(){
 const button=document.querySelector('#glb');
 button.disabled=false;
 button.textContent='Экспорт GLB';
 button.title='Сформировать GLB из текущего вида шкафа';
}
function buildGlbSnapshot(){
 const latchPose=rack.userData.door.userData.lockPose(doorOpeningDegrees>0?0:Math.PI/2);
 const dinMount=deviceMeshes.get('din').userData;
 const dinFasteners=new Set(dinMount.dinRackFasteners);
 const materials=new Map(),textures=new Map();
 const liveTextures=new Set([welrokScreen?.texture,upsScreenTexture,fanThermostatScreen?.texture].filter(Boolean));
 const glassVisible=document.querySelector('#glass').checked;
 function snapshotMaterial(material){
  if(materials.has(material))return materials.get(material);
  const copy=material.clone();
  if(material===ledDiffuser){copy.color.copy(ledTargetColor);copy.emissive.copy(ledTargetColor);copy.emissiveIntensity=ledTargetLevel*1.7;}
  if(liveTextures.has(material.map)){
   if(!textures.has(material.map)){
    const source=material.map.image,canvas=document.createElement('canvas');
    canvas.width=source.width;canvas.height=source.height;
    canvas.getContext('2d').drawImage(source,0,0);
    const texture=material.map.clone();
    texture.source=new THREE.Source(canvas);texture.needsUpdate=true;
    textures.set(material.map,texture);
   }
   copy.map=textures.get(material.map);
  }
  materials.set(material,copy);
  return copy;
 }
 function copyVisible(source){
  // The rear cutaway is a viewing aid. Keep the installed panel in the GLB.
  const isOrganizerCover=source.parent?.userData.organizerCover===source;
  const sidePanel=rack.userData.sidePanels.includes(source);
  const isDoor=source===rack.userData.door;
  const assembledCableVisibility=source===patchCableGroup||source===yellowCableGroup?patchBundleInstalled(source)
   :source===serviceCordGroup?serviceCordsOn&&!emptyCabinetView
   :source===powerCordGroup?powerCableLayer.checked&&!emptyCabinetView
   :source.userData.powerCord?powerCordInstalled(source)
   :source.userData.incomingBundle?incomingBundleInstalled(source)
   :source.userData.networkCord?serviceCordInstalled(source):undefined;
  const inspectedFastener=source.userData.rackFastener&&rackInspection?rackFastenersLayer.checked:undefined;
  const installed=isDoor?!doorRemoved:sidePanel?!removedSidePanels[source.userData.side]
   :isOrganizerCover?!removedOrganizerCovers[source.parent.userData.id]
   :source.material===ledDiffuser?ledPower.checked
   :source===dinMount.dinCover?!dinCoverRemoved
   :assembledCableVisibility??inspectedFastener??(source.visible||source===rack.userData.rearPanel);
  if(!installed||source.isLight||(source.name==='glass'&&!glassVisible))return null;
  const node=source.isMesh?new THREE.Mesh(source.geometry,Array.isArray(source.material)
   ?source.material.map(snapshotMaterial):snapshotMaterial(source.material)):new THREE.Group();
  node.name=source.name;
  node.position.copy(source.position);
  if(source===deviceMeshes.get('gigabit')?.userData.sg1016ModeCap)node.position.z=sg1016ModeCapZ;
  if(sidePanel)node.position.x=0;
  if(dinFasteners.has(source))node.position.z=dinFaceZ-(dinCoverRemoved?dinCoverThickness:0);
  if(source.userData.sideButton)node.position.z=0;
  if(source.userData.sideCatchTongue)node.position.x=0;
  node.quaternion.copy(source.quaternion);
  if(source.userData.upsHandle===source)node.rotation.x=0;
  const latchPart=latchPose.get(source);
  if(latchPart?.position)node.position.copy(latchPart.position);
  if(latchPart?.quaternion)node.quaternion.copy(latchPart.quaternion);
  node.scale.copy(source.scale);
  if(isDoor){
   node.position.y=0;
   node.position.z=source.userData.pivotZ;
   node.rotation.set(0,(doorHingeRight?1:-1)*THREE.MathUtils.degToRad(doorOpeningDegrees),0);
  }
  if(source===rack.userData.door.userData.upperPinAssembly)node.position.y=0;
  const device=deviceMeshes.get(source.userData.id)===source?data.find(d=>d.id===source.userData.id):null;
  if(device){
   node.position.copy(source.userData.mountPosition);
   node.name=`U${device.u} · ${device.short}`;
   node.userData={id:device.id,u:device.u,occupiedUnits:mountUnits(device),model:device.name,mounting:mountingTypeFor(device.id),bodySizeMm:getBodySizeMm(device),mountedSizeMm:mountedEquipmentSizeMm(device.id),massKg:device.mass};
   if(device.id==='nvr16')node.userData.rackSpacing=q2RackSpacing();
   if(device.id==='nvr32')node.userData.flangeVariant=nvr32FlangePreview?'clearance-preview':'stock';
   if(device.id==='din')node.userData.breakerPosition=dinBreakerOn?'on':'off';
  }else if(isDoor){
   node.userData={widthDimensionsMm:source.userData.widthDimensionsMm,leafWidthBasis:'photo-reconstruction'};
  }else if(source===internalPDU){
   node.userData={id:'pdu8',outlets:8,rackUnit:source.userData.rackUnit,envelopeMm:source.userData.envelopeMm,
    mountedSizeMm:readSizeMm(new THREE.Box3().setFromObject(source)),mounting:source.userData.mounting,
    connectedOutlets:Object.fromEntries(pduConnectedOutlets())};
  }else if(supportedEquipment.has(source.userData.supports)){
   const id=source.userData.supports;
   const device=data.find(item=>item.id===id);
   node.userData={id:`support-${id}`,supports:id,model:supportKitFor(device).model,fit:inspectSupportFit(device)};
  }else if(source.userData.incomingLine){
   node.userData={...source.userData.incomingLine};
  }else if(source.userData.powerConnection){
   node.userData={...source.userData.powerConnection};
  }else if(source.userData.powerCord){
   node.userData={...source.userData.powerCord};
  }else if(source.userData.networkCord){
   node.userData={...source.userData.networkCord};
  }else if(Number.isInteger(source.userData.patchPort)){
   node.userData={...source.userData};
  }else if(source.userData.rackFastener){
   node.userData={rackFastener:true};
  }
  for(const child of source.children){
   const copy=copyVisible(child);
   if(copy)node.add(copy);
  }
  return node;
 }
 const model=copyVisible(rack);
 model.name='RackLab · ExeGate EC-WM 18U';
  model.userData={units:'m',rackUnits:18,revision:modelRevision,rackFastenerKit:teracomKit,
   closedDoorFrameMm:rack.userData.closedDoorFrameMm,doorFrameBasis:'photo-reconstruction'};
  // Leave the model at the cabinet datum. The browser-only lift is used to
  // frame the wall-mounted cabinet over the scene grid.
 model.scale.multiplyScalar(.001);
  model.position.set(0,0,0);
 return {model,dispose:()=>{
  for(const material of materials.values())material.dispose();
  for(const texture of textures.values())texture.dispose();
 }};
}
document.querySelector('#glb').onclick=async()=>{
 const button=document.querySelector('#glb');
 if(preparedGlb){
  download(preparedGlb,'RackLab-18U-current.glb');
  preparedGlb=null;
  resetGlbButton();
  return;
 }
 const revision=exportRevision;
 button.disabled=true;button.textContent='Готовлю GLB…';
 let snapshot;
 try{
  snapshot=buildGlbSnapshot();
  const result=await new GLTFExporter().parseAsync(snapshot.model,{binary:true,onlyVisible:true,maxTextureSize:1024});
  if(revision!==exportRevision){
   resetGlbButton();
   return;
  }
  preparedGlb=new Blob([result],{type:'model/gltf-binary'});
  button.disabled=false;button.textContent='Скачать GLB';button.title=`Готово · ${(preparedGlb.size/1048576).toFixed(1)} МБ`;
 }catch(error){
  console.error('GLB export failed',error);resetGlbButton();
  alert('Не удалось экспортировать модель GLB. Подробности — в консоли браузера.');
 }finally{
  snapshot?.dispose();
 }
};
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.style.position='fixed';a.style.left='-10000px';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(url)},30000)}
function updateFanThermostat(tempC){if(!fanThermostatScreen)return;const {ctx,texture}=fanThermostatScreen;ctx.fillStyle='#090b0c';ctx.fillRect(0,0,340,180);ctx.fillStyle='#ff3044';ctx.font='bold 114px monospace';ctx.textAlign='center';ctx.fillText(tempC.toFixed(1),165,130);ctx.fillStyle='#ff4050';ctx.font='bold 26px Arial';ctx.fillText('°C',293,132);ctx.fillStyle='#9aa0a0';ctx.font='18px Arial';ctx.textAlign='left';ctx.fillText('SET',12,25);texture.needsUpdate=true;}
function mainsVoltageAt(timeSeconds){return 230+7*Math.sin(timeSeconds*.42)+1.5*Math.sin(timeSeconds*.17+.6)}
function syncMainsDemoButton(){
 const button=document.querySelector('#mains-demo-toggle');
 if(!button)return;
 button.setAttribute('aria-pressed',String(mainsPresent));
 button.textContent=mainsPresent?'Сеть есть · AC MODE':'Сети нет · Batt MODE';
}
function drawUpsLcd(ctx,inputVoltage,outputVoltage,loadPercent,batteryPercent){
 const w=ctx.canvas.width,h=ctx.canvas.height,amber='#eca548',green='#299d3c',dim='#735f42';
 const onBattery=inputVoltage===null;
 ctx.fillStyle='#343532';
 ctx.fillRect(0,0,w,h);
 // The factory LCD uses level, rectangular segments in two horizontal rows.
 ctx.fillStyle=green;
 ctx.fillRect(31,42,67,44);
 ctx.fillRect(42,33,13,11);
 ctx.fillRect(75,33,13,11);
 ctx.fillStyle='#203829';
 ctx.fillRect(42,63,16,4);
 ctx.fillRect(48,57,4,16);
 ctx.fillRect(74,63,14,4);
 for(let i=0;i<4;i++){
  const x=127+i*77;
  ctx.fillStyle=i<Math.ceil(batteryPercent/25)?green:'#314736';
  ctx.fillRect(x,44,62,11);
  ctx.fillStyle=i<Math.ceil(loadPercent/25)?amber:dim;
  ctx.fillRect(x,66,62,18);
 }
 const rounded=(x,y,w,h,r)=>{
  ctx.beginPath();
  ctx.roundRect(x,y,w,h,r);
 };
 ctx.strokeStyle=dim;
 ctx.lineWidth=4;
 rounded(503,27,15,53,6);
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(510,37);ctx.lineTo(510,72);
 ctx.stroke();
 ctx.fillStyle=dim;
 ctx.fillRect(507,84,7,5);
 const segments={
  a:[6,0,22,6],b:[28,6,6,24],c:[28,32,6,24],d:[6,56,22,6],
  e:[0,32,6,24],f:[0,6,6,24],g:[6,28,22,6]
 };
 const digitSegments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
 function digit(n,x,y){
  ctx.save();ctx.shadowColor=amber;ctx.shadowBlur=3;ctx.fillStyle=amber;
  for(const segment of digitSegments[n]||''){
   const [sx,sy,sw,sh]=segments[segment],left=x+sx,top=y+sy;
   const right=left+sw,bottom=top+sh,bevel=2.25;
   const points=[[left+bevel,top],[right-bevel,top],[right,top+bevel],
    [right,bottom-bevel],[right-bevel,bottom],[left+bevel,bottom],[left,bottom-bevel],[left,top+bevel]];
   ctx.beginPath();
   points.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));
   ctx.closePath();ctx.fill();
  }
  ctx.restore();
  return 39;
 }
 function digits(value,x,y,label){
  let at=x;
  for(const d of String(Math.round(value)).padStart(3,'0'))at+=digit(Number(d),at,y);
  ctx.fillStyle=amber;
  ctx.textAlign='left';
  ctx.font='bold 15px Arial';
  ctx.fillText('VAC',at,y+20);
  ctx.fillStyle=dim;
  ctx.fillText('Hz',at,y+45);
  ctx.fillStyle=amber;
  ctx.fillText(label,at-8,y+77);
 }
 if(!onBattery)digits(inputVoltage,29,124,'INPUT');
 digits(outputVoltage,361,124,'OUTPUT');
 ctx.lineWidth=3;
 ctx.strokeStyle=onBattery?dim:amber;
 rounded(224,120,119,80,6);
 ctx.stroke();
 rounded(258,134,43,21,7);
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(248,141);ctx.lineTo(258,141);
 ctx.moveTo(248,149);ctx.lineTo(258,149);
 ctx.moveTo(301,144);ctx.lineTo(315,144);
 ctx.stroke();
 ctx.textAlign='center';
 ctx.font='bold 15px Arial';
 ctx.fillStyle=onBattery?dim:amber;
 ctx.fillText('AC MODE',284,186);
 ctx.strokeStyle=onBattery?amber:dim;
 rounded(224,233,119,76,6);
 ctx.stroke();
 ctx.strokeRect(261,245,42,24);
 ctx.strokeRect(274,241,16,4);
 ctx.fillStyle=onBattery?amber:dim;
 ctx.fillText('Batt MODE',284,294);
 ctx.strokeStyle=ctx.fillStyle=dim;
 ctx.beginPath();
 ctx.moveTo(382,277);ctx.lineTo(403,239);ctx.lineTo(425,277);ctx.closePath();
 ctx.moveTo(403,249);ctx.lineTo(403,264);
 ctx.stroke();
 ctx.beginPath();
 ctx.arc(403,271,1.9,0,Math.PI*2);
 ctx.fill();
 ctx.font='bold 12px Arial';
 ctx.fillText('UNUSUAL',467,264);
 ctx.font='bold 18px Arial';
 ctx.fillText('U P S',423,302);
 ctx.textAlign='left';
}
function syncWelrokDemoStatus(now){
 const status=document.querySelector('#welrok-demo-state');
 if(!status)return;
 const text=!mainsPresent?'Welrok · экран и индикатор погашены.':
  now<welrokReadyAt?'Welrok · проверка напряжения, нагрузка отключена.':'Welrok · нагрузка включена, зелёный индикатор горит.';
 if(status.textContent!==text)status.textContent=text;
}
function updateWelrokScreen(voltage,now){
 if(!welrokScreen)return;const {ctx,texture}=welrokScreen;
 ctx.fillStyle='#0b0c0d';ctx.fillRect(0,0,312,372);
 const waiting=voltage!==null&&now<welrokReadyAt;
 welrokScreen.indicator.color.set(voltage===null||waiting?'#152119':'#3ca051');
 syncWelrokDemoStatus(now);
 if(voltage===null){texture.needsUpdate=true;return;}
 const current=1.85+.3*Math.sin(now/1000*.41+.8),apparentPower=voltage*current/1000;
 const rows=waiting?[String(voltage),String(Math.ceil((welrokReadyAt-now)/1000)),'SEC']:
  [String(voltage),current.toFixed(1),apparentPower.toFixed(1)];
 const digitSegments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
 const letterSegments={S:'acdfg',E:'adefg',C:'adef'};
 const segments={a:[8,5,48,5],b:[55,12,55,36],c:[55,50,55,74],d:[8,81,48,81],e:[5,50,5,74],f:[5,12,5,36],g:[8,43,48,43]};
 ctx.lineWidth=8;ctx.lineCap='round';
 rows.forEach((value,row)=>{
  // All three readings share the right edge. Decimal points occupy the gap
  // between digit positions, as on the physical seven-segment indicator.
  let x=276-82*value.replace('.','').length;
  const y=25+row*120;
  for(const digit of value){
   ctx.save();ctx.translate(x,y);ctx.transform(1,0,-.15,1,0,0);
   if(digit==='.'){
    ctx.fillStyle='#f5f7f6';ctx.beginPath();ctx.arc(-10,81,4.5,0,Math.PI*2);ctx.fill();
   }else{
    const lit=letterSegments[digit]??digitSegments[Number(digit)];
    for(const [segment,[x1,y1,x2,y2]] of Object.entries(segments)){
     ctx.strokeStyle=lit.includes(segment)?'#f5f7f6':'#1c1e1f';
     ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    }
    x+=82;
   }
   ctx.restore();
  }
 });
 texture.needsUpdate=true;
}
function updatePowerDisplays(now){
 const timeSeconds=now/1000;
 const voltage=mainsPresent?Math.round(mainsVoltageAt(timeSeconds)):null;
 updateWelrokScreen(voltage,now);
 if(upsScreenContext&&upsScreenTexture){
  drawUpsLcd(upsScreenContext,voltage,230,48,82);
  upsScreenTexture.needsUpdate=true;
 }
}
// Optional shareable inspection route for precise equipment/face review:
// ?device=dahua1&view=front&door=open. Invalid values are ignored and the
// base app is unchanged when no route is supplied.
const startupParams=new URLSearchParams(location.search),inspectionMode=startupParams.get('inspect')==='1',startupDevice=startupParams.get('device'),startupView=startupParams.get('view');
const startupLed=startupParams.get('led');
if(Object.hasOwn(ledPalette,startupLed)){
 ledPower.checked=true;
 ledColor.value=startupLed;
}
emptyCabinetView=startupParams.get('equipment')==='off';
if(startupParams.get('cooling')==='on'){
 airflow=true;
 document.querySelector('#air').checked=true;
}
if(startupParams.get('cables')==='off'){
 patchCordsOn=false;secondPatchCordsOn=false;serviceCordsOn=false;incomingCableLayer.checked=false;
 document.querySelector('#service-cords').checked=false;
 document.querySelector('#patch-cords').checked=false;
 document.querySelector('#yellow-cords').checked=false;
 applyOptions();
}
if(inspectionMode){
 sidebarCollapsed=true;appShell.classList.add('sidebar-collapsed');syncSidebarButton();requestAnimationFrame(resize);
}
const doorMode=startupParams.get('door');
const sideInspection=inspectionMode&&['side','side-left'].includes(startupView);
doorRemoved=doorMode==='off'||(!doorMode&&sideInspection);
const sidesMode=startupParams.get('sides');
const inspectionSide=sideInspection?(startupView==='side-left'?'left':'right'):null;
for(const side of ['left','right'])removedSidePanels[side]=sidesMode==='off'||sidesMode===side||(!sidesMode&&inspectionSide===side);
const rearMode=startupParams.get('rear');
const rearDeviceView=startupView==='rear'&&data.some(d=>d.id===startupDevice)&&!emptyCabinetView;
rearPanelHidden=rearMode==='off'||(!rearMode&&rearDeviceView);
doorOpeningDegrees=!doorMode&&startupView==='hinge'?90:
 (doorMode==='open'||(!doorMode&&inspectionMode&&!sideInspection))?180:0;
if(!inspectionMode&&(doorMode==='open'||doorRemoved||removedSidePanels.left||removedSidePanels.right||rearPanelHidden||emptyCabinetView)){
 document.querySelector('#door-toggle').closest('details')?.setAttribute('open','');
}
syncCabinetControlLabels();
applyOptions();
if(!inspectionMode&&data.some(item=>item.id===startupDevice))setSelected(startupDevice);
const viewForStartup=emptyCabinetView&&startupView==='pdu'?'iso':(inspectionMode?(startupView||'iso'):startupView);
if(['iso','front','side','side-left','top','bottom','rear','roof','looms','hinge','pdu'].includes(viewForStartup))setView(viewForStartup);
if(!inspectionMode&&!['pdu','hinge'].includes(viewForStartup)&&data.some(item=>item.id===startupDevice))focusSelected();
let lastEquipmentFanTick=null;
function updateEquipmentFans(now){
 const elapsed=Math.min(100,Math.max(0,now-(lastEquipmentFanTick??now)));
 lastEquipmentFanTick=now;
 if(stillAirflow.matches)return;
 for(const device of deviceMeshes.values()){
  if(!device.visible||!equipmentPowerOn(device.userData.id))continue;
  for(const {rotor,period} of equipmentFanRotors.get(device)||[]){
   rotor.rotation.z=(rotor.rotation.z+elapsed*Math.PI*2/period)%(Math.PI*2);
  }
 }
}
function animate(now=performance.now()){
 requestAnimationFrame(animate);
 if(webglLost)return;
 updateDoorSwing(now);updateRackInspection(now);(deviceInspection?.controls||controls).update();updateDoorMountMotion(now);updateSidePanelMotions(now);updateActivityLeds(now);
 if(fanThermostatScreen&&now>=fanThermostatTick){
  fanThermostatHigh=!fanThermostatHigh;
  updateFanThermostat(fanThermostatHigh?27.0:26.5);
  fanThermostatTick=now+2500;
 }
 if(now>=welrokDisplayTick){updatePowerDisplays(now);welrokDisplayTick=now+500;}
 updateCabinetLighting(now);updateEquipmentFans(now);updateSg1016ModeKey(now);updateAirflowPaths(now);renderer.render(scene,visibleCamera());updateCallouts();
 if(waitingForRestoredFrame&&sceneCanvas.width&&sceneCanvas.height&&!renderer.getContext().isContextLost()){
  waitingForRestoredFrame=false;showSceneStatus('');pngButton.disabled=false;
 }
}
animate();
