const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.QLITY_BROWSER_PATH?{executablePath:process.env.QLITY_BROWSER_PATH}:{}),args:['--no-sandbox']});
 try{
  const base=process.env.QLITY_BASE_URL||'http://localhost:8765/';
  for(const width of [320,375,390,430,600,760,761,768,1440]){
   const p=await b.newPage({viewport:{width,height:844},reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(base+'#ql-prica');await p.locator('.ql-story h1').waitFor();
   await p.locator('#loader').waitFor({state:'hidden'});
   const toggle=p.locator('#nav-toggle'), links=p.locator('#nav-links'),cart=p.locator('#cart-open');
   const within=async(selector)=>{const box=await p.locator(selector).boundingBox();assert(box&&box.x>=0&&box.x+box.width<=width+1,selector+' at '+width);return box;};
   const logo=await within('.site-header__logo'),basket=await within('#cart-open');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(width<=760){
    assert(await toggle.isVisible());assert(await links.isHidden());
    const menu=await within('#nav-toggle');assert(menu.width>=44&&menu.height>=44);
    assert(logo.x+logo.width<=menu.x&&menu.x+menu.width<=basket.x+1);
    assert(Math.abs((logo.y+logo.height/2)-(basket.y+basket.height/2))<2);
    await toggle.focus();await toggle.press('Enter');assert(await links.isVisible());
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    assert.equal(await toggle.getAttribute('aria-label'),'Zatvori meni');
    assert.equal(await p.locator('#nav-links [aria-current]').innerText(),'QL priča');
    for(const key of ['home','shop','ql-prica']){const box=await within('[data-nav="'+key+'"]');assert(box.height>=44);}
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.keyboard.press('Tab');assert(await p.locator('[data-nav="home"]').evaluate(e=>e===document.activeElement));
    await p.keyboard.press('Escape');assert(await links.isHidden());assert(await toggle.evaluate(e=>e===document.activeElement));
    await toggle.click();await p.locator('.ql-story h1').click();assert(await links.isHidden());
    await toggle.click();await cart.click();assert(await links.isHidden());assert(await p.locator('#cart').isVisible());
    await toggle.click();assert(await p.locator('#cart').isHidden());assert(await links.isVisible());
    await p.locator('[data-nav="shop"]').click();await p.locator('.shop-page').waitFor();assert(await links.isHidden());
    await toggle.click();assert.equal(await p.locator('#nav-links [aria-current]').innerText(),'Made by Qlity');
    await p.locator('[data-nav="home"]').click();await p.locator('.hero').waitFor();assert(await links.isHidden());
    await toggle.click();assert.equal(await p.locator('#nav-links [aria-current]').innerText(),'Home');
    await p.locator('[data-nav="home"]').click();assert(await links.isHidden());
    await toggle.click();await p.setViewportSize({width:1024,height:844});assert(await toggle.isHidden());assert(await links.isVisible());assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   }else{
    assert(await toggle.isHidden());assert(await links.isVisible());
    for(const key of ['home','shop','ql-prica'])await within('[data-nav="'+key+'"]');
    await p.locator('[data-nav="shop"]').click();await p.locator('.shop-page').waitFor();
    assert.equal(await p.locator('#nav-links [aria-current]').innerText(),'Made by Qlity');
   }
   assert.deepEqual(errors,[]);await p.close();
  }
  console.log('PASS: single-row mobile layout, disclosure, active links, keyboard, outside dismissal, cart independence, desktop layout and viewport changes across 9 widths.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1);});
