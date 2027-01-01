// Only translate authored copy. Keep references to the English labels so open
// disclosures, zoom, scroll and focus all survive a language switch.
const language=(()=>{
 const param=new URL(location.href).searchParams.get('lang')
 let current=param==='fr'||param==='en'?param:(localStorageLanguage()||'en')
 function localStorageLanguage(){try{return localStorage.getItem('yk.language')}catch{}}
 const originals=new WeakMap()
 const month={Jan:'janv.',Feb:'févr.',Mar:'mars',Apr:'avr.',May:'mai',Jun:'juin',Jul:'juil.',Aug:'août',Sep:'sept.',Oct:'oct.',Nov:'nov.',Dec:'déc.'}
 function translate(s){
  if(current!=='fr')return s
  const k=s.trim().replace(/\s+/g,' ')
  if(!k)return s
  let value=frCopy[k]
  if(!value&&/^(?:\d{1,2} )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/.test(k))
   value=k.replace(/\b[A-Z][a-z]{2}\b/g,m=>month[m]||m)
  if(!value)for(const [en,fr] of [['Read about ','Découvrir '],['Read the story of ','Découvrir '],['Open PDF for ','Ouvrir le PDF de '],['Enlarge ','Agrandir '],['Preview ','Aperçu de ']])if(k.startsWith(en)){value=fr+k.slice(en.length);break}
  return value?s.replace(s.trim(),()=>value):s
 }
 function local(node,key=''){
  const attr=key?node.getAttribute(key):node.nodeValue
  if(!attr?.trim())return
  const records=originals.get(node)||{}
  const raw=records[key]?.out===attr?records[key].raw:attr
  const out=translate(raw)
  records[key]={out,raw}
  originals.set(node,records)
  if(attr!==out){if(key)node.setAttribute(key,out);else node.nodeValue=out}
 }
 function update(el){
  if(el.nodeType===3){local(el);return}
  if(el.nodeType!==1||el.matches('script,style,noscript'))return
  for(const a of ['title','aria-label','alt'])if(el.hasAttribute(a))local(el,a)
  if(el.matches('[data-l]'))el.setAttribute('aria-pressed',String(el.dataset.l===current))
  for(const child of el.childNodes)update(child)
 }
 function set(code){
  current=code
  document.documentElement.lang=current
  update(document.body)
 }
 const changes=new MutationObserver(list=>{
  for(const e of list){
   if(e.type==='attributes')local(e.target,e.attributeName)
   else for(const node of e.addedNodes)update(node)
  }
 })
 changes.observe(document.body,{childList:true,subtree:true,attributeFilter:['title','aria-label','alt']})
 document.documentElement.lang=current
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-l]')
  if(!button||button.dataset.l===current)return
  const loc=new URL(location.href)
  loc.searchParams.set('lang',button.dataset.l)
  history.replaceState(history.state,'',loc)
  try{localStorage.setItem('yk.language',button.dataset.l)}catch{}
  const anchor=[...document.querySelectorAll('#main section, #main article, .x-entry,.gallery>section,.certSheet')].find(n=>n.getBoundingClientRect().top>=65&&n.getBoundingClientRect().top<innerHeight)
  const y=anchor?.getBoundingClientRect().top
  set(button.dataset.l)
  if(anchor&&!document.querySelector('dialog[open]'))window.scrollBy(0,anchor.getBoundingClientRect().top-y)
  window.stories?.languageChanged()
 })
 return {update,translate,get current(){return current}}
})()

