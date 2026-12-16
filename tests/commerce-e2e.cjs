const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.QLITY_BROWSER_PATH?{executablePath:process.env.QLITY_BROWSER_PATH}:{}),args:['--no-sandbox']});
 try{
 const c=await b.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce',permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();
 const base=process.env.QLITY_BASE_URL||'http://localhost:8765/',errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith(new URL(base).origin)&&!r.url().startsWith('data:')||r.method()!=='GET')requests.push(r.url());});
 async function route(hash){await p.goto(base+'#'+hash);await p.locator('#app h1').waitFor();await p.waitForTimeout(100);}
 async function add(id,lang,qty=1){await route(id);await p.keyboard.press('Escape');await p.locator('[name^="language-"][value="'+lang+'"]').check();await p.locator('[data-quantity-input="product"]').fill(String(qty));await p.locator('[data-quantity-input="product"]').press('Tab');await p.locator('.product-purchase [data-add]').click();await p.keyboard.press('Escape');}
 async function company(){await p.locator('[name="buyer_type"][value="company"]').check();await p.locator('#f-firma').fill('Test firma');await p.locator('#f-jib').fill('1234567890123');}
 async function fillDelivery(){for(const [id,value] of Object.entries({ime:'Drugi',prezime:'Primalac',telefon:'061 111 222',ulica:'Druga ulica',broj:'2',grad:'Sarajevo',postanski:'71000'}))await p.locator('#f-dostava_'+id).fill(value);}
 async function fill(){for(const [id,value] of Object.entries({ime:'Test',prezime:'Korisnik',email:'test@example.invalid',telefon:'+387 61 123 456',ulica:'Testna',broj:'1',grad:'Sarajevo',postanski:'71000'}))await p.locator('#f-'+id).fill(value);}
 await route('shop');assert.equal(await p.locator('.card').count(),2);assert.equal(await p.locator('.card .price-note').count(),0);
 await route('kalendar-wanderlust');assert(await p.locator('[value="bs"]').isChecked());
 await add('kalendar-wanderlust','bs',2);await add('kalendar-wanderlust','hr',1);await add('kalendar-serenity','bs',3);await add('kalendar-serenity','hr',1);
 assert.equal(await p.locator('#cart-count').innerText(),'7');await p.reload();assert.equal(await p.locator('#cart-count').innerText(),'7');
 await p.locator('#cart-open').click();assert.equal(await p.locator('#cart .item').count(),4);
 await p.locator('#cart [data-quantity="kalendar-serenity:hr"][data-step="1"]').click();assert.equal(await p.locator('#cart-count').innerText(),'8');await p.keyboard.press('Escape');
 await route('narudzba');assert.equal(await p.locator('#sum-title').innerText(),'Sažetak narudžbe');assert.equal(await p.locator('[name="preuzimanje"]').count(),0);assert.equal(await p.locator('#sum-items .item').count(),4);assert.equal(await p.locator('#co-form .delivery-info').count(),0);assert(!(await p.locator('#sum-items .price-breakdown').innerText()).includes('Kurirska dostava'));
 assert((await p.locator('#sum-items .grand-total').innerText()).includes('370,00'));
 assert.equal(await p.locator('#sum-items .vat-included dt').innerText(),'PDV 17% (uključen)');assert((await p.locator('#sum-items .vat-included dd').innerText()).includes('52,31 KM'));
 assert(!await p.locator('#f-marketing').isChecked());assert.equal(await p.locator('#co-form .co-privacy').count(),0);
 assert(await p.locator('.co-submit').isDisabled());
 assert.equal(await p.locator('#co-form select').count(),0);assert(await p.locator('[name="buyer_type"][value="individual"]').isChecked());assert(await p.locator('#f-same-delivery').isChecked());assert(await p.locator('#checkout-delivery').isHidden());assert(await p.locator('#checkout-company').isHidden());assert(await p.locator('[value="bank"]').isDisabled());assert(await p.locator('#checkout-bank').isHidden());
 await fill();assert(await p.locator('.co-submit').isEnabled());
 await p.locator('#f-same-delivery').uncheck();assert(await p.locator('#checkout-delivery').isVisible());assert(await p.locator('.co-submit').isDisabled());await fillDelivery();assert(await p.locator('.co-submit').isEnabled());await p.locator('#f-same-delivery').check();assert(await p.locator('#checkout-delivery').isHidden());assert(await p.locator('#f-dostava_ime').isDisabled());
 await p.locator('[name="buyer_type"][value="company"]').check();assert(await p.locator('#checkout-company').isVisible());assert(await p.locator('.co-submit').isDisabled());await company();assert(await p.locator('.co-submit').isEnabled());
 await p.locator('[value="bank"]').check();await p.locator('[name="buyer_type"][value="individual"]').check();assert(await p.locator('[value="cod"]').isChecked());assert(await p.locator('[value="bank"]').isDisabled());assert(await p.locator('#f-firma').isDisabled());await company();
 await p.locator('#f-email').fill('invalid');assert(await p.locator('.co-submit').isDisabled());await p.locator('#f-email').fill('test@example.invalid');
 const qty=p.locator('#sum-items [data-quantity-input="kalendar-wanderlust:bs"]');
 for(const invalid of ['0','-1','1.5','1000']){await qty.fill(invalid);await qty.press('Tab');assert.equal(await qty.inputValue(),'2');}
 await p.locator('#sum-items [data-quantity="kalendar-wanderlust:bs"][data-step="1"]').click();assert.equal(await p.locator('#f-ime').inputValue(),'Test');assert((await p.locator('#sum-items .grand-total').innerText()).includes('415,00'));
 await p.locator('[name="payment"][value="bank"]').check();assert.equal(await p.locator('#bank-info').count(),0);
 await p.locator('#sum-items [data-remove="kalendar-serenity:hr"]').click();assert.equal(await p.locator('#sum-items .item').count(),3);assert((await p.locator('#sum-items .grand-total').innerText()).includes('325,00'));
 await p.locator('[name="payment"][value="cod"]').check();assert.equal(await p.locator('#bank-info').count(),0);await p.locator('[name="payment"][value="bank"]').check();
 assert.equal(await p.locator('.co-preview-note').count(),0);
 await p.locator('#f-marketing').check();await p.evaluate(()=>{document.activeElement.blur();scrollTo(0,0)});await p.screenshot({path:'/tmp/qlity-checkout-desktop.png',fullPage:true});
 assert(await p.locator('.co-submit').isEnabled());
 assert.equal(await p.locator('.co-submit').innerText(),'Potvrdi narudžbu');
 await p.locator('.co-submit').click();await p.waitForURL('**/#pregled-narudzbe');assert.equal(await p.locator('.confirmation h1').innerText(),'Hvala na narudžbi.');assert.equal(await p.locator('.confirmation__message').innerText(),'Za nastavak obrade potrebno je izvršiti uplatu.');assert.equal(await p.locator('.confirmation__sample-label').count(),0);assert.equal(await p.locator('.confirmation__notice').count(),0);assert.equal(await p.locator('.confirmation .confirmation-item').count(),0);assert.equal(await p.locator('.confirmation .grand-total').count(),0);assert.equal(await p.locator('#cart-count').innerText(),'0');assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('qlity-korpa'))),[]);
 assert.equal(await p.locator('.review-delivery').count(),0);assert(await p.locator('.review-bank .bank-instructions').isVisible());assert((await p.locator('.review-bank').innerText()).includes('325,00 KM'));assert.equal(await p.locator('.review-bank__note').count(),0);assert(!(await p.evaluate(()=>JSON.stringify({...localStorage}))).includes('test@example'));
 await p.locator('a[href="#home"]').last().click();assert.equal(new URL(p.url()).hash,'#home');assert.equal(await p.locator('.hero__title .dot').evaluate(e=>getComputedStyle(e).color),'rgb(19, 19, 19)');await route('narudzba');assert(await p.locator('#app [data-go-shop]').isVisible());await add('kalendar-wanderlust','bs');await route('narudzba');assert.equal(await p.locator('#f-ime').inputValue(),'');assert(await p.locator('.co-submit').isDisabled());await fill();await p.locator('#f-same-delivery').uncheck();await fillDelivery();
 await p.locator('[name="payment"][value="cod"]').check();await p.locator('.co-submit').click();await p.waitForURL('**/#pregled-narudzbe');assert.equal(await p.locator('.confirmation__message').innerText(),'Tvoja narudžba je zaprimljena.');assert.equal(await p.locator('.confirmation__notice').count(),0);assert.equal(await p.locator('.confirmation__sample-label').count(),0);assert.equal(await p.locator('.review-bank').count(),0);assert.equal(await p.locator('#cart-count').innerText(),'0');
 await p.reload();assert((await p.locator('h1').innerText()).includes('nije dostupan'));
 await route('narudzba');assert(await p.locator('#app [data-go-shop]').isVisible());
 await p.evaluate(()=>localStorage.setItem('qlity-korpa','[]'));await p.reload();
 for(const width of [320,390,768,1440]){
   await p.setViewportSize({width,height:900});await add('kalendar-wanderlust','bs');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(width<=390){assert.equal(await p.locator('.pd-purchase-card').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(239, 231, 222)');assert(await p.locator('.pd-purchase-card .pd-price').isVisible());await p.evaluate(()=>scrollTo(0,1200));await p.locator('.pd-sticky').waitFor({state:'visible'});assert((await p.locator('.pd-sticky .btn').innerText()).includes('Dodaj u korpu • 45KM'));}
   await route('narudzba');await company();await p.locator('[value="bank"]').check();await p.locator('#f-same-delivery').uncheck();assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(width===390)await p.screenshot({path:'/tmp/qlity-checkout-mobile.png',fullPage:true});
   await p.locator('#sum-items [data-remove]').first().click();assert(await p.locator('#app [data-go-shop]').isVisible());
 }
 // Separate configurable prices and a fractional delivery fee must flow through to the payable total.
 await p.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>{}));
 await p.route('**/commerce-config.js',r=>r.fulfill({contentType:'application/javascript',body:'window.QL_SHOP_CONFIG={products:{wanderlust:{price:25.5,temporary:false},serenity:{price:35.75,temporary:false}},delivery:{provider:"Test kurir",price:7.55,temporary:false,estimate:"Test rok"},bank:{recipient:"Test primalac",address:"Test adresa",name:"Test banka",account:"TEST-NIJE-RACUN",purpose:"Test"}};'}));
 await p.reload();await add('kalendar-wanderlust','bs',2);await add('kalendar-serenity','hr');await route('narudzba');assert((await p.locator('#sum-items .grand-total').innerText()).includes('94,30'));await company();await p.locator('[value="bank"]').check();assert.equal(await p.locator('#bank-info').count(),0);
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);console.log('PASS: calendars/languages, quantities, persistence, removals, validation, delivery totals, payment switching/copy, review-only checkout, privacy, responsive widths, configurable pricing; no external/write requests.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
