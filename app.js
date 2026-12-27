let THREE;
let pointerLocked = false;
const pointerUnlockListeners = [];

const $ = (s) => document.querySelector(s);
const ui = {
  scene: $('#scene'), intro: $('#intro'), hud: $('#hud'), loading: $('#loading'),
  start: $('#startBtn'), progressText: $('#progressText'), progressFill: $('#progressFill'),
  altitude: $('#currentAltitude'), landmark: $('#landmarkName'), landmarkDesc: $('#landmarkDesc'),
  mapModal: $('#mapModal'), pauseModal: $('#pauseModal'), arrivalModal: $('#arrivalModal'),
  langBtn: $('#langBtn'), soundBtn: $('#soundBtn'), centerHint: $('#centerHint'),
};

const text = {
  en: {
    eyebrow:'A JOURNEY ABOVE THE CLOUDS · SRI LANKA', heroTitle:'Walk the path.<br><em>Feel the sacred mountain.</em>',
    heroCopy:'Walk from the tea-estate road to the Japanese Peace Pagoda, pause by the cold stream at Seetha Gangula, then climb the steep steps at Idikatu Pana and Mahagiridamba. Explore the real route in recorded 360° panoramas.',
    elevation:'ELEVATION', realJourney:'REAL-LIFE ASCENT', routes:'PILGRIM ROUTES', begin:'Begin the real 360° walk',
    startHint:'Explore the recorded real trail in 360° · Drag to look and follow the green arrows uphill', scrollHint:'A DIGITAL PILGRIMAGE EXPERIENCE',
    journeyProgress:'JOURNEY PROGRESS', nextLandmark:'NEXT LANDMARK', moveHint:'Move forward', lookAround:'DRAG TO LOOK',
    ambientNote:'Listen to the mountain. Take your time.', trailGuide:"PILGRIM'S GUIDE", routeTitle:'The Hatton — Nallathanni trail',
    routeCopy:'The best-known route climbs from Nallathanniya through forest, rest points and steep stairways to the sacred summit.',
    distance:'ONE WAY',duration:'TYPICAL ASCENT',summit:'SUMMIT',
    simulationNote:'This is a digital interpretation, not a navigation tool or a substitute for local trail information.',
    pauseEyebrow:'TAKE A MOMENT', pauseTitle:'The mountain will wait.', pauseCopy:'Breathe in the cool air. Continue when you are ready.',
    continue:'Continue the journey',restart:'Restart from the beginning',arrivalEyebrow:'THE SUMMIT · 2,243 M',
    arrivalTitle:'You have reached the sacred summit.',arrivalCopy:'The clouds open. The first light touches the mountains. Pause, look around, and remember the journey.',
    lookAgain:'Look around',startAgain:'Begin again',
    weather:'Misty highlands', realTourTitle:'REAL 360° PILGRIMAGE', realTourSubtitle:'Walk the recorded Hatton–Nallathanniya trail in interactive panoramas.', tourScrollHint:'Scroll inside the viewer to “Interactive Panoramic Tour”. Drag to look around and tap the green arrows uphill. The route passes the tea-estate road, Japanese Peace Pagoda, Gangule Thenna, Seetha Gangula bridge, Idikatu Pana and Mahagiridamba. Yellow arrows show the descent.', openFullTour:'OPEN FULL 360° TOUR', backToHome:'BACK TO SRI PADA', tourDate:'360° photo tour captured 19 March 2018 · Not a live or continuous video · HikingTrailView', routeSequence:'Nallathanniya → tea-estate path → Japanese Peace Pagoda → Seetha Gangula → Idikatupana → Mahagiridamba → summit',
    landmarks:[
      ['Nallathanniya','The Hatton route begins in the pilgrim town at the foot of the mountain.'],
      ['Kehelgamuwa Rest Hall','A resting place on the lower section of the ascent.'],
      ['Makara Thorana','A ceremonial gateway welcomes pilgrims to the sacred route.'],
      ['Japan Sama Cetiya','The Japanese Peace Pagoda stands near the lower trail.'],
      ['Seetha Gangula','A cool mountain stream and traditional resting point.'],
      ['Idikatupana · Mahagiridamba','The final steep climb rises toward the summit.'],
      ['Sri Pada summit','The sacred footprint and the wide horizon await.']
    ]
  },
  si: {
    eyebrow:'වලාකුළු ඉහළින් යන ගමනක් · ශ්‍රී ලංකාව',heroTitle:'පියවරෙන් පියවර.<br><em>සමනොළ කන්ද අත්විඳින්න.</em>',
    heroCopy:'තේ වතු මාවතෙන් ඇරඹී ජපන් සාම චෛත්‍යය පසුකර, සීත ගඟුල අසල මොහොතක් නවතින්න. ඉන්පසු ඉඳිකටුපාන සහ මහගිරිදඹේ දැඩි පඩිපෙළ නගිමින් සිරිපා මුදුනට යන සැබෑ මාර්ගය 360° දර්ශනවලින් අත්විඳින්න.',
    elevation:'උස',realJourney:'සැබෑ ගමන',routes:'වන්දනා මාර්ග',begin:'ගමන අරඹන්න',
    startHint:'සැබෑ මාර්ගයේ 360° දර්ශන අත්විඳින්න · වටපිට බලන්න ඇදගෙන ගොස් කොළ ඊතලයෙන් ඉදිරියට යන්න',scrollHint:'ඩිජිටල් සිරිපා වන්දනා අත්දැකීමක්',
    journeyProgress:'ගමනේ ප්‍රගතිය',nextLandmark:'ඊළඟ ස්ථානය',moveHint:'ඉදිරියට යන්න',lookAround:'බලන්නට ඇදගෙන යන්න',
    ambientNote:'කන්දේ හඬට සවන් දෙන්න. සෙමින් ගමන් කරන්න.',trailGuide:'වන්දනා මාර්ගය',routeTitle:'හැටන් — නල්ලතන්නිය මාර්ගය',
    routeCopy:'නල්ලතන්නියෙන් ආරම්භ වන ජනප්‍රිය මාර්ගය වනපෙත, විවේක ස්ථාන සහ පඩිපෙළ ඔස්සේ සිරිපා මුදුනට ළඟා වේ.',
    distance:'එක් දිශාවකට',duration:'සාමාන්‍ය නැගීම',summit:'මුදුන',
    simulationNote:'මෙය ඩිජිටල් නිර්මාණයක් පමණි. සැබෑ ගමනේදී දේශීය මාර්ග තොරතුරු සහ ආරක්ෂක උපදෙස් අනුගමනය කරන්න.',
    pauseEyebrow:'මොහොතක් විවේක ගන්න',pauseTitle:'කන්ද ඔබ එනතුරු බලා සිටී.',pauseCopy:'කඳුකරයේ සිසිල් වාතය විඳින්න. සූදානම් වූ විට නැවත ගමන් අරඹන්න.',
    continue:'ගමන දිගටම කරගෙන යන්න',restart:'මුල සිට නැවත අරඹන්න',arrivalEyebrow:'සිරිපා මුදුන · මීටර් 2,243',
    arrivalTitle:'ඔබ සිරිපා මුදුනට ළඟා වී ඇත.',arrivalCopy:'වලාකුළු අතරින් අරුණාලෝකය කඳු මුදුන් සිපගනී. මොහොතක් නැවතී වටපිට බලන්න.',lookAgain:'වටපිට බලන්න',startAgain:'නැවත ගමන අරඹන්න',
    weather:'මීදුමෙන් වැසුණු කඳුකරය', realTourTitle:'සැබෑ 360° සිරිපා වන්දනාව', realTourSubtitle:'හැටන්–නල්ලතන්නිය මාර්ගයේ පටිගත කළ 360° දර්ශන අතරින් ගමන් කරන්න.', tourScrollHint:'දර්ශනය ඇතුළත “Interactive Panoramic Tour” කොටසට scroll කරන්න. වටපිට බලන්න ඇදගෙන ගොස් කොළ ඊතල ඔබමින් ඉහළට යන්න. තේ වතු මාවත, ජපන් සාම චෛත්‍යය, ගඟුලේ තැන්න, සීත ගඟුලේ පාලම, ඉඳිකටුපාන සහ මහගිරිදඹ හරහා ගමන් කරන්න. කහ ඊතලයෙන් පහළට යන්න.', openFullTour:'සම්පූර්ණ 360° ගමන විවෘත කරන්න', backToHome:'සිරිපා මුල් පිටුවට', tourDate:'360° ඡායාරූප ගමන 2018 මාර්තු 19 දින ලබාගෙන ඇත · සජීවී හෝ අඛණ්ඩ වීඩියෝවක් නොවේ · HikingTrailView', routeSequence:'නල්ලතන්නිය → තේ වතු මාවත → ජපන් සාම චෛත්‍යය → ගඟුලේ තැන්න → සීත ගඟුල → ඉඳිකටුපාන → මහගිරිදඹ → සිරිපා මුදුන',
    landmarks:[
      ['නල්ලතන්නිය','හැටන් මාර්ගයේ සිරිපා වන්දනා ගමන ආරම්භ වන ස්ථානය.'],
      ['කැහැල්ගමුව විශ්‍රාම ශාලාව','ගමනේ පහළ කොටසේ හමුවන විවේක ස්ථානයක්.'],
      ['මකර තොරණ','සිරිපා වන්දනා මාවතට පිවිසෙන සම්ප්‍රදායික තොරණ.'],
      ['ජපන් සම චෛත්‍යය','වන්දනා මාවත අසල පිහිටි ජපන් සාම චෛත්‍යය.'],
      ['සීත ගඟුල','වන්දනාකරුවන් විවේක ගන්නා සිසිල් දිය පහර.'],
      ['ඉඳිකටුපාන · මහගිරිදඹ','සිරිපා මුදුනට පෙර ඇති අවසන් දැඩි නැගීම.'],
      ['සිරිපා මුදුන','සිරිපතුල සහ පුළුල් කඳුකර දර්ශනය.']
    ]
  }
};

