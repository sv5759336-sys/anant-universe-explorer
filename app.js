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
  {id:'moon',name:'Moon',type:'Moon',color:0xb8bec9,radius:.12,orbit:.65,period:27.3,parent:'earth',description:'Earth’s only natural satellite. The Moon’s phases repeat on a synodic cycle of about 29.5 days.',facts:{'Mean radius':'1,737 km','Mean distance from Earth':'384,400 km','Orbital period':'27.3 days'},source:'https://science.nasa.gov/moon/'},
  {id:'iss',name:'International Space Station',type:'Artificial satellite',color:0xb6dce9,radius:.045,earthSystem:true,description:'A crewed orbital laboratory in low Earth orbit. Live position is calculated from CelesTrak orbital elements when available.',facts:{'Orbit':'Low Earth orbit','Tracking source':'CelesTrak GP / NORAD TLE','Position':'Load live satellite tracking to update'},source:'https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=TLE'},
  {id:'mars',name:'Mars',type:'Planet',color:0xd56e50,radius:.3,orbit:6.1,period:687,description:'A cold desert world with a thin atmosphere and evidence of ancient liquid-water environments.',facts:{'Mean radius':'3,390 km','Orbital period':'687 Earth days','Known moons':'2'},source:'https://science.nasa.gov/mars/'},
  {id:'jupiter',name:'Jupiter',type:'Planet',color:0xd4ad83,radius:.82,orbit:8.2,period:4333,description:'The largest planet in the Solar System, a gas giant with a system of many moons.',facts:{'Mean radius':'69,911 km','Orbital period':'11.86 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/jupiter/'},
  {id:'europa',name:'Europa',type:'Moon',color:0xc9c5b6,radius:.16,orbit:.9,period:3.55,parent:'jupiter',description:'An icy moon of Jupiter. Evidence indicates a global subsurface ocean may exist beneath its ice shell.',facts:{'Mean radius':'1,561 km','Host planet':'Jupiter','Orbital period':'3.55 Earth days'},source:'https://science.nasa.gov/jupiter/moons/europa/'},
  {id:'saturn',name:'Saturn',type:'Planet',color:0xd9c38f,radius:.68,orbit:10.4,period:10759,hasRings:true,description:'A gas giant famous for its broad ring system, made mostly of water-ice particles.',facts:{'Mean radius':'58,232 km','Orbital period':'29.45 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/saturn/'},
  {id:'titan',name:'Titan',type:'Moon',color:0xd69b5a,radius:.2,orbit:.9,period:15.95,parent:'saturn',description:'Saturn’s largest moon, with a dense nitrogen-rich atmosphere and stable surface lakes of liquid hydrocarbons.',facts:{'Mean radius':'2,575 km','Host planet':'Saturn','Orbital period':'15.95 Earth days'},source:'https://science.nasa.gov/saturn/moons/titan/'},
  {id:'uranus',name:'Uranus',type:'Planet',color:0x87c9d1,radius:.49,orbit:12.3,period:30687,description:'An ice giant that rotates with an extreme axial tilt compared with most planets.',facts:{'Mean radius':'25,362 km','Orbital period':'84 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/uranus/'},
  {id:'neptune',name:'Neptune',type:'Planet',color:0x5577dc,radius:.47,orbit:14.1,period:60190,description:'A distant ice giant. Its position and appearance in this scene are illustrative, not an ephemeris.',facts:{'Mean radius':'24,622 km','Orbital period':'164.8 Earth years','Known moons':'Numerous; see NASA for current count'},source:'https://science.nasa.gov/neptune/'},
  {id:'sirius',name:'Sirius',type:'Star',color:0xcadfff,radius:.64,deep:true,description:'The brightest star in Earth’s night sky by apparent visual magnitude; it is a binary star system.',facts:{'Distance':'About 8.6 light-years','Constellation':'Canis Major','System':'Sirius A and Sirius B'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=Sirius'},
  {id:'proxima',name:'Proxima Centauri',type:'Star',color:0xf58d70,radius:.39,deep:true,description:'The nearest known stellar neighbour to the Sun, part of the Alpha Centauri system.',facts:{'Distance':'About 4.24 light-years','Type':'Red dwarf','Constellation':'Centaurus'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=Proxima%20Centauri'},
  {id:'orion',name:'Orion Nebula',type:'Nebula',color:0x9878e8,radius:1.08,deep:true,description:'A nearby region of active star formation visible in the constellation Orion.',facts:{'Distance':'About 1,344 light-years','Catalogue':'M42','Type':'Diffuse nebula'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=M%2042'},
  {id:'andromeda',name:'Andromeda Galaxy',type:'Galaxy',color:0x84a8ec,radius:1.3,deep:true,description:'The nearest large spiral galaxy to the Milky Way. Its map position in this view is illustrative.',facts:{'Distance':'About 2.5 million light-years','Catalogue':'M31','Type':'Barred spiral galaxy'},source:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=M%2031'},
  {id:'milky-way',name:'Milky Way',type:'Galaxy',color:0x9c80eb,radius:1.5,deep:true,description:'The barred spiral galaxy that contains the Solar System. The Sun lies in the Orion Spur.',facts:{'Estimated diameter':'About 100,000 light-years','Type':'Barred spiral galaxy','Solar location':'Orion Spur'},source:'https://science.nasa.gov/universe/galaxies/types/'}
];
const knownEarthLocations=[
  {name:'Pune, Maharashtra, India',aliases:['pune','pune, india','pune, maharashtra','pune, maharashtra, india'],latitude:18.5204,longitude:73.8567,properties:{country:'India',state:'Maharashtra'}},
  {name:'Akluj, Maharashtra, India',aliases:['akluj','akluj, india','akluj, maharashtra','akluj, maharashtra, india'],latitude:17.887,longitude:75.023,properties:{country:'India',state:'Maharashtra'}},
  {name:'Maharashtra, India',aliases:['maharashtra','maharashtra, india'],latitude:19.7515,longitude:75.7139,properties:{country:'India',state:'Maharashtra'}},
  {name:'India',aliases:['india'],latitude:22.9734,longitude:78.6569,properties:{country:'India'}}
];
const textureCatalogue='https://www.solarsystemscope.com/textures/download/';
const planetTextures={
  mercury:'2k_mercury.jpg',venus:'2k_venus_surface.jpg',earth:'2k_earth_daymap.jpg',
  moon:'2k_moon.jpg',mars:'2k_mars.jpg',jupiter:'2k_jupiter.jpg',saturn:'2k_saturn.jpg',
  uranus:'2k_uranus.jpg',neptune:'2k_neptune.jpg',europa:'2k_europa.jpg',titan:'2k_titan.jpg'
};
const textureCatalogueSource='https://www.solarsystemscope.com/textures/';
const satelliteFeed='https://celestrak.org/NORAD/elements/gp.php?GROUP=stations&FORMAT=tle';
const satelliteLibrary='https://cdn.jsdelivr.net/npm/satellite.js@6.0.1/+esm';
const horizonsApi='https://ssd-api.jpl.nasa.gov/horizons.api';
const $ = selector => document.querySelector(selector);
const sceneState = {view:'solar',selected:null,paused:false,elapsed:0,meshes:new Map(),orbitControls:null,renderer:null,scene:null,camera:null,fallback:null,earthLocationMarker:null,ephemerides:null,ephemerisLoading:false,satellites:[],satelliteLoading:false,satelliteModule:null,satelliteMeshes:new Map(),satelliteTimer:null,cesium:null,cesiumReady:null,localAI:null};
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
  if(map){
    resizeRenderer();requestAnimationFrame(()=>sceneState.orbitControls?.update());
    if(!sceneState.ephemerides)void refreshEphemerides();
  }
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
    view.innerHTML=`${intro('Gemini can answer open questions when you configure your own API key. Without a key, or when Gemini is rate-limited, ANANT can try a small on-device model when WebGPU is available. Answers can be wrong; use linked sources to verify research claims. Navigation commands run locally.')}<div class="page-grid">${card('ASK A QUESTION','Context-aware research','<p>ANANT sends the selected object and its displayed source facts as context. Always follow linked primary sources for scientific research.</p>')}${card('NAVIGATE','Control the 3D map','<p>Try “take me to Mars”, “show the Moon”, “show the Milky Way”, “return to Earth”, “pause” or “resume”.</p>')}${card('LOCAL FALLBACK','On-device model','<p>The first local model may download several hundred megabytes and requires WebGPU. It runs on this device after download; it is not guaranteed to be available on every phone or browser.</p>')}</div>`;
  }else if(name==='Settings'){
    view.innerHTML=`${intro('Install ANANT on your phone. The app shell is cached offline; scientific APIs and map tiles need internet.')}<div class="page-grid">${card('INSTALL','Add ANANT to your phone','<p>Android: open in Chrome and choose Install app. iPhone: open in Safari, tap Share, then Add to Home Screen.</p>','<button data-install>Install / show instructions</button>')}${card('AI','Gemini API key','<p>Enter your own Google AI Studio key. It is stored only in this browser and never included in the public source. Free-tier limits and terms can change.</p>','<form id="gemini-key-form"><input id="gemini-key" type="password" autocomplete="off" placeholder="Paste Gemini API key"><button type="submit">Save on this device</button></form><button data-clear-gemini>Remove saved key</button><small id="gemini-key-state"></small>')}${card('DISPLAY','3D-only mode','<p>ANANT uses a 3D globe and celestial scene, with no 2D map view. The Earth globe uses OpenStreetMap tiles over a 3D ellipsoid.</p>')}${card('MOTION','Planet animation','<p>Use the Pause control in Universe Map to stop or resume motion.</p>','<button data-motion>Toggle motion</button>')}${card('DATA','Scientific limits','<p>Live JPL Horizons and CelesTrak data are timestamped. Surface imagery and scientific coverage depend on the linked datasets; not every object has high-resolution terrain or street-level imagery.</p>')}</div>`;
  }else if(name==='About ANANT'){
    view.innerHTML=`${intro('ANANT (अनंत) is a 3D-first exploration interface designed to make documented objects easier to discover, inspect and understand.')}<div class="page-grid">${card('VISION','Explore with curiosity','<p>Navigate supported worlds, stars and deep-sky objects in one interface, with source-linked facts and clear uncertainty.</p>')}${card('3D EXPERIENCE','One interactive scene','<p>Three.js renders procedural artwork, selection and camera controls. Major planetary textures load from Solar System Scope when available; these are not guaranteed to be mission imagery or scientifically accurate maps. Earth uses a 3D Cesium globe with OpenStreetMap tiles.</p><p><a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noreferrer">Solar System Scope texture catalogue ↗</a></p>')}${card('LIVE DATA','Limited, source-backed feeds','<p>JPL Horizons planetary vectors and CelesTrak station TLEs can be fetched on demand. Coverage is limited to the supported targets and feed; live requests need internet access and may fail.</p>')}${card('LIMITS','Coverage and accuracy','<p>This is not a complete Universe catalogue. Earth has no street-level imagery or terrain in this release; many celestial bodies have no surface imagery. Procedural and fallback positions are illustrative. AI responses can be inaccurate and must be checked against linked sources.</p>')}</div>`;
  }else view.innerHTML=`${intro('This section is part of the integrated ANANT application.')}<div class="page-grid">${card('ANANT','3D Universe exploration','<p>Continue exploring source-linked objects using the persistent 3D map.</p>','<button data-page="Universe Map">Open Universe Map ↗</button>')}</div>`;
  view.querySelectorAll('[data-select]').forEach(button=>button.addEventListener('click',()=>{setPage('Universe Map');selectObject(button.dataset.select,true)}));
  view.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>setPage(button.dataset.page)));
  view.querySelector('[data-motion]')?.addEventListener('click',toggleMotion);
  view.querySelector('[data-install]')?.addEventListener('click',installApp);
  view.querySelector('#gemini-key-form')?.addEventListener('submit',saveGeminiKey);
  view.querySelector('[data-clear-gemini]')?.addEventListener('click',clearGeminiKey);
  const keyState=view.querySelector('#gemini-key-state');
  if(keyState)keyState.textContent=readGeminiKey()?'Gemini key saved in this browser.':'No Gemini key saved.';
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
function readGeminiKey(){
  try{return localStorage.getItem('anant.geminiApiKey')||''}
  catch(error){console.warn('Could not read the locally saved Gemini key.',error);return ''}
}
function saveGeminiKey(event){
  event.preventDefault();
  const key=$('#gemini-key').value.trim();
  if(!key){toast('Paste a Gemini API key first.');return}
  try{
    localStorage.setItem('anant.geminiApiKey',key);
    $('#gemini-key').value='';
    $('#gemini-key-state').textContent='Gemini key saved only in this browser.';
    toast('Gemini key saved on this device. It is not uploaded to ANANT.');
  }catch(error){console.error('Could not save the Gemini key locally.',error);toast('The browser could not save this key. Check storage permissions.')}
}
function clearGeminiKey(){
  try{localStorage.removeItem('anant.geminiApiKey');$('#gemini-key-state').textContent='No Gemini key saved.';toast('Saved Gemini key removed from this browser.')}
  catch(error){console.error('Could not remove the saved Gemini key.',error);toast('The browser could not remove this key.')}
}
function showAssistantResponse(text,sourceUrl){
  $('#assistant-response-text').textContent=text;
  const source=$('#assistant-response-source');
  if(sourceUrl){source.href=sourceUrl;source.classList.remove('hidden')}else source.classList.add('hidden');
  $('#assistant-response').classList.remove('hidden');
}
async function askGemini(query,key){
  const selected=sceneState.selected;
  const context=selected?`Selected object: ${selected.name} (${selected.type}). Description: ${selected.description}. Known catalogue facts: ${JSON.stringify(selected.facts)}. Primary reference: ${selected.source}.`:'No object is selected.';
  const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',{
    method:'POST',
    headers:{'Content-Type':'application/json','x-goog-api-key':key},
    body:JSON.stringify({
      systemInstruction:{parts:[{text:'You are ANANT, a careful astronomy research assistant. Prefer the selected object context and primary scientific references. Never invent current positions, discoveries, or citations. Distinguish measured values from estimates, state uncertainty, and remind users to verify research claims against cited primary sources. If the context does not contain a fact, say so.'}]},
      contents:[{role:'user',parts:[{text:`${context}\n\nQuestion: ${query}`}]}],
      generationConfig:{temperature:0.25,maxOutputTokens:700}
    })
  });
  if(!response.ok){
    const body=await response.json().catch(()=>({}));
    const error=new Error(body.error?.message||`Gemini API returned HTTP ${response.status}`);
    error.status=response.status;throw error;
  }
  const data=await response.json();
  const answer=data.candidates?.[0]?.content?.parts?.map(part=>part.text||'').join('').trim();
  if(!answer)throw new Error('Gemini returned no answer. The response may have been blocked by safety filters.');
  return answer;
}
async function askLocalModel(query){
  if(!('gpu' in navigator))throw new Error('This browser does not support WebGPU, so the on-device model cannot run here.');
  showAssistantResponse('Gemini quota reached or no key is configured. Loading the on-device model; the first download may be several hundred megabytes…');
  const webllm=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm/+esm');
  if(!sceneState.localAI){
    sceneState.localAI=await webllm.CreateMLCEngine('Qwen2.5-0.5B-Instruct-q4f16_1-MLC',{
      initProgressCallback:progress=>showAssistantResponse(`Downloading and preparing local AI model: ${progress.text||''}`)
    });
  }
  const selected=sceneState.selected;
  const context=selected?`Selected object: ${selected.name}; known facts: ${JSON.stringify(selected.facts)}; primary source: ${selected.source}.`:'No object selected.';
  const result=await sceneState.localAI.chat.completions.create({
    messages:[
      {role:'system',content:'You are ANANT, a concise astronomy research guide. Never invent scientific facts, live positions, or references. Say when you are unsure and prefer the provided catalogue context.'},
      {role:'user',content:`${context}\nQuestion: ${query}`}
    ],
    temperature:.25,
    max_tokens:600
  });
  const answer=result.choices?.[0]?.message?.content?.trim();
  if(!answer)throw new Error('The local model did not return an answer.');
  return answer;
}
async function answerWithGenerativeModel(query){
  const key=readGeminiKey();
  const source=sceneState.selected?.source;
  showAssistantResponse(key?'ANANT is checking Gemini with the selected object context…':'No Gemini key is saved. Starting the on-device model…',source);
  try{
    const answer=key?await askGemini(query,key):await askLocalModel(query);
    showAssistantResponse(answer,source);
  }catch(error){
    if(key&&(error.status===429||error.status===503)){
      showAssistantResponse(`Gemini is rate-limited (HTTP ${error.status}). Switching to the on-device model…`,source);
      try{showAssistantResponse(await askLocalModel(query),source)}
      catch(localError){console.error('Local ANANT model fallback failed.',localError);showAssistantResponse(`Gemini quota is exhausted and the local fallback could not start: ${localError.message}. Check WebGPU support and internet access, or try again later.`,source)}
      return;
    }
    console.error('ANANT generative answer failed.',error);
    showAssistantResponse(`ANANT could not generate an answer: ${error.message}`,source);
  }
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
function loadEarthGlobe(){
  if(sceneState.cesium)return Promise.resolve(sceneState.cesium);
  if(sceneState.cesiumReady)return sceneState.cesiumReady;
  const base='https://cesium.com/downloads/cesiumjs/releases/1.125/Build/Cesium/';
  sceneState.cesiumReady=new Promise((resolve,reject)=>{
    if(!document.querySelector('#cesium-widget-css')){
      const css=document.createElement('link');css.id='cesium-widget-css';css.rel='stylesheet';css.href=`${base}Widgets/widgets.css`;document.head.append(css);
    }
    if(window.Cesium){resolve(createEarthGlobe());return}
    const script=document.createElement('script');script.src=`${base}Cesium.js`;script.async=true;
    script.onload=()=>{try{resolve(createEarthGlobe())}catch(error){reject(error)}};
    script.onerror=()=>reject(new Error('CesiumJS could not be loaded from its public CDN.'));
    document.head.append(script);
  }).then(viewer=>{
    sceneState.cesium=viewer;
    $('#three-canvas').classList.add('hidden');$('#earth-globe').classList.remove('hidden');
    $('#map-message').classList.add('hidden');
    sceneState.satellites.forEach(updateSatelliteEntity);updateMoonFromEphemeris();
    return viewer;
  }).catch(error=>{
    sceneState.cesiumReady=null;
    $('#three-canvas').classList.remove('hidden');$('#earth-globe').classList.add('hidden');
    $('#map-message').textContent=`Earth globe unavailable: ${error.message}. The local 3D Earth view is shown instead.`;
    $('#map-message').classList.remove('hidden');
    console.warn('3D Earth globe initialization failed.',error);
    return null;
  });
  return sceneState.cesiumReady;
}
function createEarthGlobe(){
  const C=window.Cesium;
  const viewer=new C.Viewer('earth-globe',{
    animation:false,timeline:false,baseLayer:false,geocoder:false,homeButton:false,
    sceneModePicker:false,navigationHelpButton:false,fullscreenButton:false,
    infoBox:false,selectionIndicator:false,terrainProvider:new C.EllipsoidTerrainProvider()
  });
  viewer.imageryLayers.addImageryProvider(new C.UrlTemplateImageryProvider({
    url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    credit:'© OpenStreetMap contributors',
    maximumLevel:19
  }));
  viewer.scene.globe.enableLighting=true;
  viewer.scene.globe.showGroundAtmosphere=true;
  viewer.scene.globe.maximumScreenSpaceError=2;
  viewer.camera.setView({destination:C.Cartesian3.fromDegrees(15,20,19_000_000)});
  const moon=viewer.entities.add({
    id:'anant-moon',position:C.Cartesian3.fromDegrees(20,0,384_400_000),
    ellipsoid:{radii:new C.Cartesian3(1_737_400,1_737_400,1_737_400),material:C.Color.LIGHTGRAY},
    label:{text:'Moon',font:'14px sans-serif',fillColor:C.Color.WHITE,outlineColor:C.Color.BLACK,outlineWidth:3,style:C.LabelStyle.FILL_AND_OUTLINE,verticalOrigin:C.VerticalOrigin.BOTTOM},
    anantObject:objects.find(object=>object.id==='moon')
  });
  sceneState.cesiumMoon=moon;
  const handler=new C.ScreenSpaceEventHandler(viewer.scene.canvas);
  handler.setInputAction(async click=>{
    const picked=viewer.scene.pick(click.position);
    const entity=picked?.id;
    if(entity?.anantObject){selectObject(entity.anantObject.id,true);return}
    const cartesian=viewer.camera.pickEllipsoid(click.position,viewer.scene.globe.ellipsoid);
    if(!cartesian)return;
    const cartographic=viewer.scene.globe.ellipsoid.cartesianToCartographic(cartesian);
    const latitude=C.Math.toDegrees(cartographic.latitude),longitude=C.Math.toDegrees(cartographic.longitude);
    showLocationProfile(latitude,longitude,`Location ${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°`);
    try{
      const url=`https://photon.komoot.io/reverse/?lon=${longitude}&lat=${latitude}&lang=en`;
      const response=await fetch(url);if(!response.ok)throw new Error(`Reverse geocoder returned HTTP ${response.status}`);
      const result=await response.json(),feature=result.features?.[0];
      if(feature)showLocationProfile(latitude,longitude,feature.properties.name||feature.properties.city||feature.properties.country||'Selected Earth location',feature.properties);
    }catch(error){console.warn('Earth reverse geocoding unavailable.',error)}
  },C.ScreenSpaceEventType.LEFT_CLICK);
  viewer.anantInputHandler=handler;
  return viewer;
}
function showLocationProfile(latitude,longitude,name,properties={}){
  sceneState.selected={id:'earth-location',name,type:'Earth location',latitude,longitude,description:'A location selected on the 3D Earth globe.',facts:{Latitude:`${latitude.toFixed(5)}°`,'Longitude':`${longitude.toFixed(5)}°`,Country:properties.country||'Not available',Region:properties.state||properties.county||'Not available'},source:`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=12/${latitude}/${longitude}`,updatedAt:new Date().toISOString()};
  $('#object-name').textContent=name;$('#object-type').textContent='Earth location · 3D globe';
  $('#object-summary').textContent='Coordinates and place name from the selected globe point. Street-level imagery and detailed address coverage vary by location.';
  $('#object-facts').innerHTML=Object.entries(sceneState.selected.facts).map(([key,value])=>`<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
  $('#object-source').href=sceneState.selected.source;$('#object-source').textContent='OpenStreetMap location ↗';
  $('#object-data-status').textContent=`${properties.lookupSource||'Approximate bundled place coordinates'} · ${new Date().toLocaleString()}`;
  $('#focus-object').classList.add('hidden');$('#assistant-context').textContent=`Exploring ${name} · Earth location`;
}
function focusEarthCoordinates(latitude,longitude){
  const lat=latitude*Math.PI/180,lon=longitude*Math.PI/180;
  const radius=sceneState.fallback?2.2:objects.find(object=>object.id==='earth').radius*4.6;
  const direction={x:Math.cos(lat)*Math.sin(lon),y:Math.sin(lat),z:Math.cos(lat)*Math.cos(lon)};
  const point={x:direction.x*radius,y:direction.y*radius,z:direction.z*radius};
  if(sceneState.fallback){
    sceneState.fallback.target=point;sceneState.fallback.zoom=4.8;drawFallback();
  }else if(sceneState.scene&&THREE){
    const target=new THREE.Vector3(point.x,point.y,point.z);
    const normal=new THREE.Vector3(direction.x,direction.y,direction.z);
    if(!sceneState.earthLocationMarker){
      sceneState.earthLocationMarker=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),new THREE.MeshBasicMaterial({color:0xffd277}));
      sceneState.scene.add(sceneState.earthLocationMarker);
    }
    sceneState.earthLocationMarker.position.copy(target.clone().add(normal.clone().multiplyScalar(.08)));
    sceneState.earthLocationMarker.visible=true;
    sceneState.orbitControls.target.copy(target);
    sceneState.camera.position.copy(target.clone().add(normal.multiplyScalar(radius*3)));
    sceneState.orbitControls.update();
  }
}
async function openEarthLocation(location){
  setPage('Universe Map');setView('earth');
  showLocationProfile(location.latitude,location.longitude,location.name,location.properties);
  const viewer=await loadEarthGlobe();
  if(viewer)viewer.camera.flyTo({destination:window.Cesium.Cartesian3.fromDegrees(location.longitude,location.latitude,1_200_000),duration:1.4});
  else focusEarthCoordinates(location.latitude,location.longitude);
}
async function searchEarthPlace(query){
  const url=`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=1&lang=en`;
  const response=await fetch(url);if(!response.ok)throw new Error(`Earth place search returned HTTP ${response.status}`);
  const feature=(await response.json()).features?.[0];
  if(!feature)throw new Error(`No Earth location matched “${query}”.`);
  const [longitude,latitude]=feature.geometry.coordinates;
  const name=[feature.properties.name,feature.properties.state,feature.properties.country].filter(Boolean).join(', ')||`${latitude.toFixed(4)}°, ${longitude.toFixed(4)}°`;
  await openEarthLocation({name,latitude,longitude,properties:{...feature.properties,lookupSource:'Photon / OpenStreetMap'}});
}
function parseHorizonsVector(result){
  const section=result.split('$$SOE')[1]?.split('$$EOE')[0];
  if(!section)throw new Error('JPL Horizons returned no ephemeris rows.');
  const values=['X','Y','Z'].map(axis=>{
    const match=section.match(new RegExp(`\\b${axis}\\s*=\\s*([+-]?[\\d.]+(?:[Ee][+-]?\\d+)?)`));
    if(!match)throw new Error(`JPL Horizons response is missing ${axis}.`);
    return Number(match[1]);
  });
  if(values.some(value=>!Number.isFinite(value)))throw new Error('JPL Horizons returned invalid coordinates.');
  return values;
}
async function fetchHorizonsVector(command,center,units='AU-D'){
  const start=new Date().toISOString().slice(0,10),end=new Date(Date.now()+86400000).toISOString().slice(0,10);
  const parameters=new URLSearchParams({
    format:'json',COMMAND:`'${command}'`,OBJ_DATA:'NO',MAKE_EPHEM:'YES',
    EPHEM_TYPE:'VECTORS',CENTER:`'${center}'`,START_TIME:`'${start}'`,
    STOP_TIME:`'${end}'`,STEP_SIZE:"'1 d'",OUT_UNITS:units,VEC_TABLE:'2'
  });
  const response=await fetch(`${horizonsApi}?${parameters}`);
  if(!response.ok)throw new Error(`JPL Horizons returned HTTP ${response.status}`);
  const payload=await response.json();
  if(payload.error)throw new Error(payload.error);
  return parseHorizonsVector(payload.result||'');
}
async function refreshEphemerides(){
  if(sceneState.ephemerisLoading)return;
  sceneState.ephemerisLoading=true;
  const button=$('#refresh-ephemerides');button.disabled=true;announce('FETCHING JPL HORIZONS');
  const ids={mercury:'199',venus:'299',earth:'399',mars:'499',jupiter:'599',saturn:'699',uranus:'799',neptune:'899'};
  const entries=Object.entries(ids);
  const outcomes=await Promise.allSettled(entries.map(async([id,code])=>[id,await fetchHorizonsVector(code,'500@10')]));
  const positions={};const failures=[];
  outcomes.forEach((result,index)=>{
    if(result.status==='fulfilled')positions[result.value[0]]=result.value[1];
    else failures.push(`${entries[index][0]}: ${result.reason.message}`);
  });
  try{positions.moon=await fetchHorizonsVector('301','500@399','KM-D')}catch(error){failures.push(`Moon: ${error.message}`)}
  const updatedAt=new Date().toISOString();
  sceneState.ephemerides={positions,updatedAt,source:horizonsApi,failures};
  for(const [id,vector] of Object.entries(positions)){
    if(id==='moon')continue;
    const group=sceneState.meshes.get(id);
    if(group&&sceneState.view!=='earth')group.position.set(vector[0]*4.7,vector[2]*4.7,vector[1]*4.7);
  }
  updateMoonFromEphemeris();
  $('#stage-date').textContent=`JPL · ${new Date(updatedAt).toLocaleTimeString()}`;
  if(failures.length){announce('PARTIAL EPHEMERIS DATA');toast(`Some positions were unavailable: ${failures.slice(0,2).join('; ')}`)}
  else{announce('JPL POSITIONS UPDATED');toast('Planetary positions updated from JPL Horizons.')}
  button.disabled=false;sceneState.ephemerisLoading=false;
  if(sceneState.fallback)drawFallback();
}
async function getSatelliteLibrary(){
  if(sceneState.satelliteModule)return sceneState.satelliteModule;
  sceneState.satelliteModule=await import(satelliteLibrary);
  updateMoonFromEphemeris();
  return sceneState.satelliteModule;
}
function tleEpoch(line1){
  const field=line1.slice(18,32).trim(),yy=Number(field.slice(0,2)),day=Number(field.slice(2));
  if(!Number.isFinite(yy)||!Number.isFinite(day))return null;
  const year=yy<57?2000+yy:1900+yy;
  return new Date(Date.UTC(year,0,1)+(day-1)*86400000).toISOString();
}
async function refreshSatellites(){
  if(sceneState.satelliteLoading)return;
  sceneState.satelliteLoading=true;
  const button=$('#refresh-satellites');button.disabled=true;announce('FETCHING CELESTRAK TLE');
  try{
    const [response,library]=await Promise.all([fetch(satelliteFeed),getSatelliteLibrary()]);
    if(!response.ok)throw new Error(`CelesTrak returned HTTP ${response.status}`);
    const lines=(await response.text()).split(/\r?\n/).map(line=>line.trim()).filter(Boolean),records=[];
    for(let i=0;i<lines.length-2;i++){
      if(!lines[i+1].startsWith('1 ')||!lines[i+2].startsWith('2 '))continue;
      const name=lines[i].replace(/^0\s+/,'').trim(),line1=lines[i+1],line2=lines[i+2];
      const norad=line1.slice(2,7).trim();
      if(!norad)continue;
      const id=norad==='25544'?'iss':`sat-${norad}`;
      const object=objects.find(item=>item.id===id)||{
        id,name,type:'Artificial satellite',color:0xb6dce9,radius:.035,earthSystem:true,satellite:true,
        description:`Earth-orbiting object tracked from public CelesTrak GP two-line element data.`,
        facts:{'NORAD catalog number':norad,'Orbit data epoch':tleEpoch(line1)||'Not available','Position':'Propagated from TLE; accuracy degrades with time'},
        source:`https://celestrak.org/NORAD/elements/gp.php?CATNR=${encodeURIComponent(norad)}&FORMAT=TLE`
      };
      if(id==='iss'){object.facts={...object.facts,'NORAD catalog number':norad,'Orbit data epoch':tleEpoch(line1)||'Not available','Position':'Propagated from current TLE'};object.description='A crewed orbital laboratory in low Earth orbit. Current position is propagated from CelesTrak GP TLE data.'}
      if(!objects.some(item=>item.id===id))objects.push(object);
      records.push({id,norad,name,line1,line2,epoch:tleEpoch(line1),object,satrec:library.twoline2satrec(line1,line2)});
      i+=2;
    }
    if(!records.length)throw new Error('CelesTrak returned no station TLE records.');
    sceneState.satellites=records;propagateSatellitePositions(new Date());
    if(!sceneState.satelliteTimer)sceneState.satelliteTimer=setInterval(()=>propagateSatellitePositions(new Date()),5000);
    drawObjects();announce(`TRACKING ${records.length} CELESTRAK OBJECTS`);
    $('#stage-date').textContent=`TLE ${new Date().toLocaleTimeString()}`;
    toast(`Loaded ${records.length} station TLE records from CelesTrak.`);
  }catch(error){console.error('Satellite tracking could not refresh.',error);announce('SATELLITE DATA UNAVAILABLE');toast(`Satellite tracking unavailable: ${error.message}`)}
  finally{button.disabled=false;sceneState.satelliteLoading=false}
}
function propagateSatellitePositions(date){
  if(!sceneState.satelliteModule||!sceneState.satellites.length)return;
  const lib=sceneState.satelliteModule;
  for(const record of sceneState.satellites){
    try{
      const propagated=lib.propagate(record.satrec,date);
      if(!propagated?.position)continue;
      const geodetic=lib.eciToGeodetic(propagated.position,lib.gstime(date));
      const position={longitude:lib.degreesLong(geodetic.longitude),latitude:lib.degreesLat(geodetic.latitude),altitudeKm:geodetic.height,timestamp:date.toISOString()};
      record.object.currentPosition=position;record.object.facts['Subpoint'] = `${position.latitude.toFixed(2)}°, ${position.longitude.toFixed(2)}°`;
      record.object.facts['Altitude'] = `${position.altitudeKm.toFixed(1)} km`;
      record.object.facts['Position timestamp']=date.toISOString();
      record.position=position;
      updateSatelliteEntity(record);
      updateSatelliteMesh(record);
    }catch(error){console.warn(`Could not propagate NORAD ${record.norad}.`,error)}
  }
  if(sceneState.fallback)drawFallback();
}
function updateSatelliteEntity(record){
  const viewer=sceneState.cesium;if(!viewer)return;
  const C=window.Cesium,id=`anant-${record.id}`;
  let entity=viewer.entities.getById(id);
  if(!entity)entity=viewer.entities.add({
    id,point:{pixelSize:8,color:C.Color.CYAN,outlineColor:C.Color.WHITE,outlineWidth:1},
    label:{text:record.object.name,font:'11px sans-serif',fillColor:C.Color.WHITE,outlineColor:C.Color.BLACK,outlineWidth:3,style:C.LabelStyle.FILL_AND_OUTLINE,verticalOrigin:C.VerticalOrigin.BOTTOM,disableDepthTestDistance:Number.POSITIVE_INFINITY},
    anantObject:record.object
  });
  entity.position=C.Cartesian3.fromDegrees(record.position.longitude,record.position.latitude,Math.max(0,record.position.altitudeKm)*1000);
}
function updateSatelliteMesh(record){
  if(!THREE||!sceneState.scene)return;
  let mesh=sceneState.satelliteMeshes.get(record.id);
  if(!mesh){
    mesh=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),new THREE.MeshBasicMaterial({color:0x78e3ef}));
    mesh.userData.objectId=record.id;mesh.visible=sceneState.view==='earth';sceneState.scene.add(mesh);sceneState.satelliteMeshes.set(record.id,mesh);
  }
  const latitude=THREE.MathUtils.degToRad(record.position.latitude),longitude=THREE.MathUtils.degToRad(record.position.longitude);
  const altitude=1.8*(1+record.position.altitudeKm/6371),cosLatitude=Math.cos(latitude);
  mesh.position.set(altitude*cosLatitude*Math.sin(longitude),altitude*Math.sin(latitude),altitude*cosLatitude*Math.cos(longitude));
}
function updateMoonFromEphemeris(){
  const vector=sceneState.ephemerides?.positions?.moon;if(!vector)return;
  const module=sceneState.satelliteModule;
  const date=new Date(sceneState.ephemerides.updatedAt);
  if(module&&sceneState.cesium&&sceneState.cesiumMoon){
    const position={x:vector[0],y:vector[1],z:vector[2]};
    const geodetic=module.eciToGeodetic(position,module.gstime(date));
    sceneState.cesiumMoon.position=window.Cesium.Cartesian3.fromDegrees(
      module.degreesLong(geodetic.longitude),module.degreesLat(geodetic.latitude),geodetic.height*1000
    );
  }
  if(THREE&&sceneState.meshes.has('moon')&&sceneState.view==='earth'){
    const length=Math.hypot(...vector)||1,moon=sceneState.meshes.get('moon');
    moon.position.set(vector[0]/length*8,vector[2]/length*8,vector[1]/length*8);
  }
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
  const textureLoader=new THREE.TextureLoader();
  for(let i=0;i<objects.length;i++){
    const object=objects[i];const group=new THREE.Group();group.name=object.id;group.userData.objectId=object.id;scene.add(group);
    if(object.satellite)group.visible=false;
    const radius=object.deep?object.radius:object.radius;
    const material=new THREE.MeshStandardMaterial({map:canvasTexture(object.id,object.color),roughness:.88,metalness:0});
    const sphere=new THREE.Mesh(new THREE.SphereGeometry(radius,40,28),material);sphere.userData.objectId=object.id;group.add(sphere);
    if(planetTextures[object.id]){
      textureLoader.load(`${textureCatalogue}${planetTextures[object.id]}`,texture=>{
        texture.colorSpace=THREE.SRGBColorSpace;sphere.material.map=texture;sphere.material.needsUpdate=true;
        object.visualSource=textureCatalogueSource;object.visualStatus='Mapped surface texture loaded from Solar System Scope';
      },undefined,error=>{object.visualStatus='Mapped texture unavailable; illustrative surface shown';console.warn(`Could not load ${object.name} texture.`,error)});
    }
    if(object.id==='sun'){sphere.material.emissive=new THREE.Color(0xff841e);sphere.material.emissiveIntensity=1.15;const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture(),color:0xffb55b,transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(4.5,4.5,1);group.add(glow)}
    if(object.hasRings){const ring=new THREE.Mesh(new THREE.RingGeometry(radius*1.35,radius*2,72),new THREE.MeshBasicMaterial({color:0xd5be91,side:THREE.DoubleSide,transparent:true,opacity:.62}));ring.rotation.x=Math.PI/2.5;group.add(ring)}
    if(object.type==='Galaxy'||object.type==='Nebula'){const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture(),color:object.color,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));halo.scale.set(radius*4,radius*4,1);group.add(halo)}
    if(object.orbit>0&&!object.parent){const orbit=new THREE.Mesh(new THREE.RingGeometry(object.orbit-.009,object.orbit+.009,160),new THREE.MeshBasicMaterial({color:0x8c97af,side:THREE.DoubleSide,transparent:true,opacity:.18}));orbit.rotation.x=Math.PI/2;scene.add(orbit)}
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
    raycaster.setFromCamera(pointer,camera);        const selectable=[...[...sceneState.meshes.values()].flatMap(group=>group.children),...sceneState.satelliteMeshes.values()];
    const hits=raycaster.intersectObjects(selectable,true);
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
    if(object.id==='sun'||object.deep||object.earthSystem||!object.orbit)continue;
    const ephemeris=sceneState.ephemerides?.positions?.[object.id];
    if(ephemeris&&object.id!=='moon'){positions.set(object.id,{x:ephemeris[0]*4.7,y:ephemeris[2]*4.7,z:ephemeris[1]*4.7});continue}
    const angle=sceneState.elapsed*(object.id==='moon'||object.id==='europa'||object.id==='titan'?4:1)+object.orbit*.48;
    const parent=object.parent?positions.get(object.parent)||{x:0,y:0,z:0}:{x:0,y:0,z:0};
    positions.set(object.id,{x:parent.x+Math.cos(angle)*object.orbit,y:object.id==='uranus'?.12:0,z:parent.z+Math.sin(angle)*object.orbit});
  }
  positions.set('sirius',{x:11,y:7,z:-4});positions.set('proxima',{x:-10,y:5,z:-8});positions.set('orion',{x:-8,y:-3,z:-11});positions.set('andromeda',{x:12,y:5,z:-13});positions.set('milky-way',{x:-11,y:-5,z:-16});
  for(const object of objects){
    if(positions.has(object.id))continue;
    if(object.coordinates){
      const {ra,dec,distancePc}=object.coordinates,radius=distancePc?Math.min(40,8+Math.log10(distancePc+1)*7):18,raRad=ra*Math.PI/180,decRad=dec*Math.PI/180;
      positions.set(object.id,{x:radius*Math.cos(decRad)*Math.cos(raRad),y:radius*Math.sin(decRad),z:-radius*Math.cos(decRad)*Math.sin(raRad)});
    }else if(object.liveVector)positions.set(object.id,{x:object.liveVector[0]*4.7,y:object.liveVector[2]*4.7,z:object.liveVector[1]*4.7});
    else if(!object.earthSystem)positions.set(object.id,{x:(objects.indexOf(object)%9-4)*2,y:(objects.indexOf(object)%5-2)*1.5,z:-12});
  }
  if(sceneState.view==='earth'){
    positions.set('earth',{x:0,y:0,z:0});
    const moonVector=sceneState.ephemerides?.positions?.moon;
    if(moonVector){const length=Math.hypot(...moonVector)||1;positions.set('moon',{x:moonVector[0]/length*8,y:moonVector[2]/length*8,z:moonVector[1]/length*8})}
    else positions.set('moon',{x:8,y:0,z:0});
    for(const record of sceneState.satellites){
      const position=record.position;if(!position)continue;
      const latitude=position.latitude*Math.PI/180,longitude=position.longitude*Math.PI/180,radius=2+Math.max(0,position.altitudeKm)/6371*2;
      positions.set(record.id,{x:radius*Math.cos(latitude)*Math.sin(longitude),y:radius*Math.sin(latitude),z:radius*Math.cos(latitude)*Math.cos(longitude)});
    }
  }
  return positions;
}
function drawFallback(){
  const state=sceneState.fallback;if(!state)return;
  const rect=$('#three-canvas').getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2),width=Math.max(1,rect.width),height=Math.max(1,rect.height);
  state.canvas.width=Math.round(width*dpr);state.canvas.height=Math.round(height*dpr);state.canvas.style.width=`${width}px`;state.canvas.style.height=`${height}px`;
  const ctx=state.context;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  const bg=ctx.createRadialGradient(width*.52,height*.48,5,width*.52,height*.48,Math.max(width,height)*.72);bg.addColorStop(0,'#111d36');bg.addColorStop(1,'#040813');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
  for(const star of state.stars){ctx.globalAlpha=star.alpha;ctx.fillStyle='#c8d7f3';ctx.beginPath();ctx.arc(star.x*width,star.y*height,star.size,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
  const positions=fallbackPositions();
  const viewObjects=objects.filter(object=>(sceneState.view==='deep'?Boolean(object.deep):sceneState.view==='earth'?(object.id==='earth'||object.id==='moon'||Boolean(object.earthSystem)):!object.deep&&!object.earthSystem)&&positions.has(object.id));
  const centerX=width/2,centerY=height/2,focal=Math.min(width,height)*1.25,cosY=Math.cos(state.yaw),sinY=Math.sin(state.yaw),cosP=Math.cos(state.pitch),sinP=Math.sin(state.pitch);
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
    const localEarthRadius=sceneState.view==='earth'&&object.id==='earth'?2.2:sceneState.view==='earth'&&object.id==='moon'?.5:null;
    const radius=Math.max((localEarthRadius||object.radius)*p.scale,object.type==='Planet'?2.4:3.2);
    if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(radius)||radius<=0)continue;
    if(object.hasRings){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.25);ctx.strokeStyle='rgba(232,210,157,.72)';ctx.lineWidth=Math.max(1,radius*.35);ctx.beginPath();ctx.ellipse(0,0,radius*1.9,radius*.67,0,0,Math.PI*2);ctx.stroke();ctx.restore()}
    const tint=THREE?`#${new THREE.Color(object.color).getHexString()}`:`#${Number(object.color).toString(16).padStart(6,'0')}`;
    const glow=ctx.createRadialGradient(p.x-radius*.36,p.y-radius*.42,Math.max(1,radius*.04),p.x,p.y,radius*1.35);
    glow.addColorStop(0,'#ffffff');glow.addColorStop(.13,tint);glow.addColorStop(.72,tint);glow.addColorStop(1,'#080d1a');
    ctx.fillStyle=glow;ctx.shadowColor=tint;ctx.shadowBlur=object.id==='sun'?radius*1.8:radius*.65;ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    if(sceneState.selected?.id===object.id){ctx.strokeStyle='#f0d48f';ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,radius+4,0,Math.PI*2);ctx.stroke()}
    ctx.fillStyle='#c3cee0';ctx.font='10px sans-serif';ctx.fillText(object.name,p.x+radius+4,p.y+3);
    state.hits.push({object,x:p.x,y:p.y,radius});
  }
  if(sceneState.view==='earth'&&sceneState.selected?.id==='earth-location'){
    const lat=sceneState.selected.latitude*Math.PI/180,lon=sceneState.selected.longitude*Math.PI/180;
    const marker=project({x:2.2*Math.cos(lat)*Math.sin(lon),y:2.2*Math.sin(lat),z:2.2*Math.cos(lat)*Math.cos(lon)});
    if(Number.isFinite(marker.x)&&Number.isFinite(marker.y)){
      ctx.fillStyle='#ffd277';ctx.strokeStyle='#fff4d6';ctx.lineWidth=2;ctx.beginPath();ctx.arc(marker.x,marker.y,6,0,Math.PI*2);ctx.fill();ctx.stroke();
    }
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
  if(!sceneState.paused){
    sceneState.elapsed+=.003;
    if(sceneState.view==='earth'){
      const earth=sceneState.meshes.get('earth');earth.position.set(0,0,0);earth.rotation.y+=.0002;
      const moon=sceneState.meshes.get('moon'),vector=sceneState.ephemerides?.positions?.moon;
      if(vector){const length=Math.hypot(...vector)||1;moon.position.set(vector[0]/length*8,vector[2]/length*8,vector[1]/length*8)}
    }else{
      for(const object of objects){if(object.deep||!object.orbit)continue;const group=sceneState.meshes.get(object.id),ephemeris=sceneState.ephemerides?.positions?.[object.id];if(ephemeris&&object.id!=='moon'){group.position.set(ephemeris[0]*4.7,ephemeris[2]*4.7,ephemeris[1]*4.7);continue}const relativeSpeed=object.parent?4:1;const angle=sceneState.elapsed*relativeSpeed+object.orbit*.48;const center=object.parent?sceneState.meshes.get(object.parent).position:new THREE.Vector3();group.position.set(center.x+Math.cos(angle)*object.orbit,object.id==='uranus'?-.12:0,center.z+Math.sin(angle)*object.orbit)}
    }
  }
  orbitControls.update();renderer.render(scene,camera);
}
function selectObject(id,focus=false){
  const object=objects.find(item=>item.id===id);if(!object)return;
  sceneState.selected=object;$('#object-name').textContent=object.name;$('#object-type').textContent=`${object.type} · ${object.deep?'Deep Universe':'Solar System'}`;
  $('#object-summary').textContent=object.description;$('#object-facts').innerHTML=Object.entries(object.facts).map(([key,value])=>`<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
  const updated=object.currentPosition?.timestamp||(sceneState.ephemerides?.positions?.[object.id]?sceneState.ephemerides.updatedAt:null)||object.updatedAt;
  const visual=object.visualStatus||'Illustrative visual until a mapped surface texture is available';
  const dataStatus=$('#object-data-status');
  dataStatus.replaceChildren(document.createTextNode(`${visual} · ${updated?`Data time ${new Date(updated).toLocaleString()}`:'Catalogue facts; no live position loaded'}`));
  if(object.visualSource){const link=document.createElement('a');link.href=object.visualSource;link.target='_blank';link.rel='noreferrer';link.className='source-link';link.textContent=' Visual map credit ↗';dataStatus.append(link)}
  $('#object-source').href=object.source;$('#object-source').textContent='Scientific source ↗';$('#focus-object').classList.remove('hidden');$('#assistant-context').textContent=`Exploring ${object.name} · ask a question or navigate`;
  document.querySelectorAll('.object-chip').forEach(chip=>chip.classList.toggle('selected',chip.dataset.id===id));
  if(focus)focusObject(object);
}
function focusObject(object){
  if(sceneState.fallback){focusFallback(object);return}
  setPage('Universe Map');
  if(object.satellite||object.earthSystem){
    if(sceneState.view!=='earth')setView('earth');
    const entity=sceneState.cesium?.entities.getById(`anant-${object.id}`);
    const position=entity?.position?.getValue?.(window.Cesium.JulianDate.now());
    if(position)sceneState.cesium.camera.flyToBoundingSphere(new window.Cesium.BoundingSphere(position,300_000),{duration:1.6});
    return;
  }
  const group=sceneState.meshes.get(object.id);if(!group)return;
  if(object.deep&&sceneState.view!=='deep')setView('deep');
  else if(object.id==='earth'||object.id==='moon'||object.earthSystem){if(sceneState.view!=='earth')setView('earth')}
  else if(!object.deep&&sceneState.view!=='solar')setView('solar');
  if(sceneState.view==='earth'){
    if(sceneState.cesium){
      const target=object.id==='moon'?sceneState.cesiumMoon:sceneState.cesium.entities.getById(`anant-${object.id}`);
      if(target?.position?.getValue){const position=target.position.getValue(window.Cesium.JulianDate.now());sceneState.cesium.camera.flyToBoundingSphere(new window.Cesium.BoundingSphere(position,object.id==='moon'?6_000_000:300_000),{duration:1.6})}
      else if(object.id==='earth')sceneState.cesium.camera.flyTo({destination:window.Cesium.Cartesian3.fromDegrees(15,20,19_000_000),duration:1.6});
    }else if(!sceneState.fallback){
      sceneState.orbitControls.target.set(0,0,0);sceneState.camera.position.set(0,3.8,12);sceneState.orbitControls.update();
    }
    return;
  }
  const position=group.position.clone();const direction=sceneState.camera.position.clone().sub(sceneState.orbitControls.target).normalize();
  const distance=object.deep?Math.max(4,object.radius*5):Math.max(3,object.radius*5+2.5);
  const destination=position.clone().add(direction.multiplyScalar(distance));
  sceneState.orbitControls.target.copy(position);sceneState.camera.position.copy(destination);sceneState.orbitControls.update();
  $('#stage-mode').textContent=sceneState.view==='earth'?'EARTH GLOBE · 3D':`${object.deep?'DEEP UNIVERSE':'SOLAR SYSTEM'} · 3D`;
}
function focusFallback(object){
  setPage('Universe Map');
  if(object.deep&&sceneState.view!=='deep')setView('deep');
  else if(object.id==='earth'||object.id==='moon'||object.earthSystem){if(sceneState.view!=='earth')setView('earth')}
  else if(!object.deep&&sceneState.view!=='solar')setView('solar');
  const position=fallbackPositions().get(object.id);if(position)sceneState.fallback.target={...position};
  sceneState.fallback.zoom=object.deep?15:sceneState.view==='earth'?8:Math.max(8,13-object.radius*1.7);
  $('#stage-mode').textContent=`${object.deep?'DEEP UNIVERSE':sceneState.view==='earth'?'EARTH GLOBE':'SOLAR SYSTEM'} · 3D`;
  drawFallback();
}
function setView(view){
  sceneState.view=view;document.querySelectorAll('.view-chip').forEach(button=>button.classList.toggle('active',button.dataset.view===view));
  const earthView=view==='earth';
  $('#earth-globe').classList.toggle('hidden',!earthView||!sceneState.cesium);
  $('#three-canvas').classList.toggle('hidden',earthView&&Boolean(sceneState.cesium));
  $('#stage-mode').textContent=`${view==='deep'?'DEEP UNIVERSE':earthView?'EARTH GLOBE':'SOLAR SYSTEM'} · 3D`;
  if(sceneState.fallback){
    sceneState.fallback.target={x:0,y:0,z:0};sceneState.fallback.zoom=view==='deep'?30:earthView?8:30;
    drawObjects();drawFallback();
  }else if(sceneState.scene){
    if(sceneState.earthLocationMarker)sceneState.earthLocationMarker.visible=earthView&&sceneState.selected?.id==='earth-location';
    for(const object of objects){
      const group=sceneState.meshes.get(object.id);
      if(!group)continue;
      group.visible=view==='deep'?Boolean(object.deep):earthView?object.id==='earth'||object.id==='moon'||Boolean(object.earthSystem&&!object.satellite):!object.deep&&!object.earthSystem;
      group.scale.setScalar(earthView&&['earth','moon'].includes(object.id)?4.6:1);
    }
    for(const mesh of sceneState.satelliteMeshes.values())mesh.visible=earthView;
    if(earthView){
      sceneState.meshes.get('earth').position.set(0,0,0);
      const moon=sceneState.meshes.get('moon'),vector=sceneState.ephemerides?.positions?.moon;
      if(vector){const length=Math.hypot(...vector)||1;moon.position.set(vector[0]/length*8,vector[2]/length*8,vector[1]/length*8)}
      else moon.position.set(8,0,0);
      sceneState.camera.position.set(0,3.8,12);sceneState.orbitControls.target.set(0,0,0);
    }else{
      sceneState.meshes.get('earth').scale.setScalar(1);sceneState.meshes.get('moon').scale.setScalar(1);
      sceneState.camera.position.set(view==='deep'?18:13,view==='deep'?13:11,view==='deep'?24:19);sceneState.orbitControls.target.set(0,0,0);
    }
    sceneState.orbitControls.update();drawObjects();
  }
  if(earthView){
    void loadEarthGlobe();
    if(!sceneState.satellites.length)void refreshSatellites();
    if(!sceneState.ephemerides)void refreshEphemerides();
  }
}
function drawObjects(){
  const filter=$('#object-filter')?.value||'all';
  const visible=objects.filter(object=>{
    const inView=sceneState.view==='deep'?Boolean(object.deep):sceneState.view==='earth'?(object.id==='earth'||object.id==='moon'||Boolean(object.earthSystem)):!object.deep&&!object.earthSystem;
    return inView&&(filter==='all'||object.type===filter);
  });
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
async function searchObject(query){
  const normalized=query.toLowerCase().trim();
  let found=objects.find(object=>object.name.toLowerCase()===normalized)||objects.find(object=>object.name.toLowerCase().includes(normalized));
  if(!found&&/\biss\b|international space station/.test(normalized))found=objects.find(object=>object.id==='iss');
  if(found){setPage('Universe Map');selectObject(found.id,true);return true}
  const knownLocation=knownEarthLocations.find(location=>location.aliases.includes(normalized));
  if(knownLocation){await openEarthLocation(knownLocation);return true}
  announce('SEARCHING LIVE CATALOGUES');
  try{
    const scientific=await searchScientificCatalog(query);
    if(scientific){registerCatalogObject(scientific);setPage('Universe Map');selectObject(scientific.id,true);return true}
  }catch(error){console.warn('Scientific catalogue search failed.',error)}
  try{await searchEarthPlace(query);return true}
  catch(error){console.warn('Earth place lookup failed.',error)}
  announce('SEARCH READY');
  toast(`No match for “${query}” in the local, JPL, exoplanet or Earth-place sources.`);
  return false;
}
async function searchScientificCatalog(query){
  if(/^(?:kepler|k2|toi|wasp|trappist|hd|gliese|gj|proxima|51 peg)/i.test(query.trim())){
    const escaped=query.replace(/'/g,"''");
    const sql=`select pl_name,hostname,discoverymethod,disc_year,pl_rade,pl_bmasse,sy_dist,sy_ra,sy_dec from ps where lower(pl_name)=lower('${escaped}')`;
    const url=`https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=${encodeURIComponent(sql)}&format=json`;
    const response=await fetch(url);if(!response.ok)throw new Error(`NASA Exoplanet Archive returned HTTP ${response.status}`);
    const rows=await response.json();const row=rows[0];if(!row)return null;
    return {
      id:`exoplanet-${slug(row.pl_name)}`,name:row.pl_name,type:'Exoplanet',color:0x9ca8dc,radius:.22,deep:true,
      description:`A confirmed exoplanet record returned by the NASA Exoplanet Archive. The visual position is schematic unless coordinates and distance are available.`,
      facts:{Host:row.hostname||'Unknown','Discovery method':row.discoverymethod||'Unknown','Discovery year':row.disc_year||'Unknown','Radius (Earth radii)':row.pl_rade??'Not reported','Mass (Earth masses)':row.pl_bmasse??'Not reported','System distance (pc)':row.sy_dist??'Not reported'},
      coordinates:row.sy_ra!=null&&row.sy_dec!=null?{ra:Number(row.sy_ra),dec:Number(row.sy_dec),distancePc:Number(row.sy_dist)||null}:null,
      source:'https://exoplanetarchive.ipac.caltech.edu/'
    };
  }
  const smallBodyUrl=`https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=${encodeURIComponent(query)}&phys-par=true`;
  const response=await fetch(smallBodyUrl);
  if(response.ok){
    const data=await response.json();
    if(data.object){
      const body=data.object,orbit=data.orbit||{},parameters=Object.fromEntries((orbit.elements||[]).map(item=>[item.name,item.value]));
      const physical=Object.fromEntries((data.phys_par||[]).filter(item=>['diameter','H','albedo','rot_per'].includes(item.name)).map(item=>[item.name,item.value]));
      const id=`sbdb-${slug(body.spkid||body.des||body.name)}`;
      const object={
        id,name:body.fullname||body.name||query,type:'Small Solar System body',color:0x9f9b95,radius:.13,
        description:`A small-body record resolved by the NASA/JPL Small-Body Database. Orbit and physical parameters are shown only when published in the catalogue.`,
        facts:{'JPL SPK-ID':body.spkid||'Not listed','Orbit epoch':orbit.epoch||'Not listed','Semi-major axis (AU)':parameters.a||'Not listed','Eccentricity':parameters.e||'Not listed','Inclination (deg)':parameters.i||'Not listed',...physical},
        source:data.signature?.source||`https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=${encodeURIComponent(query)}`,
        deep:false,dynamicCatalog:true
      };
      try{object.liveVector=await fetchHorizonsVector(body.spkid||body.des,'500@10')}catch(error){object.positionError=error.message}
      return object;
    }
  }else if(response.status!==400&&response.status!==404)throw new Error(`JPL Small-Body Database returned HTTP ${response.status}`);

  const safe=query.replace(/'/g,"''");
  const adql=`SELECT TOP 1 b.main_id,b.ra,b.dec,b.otype_txt FROM basic AS b JOIN ident AS i ON i.oidref=b.oid WHERE i.id='${safe}'`;
  const simbadUrl=`https://simbad.cds.unistra.fr/simbad/sim-tap/sync?query=${encodeURIComponent(adql)}&format=json`;
  const simbad=await fetch(simbadUrl);if(!simbad.ok)throw new Error(`SIMBAD returned HTTP ${simbad.status}`);
  const payload=await simbad.json();
  const columns=(payload.metadata||[]).map(column=>column.name);
  const values=payload.data?.[0];if(!values)return null;
  const row=Object.fromEntries(columns.map((column,index)=>[column,values[index]]));
  const name=row.main_id||query,ra=Number(row.ra),dec=Number(row.dec);
  return {
    id:`simbad-${slug(name)}`,name,type:row.otype_txt||'Astronomical object',color:0xaaa3df,radius:.24,deep:true,
    description:`Astronomical object resolved by SIMBAD. Confirm object classification and coordinates against the catalogue record.`,
    facts:{'Right ascension':Number.isFinite(ra)?`${ra.toFixed(5)}°`:'Not reported','Declination':Number.isFinite(dec)?`${dec.toFixed(5)}°`:'Not reported','Catalogue identifier':name},
    coordinates:Number.isFinite(ra)&&Number.isFinite(dec)?{ra,dec}:null,
    source:`https://simbad.cds.unistra.fr/simbad/sim-id?Ident=${encodeURIComponent(name)}`
  };
}
function slug(value){return String(value).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)}
function registerCatalogObject(object){
  const existing=objects.find(item=>item.id===object.id);if(existing){Object.assign(existing,object);return existing}
  objects.push(object);
  if(object.liveVector){sceneState.ephemerides||={positions:{},updatedAt:new Date().toISOString(),source:horizonsApi};sceneState.ephemerides.positions[object.id]=object.liveVector}
  if(THREE&&sceneState.scene){
    const group=new THREE.Group();group.name=object.id;group.userData.objectId=object.id;
    const material=new THREE.MeshStandardMaterial({map:canvasTexture(object.id,object.color),roughness:.9});
    const sphere=new THREE.Mesh(new THREE.SphereGeometry(object.radius,24,18),material);sphere.userData.objectId=object.id;group.add(sphere);
    const vector=object.liveVector;
    if(vector)group.position.set(vector[0]*4.7,vector[2]*4.7,vector[1]*4.7);
    else if(object.coordinates){const {ra,dec,distancePc}=object.coordinates,radius=distancePc?Math.min(40,8+Math.log10(distancePc+1)*7):18,raRad=ra*Math.PI/180,decRad=dec*Math.PI/180;group.position.set(radius*Math.cos(decRad)*Math.cos(raRad),radius*Math.sin(decRad),-radius*Math.cos(decRad)*Math.sin(raRad))}
    else group.position.set((objects.length%9-4)*2,((objects.length%5)-2)*1.5,-12);
    sceneState.scene.add(group);sceneState.meshes.set(object.id,group);group.visible=(sceneState.view==='deep')===Boolean(object.deep);
  }
}
function answerAssistant(query){
  const text=query.toLowerCase().trim();if(!text)return;
  const navCommand=/take me to|show|go to|find|open|return to|zoom to|navigate to/.test(text);
  const target=objects.find(object=>text.includes(object.name.toLowerCase()));
  if(navCommand&&target){setPage('Universe Map');selectObject(target.id,true);toast(`Navigating to ${target.name} in the 3D scene.`);return}
  if(/\b(pause|stop)\b/.test(text)){if(!sceneState.paused)toggleMotion();toast('3D motion paused.');return}
  if(/\b(resume|continue|play)\b/.test(text)){if(sceneState.paused)toggleMotion();toast('3D motion resumed.');return}
  if(/\b(return to earth|home)\b/.test(text)){setPage('Universe Map');selectObject('earth',true);return}
  if(navCommand){const destination=text.replace(/^(take me to|go to|find|open|zoom to|navigate to|show)\s+/,'').trim();void searchObject(destination);return}
  void answerWithGenerativeModel(query);
}
function initApp(){
  $('#today').textContent=new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(new Date());
  $('#stage-date').textContent=new Intl.DateTimeFormat(undefined,{day:'2-digit',month:'short',year:'numeric'}).format(new Date());
  const destinations=[['Universe Map','◉','Navigate a rotating, selectable 3D Solar System.'],['Explore','✧','Browse supported planets, moons, stars and galaxies.'],['Space News','▤','Load the official NASA astronomy picture of the day.'],['Discoveries','⌕','Open curated objects with scientific source links.']];
  $('#destinations').innerHTML=destinations.map(([page,icon,description])=>`<button class="destination-card" data-page="${page}"><b>${icon}</b><h3>${page}</h3><p>${description}</p></button>`).join('');
  document.body.addEventListener('click',event=>{const button=event.target.closest('[data-page]');if(button)setPage(button.dataset.page);if(event.target.closest('[data-open-map]'))setPage('Universe Map')});
  $('#search-form').addEventListener('submit',event=>{event.preventDefault();const query=$('#search').value;if(!query.trim())return;void searchObject(query)});
  $('#search').addEventListener('input',()=>{const query=$('#search').value.trim();if(!query)return;const matches=objects.filter(object=>object.name.toLowerCase().includes(query.toLowerCase()));$('#search').setAttribute('aria-description',matches.map(object=>object.name).slice(0,6).join(', ')||'No supported object matches')});
  $('#assistant-form').addEventListener('submit',event=>{event.preventDefault();answerAssistant($('#assistant-input').value);$('#assistant-input').value=''});
  $('#close-assistant-response').addEventListener('click',()=>$('#assistant-response').classList.add('hidden'));
  $('#collapse').addEventListener('click',()=>document.body.classList.toggle('collapsed'));
  $('#menu').addEventListener('click',()=>$('#sidebar').classList.toggle('mobile-open'));
  document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>setView(button.dataset.view)));
  $('#refresh-ephemerides').addEventListener('click',refreshEphemerides);
  $('#refresh-satellites').addEventListener('click',refreshSatellites);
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
