const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8'),store=new Map();
const ctx={window:{},location:{hostname:'localhost'},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},byId:id=>typeof id==='string' ? ctx.window.QL_SHOP_CONFIG.products[id.replace('kalendar-','')] : undefined,console};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('commerce-config.js','utf8'),ctx);
vm.runInContext(html.slice(html.indexOf('  var CONFIG ='),html.indexOf('  /* ---------- Elementi')),ctx);
for(const value of [0,-1,1.2,'',Infinity,1000,'oops'])assert.equal(ctx.validQuantity(value),false);
for(const value of [1,999,'2'])assert.equal(ctx.validQuantity(value),true);
const entries=[{id:'kalendar-wanderlust',language:'bs',quantity:2},{id:'kalendar-wanderlust',language:'hr',quantity:1},{id:'kalendar-serenity',language:'bs',quantity:3}];
assert.equal(ctx.totals(entries).subtotal,270);assert.equal(ctx.totals(entries).total,280);
store.set('qlity-korpa',JSON.stringify([...entries,entries[0],{id:'kalendar-serenity',language:'xx',quantity:1},{id:'kalendar-serenity',language:'hr',quantity:1.5},'ql-iskra']));
assert.equal(ctx.readCart().length,3);assert.equal(ctx.readCart()[0].quantity,4);
ctx.CONFIG.delivery.price=7.55;assert.equal(ctx.totals(entries).total,277.55);
store.set('qlity-korpa','broken');assert.equal(ctx.readCart().length,0);
console.log('PASS: quantity validation, variant keys, cart sanitization/merging and delivery-inclusive arithmetic.');

const handlers={};let mode='bank',updates=0;
const form={elements:[],querySelector:()=>({disabled:false}),querySelectorAll:()=>[],addEventListener:(event,fn)=>{handlers[event]=fn}};
ctx.document={getElementById:id=>id==='co-form'?form:{textContent:''}};
ctx.renderCheckoutItems=()=>{};ctx.updateCartUI=()=>{updates++};
ctx.FormData=class{entries(){return Object.entries({payment:mode,ime:'Test',email:'test@example.invalid',telefon:'123',ulica:'Test',grad:'Sarajevo',postanski:'71000'})}};
ctx.esc=s=>String(s);ctx.CONFIG.delivery.price=10;
vm.runInContext(html.slice(html.indexOf('  function bindCheckout(){'),html.indexOf('  function bindAccordions()')),ctx);
vm.runInContext(html.slice(html.indexOf('  function pageReview()'),html.indexOf('  var accOpen =')),ctx);
for(const payment of ['bank','cod']){
 mode=payment;ctx.cart=entries.map(x=>({...x}));ctx.writeCart(ctx.cart);ctx.checkoutDraft=null;
 ctx.bindCheckout();handlers.submit({preventDefault(){}});
 assert.equal(ctx.lastOrder.payment,payment);assert.equal(ctx.lastOrder.items.length,3);assert.equal(ctx.lastOrder.totals.total,280);
 assert.equal(ctx.cart.length,0);assert.deepEqual(JSON.parse(store.get('qlity-korpa')),[]);assert.equal(ctx.checkoutDraft,null);
 assert.equal(ctx.location.hash,'pregled-narudzbe');const page=ctx.pageReview();
 assert(!page.includes('Primjer potvrde'));assert.equal(page.includes('Tvoja narudžba je zaprimljena.'),payment==='cod');assert(page.includes('Nazad na Home'));assert(!page.includes('Narudžba nije poslana.'));assert(!page.includes('confirmation__notice'));
 assert.equal(page.includes('Podaci za uplatu'),payment==='bank');if(payment==='bank')assert(page.includes('280,00 KM'));
}
assert.equal(updates,2);assert(!ctx.breakdown(entries,true).includes('Kurirska dostava'));
console.log('PASS: valid COD/bank confirmation clears cart and draft, preserves snapshot and payable total, removes prototype badge and courier label.');