let language = 'en';
let scene, camera, renderer, controls, clock;
let terrain, pathCurve, pathSamples = [], keys = {}, moveTouch = {};
const touchPulseUntil = {forward:0,back:0,left:0,right:0};
const touchButtons = new Map();
const isTouchMoveActive = key => !!moveTouch[key] || performance.now() < (touchPulseUntil[key] || 0);
let photoFrames = [], currentPhotoStage = -1, activePhotoFrame = 0, photoParticles = [], footstepClock = 0;
const photoWorld = document.getElementById('photoWorld');
const photoStages = [
  {at:0, image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Adams_peak_sripada_footpath.jpg/1280px-Adams_peak_sripada_footpath.jpg',position:'50% 58%',title:{en:'The first steps · Nallathanniya',si:'පළමු පියවර · නල්ලතන්නිය'},detail:{en:'The stone stairway begins beneath the forest canopy.',si:'වන වියන යටින් ගල් පඩිපෙළ ආරම්භ වේ.'}},
  {at:.17, image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Adams_peak_sripada_footpath_to_climb.jpg/1280px-Adams_peak_sripada_footpath_to_climb.jpg',position:'50% 54%',title:{en:'The pilgrim trail',si:'වන්දනා මාවත'},detail:{en:'Prayer flags move in the mountain breeze as the peak rises ahead.',si:'කඳු සුළඟේ ලෙළදෙන පඬුරු කොඩි අතරින් කඳු මුදුන දිස්වේ.'}},
  {at:.36, image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Sri_Lanka%2C_Slopes_of_misty_Sri_Pada.jpg/1280px-Sri_Lanka%2C_Slopes_of_misty_Sri_Pada.jpg',position:'52% 55%',title:{en:'Into the cloud forest',si:'මීදුම් වනාන්තරය තුළට'},detail:{en:'Moist air drifts across the wild slopes of the sacred mountain.',si:'සමනොළ කඳු බෑවුම් මතින් තෙත් මීදුම සෙමින් ගලා යයි.'}},
  {at:.56, image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mist_spreads_throughout_mountains_in_the_morning.jpg/1280px-Mist_spreads_throughout_mountains_in_the_morning.jpg',position:'50% 53%',title:{en:'Above the cloud line',si:'වලාකුළු තීරයට ඉහළින්'},detail:{en:'The valley disappears beneath a moving ocean of cloud.',si:'පහළ නිම්නය ගලා යන වලාකුළු සාගරයක් යට සැඟවෙයි.'}},
  {at:.79, image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Scenery-srilanka.jpg/1280px-Scenery-srilanka.jpg',position:'50% 52%',title:{en:'The high mountain dawn',si:'කඳු මුදුනේ අරුණෝදය'},detail:{en:'The first light reveals layer upon layer of distant mountain ridges.',si:'පළමු හිරු කිරණ ඈත කඳු වැටි එකින් එක විවර කරයි.'}},
  {at:.93, image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Bells-sripada.jpg/1280px-Bells-sripada.jpg',position:'50% 48%',title:{en:'The sacred summit',si:'සිරිපා පුණ්‍ය භූමිය'},detail:{en:'Summit bells look out across the great sea of clouds.',si:'සිරිපා මුදුනේ ඝණ්ඨාර වලාකුළු සාගරය දෙස බලා සිටී.'}}
];

let started = false, completed = false, soundOn = false, paused = false;
let audioCtx = null, ambientGain = null;
const WORLD = { startZ: 26, endZ: -118, playerSpeed: 4.25 };
const landmarks = [0, .10, .24, .38, .63, .86, 1];

function t(key){ return text[language][key] ?? text.en[key] ?? key; }
function applyLanguage(){
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const key=el.dataset.i18n; if(text[language][key]) el.innerHTML=text[language][key]; });
  ui.langBtn.textContent = language==='en'?'සිංහල':'English';
  const tourLang=$('#realTourLangBtn');if(tourLang)tourLang.textContent=language==='en'?'සිංහල':'English';
  $('#weatherText').textContent=t('weather');
  refreshLandmark();
  renderRouteStops();
}
function refreshLandmark(){
  if(!started) return;
  const p=progress(); let idx=landmarks.findIndex((v,i)=>p>=v && p<(landmarks[i+1]??1.01)); if(idx<0) idx=6;
  ui.landmark.textContent=text[language].landmarks[idx][0]; ui.landmarkDesc.textContent=text[language].landmarks[idx][1];
}
function renderRouteStops(){
  const names=text[language].landmarks;
  $('#routeList').innerHTML=names.slice(1).map((item,i)=>'<div class="route-stop"><b>0'+(i+1)+' · '+((landmarks[i+1]*100)|0)+'%</b>'+item[0]+'</div>').join('');
}

function init(){
  scene = new THREE.Scene(); scene.background=null; scene.fog=new THREE.FogExp2(0x64766e,.0048);
  camera = new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,650); camera.position.set(0,2.1,WORLD.startZ); scene.add(camera);
  renderer = new THREE.WebGLRenderer({alpha:true,antialias:innerWidth>700,powerPreference:'high-performance'});
  renderer.setClearColor(0x000000,0);
  renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.35:1.8)); renderer.setSize(innerWidth,innerHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.08;
  ui.scene.appendChild(renderer.domElement);
  bindSceneTouchLook();
  controls = {
    lock(){ try { renderer.domElement.requestPointerLock?.(); } catch(err) { console.warn('Pointer lock unavailable', err); } },
    unlock(){ if(document.pointerLockElement) document.exitPointerLock?.(); },
    addEventListener(type, callback){ if(type==='unlock') pointerUnlockListeners.push(callback); }
  };
  document.addEventListener('pointerlockchange',()=>{
    const locked=document.pointerLockElement===renderer.domElement;
    const wasLocked=pointerLocked; pointerLocked=locked;
    if(wasLocked&&!locked) pointerUnlockListeners.forEach(fn=>fn());
  });
  document.addEventListener('mousemove',e=>{
    if(!pointerLocked||!started||paused)return;
    camera.rotation.order='YXZ';
    camera.rotation.y-=e.movementX*.0022;
    camera.rotation.x=Math.max(-1.15,Math.min(1.15,camera.rotation.x-e.movementY*.0022));
  });
  clock = new THREE.Clock();
  scene.add(new THREE.HemisphereLight(0xc8d9dc,0x243329,1.65));
  const moon = new THREE.DirectionalLight(0xe9d9b8,2.1); moon.position.set(-80,120,45); scene.add(moon);
  const rim = new THREE.DirectionalLight(0x8bb6af,1.2); rim.position.set(90,45,-80); scene.add(rim);
  buildPath(); buildPhotoAtmosphere(); photoFrames=[$('#photoFrameA'),$('#photoFrameB')]; updatePhotoScene(0,true);
  window.addEventListener('resize',onResize);
  controls.addEventListener('unlock',()=>{ if(started&&!paused&&!completed){ paused=true; ui.pauseModal.classList.remove('hidden'); } });
  requestAnimationFrame(animate);
  setTimeout(()=>ui.loading.classList.add('hidden'),450);
}

function terrainHeight(x,z){
  const ridge = 5 + (WORLD.startZ-z)*.58;
  const shoulder = Math.sin((z+40)*.035)*7 + Math.sin((x+z)*.025)*5;
  const mountain = 22*Math.exp(-((x-3)**2/(2*44**2)+(z+104)**2/(2*42**2)));
  const valley = -7*Math.exp(-((x+28)**2/600+(z+32)**2/700));
  return Math.max(-2,ridge+shoulder+mountain+valley);
}
function buildTerrain(){
  const size=300, seg=72, geo=new THREE.PlaneGeometry(size,size,seg,seg); geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,terrainHeight(x,z)-3);}
  geo.computeVertexNormals();
  const mat=new THREE.MeshStandardMaterial({color:0x324d3e,roughness:1,metalness:0,flatShading:false});
  terrain=new THREE.Mesh(geo,mat); terrain.position.set(0,0,0); scene.add(terrain);
  const farGeo=new THREE.ConeGeometry(72,126,9,5); const farMat=new THREE.MeshStandardMaterial({color:0x506b65,roughness:1,flatShading:true});
  const peak=new THREE.Mesh(farGeo,farMat); peak.position.set(-6,52,-152); peak.rotation.y=.3; scene.add(peak);
  const peak2=new THREE.Mesh(new THREE.ConeGeometry(50,95,8),new THREE.MeshStandardMaterial({color:0x60776d,roughness:1}));peak2.position.set(96,40,-180);peak2.rotation.z=.12;scene.add(peak2);
}
function pathPoint(t){
  const z=THREE.MathUtils.lerp(WORLD.startZ,WORLD.endZ,t);
  const x=Math.sin(t*Math.PI*3.05)*11 + Math.sin(t*8)*2;
  const y=terrainHeight(x,z)+2.0;
  return new THREE.Vector3(x,y,z);
}
function buildPath(){
  // Survey-inspired progression spline: used for movement and progress only.
  // Real visual scenery is supplied by licensed Sri Pada photographs.
  const pts=[];
  for(let i=0;i<=180;i++)pts.push(pathPoint(i/180));
  pathCurve=new THREE.CatmullRomCurve3(pts);
  pathSamples=pathCurve.getPoints(600);
}
function buildForest(){
  const trunkMat=new THREE.MeshStandardMaterial({color:0x4c392a,roughness:1});
  const leafMats=[0x254b38,0x315840,0x3d6446,0x49694a].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1,flatShading:true}));
  const trunkGeometry=new THREE.CylinderGeometry(.13,.35,1,5),crownGeometry=new THREE.ConeGeometry(1,1,6);
  const trunkMesh=new THREE.InstancedMesh(trunkGeometry,trunkMat,230);
  const crownMeshes=leafMats.map(m=>new THREE.InstancedMesh(crownGeometry,m,290));
  const counts=[0,0,0,0],dummy=new THREE.Object3D();
  for(let i=0;i<230;i++){
    const z=THREE.MathUtils.randFloat(-145,44),side=Math.random()<.5?-1:1;
    const x=side*THREE.MathUtils.randFloat(6,105)+Math.sin(z*.04)*8;
    if(Math.abs(x)<8&&z<25&&z>-120)continue;
    const y=terrainHeight(x,z)-2,h=THREE.MathUtils.randFloat(3.2,8.8),r=THREE.MathUtils.randFloat(1.25,3.5);
    dummy.position.set(x,y+h*.24,z);dummy.scale.set(1,h*.48,1);dummy.rotation.set(0,0,0);dummy.updateMatrix();trunkMesh.setMatrixAt(i,dummy.matrix);
    const leafIndex=(Math.random()*4)|0;
    dummy.position.set(x,y+h*.75,z);dummy.scale.set(r,h*.88,r);dummy.rotation.set(0,Math.random()*6.28,0);dummy.updateMatrix();crownMeshes[leafIndex].setMatrixAt(counts[leafIndex]++,dummy.matrix);
    if(i%5===0){
      dummy.position.set(x,y+h*1.12,z);dummy.scale.set(r*.76,h*.65,r*.76);dummy.rotation.set(0,Math.random()*6.28,0);dummy.updateMatrix();crownMeshes[leafIndex].setMatrixAt(counts[leafIndex]++,dummy.matrix);
    }
  }
  trunkMesh.instanceMatrix.needsUpdate=true;scene.add(trunkMesh);
  crownMeshes.forEach((mesh,i)=>{mesh.count=counts[i];mesh.instanceMatrix.needsUpdate=true;scene.add(mesh);});
  const shrubMat=new THREE.MeshStandardMaterial({color:0x55734e,roughness:1,flatShading:true});
  const shrubs=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),shrubMat,150);
  for(let i=0;i<150;i++){
    const z=THREE.MathUtils.randFloat(-120,25),x=(Math.random()<.5?-1:1)*THREE.MathUtils.randFloat(3,16),y=terrainHeight(x,z)-1.7,s=THREE.MathUtils.randFloat(.4,1.2);
    dummy.position.set(x,y,z);dummy.scale.set(s,s*.6,s*1.2);dummy.rotation.y=Math.random()*6.28;dummy.updateMatrix();shrubs.setMatrixAt(i,dummy.matrix);
  }
  shrubs.instanceMatrix.needsUpdate=true;scene.add(shrubs);
}
function buildLandmarks(){
  const wood=new THREE.MeshStandardMaterial({color:0x5b442d,roughness:.85});
  const roofMat=new THREE.MeshStandardMaterial({color:0x4e3b2b,roughness:1});
  [.14,.36,.57,.78].forEach((u,i)=>{
    const p=pathCurve.getPoint(u),tan=pathCurve.getTangent(u),side=new THREE.Vector3(tan.z,0,-tan.x).normalize();
    const c=p.clone().add(side.multiplyScalar(i%2?5:-5));
    const base=new THREE.Mesh(new THREE.BoxGeometry(4.2,.2,3.2),wood);base.position.set(c.x,c.y-.1,c.z);scene.add(base);
    for(const x of [-1.8,1.8])for(const z of [-1.25,1.25]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,2.5,6),wood);post.position.set(c.x+x,c.y+1.15,c.z+z);scene.add(post);}
    const roof=new THREE.Mesh(new THREE.ConeGeometry(3,1.4,4),roofMat);roof.position.set(c.x,c.y+2.5,c.z);roof.rotation.y=Math.PI/4;scene.add(roof);
    const sign=new THREE.Mesh(new THREE.BoxGeometry(2,.55,.08),new THREE.MeshStandardMaterial({color:0x263d2e}));sign.position.set(c.x,c.y+1.8,c.z+1.3);scene.add(sign);
  });
  const lampMat=new THREE.MeshStandardMaterial({color:0xe0bf78,emissive:0xffbd58,emissiveIntensity:1.5});
  for(let i=0;i<20;i++){
    const u=(i+1)/22,p=pathCurve.getPoint(u),tan=pathCurve.getTangent(u),ang=Math.atan2(tan.x,tan.z);
    const side=i%2?1:-1;const x=p.x+Math.cos(ang)*side*2.8,z=p.z-Math.sin(ang)*side*2.8;
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,2.5,5),wood);pole.position.set(x,p.y+1.15,z);scene.add(pole);
    const glow=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),lampMat);glow.position.set(x,p.y+2.45,z);scene.add(glow);
  }
  const top=pathCurve.getPoint(1);const plinth=new THREE.Mesh(new THREE.BoxGeometry(6,.65,5),new THREE.MeshStandardMaterial({color:0x827b6a,roughness:.75}));plinth.position.set(top.x,top.y-.3,top.z-4);scene.add(plinth);
  const shrine=new THREE.Group();const stone=new THREE.MeshStandardMaterial({color:0xb3a58a,roughness:.8});
  const body=new THREE.Mesh(new THREE.BoxGeometry(5,3.2,4),stone);body.position.y=1.6;shrine.add(body);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(3.8,2.1,4),new THREE.MeshStandardMaterial({color:0x80613c,roughness:.75}));roof.position.y=4.2;roof.rotation.y=Math.PI/4;shrine.add(roof);
  shrine.position.set(top.x,top.y,top.z-10);scene.add(shrine);
  const footprint=new THREE.Mesh(new THREE.BoxGeometry(1.1,.1,1.8),new THREE.MeshStandardMaterial({color:0xd9c9a1,roughness:.6}));footprint.position.set(top.x,top.y+.08,top.z-4);footprint.rotation.y=.2;scene.add(footprint);
}
function buildPhotoAtmosphere(){
  // Soft camera-space mist sprites add depth without the low-poly tree/rock look.
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(128,128,8,128,128,126);
  gradient.addColorStop(0,'rgba(255,255,255,.62)');
  gradient.addColorStop(.28,'rgba(240,247,244,.34)');
  gradient.addColorStop(.62,'rgba(230,240,236,.10)');
  gradient.addColorStop(1,'rgba(230,240,236,0)');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
  const texture=new THREE.CanvasTexture(canvas);
  for(let i=0;i<16;i++){
    const material=new THREE.SpriteMaterial({map:texture,transparent:true,opacity:THREE.MathUtils.randFloat(.025,.10),depthWrite:false,blending:THREE.NormalBlending});
    const sprite=new THREE.Sprite(material);
    sprite.position.set(THREE.MathUtils.randFloat(-28,28),THREE.MathUtils.randFloat(-10,10),THREE.MathUtils.randFloat(-34,-16));
    const size=THREE.MathUtils.randFloat(8,24);sprite.scale.set(size,size*.52,1);
    sprite.userData={speed:THREE.MathUtils.randFloat(.12,.48),baseOpacity:material.opacity,phase:Math.random()*6.28};
    camera.add(sprite);photoParticles.push(sprite);
  }
}
function updatePhotoScene(p,force=false){
  if(!photoFrames.length)return;
  let index=photoStages.findIndex((stage,i)=>p>=stage.at && p<(photoStages[i+1]?.at??1.01));
  if(index<0)index=photoStages.length-1;
  if(force||index!==currentPhotoStage){
    const next=activePhotoFrame===0?1:0;
    const frame=photoFrames[next],stage=photoStages[index];
    frame.style.backgroundImage='url("'+stage.image+'")';
    frame.style.backgroundPosition=stage.position;
    frame.classList.add('is-active');
    photoFrames[activePhotoFrame].classList.remove('is-active');
    activePhotoFrame=next;currentPhotoStage=index;
    const label=language==='si'?stage.title.si:stage.title.en;
    const detail=language==='si'?stage.detail.si:stage.detail.en;
    const caption=$('#photoCaptionText');if(caption)caption.textContent=label;
    const landmarkText=$('#landmarkName');if(landmarkText)landmarkText.textContent=label.split(' · ')[0];
    const landmarkDesc=$('#landmarkDesc');if(landmarkDesc)landmarkDesc.textContent=detail;
  }
  const yaw=camera?camera.rotation.y:0,pitch=camera?camera.rotation.x:0;
  const panX=THREE.MathUtils.clamp(-yaw*34,-48,48);
  const panY=THREE.MathUtils.clamp(pitch*18,-18,18);
  photoWorld?.style.setProperty('--pan-x',panX.toFixed(1)+'px');
  photoWorld?.style.setProperty('--pan-y',panY.toFixed(1)+'px');
  photoWorld?.style.setProperty('--cloud-strength',(0.25+p*.58).toFixed(2));
  photoWorld?.style.setProperty('--mist-strength',(0.12+p*.50).toFixed(2));
  photoWorld?.style.setProperty('--sun-strength',(Math.max(0,(p-.68)/.32)*.62).toFixed(2));
}
function progress(){
  const p=camera.position; let nearest=0,dist=Infinity;
  for(let i=0;i<pathSamples.length;i+=3){const d=p.distanceToSquared(pathSamples[i]);if(d<dist){dist=d;nearest=i/(pathSamples.length-1);}}
  return THREE.MathUtils.clamp(nearest,0,1);
}
function updateHud(){
  const p=progress(),pct=Math.round(p*100);ui.progressText.textContent=pct+'%';ui.progressFill.style.width=pct+'%';
  ui.altitude.textContent=Math.round(1243+977*p).toLocaleString()+' m';refreshLandmark();updatePhotoScene(p);
  if(p>.985&&!completed){completed=true;ui.arrivalModal.classList.remove('hidden');pauseGame(true);playBell();}
}
function startGame(event){
  if(event){event.preventDefault?.();event.stopPropagation?.();}
  if(started){if(paused)pauseGame(false);return;}
  try{
    if(!renderer||!camera||!pathCurve||!pathSamples.length) throw new Error('The 3D mountain is not ready yet. Please reload the page.');
    started=true;
    paused=false;
    camera.position.copy(pathCurve.getPoint(.01));
    camera.position.y+=1.7;
    camera.position.z+=.8;
    camera.rotation.set(0,0,0);
    ui.intro.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    ui.hud.style.zIndex='7';
    ui.hud.setAttribute('aria-hidden','false');
    if(innerWidth>700){
      ui.centerHint.classList.add('hidden');
      controls.lock();
    }else{
      ui.centerHint.classList.remove('hidden');
      ui.centerHint.innerHTML='<span class="keycap">▲</span><span>පහළ ඇති ඊතල ඔබා ඉදිරියට යන්න</span>';
    }
    updateHud();
    if(soundOn)startAmbient();
  }catch(error){
    started=false;
    showStartupError(error);
  }
}
function pauseGame(show=true){
  paused=show;if(show){controls?.unlock();ui.pauseModal.classList.remove('hidden');}else{ui.pauseModal.classList.add('hidden');if(innerWidth>700)controls.lock();}
}
function resetGame(){
  completed=false;paused=false;camera.position.copy(pathCurve.getPoint(.01));camera.position.y+=1.7;camera.position.z+=.8;camera.rotation.set(0,0,0);
  ui.arrivalModal.classList.add('hidden');ui.pauseModal.classList.add('hidden');updateHud();if(innerWidth>700)controls.lock();
}
function onResize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.35:1.8));}
function movePlayer(dt){
  if(!started||paused||completed)return;
  const speed=WORLD.playerSpeed*dt*(keys.ShiftLeft||keys.ShiftRight?1.35:1);
  let forward=(keys.KeyW||keys.ArrowUp||isTouchMoveActive('forward')?1:0)-(keys.KeyS||keys.ArrowDown||isTouchMoveActive('back')?1:0);
  let side=(keys.KeyD||keys.ArrowRight||isTouchMoveActive('right')?1:0)-(keys.KeyA||keys.ArrowLeft||isTouchMoveActive('left')?1:0);
  if(!forward&&!side)return;
  const dir=new THREE.Vector3();camera.getWorldDirection(dir);dir.y=0;dir.normalize();
  const right=new THREE.Vector3().crossVectors(dir,new THREE.Vector3(0,1,0)).normalize();
  const delta=dir.multiplyScalar(forward*speed).add(right.multiplyScalar(side*speed));
  footstepClock+=dt*Math.max(Math.abs(forward),Math.abs(side));if(footstepClock>.48){footstepClock=0;if(soundOn)playFootstep();}
  const next=camera.position.clone().add(delta);
  const nearest=closestPathPoint(next);if(nearest.distance>8.2){delta.multiplyScalar(.15);next.copy(camera.position).add(delta);}
  const ground=pathCurve.getPoint(nearest.u);const desiredY=ground.y+1.72;
  next.y=THREE.MathUtils.lerp(camera.position.y,desiredY,Math.min(1,dt*8));
  camera.position.copy(next);
}
function closestPathPoint(pos){let d=Infinity,u=0;for(let i=0;i<pathSamples.length;i+=2){let dd=pos.distanceToSquared(pathSamples[i]);if(dd<d){d=dd;u=i/(pathSamples.length-1);}}return {distance:Math.sqrt(d),u};}
function animate(){
  requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);
  if(scene){movePlayer(dt);updateHud();const time=clock.elapsedTime;photoParticles.forEach((particle)=>{particle.position.x+=particle.userData.speed*dt;if(particle.position.x>42)particle.position.x=-42;particle.material.opacity=particle.userData.baseOpacity*(.48+progress()*.95)*(.65+.35*Math.sin(time*.18+particle.userData.phase));});renderer.render(scene,camera);}
}

