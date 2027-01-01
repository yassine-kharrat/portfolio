// The index follows ordinary page scrolling. Each sheet remains a native button and links to the original record.
const certificateBook=(()=>{
 const number=i=>String(i+1).padStart(2,'0')
 const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
 const entries=credentials.map(([id,title,ref,label,issued],i)=>({
  id,title,label,issued,no:number(i),badge:id==='aws',
  file:id==='aws'||id==='rag'?id+'.png':'cert-'+id+'.png',
  pdf:id!=='aws'&&id!=='rag'?'assets/'+id+'.pdf':null,
  url:id==='aws'?ref:'https://learn.nvidia.com/certificates?id='+ref,
  shape:id==='aws'?'1 / 1':id==='rag'?'997 / 812':(id==='nlp'||id==='rapid')?'556 / 509':'556 / 481'
 }))
 const mark=path=>`<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${path}"/></svg>`
 const lens=mark('M16 16 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM7 10.5h7m-3.5-3.5v7')
 const paperclip=`<svg class="certPin" viewBox="0 0 26 72" aria-hidden="true" fill="none" stroke-linecap="round">
   <path d="M3 16V12a10 10 0 0 1 20 0v46a8 8 0 0 1-16 0V18a5.8 5.8 0 0 1 11.6 0v33" stroke="#676c77" stroke-width="3.5"/>
   <path d="M2.6 16V12a10 10 0 0 1 20 0v46a8 8 0 0 1-16 0V18a5.8 5.8 0 0 1 11.6 0v33" stroke="#d6dce0" stroke-width="1.7"/>
  </svg>`
 function references(c){
  const file=c.pdf?`<a href="${c.pdf}" target="_blank" rel="noopener" aria-label="Open PDF for ${c.title}">PDF ${icon('external')}</a>`:''
  return `${file}<a class="certVerify" href="${c.url}" rel="noopener noreferrer" target="_blank" aria-label="Verify ${c.title} with ${c.badge?'Credly':'NVIDIA'}">Verify ${icon('external')}</a>`
 }
 function indexEntry(c,i){
  const issuer=i===0?`<h2>${picture('nvidia.svg')}NVIDIA Deep Learning Institute</h2>`:c.badge?`<h2>${picture('aws.png')}AWS Academy</h2>`:''
  return `${issuer}<button data-course="${i}" aria-controls="cert-${c.id}" title="${c.title}"${i===0?' aria-current="location"':''}>
   <span class="certNumber">${c.no}</span><span>${c.label}</span>${icon('arrow')}
  </button>`
 }
 function sheet(c,i){
  const info=c.issued?`<time datetime="${c.issued}">${date.format(new Date(c.issued))}</time>`:'Credly badge'
  return `<section class="credential" id="cert-${c.id}" aria-labelledby="label-${c.id}">
   <div class="certHeading"><span class="mono">${c.no} / ${c.badge?'AWS Academy':'NVIDIA DLI'}</span><h2 id="label-${c.id}">${c.title}</h2></div>
   <button class="certSheet${c.badge?' certBadge':''}" style="--shape:${c.shape}" data-enlarge="${i}" aria-haspopup="dialog" aria-label="Enlarge ${c.title}">
    ${picture(c.file,c.title+' · Yassine Kharrat',i>1)}
    ${paperclip}
   </button>
   <div class="certMeta">
    <span class="certDate">${info}</span>
    <button data-enlarge="${i}" aria-haspopup="dialog" aria-label="View ${c.title} full size">${lens}<span>Enlarge</span></button>
    ${references(c)}
   </div>
  </section>`
 }
 function page(){
  return `<div class="certCollection">
   <div class="certContents">
    <div class="certTitle"><h1>Certificates<span>.</span></h1>
     <button class="certJump" aria-expanded="false" aria-controls="certIndex">${mark('M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12')}Index</button>
    </div>
    <nav id="certIndex" aria-label="Certificate index">${entries.map(indexEntry).join('')}</nav>
   </div>
   <div class="certSheets">${entries.map(sheet).join('')}</div>
  </div>`
 }
 function bind(main,modal){
  const ctx=new AbortController()
  const on=(node,event,fn)=>node.addEventListener(event,fn,{signal:ctx.signal})
  const sections=[...main.querySelectorAll('.credential')]
  const choices=[...main.querySelectorAll('[data-course]')]
  const jump=main.querySelector('.certJump')
  const bar=document.querySelector('header')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let current=0,frame=0,viewer=-1
  function highlight(){
   frame=0
   const top=bar.getBoundingClientRect().bottom
   const line=top+Math.min((innerHeight-top)*.48,sections[0].offsetHeight*.8)
   let target=0
   for(let j=1;j<sections.length;j++){
    if(sections[j].getBoundingClientRect().top>line)break
    target=j
   }
   if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)target=sections.length-1
   if(target===current)return
   choices[current].removeAttribute('aria-current')
   current=target
   choices[current].setAttribute('aria-current','location')
  }
  const track=()=>{if(!frame)frame=requestAnimationFrame(highlight)}
  function go(i,smooth){
   jump.setAttribute('aria-expanded','false')
   const offset=parseFloat(getComputedStyle(main.firstElementChild).paddingTop)
   const section=sections[i]
   const y=section.getBoundingClientRect().top+scrollY-bar.offsetHeight-offset-(parseFloat(getComputedStyle(section).paddingTop)||0)
   window.scrollTo({top:i===0?0:y,behavior:smooth&&!reduced.matches?'smooth':'instant'})
  }
  function zoomState(big){
   for(const el of modal.querySelectorAll('.certZoom,.certZoomControl')){
    el.setAttribute('aria-pressed',String(big))
    el.title=big?'Zoom out':'Zoom in'
    el.setAttribute('aria-label',el.title)
   }
  }
  function preview(i){
   const c=entries[i]
   viewer=i
   if(!modal.open){
    modal.innerHTML=`<div class="certViewer">
     <div class="certViewerTop"><h2 id="modalTitle" aria-live="polite"></h2>
      <button class="certZoomControl" title="Zoom in" aria-label="Zoom in" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="M16 16 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM7 10.5h7"/><path d="M10.5 7v7"/></svg></button>
      <button data-action="close" aria-label="Close preview" autofocus>${icon('close')}</button></div>
     <div class="certViewport"><button class="certZoom" aria-label="Zoom in" aria-pressed="false"><img alt=""></button></div>
     <div class="certViewerFoot">
      <button aria-label="Previous certificate" data-step="-1">${icon('arrow')}</button>
      <span class="certNumber" aria-live="polite"></span>
      <button aria-label="Next certificate" data-step="1">${icon('arrow')}</button>
      <div class="certReferences"></div>
     </div>
    </div>`
   }
   const photo=modal.querySelector('img')
   photo.src='assets/'+c.file
   photo.alt=c.title+' · Yassine Kharrat'
   modal.querySelector('#modalTitle').textContent=c.title
   modal.querySelector('.certNumber').textContent=c.no+' / '+number(entries.length-1)
   modal.querySelector('.certReferences').innerHTML=references(c)
   zoomState(false)
   modal.querySelector('.certViewport').scrollTo(0,0)
   if(!modal.open)modal.showModal()
  }
  function step(n){
   preview((viewer+n+entries.length)%entries.length)
   go(viewer,false)
  }
  on(jump,'click',()=>jump.setAttribute('aria-expanded',String(jump.getAttribute('aria-expanded')!=='true')))
  choices.forEach((item,i)=>on(item,'click',e=>{
   const narrow=jump.offsetWidth>0
   go(i,true)
   if(narrow||e.detail===0)sections[i].querySelector('.certSheet').focus({preventScroll:true})
  }))
  on(main,'click',e=>{
   const opener=e.target.closest('[data-enlarge]')
   if(opener)preview(Number(opener.dataset.enlarge))
  })
  on(modal,'keydown',e=>{
   if(viewer<0||e.altKey||e.metaKey||e.ctrlKey||modal.querySelector('.certZoom[aria-pressed=true]'))return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
  })
  on(modal,'click',e=>{
   if(viewer<0)return
   const next=e.target.closest('[data-step]'),zoom=e.target.closest('.certZoom')
   if(next)step(Number(next.dataset.step))
   if(e.target.closest('.certZoomControl'))modal.querySelector('.certZoom').click()
   if(zoom){
    const rect=zoom.getBoundingClientRect()
    const x=e.detail?(e.clientX-rect.left)/rect.width:.5,y=e.detail?(e.clientY-rect.top)/rect.height:.5
    const big=zoom.getAttribute('aria-pressed')!=='true'
    zoomState(big)
    const wrap=zoom.parentNode
    wrap.scrollTo(big?zoom.offsetWidth*x-wrap.clientWidth/2:0,big?zoom.offsetHeight*y-wrap.clientHeight/2:0)
   }
  })
  on(modal,'close',()=>{
   if(viewer<0)return
   const shown=sections[viewer].querySelector('.certSheet')
   if(document.activeElement!==shown&&document.activeElement.closest('[data-enlarge]'))shown.focus({preventScroll:true})
   viewer=-1
  })
  on(window,'scroll',track)
  on(window,'resize',track)
  track()
  return ()=>{ctx.abort();cancelAnimationFrame(frame)}
 }
 return {page,bind,all:()=>entries}
})()
