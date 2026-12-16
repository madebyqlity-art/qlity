// Run with the dev server started and Playwright + Chromium installed locally.
// QLITY_BASE_URL=http://localhost:8765/ node tests/browser-e2e.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true,...(process.env.QLITY_BROWSER_PATH?{executablePath:process.env.QLITY_BROWSER_PATH}:{}),args:['--no-sandbox']});
 try{
  const c=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}),p=await c.newPage();
  const base=process.env.QLITY_BASE_URL||'http://localhost:8765/',errors=[],external=[],writes=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!r.url().startsWith(new URL(base).origin)&&!r.url().startsWith('data:'))external.push(r.url());if(r.method()!=='GET')writes.push(r.url());});
  const footer=p.locator('.site-footer__privacy [data-cookie-open]'),banner=p.locator('#cookie-banner'),dialog=p.locator('#cookie-preferences');
  const accept=p.locator('#cookie-banner [data-cookie-accept]'),reject=p.locator('#cookie-banner [data-cookie-reject]');
  await p.goto(base);await p.waitForSelector('.hero');await p.waitForTimeout(900);
  assert(!await banner.isVisible());assert.equal(await c.cookies().then(x=>x.length),0);
  await footer.click();assert(await dialog.isVisible());assert(!await dialog.locator('button[type=submit]').isVisible());assert(await dialog.locator('.icon-btn--close').isVisible());assert(await p.locator('#cookie-analytics').isDisabled());assert(await p.locator('#cookie-marketing').isDisabled());await p.keyboard.press('Escape');assert(!await dialog.isVisible());assert(await footer.evaluate(e=>document.activeElement===e));
  const preview=base+'?cookie-preview=1';
  await p.goto(preview+'&reset=1');await p.waitForTimeout(900);assert(await banner.isVisible());assert.equal(await p.evaluate(()=>QLConsent.isAllowed('analytics')),false);
  await reject.click();assert(!await banner.isVisible());await p.reload();await p.waitForTimeout(900);assert(!await banner.isVisible());await footer.click();assert(!await p.locator('#cookie-analytics').isChecked());assert(!await p.locator('#cookie-marketing').isChecked());
  await p.locator('#cookie-analytics').check();await dialog.getByRole('button',{name:'Sačuvaj postavke'}).click();await p.reload();await p.waitForTimeout(900);await footer.click();assert(await p.locator('#cookie-analytics').isChecked());assert(!await p.locator('#cookie-marketing').isChecked());
  await dialog.locator('[data-cookie-reject]').click();assert(!await p.evaluate(()=>QLConsent.getPreferences().analytics));
  await p.locator('#cookie-preview-reset').click();assert(await banner.isVisible());await accept.click();assert(!await banner.isVisible());assert(await p.evaluate(()=>QLConsent.getPreferences().marketing));assert(!await p.evaluate(()=>QLConsent.isAllowed('marketing')));
  assert.equal(await p.evaluate(()=>localStorage.getItem('qlity-consent-v1')),null);
  for(const width of [320,390,768,1440]){
   await p.setViewportSize({width,height:width===320?568:844});
   await p.goto(preview+'&reset=1');await p.waitForTimeout(900);assert(await banner.isVisible());assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const rect=await banner.boundingBox();assert(rect.x>=0&&rect.x+rect.width<=width+1);await p.locator('#cookie-banner [data-cookie-open]').click();assert(await dialog.isVisible());
   const d=await dialog.boundingBox();assert(d.x>=0&&d.x+d.width<=width+1);await p.keyboard.press('Tab');assert(await dialog.evaluate(e=>e.contains(document.activeElement)));await p.keyboard.press('Escape');assert(!await dialog.isVisible());await reject.click();
   for(const [hash,title] of [['politika-privatnosti','Politika privatnosti'],['politika-kolacica','Politika kolačića'],['uslovi-kupovine','Uslovi kupovine']]){
    await p.locator('.site-footer__privacy a[href="#'+hash+'"]').click();await p.waitForSelector('.legal-page');assert.equal(await p.locator('.legal-page h1').innerText(),title);assert(await p.locator('.legal-placeholder').count()>0);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  }
  await c.close();
  console.log('PASS: cookie browser QA across four widths; persistence, focus, reset, legal navigation.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exit(1)});