function initAudio(){
  if(audioCtx)return;audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  const master=audioCtx.createGain();master.gain.value=.24;master.connect(audioCtx.destination);
  const noiseBuffer=audioCtx.createBuffer(1,audioCtx.sampleRate*3,audioCtx.sampleRate);const data=noiseBuffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.13;
  const noise=audioCtx.createBufferSource();noise.buffer=noiseBuffer;noise.loop=true;
  const filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=620;
  ambientGain=audioCtx.createGain();ambientGain.gain.value=0;
  noise.connect(filter);filter.connect(ambientGain);ambientGain.connect(master);noise.start();
  const lfo=audioCtx.createOscillator(),lfoGain=audioCtx.createGain();lfo.frequency.value=.11;lfoGain.gain.value=80;lfo.connect(lfoGain);lfoGain.connect(filter.frequency);lfo.start();
}
function startAmbient(){initAudio();audioCtx.resume();ambientGain.gain.setTargetAtTime(.7,audioCtx.currentTime,1.2);}
function stopAmbient(){if(ambientGain&&audioCtx)ambientGain.gain.setTargetAtTime(0,audioCtx.currentTime,.4);}
function playFootstep(){
  if(!audioCtx)return;
  const now=audioCtx.currentTime,osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
  const filter=audioCtx.createBiquadFilter();osc.type='triangle';osc.frequency.setValueAtTime(92+Math.random()*22,now);osc.frequency.exponentialRampToValueAtTime(42,now+.13);
  filter.type='lowpass';filter.frequency.value=170;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.075,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.18);
  osc.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);osc.start(now);osc.stop(now+.19);
}
function playBell(){if(!soundOn)return;initAudio();audioCtx.resume();const now=audioCtx.currentTime;[0,2.7].forEach((offset)=>{const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.setValueAtTime(512,now+offset);osc.frequency.exponentialRampToValueAtTime(480,now+offset+3);gain.gain.setValueAtTime(.0001,now+offset);gain.gain.exponentialRampToValueAtTime(.17,now+offset+.03);gain.gain.exponentialRampToValueAtTime(.0001,now+offset+4.5);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(now+offset);osc.stop(now+offset+4.6);});}

