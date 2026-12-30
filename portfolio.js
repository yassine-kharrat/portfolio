const $ = s => document.querySelector(s)
const main = $('main'), header = $('header'), modal = $('dialog'), root = document.documentElement
const icons = {
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 moon:'<path d="M21 14A9.4 9.4 0 0 1 10 3a9.4 9.4 0 1 0 11 11Z"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 download:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6"/>',
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 external:'<path d="M5 19 19 5M7 5h12v12"/>',
 close:'<path d="M5 5l14 14m0-14L5 19"/>',
 hand:'<path d="M7 14V4a1.6 1.6 0 0 1 3.2 0v7-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7a7.3 7.3 0 0 1-13 4l-5-7a1.8 1.8 0 0 1 2.8-2Z"/>',
 center:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>'
}
const icon = n => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+icons[n]+'</svg>'
const monogram='<svg class="yk" viewBox="0 0 86 60" aria-hidden="true"><path fill="currentColor" d="M2 10C-1 5 3 1 7 5Q14 13 17 23C24 13 31 6 38 2C42 0 45 3 41 6C29 15 18 30 12 44C10 50 4 49 4 44C4 40 10 33 13 28Q8 16 2 10Z M46 8C48 1 54 2 54 7Q53 12 48 20Q65 8 74 5C79 3 82 7 77 10Q61 16 47 26C57 33 69 37 83 41C87 42 85 46 80 46C70 46 52 39 43 31L38 44C36 49 30 47 31 42Q32 37 46 8Z"/><path fill="var(--blue)" d="M2 55Q20 49 56 50C64 50 66 52 60 53Q30 54 6 59C2 60 0 57 2 55Z"/></svg>'
const picture=(src,alt='',lazy=false)=>'<img '+(lazy?'loading="lazy" ':'')+'draggable="false" src="assets/'+src+'" alt="'+alt+'">'
const ext=(url,label,style='link')=>`<a class="${style}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('external')}</a>`
const link=(path,label,style='link')=>`<a class="${style}" href="#/${path}">${label} ${icon('arrow')}</a>`
function saved(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{}}
let mode=saved('yk.view')==='classic'?'classic':'canvas', dark=saved('yk.theme')==='dark', route, sub, cleanup=()=>{}
function switcher(){
 const grid=[3,10,17].map(x=>[3,10,17].map(y=>`<circle fill="currentColor" stroke="none" r="1.6" cx="${x}" cy="${y}"/>`).join('')).join('')
 const list='<path d="M3 4h2m3 0h9M3 10h2m3 0h9M3 16h2m3 0h9"/>'
 const toggle=(value,label,drawing)=>`<button data-action="${value}" aria-label="${label} view" title="${label} view" aria-pressed="${mode===value}"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true">${drawing}</svg><span>${label}</span></button>`
 return `<div class="switch" role="group" aria-label="Portfolio view">${toggle('canvas','Canvas',grid)}${toggle('classic','Classic',list)}</div>`
}
function nav(){
 const current=route==='achievements'&&sub==='credentials'?'achievements/credentials':route
 const active=id=>mode==='canvas'&&id===current?' aria-current="page"':''
 const entry=id=>{
  const label=id==='achievements/credentials'?'Credentials':sections[id]
  if(mode==='classic'){
   const sec=id==='achievements/credentials'?'credentials':id
   return `<a href="#sec-${sec}" data-jump="sec-${sec}">${label}</a>`
  }
  return `<a href="#/${id}"${active(id)}>${label}</a>`
 }
 const primary=['experience','work','education','skills','research']
 const secondary=['achievements','achievements/credentials','community','about']
 const logoHref=mode==='classic'?'#sec-top':'#/'
 const contactHref=mode==='classic'?'#sec-contact':'#/contact'
 header.innerHTML=`<a class="logo" href="${logoHref}"${mode==='classic'?' data-jump="sec-top"':''} aria-label="Yassine Kharrat home"${active('')}>${monogram}</a>
 <nav class="dock" aria-label="Main">
  <div>${primary.map(entry).join('')}</div>
  <div>${secondary.map(entry).join('')}</div>
 </nav>
 <div class="tools">
  ${switcher()}
  <button data-action="theme" title="Switch to ${dark?'light':'dark'} mode" aria-label="Switch to ${dark?'light':'dark'} mode">${icon(dark?'moon':'sun')}</button>
  <button data-action="cv" class="resume" aria-label="Download CV" aria-haspopup="dialog">CV ${icon('download')}</button>
  <a href="${contactHref}"${mode==='classic'?' data-jump="sec-contact"':''}${active('contact')}>${mode==='classic'?'Contact':`Contact ${icon('external')}`}</a>
 </div>`
}
function technicalDiagram(type){
 const drawing=[
 '<path d="M15 58H48M152 58H185M100 8V28M100 88V108" stroke-dasharray="3 3"/><circle cx="100" cy="58" r="46"/><circle cx="100" cy="58" r="34"/><path d="m84 57 11 11 22-24" stroke="var(--blue)" stroke-width="3"/>',
 '<circle cx="100" cy="58" r="39" stroke-dasharray="3 4"/>'+Array.from({length:6},(_,i)=>'<g transform="rotate('+i*60+' 100 58)"><path d="M100 58V18"/><circle cx="100" cy="18" r="7" fill="var(--paper)"/></g>').join('')+'<circle cx="100" cy="58" r="11" fill="var(--blue)" stroke="none"/>',
 '<path d="M10 98H192M10 14V98M10 51H190" stroke-dasharray="3 3"/><path d="M24 98V55H87V98Z"/><path d="M110 98V17h63v81Z" fill="url(#hatch)" stroke="var(--blue)"/><g fill="currentColor" stroke="none" font-size="14" text-anchor="middle"><text x="55" y="48">50%</text><text x="142" y="12">93%</text></g>',
 ][type]
 return `<svg class="diagram" viewBox="0 0 200 116" stroke="currentColor" fill="none" aria-hidden="true"><defs><pattern id="hat${type}" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="var(--blue)"/></pattern></defs>${drawing.replaceAll('#hatch','#hat'+type)}</svg>`
}
const careerIcon=i=>technicalDiagram(i)
// The same flat sketches illustrate the project index, canvas, and case studies.
const projectSketches = {
 monkedh: {
  alt: 'Video and speech come together in one incident report.',
  caption: 'A single incident report combines camera observations and the call transcript.',
  art: `
  <g class="lines">
   <path d="M62 31H78Q89 31 89 42V53Q89 65 101 65H109M62 99H78Q89 99 89 88V77Q89 65 101 65M151 65H204"/>
   <path d="M195 60l6 5-6 5"/>
  </g>
  <g>
   <rect x="11" y="17" width="33" height="28" rx="5"/>
   <path d="M44 26l12-7v24l-12-7z"/>
   <circle class="solid" cx="19" cy="25" r="3"/>
   <path d="M10 96v6m8-14v22m8-31v40m8-32v24m8-30v36m8-26v16m8-11v6" stroke-width="3.4"/>
  </g>
  <circle class="wash" cx="130" cy="65" r="26"/>
  <path class="accent" d="M110 66h9l5-11 9 21 6-15 4 5h7" stroke-width="2.7"/>
  <path class="verified" d="M207 29h41l14 14v58h-55zM248 29v14h14"/>
  <path class="solid" d="M225 57C222 54 215 50 215 45a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-7 9-10 12Z"/>
  <path class="verified" d="M217 67h34m-34 10h34m-34 10h20"/>`
 },
 pharmai: {
  alt: 'A handwritten prescription is scanned and passed to a pharmacist for review.',
  caption: 'A pharmacist reviews the extracted prescription and any flagged interactions.',
  art: `
  <rect x="15" y="15" width="77" height="100" rx="2"/>
  <text x="25" y="47" font-size="29" font-weight="bold" font-family="Georgia,serif" fill="currentColor" stroke="none">℞</text>
  <path d="M60 30h22M60 38h13" stroke-width="1.5"/>
  <path d="M26 64q18-28 9-2t6-1q8-10 5 1t11-4q-3 9 15 2l9-2M26 83q18-13 21-9t-6 10q10-10 14-6t15-3M26 99q9-11 12-2t8-3q2 5 15 1" stroke-width="1.7"/>
  <g class="accent">
   <path d="M5 54v-9h9m79 0h9v9M5 75v9h9m79 0h9v-9" stroke-width="2.5"/>
   <path d="M3 66h101" stroke-width="2.5"/>
   <path d="M3 60h101v12H3z" fill="var(--blue)" opacity=".12" stroke="none"/>
  </g>
  <path class="lines" d="M114 65h37m-6-5 6 5-6 5"/>
  <rect x="168" y="24" width="89" height="82" rx="3"/>
  <path d="M178 44h12v12h-12zm0 28h12v12h-12zM204 47h41m-41 7h26m-26 21h41m-41 7h30" stroke-width="1.65"/>
  <path class="verified" d="M180 48l5 5 11-14m-16 37 5 5 11-14" stroke-width="3"/>`
 },
 nexaura: {
  alt: 'A legal question follows linked concepts back to a source in the Startup Act.',
  caption: 'Linked concepts connect a founder’s question to the relevant passage of the Startup Act.',
  art: `
  <path d="M15 40H48Q58 40 58 50V77Q58 88 48 88H31L16 100V88H15Q5 88 5 78V50Q5 40 15 40Z"/>
  <text x="31" y="76" text-anchor="middle" fill="currentColor" stroke="none" font-family="Inter,sans-serif" font-weight="630" font-size="32">?</text>
  <g class="lines" stroke-dasharray="3 5">
   <path d="M88 64 117 106 158 88 181 65M125 25l38 10 18 30M158 88l-23-23"/>
  </g>
  <path class="accent" d="M58 64H88L125 25 135 65H207" stroke-width="2.5"/>
  <g fill="var(--paper)">
   <circle cx="163" cy="35" r="6"/><circle cx="117" cy="106" r="6"/><circle cx="158" cy="88" r="6"/>
  </g>
  <g class="solid">
   <circle cx="88" cy="64" r="6"/><circle cx="125" cy="25" r="7"/><circle cx="135" cy="65" r="7"/><circle cx="181" cy="65" r="5"/>
  </g>
  <rect class="verified" x="207" y="26" width="57" height="78" rx="2"/>
  <path class="solid" d="M243 25h12v22l-6-5-6 5Z"/>
  <text x="219" y="63" font-size="31" font-family="Georgia,serif" font-weight="600" stroke="none" fill="currentColor">§</text>
  <path class="verified" d="M218 76h35m-35 8h35m-35 8h23" stroke-width="1.65"/>`
 }
}
function projectIllustration(id){
 const {alt,art}=projectSketches[id]
 return `<svg class="diagram schematic" viewBox="0 0 270 130" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${alt}">${art}</svg>`
}

