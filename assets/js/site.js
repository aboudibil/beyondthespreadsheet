// Phone and tablet menu
(function(){const b=document.querySelector('.menubtn'),m=document.getElementById('menu');if(!b||!m)return;
  b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';});})();

// Loads editable settings + renders the commons from data the CMS manages.
async function loadSettings(){
  try{
    const r=await fetch('/assets/data/settings.json'); if(!r.ok) return;
    const s=await r.json();
    if(s.newsletter){document.querySelectorAll('[data-subscribe]').forEach(a=>{a.href=s.newsletter;a.target='_blank';a.rel='noopener';});}
    if(s.contribute){const f=document.querySelector('form[data-contribute]'); if(f) f.setAttribute('action',s.contribute);}
  }catch(e){}
}
function toolCard(t){
  const tags=(t.tags||'').split(',').map(x=>x.trim()).filter(Boolean).map(x=>`<span class="tag">${x}</span>`).join('');
  const st=(t.status||'planned').toLowerCase();
  const stLabel={live:'Live',prototype:'Prototype',next:'Next',planned:'Planned'}[st]||'Planned';
  const cta=t.page?`<a class="mini g" href="${t.page}">Learn more</a>`:'';
  const theory=t.theory?`<div class="row"><span class="rk">Theory</span><span class="rv ">${t.theory}</span></div>`:'';
  return `<div class="card"><div class="tags">${tags}<span class="status st-${st}">${stLabel}</span></div>
    <h3>${t.name||''}</h3><div class="sub">${t.question||''}</div>
    <div class="kv">${theory}</div>
    <div class="cardcta">${cta}</div></div>`;
}
function contributeCard(){
  return `<div class="card dashed"><div class="tags"><span class="tag">Invited experts</span><span class="status st-open">Open</span></div>
    <h3>Your tool here</h3><div class="sub">Public-sector-native and grounded in theory? It belongs here.</div>
    <div class="cardcta"><a class="mini" href="/contribute">Contribute &#8594;</a></div></div>`;
}
async function loadTools(){
  const grid=document.getElementById('tools-grid'); if(!grid) return;
  try{
    const r=await fetch('/assets/data/tools.json'); const d=await r.json();
    grid.innerHTML=(d.tools||[]).map(toolCard).join('')+contributeCard();
  }catch(e){} // keep the cards already in the page
}
loadSettings(); loadTools();

// Proof-of-concept gallery (problems page). Empty list = keep the static placeholder cards.
function pocCard(p){
  const tags=[p.domain,p.pattern].filter(Boolean).map(x=>`<span class="tag">${x}</span>`).join('');
  let cta='';
  if(p.document) cta+=`<a class="mini g" href="${p.document}" target="_blank" rel="noopener">Read</a>`;
  if(p.download) cta+=`<a class="mini d" href="${p.download}" download>&#8595; Download</a>`;
  const row=(k,v)=>v?`<div class="row"><span class="rk">${k}</span><span class="rv">${v}</span></div>`:'';
  return `<div class="card"><div class="tags">${tags}<span class="status ${p.statusClass||'st-live'}">${p.status||'Published'}</span></div>
    <h3>${p.name||''}</h3><div class="sub">${p.question||''}</div>
    <div class="kv">${row('Approach',p.approach)}${row('Theory',p.theory)}</div>
    <div class="cardcta">${cta}</div></div>`;
}
async function loadPocs(){
  const grid=document.getElementById('pocs-grid'); if(!grid) return;
  try{
    const r=await fetch('/assets/data/pocs.json'); if(!r.ok) return;
    const d=await r.json(); const list=(d.pocs||[]).filter(p=>p.published!==false);
    if(!list.length) return;
    const suggest=`<div class="card dashed"><div class="tags"><span class="tag">Open</span><span class="status st-open">Open</span></div>
      <h3>Your policy here?</h3><div class="sub">Suggest a public policy you'd like to see explored.</div>
      <div class="cardcta"><a class="mini" href="#suggest">Suggest &#8594;</a></div></div>`;
    grid.innerHTML=list.map(pocCard).join('')+suggest;
  }catch(e){}
}
loadPocs();

// Copy buttons on every message, the policy box, and the quick screen
(function(){
  const say=(b,t)=>{const o=b.textContent;b.textContent=t;b.classList.add('done');setTimeout(()=>{b.textContent=o;b.classList.remove('done');},1800);};
  async function copy(t){try{await navigator.clipboard.writeText(t);return true;}catch(e){
    const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();let k=false;try{k=document.execCommand('copy');}catch(x){}a.remove();return k;}}
  const pol=document.getElementById('pol'),prac=document.getElementById('prac'),hint=document.getElementById('polhint');
  document.querySelectorAll('.promptbox:not(.nocopy)').forEach(p=>{
    let t=p.querySelector('.ptext');
    if(!t){t=document.createElement('div');t.className='ptext';[...p.childNodes].filter(n=>!(n.classList&&n.classList.contains('plabel'))).forEach(n=>t.appendChild(n));p.appendChild(t);}
    const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';p.appendChild(b);
    b.addEventListener('click',async()=>{
      if(p.classList.contains('composed')&&!pol.value.trim()){pol.focus();hint.textContent='Write your policy first, or choose a practice policy. Then copy.';return;}
      const ok=await copy(t.textContent.trim());say(b,ok?'Copied':'Select and copy');
      if(ok&&window.goatcounter&&goatcounter.count)goatcounter.count({path:'copy: '+p.querySelector('.plabel').textContent.trim(),event:true});});});
  if(pol){const out=document.querySelector('.composed .ptext'),base=out.textContent;
    const upd=()=>{out.textContent=base.replace(/\s*$/,' ')+pol.value.trim();const n=(pol.value.match(/[.!?](\s|$)/g)||[]).length;
      hint.textContent=!pol.value.trim()?'What you write stays on this page. It is not sent or saved.':n<4?'Add more: 5 to 8 sentences give a much better draft. It is not sent or saved.':'Good length. It is not sent or saved.';};
    pol.addEventListener('input',upd);prac.addEventListener('change',()=>{if(prac.value){pol.value=prac.value;upd();}});upd();}
  const qs=document.getElementById('qs');
  if(qs){const r=document.getElementById('qsres');qs.addEventListener('change',()=>{
    const c=[...qs.querySelectorAll('input:checked')],t=[...new Set(c.filter(i=>i.value==='stop').map(i=>i.dataset.t))].sort();
    document.querySelectorAll('.file[id^="t"]').forEach(f=>f.classList.toggle('hit',t.includes(f.id.slice(1))));
    if(c.length<8&&!t.length){r.textContent=(8-c.length)+(c.length===7?' line':' lines')+' left.';return;}
    if(!t.length){r.innerHTML='<b>Proceed.</b> The quick screen is enough for a light engagement. Record it with the business case. For a large, long or repeated engagement, use the full templates anyway.';return;}
    r.innerHTML='<b>Pause before you sign.</b> Start with '+(t.length>1?'templates ':'template ')+t.join(', ')+', then complete the others your organisation\'s thresholds require. <a href="#downloads">See the templates</a>'+(c.length<8?' ('+(8-c.length)+' left to answer)':'');});}
})();
// Forms: send without leaving the page, thank the visitor, empty the boxes.
// If Formspree asks for its own check, the form is sent the ordinary way instead.
document.querySelectorAll('form[data-contribute]').forEach(f=>{
  const btn=f.querySelector('button[type=submit]'),label=btn.textContent,pol=!!f.querySelector('[name=policy]'),course=f.dataset.kind==='course';
  const box=document.createElement('div');box.className='sent';box.hidden=true;box.tabIndex=-1;box.setAttribute('role','status');
  box.innerHTML='<h3>Thank you. Your message has been sent.</h3><p>'+(course?'Your feedback helps improve the course.':pol?'The strongest suggestions may become a future edition, written up as a proof of concept.':'Each tool is reviewed against the bar. Strong ones get a guest edition.')+'</p><div class="cta"><button type="button" class="btn ghost">Send another</button></div>';
  const err=document.createElement('p');err.className='ferr';err.hidden=true;err.setAttribute('role','alert');
  err.innerHTML='Your message could not be sent. Your text is still here: please check your connection and try again, or write to <a href="mailto:hello@beyondthespreadsheet.org">hello@beyondthespreadsheet.org</a>.';
  f.after(box);f.append(err);
  box.querySelector('button').addEventListener('click',()=>{box.hidden=true;f.hidden=false;f.querySelector('input:not([type=hidden])').focus();});
  f.addEventListener('submit',async e=>{
    e.preventDefault();if(btn.disabled)return;err.hidden=true;btn.disabled=true;btn.textContent='Sending…';
    try{
      const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
      if(r.ok){f.reset();f.hidden=true;box.hidden=false;box.focus({preventScroll:true});box.scrollIntoView({block:'center'});
        if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'form sent: '+(course?'course':pol?'policy':'tool'),event:true});}
      else if(r.status<500){f.submit();return;}
      else err.hidden=false;
    }catch(x){err.hidden=false;}
    btn.disabled=false;btn.textContent=label;
  });
});