// The primary action opens the genuine 360° route, not the earlier photo slideshow.
const REAL_360_URL='https://hikingtrailview.com/en/adams-peak-virtuelle-360-panoramatour/';
const realTourPanel=$('#realTour');
const realTourFrame=$('#realTourFrame');
function openRealTour(){
  ui.intro.classList.add('hidden');
  ui.hud.classList.add('hidden');
  realTourPanel.classList.remove('hidden');
  if(!realTourFrame.dataset.loaded){
    realTourFrame.src=REAL_360_URL;
    realTourFrame.dataset.loaded='true';
  }
  if(soundOn)startAmbient();
}
function closeRealTour(){
  realTourPanel.classList.add('hidden');
  ui.intro.classList.remove('hidden');
  stopAmbient();
}
ui.start.addEventListener('click',openRealTour);
$('#closeRealTour').addEventListener('click',closeRealTour);
$('#openFullTour').href=REAL_360_URL;
$('#openFullTour').addEventListener('click',()=>{ if(soundOn)stopAmbient(); });

$('#pauseBtn').addEventListener('click',()=>pauseGame(true));$('#continueBtn').addEventListener('click',()=>pauseGame(false));
$('#restartBtn').addEventListener('click',resetGame);$('#startOverBtn').addEventListener('click',resetGame);$('#lookAgainBtn').addEventListener('click',()=>{ui.arrivalModal.classList.add('hidden');ui.pauseModal.classList.add('hidden');paused=false;if(innerWidth>700)controls.lock();});
$('#mapBtn').addEventListener('click',()=>{paused=true;controls?.unlock();ui.mapModal.classList.remove('hidden');});
function toggleLanguage(){
  language=language==='en'?'si':'en';
  applyLanguage();
  if(currentPhotoStage>=0&&camera&&pathSamples.length)updatePhotoScene(progress(),true);
}
ui.langBtn.addEventListener('click',toggleLanguage);
$('#realTourLangBtn').addEventListener('click',toggleLanguage);
$('#fullscreenBtn').addEventListener('click',async()=>{
  try{
    if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.();
    else await document.exitFullscreen?.();
  }catch(error){console.warn('Fullscreen unavailable on this browser',error);}
});
function toggleAmbientSound(){
  soundOn=!soundOn;
  ui.soundBtn.textContent=soundOn?'♫':'♪';
  ui.soundBtn.style.color=soundOn?'#f0d9a2':'';
  const tourSound=$('#realTourSoundBtn');
  if(tourSound){tourSound.textContent=soundOn?'♫ ON':'♫';tourSound.classList.toggle('is-on',soundOn);}
  if(soundOn){if(started||!realTourPanel.classList.contains('hidden'))startAmbient();}
  else stopAmbient();
}
ui.soundBtn.addEventListener('click',toggleAmbientSound);
$('#realTourSoundBtn').addEventListener('click',toggleAmbientSound);
$('#tourFullscreenBtn').addEventListener('click',async()=>{
  try{
    if(!document.fullscreenElement)await realTourPanel.requestFullscreen?.();
    else await document.exitFullscreen?.();
  }catch(error){console.warn('Fullscreen unavailable',error);}
});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.close;$('#'+id).classList.add('hidden');if(id==='mapModal'){paused=false;if(innerWidth>700)controls.lock();}}));
$('#creditsBtn').addEventListener('click',()=>$('#creditsPanel').classList.toggle('hidden'));$('#creditsClose').addEventListener('click',()=>$('#creditsPanel').classList.add('hidden'));
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Escape'&&started&&!paused&&!completed&&innerWidth<=700)pauseGame(true);});
document.addEventListener('keyup',e=>{keys[e.code]=false;});
// Reliable mobile D-pad input: hold to walk, a short tap gives a visible step.
document.querySelectorAll('[data-move]').forEach(btn=>{
  const key=btn.dataset.move;
  touchButtons.set(key,btn);
  const press=e=>{
    if(e.cancelable)e.preventDefault();
    moveTouch[key]=true;
    btn.classList.add('is-pressed');
    try{btn.setPointerCapture(e.pointerId);}catch(_){}
  };
  const release=e=>{
    if(e?.cancelable)e.preventDefault();
    moveTouch[key]=false;
    // Do not discard a short tap between animation frames. Continue the step briefly.
    touchPulseUntil[key]=Math.max(touchPulseUntil[key]||0,performance.now()+420);
    btn.classList.remove('is-pressed');
  };
  btn.addEventListener('pointerdown',press,{passive:false});
  btn.addEventListener('pointerup',release,{passive:false});
  btn.addEventListener('pointercancel',release,{passive:false});
  btn.addEventListener('lostpointercapture',()=>{moveTouch[key]=false;});
  // Click fallback covers browsers that dispatch click but suppress Pointer Events.
  btn.addEventListener('click',()=>{
    touchPulseUntil[key]=Math.max(touchPulseUntil[key]||0,performance.now()+420);
    btn.classList.add('is-pressed');
    setTimeout(()=>btn.classList.remove('is-pressed'),130);
  });
});
window.addEventListener('pointerup',()=>{Object.keys(moveTouch).forEach(key=>moveTouch[key]=false);});
window.addEventListener('blur',()=>{
  Object.keys(moveTouch).forEach(key=>moveTouch[key]=false);
  touchButtons.forEach(btn=>btn.classList.remove('is-pressed'));
});
// Landscape drag controls are bound only after the WebGL canvas exists.
let sceneLookPointer=null;
function bindSceneTouchLook(){
  const canvas=renderer?.domElement;
  if(!canvas||canvas.dataset.touchLookBound==='true')return;
  canvas.dataset.touchLookBound='true';
  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'&&e.pointerType!=='pen')return;
    if(e.target.closest?.('.mobile-controls,.hud-left,.hud-right,.topbar,.modal,.credits,.credits-panel'))return;
    sceneLookPointer={id:e.pointerId,x:e.clientX,y:e.clientY};
    try{canvas.setPointerCapture(e.pointerId);}catch(_){}
  },{passive:true});
  canvas.addEventListener('pointermove',e=>{
    if(!sceneLookPointer||sceneLookPointer.id!==e.pointerId||!started||paused)return;
    const dx=e.clientX-sceneLookPointer.x,dy=e.clientY-sceneLookPointer.y;
    sceneLookPointer={id:e.pointerId,x:e.clientX,y:e.clientY};
    camera.rotation.order='YXZ';
    camera.rotation.y-=dx*.0048;
    camera.rotation.x=Math.max(-1.05,Math.min(1.05,camera.rotation.x-dy*.0035));
  });
  const stopLook=e=>{if(!e||sceneLookPointer?.id===e.pointerId)sceneLookPointer=null;};
  canvas.addEventListener('pointerup',stopLook);
  canvas.addEventListener('pointercancel',stopLook);
  canvas.addEventListener('lostpointercapture',stopLook);
}
const lookPad=$('.look-ring');let lookLast=null;
lookPad.addEventListener('pointerdown',e=>{e.preventDefault();lookLast={x:e.clientX,y:e.clientY};try{lookPad.setPointerCapture(e.pointerId);}catch(_){}},{passive:false});
lookPad.addEventListener('pointermove',e=>{if(!lookLast||!started||paused)return;const dx=e.clientX-lookLast.x,dy=e.clientY-lookLast.y;lookLast={x:e.clientX,y:e.clientY};camera.rotation.order='YXZ';camera.rotation.y-=dx*.006;camera.rotation.x=Math.max(-1.15,Math.min(1.15,camera.rotation.x-dy*.0045));});
lookPad.addEventListener('pointerup',()=>lookLast=null);lookPad.addEventListener('pointercancel',()=>lookLast=null);

