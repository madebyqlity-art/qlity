const assert=require('assert/strict'),vm=require('vm'),fs=require('fs');
const base=process.cwd();const store=new Map();
function init({preview=false,hostname="localhost",href="http://localhost:8765/?cookie-preview=1",failSet=false}={}){
 const elements=new Map();
 function el(id){if(elements.has(id))return elements.get(id);const e={id,hidden:false,open:false,checked:false,textContent:'',events:{},isConnected:true,addEventListener(k,v){(this.events[k]??=[]).push(v)},fire(k,obj={preventDefault(){}}){for(const f of this.events[k]||[])f(obj)},querySelector(s){return el(s)},close(){this.open=false;this.fire('close')},showModal(){this.open=true},focus(){},closest(){return null},contains(){return false},prepend(){},before(){}};elements.set(id,e);return e;}
 const d=el('document');d.getElementById=el;d.querySelectorAll=s=>[el(s)];d.activeElement=el('opener');d.hidden=false;d.createElement=tag=>el('new-'+tag);
 const w=el('window');w.__QL_COOKIE_PREVIEW__=preview;w.location={hostname,href};const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>{if(failSet)throw Error('blocked');store.set(k,v)},removeItem:k=>store.delete(k)};
 vm.runInNewContext(fs.readFileSync('privacy-consent.js','utf8'),{document:d,window:w,localStorage,console,Map,Set,Date,JSON,Number,Object,Array,URL,history:{replaceState(){}}});
 return {api:w.QLConsent,el,w};
}
const makeMock=calls=>[{id:'a',category:'analytics',start(){calls.push('start a')},stop(){calls.push('stop a')}},{id:'m',category:'marketing',start(){calls.push('start m')},stop(){calls.push('stop m')}}];
let t=init(), calls=[];
assert(t.el('cookie-banner').hidden);t.api.open();assert(t.el('cookie-preferences').open);assert(t.el('button[type=submit]').hidden);assert(t.el('.cookie-actions').hidden);assert(!t.el('cookie-analytics').checked&&!t.el('cookie-marketing').checked);
assert(t.el('cookie-analytics').disabled&&t.el('cookie-marketing').disabled);t.el('cookie-analytics').checked=true;t.el('form').fire('submit');assert(!t.api.getPreferences().analytics);assert(!t.api.isAllowed('analytics'));assert(!t.el('cookie-preferences').open);assert(!store.has('qlity-consent-v1'));
t=init();assert(!t.api.getPreferences().analytics);t.api.configureProviders(makeMock(calls));assert(!t.el('button[type=submit]').hidden);assert(!t.el('.cookie-actions').hidden);assert(!t.el('cookie-banner').hidden);assert.equal(calls.length,0);t.el('[data-cookie-reject]').fire('click');assert(t.el('cookie-banner').hidden);assert.equal(calls.length,0);t.api.open();t.el('cookie-analytics').checked=true;t.el('form').fire('submit');assert.deepEqual(calls,['start a']);assert(!t.api.getPreferences().marketing);
t=init();calls=[];t.api.configureProviders(makeMock(calls));assert.deepEqual(calls,['start a']);assert(t.el('cookie-banner').hidden);t.el('[data-cookie-accept]').fire('click');assert.deepEqual(calls,['start a','start m']);t.el('[data-cookie-reject]').fire('click');assert.deepEqual(calls,['start a','start m','stop a','stop m']);assert(!t.api.isAllowed('analytics'));let rec=JSON.parse(store.get('qlity-consent-v1'));rec.at=Date.now()-181*86400000;store.set('qlity-consent-v1',JSON.stringify(rec));t=init();calls=[];t.api.configureProviders(makeMock(calls));assert(!t.el('cookie-banner').hidden);assert.deepEqual(calls,[]);
const w={};vm.runInNewContext(fs.readFileSync('privacy-content.js','utf8'),{window:w,Object});for(const r of ['politika-privatnosti','politika-kolacica','uslovi-kupovine']){assert(w.QL_PRIVACY_CONTENT.has(r));const page=w.QL_PRIVACY_CONTENT.render(r);assert(!page.includes('Radni nacrt'));assert(!page.includes('prototip')); assert(page.includes('POTREBNO POTVRDITI'));assert(page.includes('<h1'));}assert(!w.QL_PRIVACY_CONTENT.has('home'));
console.log('PASS: mocked consent runtime — banner hidden/no providers, demo choices preserved, new provider scope requires consent, reject/accept, partial selection, reload, withdrawal, expiry; legal renderer.');

// Development preview isolation, reset, reload and blocked-storage fallback.
store.clear();let prod=init();prod.api.configureProviders(makeMock([]));prod.el('[data-cookie-accept]').fire('click');
const regular=store.get('qlity-consent-v1');
let dev=init({preview:true});assert(!dev.el('cookie-banner').hidden);assert.equal(dev.api.isAllowed('analytics'),false);
dev.el('[data-cookie-accept]').fire('click');assert(dev.el('cookie-banner').hidden);assert(dev.api.getPreferences().analytics);assert.equal(dev.api.isAllowed('analytics'),false);assert.equal(store.get('qlity-consent-v1'),regular);assert(store.has('qlity-dev-consent-v1'));assert.throws(()=>dev.api.configureProviders(makeMock([])));
dev=init({preview:true});assert(dev.el('cookie-banner').hidden);assert(dev.api.getPreferences().marketing);dev.el('cookie-preview-reset').fire('click');assert(!dev.el('cookie-banner').hidden);assert.equal(store.has('qlity-dev-consent-v1'),false);assert.equal(store.get('qlity-consent-v1'),regular);
dev=init({preview:true,href:'http://localhost:8765/?cookie-preview=1&reset=1'});assert(!dev.el('cookie-banner').hidden);
let remote=init({preview:true,hostname:'qlity.example'});assert(remote.el('cookie-banner').hidden);assert(!store.has('qlity-dev-consent-v1'));
let disabled=init({failSet:true});disabled.api.configureProviders(makeMock([]));disabled.el('[data-cookie-reject]').fire('click');assert(!disabled.api.getPreferences().analytics);assert.equal(store.get('qlity-consent-v1'),regular);
store.delete('qlity-consent-v1');prod.w.fire('storage',{key:'qlity-consent-v1'});assert(!prod.api.getPreferences().analytics);
console.log('PASS: separate developer consent key, no real allowed tracking, host guard, reset/reload, storage failure fallback and cross-tab revocation.');
