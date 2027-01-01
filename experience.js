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
  date:'Jun – Dec 2026',where:'Thuwal, Saudi Arabia',kind:'I joined as a research intern and stayed on part-time.',research:true,
  outcome:'First author',note:'SOCRates · Submitted',
  heading:'Can an analyst trust a generated report?',
  lead:'A report can get an incident mostly right and still invent a detail that changes the investigation. I studied how to distinguish a claim that conflicts with the record from one the record can’t settle.',
  sections:[
   ['An example','Imagine a report says a sign-in succeeded. A log entry showing that attempt failed contradicts the claim. If the log is missing, the outcome is unknown.'],
   ['My contribution','I built a benchmark that checks generated reports claim by claim, separating what the evidence contradicts from what it can’t yet confirm, and wrote SOCRates as first author.'],
   ['Why it matters','A contradiction gives an analyst a specific error to correct. An unresolved claim calls for more evidence. Mixing the two can send an investigation in the wrong direction.']
  ],
  tools:'Python · PyTorch · Hugging Face Transformers · Slurm · Linux · NVIDIA GPUs',
  toolsTitle:'Research environment'
 },
 {
  id:'addvocate', name:'Addvocate.ai', logo:'addvocate.svg',role:'AI Engineer',team:'Nudge · Addy sales assistant',
  date:'Sep 2025 – May 2026',where:'Paris, France · Remote',kind:'I joined as an intern and stayed on part-time.',
  outcome:'11.8 s → 2.0 s',note:'Median latency',
  heading:'One sales assistant, six specialists',
  lead:'I rebuilt Addy, a production sales assistant, around six specialist agents. Independent tasks run in parallel. A failed lookup can be retried without losing the rest of the work.',
  sections:[
   ['What I built','A planner turns a request into a dependency graph. A runner launches independent tasks together, retries failed calls and keeps successful branches intact.'],
   ['Design decision','I split dozens of tools across six specialists. The meetings agent can read a call transcript, while only the CRM agent can update a deal.'],
   ['Results','I worked with the CEO and QA team to define test scenarios. In production, Addy answered complex requests in a median of two seconds and kept track of context across 40+ turns.']
  ],
  tools:'Python · FastAPI · LangChain · NestJS · Redis · PostgreSQL · Qdrant · Neo4j · Docker'
 },
 {
  id:'regnology',name:'Regnology',logo:'regnology.png',role:'AI R&D Engineering Intern',team:'Regulatory reporting · Abacus360',
  date:'Jun – Jul 2025',where:'Tunis, Tunisia',kind:'Engineering internship',
  outcome:'93%',note:'Success on 500 procedures',
  heading:'Applying research to financial reporting',
  lead:'I adapted DRAG, a research approach to knowledge distillation, to preserve financial calculations during Regnology’s integration of Vermeg’s reporting business. A smaller local model could reuse rules learned from a larger one.',
  sections:[
   ['What I built','A GPT-4o teacher retrieves grammar, schemas and mappings from FAISS as it works. I extracted reusable rewrite rules and examples from successful conversions.'],
   ['Design decision','The smaller local model uses a graph of these rules. It passes uncertain cases back to the teacher. Changes in the target dialect still require maintaining the graph.'],
   ['Results','On 500 banking procedures, the hybrid approach reached 93% conversion success. I checked syntax and business logic. Latency was about 75% lower than using the teacher alone.']
  ],
  tools:'Python · GPT-4o · ReAct · LangChain · FAISS · T-SQL · SQLX'
 },
 {
  id:'wirelesscom',name:'WirelessCom',logo:'esprit.jpeg',role:'Part-time AI Researcher',team:'ESPRIT · RDI WirelessCom Lab',
  date:'Jun – Jul 2025',where:'Tunis, Tunisia',kind:'Research internship · ESPRIT',research:true,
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
 <div class="x-employer">${logo(j)}<div><h2>${j.name}</h2><span>${j.id==='addvocate'?'AI Engineer · 9 months':j.role}</span></div></div>
 <div class="x-result"><b>${j.outcome}</b>${j.note?`<span>${j.note}</span>`:""}</div>
 ${icon('external')}</a>`).join('')}</div>
 </div>`
}

return {
 title:()=> 'Experience',
 render:id=>catalog(['industry','research'].includes(id)?id:''),
 all:()=>roles
}
})()
