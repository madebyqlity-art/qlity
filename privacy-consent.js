(function(){
"use strict";
const preview=window.__QL_COOKIE_PREVIEW__===true && ['localhost','127.0.0.1','[::1]'].includes(window.location?.hostname);
const KEY=preview?'qlity-dev-consent-v1':'qlity-consent-v1', VERSION=1, DAYS=180, categories=['analytics','marketing'];
const providers=new Map(), running=new Set();
let memory=null, opener=null, storageFallback=false, expiryTimer=null;
const scope=()=>JSON.stringify([...providers].map(([id,p])=>[id,p.category]).sort((a,b)=>a[0].localeCompare(b[0])));
const now=()=>Date.now();
const valid=x=>x && x.version===VERSION && typeof x.scope==='string' && typeof x.analytics==='boolean' && typeof x.marketing==='boolean' && Number.isFinite(x.at) && x.at<=now() && now()-x.at<DAYS*86400000;
function read(){
 if(storageFallback)return valid(memory)&&memory.scope===scope()?memory:null;
 try{
  const raw=localStorage.getItem(KEY);
  if(!raw){memory=null;return null;}
  let record;try{record=JSON.parse(raw);}catch(e){localStorage.removeItem(KEY);memory=null;return null;}
  if(!valid(record)){localStorage.removeItem(KEY);memory=null;return null;}
  memory=record;return record.scope===scope()?record:null;
 }catch(e){storageFallback=true;return valid(memory)&&memory.scope===scope()?memory:null;}
}
const defaultChoice=()=>({version:VERSION,analytics:false,marketing:false,at:0});
const get=()=>providers.size?(read()||defaultChoice()):defaultChoice();
const configured=cat=>[...providers.values()].some(p=>p.category===cat);
const allowed=cat=>categories.includes(cat)&&get()[cat]===true;
const banner=document.getElementById('cookie-banner'),panel=document.getElementById('cookie-preferences');
const analytics=document.getElementById('cookie-analytics'),marketing=document.getElementById('cookie-marketing'),status=document.getElementById('cookie-status');
const main=document.getElementById('app');
function focusMain(){main?.focus({preventScroll:true});}
function refresh(){
 const decision=read();
 banner.hidden=providers.size===0 || !!decision;
 for(const cat of categories){
  const enabled=configured(cat);const control=cat==='analytics'?analytics:marketing;
  control.disabled=!enabled;if(!enabled)control.checked=false;
  document.getElementById('cookie-'+cat+'-status').textContent=preview?(decision&&decision[cat]?'Sačuvano · dozvoljeno (test)':'Sačuvano · blokirano (test)'):enabled?'Konfigurirano':'Planirano · nije aktivno';
 }
 document.getElementById('cookie-info').textContent=preview?'Razvojni pregled: sve tehnologije su simulirane. Nema stvarnog praćenja, a izabrane postavke čuvaju se odvojeno od redovnih postavki.':providers.size?'Opcionalne tehnologije pokreću se samo nakon vašeg izbora. Isključivanjem kategorije zaustavljaju se povezane tehnologije i pokreće njihovo čišćenje.':'Trenutno nema aktivnih analitičkih ni marketinških tehnologija. Opcionalne kategorije su onemogućene dok ne postoje konkretni pružaoci usluga. Trenutno nije potrebno sačuvati izbor.';
 const noOptional=providers.size===0;
 for(const b of panel.querySelectorAll?.('[data-cookie-accept], [data-cookie-reject]')||[])b.hidden=noOptional;
 const submit=panel.querySelector('button[type=submit]');if(submit)submit.hidden=noOptional;
 const actions=panel.querySelector('.cookie-actions');if(actions)actions.hidden=noOptional;
 if(preview){
  const state=document.getElementById('cookie-preview-state');
  if(state)state.textContent=decision?'Simulacija: '+(decision.analytics?'analitika dozvoljena':'analitika blokirana')+' · '+(decision.marketing?'marketing dozvoljen':'marketing blokiran')+'.':'Simulacija: nema prethodnog izbora.';
 }
}
function scheduleExpiry(){
 if(typeof clearTimeout!=='function'||typeof setTimeout!=='function')return;
 clearTimeout(expiryTimer);
 const r=providers.size?read():null;
 if(r){const ms=Math.max(1,r.at+DAYS*86400000-now()+1);expiryTimer=setTimeout(sync,Math.min(ms,2147483647));}
}
function sync(){
 for(const [id,provider] of providers){
  if(allowed(provider.category)&&!running.has(id)){
   running.add(id);try{provider.start();}catch(e){running.delete(id);try{provider.stop();}catch(_){}console.error('QLITY: aktivacija nije uspjela',id,e);}
  }else if(!allowed(provider.category)&&running.has(id)){
   running.delete(id);try{provider.stop();}catch(e){console.error('QLITY: zaustavljanje nije uspjelo',id,e);}
  }
 }
 refresh();scheduleExpiry();
}
function save(a,m){
 const fromBanner=banner.contains?.(document.activeElement);
 if(!providers.size){if(panel.open)panel.close();return;}
 memory={version:VERSION,scope:scope(),analytics:!!a&&configured('analytics'),marketing:!!m&&configured('marketing'),at:now()};
 try{localStorage.setItem(KEY,JSON.stringify(memory));storageFallback=false;}catch(e){storageFallback=true;}
 sync();
 status.textContent=(preview?'Testne postavke':'Postavke')+(storageFallback?' vrijede samo dok je ova stranica otvorena.':' su sačuvane na ovom uređaju.');
 if(panel.open)panel.close();else if(fromBanner)focusMain();
 document.getElementById('cookie-announcement').textContent=status.textContent;
}
function open(){
 if(panel.open)return;
 opener=document.activeElement;const selected=get();analytics.checked=selected.analytics;marketing.checked=selected.marketing;status.textContent='';refresh();panel.showModal();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cookie-open]');if(b){e.preventDefault();open();}});
document.querySelectorAll('[data-cookie-accept]').forEach(b=>b.addEventListener('click',()=>save(true,true)));
document.querySelectorAll('[data-cookie-reject]').forEach(b=>b.addEventListener('click',()=>save(false,false)));
panel.querySelector('[data-cookie-close]').addEventListener('click',()=>panel.close());
panel.addEventListener('close',()=>{if(opener&&opener.isConnected&&!opener.closest('[hidden]'))opener.focus({preventScroll:true});else focusMain();opener=null;});
panel.querySelector('form').addEventListener('submit',e=>{e.preventDefault();save(analytics.checked,marketing.checked);});
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){memory=null;storageFallback=false;sync();if(panel.open){const p=get();analytics.checked=p.analytics;marketing.checked=p.marketing;}}});
window.addEventListener('pageshow',sync);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});
function resetPreview(){
 if(!preview)return;
 memory=null;try{localStorage.removeItem(KEY);storageFallback=false;}catch(e){storageFallback=true;}
 if(panel.open)panel.close();sync();
 document.getElementById('cookie-announcement').textContent='Testne postavke su poništene. Banner je ponovo prikazan.';
 banner.querySelector('[data-cookie-accept]')?.focus({preventScroll:true});
}
/* Real providers must only be configured after legal review. Each adapter must implement actual
   start and stop/cleanup. Test mode uses separate no-op adapters and never enables real providers. */
