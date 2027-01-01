// One story per role or project. Hash links work on static hosting and file://.
// Keep the originating board mounted so Back also preserves its pan and zoom.
window.stories=(()=>{
 const page=document.createElement('dialog')
 page.id='story'
 page.setAttribute('aria-labelledby','case-title')
 document.body.append(page)
 const q=sel=>page.querySelector(sel)
 const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
 const arrow=icon('arrow'), down='<span class="drop">'+arrow+'</span>'
 const chain='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M9.5 14.5l5-5m-7 1.1L5.1 13A4.2 4.2 0 0 0 11 19l2.4-2.5m-2.8-9 2.5-2.4A4.2 4.2 0 0 1 19 11l-2.4 2.4"/></svg>'
 const studyData={
 "societe-generale": {
  "lead": "I’ll help build an AI assistant for the bank’s developers. They’ll describe what they need and get a cloud deployment plan."
 },
 "wirelesscom": {
  "lead": "At ESPRIT, I helped build a model that detects network attacks, distinguishes 13 types of DDoS traffic and estimates severity."
 },
 "vermeg": {
  "lead": "I built a pipeline and a REST API so applications could query consistent banking and market records."
 },
 "vermeg-2023": {
  "steps": [],
  "lead": "I spent six weeks observing the Turkana team in Tunis. I followed how a bank’s requirements became software decisions and why engineers agreed on data definitions before writing code."
 },
 "kaust": {
  "steps": [],
  "lead": "I built a benchmark that checks AI-written incident reports claim by claim, separating what the evidence contradicts from what it can’t yet confirm. I wrote the paper, SOCRates, as first author."
 },
 "integricar": {
  "steps": [
   [
    "Identify the part",
    "We trained a vision model to outline 23 vehicle parts in photos. Here it picks out the front door.",
    "23 recognizable parts"
   ],
   [
    "Classify the damage",
    "The system distinguishes six kinds of damage. This scratch stops at the edge of the door, so the front fender stays off the estimate.",
    "6 types of damage"
   ],
   [
    "Review the estimate",
    "We kept pricing separate from damage detection. The adjuster can check the proposed repair and its cost against the Tunisian price schedule.",
    "Tunisian price schedule · human review"
   ]
  ],
  "lead": "We built a tool that spots damage in car photos and gives insurance adjusters a repair estimate they can check part by part."
 },
 "eaglescout": {
  "steps": [
   [
    "Find a match",
    "Our prototype combines exact terms with semantic search to retrieve relevant evidence for an advisory.",
    "Matching evidence"
   ],
   [
    "Read the local context",
    "A local graph links systems to the services they support. An alert affecting a critical service can warrant closer review.",
    "Example service dependencies"
   ],
   [
    "Explain the priority",
    "We grouped evidence by compliance requirement so a reviewer could trace a recommendation back to the affected system.",
    "Traceable review"
   ]
  ],
  "lead": "We built a way to prioritize security alerts using a company’s own network map. Sensitive infrastructure data stays on site."
 },
 "nexaura": {
  "steps": [
   [
    "Start with a question",
    "A founder may use different words from the law. Qdrant finds passages with a related meaning.",
    "Semantic search"
   ],
   [
    "Follow the connections",
    "Our ComplianceGuard module used Neo4j to connect concepts and definitions. A similar paragraph might describe a different obligation.",
    "Knowledge graph"
   ],
   [
    "Check the source",
    "A corrective retrieval step checked the evidence before drafting the answer. Market research and candidate profiles stayed outside the legal evidence base.",
    "Source article"
   ]
  ],
  "lead": "We helped founders trace a compliance question to the relevant article of Tunisia’s Startup Act."
 },
 "furniverse": {
  "steps": [
   [
    "Find the shape",
    "CLIP puts images and descriptions in a shared space. A shopper can start with a photo even if they cannot name the style.",
    "Image and text"
   ],
   [
    "Match the palette",
    "K-means extracts dominant colors. We stored them alongside visual and textual representations in Qdrant.",
    "Dominant colors"
   ],
   [
    "Complete the room",
    "Node2Vec captured items frequently bought together. Combining rankings lets a matching table surface alongside a visually similar chair.",
    "Co-purchase signals"
   ]
  ],
  "lead": "We built a furniture search that accepts a photo, a description or both. It can also suggest pieces people buy together."
 }
}
 const ratios={dauphine:4/3,gaica:16/9,cyberia:4/3,international:1280/625,cure:4/3,startup:1280/853,finnova:1,team:1280/1014,club:1280/868,bal:1280/853}
 const names={gaica:'Five Pickles',international:'Elevate',cure:'Your Lab Twin',startup:'AivyLearn',finnova:'SkyRam',team:'DAIVE',club:'Pegasus Rise',bal:'FabriK'}
 const panel=()=>q('.caseScroll')
 let active,source,origin,backHash='',baseHash,baseTitle,move,copyTimer,step=0,slide=0
 function details(hash){
  let [group,id,part]=hash.replace(/^#\/?/,'').split('/')
  if(group==='work'&&['addy','sqlx'].includes(id)){group='experience';id=id==='addy'?'addvocate':'regnology'}
  const job=group==='experience'&&career.all().find(j=>j.id===id)
  const project=group==='work'&&projects.find(p=>p.id===id)
  const award=awards.find(a=>project?a.project===id:group==='awards'&&a.file===id)
  if(!job&&!project&&!award)return null
  const key=job?.id||project?.id||award.file
  const m=studyData[key]||{}
  return {...m,key,job,project,award,part,title:job?.name||project?.name||names[key]||award.title,
   path:'#/'+group+'/'+id,group,home:job?'#/experience':award?'#/achievements':'#/work'}
 }
 const backLabel=()=>{
  if(root.classList.contains('classic'))return 'Back to overview'
  return ({experience:'Back to experience',work:'Back to projects',achievements:sub==='credentials'?'Back to certificates':'Back to awards',education:'Back to education',research:'Back to research',skills:'Back to skills',about:'Back to about',community:'Back to community'})[route]||'Back to canvas'
 }
 function head(){
  return `<div class="caseHead"><button data-leave>${arrow}<span>${backLabel()}</span></button>
   <div class="right-tools">${languages()}<button data-copy aria-label="Copy link">${chain}<span class="copyText" aria-live="polite">Copy link</span></button></div></div>`
 }
 const sourceLink=p=>ext('https://github.com/'+p.repo,githubMark+'<span>Source code</span>','repoLink')
 const toTop=label=>`<button data-up>${arrow}<span>${label}</span></button>`
 function accordion(steps){
  return `<div class="caseSteps">${steps.map(([title,body],i)=>`<div class="part">
   <button aria-controls="descr-${i}" data-step="${i}"><small>0${i+1}</small><span>${title}</span><span class="plus" aria-hidden="true"></span></button>
   <div id="descr-${i}"><p>${body}</p></div></div>`).join('')}</div>`
 }
 function art(id,tools){
  return `<figure class="illustration">
   ${plates.draw(id)}
   <figcaption><span>FIG. 0<b>1</b></span><i></i><span class="figureNote" aria-live="polite"></span></figcaption>
   ${tools?'<div class="used">'+tools+'</div>':''}
  </figure>`
 }
 function awardPanel(c){
  const {award:a,key,project:p,title}=c
  const result=key==='integricar'?`<div class="timeFact">
    <div class="stat">30 min <svg viewBox="0 0 70 26" aria-hidden="true"><path d="M2 13Q28 10 64 12M52 3Q59 10 66 12Q57 14 51 22" fill="none" stroke="currentColor" stroke-width="1.7"/></svg><strong>&lt; 2 min<svg viewBox="0 0 126 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8Q53 1 124 3Q67 2 28 7" fill="none" stroke="currentColor" stroke-width="1.9"/></svg></strong></div>
    <p>Time to assess one sample claim, first by hand and then with the prototype.</p></div>`:''
  return `<section class="storyPage onePage ${p?'':'shortCase'}"><div class="caseText">
    <div class="slug"><span>${a.title}</span> &nbsp; / &nbsp; <span>${a.date}</span></div>
    <h1 id="case-title">${title}<span>.</span></h1>
    <p class="stand">${p?c.lead:a.caption}</p>${result}
    ${p?`<button class="storyAction" data-explain><span>See how it works</span>${down}</button>`:`<p class="detailText">${a.detail}</p>`}
   </div>
   <div class="photoMount"><figure class="keepsake" style="--ratio:${ratios[a.file]}">
    ${picture(a.file+'.png',a.title)}
    <figcaption><span>${a.title}</span><span>${a.rank}</span></figcaption>
   </figure>
   ${a.source&&a.file!=='cyberia'?ext(a.source[1],'<span>'+a.source[0]+'</span>','photoProof'):''}</div>
  </section>`
 }
 function roleMeta(j){
  return `<div class="roleMeta"><span>${j.role}</span><span>${j.date}</span>${j.where?'<span>'+j.where+'</span>':''}</div>`
 }
 function slug(c){
  if(c.job?.id==='addvocate'||c.job?.id==='kaust'){
   const label=c.job.id==='kaust'?c.job.team:'9 months total'
   return `<div class="roleSlug">${picture(c.job.logo)}<div><span>${label}</span><strong>${c.job.kind}</strong></div></div>`
  }
  if(c.job)return `<div class="roleSlug">${picture(c.job.logo)} <span>${c.job.kind}</span></div>`
  return `<div class="slug">${c.project.client}</div>`
 }

 // Distinct formats for the experiences and commissioned team projects.
 function mast(c){
  const j=c.job
  if(j)return `${slug(c)}<h1 id="case-title">${j.name}<span>.</span></h1>${roleMeta(j)}`
  return `<div class="slug">ESPRIT · 2025</div><h1 id="case-title">${c.title}<span>.</span></h1>${clientLine(c.project)}`
 }
 const sketch=(key,caption)=>`<figure class="illustration">${plates.draw(key)}${caption?'<figcaption>'+caption+'</figcaption>':''}</figure>`
 const reading=(title,body)=>`<div class="reading"><h3>${title}</h3><p>${body}</p></div>`
 function addy(c){
  return `<article class="feature addy">
    <section class="spread">
     <div class="caseText">
      ${mast(c)}
      <p class="stand">I rebuilt Addy, the AI assistant inside Nudge, a sales platform. Sales reps use it to prepare for calls, but one slow lookup could cost them the whole summary.</p>
      <div class="runtime">
       <strong><span>11.8 s</span> ${arrow} <em>2.0 s</em></strong>
       <p>Median response time for complex requests in production</p>
      </div>
      <p class="explain">I replaced one agent juggling dozens of tools with six specialists. A planner works out which tasks depend on each other, so independent ones run together and only a failed one is retried.</p>
      <button data-addy-detail><span>Tool permissions and memory</span>${down}</button>
     </div>
     <figure class="illustration execution" data-run="0">
      <div class="sample">Example request</div>
      <blockquote>“Get me ready for my next call.”</blockquote>
      ${plates.draw('addvocate')}
      <figcaption aria-live="polite">Three lookups run in parallel. Addy combines the results into a meeting brief.</figcaption>
      <button class="demoAction" data-simulate>Simulate a timeout</button>
     </figure>
    </section>
    <section class="ownership" tabindex="-1">
     <div class="featureTitle">
      <div class="sample">Tool selection</div>
      <h2>Who can update a deal?</h2>
      <p>I gave each specialist access to its own tools. The meeting agent can read a transcript. Only the CRM agent can change a deal.</p>
      <p>I worked with the CEO and QA team to turn sales tasks into test scenarios.</p>
     </div>
     <div class="permissions">
      <div class="agentRoster">${[["CRM", "Update deals"], ["Meetings", "Extract commitments"], ["Prospecting", "Identify decision-makers"], ["Synthesis", "Combine emails and files"], ["Tasks & alerts", "Plan follow-ups"], ["Analytics", "Track sales trends"]].map(([name,task],i)=>`<span><small>0${i+1}</small><b>${name}</b><i>${task}</i></span>`).join('')}</div>
      <div class="toolFact"><b>90%</b><span>fewer tool selection errors</span></div>
     </div>
    </section>
    <section class="retention">
     <div class="featureTitle">
      <div class="sample">Conversation memory</div>
      <h2>Which account did we mean?</h2>
      <p>Two leads can share a name. I combined exact and semantic search with account relationships so Addy could follow the right deal across a long conversation.</p>
      <div class="toolFact"><b>40+</b><span>turns with context retained</span></div>
     </div>
     <div class="memory">
     ${reading('Redis','Keep the active request and its completed tasks available during retries.')}
     ${reading('PostgreSQL','Store the conversation. Start a rolling summary when it fills 70% of the context window.')}
     ${reading('Qdrant + Neo4j','Merge results from keyword and vector search using reciprocal rank fusion, then link people to companies and deals.')}
     </div>
    </section>
   </article>`
 }
 const runStates=[
  ['Simulate a timeout','Three lookups run in parallel. Addy combines the results into a meeting brief.'],
  ['Retry meeting lookup','The meeting lookup timed out. The CRM record and open tasks are still available.'],
  ['Reset example','The retry succeeded. Addy reused the two saved results to finish the brief.']
 ]
 function runExample(b){
  const fig=b.closest('.execution')
  const next=(Number(fig.dataset.run)+1)%runStates.length
  fig.dataset.run=next
  b.textContent=runStates[next][0]
  fig.querySelector('figcaption').textContent=runStates[next][1]
  language.update(fig)
 }
 function regnology(c){
  return `<article class="feature reg">
   <section class="spread">
    <div class="caseText">
     ${mast(c)}
     <p class="stand">Migrating banking code without changing the numbers</p>
     <p class="explain">After acquiring Vermeg’s regulatory reporting business, Regnology needed to move thousands of banking procedures to Abacus360 while preserving the financial calculations.</p>
     <p class="explain">I adapted the DRAG paper to this problem. A GPT-4o teacher consulted the documentation for new cases. I turned its successful solutions into a graph of rules a smaller model could apply locally.</p>
    </div>
    <figure class="illustration ruleFigure">
      ${ext('https://aclanthology.org/2025.acl-long.358/','<span><small>Chen et al. · ACL 2025</small><b>DRAG</b><span>Distilling RAG for SLMs from LLMs to Transfer Knowledge and Mitigate Hallucination via Evidence and Graph-based Distillation</span></span>','citePaper')}
      ${plates.draw('regnology')}
      <figcaption>Familiar cases run locally, avoiding another paid GPT-4o call.</figcaption>
    </figure>
   </section>
   <section class="finding">
    <div class="measured"><strong>93%</strong><span>Successful conversions by the smaller model on 500 procedures</span></div>
    <div class="measured"><strong>≈75%</strong><span>Lower latency per procedure compared with the teacher model</span></div>
    <div class="validation"><b>What counted as success</b><p>I checked both syntax and financial logic. A conversion that ran but changed the calculation failed the test.</p></div>
   </section>
  </article>`
 }
 function calendar(c){
  function month(label,start,count,lo,hi){
   const days=Array.from({length:count},(_,i)=>`<span class="${i+1>=lo&&i+1<=hi?'marked':''}">${i+1}</span>`).join('')
   return `<div class="x-month"><b>${label}</b><div><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i><i>Sun</i>${'<i></i>'.repeat(start)}${days}</div></div>`
  }
  return `<section class="feature spread timebook">
   <div class="caseText">${mast(c)}
    <p class="stand">${c.lead}</p>
    <div class="caseLinks">${link('experience/vermeg','My return to Vermeg in 2024')}</div>
   </div>
   <figure class="calendar">
    <div class="sample"><span>Vermeg Turkana</span><span>Tunis · 2023</span></div>
    <div class="x-calendar" aria-hidden="true">${month('June',3,30,5,30)}${month('July',5,31,1,14)}</div>
    <figcaption>5 June – 14 July 2023</figcaption>
   </figure>
  </section>`
 }
 function cloudRole(c){
  const job=c.job
  return `<article class="feature sgBrief">
   <div class="sgIntro">
    <div>
     <div class="sgStatus">${picture(job.logo)}<span>${job.kind}</span><time>${job.date}</time></div>
     <h1 id="case-title">${job.name}<span>.</span></h1>
     <p class="sgRole">${job.role}</p>
    </div>
    <p class="sgLead">${c.lead}</p>
   </div>
   <figure class="illustration sgFlow" role="img" aria-label="Example request. A developer asks the AI assistant for a test database. The proposed plan limits access to the developer’s team.">
    ${plates.draw(c.key)}
   </figure>
   <dl class="sgNotes">
    <div>
     <dt>The team</dt>
     <dd><strong>Group Cloud Platform</strong><p>The team supports <b>nearly 10,000 developers</b> across the bank.</p></dd>
    </div>
    <div>
     <dt>The goal</dt>
     <dd><strong>Catch access mistakes early</strong><p>If a team database is set to public, the assistant could warn the developer before deployment.</p></dd>
    </div>
   </dl>
  </article>`
 }
 function bankRole(c){
  return `<section class="feature spread bank">
   <div class="caseText">${mast(c)}
    <p class="stand">${c.lead}</p>
    <p class="explain">I used Pandas to standardize incoming data and Pydantic to check each field before storage. Only validated records reached the FastAPI service.</p>
    <p class="explain">I packaged the service with Docker and ran regression tests with Pytest in GitLab CI.</p>
   </div>
   <figure class="records" data-checked="false">
    <div class="sample">Example bank records</div>
    <table>
     <thead><tr><th>ID</th><th>Amount</th><th>API</th></tr></thead>
     <tbody>${['128.00','76.25','—','205.30'].map((a,i)=>`<tr><td>A0${i+1}</td><td>${a}</td><td><span class="pending">Pending</span><span class="verdict">${i===2?'Held back':'Ready'}</span></td></tr>`).join('')}</tbody>
    </table>
    <figcaption aria-live="polite">One amount is missing. Which records can the API serve?</figcaption>
    <button class="demoAction" data-validate>Check records</button>
   </figure>
  </section>`
 }
 function checkRecords(b){
  const f=b.closest('.records'),checked=f.dataset.checked!=='true'
  f.dataset.checked=String(checked)
  b.textContent=checked?'Reset example':'Check records'
  f.querySelector('figcaption').textContent=checked?'The API can serve three records. A03 stays out until someone supplies an amount.':'One amount is missing. Which records can the API serve?'
  language.update(f)
 }

 const windows=[
  'The trace is steady before the brief increase in traffic.',
  'The timing signal changes sharply here. A reviewer can compare the same window across all three views.',
  'The signal settles again. A single average would hide the earlier peak.'
 ]
 function networkRole(c){
  return `<section class="feature spread signal">
    <div class="caseText">${mast(c)}
     <p class="stand">${c.lead}</p>
     <p class="explain">Three transformer experts examine timing, protocol context and interactions between features. A learned gate combines their signals.</p>
     <p class="explain">I worked on making the alerts easier to review. Attention highlights the parts of the trace the model emphasized. It cannot establish the cause of an attack.</p>
    </div>
    <figure class="illustration inspector">
     <div class="sample">Illustrative traffic trace</div>
     ${plates.draw('wirelesscom')}
     <label for="inspect-time">Inspect a time window</label>
     <input type="range" min="1" max="9" step="1" value="6" id="inspect-time">
     <figcaption aria-live="polite">${windows[1]}</figcaption>
    </figure>
   </section>`
 }
 function inspectWindow(input){
  const pos=Number(input.value)
  const x=65+(pos-1)*51
  const f=input.closest('figure')
  f.querySelector('.traceCursor').setAttribute('transform','translate('+x+',0)')
  const t=windows[pos<6?0:pos===6?1:2]
  const caption=f.querySelector('figcaption')
  if(caption.textContent!==language.translate(t))caption.textContent=t
  language.update(caption)
 }
 function careProject(c){
  const medicine=c.key==='pharmai'
  const lead=medicine?'We built a pharmacy assistant that helps a pharmacist look up a medicine, review a prescription and anticipate stock shortages.':'Our team of six built a prototype that combines a caller’s voice and camera feed into a single handoff for SAMU 190 dispatchers.'
  return `<section class="feature spread clientStory">
   <div class="caseText">
    ${mast(c)}
    <p class="stand">${lead}</p>
    ${medicine?
     reading('The medicine reference assistant','A pharmacist can ask about a medicine. The assistant retrieves information from references including VIDAL and BDPM, then flags interactions and contraindications for the pharmacist to review.')+
     reading('At the counter','LLaVA reads handwriting and a separate vision model recognizes packaging. XGBoost uses demand history to forecast shortages.'):
     reading('One scene, two perspectives','SmolVLM checks video frames quickly while LLaVA examines details. Whisper transcribes what the caller says, including information outside the camera’s view.')+
     reading('The dispatcher’s handoff','We combined the observations and transcript with Tunisian first-aid protocols retrieved from Qdrant. The prototype did not measure clinical outcomes.')}
    <div class="caseLinks">${sourceLink(c.project)}</div>
   </div>
   ${sketch(c.key,medicine?'A partner pharmacist tested the prototype in a pharmacy.':'Example handoff · SAMU 190')}
  </section>`
 }
 const features={kaust,addvocate:addy,regnology,'vermeg-2023':calendar,vermeg:bankRole,'societe-generale':cloudRole,wirelesscom:networkRole,monkedh:careProject,pharmai:careProject}
 page.addEventListener('input',e=>{if(e.target.id==='inspect-time')inspectWindow(e.target)})

 function illustrated(c){
  const {project:p,key}=c
  const detail=c.award
  const label=key==='integricar'?'A scratched door':'Which alert comes first?'
  return `<section class="storyPage interactive ${detail?'twoPage':'onePage'}">
   <div class="caseText">
   ${detail?`<div class="slug">${p.name} &nbsp; / &nbsp; <span>Illustrated example</span></div><h2>${label}${label.endsWith('?')?'':'<span>.</span>'}</h2>`:
   `${slug(c)}<h1 id="case-title">${c.title}<span>.</span></h1>
    <p class="stand">${c.lead}</p>`}
   ${accordion(c.steps)}
   ${p?`<div class="caseLinks">${sourceLink(p)}${detail?toTop('Result'):''}</div>`:''}
   </div>
   ${art(key,p.stack)}
  </section>`
 }
 function kaust(c){
  return `<section class="storyPage onePage studyIntro">
   <div class="caseText">${slug(c)}
    <h1 id="case-title">KAUST<span>.</span></h1>${roleMeta(c.job)}
    <p class="stand">${c.lead}</p>
    <button class="storyAction" data-explain><span>Read the abstract</span>${down}</button>
   </div>
   <button class="folioPaper" data-explain aria-label="Read the abstract">
    <span class="paperMeta">CyberSaR Lab &nbsp; / &nbsp; KAUST</span><strong>SOCRates</strong>
    <span class="paperTitle">${paperTitle.slice(10)}</span>
    ${picture('socrates.png','Excerpt from the SOCRates abstract')}
    <span class="paperMeta">Submitted · ACM TRUST 2027</span>
   </button>
  </section>
  <section class="storyPage twoPage paperPage">
    <div class="caseText"><div class="slug">First author · CyberSaR Lab, KAUST</div>
     <h2>SOCRates<span>.</span></h2>
     <p class="paperSub">${paperTitle.slice(10)}</p>
     <p>Yassine Kharrat · KAUST</p><div class="caseLinks">${toTop('My role at KAUST')}</div>
    </div>
    <div class="prose"><h3>Abstract</h3>${researchStudy.abstract()}
     <div class="submission"><b>Submitted · Unpublished</b>
      ${ext('https://eigtrust.acm.org/trust2027/','ACM TRUST 2027')}<span>March 7–9, 2027 · Washington, DC &amp; online</span></div>
    </div>
  </section>`
 }
 function applyStep(n){
  if(!active.steps?.length){delete page.dataset.stage;return}
  step=n
  page.dataset.stage=String(step)
  page.querySelectorAll('.part').forEach((el,i)=>{
   el.querySelector('button').setAttribute('aria-expanded',String(i===step))
   el.querySelector('div').setAttribute('aria-hidden',String(i!==step))
  })
  q('.illustration figcaption b').textContent=String(step+1)
  q('.figureNote').textContent=active.steps[step][2]
  language.update(q('.illustration'))

 }
 function partPath(){
  if(active.key==='kaust')return slide?'/abstract':''
  if(active.award&&active.project&&!slide)return ''
  if(!active.steps?.length||(!active.award&&!step))return ''
  return '/'+(step+1)
 }
 function sync(){
  if(!active)return
  const dest=active.path+partPath()
  if(location.hash!==dest)history.replaceState(history.state,'',dest)
 }
 function go(deeper,smooth=true){
  const section=q('.twoPage')
  if(!section)return
  slide=deeper?1:0
  panel().scrollTo({top:slide?section.offsetTop:0,behavior:smooth&&motion()?'smooth':'instant'})
 }
 function lift(reverse){
  const target=q('.keepsake')
  if(!target||!motion()||!source?.isConnected||panel().scrollTop>8)return
  const a=source.getBoundingClientRect(),b=target.getBoundingClientRect()
  if(!a.width||a.y>=innerHeight||a.bottom<0)return
  const dx=a.x+a.width/2-b.x-b.width/2,dy=a.y+a.height/2-b.y-b.height/2
  const first='translate('+dx+'px,'+dy+'px) rotate(-5deg) scale('+a.width/b.width+','+a.height/b.height+')'
  const last=getComputedStyle(target).transform
  target.animate((reverse?[last,first]:[first,last]).map(transform=>({transform})),{duration:reverse?240:510,easing:'cubic-bezier(.2,.78,.28,1)'})
 }
 function languageChanged(){
  if(active){
   go(slide,false)

   document.title=active.title+' · Yassine Kharrat'
  }else if(baseTitle)document.title=baseTitle.split(' · ').map(s=>language.translate(s)).join(' · ')
 }
 function enter(c){
  clearTimeout(move)
  active=c
  if(modal.open)modal.close()
  const n=Number(c.part)
  step=n>=1&&n<=c.steps?.length?n-1:0
  slide=c.part==='abstract'||(c.project&&c.award&&n>0)?1:0
  const body=features[c.key]?features[c.key](c):(c.award?awardPanel(c):'')+(c.job||c.project?illustrated(c):'')
  page.dataset.story=c.key
  clearTimeout(copyTimer)
  page.classList.remove('closing')
  page.innerHTML=head()+'<div class="caseScroll" tabindex="0">'+body+'</div>'
  applyStep(step)
  if(c.key==='wirelesscom')inspectWindow(q('#inspect-time'))
  language.update(page)
  if(!page.open)page.showModal()
  panel().focus({preventScroll:true})
  languageChanged()
  if(!slide)lift(false)
  panel().addEventListener('scroll',()=>{
   if(!active||!q('.twoPage')||page.classList.contains('closing'))return
   clearTimeout(move)
   move=setTimeout(()=>{if(!active||!q('.twoPage'))return;slide=panel().scrollTop>q('.twoPage').offsetTop*.55?1:0;sync()},120)
  },{passive:true})
 }
 function leave(){
  if(backHash)history.back()
  else location.replace(active.home)
 }
 function close(){
  clearTimeout(move);clearTimeout(copyTimer)
  page.close()
  page.replaceChildren()
  page.classList.remove('closing')
  active=null
  if(origin?.isConnected)origin.focus({preventScroll:true})
  source=origin=null
  languageChanged()
 }
 function routeStory(){
  const loc=new URL(location.href)
  if(loc.searchParams.get('lang')!==language.current&&(loc.searchParams.has('lang')||language.current==='fr')){
   loc.searchParams.set('lang',language.current)
   history.replaceState(history.state,'',loc)
  }
  const dest=details(location.hash)
  if(dest){
   if(baseHash===undefined){
    const address=location.href
    history.replaceState(null,'',dest.home)
    render()
    baseTitle=document.title
    history.replaceState(null,'',address)
    backHash=''
   }else if(!active)backHash=baseHash||'#/'
   enter(dest)
   return true
  }
  if(active){
   const same=location.hash===baseHash
   if(same&&motion()&&source&&q(".keepsake")&&panel().scrollTop<=8){
    lift(true)
    page.classList.add('closing')
    clearTimeout(move)
    move=setTimeout(close,230)
    return true
   }
   close()
   if(same)return true
  }
  baseHash=location.hash
  backHash=''
  queueMicrotask(()=>{if(!active)baseTitle=document.title;language.update(header);language.update(main);languageChanged()})
  return false
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest('a,button')
  if(!el||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  if(!page.contains(el)&&!page.open){
   origin=el
   source=el.matches('.wall .photos')?el.querySelector('.frame:last-child'):el.matches('.frame,.cl-awardImg')?el:null
  }
 },true)
 page.addEventListener('cancel',e=>{e.preventDefault();leave()})
 page.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.key==='Escape'){e.preventDefault();leave()}
 })
 page.addEventListener('click',async e=>{
  const next=e.target.closest('a[href^="#/experience/"]')
  if(next&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();location.replace(next.href);return}
  const b=e.target.closest('button')
  if(!b||!active)return
  if(b.hasAttribute('data-leave'))return leave()
  if(b.hasAttribute('data-step')){applyStep(+b.dataset.step);sync()}
  if(b.hasAttribute('data-explain')){go(true);q('.twoPage button')?.focus({preventScroll:true})}
  if(b.hasAttribute('data-up')){go(false);q('[data-explain]').focus({preventScroll:true})}
  if(b.hasAttribute('data-addy-detail')){
   q('.ownership').focus({preventScroll:true})
   q('.ownership').scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'})
  }
  if(b.hasAttribute('data-simulate'))runExample(b)
  if(b.hasAttribute('data-validate'))checkRecords(b)
  if(b.hasAttribute('data-copy')){
   if(q('.twoPage'))slide=panel().scrollTop>q('.twoPage').offsetTop*.55?1:0
   sync()
   const dest=new URL(location.href)
   dest.searchParams.set('lang',language.current)
   try{
    await navigator.clipboard.writeText(dest.href)
    const label=b.querySelector('.copyText')
    label.textContent='Link copied'
    b.classList.add('copied')
    clearTimeout(copyTimer)
    copyTimer=setTimeout(()=>{label.textContent='Copy link';b.classList.remove('copied')},1800)
   }catch{window.prompt(language.translate('Copy link'),dest.href)}
  }
 })
 return {route:routeStory,languageChanged}
})()
render()

