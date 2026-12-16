const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.QLITY_BROWSER_PATH?{executablePath:process.env.QLITY_BROWSER_PATH}:{}),args:['--no-sandbox']});
 try{
 const base=process.env.QLITY_BASE_URL||'http://localhost:8765/';
 for(const width of [320,390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await page.goto(base+'#ql-prica');await page.locator('.ql-story h1').waitFor();
  assert.equal(await page.title(),'QL priča | QLITY');
  assert.equal(await page.locator('[data-nav="ql-prica"]').getAttribute('aria-current'),'page');
  assert.equal(await page.locator('.ql-story__copy p').count(),12);
  await page.locator('.ql-story__portrait img').evaluate(img=>img.decode());
  assert.equal(await page.locator('.ql-story__portrait img').evaluate(img=>img.naturalWidth),1364);
  assert.equal(await page.locator('.ql-story__portrait').evaluate(el=>getComputedStyle(el).position),'static');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width<=760)await page.locator('#nav-toggle').click();
  for(const selector of ['.site-header__logo','[data-nav="home"]','[data-nav="shop"]','[data-nav="ql-prica"]','#cart-open']){
   const box=await page.locator(selector).boundingBox();assert(box&&box.x>=0&&box.x+box.width<=width+1,selector+' at '+width);
  }
  await page.locator('[data-nav="shop"]').click();await page.locator('.shop-page').waitFor();assert.equal(await page.locator('[data-nav="shop"]').getAttribute('aria-current'),'page');
  await page.locator('.site-footer__nav a[href="#ql-prica"]').click();await page.locator('.ql-story h1').waitFor();assert.equal(await page.title(),'QL priča | QLITY');
  await page.close();
 }
 console.log('PASS: QL priča direct access, navigation, footer, visible image and 320/390/768/1440px layout.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
