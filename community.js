// DeepFlow Club • photo essay and keyboard-accessible album
const deepFlow=(()=>{
 const photos=[
  {src:'group',w:1079,h:607,caption:'DeepFlow Club at ESPRIT',alt:'DeepFlow members gathered on the steps at ESPRIT beside the club banner'},
  {src:'workshop',w:2048,h:1536,caption:'Working through the code',alt:'A mentor and two students looking at code together on a laptop'},
  {src:'nvidia',w:2048,h:1365,caption:'NVIDIA workshop',alt:'Students following a hands-on exercise on retrieval agents in a DeepFlow classroom'},
  {src:'welcome',w:2048,h:1365,caption:'Marhaba!',alt:'The welcome team holding up Marhaba signs at the airport'},
  {src:'poster',w:2048,h:1365,caption:'At our poster',alt:'DeepFlow members presenting their poster on access to AI education in Tunisia to Jack Dongarra'},
  {src:'tour-group',w:2048,h:1365,caption:'With Jack Dongarra',alt:'DeepFlow members and Jack Dongarra together at Tunis Science City'}
 ]
 const expand='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>'
 const src=p=>'assets/deepflow/'+p.src+'.jpg'
 function print(i){
  const p=photos[i]
  return `<button type="button" class="frame dfPrint" data-df-photo="${i}" aria-label="Enlarge photo — ${p.caption}" aria-haspopup="dialog">
   <img src="${src(p)}" alt="${p.alt}" width="${p.w}" height="${p.h}" ${i?'loading="lazy"':'fetchpriority="high"'}>
   <span>${p.caption}${expand}</span>
  </button>`
 }
 function page(){
  return `<section class="dfIntro" aria-labelledby="dfTitle">
   <div>
    <div class="mono dfBrand">${picture('deepflow/logo.jpg')} Community · ESPRIT, Tunisia</div>
    <h1 id="dfTitle">DeepFlow Club<span class="blue">.</span></h1>
    <p>As president of ESPRIT’s AI club, I launched a second track in generative AI. We grew from 70 to 95 active members in 2025–26.</p>
    <dl class="dfRoles">
     <div><dt>President</dt><dd>Sep 2025 – May 2026</dd></div>
     <div><dt>Vice Technical Manager</dt><dd>Sep 2024 – May 2025</dd></div>
    </dl>
   </div>
   ${print(0)}
  </section>
  <section class="dfSection dfWorkshops" aria-labelledby="dfWorkTitle">
   <div class="dfHeading">
    <h2 id="dfWorkTitle">Two tracks, 21 workshops</h2>
    <span class="mono">2025 – 2026</span>
   </div>
   <div class="dfLessons">
    <div>
     ${print(1)}
     <h3>Machine learning &amp; deep learning</h3>
     <p>Our workshops took students from Python basics to detecting objects with YOLO. I mentored project teams and taught practical sessions in PyTorch and OpenCV.</p>
    </div>
    <div>
     ${print(2)}
     <h3>Generative AI &amp; agents</h3>
     <p>Students learned how to ground answers in retrieved documents and coordinate agents with LangGraph. We also ran a prep session for NVIDIA’s RAG agents certification.</p>
    </div>
   </div>
  </section>
  <section class="dfSection dfTour" aria-labelledby="dfTourTitle">
   <div class="dfHeading">
    <h2 id="dfTourTitle">Al Khwarizmi Tour</h2>
    <span class="mono">Tunis Science City · 2 Dec 2025</span>
   </div>
   <p>We welcomed Turing Award laureate Jack Dongarra to Tunis and showed him how university clubs like DeepFlow help more students learn AI.</p>
   <div class="dfStrip">${[3,4,5].map(print).join('')}</div>
  </section>
  <div class="dfLinks">
   ${ext('https://linktr.ee/club.deepflow',picture('deepflow/cover.jpg','AI Starts Here. Where Intelligence Meets Innovation.',true)+'<span>DeepFlow Club links</span>')}
   ${link('achievements','My hackathon highlights')}
  </div>`
 }
 function bind(main,modal){
  const ctx=new AbortController()
  const opts={signal:ctx.signal}
  let index=0
  function show(i){
   index=(i+photos.length)%photos.length
   const p=photos[index]
   const viewer=modal.querySelector('.dfViewer')
   const img=viewer.querySelector('img')
   img.src=src(p)
   img.alt=p.alt
   viewer.querySelector('.dfCaption').textContent=p.caption
   viewer.querySelector('.mono').textContent=(index+1)+' / '+photos.length
  }
  main.addEventListener('click',e=>{
   const btn=e.target.closest('[data-df-photo]')
   if(!btn)return
   popup('DeepFlow Club',`<figure class="dfViewer">
    <img alt="">
    <figcaption class="dfControls">
     <div aria-live="polite" aria-atomic="true"><span class="mono"></span><span class="dfCaption"></span></div>
     <button type="button" data-df-step="-1" aria-label="Previous photo">${icon('arrow')}</button>
     <button type="button" data-df-step="1" aria-label="Next photo">${icon('arrow')}</button>
    </figcaption>
   </figure>`)
   show(Number(btn.dataset.dfPhoto))
  },opts)
  modal.addEventListener('click',e=>{
   const control=e.target.closest('[data-df-step]')
   if(control)show(index+Number(control.dataset.dfStep))
  },opts)
  modal.addEventListener('keydown',e=>{
   if(!modal.querySelector('.dfViewer')||e.ctrlKey||e.metaKey||e.altKey)return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    show(index+(e.key==='ArrowLeft'?-1:1))
   }
  },opts)
  let start=null
  modal.addEventListener('pointerdown',e=>{
   start=e.pointerType==='touch'&&e.isPrimary&&e.target.matches('.dfViewer img')?e:null
  },opts)
  modal.addEventListener('pointercancel',()=>{start=null},opts)
  modal.addEventListener('pointerup',e=>{
   if(!start||start.pointerId!==e.pointerId)return
   const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY
   start=null
   if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5))show(index+(dx<0?1:-1))
  },opts)
  return ()=>ctx.abort()
 }
 return {page,bind}
})()