async function loadThree(){
  const sources=[
    'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
    'https://unpkg.com/three@0.160.0/build/three.module.js',
    'https://esm.sh/three@0.160.0'
  ];
  let lastError;
  for(const source of sources){try{return await import(source);}catch(error){lastError=error;console.warn('3D engine source failed:',source,error);}}
  throw lastError||new Error('Unable to load the 3D engine.');
}
function showStartupError(error){
  console.error('Sri Pada experience could not start:',error);
  ui.loading.classList.add('hidden');
  const notice=document.createElement('div');
  notice.className='startup-error';
  notice.innerHTML='<div class="startup-error-card"><span class="startup-error-mark">!</span><h2>3D experience could not start</h2><p>The browser could not load the 3D scene. Check your internet connection, reload the page, or try the latest Google Chrome with hardware acceleration enabled.</p><button type="button" id="retryExperience">Try again</button><small>Technical detail: '+String(error?.message||error).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'</small></div>';
  document.body.appendChild(notice);
  $('#retryExperience').addEventListener('click',()=>location.reload());
}
function boot(){
  // The primary 360° tour is hosted remotely; do not require WebGL or a 3D engine
  // just to show the landing page or open the real panoramic route.
  applyLanguage();
  window.__sripadaReady=true;
  ui.loading.classList.add('hidden');
  clearTimeout(window.__sripadaBootWatchdog);
}
boot();