function employerName(j){
 const file=j.id+(['kaust','addvocate'].includes(j.id)?'.svg':'.png')
 return `<span class="employerName">${picture(file)}${j.company}</span>`
}
function sheets(){
 return projects.slice(0,3).map(p=>`<a class="sheet" href="#/work/${p.id}"><h3>${p.name}</h3><span class="tag">${p.tag}</span>${projectIllustration(p.id)}<span class="go">Explore ${icon('external')}</span></a>`).join('')
}
function home(){
 const title=(path,label)=>`<h2><a href="#/${path}">${label} ${icon('external')}</a></h2>`
 return `<div class="viewport"><div class="board">
 <section class="intro">
 <a class="portrait frame" href="#/about" aria-label="About me — Yassine Kharrat">${picture('yassine.jpg','Yassine Kharrat')}<span>About me ${icon('external')}</span></a>
 <div class="identity"><div class="roles">AI engineer & researcher</div>
 <div class="homePlace">${icon('pin')} Rennes, France</div>
 <h1>Yassine <br>Kharrat<span>.</span></h1>
 <div class="line"><span class="blue">Agentic AI</span> <i>/</i> LLM reliability</div>
 <a class="availability" href="#/contact"><i></i> Open to contrat pro · September 2027</a>
 </div></section>
 <section class="selected">${title('experience','Professional experience')}
 <div class="log">${jobs.slice(0,3).map(j=>`<a class="employer" href="#/experience/${j.id}"><h3>${employerName(j)}</h3><span>${j.role}</span><time>${j.id==="addvocate"?"2025–26":j.date.slice(-4)}</time>${icon('external')}</a>`).join('')}</div></section>
 <section class="study">${title('research','Research')}
 <a href="#/research" class="manuscript paper"><div class="msmeta">LLM reliability <span>KAUST</span></div><b>SOCRates</b><strong>${paperTitle.slice(10)}</strong>
 <div class="excerpt">${picture('socrates.png','Excerpt from the SOCRates abstract')}</div><small>Submitted · ACM TRUST 2027</small></a></section>
 <section class="wall">${title('achievements','Trophy wall')}
 <a href="#/achievements" class="photos" aria-label="EY × Dauphine and more hackathon achievements"><div class="frame">${picture('gaica.png','Global AI Congress Africa')}</div><div class="frame">${picture('dauphine.png','EY × Dauphine hackathon · Second place')}<span>EY × Dauphine <b>2nd place</b></span></div></a></section>
 <section class="credentials">${title('achievements/credentials','Credentials')}
 <a class="stack" href="#/achievements/credentials" aria-label="Eight NVIDIA certificates and AWS Academy badge">${picture('agents.png')}${picture('rag.png','NVIDIA Building RAG Agents with LLMs')}</a></section>
 <section class="outboard cases">${title('work','Selected projects')}<div class="sheets">${sheets()}</div></section>
 <section class="outboard gathering">${title('community','Community')}<a class="frame" href="#/community">${picture('deepflow/group.jpg','DeepFlow Club members on the steps at ESPRIT')}<span>DeepFlow Club</span></a></section>
 </div></div>
 <div class="deskbar"><div class="drag"><div class="atlas" aria-label="Canvas locations"><button data-action="projects" title="Pan to projects" aria-label="Pan to projects"></button><button data-action="reset" title="Pan to overview" aria-label="Pan to overview"></button><button data-action="archive" title="Pan to community and credentials" aria-label="Pan to community and credentials"></button></div>${icon('hand')} Drag to explore</div><div class="zoom">
 <button data-action="out" aria-label="Zoom out">−</button><button data-action="reset" title="Reset canvas" aria-label="Fit to screen"><output>100%</output></button><button data-action="in" aria-label="Zoom in">+</button><button class="mini" data-action="reset" aria-label="Recenter canvas">${icon('center')}</button></div></div>`
}
const lead=(label,title,info='')=>`<div class="lead"><div class="eyebrow">${label}</div><h1>${title}</h1>${info?'<p>'+info+'</p>':''}</div>`
const figure=(src,alt)=>`<figure class="frame">${picture(src+'.png',alt,true)}</figure>`
function work(){
 const n=projects.findIndex(p=>p.id===sub)
 if(n<0)return lead('Team builds & hackathons','Projects<span>.</span>')+
 '<div class="sheets">'+sheets()+'</div><h2 class="sectionTitle">More projects</h2><div class="projectLedger">'+projects.slice(3).map(p=>`<a class="row" href="#/work/${p.id}"><strong>${p.name}</strong><span>${p.scale}</span>${icon('arrow')}</a>`).join('')+'</div>'
 const p=projects[n]
 return `<a class="back" href="#/work">‹ &nbsp; All projects</a>
 <div class="split case"><div>${lead(p.client,p.name+'<span>.</span>',p.hook)}${p.repo?ext('https://github.com/'+p.repo,'View on GitHub','btn primary'):link('experience','View experience')}</div>
 ${projectSketches[p.id]?'<figure class="sample">'+projectIllustration(p.id)+'<figcaption>'+projectSketches[p.id].caption+'</figcaption></figure>':p.photo?figure(p.photo,p.client):'<div class="bigType">'+p.scale+'</div>'}</div>
 <article>${[['The problem',p.problem],['System design',p.design],['Engineering decision',p.detail],['Outcome',p.result],['Tools',p.stack]].map(([a,b])=>`<section><h2>${a}</h2><p>${b}</p></section>`).join('')}</article>
 ${link('work/'+projects[(n+1)%projects.length].id,'Next project · '+projects[(n+1)%projects.length].name)}`
}
function experience(){
 return career.render(sub)
}
function education(){
 return degrees.page()
}
const techNames={pytorch:'PyTorch',nvidia:'NVIDIA GPUs',crewai:'CrewAI',gpt:'GPT-4o',opentofu:'OpenTofu',slurm:'Slurm',faiss:'FAISS',langchain:'LangChain',huggingface:'Hugging Face',scikitlearn:'scikit-learn',python:'Python',typescript:'TypeScript',nodedotjs:'Node.js',nestjs:'NestJS',fastapi:'FastAPI',postgresql:'PostgreSQL',redis:'Redis',neo4j:'Neo4j',qdrant:'Qdrant',docker:'Docker',kubernetes:'Kubernetes',gitlab:'GitLab CI',ansible:'Ansible',openstack:'OpenStack'}
// A model, a vector index and a scheduler have notebook symbols in place of brand marks.
const toolSymbols={
 gpt:'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 9h8m-8 4h5',
 faiss:'M4 4v16h16M8 13l4-7 7 5-4 5-7-3Zm4-7 3 10m-7-3 11-2',
 slurm:'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h1m-1 11h1m5-11h4m-4 11h4'
}
function logos(group){
 return '<ul role="list" class="logos">'+group.brands.split(' ').map(id=>{
  const name=techNames[id]
  const mark=toolSymbols[id]?`<svg class="icon" viewBox="0 0 24 24"><path d="${toolSymbols[id]}"/></svg>`:picture(id+'.svg',name)
  return `<li><span aria-hidden="true">${mark}</span>${name}</li>`
 }).join('')+'</ul>'
}
function skills(){
 if(sub!=='list')return notebook.page(sub)
 return `<div class="skillIndex">
  ${notebook.head(true)}
  <div class="skillRows">
   <div class="skillColumns mono" aria-hidden="true"><span>Capability</span><span>Methods &amp; tools</span><span>In practice</span></div>
   ${capabilities.map(c=>`<section class="skillBand" aria-labelledby="skill-${c.id}">
    <a class="skillName" href="#/skills/${c.id}" aria-labelledby="skill-${c.id}">
     <h2 id="skill-${c.id}">${c.title} ${icon('arrow')}</h2>
    </a>
    <div class="skillMethods">${c.methods.join(' · ')}${logos(c)}</div>
    <div class="skillExamples">${c.examples.map(([path,label])=>`<a href="#/${path}">${label} ${icon('external')}</a>`).join('')}</div>
   </section>`).join('')}
  </div>
 </div>`
}
function research(){
 return researchStudy.page()
}
function achievements(){
 if(sub==='credentials')return certificateBook.page()
 return `<div class="trophyIntro"><h1>Trophy Wall<span>.</span></h1><p><b>12 podium finishes</b> in 18+ hackathons</p></div>
 <div class="gallery">${awards.map((a,i)=>`<section>
  <button class="frame" data-action="photo" data-id="${i}" aria-label="Enlarge photo and read about ${a.title}" aria-haspopup="dialog">${picture(a.file+'.png',a.title,true)}<span class="awardCap"><span>${a.title}</span><b>${a.rank}</b></span></button>
  <div class="awardRank">${a.rank} <span>· ${a.date}</span></div>
  <h2>${a.title}</h2><p>${a.caption}</p>
  <div class="awardActions">
   <button class="link" data-action="photo" data-id="${i}" aria-label="Read the story of ${a.title}" aria-haspopup="dialog">Read story ${icon('external')}</button>
   ${a.project?link('work/'+a.project,'Explore project'):''}
  </div>
 </section>`).join('')}</div>`
}
function awardPhoto(a){
 const proof=a.source?ext(a.source[1],a.source[0]):''
 popup(a.title,`<figure class="awardPhoto">
  ${picture(a.file+'.png',a.title+' team')}
  <figcaption><div class="mono">${a.rank} · ${a.date}</div>
   <h3>${a.topic}</h3>
   <p>${a.caption}</p><p>${a.detail}</p>${proof}
  </figcaption>
 </figure>`)
}
function community(){
 return deepFlow.page()
}
function about(){
 return `<div class="split about"><div>${lead('About me · Rennes, France','Yassine Kharrat<span>.</span>','I build AI agents and study what happens when they get things wrong.')}
 <p>At Addvocate.ai, I saw a sales assistant struggle to choose the right tool. Giving six agents narrower responsibilities made the system faster and more reliable. At KAUST, I took a related question into research. How can we tell when a confident report goes beyond its evidence?</p>
 <p>I’m pursuing a double degree in AI and cloud engineering at ESPRIT and IMT Atlantique. I’m looking for a contrat pro (work-study) starting in September 2027, with flexibility to relocate.</p>
 <div class="buttons"><button class="btn primary" data-action="cv">${icon('download')} Download CV</button><a href="#/contact" class="btn">Contact me</a></div></div>
 <div class="frame portrait">${picture('yassine.jpg','Yassine Kharrat')}<span>Rennes, France</span></div></div>
 <article><section><h2>Languages</h2><p>Arabic is my first language. I work in English (IELTS 7.5, C1) and French (C1 written comprehension and listening, B2 speaking). I also speak basic German (A2).</p></section>
 <section><h2>Outside engineering</h2><div><p>I’ve spent seven years practicing macro photography. I also record voice-overs and experiment with voice interfaces.</p></div></section></article>`
}
function contact(){
 return `<section class="contact"><div class="contactCard"><div class="contactNote">Open to relocate · Sept 2027</div>${lead('Rennes, France','Contact me<span>.</span>','I’m looking for an AI engineering contrat pro (work-study) starting in September 2027, with flexibility to relocate.')}
 <div class="email"><a href="mailto:${mail}">${mail}</a><button data-action="copy" aria-label="Copy email address">${icon('copy')} <span aria-live="polite">Copy</span></button></div>
 <div class="buttons"><button data-action="cv" class="btn primary">${icon('download')} Download CV</button>${ext('https://linkedin.com/in/yassine-kharrat','LinkedIn')}${ext('https://github.com/yassine-kharrat','GitHub')}</div></div></section>`
}
const desktop=matchMedia('(min-width:1060px) and (min-height:650px)')
let zoomAction=()=>{}
function setupBoard(){
 const area=$('.viewport'),board=$('.board'),percent=$('.zoom output')
 let zoom=1,x=0,y=0,drag=null,moved=false
 function position(){
  if(!desktop.matches){board.style.transform='';return}
  const w=area.clientWidth,h=area.clientHeight,scale=Math.min(w/1560,h/765)*zoom
  const clamp=(v,lo,hi)=>Math.min(Math.max(v,lo),hi)
  x=clamp(x,Math.min(0,w/2-1330*scale),Math.max(0,1205*scale-w/2))
  y=clamp(y,Math.min(0,h/2-680*scale),Math.max(0,700*scale-h/2))
  board.style.transform=`translate(${(w-1560*scale)/2+x}px,${(h-765*scale)/2+y}px) scale(${scale})`
  const loc=x/scale>280?'projects':x/scale< -520?'archive':'reset'
  for(const b of area.parentNode.querySelectorAll('.atlas button')){b.setAttribute('aria-pressed',String(b.dataset.action===loc))}
  area.style.backgroundPosition=x+'px '+y+'px'
  percent.textContent=Math.round(zoom*100)+'%'
  $('[data-action=in]').disabled=zoom>=2.2
  $('[data-action=out]').disabled=zoom<=.55
 }
 zoomAction=action=>{
  if(['reset','projects','archive'].includes(action)){
   zoom=1;y=0
   const scale=Math.min(area.clientWidth/1560,area.clientHeight/765)
   x=(action==='projects'?490:action==='archive'?-900:0)*scale
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    board.getAnimations().forEach(a=>a.cancel())
    const from=board.style.transform;position()
    if(from&&desktop.matches)board.animate([{transform:from},{transform:board.style.transform}],{duration:380,easing:'cubic-bezier(.18,.7,.1,1)'})
   }
  }
  else{const old=zoom;zoom=Math.max(.55,Math.min(2.2,zoom*(action==='in'?1.15:1/1.15)));x*=zoom/old;y*=zoom/old}
  position()
 }
 area.onpointerdown=e=>{
  if(!desktop.matches||e.button!==0||!e.isPrimary)return
  board.getAnimations().forEach(a=>a.cancel())
  drag=[e.clientX,e.clientY,x,y];moved=false
 }
 area.onpointermove=e=>{
  if(!drag||!e.isPrimary||!(e.buttons&1))return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(!moved&&Math.hypot(dx,dy)<5)return
  moved=true;area.setPointerCapture(e.pointerId);area.classList.add('panning')
  x=drag[2]+dx;y=drag[3]+dy;position()
 }
 area.onpointercancel=area.onlostpointercapture=area.onpointerup=()=>{drag=null;area.classList.remove('panning')}
 area.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation();moved=false}},true)
 area.onwheel=e=>{if(!desktop.matches||e.ctrlKey||e.metaKey)return;e.preventDefault()
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){x-=e.deltaX||e.deltaY;position();return}
  const old=zoom;zoom=Math.max(.55,Math.min(2.2,old*Math.exp(-e.deltaY*.0015)));x*=zoom/old;y*=zoom/old;position()}
 area.onfocusin=e=>{if(desktop.matches&&e.target.matches(':focus-visible')){const r=e.target.getBoundingClientRect();if(r.left<0||r.right>innerWidth||r.top<header.offsetHeight||r.bottom>innerHeight){x+=innerWidth/2-(r.left+r.right)/2;y+=(innerHeight+header.offsetHeight-r.top-r.bottom)/2;position()}}}
 const resize=()=>{zoomAction('reset')}
 window.addEventListener('resize',resize)
 cleanup=()=>{window.removeEventListener('resize',resize);zoomAction=()=>{}}
 position()
}
function popup(title,body){
 modal.innerHTML=`<div class="dialogbar"><h2 id="modalTitle">${title}</h2><button data-action="close" aria-label="Close">${icon('close')}</button></div>${body}`
 modal.showModal()
}
function downloads(){
 popup('Download CV', ['EN','FR'].map(l=>`<a download href="assets/Yassine-Kharrat-${l}.pdf" class="row"><strong>${l==='EN'?'English':'Français'}</strong><span>PDF</span>${icon('download')}</a>`).join(''))
}
function classicPage(){
 const roles=career.all()
 const programs=degrees.all()
 const certs=certificateBook.all()
 const dfPhotos=[
  {src:'group',caption:'DeepFlow Club at ESPRIT',alt:'DeepFlow members gathered on the steps at ESPRIT beside the club banner'},
  {src:'workshop',caption:'ML & deep learning workshops',alt:'A mentor and two students looking at code together on a laptop'},
  {src:'nvidia',caption:'NVIDIA RAG agents prep',alt:'Students following a hands-on exercise on retrieval agents in a DeepFlow classroom'},
  {src:'tour-group',caption:'Al Khwarizmi Tour with Jack Dongarra',alt:'DeepFlow members and Jack Dongarra together at Tunis Science City'}
 ]
 const clHead=(id,eyebrow,title,aside='')=>`<div class="cl-head"><div><div class="eyebrow">${eyebrow}</div><h2 id="${id}-title">${title}</h2></div>${aside?`<div class="cl-aside">${aside}</div>`:''}</div>`

 return `<div class="cl-wrap">
  <section id="sec-top" class="cl-hero">
   <div class="cl-heroText">
    <div class="eyebrow">AI Engineer &amp; Researcher · Rennes, France</div>
    <h1>Yassine Kharrat<span>.</span></h1>
    <p class="cl-tagline"><b>Agentic AI</b> &amp; LLM reliability — building production multi-agent systems and studying how to evaluate LLM claims under incomplete evidence.</p>
    <p class="cl-sub">Double degree student in AI and cloud engineering at ESPRIT and IMT Atlantique. Open to a contrat pro (work-study) starting September 2027.</p>
    <div class="buttons">
     <button class="btn primary" data-action="cv">${icon('download')} Download CV</button>
     <a href="#sec-contact" data-jump="sec-contact" class="btn">Contact me</a>
     ${ext('https://linkedin.com/in/yassine-kharrat','LinkedIn')}
     ${ext('https://github.com/yassine-kharrat','GitHub')}
    </div>
   </div>
   <figure class="cl-portrait">${picture('yassine.jpg','Yassine Kharrat')}</figure>
  </section>

  <section id="sec-experience" class="cl-sec" aria-labelledby="sec-experience-title">
   ${clHead('sec-experience','Career &amp; research roles','Experience','7 positions · 2023 – 2027')}
   <div class="cl-list">
    ${roles.map(j=>`<article class="cl-job">
     <div class="cl-jobWhen"><time>${j.date}</time><span>${j.where||'Group Cloud Platform'}</span><small>${j.kind}</small></div>
     <div class="cl-jobMain">
      <div class="cl-jobTop">${picture(j.logo,j.company)}<div><h3>${j.name}</h3><span>${j.role}${j.team?' · '+j.team:''}</span></div></div>
      <p>${j.lead}</p>
      <ul class="cl-points">${j.sections.map(([k,v])=>`<li><b>${k}:</b> ${v}</li>`).join('')}</ul>
      ${j.tools?`<div class="cl-tags">${j.tools.split(' · ').map(t=>`<span>${t}</span>`).join('')}</div>`:''}
     </div>
     <div class="cl-jobOutcome"><strong>${j.outcome}</strong>${j.note?`<span>${j.note}</span>`:''}</div>
    </article>`).join('')}
   </div>
  </section>

  <section id="sec-work" class="cl-sec" aria-labelledby="sec-work-title">
   ${clHead('sec-work','Team builds &amp; hackathons','Projects','6 selected builds')}
   <div class="cl-grid2">
    ${projects.map(p=>`<article class="cl-card">
     <div class="cl-cardMeta"><span>${p.client}</span><span class="cl-pill">${p.tag}</span></div>
     <h3>${p.name}</h3>
     <p class="cl-hook">${p.hook}</p>
     <p>${p.design} ${p.result}</p>
     <div class="cl-cardFoot">
      <span class="mono">${p.stack}</span>
      ${p.repo?ext('https://github.com/'+p.repo,'GitHub'):''}
     </div>
    </article>`).join('')}
   </div>
  </section>

  <section id="sec-education" class="cl-sec" aria-labelledby="sec-education-title">
   ${clHead('sec-education','Double diplôme','Education','ESPRIT × IMT Atlantique')}
   <div class="cl-grid2">
    ${programs.map(p=>`<article class="cl-card">
     <div class="cl-eduTop">${picture(p.brand,p.name)}<div><h3>${p.name}</h3><span>${p.place}</span></div><time>${p.dates}</time></div>
     <h4>${p.title}</h4>
     <p class="cl-evidence">${p.evidence}</p>
     <p>${p.intro}</p>
     <ul class="cl-courses">${p.courses.map(([c,m,t])=>`<li><div><b>${c}</b>${m?`<em>${m}</em>`:''}</div><span>${t}</span></li>`).join('')}</ul>
     <div class="cl-eduProj"><b>${p.project}</b> <small>(${p.lab} · ${p.kind})</small><p>${p.note} ${p.method}</p></div>
     <div class="cl-cardFoot">${ext(p.source[0],p.source[1])}</div>
    </article>`).join('')}
   </div>
  </section>

  <section id="sec-skills" class="cl-sec" aria-labelledby="sec-skills-title">
   ${clHead('sec-skills','Technical stack','Skills','5 core areas')}
   <div class="cl-list">
    ${capabilities.map(c=>`<div class="cl-skillRow">
     <div><h3>${c.title}</h3><p class="cl-skillStory">${c.story}</p></div>
     <div><div class="cl-methods">${c.methods.join(' · ')}</div>${logos(c)}</div>
    </div>`).join('')}
   </div>
  </section>

  <section id="sec-research" class="cl-sec" aria-labelledby="sec-research-title">
   ${clHead('sec-research','LLM reliability &amp; explainable security','Research')}
   <div class="cl-research">
    <article class="cl-card">
     <div class="cl-cardMeta"><span>First author · CyberSaR Lab, KAUST</span><span class="cl-pill">Submitted · ACM TRUST 2027</span></div>
     <h3>SOCRates — ${paperTitle.slice(10)}</h3>
     <p>Security analysts use large language models to turn technical evidence into incident reports. A fabricated indicator can send an investigation in the wrong direction. Yet a claim that cannot be verified from an incomplete record may still be true.</p>
     <p>We introduce SOC-HAL, a benchmark for evaluating individual claims in AI-generated security reports. It distinguishes statements that conflict with the evidence from those that remain unresolved, and connects each claim to the security issue and analyst decision impact.</p>
     <div class="cl-cardFoot"><span class="mono">March 7–9, 2027 · Washington, DC &amp; online</span>${ext('https://eigtrust.acm.org/trust2027/','ACM TRUST 2027')}</div>
    </article>
    <article class="cl-card">
     <div class="cl-cardMeta"><span>Co-author · RDI WirelessCom Lab, ESPRIT</span><span class="cl-pill">Jan – May 2026</span></div>
     <h3>Explainable DDoS Detection with Transformer Experts</h3>
     <p>An ensemble of three transformer experts examines timing, protocol context, and traffic feature interactions. A learned gate combines them to detect attacks, classify 13 DDoS types, and estimate severity, while attention maps highlight the time windows and features behind an alert.</p>
     <div class="cl-cardFoot"><span class="mono">PyTorch · Multi-task learning · CIC-DDoS2019</span></div>
    </article>
   </div>
  </section>

  <section id="sec-achievements" class="cl-sec" aria-labelledby="sec-achievements-title">
   ${clHead('sec-achievements','Hackathons &amp; competitions','Achievements','12 podium finishes in 18+ hackathons')}
   <div class="cl-awards">
    ${awards.map((a,i)=>`<article class="cl-award">
     <button class="cl-awardImg" data-action="photo" data-id="${i}" aria-label="Enlarge photo for ${a.title}" aria-haspopup="dialog">${picture(a.file+'.png',a.title)}</button>
     <div class="cl-awardBody">
      <div class="mono">${a.rank} · ${a.date}</div>
      <h3>${a.title}</h3>
      <p>${a.caption}</p>
      <div class="cl-awardLinks">
       <button class="link" data-action="photo" data-id="${i}">Read story ${icon('external')}</button>
       ${a.source?ext(a.source[1],a.source[0]):''}
      </div>
     </div>
    </article>`).join('')}
   </div>
  </section>

  <section id="sec-credentials" class="cl-sec" aria-labelledby="sec-credentials-title">
   ${clHead('sec-credentials','Certifications &amp; badges','Credentials',`${certs.length} verified records`)}
   <div class="cl-certs">
    ${certs.map(c=>`<div class="cl-certRow">
     <span class="mono">${c.no}</span>
     <div class="cl-certInfo"><strong>${c.title}</strong><span>${c.badge?'AWS Academy':'NVIDIA Deep Learning Institute'}${c.issued?' · '+c.issued:''}</span></div>
     <div class="cl-certActions">
      ${c.pdf?ext(c.pdf,'PDF'):''}
      ${ext(c.url,'Verify')}
     </div>
    </div>`).join('')}
   </div>
  </section>

  <section id="sec-community" class="cl-sec" aria-labelledby="sec-community-title">
   ${clHead('sec-community','ESPRIT AI club · 2024 – 2026','Community · DeepFlow Club','70 → 95 active members')}
   <p class="cl-lead">As president of ESPRIT’s AI club (Sep 2025 – May 2026; Vice Technical Manager 2024–25), I launched a second track in generative AI and led 21 workshops across ML/DL and RAG agents, plus hosted Turing Award laureate Jack Dongarra during the Al Khwarizmi Tour.</p>
   <div class="cl-strip">
    ${dfPhotos.map(ph=>`<figure><img src="assets/deepflow/${ph.src}.jpg" alt="${ph.alt}"><figcaption>${ph.caption}</figcaption></figure>`).join('')}
   </div>
   <div class="cl-cardFoot">${ext('https://linktr.ee/club.deepflow','DeepFlow Club links')}</div>
  </section>

  <section id="sec-about" class="cl-sec" aria-labelledby="sec-about-title">
   ${clHead('sec-about','Background','About')}
   <div class="cl-grid2">
    <div>
     <p>At Addvocate.ai, I saw a sales assistant struggle to choose the right tool. Giving six agents narrower responsibilities made the system faster and more reliable. At KAUST, I took a related question into research: how can we tell when a confident report goes beyond its evidence?</p>
    </div>
    <div class="cl-aboutMeta">
     <div><b>Languages</b><p>Arabic (native), English (IELTS 7.5, C1), French (C1 comprehension, B2 speaking), German (A2).</p></div>
     <div><b>Outside engineering</b><p>Seven years practicing macro photography, voice-over recording, and experimenting with voice interfaces.</p></div>
    </div>
   </div>
  </section>

  <section id="sec-contact" class="cl-sec cl-contact" aria-labelledby="sec-contact-title">
   ${clHead('sec-contact','Rennes, France · Open to relocate','Contact')}
   <p class="cl-lead">Looking for an AI engineering contrat pro (work-study) starting in September 2027, with flexibility to relocate.</p>
   <div class="email"><a href="mailto:${mail}">${mail}</a><button data-action="copy" aria-label="Copy email address">${icon('copy')} <span aria-live="polite">Copy</span></button></div>
   <div class="buttons"><button class="btn primary" data-action="cv">${icon('download')} Download CV</button>${ext('https://linkedin.com/in/yassine-kharrat','LinkedIn')}${ext('https://github.com/yassine-kharrat','GitHub')}</div>
  </section>
 </div>`
}
document.addEventListener('click',async e=>{
 const jump=e.target.closest('[data-jump]')
 if(jump){
  e.preventDefault()
  const el=document.getElementById(jump.dataset.jump)
  if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  header.querySelectorAll('[data-jump]').forEach(a=>a.removeAttribute('aria-current'))
  if(jump.dataset.jump!=='sec-top')jump.setAttribute('aria-current','location')
  return
 }
 const control=e.target.closest('[data-action]'),a=control?.dataset.action,i=control?.dataset.id
 if(e.target===modal||a==='close')modal.close()
 const currentLink=e.target.closest('header a[aria-current]')
 if(currentLink&&currentLink.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  if(!route&&mode==='canvas')zoomAction('reset')
  window.scrollTo(0,0)
  main.focus({preventScroll:true})
 }
 if(a==='cv')downloads()
 if(a==='theme'){dark=!dark;saved('yk.theme',dark?'dark':'light');root.classList.toggle('dark',dark);nav();$('[data-action=theme]').focus({preventScroll:true})}
 if((a==='classic'||a==='canvas')&&a!==mode){
  mode=a;saved('yk.view',a)
  const prevRoute=route
  render()
  if(mode==='classic'&&prevRoute){
   const targetId='sec-'+(prevRoute==='achievements'&&sub==='credentials'?'credentials':prevRoute)
   document.getElementById(targetId)?.scrollIntoView({behavior:'instant'})
  }
  if(e.detail===0)document.querySelector('.switch [aria-pressed="true"]')?.focus({preventScroll:true})
 }
 if(['in','out','reset','projects','archive'].includes(a))zoomAction(a)
 if(a==='photo')awardPhoto(awards[i])

 if(a==='copy'){
  try{await navigator.clipboard.writeText(mail);control.querySelector('span').textContent='Copied'}
  catch{const r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);control.querySelector('span').textContent='Email selected'}
 }
})
document.addEventListener('keydown',e=>{
 if(!route&&desktop.matches&&!modal.open&&!e.ctrlKey&&!e.metaKey&&['ArrowRight','ArrowLeft','Home'].includes(e.key)){const loc=$('.atlas [aria-pressed=true]')?.dataset.action;zoomAction(e.key==='Home'?'reset':e.key==='ArrowLeft'?(loc==='archive'?'reset':'projects'):(loc==='projects'?'reset':'archive'))}
 if(!route&&desktop.matches&&!modal.open&&!e.ctrlKey&&!e.metaKey&&['+','=','-','0'].includes(e.key))zoomAction(e.key==='0'?'reset':e.key==='-'?'out':'in')
})
$('.skip').onclick=e=>{e.preventDefault();main.focus()}
function render(){
 const tabFocus=route==='skills'&&document.activeElement?.matches('.nbTabs a:focus-visible')
 const views={experience,work,education,skills,research,achievements,community,about,contact}
 cleanup();cleanup=()=>{}
 if(modal.open)modal.close()
 ;[route,sub]=location.hash.replace(/^#\/?/,'').split('/')
 if(route==='journey')route='education'
 if(route==='work'&&['addy','sqlx'].includes(sub)){route='experience';sub=sub==='addy'?'addvocate':'regnology'}
 if(!Object.hasOwn(views,route))route=''
 if(mode==='classic'){
  root.className='classic'+(dark?' dark':'')
  nav()
  document.title='Yassine Kharrat · AI Engineering & Research'
  main.innerHTML=`<div class="page view-classic">${classicPage()}<footer><a href="#sec-top" data-jump="sec-top" aria-label="Yassine Kharrat top"><span>Yassine Kharrat</span>${monogram}</a><a href="#sec-about" data-jump="sec-about">About</a><button data-action="cv">Download CV</button><a href="#sec-contact" data-jump="sec-contact">Contact</a></footer></div>`
  window.scrollTo(0,0)
  main.focus({preventScroll:true})
  return
 }
 root.className=mode+(route?' internal':' home')+(dark?' dark':'')
 nav()
 document.title=((route==='achievements'&&sub==='credentials'?'Credentials':'')||(route==='skills'&&capabilities.find(c=>c.id===sub)?.title)||(route==='experience'&&career.title(sub))||jobs.find(j=>j.id===sub)?.company||projects.find(p=>p.id===sub)?.name||sections[route]||(route?'Contact':'AI Engineering & Research'))+' · Yassine Kharrat'
 main.innerHTML=route?`<div class="page view-${route}">${views[route]()}<footer><a href="#/" aria-label="Yassine Kharrat home"><span>Yassine Kharrat</span>${monogram}</a><a href="#/about">About</a><button data-action="cv">Download CV</button><a href="#/contact">Contact</a></footer></div>`:home()
 if(!route&&mode==='canvas')setupBoard()
 if(route==='achievements'&&sub==='credentials')cleanup=certificateBook.bind(main,modal)
 if(route==='community')cleanup=deepFlow.bind(main,modal)
 window.scrollTo(0,0)
 const target=tabFocus&&route==='skills'?$('.nbTabs [aria-current]'):null
 ;(target||main).focus({preventScroll:true})
}
window.addEventListener('hashchange',render)
render()