window.QLConsent=Object.freeze({getPreferences:()=>({...get()}),isAllowed:cat=>!preview&&[...providers.values()].some(p=>p.category===cat)&&allowed(cat),open,
 configureProviders(entries){
  if(preview)throw new Error('Stvarne integracije su onemogućene u razvojnom pregledu.');
  if(!Array.isArray(entries))throw new Error('Neispravna konfiguracija.');
  const next=new Map();
  for(const e of entries){
   if(!e||typeof e.id!=='string'||!categories.includes(e.category)||typeof e.start!=='function'||typeof e.stop!=='function'||next.has(e.id))throw new Error('Neispravna integracija.');
   next.set(e.id,e);
  }
  for(const id of running){try{providers.get(id).stop();}catch(e){console.error('QLITY: zaustavljanje nije uspjelo',id,e);}}
  running.clear();providers.clear();for(const [id,e] of next)providers.set(id,e);sync();
 }
});
if(preview){
 for(const category of categories)providers.set('dev-'+category,{category,start(){},stop(){}});
 for(const box of [banner,panel]){
  const badge=document.createElement('p');badge.className='cookie-dev-label';badge.textContent='RAZVOJNI PREGLED · bez stvarnog praćenja';box.prepend(badge);
 }
 const controls=document.createElement('div');controls.className='cookie-preview-tools';
 controls.innerHTML='<p class="cookie-dev-label">RAZVOJNI PREGLED KOLAČIĆA</p><p id="cookie-preview-state" role="status"></p><div class="cookie-preview-tools__actions"><button type="button" class="btn btn--secondary" data-cookie-open>Otvori postavke</button><button type="button" class="btn btn--secondary" id="cookie-preview-reset">Ponovi početni banner</button><a class="btn btn--secondary" href="/">Redovni prikaz</a></div>';
 document.querySelector('.site-footer')?.before(controls);
 document.getElementById('cookie-preview-reset')?.addEventListener('click',resetPreview);
 const url=new URL(window.location.href);
 if(url.searchParams.get('reset')==='1'){url.searchParams.delete('reset');history.replaceState(null,'',url.pathname+url.search+url.hash);resetPreview();}
}
sync();
})();
