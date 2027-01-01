// Skills notebook. Each plate is an illustrative example, with no live service calls.
const notebook=(()=>{
 const studies={
  agents:{
   tab:'Agentic AI',short:'Agents',name:'Addy’s six specialists',
   states:[
    ['Prepare a call','CRM and Meetings work in parallel. Synthesis turns their findings into a call brief.'],
    ['Follow up','The meeting agent extracts commitments. CRM updates the deal and Follow-up creates reminders.'],
    ['Research leads','Prospecting finds the right people. CRM and Analytics add account history and sales trends.']
   ],draw:agents
  },
  ml:{
   tab:'Machine learning',short:'ML & NLP',name:'Two signals, one handoff',
   states:[
    ['Camera','The camera captures a stopped car and a warning triangle. It can’t tell how long the car has been there.'],
    ['Speech','The caller gives a time and location. The transcript alone leaves out the warning triangle.'],
    ['Combined','A single handoff combines what the camera saw with the time and location the caller gave.']
   ],initial:2,draw:fusion
  },
  backend:{
   tab:'Backend',short:'Backend',name:'What if a call fails?',
   states:[
    ['Sequential','Each task waits for the one before it. One timeout delays the whole request.'],
    ['Parallel','Independent reads start together. Only the failed call repeats, and the summary waits for all three.']
   ],initial:1,draw:jobs
  },
  data:{
   tab:'Data & knowledge',short:'Data',name:'Finding the right article',
   states:[
    ['Similarity','A search retrieves passages close in meaning to the question. Some discuss related topics.'],
    ['Graph context','Following the links from a candidate passage reveals the source article and the definitions it uses.']
   ],draw:retrieval
  },
  cloud:{
   tab:'Cloud & HPC',short:'Cloud',name:'A job on the cluster',
   states:[
    ['Queued','This example job needs four GPUs on one node. The scheduler waits until enough are free.'],
    ['Running','Four GPUs become available together. Slurm assigns them to the job and starts the evaluation.'],
    ['Complete','The job finishes and releases its GPUs. The next evaluation can now use the same resources.']
   ],draw:cluster
  }
 }
 const raw=(d,c='')=>`<svg class="icon ${c}" aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`
 const indexIcon=raw('M8 5H22M8 12H22M8 19H22M2 5H3M2 12H3M2 19H3')
 const bookIcon=raw('M2 4Q7 2 12 5Q17 2 22 4V20Q17 18 12 21Q7 18 2 20ZM12 5V21')
 function head(list){
  return `<div class="skillHeading"><h1>Skills<span>.</span></h1><div class="nbActions">
   <a class="nbList" aria-label="${list?'Notebook view':'List view'}" href="#/skills${list?'':'/list'}">${list?bookIcon:indexIcon}${list?'Notebook':'List view'}</a>
   <a class="skillCerts" href="#/achievements/credentials"><span>View </span>certificates ${icon('arrow')}</a></div></div>`
 }
 function page(active){
  const c=capabilities.find(item=>item.id===active)||capabilities[0]
  const study=studies[c.id], i=study.initial||0
  const tabs=capabilities.map(item=>`<a href="#/skills/${item.id}" data-leaf="${item.id}" aria-label="${item.title}" ${c===item?'aria-current="page"':''}><span>${studies[item.id].tab}</span><span>${studies[item.id].short}</span></a>`).join('')
  return `<div class="nb" data-study="${c.id}">
   ${head(false)}
   <nav class="nbTabs" aria-label="Skills notebook">${tabs}</nav>
   <div class="nbSpread">
    <section class="nbPage nbLeft">
     <h2>${c.title}</h2>
     <div class="nbMethods"><h3 class="mono">Core skills</h3>
      <ul role="list">${c.methods.map(t=>`<li>${t}</li>`).join('')}</ul>
     </div>
     <div class="nbTools"><h3 class="mono">Tools &amp; technologies</h3>${logos(c)}</div>
     <div class="nbExamples"><h3 class="mono">In practice</h3>
      <p class="nbStory">${c.story}</p><div>${c.examples.map(([path,label])=>link(path,label)).join('')}</div></div>
    </section>
    <div class="nbSpine" aria-hidden="true">${'<i></i>'.repeat(13)}</div>
    <section class="nbPage nbRight" aria-labelledby="studyHeading">
     <h3 id="studyHeading">${study.name}</h3>
     <div class="nbArt" aria-hidden="true">${plate(study,i)}</div>
     <div class="nbScenarios" role="group" aria-label="Illustrative example">
      ${study.states.map(([label],j)=>`<button type="button" data-example="${j}" aria-pressed="${j===i}">${label}</button>`).join('')}
     </div>
     <p class="nbExplain" aria-live="polite">${study.states[i][1]}</p>
    </section>
   </div>
  </div>`
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('.nb [data-example]')
  if(!button)return
  const book=button.closest('.nb'), study=studies[book.dataset.study],i=Number(button.dataset.example)
  for(const b of book.querySelectorAll('button[data-example]'))b.setAttribute('aria-pressed',String(button===b))
  book.querySelector('.nbArt').innerHTML=plate(study,i)
  book.querySelector('.nbExplain').textContent=study.states[i][1]
 })
 document.addEventListener('keydown',e=>{
  if(!e.target.matches('.nbTabs a')||e.altKey||e.metaKey||e.ctrlKey)return
  const tabs=Array.from(e.target.parentElement.children),i=tabs.indexOf(e.target)
  const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[e.key]
  if(next===undefined)return
  e.preventDefault()
  tabs[(next+tabs.length)%tabs.length].focus()
 })
 const paper='var(--sheet)',ink='var(--pen)',color='var(--accent)',wash='var(--wash)',quiet='var(--graphite)'
 function plate(study,i){
  return `<svg viewBox="0 0 480 302" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">
   <defs>
    <pattern id="nbHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path stroke="${color}" stroke-width="1.65" opacity=".55" d="M1 0v6"/></pattern>
    <pattern id="nbInk" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path stroke="${ink}" stroke-width="1" opacity=".3" d="M1 0v5"/></pattern>
   </defs>${study.draw(i)}</svg>`
 }
 function label(x,y,str,cl='',tone=ink,align='middle'){
  return `<text x="${x}" y="${y}" class="${cl}" text-anchor="${align}" fill="${tone}" stroke="none">${str}</text>`
 }
 function routeLine(d){
  return `<path d="${d}" stroke="${color}" stroke-width="2.3"/><path d="${d}" pathLength="100" class="nbPulse" stroke="${color}" stroke-width="7" stroke-dasharray=".1 99.9"/>`
 }
 function agents(i){
  const marks=[
   'M-14-6H14V12H-14ZM-6-6V-11H6V-6M-14 1H14M-3 0V4H3V0',
   'M-15-9H5V9H-15ZM5-3L15-9V9L5 3M-10 13H0',
   'M-7-13H10Q14-13 14-9V3Q14 8 10 8H-1L-9 14V8H-11Q-14 8-14 4V-9Q-14-13-7-13M-8-6H8M-8 1H3',
   'M-11-13H11V13H-11ZM-5-13V-9H5V-13M-6 2L-2 6 6-3',
   'M-13-12V12H14M-6 6V0M1 6V-7M8 6V-3',
   'M7-3A10 10 0 1 1-13-3A10 10 0 1 1 7-3ZM4 4L14 14M-7-3H1M-3-7V1'
  ]
  const pts=[[240,38,'CRM'],[396,85,'Meetings'],[396,208,'Synthesis'],[240,249,'Follow-up'],[84,208,'Analytics'],[84,85,'Prospecting']]
  const on=[[0,1,2],[0,1,3],[0,4,5]][i]
  const paths=pts.map(([x,y],k)=>{
   const d=`M240 145 Q${(240+x)/2+(y-145)*.13} ${(145+y)/2-(x-240)*.13} ${x} ${y}`
   return on.includes(k)?routeLine(d):`<path d="${d}" stroke="${quiet}" stroke-dasharray="4 6"/>`
  }).join('')
  return `<ellipse cx="240" cy="145" rx="200" ry="106" transform="rotate(-4 240 145)" stroke-dasharray="1 6" stroke="${quiet}"/>
  ${paths}<g transform="translate(240,145)">
  <circle r="49" stroke="${color}" opacity=".35" stroke-dasharray="2 6"/>
  <circle r="42" fill="${color}" stroke="${color}"/><circle r="38" stroke="${paper}" opacity=".6" stroke-width="1"/>
  <path d="M-18-9L0-22 18-9M0-22V-9" stroke="${paper}" stroke-width="2.5"/>
  <g fill="${paper}" stroke="none"><circle cx="-18" cy="-9" r="3"/><circle cy="-22" r="4"/><circle cy="-9" r="3"/><circle cx="18" cy="-9" r="3"/></g>
  ${label(0,18,'Addy','nbBig',paper)}</g>
  ${pts.map(([x,y,t],k)=>{
    const live=on.includes(k), pen=live?color:ink
    return `<g transform="translate(${x},${y})" stroke="${pen}">
     <circle r="27" fill="${live?wash:paper}" stroke-width="${live?2.7:1.4}"/>
     ${live?'<path d="M-29 4A29 29 0 0 1 19-23" opacity=".45"/>':''}
     <path stroke-width="2.2" d="${marks[k]}"/>
     ${label(k===0?58:0,k===0?6:47,t,'nbLabel',pen)}
    </g>`
   }).join('')}`
 }

 function fusion(i){
  const vision=i!==1,voice=i!==0
  const wave=Array.from({length:47},(_,k)=>{
   const h=2+Math.abs(Math.sin(k*.8))*(10+23*Math.exp(-(((k-10)/5)**2))+18*Math.exp(-(((k-30)/9)**2)))
   return `<path d="M${278+3.55*k} ${100-h}v${h*2}" stroke-width="2.5"/>`
  }).join('')
  return `<g stroke="${vision?color:quiet}">
   <rect x="15" y="31" width="210" height="134" rx="5" fill="${paper}"/>
   <path d="M16 94L42 67 60 81 116 44 165 86 188 70 224 95M16 100H224M102 101L37 164M140 101L199 164M117 145L116 157" opacity=".55"/>
   <path fill="${vision?wash:paper}" d="M60 104L71 82H142L156 104Q164 105 164 114V132H52V114Q52 104 60 104Z"/>
   <path d="M63 102L74 86H140L151 102ZM55 132V139H69V132M149 132V139H161V132M87 119H130M59 111H73V117H59ZM142 111H156V117H142ZM96 125H121"/>
   <path d="M190 109L175 134H205ZM190 118V124M190 128V129" stroke-width="2.5"/>
   <path d="M42 85V73H54M164 73H176V85M42 137V149H54M164 149H176V137" stroke-width="3"/>
   </g><g stroke="${voice?color:quiet}"><rect x="255" y="31" width="210" height="134" rx="5" fill="${paper}"/>${wave}</g>
   ${label(120,21,'Camera','nbLabel',vision?color:quiet)}${label(360,21,'Speech','nbLabel',voice?color:quiet)}
   ${vision?routeLine('M120 165V182Q120 196 134 196H225Q240 196 240 210V223'):''}
   ${voice?routeLine('M360 165V182Q360 196 346 196H255Q240 196 240 210V223'):''}
   <rect x="61" y="222" width="358" height="68" rx="3" fill="${wash}" stroke="${color}"/>
   ${label(240,248,vision?'Stopped car · warning triangle':'Location and timing','nbLabel')}
   ${label(240,274,voice?'“By the bridge, five minutes ago.”':'Time and location unknown','nbHand',color)}`
 }
 function jobs(i){
  const bars=i?[[122,62],[122,70],[122,43],[240,71]]:[[122,62],[192,70],[270,43],[386,71]]
  const end=bars[2][0]+bars[2][1]
  const rows=bars.map(([x,w],j)=>{
   const y=52+j*54
   return `${label(94,y+5,['Deal','Notes','Call','Brief'][j],'nbLabel',ink,'end')}
    <path d="M107 ${y}H463" stroke="${quiet}" stroke-width="1" stroke-dasharray="2 4"/>
    <rect x="${x}" y="${y-15}" width="${w}" height="30" rx="3" stroke="${j===2?'var(--marker)':color}" fill="${j===3?color:j===2?paper:wash}"/>
    <rect x="${x}" y="${y-15}" width="${w}" height="30" rx="3" stroke="none" fill="${j<2?'url(#nbHatch)':'transparent'}"/>
    <path d="M${x+w/2-6} ${y} ${j===2?'m1-5 10 10m0-10-10 10':'l4 5 9-11'}" stroke-width="2.7" stroke="${j===3?paper:j===2?'var(--marker)':ink}"/>`
  }).join('')
  const done=end+62
  return `<path d="M108 22V252H462L454 246M462 252L454 258" />
  ${rows}
  <path d="M${end} 160h12" stroke="var(--marker)"/><rect x="${end+12}" y="145" width="50" height="30" rx="3" fill="${wash}" stroke="${color}"/>
  <path d="M${end+31} 160l4 5 9-11" stroke="${color}" stroke-width="2.6"/>
  ${label(done-21,135,'retry','nbHand','var(--marker)')}
  <path d="M${done} 161V187L${bars[3][0]} 212" stroke-dasharray="4 4"/>
  ${i?'<path d="M184 52H218V183L240 212M192 106H218" stroke-dasharray="4 4"/>':''}
  ${label(460,280,'time','nbHand',ink,'end')}
  ${label(108,280,'Illustrative trace','nbSmall',quiet,'start')}`
 }
 function retrieval(i){
  const points=Array.from({length:97},(_,k)=>{
   const home=[[110,106],[330,96],[267,210]][k%3],a=k*2.399,r=12+((k*33.613)%67)
   return [home[0]+1.13*r*Math.cos(a),home[1]+.78*r*Math.sin(a)]
  })
  const near=[[173,107],[145,184],[139,138],[210,97],[225,161]]
  return `${points.map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="${k%4+1.6}" fill="${k%3===0?color:quiet}" opacity=".42" stroke="none"/>`).join('')}
   <circle cx="183" cy="143" r="66" fill="${wash}" fill-opacity=".55" stroke="${color}" stroke-dasharray="4 5"/>
   <ellipse cx="183" cy="143" rx="70" ry="65" transform="rotate(-21 183 143)" opacity=".4" stroke="${color}"/>
   ${near.map(([x,y],k)=>`<path d="M183 145L${x} ${y}" stroke="${color}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="6" fill="${color}" stroke="${paper}"/>`).join('')}
   <path d="M183 135L193 145L183 155L173 145Z" fill="${ink}" stroke="${paper}" />
   <path d="M62 226Q96 245 173 154L163 157M173 154L169 164"/>
   ${label(63,214,'query','nbHand')}
   ${i?`${routeLine('M210 97Q244 14 363 61V180')}
    <rect x="325" y="42" width="78" height="87" fill="${paper}" stroke="${color}" transform="rotate(4 363 85)"/>
    <rect x="320" y="33" width="78" height="87" fill="${paper}" stroke="${color}"/>
    ${label(359,68,'§','nbBig',color)}<path d="M333 79H385M333 91H385M333 103H364" />
    <rect x="306" y="180" width="114" height="46" rx="3" fill="${wash}" stroke="${color}"/>
    ${label(363,209,'Definition','nbLabel')}${label(363,254,'Source links','nbHand',color)}`:
    `<path d="M330 64Q270 39 228 97L239 93M228 97L230 85" stroke="${color}"/>
     ${label(345,48,'Similar passages','nbHand',color)}`}
   ${label(240,294,'Illustrative embedding space','nbSmall',quiet)}`
 }
 function cluster(i){
  const rack=[0,1,2].map(j=>{
   const y=61+j*60
   return `<rect x="189" y="${y}" width="250" height="52" rx="3" fill="${paper}"/>
    <circle cx="207" cy="${y+26}" r="4" fill="${j===1&&i===1?color:ink}"/>
    ${Array.from({length:4},(_,k)=>{
     const busy=j===0||j===1&&i===0&&k<2||j===2&&k===0
     const fill=busy?'url(#nbInk)':j===1&&i===1?color:paper
     return `<rect x="${224+k*46}" y="${y+10}" width="36" height="32" rx="3" fill="${fill}" stroke="${!busy?color:ink}"/>`
    }).join('')}
    <path d="M414 ${y+17}v18m6-18v18m6-18v18"/>`
  }).join('')
  return `<g stroke-width="1.4"><rect x="179" y="49" width="271" height="197" rx="5" fill="url(#nbInk)"/>
   ${rack}</g>
   ${label(314,32,'Compute nodes','nbHand')}
   <g stroke="${color}"><rect x="28" y="97" width="91" height="105" fill="${wash}" transform="rotate(-6 73 149)"/>
   <rect x="26" y="93" width="91" height="105" fill="${paper}"/>
   <path d="M41 110l6 5-6 5m12 0h12M41 132h58M41 145h45"/></g>
   ${label(72,178,'4 GPUs','nbLabel',color)}
   ${label(72,80,'Slurm job','nbHand')}
   ${i===1?routeLine('M117 147H208'):`<path d="M117 147H178" stroke="${color}" stroke-dasharray="4 6"/>`}
   <circle cx="148" cy="147" r="14" fill="${paper}" stroke="${color}"/>
   <path d="M148 147${['v-8m0 8 6 3','m-6 0h12l-5-5m5 5-5 5','m-6 0 4 5 8-10'][i]}" stroke="${color}" stroke-width="2.3"/>
   <rect x="62" y="266" width="15" height="15" fill="url(#nbInk)"/><rect x="196" y="266" width="15" height="15" stroke="${color}"/>
   <rect x="324" y="266" width="15" height="15" stroke="${color}" fill="${color}"/>
   ${label(88,279,'Busy','nbLabel',ink,'start')}${label(222,279,'Free','nbLabel',ink,'start')}${label(350,279,'My job','nbLabel',ink,'start')}`
 }
 return {head,page}
})()

