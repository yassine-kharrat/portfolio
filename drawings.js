// The line drawings are illustrative. No customer data or live systems.
const plates=(()=>{
const ink='var(--ink)', blue='var(--blue)', bg='var(--paper)', faint='var(--line)', green='var(--jade)', red='var(--scarlet)', wash='var(--wash)'
const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const group=(x,y,d,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+d+'</g>'
const trace=(d,c=ink,w=2,f='none',attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${attr}/>`
const guide=d=>trace(d,'currentColor',1,'none','stroke-dasharray="6 6 1 6" opacity=".32"')
const dot=(x,y,r,c=ink,f=bg,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke-width="${w}" stroke="${c}"/>`
const box=(x,y,w,h,r=0,c=ink,f=bg,b=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="${c}" fill="${f}" stroke-width="${b}"/>`
const textAt=(x,y,t,c=ink,kind='label',a='middle',r=0)=>`<text class="${kind}" text-anchor="${a}" fill="${c}" transform="translate(${x} ${y}) rotate(${r})">${t}</text>`
const note=(x,y,t,d,c=blue,r=-5)=>textAt(x,y,t,c,'hand','middle',r)+trace(d,c,2.15)
const stage=(i,d)=>'<g class="stage stage'+i+'">'+d+'</g>'
const tick=(x,y,c=green)=>group(x,y,trace('M-9 0 L-3 7 12 -11',c,3.2))
const lines=(x,y,widths,space=12)=>group(x,y,widths.map((w,i)=>trace('M0 '+(space*i)+'h'+w,'currentColor',1.45)).join(''))
const cross=(x,y)=>group(x,y,trace('M-6 0H6M0-6V6','currentColor',1.2))
const frame=(x,y,w,h,c=blue)=>group(x,y,trace(`M0 17V0H17M${w-17} 0h17v17M0 ${h-17}v17h17m${w-34} 0h17v-17`,c,3))
const sheet=(x,y,w,h,angle,d)=>group(x,y,trace(`M0 0h${w-26}l26 26v${h-26}H0ZM${w-26} 0v26h26`,ink,2.4,bg)+d,angle)
const stageList=(a,b,c)=>stage(0,a)+stage(1,b)+stage(2,c)
const base=guide('M40 334H560M65 50V359M535 50V359')+cross(65,334)+cross(535,334)

// Three drawings with separate viewports so the example can wrap on narrow screens.
function cloud(){
 return `<svg class="sgRoute" aria-hidden="true" viewBox="0 0 1120 270">
  <g class="sgConstruction"><path d="M8 132H1112M187 10V260M560 10V260M933 10V260"/></g>
  <path d="M343 134Q382 126 414 133m-11-9 11 9-13 7M704 134Q749 142 800 132m-13-6 13 6-9 10"/>
 </svg>
 <svg class="sgRouteSmall" aria-hidden="true" viewBox="0 0 400 362">
  <path d="M237 76Q319 44 319 102m-8-9 8 9 6-11M297 238Q291 281 230 278m9-7-9 7 10 8"/>
 </svg>
 <svg class="sgLaptop" aria-hidden="true" viewBox="0 0 330 244">
  <defs><pattern id="sg-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path stroke="currentColor" stroke-width="1" opacity=".24" d="M0 0V5"/></pattern></defs>
  <path class="sgConstruction" d="M6 206H324M34 22V228M295 22V228M18 38H310"/>
  <rect x="35" y="37" width="260" height="164" rx="10" fill="var(--paper)" stroke-width="3"/>
  <rect x="44" y="46" width="242" height="147" rx="3" fill="var(--paper)" stroke-width="1.6"/>
  <path d="M45 67H285" stroke-width="1.4"/>
  <g fill="currentColor" stroke="none"><circle cx="56" cy="57" r="2.8" fill="var(--scarlet)"/><circle cx="66" cy="57" r="2.8"/><circle cx="76" cy="57" r="2.8"/></g>
  <path d="M248 54h24m-24 5h24" stroke-width="1.3"/>
  <path d="M13 201H317v5q-4 10-21 10H34q-17 0-21-10Z" fill="var(--paper)" stroke-width="2.8"/>
  <path d="M16 207h298q-6 9-21 9H36q-16 0-20-9Z" stroke-width="1.1" fill="url(#sg-hatch)"/>
  <path d="M132 201q1 5 6 5h54q5 0 6-5" stroke-width="1.6"/>
  <g class="sgPencil" transform="rotate(-3 165 128)">
   <text x="165" y="114">A test database</text>
   <text x="165" y="151">for my team</text>
   <path d="M105 163Q163 155 227 160" stroke="var(--scarlet)" fill="none" stroke-width="2.4"/>
  </g>
  <path d="M254 158l2 25 6-6 5 9 5-3-6-9 9-2Z" fill="var(--ink)" stroke-width="1.4"/>
 </svg>
 <svg class="sgAgent" aria-hidden="true" viewBox="0 0 290 244">
  <path d="M61 178C-3 178-5 88 52 88C58 18 163 1 187 72C219 54 251 75 250 108C294 115 285 178 241 178Z" fill="var(--paper)" stroke-width="3.2"/>
  <path d="M52 88q16-1 31 11M187 72l4 15M250 108q-12-1-21 3" stroke-width="1.7"/>
  <g stroke="var(--scarlet)" stroke-width="3">
   <path d="M144 91V75"/>
   <circle cx="144" cy="70" r="5" fill="var(--rose)"/>
   <rect x="99" y="91" width="90" height="60" rx="17" fill="var(--rose)"/>
   <path d="M99 110h-5q-5 0-5 6v10q0 6 5 6h5m90-22h5q5 0 5 6v10q0 6-5 6h-5M134 132q10 7 20 0"/>
   <path d="M127 113v7m34-7v7" stroke-width="6.5"/>
   <path d="M211 52V29m11 26 14-13m-38 10-8-13" stroke-width="2.2"/>
  </g>
  <text class="sgPencil" x="145" y="217" transform="rotate(-4 145 217)" fill="var(--scarlet)">AI assistant</text>
 </svg>
 <svg class="sgSheet" aria-hidden="true" viewBox="0 0 300 266">
  <g transform="rotate(3 148 133)">
   <path d="M26 32H237V242H26Z" transform="rotate(-7 130 130)" fill="var(--paper)" stroke-width="1.6"/>
   <path d="M35 19H211L244 52V230H35Z" fill="var(--paper)" stroke-width="2.8"/>
   <path d="M211 19V52H244M53 77H225" stroke-width="1.7"/>
   <text x="54" y="58" class="sgDocTitle">Cloud plan</text>
   <g stroke-width="2">
    <path d="M54 107v17c0 7 26 7 26 0v-17m-26 8c0 7 26 7 26 0" fill="var(--paper)"/>
    <ellipse cx="67" cy="107" rx="13" ry="5"/>
    <rect x="56" y="159" width="22" height="17" rx="3" fill="var(--paper)"/>
    <path d="M60 159v-5a7 7 0 0 1 14 0v5m-7 7v4"/>
   </g>
   <text x="89" y="122" class="sgDocText">Test database</text>
   <text x="89" y="171" class="sgDocText">Team only</text>
   <path d="M55 200H185M55 211H143" stroke-width="1.35" opacity=".45"/>
   <path d="M90 180Q131 174 182 177" stroke="var(--scarlet)" stroke-width="2.5"/>
  </g>
  <g transform="translate(245 208) rotate(-6)" stroke="var(--scarlet)" stroke-width="3">
   <path d="M0-48Q14-34 42-32Q42 25 0 48Q-42 25-42-32Q-14-34 0-48Z" fill="var(--paper)"/>
   <path d="M0-37Q17-26 32-24Q31 17 0 36Q-31 17-32-24Q-17-26 0-37Z" fill="var(--rose)" stroke-width="1.3"/>
   <path d="M-16-1l11 12 22-26" stroke-width="4.4"/>
  </g>
 </svg>`
}

function salesGraph(){
 const violet='var(--violet)'
 const success=(x,y)=>dot(x,y,12,green,bg,1.7)+group(x,y,trace('M-5 0l4 4 7-9',green,2.5))
 const badge=(x,d,title)=>group(x,188,d+textAt(0,65,title,ink,'label'))
 const linesToLanes=trace('M300 84v24M100 142v-18q0-16 16-16h368q16 0 16 16v18M300 108v34M94 135l6 7 6-7m188 0 6 7 6-7m188 0 6 7 6-7',ink,1.8)
 const bot=group(300,49,box(-34,-20,68,41,10,violet,bg,2.7)+trace('M0-20v-10m-41 25v12m82-12v12M-8 8H8',violet,3)+dot(0,-32,3,violet,violet)+dot(-14,-4,3,violet,violet)+dot(14,-4,3,violet,violet))
 const crm=box(-32,-22,64,46,4)+dot(-14,-6,6,violet)+trace('M-24 13q0-12 10-12t10 12M2-8h19M2 1h14M2 10h9',violet,2.1)
 const notes=box(-24,-29,48,56,3)+trace('M-12-16h25M-12-7H7M-12 3h5l4-5 6 14 5-10h5',violet,2.5)
 const tasks=box(-26,-26,52,52,4)+trace('M-16-11l4 4 6-8m-10 22 4 4 6-8',violet,2.6)+trace('M2-11h14M2 7h14')
 const waiting=`<g class="lost">${dot(330,168,13,red,bg)}${trace('M325 163l10 10m0-10-10 10',red,2.5)}${trace('M351 175q39 29 0 65m3-14-3 14 15-3',red)}${textAt(403,199,'Retry',red,'hand','middle',-5)}</g>`
 return bot+textAt(357,55,'Planner',violet,'hand','start',-4)+linesToLanes+
  badge(100,crm,'CRM')+badge(300,notes,'Meeting notes')+badge(500,tasks,'Open tasks')+success(133,169)+success(531,169)+
  `<g class="delivered">${success(330,168)}</g>`+waiting+
  trace('M100 270v15q0 15 15 15h370q15 0 15-15v-15',ink,1.7)+
  `<g class="delivered">${trace('M300 270v60m-7-8 7 8 7-8',violet,2.3)}${group(300,368,box(-115,-24,230,48,24,violet,'var(--lilac)',2)+textAt(0,6,'Meeting brief',violet))}</g>`+
  `<g class="lost">${trace('M300 270v54',red,2,'none','stroke-dasharray="4 7"')}${textAt(300,370,'Waiting for notes',red)}</g>`
}
function distill(){
 const doc=(x,y,r)=>sheet(x,y,86,99,r,lines(17,26,[37,52,43,51,35],11))
 const node=(x,y)=>dot(x,y,8,green,bg,2.7)
 const arrow=(x,y)=>group(x,y,trace('M0 0H67m-10-8 10 8-10 8',ink,2))
 const atom=trace('M270 113l48 21-64 50 74 10-10-60-48 50m58 10-42 26-32-36 16-71',green,2.2)+
  [[270,113],[318,134],[254,184],[328,194],[286,220]].map(p=>node(...p)).join('')
 const chip=group(475,166,box(-42,-43,84,86,7,ink,bg,2.6)+box(-31,-32,62,64,3,green,'var(--mint)')+
  loop(4,i=>group(0,0,trace('M-43-22h-10m10 14h-10m10 16h-10m10 14h-10',ink,2.5),90*i))+textAt(0,7,'SLM',green))
 return guide('M36 166H555M110 90V225M295 90V235M475 90V230')+
  doc(47,112,-8)+doc(81,111,8)+arrow(166,166)+atom+arrow(345,166)+chip+
  textAt(101,263,'GPT-4o',ink)+textAt(292,263,'Rule graph',green)+textAt(475,263,'Local model',ink)+
  trace('M475 97Q469 48 409 48H175Q101 48 99 88m-8-11 8 11 10-9',green,2,'none','stroke-dasharray="6 6"')+
  textAt(290,36,'New pattern',green,'hand','middle',-3)+
  trace('M253 296Q292 288 336 294M279 299q34-5 43-4',green,1.9)
}
function traffic(){
 const wave=(y,k)=>trace('M65 '+y+loop(246,i=>{
  const pulse=Math.exp(-((i-150)**2)/110),height=(Math.sin(i*.47+k*4)*Math.cos(i*1.82+k)+Math.sin(i*1.99+k)*.4)
  return 'L'+(65+i*1.87).toFixed(1)+' '+(y+height*(6+24*pulse)*(.82+.1*k)).toFixed(1)
 }),[blue,green,ink][k],1.95)
 const labels=['Timing','Protocol','Interactions']
 return loop(10,i=>guide('M'+(65+51*i)+' 33v303'))+
  loop(3,i=>textAt(66,48+107*i,labels[i],ink,'label','start')+guide('M65 '+(91+107*i)+'h459')+wave(91+107*i,i))+
  `<g class="traceCursor">${box(0,28,51,320,0,blue,'var(--wash)',1.2).replace('<rect ','<rect opacity=".66" ')}${trace('M0 44V28H13M38 28h13v16M0 332v16h13M38 348h13v-16',blue,2.8)}</g>`+
  trace('M65 366H533m-9-7 9 7-9 7',ink,1.8)+textAt(503,396,'Time',ink)
}
function pharmBook(){
 const left='M-4-85Q-63-120-182-94V111Q-90 83-4 114Z'
 const right='M-4-85Q74-118 175-94V111Q70 87-4 114Z'
 const pack=group(354,56,
  trace('M0 0l37-20h125v62l-39 24H0ZM123 66V0L162-20M0 0H123',ink,2.2,bg)+
  trace('M0 46H123V55H0ZM123 46l39-24v9l-39 24Z',green,1.4,'var(--mint)')+
  trace('M22 9v27M9 22h26',green,5)+lines(49,13,[52,44,59],8)+loop(8,i=>trace('M'+(129+i*3)+' '+(9-i*1.5)+'v12',ink,i%2?1:2)),8)
 const rx=sheet(57,96,120,145,-14,textAt(29,39,'℞',green,'num')+lines(51,21,[37,46],9)+
   loop(3,i=>group(14,56+i*23,trace('M0 5q17-24 19-15t-9 17q14-5 23-11t4 6q15-15 18-9l-4 14 19-7 16-3',ink,1.4))))
 const spread=group(284,228,
   trace('M-193-86V126Q-89 101-17 125Q-4 134 12 126Q95 98 186 126V-87L-4-80Z',green,2.4,'var(--mint)')+
   trace('M-188-88V118Q-110 97-6 121Q86 97 181 118V-88',ink,1.7,bg)+
   trace(left,ink,2.1,bg)+trace(right,ink,2.1,bg)+
   trace('M-12-82V101M5-82V101',faint,1.6)+
   textAt(-93,-50,'VIDAL',green,'label')+textAt(82,-50,'BDPM',green,'label')+
   loop(9,i=>trace('M-159 '+(-28+i*14)+'q53-9 '+[117,128,97,114,102][i%5]+' 0m62 1q52-9 '+[114,123,75,121][i%4]+' -4',ink,1.6))+
   trace('M21 11q47-9 113-6M-157 41q61-9 109-2',green,5,'none','opacity=".36"')+
   trace('M-143 96v54l14-16 12 13V92Z',green,1.5,green),-3)
 const glass=group(395,252,trace('M48 46l81 80',ink,10)+trace('M53 50l77 75',bg,1.5)+
   dot(0,0,67,ink,bg,3.5)+dot(0,0,59,green,bg,1.6)+
   trace('M-40-9h74m-70 14h74m-68 14h48',ink,2.4)+trace('M-45-10H36',green,12,'none','opacity=".27"')+
   trace('M-38-30q9-12 23-14',green,2.8),4)
 return guide('M43 366H556M65 40V380M532 42V381')+cross(65,366)+cross(532,366)+rx+pack+spread+glass+
  note(253,48,'Drug references','M265 62Q300 81 287 131m-6-12 6 12 10-9',green)
}
function phone(){
 const screen=box(0,0,185,311,24,ink,bg,3.3)+box(9,9,167,293,18,ink,'none',1.2)+box(61,16,62,8,4,ink,ink)+
  trace('M66 291h55M-4 68V92M-4 102v25M189 88v43',ink,3)+
  trace('M14 148H170M14 259L68 147M170 259L115 147M102 161l1 16m2 17 2 19m3 21 3 35',ink,1.6)+
  trace('M28 159v-22l8-12 11-26h61l13 26 9 12v22ZM37 125h84M29 138h22l3 7H28M130 138h-22l-3 7h24M40 159v7h13v-7M109 159v7h12v-7',ink,2.2,bg)+
  trace('M134 185l23 41h-46Z',red,2.8,bg)+trace('M134 197v13m0 6v1',red,3)
 const wave=loop(27,i=>{const h=3+Math.abs(Math.round((25+10*Math.sin(i*.9))*Math.sin(i*.55)));return trace('M'+(324+7.7*i)+' '+(190-h)+'v'+h*2,blue,4)})
 return base+group(102,51,screen,-5)+
  group(102,51,frame(18,76,148,164),-5)+
  group(35,-90,wave,0)+
  sheet(316,167,216,191,6,textAt(93,35,'Handoff',blue,'hand')+loop(3,i=>tick(31,69+i*42)+lines(53,63+42*i,[125,91])))+
  trace('M434 143v22m-7-8 7 8 7-8M256 279q25 10 43 0m-12-4 12 4-6 10',blue,2.6)
}
function links(security){
 const pts=security?[[99,204],[229,137],[229,273],[339,137],[337,273],[466,179],[472,273]]:[[99,204],[210,120],[229,259],[346,181],[342,309],[466,179],[493,275]]
 const edges=[[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[3,5],[3,4],[5,6],[4,6]]
 const edge=([a,b],c,w)=>trace('M'+pts[a].join(' ')+'L'+pts[b].join(' '),c,w)
 const route=(indexes,nodes)=>indexes.map(i=>edge(edges[i],blue,4)).join('')+nodes.map(i=>security?box(pts[i][0]-12,pts[i][1]-12,24,24,3,blue,wash,3):dot(...pts[i],15,blue,wash,3)).join('')
 const graph=edges.map(e=>edge(e,'currentColor',1.6)).join('')+pts.map(([x,y])=>security?box(x-12,y-12,24,24,3):dot(x,y,10,ink,bg)).join('')
 const source=security?group(99,204,trace('M0-42L40 28H-40Z',ink,2.3,bg)+trace('M0-19V3M0 14v1',red,5)):
 group(99,204,trace('M-40 -34h80v64H-8l-19 15V30h-13Z',ink,2.5,bg)+textAt(0,11,'?',blue,'num'))
 const dest=security?group(466,179,loop(3,i=>box(-52,-41+i*28,104,27,4)+dot(-35,-27+i*28,3,green,green)+trace('M16 '+(-27+i*28)+'h22'))):
 sheet(413,112,112,138,3,textAt(36,41,'§',ink,'num')+lines(20,57,[76,68,70,45,65]))
 return base+graph+stageList(route([0],[1]),route([0,1,3,4,5],[1,2,3,4]),route([0,3,6],[1,3]))+source+dest+
 stageList(note(150,64,security?'Advisory':'Question','M124 76Q90 97 91 144m-8-12 8 12 9-13'),
 note(330,72,security?'Local graph':'Related terms',security?'M314 81Q330 87 336 115m-10-11 10 11 6-13':'M315 82Q355 98 347 154m-9-15 9 15 9-14'),
 security?frame(401,123,130,113)+tick(509,229)+note(411,65,'Review first','M436 74Q468 78 468 113m-8-11 8 11 9-11'):
 trace('M425 193h76',blue,3)+note(419,65,'Article','M448 69Q491 72 496 102m-7-8 7 8 7-11'))
}

function room(){
 const table=group(417,202,trace('M-41-2L-49 127h8l15-105h52l15 105h8L41-2M-56-9H56V0H-56Z',ink,2.3,bg)+
  trace('M0-10v-90m-42 39h84l-17-57h-49ZM-21-11h42m-5-47v24',ink,2.3,bg)+dot(16,-33,2))
 const chair=trace('M114 257L99 332h9l31-69M256 260l22 72h-10l-31-69',ink,2.5,bg)+
  trace('M105 218L92 133Q87 92 130 87Q190 80 254 87Q293 90 285 136L272 223Z',ink,2.6,'var(--mint)')+
  trace('M116 184Q98 111 132 108Q188 102 249 108Q279 113 260 184M108 212Q113 189 133 189H244Q266 189 272 212V232H108Z',ink,1.6,'var(--mint)')+
  trace('M81 187Q82 167 99 167Q116 166 119 187L129 226H248L260 187Q262 168 278 168Q298 168 298 190L285 260Q281 274 269 274H105Q91 272 90 260Z',ink,2.6,'var(--mint)')+
  trace('M95 224Q100 247 122 247H259Q279 246 283 222M139 115l-19 20m9 0 12-12',ink,1.4)+dot(153,147,3,ink)+dot(221,147,3,ink)
 return base+chair+table+stageList(frame(63,62,255,238)+note(285,40,'Shape','M221 33Q157 17 123 76m-1-13 1 13 13-6'),
  ['var(--mint)',ink,bg].map((c,i)=>dot(158+38*i,369,13,ink,c,1.5)).join('')+note(370,371,'Palette','M317 365Q285 354 261 369m8-12-8 12 15 2'),
  note(411,391,'Often paired','M314 380Q238 370 210 293m-4 12 4-12 12 7M476 363Q492 335 470 286m12 7-12-7-4 13'))
}
function car(){
const wheel=(x)=>`<g transform="translate(${x} 255)">
<circle r="47" fill="var(--bg)" stroke-width="4"/><circle r="38" fill="var(--paper)" stroke-width="1.2"/><circle r="33" stroke-width="2.2"/><circle r="8"/>
${Array.from({length:10},(_,i)=>`<path d="M-4-30L-2-10H1L6-30" transform="rotate(${i*36})" stroke-width="1.2"/>`).join("")}
<circle r="3.5" fill="currentColor"/></g>`
return `<svg class="car" viewBox="0 0 650 410" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
 <defs>
 <pattern id="shading" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(33)"><path stroke="var(--blue)" stroke-width="1.2" d="M0 0V6"/></pattern>
 <path id="door" d="M201 167L232 138Q268 103 352 108L350 258H211L199 223Q193 202 201 167Z"/>
 </defs>
 <g stroke-width="1" opacity=".38">
  <path d="M20 304H627M46 92v247M590 79v267M18 255H636M35 100H603" stroke-dasharray="8 4 2 5"/>
  <path d="M31 304H610M145 265v77M504 267v75M145 329h359m-365 6 12-12m347 12 12-12"/>
 </g>
 <path d="M53 262Q38 254 42 227L47 199Q47 184 77 174Q110 163 192 156Q231 122 271 109C322 95 399 98 435 106Q462 112 535 153L581 162L583 206Q603 222 588 258L555 264C557 182 450 178 450 266H199C199 182 90 180 92 266Z" fill="var(--paper)" stroke-width="3.3"/>
 <g stroke-width="1.7">
  <path d="M197 156H529L567 162M80 175L195 162L241 128Q271 105 360 103M372 106L381 160H351M197 257H451M537 166L581 172L583 187L556 183ZM554 195l26 2M50 197L104 185L92 199L47 210Z"/>
  <path d="M359 109Q411 108 428 114L465 153H368ZM438 116L508 153H477Z" fill="color-mix(in srgb,var(--ink) 5%,var(--paper))"/>
  <path d="M477 161L480 184L439 234L424 257M76 242l-32-1M565 243h23M46 231h18l-4 5H47M204 181L525 175M188 158L178 186M582 216h-20l6 14h23M562 201h13M214 239l232-3M413 186h25m-22 4h18M198 167L214 256M353 107v150"/>
 </g>
 <use href="#door" class="doorShape" fill="var(--wash)" stroke="var(--blue)"/>
 <use href="#door" fill="url(#shading)" class="doorShade" stroke="none" opacity=".5"/>
 <path d="M218 156Q257 109 342 112V154Z" fill="var(--paper)" stroke-width="1.8"/>
 <path d="M246 151l20-19m-15 19 22-22m122 20 24-29m-16 29 18-21M321 186h20m-18 4h15" stroke-width="1.4"/>
 <path d="M212 159l4-12q0-6 18-6l7 12-16 5v6Z" fill="var(--paper)" stroke-width="2"/>
 ${wheel(145)}${wheel(504)}
 <g class="sketchLayer inkPart" stroke="var(--blue)">
  <path d="M184 66Q233 53 286 126m-13-6 13 6-1-14" transform="translate(0 8)" stroke-width="2"/>
  <text x="71" y="63" transform="rotate(-8 71 63)">Front door</text>
  <path d="M283 178v20m-10-10h20M195 90H181v19m178-19h16v19M182 261v19h17m161 0h15v-19" stroke-width="2.5"/>
 </g>
 <g class="sketchLayer scratches" stroke="var(--marker)" stroke-width="2.8">
  <path d="M236 222l25-14-7 9 49-21m-51 31 27-14-4 8 19-12M232 214l27-13"/>
  <ellipse cx="268" cy="213" rx="57" ry="28" transform="rotate(-13 268 213)" stroke-width="1.7"/>
  <path d="M313 198Q427 67 457 63m-148 143 2-18m-2 18 18-5"/>
  <text x="456" y="55" transform="rotate(-4 456 55)">Scratch</text>
 </g>
 <g class="sketchLayer checklist" transform="rotate(4 448 164)">
  <path d="M342 36h227v238H342Z" fill="var(--paper)" stroke-width="2.6"/>
  <path d="M365 91h175m-175 114h174m-174 8h174" stroke-width="1.4"/>
  <path d="M368 121l6 6 12-16m-18 46 6 6 12-16" stroke="var(--blue)" stroke-width="3"/>
  <text x="364" y="75">Estimate</text>
  <text class="lineItem" x="396" y="128">Front door</text>
  <text class="lineItem" x="396" y="164">Scratch</text>
  <text class="review" x="372" y="250">For review</text>
 </g>
</svg>`
}

function draw(id){
 if(id==='integricar')return car()
 if(id==='societe-generale')return cloud()
 const make={addvocate:salesGraph,regnology:distill,wirelesscom:traffic,
  eaglescout:()=>links(true),nexaura:()=>links(false),furniverse:room,monkedh:phone,pharmai:pharmBook}
 const vb={regnology:320,addvocate:410}
 return '<svg class="plate" viewBox="0 0 600 '+(vb[id]||420)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
  make[id]()+'</svg>'
}
return {draw}
})()
