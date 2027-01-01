// Original pen drawings of Tunis and Rennes. Both sketches share a horizon on the double degree page.
const degrees=(()=>{
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const stroke=d=>`<path d="${d}"/>`
 function drawing(city,scene){
  return `<svg class="edSketch" aria-hidden="true" viewBox="0 0 300 202" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">
  <defs>
   <pattern id="${city}Hatch" patternUnits="userSpaceOnUse" width="3.5" height="5" patternTransform="rotate(32)"><path d="M1 0V5" stroke-width=".7"/></pattern>
   <pattern id="${city}Tile" patternUnits="userSpaceOnUse" width="7" height="5"><path d="M0 0v2.5H7M3.5 2.5V5" opacity=".65" stroke-width=".75"/></pattern>
  </defs>
  <g fill="var(--stock)">
   ${scene}
  </g>
  <path d="M7 190Q100 188 295 190M65 194l65-2m-13 6 51-3m17 1 59-3m33 4 17-1m-196-1-54 1" stroke-width=".9"/>
  </svg>`
 }
 function tunis(){
  const palm=`<g>
   <path d="M-6 0Q3-45-1-91Q8-53 1 0Z"/><path d="M-6 0Q3-45-1-91Q8-53 1 0Z" fill="url(#tnHatch)"/>
   <path d="M0-84Q-19-109-47-83Q-22-97 0-84ZM1-85Q20-112 42-90Q20-100 1-85ZM0-86Q-21-119-37-108Q-20-110 0-86ZM0-86Q9-118 24-116Q9-108 0-86Z" fill="currentColor" fill-opacity=".24"/>
   ${[-1,1].map((s,i)=>`<g transform="scale(${s} 1) rotate(${i?4:-7} 0 -86)">
    <path d="M0-86Q-28-88-34-55Q-23-80 0-86M0-86Q-16-78-9-57Q-11-76 0-86M0-86Q-11-102-7-116" />
    <g stroke-width=".96">${repeat(11,j=>stroke(`M${-3-j*3.55} ${-87-j*2.4+j*j*.24}l${-5-j*.24} ${5+j*.34}M${-3-j*2.8} ${-86+j*j*.21}l-4 7M${-1-j*2.1} ${-88-j*3+j*j*.07}l-5 1`))}</g>
   </g>`).join('')}
  </g>`
  return drawing('tn',`
    <g opacity=".8" fill="none"><path d="M5 88h23q6-6 13-3m98-39h15q5-8 12-3l9-1m-4 7h-14M48 49q4-1 8 4q4-7 10-7m-29-8 6 3 6-5m96-8 4 2 5-5"/></g>
    <g stroke-width=".9">
     <path d="M6 186v-34h22v-9h13v-13h19v16h23v-31h12v66l-1 7H6Z"/>
     <path d="M14 152v-4h17v-8h12m3-10q6-14 12 0m-6-8v-6m-9 20h11m-7 9v4M2 164h46m-22 5h7v9h-7zM9 156h4v5H9zm9 0h4v5h-4z" />
     <path d="M182 164v-49h20q9-34 32 0h17v-16h23v14h11v-9h13v74Z"/>
     <path d="M214 101v-7m-10 22q13-36 25 0m-20 0q6-30 14 0m29-11h19m-4-6v-6m19 20h10"/>
    </g>
    <g transform="translate(98 0)">
     <path d="M-13 129l2-74-2-5 1-3h31l-2 7 1 76Z"/>
     <path d="M11 48l8-1-2 7 1 76h-8Z" fill="url(#tnHatch)"/>
     <path d="M-13 50h25l7-2M-12 55h23l6-1M-12 61h22l6-2M-12 64H9v45h-20ZM-7 101V74q7-13 13 0v27M-5 102V78q4-7 8 0v24"/>
     <path d="M-8 47V33h19v14M-9 33l-2-3h23v3ZM-6 30q6-15 14 0M1 22V13m0 3 3 1-3 1M-4 45v-7q2-4 4 0v7m3 0v-7q3-4 4 0v7"/>
     ${repeat(4,i=>stroke(`M${-9+i*5} 56v4m-2 0 4-4`))}
     <path d="M-11 65h21v41h-21Z" fill="url(#tnTile)" opacity=".48"/>
    </g>
    <g transform="translate(260 182) scale(.8 .85)">${palm}</g>
    <g transform="translate(61 187) scale(.76 .86)">${palm}</g>
    <g>
     <path d="M79 188v-57l9-9h124l9 12v54Z"/>
     <path d="M207 124l13 9v54h-12Z" fill="url(#tnHatch)"/>
     <path d="M86 181v-64h123v70H86ZM87 125h122v56H87Z" fill="var(--stock)"/>
     <path d="M89 127h117v54H89Z" fill="url(#tnTile)" opacity=".57"/>
     <path d="M82 123l-2-6h131l-3 6zM89 117v-8h5v4h4v-5h5v5h5v-5h5v5h5v-5h5v5h5v-5h5v5h5v-5h5v5h6v-5h5v5h5v-5h5v5h5v-5h5v5h5v-5h5v5h5v-5h5v5h5v-5h5v9z"/>
     <path d="M106 188v-21a40 40 0 1 1 80 0v21Z"/>
     <path d="M111 188v-21a35 35 0 1 1 70 0v21Z" fill="url(#tnHatch)"/>
     <path d="M118 187v-12a29.5 29.5 0 1 1 56 0v12Z"/>
     <path d="M118 187v-12a29.5 29.5 0 1 1 56 0v12Z" fill="currentColor" opacity=".23"/>
     <path d="M124 187v-12q-8-24 16-36q-33 7-22 36v12" fill="currentColor" opacity=".7"/>
     <path d="M125 186v-21h8v-6h15v8h10v-4h12v24h-45M128 178h7v-9h-7zM154 186v-9q4-5 8 0v9"/>
     ${repeat(14,i=>stroke(`M${146+35*Math.cos(i*Math.PI/13)} ${167-35*Math.sin(i*Math.PI/13)}l${6*Math.cos(i*Math.PI/13)} ${-6*Math.sin(i*Math.PI/13)}`))}
     <path d="M90 187v-44h11v44m91 0v-44h11v44m-110-6v-30h5v30m97 0v-30h5v30M85 186h32v2H85Zm89 0h36v2h-36ZM91 137v-6h9v6zm102 0v-6h9v6z"/>
     <path d="M122 114v-13h6v3h5v-5h6v5h5v-5h6v5h5v-5h6v5h5v-3h5v13ZM146 97V76l16 5-16 5" fill="var(--stock)"/>
     <path d="M148 79l9 2-9 3z" fill="currentColor"/>
     <path d="M211 187v-61h23v17h23v-12h12v21h32v37Z"/>
     <path d="M218 187v-32h9v32m-11-35h13v-11q-6-13-13 0ZM235 150h17v34h-17zM263 159h36m-32 29v-13a8 8 0 0 1 16 0v13m-12 0v-13a4 4 0 1 1 8 0v13m11-17h5v8h-5z" fill="url(#tnHatch)"/>
     <path d="M15 188q-1-7 8-9 3-12 12-6 7-4 10 7 11-9 17 3 15-4 12 5m156 0q4-9 11-5 7-13 13-2 12-3 11 8" />
    </g>`)
 }
 function rennes(){
  function house(x,y,w,h,slant){
   const cell=w/4, roof=w*.67
   return `<g transform="translate(${x} ${y}) skewX(${slant})">
    <path d="M0 0L${w*.5} ${-roof} ${w} 0V${h}H0Z"/>
    <path d="M-3 2L${w*.5} ${-roof-5} ${w+3} 1L${w} 3 ${w*.5} ${-roof+1} 0 4z" fill="currentColor" fill-opacity=".6"/>
    <path d="M0 0H${w}M${w*.25} ${-roof*.48}h${w/2}M${w*.5} ${-roof}V0m-8-1v${-roof*.38}h16v${roof*.38}" fill="url(#frHatch)"/>
    ${repeat(3,r=>{
     const top=r*h/3, span=h/3
     return `<g transform="translate(0 ${top})">
      <path d="M-2 0H${w+2}v2h${-w-4}ZM0 ${span}l-1 ${-span}m${w} 0v${span}" fill="currentColor" fill-opacity=".65"/>
      ${repeat(4,c=>{
       const col=c*cell
       return `<g transform="translate(${col} 3)">
        <path d="M0 0v${span-3}"/>
        ${(c===1||c===2||r===2)?`<path d="M2 1h${cell-4}v${span-7}H2zm${cell/2-2} 0v${span-7}m${2-cell/2} ${-(span-7)*.62}h${cell-4}" fill="url(#frHatch)"/>`:stroke(`M0 0l${cell} ${span-3}m${-cell} 0L${cell} 0`)}
       </g>`
      })}
     </g>`
    })}
    <path d="M0 ${h-2}h${w}v2H0z" fill="currentColor"/>
   </g>`
  }
  return drawing('fr',`
   <g fill="none"><path d="M7 98h23q4-7 10-4l13-1M108 47h31q9-10 18-2h12M114 51h13m7-17q5 0 9 4 3-7 8-7m7-6 6 3 6-7M41 66l5 3 8-6" /></g>
   <g stroke-width=".95">
    <path d="M4 187v-30l10-16h18v-13h18v20h45v35Z"/>
    <path d="M6 158h28m-26 6h5v9H8zm11 0h6v9h-6zm7-21v-13h4v13m5-8h10v28" fill="url(#frHatch)"/>
    <path d="M43 178V93h44l28 34v51zM31 94l24-16h34l28 15Z"/>
    <path d="M32 94l23-16h34l28 15Z" fill="url(#frHatch)"/>
    <path d="M59 116V77l4-4v-8l-4-2v-5h35v6l-3 1v7l4 6v47z"/>
    <path d="M82 59h12v5l-3 2v6l4 6v47H82Z" fill="url(#frHatch)"/>
    <path d="M56 59q11-8 14-22h11q2 13 15 22Zm13-23q-3-6 1-10l5-8 6 8q3 4 0 10Zm4-19 2-8 1 9m-5-6h9"/>
    <path d="M60 59q13-12 13-21m5 0q1 13 10 21M71 29v6m4-6v6m4-6v6m-18 29h30M60 78h35M60 81h21m-18 30V90q2-10 6 0v21m5 0V90q3-10 5 0v21" stroke-width="1.3"/>
    <path d="M59 61H94M73 72V66h5v6z"/>
    <path d="M103 147v-40l13-22h14V70h7v14h25v60zM108 105h58m-53-8h6V87h-6zM179 137V89l16-15h16l23 27v56z"/>
   </g>
   <path d="M132 111l36-50h31l31 47Z" fill="url(#frHatch)"/>
   <path d="M188 75V51h8v26m-9-26h10v4h-10zm65 54V78h6v28"/>
   <path d="M21 185v-49l10-18h42l17 23v44ZM34 120l9-10 11 9v13H34zM40 123h8v8h-8zm-18 16h62M21 160h54m-43-16h7v12h-7zm14 0h8v12h-8z" />
   ${house(42,142,42,46,-3)}
   ${house(79,128,59,60,2)}
   ${house(136,106,68,82,-2)}
   ${house(204,123,51,64,2)}
   ${house(255,132,46,56,-2)}
   <path d="M129 161l6-10h72l3 10zM133 164v23h73v-23z" />
   ${repeat(9,j=>stroke(`M${133+j*8} 161l4-10`))}
   <path d="M136 185v-18h18v18zm24 0v-18h13v18zm18 0v-18h23v18zm-34-18v18m44-18v18m-53-9h19m25 0h21" fill="url(#frHatch)"/>
   <path d="M14 188q-8-10 4-13 0-9 7-9-1-9 5-11 7 0 9 8 5 0 4 9 9 4 1 14ZM21 175l8 5 5-11m-5 11v8m208-1v-34h-3v-3h6v3h-3M232 149l-2-9h13l-2 9zm-4-9 9-6 8 6Z" />
  `)
 }
 const programs=[
  {
   id:'esprit',name:'ESPRIT',brand:'esprit.jpeg',place:'Tunis, Tunisia',dates:'2022 – 2026',
   title:'Computer engineering · AI',
   evidence:'<strong>1st in the AI track</strong> · 3rd in my class <span class="edFact">16.13/20 average</span>',
   curriculum:'Coursework &amp; grades',
   intro:'I spent my first two years on applied mathematics, algorithms and software engineering. I then specialized in AI, with projects in computer vision and language processing.',
   courses:[
    ['Advanced deep learning','18.37/20','Training convolutional networks and transformers in PyTorch.'],
    ['NLP &amp; NLU','18.20/20','Tokenization, attention and fine-tuning transformers for language understanding.'],
    ['Multimodal AI','','Connecting images and text with vision-language models. For Monkedh, our team combined live video and speech in a prototype for emergency dispatchers.'],
    ['Reinforcement learning','','Learning policies with Q-learning, deep Q-networks and proximal policy optimization.']
   ],
   sample:['work/monkedh','Explore Monkedh'],
   source:['https://www.cti-commission.fr/wp-content/uploads/2023/10/esprit_tunisie_decision_202307.pdf','EUR-ACE master’s label for the program','CTI decision, PDF in French'],
   project:'Detecting 13 types of DDoS attacks',
   lab:'WirelessCom Lab',kind:'Research internship',
   note:'A network operator needs to know what triggered an alert. I helped build a model that detects attacks, distinguishes 13 types of DDoS traffic and estimates severity.',
   method:'We combined three transformers to examine timing, protocols and interactions between traffic features. Attention maps show which time windows and features the model focused on.',
   next:['experience/wirelesscom','See how the model works']
  },
  {
   id:'imt',name:'IMT Atlantique',brand:'imt-atlantique.png',place:'Rennes, France',dates:'2026 – 2028',
   title:'General engineering · Networks &amp; cloud',
   evidence:'<strong>3rd among 174</strong> French engineering schools <span class="edFact"><a class="eduSource" href="https://www.imt-atlantique.fr/en/news/ranking-letudiant-2026" target="_blank" rel="noopener noreferrer" aria-label="L’Étudiant 2026 ranking of French engineering schools, reported by IMT Atlantique">L’Étudiant 2026</a></span>',
   curriculum:'NetCloud coursework',
   intro:'At ESPRIT, network traffic was my training data. In Rennes, I’m studying how to build and operate those networks as part of my master’s-level engineering degree.',
   courses:[
    ['Cloud infrastructure','','Provisioning virtual machines and networks on OpenStack with OpenTofu, then configuring them with Ansible.'],
    ['Microservices &amp; deployment','','Building FastAPI services, packaging them with Docker and using GitLab CI/CD to deploy to Kubernetes.'],
    ['Network engineering','','How routing decisions, TCP and wireless links affect service performance across wired and mobile networks.'],
    ['AI for networks','','Optimization and reinforcement learning for networked systems, including AI at the edge.']
   ],
   sample:['skills/cloud','Explore my cloud experience'],
   source:['https://www.imt-atlantique.fr/en/international/study-imt-atlantique/exchange-double-degree-students/masters-science-engineering/master-science-engineering','IMT Atlantique’s double degree program','Program details in English'],
   project:'Evaluating alternatives to Cisco NSO',
   lab:'Orange Labs',kind:'University project',
   note:'In a university project with Orange Labs, we assessed whether open-source controllers could replace Cisco Network Services Orchestrator (NSO) on a wide area network.',
   method:'I read the controller code and compared YANG models to see how each tool represents a network service. Then I examined how it sends configuration changes to devices over NETCONF or RESTCONF.'
  }
 ]
 function passage(){
  return `<div class="passage" aria-hidden="true">
   ${tunis()}${rennes()}
   <svg class="flight" viewBox="0 0 1120 206" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <g class="water" stroke-width="1">
     <path d="M0 189q176 1 380 0t575 0h165M6 193h45m178 1h97m-34-2h16m13 5h79m-45-3h126m-22 7h34m5-8h146m58 3h70m-171 4h48m143-7h138m52 2h95"/>
     <path d="M278 187l45-5h40l26 3 76-1m276 1 47-4 49 3 25-2m-45 0v-7l8-4 5 2v8m-508 0v-8q6-8 12 0v8m-6-14v-4M670 198h78m37 2h30m-445 1h26m427-4h36" opacity=".52"/>
    </g>
    <g class="blue">
     <path d="M318 131Q408 55 528 56M598 58Q711 65 802 131" stroke-width="2" stroke-dasharray="5 8"/>
     <circle cx="318" cy="131" r="5" fill="currentColor"/>
     <circle cx="802" cy="131" r="5" fill="currentColor"/>
     <g transform="translate(560 54) rotate(8)" stroke-width="2" fill="var(--stock)">
      <path d="M-24-13 29-5 -4 17 -9 5 -24-13Z" stroke="none" fill="currentColor" opacity=".13"/>
      <path d="M-24-13 29-5 -4 17 -9 5 -24-13Z M-9 5 29-5 -2 9 -4 17M-2 9l13 10L29-5"/>
      <path d="M-8 6l4 10 1-7Z" fill="currentColor"/>
     </g>
    </g>
   </svg>
   <span class="from">Tunis</span><span class="to">Rennes</span>
  </div>`
 }
 function study(p){
  const local=([path,label])=>`<a class="eduLink" href="#/${path}">${label}</a>`
  const [url,label,detail]=p.source
  return `<section class="program" aria-labelledby="campus-${p.id}">
   <div class="campus">
    <div class="emblem">${picture(p.brand)}</div>
    <h2 id="campus-${p.id}">${p.name}</h2>
    <span class="years">${p.dates}</span>
   </div>
   <div class="place">${icon('pin')}${p.place}</div>
   <h3>${p.title}</h3>
   <p class="evidence">${p.evidence}</p>
   <div class="edBlock">
    <h4>${p.curriculum}</h4>
    <div class="edDetails">
     <p>${p.intro}</p>
     <ul>${p.courses.map(([course,mark,topics])=>`<li><b>${course}${mark?`<em>${mark}</em>`:''}</b>${topics}</li>`).join('')}</ul>
     <div class="edReferences">
      ${local(p.sample)}
      <a class="eduSource" href="${url}" title="${detail}" target="_blank" rel="noopener noreferrer">${label}</a>
     </div>
    </div>
   </div>
   <div class="edBlock">
    <h4>${p.project}<small>${p.lab} · ${p.kind}</small></h4>
    <div class="edDetails">
     <p>${p.note}</p>
     <p>${p.method}</p>
     ${p.next?local(p.next):''}
    </div>
   </div>
  </section>`
 }
 function page(){
  return `<div class="studyPath">
   <div class="degreeHeading">
    <div class="mono"><span lang="fr">Double diplôme</span></div>
    <h1>AI &amp; cloud engineering<span class="blue">.</span></h1>
   </div>
   ${passage()}
   <div class="schoolPair">${programs.map(study).join('')}</div>
  </div>`
 }
 return {page,all:()=>programs}
})()
