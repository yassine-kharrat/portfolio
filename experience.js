const career = (()=>{
const roles = [
 {
  id:'societe-generale', name:'Société Générale', logo:'sg.ico', role:'Agentic AI & Cloud Engineering Intern',
  team:'Group Cloud Platform & Developer Experience',date:'Apr – Aug 2027',where:'',kind:'Upcoming internship',
  outcome:'Upcoming',
  heading:'Cloud deployment in plain language',
  lead:'I’ll work on an AI assistant that turns a developer’s request into a cloud deployment. The challenge is to make that process simple while enforcing the bank’s security requirements.',
  sections:[
   ['The team','The central cloud platform team supports an ecosystem of nearly 10,000 developers across the group.'],
   ['The brief','The assistant will need to translate a request into an infrastructure plan, check it against policy and help the developer deploy it.'],
   ['Design question','How can the assistant make the proposed changes and their security implications clear before deployment?']
  ],
  tools:'Agentic AI · Cloud infrastructure · Developer experience',
  toolsTitle:'Planned focus'
 },
 {
  id:'kaust', name:'KAUST', logo:'kaust.svg', role:'AI Researcher',team:'CyberSaR Lab',
  date:'Jun – Dec 2026',where:'Thuwal, Saudi Arabia',kind:'Research internship → part-time',research:true,
  outcome:'First author',note:'SOCRates · Submitted',
  heading:'Can an analyst trust a generated report?',
  lead:'A report can get an incident mostly right and still invent a detail that changes the investigation. I studied how to distinguish a claim that conflicts with the record from one the record can’t settle.',
  sections:[
   ['An example','Imagine a report says a sign-in succeeded. A log entry showing that attempt failed contradicts the claim. If the log is missing, the outcome is unknown.'],
   ['My contribution','I evaluated individual claims in generated reports and used Slurm to run evaluations across multiple GPUs on KAUST’s high-performance computing cluster.'],
   ['Why it matters','A contradiction gives an analyst a specific error to correct. An unresolved claim calls for more evidence. Mixing the two can send an investigation in the wrong direction.']
  ],
  tools:'Python · PyTorch · Hugging Face Transformers · Slurm · Linux · NVIDIA GPUs',
  toolsTitle:'Research environment'
 },
 {
  id:'addvocate', name:'Addvocate.ai', logo:'addvocate.svg',role:'AI Engineer',team:'Nudge · Addy sales assistant',
  date:'Sep 2025 – May 2026',where:'Paris, France · Remote',kind:'Internship → part-time',
  outcome:'11.8 s → 2.0 s',note:'Median latency',
  heading:'One sales assistant, six specialists',
  lead:'“Get me ready for my next call” sounds simple. Addy had to read the deal, find the previous call and check open tasks. A single ReAct agent ran tools one at a time, and one failure could sink the entire request.',
  sections:[
   ['What I built','A planner turns a request into a dependency graph. A runner launches independent tasks together, retries failed calls and keeps successful branches intact.'],
   ['Design decision','I split dozens of tools across six specialists. The meetings agent can read a call transcript, while only the CRM agent can update a deal.'],
   ['Results','I worked with the CEO and QA team to define test scenarios. In production, Addy answered complex requests in a median of two seconds and kept track of context across 40+ turns.']
  ],
  tools:'Python · FastAPI · LangChain · NestJS · Redis · PostgreSQL · Qdrant · Neo4j · Docker'
 },
 {
  id:'wirelesscom',name:'WirelessCom',logo:'esprit.jpeg',role:'Student Researcher & Co-author',team:'ESPRIT · RDI WirelessCom Lab',
  date:'Jan – May 2026',where:'Tunis, Tunisia',kind:'Student research',research:true,
  outcome:'3 experts',note:'Transformer ensemble',
  heading:'What triggered the network alert?',
  lead:'A detection score alone leaves the operator guessing. At ESPRIT, I worked on an ensemble that helps explain which time windows and traffic features contributed to an alert.',
  sections:[
   ['What we built','We organized network flows into protocol-aware time windows. Three transformer experts examined timing, protocol context and relationships between features.'],
   ['Design decision','A learned gate combines the three representations. Attention maps let an operator inspect the windows and features the model emphasized.'],
   ['Model outputs','The model jointly predicts attack presence, classifies 13 attack types and estimates a continuous severity score. Attention helps inspect the decision but cannot prove causality.']
  ],
  tools:'Python · PyTorch · Transformers · CIC-DDoS2019 · Multi-task learning · Explainable AI'
 },
 {
  id:'regnology',name:'Regnology',logo:'regnology.png',role:'AI R&D Engineering Intern',team:'Regulatory reporting · Abacus360',
  date:'Jul – Aug 2025',where:'Tunis, Tunisia',kind:'Engineering internship',
  outcome:'50% → 93%',note:'Conversion success',
  heading:'Teaching a smaller model to migrate SQL',
  lead:'Banking procedures had to move from T-SQL to SQLX without changing their financial logic. Giving a model the documentation alone worked for only half of the test cases.',
  sections:[
   ['What I built','A GPT-4o teacher retrieves grammar, schemas and mappings from FAISS as it works. I extracted reusable rewrite rules and examples from successful conversions.'],
   ['Design decision','The smaller local model uses a graph of these rules. It passes uncertain cases back to the teacher. Changes in the target dialect still require maintaining the graph.'],
   ['Results','On 500 banking procedures, the hybrid approach reached 93% conversion success. I checked syntax and business logic. Latency was about 75% lower than using the teacher alone.']
  ],
  tools:'Python · GPT-4o · ReAct · LangChain · FAISS · T-SQL · SQLX'
 },
 {
  id:'vermeg',name:'Vermeg',logo:'vermeg.png',role:'Software & Data Engineering Intern',team:'Financial data engineering',
  date:'Jul – Aug 2024',where:'Tunis, Tunisia',kind:'Engineering internship',
  outcome:'ETL + API',note:'Banking data',
  heading:'Catching data errors before they spread',
  lead:'Banking and market records needed a consistent shape before other applications could query them. A single text value in a column of amounts, for example, can break a calculation downstream.',
  sections:[
   ['What I built','I used Pandas to clean the incoming records, validated their fields with Pydantic and exposed ingestion and query operations through a documented FastAPI service.'],
   ['Design decision','I separated normalization from validation. The first step standardizes incoming values. The second enforces the schema before records enter the data store.'],
   ['Delivery','I packaged the service with Docker, wrote unit and regression tests in Pytest and connected them to GitLab CI so changes could be checked automatically.']
  ],
  tools:'Python · Pandas · Pydantic · FastAPI · SQL · Docker · Pytest · GitLab CI'
 },
 {
  id:'vermeg-2023',name:'Vermeg',logo:'vermeg.png',role:'Fintech Observation Intern',team:'Vermeg Turkana',
  date:'Jun – Jul 2023',where:'Tunis, Tunisia',kind:'Observation internship',
  outcome:'Six weeks',note:'Fintech operations',
  heading:'My first look inside a fintech company',
  lead:'I joined Vermeg Turkana in Tunis for six weeks of observation. I was early in my engineering degree at ESPRIT and wanted to understand how a bank’s requirements become software.',
  sections:[
   ['What I observed','I followed the team’s daily work and looked at how the needs of financial institutions shaped engineering priorities.'],
   ['What I took away','I began to understand why banking software depends on consistent business definitions and why engineers need to check the data they receive.'],
   ['A year later','I returned to Vermeg for a separate engineering internship, this time building a financial data pipeline and a REST API.']
  ]
 }
]

const ref=j=>'#/experience/'+j.id
const logo=j=>`<span class="x-mark">${picture(j.logo)}</span>`
function catalog(filter){
 const selected=filter==='industry'?roles.filter(j=>!j.research):filter==='research'?roles.filter(j=>j.research):roles
 return `<div class="x-index">
 <div class="x-heading"><h1>Experience<span>.</span></h1>
 <button class="x-cv" data-action="cv">${icon('download')} Download CV</button></div>
 <div class="x-filters" role="group" aria-label="Filter experience">${[['','All'],['industry','Industry'],['research','Research']].map(([key,label])=>`<a href="#/experience${key?'/'+key:''}" ${filter===key?'aria-current="page"':''}>${label}</a>`).join('')}</div>
 <div class="x-list">${selected.map(j=>`
 <a class="x-entry" data-role="${j.id}" href="${ref(j)}">
 <div class="x-dates"><time>${j.date}</time><span>${j.where||'Group Cloud Platform'}</span></div>
 <div class="x-employer">${logo(j)}<div><h2>${j.name}</h2><span>${j.role}</span></div></div>
 <div class="x-result"><b>${j.outcome}</b>${j.note?`<span>${j.note}</span>`:""}</div>
 ${icon('external')}</a>`).join('')}</div>
 </div>`
}
function picker(id,labels,active=0){
 return `<div class="x-pick" role="group" aria-label="${id}">${labels.map((label,i)=>`<button type="button" data-pick="${i}" aria-pressed="${active===i}">${label}</button>`).join('')}</div>`
}
const stroke=(path,cl='')=>`<svg class="x-icon ${cl}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${path}"/></svg>`
const charts=[
 'M3 7h18v13H3ZM8 7V4h8v3M3 12h18M10 11v3h4v-3',
 'M2 5h14v12H2zM16 9l6-3v10l-6-3M6 20h6',
 'M18 18l4 4M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM8 10h4m-2-2v4',
 'M7 3h14v14H7zM3 7v14h14M10 8h8M10 12h5',
 'M5 3h14v18H5zM9 3v2h6V3M8 11l3 3 5-6M8 17h7',
 'M3 3v18h18M7 16v-5m5 5V6m5 10V9'
]
function frameTop(label,note){
 return `<div class="x-cap"><span>${label}</span><span>${note}</span></div>`
}
function stats(pairs){
 return `<div class="x-stats">${pairs.map(([k,v])=>`<div><strong>${k}</strong><span>${v}</span></div>`).join('')}</div>`
}
function plate(j,i=0){
 const map={'societe-generale':cloud,kaust:manuscript,addvocate:addy,regnology:distill,wirelesscom:waves,vermeg:records,'vermeg-2023':calendar}
 return map[j.id](i)
}

function addy(i){
 const agents=[
  ['CRM','Read contacts, deals and pipelines. Apply requested deal updates in the CRM.'],
  ['Meetings','Read a call transcript to extract objections and commitments for the debrief.'],
  ['Prospecting','Enrich a prospect’s company profile and identify the relevant people on the account.'],
  ['Synthesis','Bring together emails, calendar entries and shared notes for a meeting brief.'],
  ['Follow-up','Turn commitments into follow-up tasks and reminders for the sales team.'],
  ['Analytics','Query sales metrics and summarize trends across opportunities.']
 ]
 return `${frameTop('Addy · Agent map','Select a specialist')}
 <div class="x-tree">
 <div class="x-planner"><span>Planner</span><i>→</i><span>Runner</span></div>
 <svg viewBox="0 0 480 38" preserveAspectRatio="none" aria-hidden="true"><path d="M240 0V19M80 38V26Q80 19 87 19H393Q400 19 400 26V38M240 19V38"/></svg>
 <div class="x-agents" role="group" aria-label="Specialist agents">${agents.map(([name],n)=>`<button data-pick="${n}" aria-pressed="${i===n}">${stroke(charts[n])}${name}</button>`).join('')}</div></div>
 <div class="x-note" aria-live="polite"><b>${agents[i][0]}</b> ${agents[i][1]}</div>`
}
function cloud(i){
 const items=[
  ['Generate','Turn the developer’s description into an infrastructure proposal.'],
  ['Validate','Check the proposed infrastructure against the group’s security requirements.'],
  ['Deploy','Help the developer deploy the validated infrastructure to the cloud.']
 ]
 return `${frameTop('Group Cloud Platform','Planned workflow')}
 <div class="x-cloud" data-step="${i}">
 <svg viewBox="0 0 440 168" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="A developer request goes through policy checks before cloud deployment">
 <path class="x-muted" stroke-dasharray="4 6" d="M5 85H435M72 9v154M220 9v154M367 9v154"/>
 <g class="x-c0"><rect x="21" y="47" width="102" height="75" rx="7"/><path d="M21 64H123M32 56h1m7 0h1m7 0h1M40 81l10 9-10 9m17 1h29"/></g>
 <path d="M133 85h37l-7-7m7 7-7 7M270 85h38l-7-7m7 7-7 7"/>
 <g class="x-c1"><path d="M220 40q-12 12-35 15 0 55 35 75 35-20 35-75-23-3-35-15Z"/><path d="M203 85l11 11 23-26" stroke-width="4"/></g>
 <g class="x-c2"><path d="M342 112a22 22 0 1 1 1-44 29 29 0 0 1 55 9 18 18 0 1 1-3 35Z"/><path d="M369 125V83l-10 10m10-10 10 10"/></g></svg></div>
 ${picker('Planned stages',items.map(v=>v[0]),i)}
 <div class="x-note" aria-live="polite">${items[i][1]}</div>`
}
function manuscript(){
 return `<a class="x-journal" href="#/research"><div class="x-binding" aria-hidden="true"></div>
 ${frameTop('CyberSaR Lab','KAUST')}
 <div class="x-jtitle">SOCRates</div><div class="x-subtitle">${paperTitle.slice(10)}</div>
 <div class="x-byline">Yassine Kharrat · First author</div>
 <div class="x-crop">${picture('socrates.png','Excerpt from the submitted SOCRates abstract')}</div>
 <div class="x-read">Read the abstract ${icon('external')}</div></a>`
}
function distill(i){
 const stages=[
  ['Plain RAG','The model gets a fixed set of retrieved passages before attempting the conversion.'],
  ['Teacher','A ReAct agent looks up rules as it works. It handles harder cases at the cost of extra calls.'],
  ['Hybrid','The local student uses distilled rules and asks the teacher for help on uncertain cases.']
 ]
 return `${frameTop('Conversion benchmark','500 procedures')}
 <div class="x-bars" aria-label="Conversion success by approach">${[50,95,93].map((v,n)=>`<button data-pick="${n}" class="x-bar" aria-pressed="${n===i}"><span>${stages[n][0]}</span><span class="x-range"><i style="width:${v}%"></i></span><strong>${n===1?'&gt;':''}${v}%</strong></button>`).join('')}</div>
 <div class="x-legend">Conversion success · Select a method</div>
 <div class="x-note" aria-live="polite"><b>${stages[i][0]}</b> ${stages[i][1]}</div>`
}
function waves(i){
 const views=[
  ['Timing','The temporal expert looks for patterns such as short bursts and repeated peaks.'],
  ['Protocol','The protocol expert examines flow features in the context of the transport protocol.'],
  ['Interactions','The third expert looks for relationships between features that a single signal can miss.']
 ]
 const curves=Array.from({length:3},(_,channel)=>{
  let d=''
  for(let k=0;k<=220;k++){
   const x=k*2+8
   const amp=3+14*Math.exp(-(((k-128-channel*6)/20)**2))+5*Math.exp(-(((k-44)/12)**2))
   const y=27+channel*44+amp*(.76*Math.sin(k*.93+channel*7)+.3*Math.sin(k*.28+channel))
   d+=`${k?'L':'M'}${x} ${y.toFixed(1)}`
  }
  return `<path d="${d}" stroke="currentColor" stroke-width="${channel===i?2.2:1.2}" opacity="${channel===i?1:.3}"/>`
 }).join('')
 return `${frameTop('Attention study','Illustrative signals')}
 <svg class="x-wave" viewBox="0 0 456 148" fill="none" aria-hidden="true">
 <rect x="222" width="99" height="140" fill="currentColor" opacity=".08"/><path d="M222 0V140M321 0V140" stroke="currentColor" stroke-dasharray="4 5"/>${curves}</svg>
 ${picker('Transformer experts',views.map(v=>v[0]),i)}
 <div class="x-note" aria-live="polite">${views[i][1]}</div>`
}
function records(i){
 const examples=[
  ['Valid record','1250.00','accepted','A numeric amount passes the type check and can move on to storage.'],
  ['Invalid record','"unknown"','rejected','A text value in the amount field fails validation before the record reaches storage.']
 ]
 const v=examples[i]
 return `${frameTop('Financial data API','Illustrative record')}
 <div class="x-terminal"><div><span>currency</span> <b>"EUR"</b></div>
 <div><span>amount</span> <b>${v[1]}</b></div>
 <div class="x-status" data-invalid="${!!i}">${i?'×':'✓'} &nbsp;Record ${v[2]}</div></div>
 ${picker('Example inputs',examples.map(row=>row[0]),i)}
 <div class="x-note" aria-live="polite">${v[3]}</div>`
}
function calendar(){
 function month(label,start,len,from,to){
  return `<div class="x-month"><b>${label}</b><div>${Array.from('MTWTFSS',d=>`<i>${d}</i>`).join('')}${'<i></i>'.repeat(start)}${Array.from({length:len},(_,k)=>`<span class="${k+1>=from&&k+1<=to?'marked':''}">${k+1}</span>`).join('')}</div></div>`
 }
 return `${frameTop('Vermeg Turkana','Tunis · 2023')}
 <div class="x-calendar" aria-label="5 June to 14 July 2023">${month('June',3,30,5,30)}${month('July',5,31,1,14)}</div>
 <div class="x-diary">5 June – 14 July 2023</div>`
}

function metrics(j){
 switch(j.id){
  case 'kaust':return stats([['First author','SOCRates'],['Submitted','ACM TRUST 2027']])
  case 'societe-generale':return ''
  case 'regnology':return stats([['50% → 93%','Conversion success · RAG to hybrid'],['≈75%','Lower latency vs. teacher']])
  case 'addvocate':return stats([['11.8 s → 2.0 s','Median latency · 83% lower'],['90%','Fewer tool-selection hallucinations']])
  case 'wirelesscom':return stats([['3 experts','One learned gate'],['13 types','Attack classification']])
  case 'vermeg':return `<div class="x-path"><span>Clean</span><i>→</i><span>Validate</span><i>→</i><span>Load</span></div>`
  default:return `<a class="x-revisit" href="#/experience/vermeg">See my return in 2024 ${icon('arrow')}</a>`
 }
}
function buildSteps(j){
 const alternatives={
  addvocate:[
   ['Session','Redis','I kept the working state and session locks in Redis so parallel tasks could coordinate.'],
   ['Conversation','PostgreSQL','I stored the history and triggered a rolling summary when the conversation filled 70% of the context window.'],
   ['Business context','Qdrant + Neo4j','I fused exact and semantic search rankings with reciprocal rank fusion. Graph relationships helped distinguish similar names across deals and contacts.']
  ],
  regnology:[
   ['Retrieve','FAISS','Index SQLX grammar, schemas and table mappings. Fetch a specific passage when the teacher encounters an unfamiliar construct.'],
   ['Distill','Rule graph','Capture the transformation behind a successful conversion as an atomic rule with a worked example.'],
   ['Apply','Local model','Reuse a rule for a familiar pattern. Escalate an uncertain procedure instead of guessing at financial logic.']
  ]
 }
 const steps=alternatives[j.id]
 if(!steps)return ''
 return `<details class="x-deep"><summary>${j.id==='addvocate'?'How Addy remembers a conversation':'How a conversion becomes a rule'}<span aria-hidden="true"></span></summary><div class="x-steps">${steps.map(([label,name,detail])=>`<div><span>${label}</span><h3>${name}</h3><p>${detail}</p></div>`).join('')}</div></details>`
}
function detail(j){
 const i=roles.indexOf(j),next=roles[(i+1)%roles.length],prev=roles[(i+roles.length-1)%roles.length]
 return `<div class="x-detail" data-role="${j.id}">
 <div class="x-pager"><a href="#/experience">${icon('arrow')} All experience</a>
 <div><a aria-label="Previous role, ${prev.name} ${prev.date}" href="${ref(prev)}">${icon('arrow')}</a><span>${i+1} / ${roles.length}</span><a aria-label="Next role, ${next.name} ${next.date}" href="${ref(next)}">${icon('arrow')}</a></div></div>
 <div class="x-bio"><div class="x-id">${logo(j)}<div><h1>${j.name}</h1><div>${j.team}</div></div></div>
 <div class="x-assignment"><strong>${j.role}</strong><span>${j.kind}</span></div>
 <div class="x-period"><time>${j.date}</time><span>${j.where}</span></div></div>
 <div class="x-spread">
 <div class="x-brief"><span class="x-overline">${j.id==='societe-generale'?'The assignment':j.id==='vermeg-2023'?'Field notes':j.research?'The question':'The challenge'}</span>
 <h2>${j.heading}</h2><p>${j.lead}</p>${metrics(j)}</div>
 <div class="x-visual" data-visual="${j.id}">${plate(j,j.id==='regnology'?2:0)}</div></div>
 <div class="x-notes">${j.sections.map(([key,body],n)=>`<section><div class="x-rule"></div><h2>${key}</h2><p>${body}</p></section>`).join('')}</div>
 ${buildSteps(j)}
 ${j.tools?`<div class="x-toolrow"><span class="x-overline">${j.toolsTitle||'Tools'}</span><span>${j.tools}</span></div>`:''}
 <div class="x-bottom"><a href="#/experience">All experience</a><a href="${ref(next)}">Next <b>${next.name}${next.id.startsWith('vermeg')?' · '+next.date.slice(-4):''}</b>${icon('arrow')}</a></div></div>`
}
document.addEventListener('click',e=>{
 const button=e.target.closest('.view-experience [data-pick]')
 if(!button)return
 const panel=button.closest('[data-visual]')
 const j=roles.find(r=>r.id===panel.dataset.visual)
 const choice=Number(button.dataset.pick)
 if(button.getAttribute('aria-pressed')==='true')return
 // Keep the buttons and live region mounted so focus and announcements survive a change.
 const next=document.createElement('template')
 next.innerHTML=plate(j,choice)
 panel.querySelectorAll('[data-pick]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)))
 for(const selector of ['.x-terminal','.x-cloud','.x-wave']){
  const layer=next.content.querySelector(selector)
  if(layer)panel.querySelector(selector).replaceWith(layer)
 }
 panel.querySelector('.x-note').innerHTML=next.content.querySelector('.x-note').innerHTML
})
return {
 title:id=>{ const j=roles.find(r=>r.id===id);return j?j.name+' · '+j.date.slice(-4):'Experience' },
 render:id=>{
  const j=roles.find(r=>r.id===id)
  return j?detail(j):catalog(['industry','research'].includes(id)?id:'')
 },
 all:()=>roles
}
})()

