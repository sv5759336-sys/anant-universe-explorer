let THREE, OrbitControls;
try{
  THREE=await import('three');
  ({OrbitControls}=await import('three/addons/controls/OrbitControls.js'));
}catch(error){
  THREE=undefined;OrbitControls=undefined;
  console.warn('Three.js could not be loaded; using the built-in interactive 3D projection.',error);
}

const objects = [
  {id:'sun',name:'Sun',type:'Star',color:0xffbd63,radius:1.2,orbit:0,period:0,description:'The G-type main-sequence star at the centre of the Solar System.',facts:{'Classification':'G2V','Mean radius':'696,340 km','Age':'About 4.6 billion years'},source:'https://science.nasa.gov/sun/'},
  {id:'mercury',name:'Mercury',type:'Planet',color:0xa99a8b,radius:.24,orbit:2.2,period:88,description:'The smallest planet and the closest planet to the Sun.',facts:{'Mean radius':'2,440 km','Orbital period':'88 Earth days','Moons':'0'},source:'https://science.nasa.gov/mercury/'},
  {id:'venus',name:'Venus',type:'Planet',color:0xe6b879,radius:.36,orbit:3.3,period:224.7,description:'A rocky planet with a dense carbon-dioxide atmosphere and extreme surface temperatures.',facts:{'Mean radius':'6,052 km','Orbital period':'224.7 Earth days','Moons':'0'},source:'https://science.nasa.gov/venus/'},
  {id:'earth',name:'Earth',type:'Planet',color:0x438ab7,radius:.39,orbit:4.7,period:365.25,description:'The only world currently known to support life. Its surface is mostly covered by liquid water.',facts:{'Mean radius':'6,371 km','Orbital period':'365.25 days','Natural satellites':'1'},source:'https://science.nasa.gov/earth/'},
  {id:'moon',name:'Moon',type:'Moon',color:0xb8bec9,radius:.12,orbit:5.25,period:27.3,parent:'earth',description:'Earth’s only natural satellite. The Moon’s phases repeat on a synodic cycle of about 29.5 days.',facts:{'Mean radius':'1,737 km','Mean distance from Earth':'384,400 km','Orbital period':'27.3 days'},source:'https://science.nasa.gov/moon/'},
  {id:'mars',name:'Mars',type:'Planet',color:0xd56e50,radius:.3,orbit:6.1,period:687,description:'A cold desert world with a thin atmosphere and evidence of ancient liquid-water environments.',facts:{'Mean radius':'3,390 km','Orbital period':'687 Earth days','Known moons':'2'},source:'https://science.nasa.gov/mars/'},
  {id:'jupiter',name:'Jupiter',type:'Planet',color:0xd4ad83,radius:.82,orbit:8.2,period:4333,description:'The largest planet in the Solar System, a gas giant with a system of many moons.',facts:{'Mean radius':'69,911 km','Orbital period':'11.86 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/jupiter/'},
  {id:'europa',name:'Europa',type:'Moon',color:0xc9c5b6,radius:.16,orbit:9.15,period:3.55,parent:'jupiter',description:'An icy moon of Jupiter. Evidence indicates a global subsurface ocean may exist beneath its ice shell.',facts:{'Mean radius':'1,561 km','Host planet':'Jupiter','Orbital period':'3.55 Earth days'},source:'https://science.nasa.gov/jupiter/moons/europa/'},
  {id:'saturn',name:'Saturn',type:'Planet',color:0xd9c38f,radius:.68,orbit:10.4,period:10759,hasRings:true,description:'A gas giant famous for its broad ring system, made mostly of water-ice particles.',facts:{'Mean radius':'58,232 km','Orbital period':'29.45 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/saturn/'},
  {id:'titan',name:'Titan',type:'Moon',color:0xd69b5a,radius:.2,orbit:11.35,period:15.95,parent:'saturn',description:'Saturn’s largest moon, with a dense nitrogen-rich atmosphere and stable surface lakes of liquid hydrocarbons.',facts:{'Mean radius':'2,575 km','Host planet':'Saturn','Orbital period':'15.95 Earth days'},source:'https://science.nasa.gov/saturn/moons/titan/'},
  {id:'uranus',name:'Uranus',type:'Planet',color:0x87c9d1,radius:.49,orbit:12.3,period:30687,description:'An ice giant that rotates with an extreme axial tilt compared with most planets.',facts:{'Mean radius':'25,362 km','Orbital period':'84 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/uranus/'},
  {id:'neptune',name:'Neptune',type:'Planet',color:0x5577dc,radius:.47,orbit:14.1,period:60190,description:'A distant ice giant. Its position and appearance in this scene are illustrative, not an ephemeris.',facts:{'Mean radius':'24,622 km','Orbital period':'164.8 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/neptune/'},
  {id:'sirius',name:'Sirius',type:'Star',color:0xcadfff,radius:.64,deep:true,description:'The brightest star in Earth’s night sky by apparent visual magnitude; it is a binary star system.',facts:{'Distance':'About 8.6 light-years','Constellation':'Canis Major','System':'Sirius A and Sirius B'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=Sirius'},
  {id:'proxima',name:'Proxima Centauri',type:'Star',color:0xf58d70,radius:.39,deep:true,description:'The nearest known stellar neighbour to the Sun, part of the Alpha Centauri system.',facts:{'Distance':'About 4.24 light-years','Type':'Red dwarf','Constellation':'Centaurus'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=Proxima%20Centauri'},
  {id:'orion',name:'Orion Nebula',type:'Nebula',color:0x9878e8,radius:1.08,deep:true,description:'A nearby region of active star formation visible in the constellation Orion.',facts:{'Distance':'About 1,344 light-years','Catalogue':'M42','Type':'Diffuse nebula'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=M%2042'},
  {id:'andromeda',name:'Andromeda Galaxy',type:'Galaxy',color:0x84a8ec,radius:1.3,deep:true,description:'The nearest large spiral galaxy to the Milky Way. Its map position in this view is illustrative.',facts:{'Distance':'About 2.5 million light-years','Catalogue':'M31','Type':'Barred spiral galaxy'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=M%2031'},
  {id:'milky-way',name:'Milky Way',type:'Galaxy',color:0x9c80eb,radius:1.5,deep:true,description:'The barred spiral galaxy that contains the Solar System. The Sun lies in the Orion Spur.',facts:{'Estimated diameter':'About 100,000 light-years','Type':'Barred spiral galaxy','Solar location':'Orion Spur'},source:'https://science.nasa.gov/universe/galaxies/types/'}
];
const $ = selector => document.querySelector(selector);
const sceneState = {view:'solar',selected:null,paused:false,elapsed:0,meshes:new Map(),orbitControls:null,renderer:null,scene:null,camera:null,fallback:null};
let toastTimer;
let deferredInstallPrompt=null;

function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3200)}
function announce(message){$('#status').textContent=message}
function setPage(name){
  const map=name==='Universe Map';
  $('#dashboard-view').classList.toggle('hidden',name!=='Dashboard');
  $('#map-view').classList.toggle('hidden',!map);
  $('#page-view').classList.toggle('hidden',name==='Dashboard'||map);
  document.querySelectorAll('.nav-item').forEach(button=>button.classList.toggle('active',button.dataset.page===name));
  const titles={'Dashboard':['Explore beyond limits.','A 3D gateway to our Solar System and the wider Universe.'],'Universe Map':['Universe Map','Navigate supported objects in a single interactive 3D scene.'],'Explore':['Explore the catalogue','Choose a documented object and continue your journey in 3D.'],'Space News':['Space News','A real NASA Astronomy Picture of the Day, with its source and publication date.'],'Discoveries':['Discoveries','Explore selected, source-linked objects. This is not a real-time discovery feed.'],'Observation & Events':['Observation & Events','Find official event resources; local visibility and forecasts are not calculated here.'],'AI Assistant':['ANANT AI','Ask about the selected object or give a supported 3D navigation command.'],'Settings':['Settings','Manage the experience and review its data limitations.'],'About ANANT':['About ANANT','A transparent, 3D-first Universe exploration application.']};
  const [title,subtitle]=titles[name]||[name,'Explore documented astronomy through one connected 3D experience.'];
  $('#page-title').textContent=title;$('#page-subtitle').textContent=subtitle;
  if(name!=='Dashboard'&&!map)renderPage(name);
  if(map){resizeRenderer();requestAnimationFrame(()=>sceneState.orbitControls?.update())}
  if(innerWidth<800)$('#sidebar').classList.remove('mobile-open');
}
function renderPage(name){
  const view=$('#page-view');
  const intro=text=>`<p class="page-intro">${text}</p>`;
  const card=(eyebrow,title,body,extra='')=>`<article class="content-card"><p class="eyebrow">${eyebrow}</p><h3>${title}</h3>${body}${extra}</article>`;
  if(name==='Explore'){
    view.innerHTML=`${intro('Select a category or object. Each supported destination opens in the same 3D map; the drawing is illustrative and does not imply catalogue completeness.')}<div class="page-grid">${objects.map(o=>card(o.type.toUpperCase(),o.name,`<p>${o.description}</p>`,`<button data-select="${o.id}">Open in 3D ↗</button>`)).join('')}</div>`;
  }else if(name==='Discoveries'){
    const featured=objects.filter(o=>['andromeda','orion','europa','titan','proxima'].includes(o.id));
    view.innerHTML=`${intro('This curated sample contains established objects, not a feed of newly announced findings. Use each linked source to check current scientific information.')}<div class="page-grid">${featured.map(o=>card('CATALOGUE OBJECT',o.name,`<p>${o.description}</p><p><a href="${o.source}" target="_blank" rel="noreferrer">Verify at source ↗</a></p>`,`<button data-select="${o.id}">Explore in 3D</button>`)).join('')}</div>`;
  }else if(name==='Space News'){
    view.innerHTML=`${intro('NASA APOD is an official NASA astronomy feature, not a general news feed. The image, explanation, date and source below are fetched live when available.')}<div class="page-grid"><article class="content-card wide-card"><p class="eyebrow">NASA · ASTRONOMY PICTURE OF THE DAY</p><h3 id="apod-title">Loading NASA APOD…</h3><div id="apod-content" class="page-intro">Connecting to api.nasa.gov. Internet access is required.</div></article>${card('OFFICIAL SOURCES','NASA News','<p>Read original NASA mission and science announcements.</p>','<p><a href="https://www.nasa.gov/news/" target="_blank" rel="noreferrer">Open NASA News ↗</a></p>')}${card('OFFICIAL SOURCES','ISRO Updates','<p>Read releases from the Indian Space Research Organisation.</p>','<p><a href="https://www.isro.gov.in/Updates.html" target="_blank" rel="noreferrer">Open ISRO Updates ↗</a></p>')}${card('OFFICIAL SOURCES','ESA Newsroom','<p>Read European Space Agency news and mission updates.</p>','<p><a href="https://www.esa.int/Newsroom" target="_blank" rel="noreferrer">Open ESA Newsroom ↗</a></p>')}</div>`;
    loadApod();
  }else if(name==='Observation & Events'){
    view.innerHTML=`${intro('Astronomical events depend on date and observing location. This starter links to official event references rather than inventing event schedules or visibility forecasts.')}<div class="page-grid">${card('OBSERVING','NASA Skywatching','<p>Monthly observing highlights and practical viewing guidance from NASA.</p>','<p><a href="https://science.nasa.gov/skywatching/" target="_blank" rel="noreferrer">View NASA Skywatching ↗</a></p>')}${card('EVENTS','Eclipses','<p>Consult NASA’s eclipse resources for calculations, maps and viewing safety.</p>','<p><a href="https://eclipse.gsfc.nasa.gov/" target="_blank" rel="noreferrer">View NASA eclipse resources ↗</a></p>')}${card('OBSERVING','Meteor showers','<p>Dates and visibility vary by year, time and location. Verify the current calendar.</p>','<p><a href="https://www.imo.net/" target="_blank" rel="noreferrer">International Meteor Organization ↗</a></p>')}</div>`;
  }else if(name==='AI Assistant'){
    view.innerHTML=`${intro('This key-free build provides a local astronomy guide and map-command parser; it is not connected to a generative AI model. The dock stays available throughout the app.')}<div class="page-grid">${card('ASK A QUESTION','Context-aware answers','<p>Questions about the selected object use the available catalogue facts and link back to its source. General answers are limited to verified built-in explanations.</p>')}${card('NAVIGATE','Control the 3D map','<p>Try “take me to Mars”, “show the Moon”, “show the Milky Way”, “return to Earth”, “pause” or “resume”.</p>')}${card('DATA HONESTY','No invented current facts','<p>Live AI, voice responses, and open-ended research answers require a model service and a privately configured API key. None is bundled or implied.</p>')}</div>`;
  }else if(name==='Settings'){
    view.innerHTML=`${intro('Install ANANT on your phone from this page. The app shell is cached for offline startup; live NASA content still needs internet.')}<div class="page-grid">${card('INSTALL','Add ANANT to your phone','<p>Android: open this site in Chrome and choose Install app from the browser menu. iPhone: open in Safari, tap Share, then Add to Home Screen.</p>','<button data-install>Install / show instructions</button>')}${card('DISPLAY','3D-only mode','<p>ANANT uses a rotatable 3D scene. There is no 2D map or street-view fallback in this application.</p>')}${card('MOTION','Planet animation','<p>Use the Pause control in Universe Map to stop or resume illustrative orbital motion.</p>','<button data-motion>Toggle motion</button>')}${card('DATA','Source and coverage','<p>Built-in facts link to NASA or SIMBAD references. Object lists are curated samples, not exhaustive, and scene scale and positioning are not scientific ephemerides.</p>')}</div>`;
  }else if(name==='About ANANT'){
    view.innerHTML=`${intro('ANANT (अनंत) is a 3D-first exploration interface designed to make documented objects easier to discover, inspect and understand.')}<div class="page-grid">${card('VISION','Explore with curiosity','<p>Navigate supported worlds, stars and deep-sky objects in one interface, with source-linked facts and clear uncertainty.</p>')}${card('3D EXPERIENCE','One interactive scene','<p>Three.js renders procedural artwork, selection and camera controls. Procedural visuals are illustrative—not fetched photographs or scientifically accurate surface maps.</p>')}${card('LIMITS','What this is not','<p>This package does not claim complete Universe coverage, street-level Earth imagery, real-time satellite tracking, computed ephemerides, live discovery feeds or a connected generative AI.</p>')}</div>`;
  }else view.innerHTML=`${intro('This section is part of the integrated ANANT application.')}<div class="page-grid">${card('ANANT','3D Universe exploration','<p>Continue exploring source-linked objects using the persistent 3D map.</p>','<button data-page="Universe Map">Open Universe Map ↗</button>')}</div>`;
  view.querySelectorAll('[data-select]').forEach(button=>button.addEventListener('click',()=>{setPage('Universe Map');selectObject(button.dataset.select,true)}));
  view.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>setPage(button.dataset.page)));
  view.querySelector('[data-motion]')?.addEventListener('click',toggleMotion);
  view.querySelector('[data-install]')?.addEventListener('click',installApp);
}
function installApp(){
  if(deferredInstallPrompt){
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(choice=>{
      if(choice.outcome==='accepted')toast('ANANT is being installed on this device.');
      deferredInstallPrompt=null;
    }).catch(error=>{console.warn('PWA install prompt failed.',error);toast('Use your browser’s Install app option to install ANANT.')});
    return;
  }
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent);
  toast(ios?'In Safari, tap Share, then choose Add to Home Screen.':'Open the browser menu and choose Install app or Add to Home Screen.');
}
async function loadApod(){
  const title=$('#apod-title'),content=$('#apod-content');
  if(!title||!content)return;
  try{
    const response=await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
    if(!response.ok)throw new Error(`NASA APOD returned HTTP ${response.status}`);
    const data=await response.json();
    title.textContent=data.title||'NASA Astronomy Picture of the Day';
    const media=data.media_type==='image'&&data.url?`<img class="apod-image" src="${escapeHtml(data.url)}" alt="${escapeHtml(data.title||'NASA astronomy image')}">`:`<p><a href="${escapeHtml(data.url||'https://apod.nasa.gov/apod/astropix.html')}" target="_blank" rel="noreferrer">Open NASA media ↗</a></p>`;
    content.innerHTML=`<p class="eyebrow">PUBLISHED ${escapeHtml(data.date||'DATE NOT PROVIDED')} · NASA APOD</p>${media}<p>${escapeHtml(data.explanation||'NASA did not provide an explanation for this entry.')}</p><p><a href="https://apod.nasa.gov/apod/astropix.html" target="_blank" rel="noreferrer">Original NASA APOD ↗</a></p>`;
  }catch(error){title.textContent='NASA APOD unavailable';content.textContent=`Could not load NASA’s live APOD (${error.message}). Check your connection or open the official archive.`;content.insertAdjacentHTML('beforeend',' <a href="https://apod.nasa.gov/apod/astropix.html" target="_blank" rel="noreferrer">Open NASA APOD ↗</a>');}
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}

function canvasTexture(id,color){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;
  const ctx=canvas.getContext('2d');const base=new THREE.Color(color);
  ctx.fillStyle=`#${base.getHexString()}`;ctx.fillRect(0,0,512,256);
  let seed=id.split('').reduce((sum,char)=>sum+char.charCodeAt(0),0)||1;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const hue=(base.getHSL({}).h*360+360)%360;
  for(let i=0;i<36;i++){
    const x=random()*512,y=random()*256,w=12+random()*85,h=3+random()*17;
    ctx.fillStyle=`hsla(${(hue+random()*48-24+360)%360},${28+random()*40}%,${23+random()*38}%,${.22+random()*.42})`;
    ctx.beginPath();ctx.ellipse(x,y,w,h,random()*2,0,Math.PI*2);ctx.fill();
  }
  for(let i=0;i<7000;i++){ctx.fillStyle=`rgba(255,255,255,${random()*.09})`;ctx.fillRect(random()*512,random()*256,1,1)}
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}
function initScene(){
  if(!THREE){initFallbackScene();return}
  const mount=$('#three-canvas');
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x050914);
  const camera=new THREE.PerspectiveCamera(48,1,.1,1800);camera.position.set(13,11,19);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  mount.appendChild(renderer.domElement);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.065;controls.minDistance=2.2;controls.maxDistance=160;controls.target.set(0,0,0);
  scene.add(new THREE.AmbientLight(0x8292bf,.75));
  const sunLight=new THREE.PointLight(0xffd49a,165,180,1.35);scene.add(sunLight);
  const starPositions=new Float32Array(6500*3);
  for(let i=0;i<starPositions.length;i+=3){const radius=50+Math.random()*800;const theta=Math.random()*Math.PI*2;const phi=Math.acos(2*Math.random()-1);starPositions[i]=radius*Math.sin(phi)*Math.cos(theta);starPositions[i+1]=radius*Math.cos(phi);starPositions[i+2]=radius*Math.sin(phi)*Math.sin(theta)}
  const starGeometry=new THREE.BufferGeometry();starGeometry.setAttribute('position',new THREE.BufferAttribute(starPositions,3));
  const stars=new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0xb7c9f1,size:.55,sizeAttenuation:true,transparent:true,opacity:.8}));scene.add(stars);
  for(let i=0;i<objects.length;i++){
    const object=objects[i];const group=new THREE.Group();group.name=object.id;group.userData.objectId=object.id;scene.add(group);
    const radius=object.deep?object.radius:object.radius;
    const material=new THREE.MeshStandardMaterial({map:canvasTexture(object.id,object.color),roughness:.88,metalness:0});
    const sphere=new THREE.Mesh(new THREE.SphereGeometry(radius,40,28),material);sphere.userData.objectId=object.id;group.add(sphere);
    if(object.id==='sun'){sphere.material.emissive=new THREE.Color(0xff841e);sphere.material.emissiveIntensity=1.15;const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture(),color:0xffb55b,transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(4.5,4.5,1);group.add(glow)}
    if(object.hasRings){const ring=new THREE.Mesh(new THREE.RingGeometry(radius*1.35,radius*2,72),new THREE.MeshBasicMaterial({color:0xd5be91,side:THREE.DoubleSide,transparent:true,opacity:.62}));ring.rotation.x=Math.PI/2.5;group.add(ring)}
    if(object.type==='Galaxy'||object.type==='Nebula'){const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture(),color:object.color,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));halo.scale.set(radius*4,radius*4,1);group.add(halo)}
    if(object.orbit>0){const orbit=new THREE.Mesh(new THREE.RingGeometry(object.orbit-.009,object.orbit+.009,160),new THREE.MeshBasicMaterial({color:0x8c97af,side:THREE.DoubleSide,transparent:true,opacity:.18}));orbit.rotation.x=Math.PI/2;scene.add(orbit)}
    sceneState.meshes.set(object.id,group);
  }
  // Curated deep-sky locations are a visual index, not measured 3D distances.
  sceneState.meshes.get('sirius').position.set(11,7,-4);
  sceneState.meshes.get('proxima').position.set(-10,5,-8);
  sceneState.meshes.get('orion').position.set(-8,-3,-11);
  sceneState.meshes.get('andromeda').position.set(12,5,-13);
  sceneState.meshes.get('milky-way').position.set(-11,-5,-16);
  sceneState.scene=scene;sceneState.camera=camera;sceneState.renderer=renderer;sceneState.orbitControls=controls;
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
  renderer.domElement.addEventListener('click',event=>{
    const rect=renderer.domElement.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
    raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects([...sceneState.meshes.values()].flatMap(group=>group.children),true);
    const id=hits.map(hit=>hit.object.userData.objectId||hit.object.parent?.userData.objectId).find(Boolean);if(id)selectObject(id,true);
  });
  resizeRenderer();animate();
}
function initFallbackScene(){
  const mount=$('#three-canvas'),canvas=document.createElement('canvas'),context=canvas.getContext('2d');
  $('#status').textContent='3D PROJECTION READY';
  $('#stage-mode').textContent='SOLAR SYSTEM · 3D PROJECTION';
  canvas.setAttribute('aria-label','Interactive 3D projection of selected celestial objects');
  mount.replaceChildren(canvas);
  sceneState.fallback={canvas,context,yaw:-.32,pitch:.16,zoom:30,target:{x:0,y:0,z:0},hits:[],stars:Array.from({length:220},()=>({x:Math.random(),y:Math.random(),size:Math.random()*1.5+.25,alpha:Math.random()*.7+.18}))};
  canvas.addEventListener('pointerdown',event=>{canvas.setPointerCapture(event.pointerId);sceneState.fallback.drag={x:event.clientX,y:event.clientY,moved:false}});
  canvas.addEventListener('pointermove',event=>{const state=sceneState.fallback;if(!state.drag)return;const dx=event.clientX-state.drag.x,dy=event.clientY-state.drag.y;if(Math.abs(dx)+Math.abs(dy)>2)state.drag.moved=true;state.yaw+=dx*.008;state.pitch=Math.max(-1.35,Math.min(1.35,state.pitch+dy*.008));state.drag.x=event.clientX;state.drag.y=event.clientY;drawFallback()});
  canvas.addEventListener('pointerup',event=>{const state=sceneState.fallback,drag=state.drag;state.drag=null;if(drag&&!drag.moved){const rect=canvas.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;const hit=[...state.hits].reverse().find(item=>Math.hypot(item.x-x,item.y-y)<Math.max(item.radius+8,15));if(hit)selectObject(hit.object.id,true)}});
  canvas.addEventListener('wheel',event=>{event.preventDefault();sceneState.fallback.zoom=Math.max(8,Math.min(140,sceneState.fallback.zoom*Math.exp(event.deltaY*.001)));drawFallback()},{passive:false});
  drawFallback();animateFallback();
}
function fallbackPositions(){
  const positions=new Map([['sun',{x:0,y:0,z:0}]]);
  for(const object of objects){
    if(object.id==='sun'||object.deep)continue;
    const angle=sceneState.elapsed*(object.id==='moon'||object.id==='europa'||object.id==='titan'?4:1)+object.orbit*.48;
    const parent=object.parent?positions.get(object.parent)||{x:0,y:0,z:0}:{x:0,y:0,z:0};
    positions.set(object.id,{x:parent.x+Math.cos(angle)*object.orbit,y:object.id==='uranus'?.12:0,z:parent.z+Math.sin(angle)*object.orbit});
  }
  positions.set('sirius',{x:11,y:7,z:-4});positions.set('proxima',{x:-10,y:5,z:-8});positions.set('orion',{x:-8,y:-3,z:-11});positions.set('andromeda',{x:12,y:5,z:-13});positions.set('milky-way',{x:-11,y:-5,z:-16});
  return positions;
}
function drawFallback(){
  const state=sceneState.fallback;if(!state)return;
  const rect=$('#three-canvas').getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2),width=Math.max(1,rect.width),height=Math.max(1,rect.height);
  state.canvas.width=Math.round(width*dpr);state.canvas.height=Math.round(height*dpr);state.canvas.style.width=`${width}px`;state.canvas.style.height=`${height}px`;
  const ctx=state.context;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  const bg=ctx.createRadialGradient(width*.52,height*.48,5,width*.52,height*.48,Math.max(width,height)*.72);bg.addColorStop(0,'#111d36');bg.addColorStop(1,'#040813');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
  for(const star of state.stars){ctx.globalAlpha=star.alpha;ctx.fillStyle='#c8d7f3';ctx.beginPath();ctx.arc(star.x*width,star.y*height,star.size,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
  const viewObjects=objects.filter(object=>(sceneState.view==='deep')===Boolean(object.deep));
  const positions=fallbackPositions(),centerX=width/2,centerY=height/2,focal=Math.min(width,height)*1.25,cosY=Math.cos(state.yaw),sinY=Math.sin(state.yaw),cosP=Math.cos(state.pitch),sinP=Math.sin(state.pitch);
  const project=(position)=>{
    const x=position.x-state.target.x,y=position.y-state.target.y,z=position.z-state.target.z;
    const rx=x*cosY-z*sinY,rz=x*sinY+z*cosY,ry=y*cosP-rz*sinP,depth=y*sinP+rz*cosP;
    const distance=Math.max(3,state.zoom+depth);const scale=focal/distance;
    return {x:centerX+rx*scale,y:centerY-ry*scale,scale,depth};
  };
  state.hits=[];
  if(sceneState.view==='solar'){
    ctx.save();ctx.translate(centerX,centerY);ctx.strokeStyle='rgba(179,194,225,.2)';ctx.lineWidth=1;
    for(const object of objects.filter(item=>item.orbit&&!item.parent)){ctx.beginPath();for(let i=0;i<=120;i++){const angle=i/120*Math.PI*2,p=project({x:Math.cos(angle)*object.orbit,y:0,z:Math.sin(angle)*object.orbit});if(i===0)ctx.moveTo(p.x-centerX,p.y-centerY);else ctx.lineTo(p.x-centerX,p.y-centerY)}ctx.stroke()}
    ctx.restore();
  }
  const rendered=viewObjects.map(object=>({object,position:positions.get(object.id),projection:project(positions.get(object.id))})).sort((a,b)=>a.projection.depth-b.projection.depth);
  for(const {object,projection:p} of rendered){
    const radius=Math.max(object.radius*p.scale,object.type==='Planet'?2.4:3.2);
    if(object.hasRings){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.25);ctx.strokeStyle='rgba(232,210,157,.72)';ctx.lineWidth=Math.max(1,radius*.35);ctx.beginPath();ctx.ellipse(0,0,radius*1.9,radius*.67,0,0,Math.PI*2);ctx.stroke();ctx.restore()}
    const tint=THREE?`#${new THREE.Color(object.color).getHexString()}`:`#${Number(object.color).toString(16).padStart(6,'0')}`;
    const glow=ctx.createRadialGradient(p.x-radius*.36,p.y-radius*.42,Math.max(1,radius*.04),p.x,p.y,radius*1.35);
    glow.addColorStop(0,'#ffffff');glow.addColorStop(.13,tint);glow.addColorStop(.72,tint);glow.addColorStop(1,'#080d1a');
    ctx.fillStyle=glow;ctx.shadowColor=tint;ctx.shadowBlur=object.id==='sun'?radius*1.8:radius*.65;ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    if(sceneState.selected?.id===object.id){ctx.strokeStyle='#f0d48f';ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,radius+4,0,Math.PI*2);ctx.stroke()}
    ctx.fillStyle='#c3cee0';ctx.font='10px sans-serif';ctx.fillText(object.name,p.x+radius+4,p.y+3);
    state.hits.push({object,x:p.x,y:p.y,radius});
  }
}
function animateFallback(){
  if(!sceneState.fallback)return;
  if(!sceneState.paused){sceneState.elapsed+=.003;drawFallback()}
  requestAnimationFrame(animateFallback);
}
function glowTexture(){const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const ctx=canvas.getContext('2d');const gradient=ctx.createRadialGradient(64,64,3,64,64,63);gradient.addColorStop(0,'rgba(255,255,255,0.7)');gradient.addColorStop(.25,'rgba(255,255,255,0.28)');gradient.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);return new THREE.CanvasTexture(canvas)}
function resizeRenderer(){if(sceneState.fallback){drawFallback();return}if(!sceneState.renderer)return;const container=$('#three-canvas');const width=container.clientWidth,height=container.clientHeight;if(!width||!height)return;sceneState.renderer.setSize(width,height,false);sceneState.camera.aspect=width/height;sceneState.camera.updateProjectionMatrix()}
function animate(){
  requestAnimationFrame(animate);const {scene,camera,renderer,orbitControls}=sceneState;if(!scene)return;
  if(!sceneState.paused){sceneState.elapsed+=.003;for(const object of objects){if(object.deep||!object.orbit)continue;const group=sceneState.meshes.get(object.id);const relativeSpeed=object.id==='moon'||object.id==='europa'||object.id==='titan'?4:1;const angle=sceneState.elapsed*relativeSpeed+object.orbit*.48;const center=object.parent?sceneState.meshes.get(object.parent).position:new THREE.Vector3();group.position.set(center.x+Math.cos(angle)*object.orbit,object.id==='uranus'?-.12:0,center.z+Math.sin(angle)*object.orbit)}}
  orbitControls.update();renderer.render(scene,camera);
}
function selectObject(id,focus=false){
  const object=objects.find(item=>item.id===id);if(!object)return;
  sceneState.selected=object;$('#object-name').textContent=object.name;$('#object-type').textContent=`${object.type} · ${object.deep?'Deep Universe':'Solar System'}`;
  $('#object-summary').textContent=object.description;$('#object-facts').innerHTML=Object.entries(object.facts).map(([key,value])=>`<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
  $('#object-source').href=object.source;$('#object-source').textContent='Scientific source ↗';$('#focus-object').classList.remove('hidden');$('#assistant-context').textContent=`Exploring ${object.name} · ask a question or navigate`;
  document.querySelectorAll('.object-chip').forEach(chip=>chip.classList.toggle('selected',chip.dataset.id===id));
  if(focus)focusObject(object);
}
function focusObject(object){
  if(sceneState.fallback){focusFallback(object);return}
  const group=sceneState.meshes.get(object.id);if(!group)return;setPage('Universe Map');
  if(object.deep&&sceneState.view!=='deep')setView('deep');
  if(!object.deep&&sceneState.view!=='solar')setView('solar');
  const position=group.position.clone();const direction=sceneState.camera.position.clone().sub(sceneState.orbitControls.target).normalize();
  const distance=object.deep?Math.max(4,object.radius*5):Math.max(3,object.radius*5+2.5);
  const destination=position.clone().add(direction.multiplyScalar(distance));
  sceneState.orbitControls.target.copy(position);sceneState.camera.position.copy(destination);sceneState.orbitControls.update();
  $('#stage-mode').textContent=`${object.deep?'DEEP UNIVERSE':'SOLAR SYSTEM'} · 3D`;
}
function focusFallback(object){
  setPage('Universe Map');
  if(object.deep&&sceneState.view!=='deep')setView('deep');
  if(!object.deep&&sceneState.view!=='solar')setView('solar');
  const position=fallbackPositions().get(object.id);if(position)sceneState.fallback.target={...position};
  sceneState.fallback.zoom=object.deep?15:Math.max(8,13-object.radius*1.7);
  $('#stage-mode').textContent=`${object.deep?'DEEP UNIVERSE':'SOLAR SYSTEM'} · 3D`;
  drawFallback();
}
function setView(view){
  sceneState.view=view;document.querySelectorAll('.view-chip').forEach(button=>button.classList.toggle('active',button.dataset.view===view));
  if(sceneState.fallback){sceneState.fallback.target={x:0,y:0,z:0};sceneState.fallback.zoom=view==='deep'?30:30;drawObjects();drawFallback();return}
  for(const object of objects){const group=sceneState.meshes.get(object.id);group.visible=view==='deep'?object.deep:!object.deep}
  $('#stage-mode').textContent=`${view==='deep'?'DEEP UNIVERSE':'SOLAR SYSTEM'} · 3D`;
  sceneState.camera.position.set(view==='deep'?18:13,view==='deep'?13:11,view==='deep'?24:19);sceneState.orbitControls.target.set(0,0,0);sceneState.orbitControls.update();
  drawObjects();
}
function drawObjects(){
  const filter=$('#object-filter')?.value||'all';const visible=objects.filter(object=>(sceneState.view==='deep')===Boolean(object.deep)&&(filter==='all'||object.type===filter));
  $('#object-strip').innerHTML=visible.map(object=>`<button class="object-chip ${sceneState.selected?.id===object.id?'selected':''}" data-id="${object.id}"><strong>${object.name}</strong><span>${object.type}</span></button>`).join('');
  $('#object-strip').querySelectorAll('[data-id]').forEach(button=>button.addEventListener('click',()=>selectObject(button.dataset.id,true)));
}
function toggleMotion(){sceneState.paused=!sceneState.paused;const button=$('#toggle-motion');button.innerHTML=sceneState.paused?'▶ <span>Resume</span>':'Ⅱ <span>Pause</span>';toast(sceneState.paused?'Planet motion paused.':'Planet motion resumed.')}
function downloadData(){
  if(!sceneState.selected){toast('Select an object first to download its catalogue record.');return}
  const record={...sceneState.selected,source:sceneState.selected.source,visualRepresentation:'Procedural illustrative artwork; not an observed photograph.',scenePositioning:'Illustrative; not an ephemeris.',downloadedAt:new Date().toISOString()};
  const blob=new Blob([JSON.stringify(record,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`anant-${record.id}.json`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(`${record.name} catalogue record downloaded.`)
}
function downloadImage(){
  if(!sceneState.selected){toast('Select an object first to save its 3D view.');return}
  const canvas=sceneState.fallback?.canvas||sceneState.renderer?.domElement;
  if(!canvas){toast('The 3D renderer is not ready yet.');return}
  canvas.toBlob(blob=>{
    if(!blob){toast('Could not create an image from the current 3D view.');return}
    const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`anant-${sceneState.selected.id}-3d-view.png`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('3D scene image saved. It is an illustrative app render, not an observed photograph.');
  },'image/png');
}
function searchObject(query){
  const normalized=query.toLowerCase().trim();const found=objects.find(object=>object.name.toLowerCase()===normalized)||objects.find(object=>object.name.toLowerCase().includes(normalized));
  if(found){setPage('Universe Map');selectObject(found.id,true);return true}
  return false;
}
function answerAssistant(query){
  const text=query.toLowerCase().trim();if(!text)return;
  const navCommand=/take me to|show|go to|find|open|return to|zoom to|navigate to/.test(text);
  const target=objects.find(object=>text.includes(object.name.toLowerCase()));
  if(navCommand&&target){setPage('Universe Map');selectObject(target.id,true);toast(`Navigating to ${target.name} in the 3D scene.`);return}
  if(/\b(pause|stop)\b/.test(text)){if(!sceneState.paused)toggleMotion();toast('3D motion paused.');return}
  if(/\b(resume|continue|play)\b/.test(text)){if(sceneState.paused)toggleMotion();toast('3D motion resumed.');return}
  if(/\b(return to earth|home)\b/.test(text)){setPage('Universe Map');selectObject('earth',true);return}
  if(target){
    const factLines=Object.entries(target.facts).map(([key,value])=>`${key}: ${value}.`).join(' ');
    toast(`${target.name}: ${target.description} ${factLines} Source: ${target.source}`);
    $('#assistant-context').textContent=`${target.name} · source-linked catalogue answer`;
    return;
  }
  if(/black hole/.test(text))toast('A black hole is a region where gravity is so strong that nothing—not even light—can escape from within its event horizon. Learn more: science.nasa.gov/universe/black-holes/.');
  else if(/light.year|light year/.test(text))toast('A light-year is a distance: how far light travels in a vacuum in one Julian year, about 9.46 trillion kilometres. Source: NASA.');
  else if(/galax/.test(text))toast('A galaxy is a gravitationally bound system of stars, stellar remnants, interstellar gas and dust, and dark matter. Browse source-linked examples in Explore.');
  else toast('I can answer from this catalogue or control the 3D scene. Try “take me to Mars” or ask about a listed object. This build has no connected generative AI.');
}
function initApp(){
  $('#today').textContent=new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(new Date());
  $('#stage-date').textContent=new Intl.DateTimeFormat(undefined,{day:'2-digit',month:'short',year:'numeric'}).format(new Date());
  const destinations=[['Universe Map','◉','Navigate a rotating, selectable 3D Solar System.'],['Explore','✧','Browse supported planets, moons, stars and galaxies.'],['Space News','▤','Load the official NASA astronomy picture of the day.'],['Discoveries','⌕','Open curated objects with scientific source links.']];
  $('#destinations').innerHTML=destinations.map(([page,icon,description])=>`<button class="destination-card" data-page="${page}"><b>${icon}</b><h3>${page}</h3><p>${description}</p></button>`).join('');
  document.body.addEventListener('click',event=>{const button=event.target.closest('[data-page]');if(button)setPage(button.dataset.page);if(event.target.closest('[data-open-map]'))setPage('Universe Map')});
  $('#search-form').addEventListener('submit',event=>{event.preventDefault();const query=$('#search').value;if(!query.trim())return;if(!searchObject(query))toast(`No exact match for “${query}”. Browse the supported catalogue under Explore.`)});
  $('#search').addEventListener('input',()=>{const query=$('#search').value.trim();if(!query)return;const matches=objects.filter(object=>object.name.toLowerCase().includes(query.toLowerCase()));$('#search').setAttribute('aria-description',matches.map(object=>object.name).slice(0,6).join(', ')||'No supported object matches')});
  $('#assistant-form').addEventListener('submit',event=>{event.preventDefault();answerAssistant($('#assistant-input').value);$('#assistant-input').value=''});
  $('#collapse').addEventListener('click',()=>document.body.classList.toggle('collapsed'));
  $('#menu').addEventListener('click',()=>$('#sidebar').classList.toggle('mobile-open'));
  document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>setView(button.dataset.view)));
  $('#reset-camera').addEventListener('click',()=>{if(sceneState.fallback){sceneState.fallback.target={x:0,y:0,z:0};sceneState.fallback.zoom=30;sceneState.fallback.yaw=-.32;sceneState.fallback.pitch=.16;drawFallback();return}sceneState.orbitControls.target.set(0,0,0);sceneState.camera.position.set(sceneState.view==='deep'?18:13,sceneState.view==='deep'?13:11,sceneState.view==='deep'?24:19);sceneState.orbitControls.update()});
  $('#toggle-motion').addEventListener('click',toggleMotion);$('#download-object').addEventListener('click',downloadData);$('#download-image').addEventListener('click',downloadImage);
  $('#focus-object').addEventListener('click',()=>sceneState.selected&&focusObject(sceneState.selected));
  $('#close-panel').addEventListener('click',()=>{$('#object-name').textContent='Select an object';$('#object-type').textContent='3D exploration';$('#object-summary').textContent='Click a celestial body in the scene or choose one from the object list to inspect its available facts and sources.';$('#object-facts').innerHTML='';$('#focus-object').classList.add('hidden');sceneState.selected=null;$('#assistant-context').textContent='Explore with questions or navigation commands'});
  $('#object-filter').addEventListener('change',drawObjects);
  $('#search').setAttribute('aria-description','Search supported Solar System and deep-sky catalogue entries.');
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event});
  window.addEventListener('appinstalled',()=>toast('ANANT was installed successfully.'));
  drawObjects();initScene();
  window.addEventListener('resize',resizeRenderer);
  if('serviceWorker' in navigator&&window.isSecureContext){
    navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('Offline app-shell registration failed.',error));
  }
  setPage('Dashboard');
  const params=new URLSearchParams(location.search);const object=params.get('object');if(object)searchObject(object);
}
initApp();
