// Research page • SOCRates manuscript, ACM TRUST 2027 venue, and WirelessCom study
const researchStudy=(()=>{
 function page(){
  return `<div class="r-heading">
   <h1>Research<span>.</span></h1>
   <p><b>LLM reliability</b> &amp; explainable security</p>
  </div>
  <div class="researchBody">
   <div class="publication">
    <div class="researchHead">
     <div class="eyebrow">First author · CyberSaR Lab, KAUST</div>
     <h2>SOCRates</h2>
     <h3>${paperTitle.slice(10)}</h3>
     <p><b>Yassine Kharrat</b> · Jun – Dec 2026 &nbsp;/&nbsp; Thuwal, Saudi Arabia</p>
    </div>
    <section class="abstract" aria-labelledby="abstract-title">
     <h4 id="abstract-title">Abstract</h4>
     <p>Security analysts use large language models to turn technical evidence into incident reports. A fabricated indicator can send an investigation in the wrong direction. Yet a claim that cannot be verified from an incomplete record may still be true.</p>
     <p>We introduce SOC-HAL, a benchmark for evaluating individual claims in AI-generated security reports. It distinguishes statements that conflict with the evidence from those that remain unresolved. It also connects each claim to the security issue it describes and the potential consequences for an analyst’s decisions.</p>
    </section>
    <div class="r-tags" aria-label="Research topics">
     <span>SOC-HAL benchmark</span><span>Claim-level evaluation</span><span>Slurm · Multi-GPU HPC</span>
    </div>
   </div>
   <aside class="venue">
    <div class="eyebrow">Submitted · Unpublished</div>
    <h2>ACM TRUST 2027</h2>
    <strong>March 7–9, 2027 · Washington, DC &amp; online</strong>
    <p>Submitted to the ACM International Conference on Trustworthy and Responsible AI and Computing Systems, covering model reliability, explainability, and LLM security.</p>
    <div class="r-links">
     ${ext('https://eigtrust.acm.org/trust2027/','Conference website')}
     ${link('experience/kaust','KAUST research role')}
    </div>
   </aside>
  </div>
  <section class="r-also" aria-labelledby="r-also-title">
   <div class="r-alsoHeading">
    <div class="eyebrow">Co-authored student research · Jan – May 2026</div>
    <h2 id="r-also-title">Explainable network security</h2>
   </div>
   <div class="r-alsoCard">
    <div>
     <h3>What triggered the network alert?</h3>
     <p>At ESPRIT’s RDI WirelessCom Lab, I worked on an ensemble of three transformer experts examining timing, protocol context, and interactions between traffic features. A learned gate combines them to detect attacks, classify 13 DDoS types, and estimate severity, while attention maps let operators inspect the windows and features behind an alert.</p>
     <div class="r-meta"><span>3 experts · 13 attack types</span>PyTorch · Multi-task learning · CIC-DDoS2019</div>
    </div>
    ${link('experience/wirelesscom','Explore WirelessCom study')}
   </div>
  </section>`
 }

 return {page}
})()
