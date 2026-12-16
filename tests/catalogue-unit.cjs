const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const config=fs.readFileSync('commerce-config.js','utf8');
const css=fs.readFileSync('commerce.css','utf8');
const ctx=vm.createContext({window:{},console});
vm.runInContext(config,ctx);
function block(start,end){const a=html.indexOf(start),b=html.indexOf(end,a);assert(a>=0&&b>a);return html.slice(a,b)}
vm.runInContext(block('  window.QL_THEME = {','})();'),ctx);
vm.runInContext(block('  var CALENDAR_SHARED_STORY =','  var reduceMotion ='),ctx);
vm.runInContext(block('  function money(value)','  function priceTemporary'),ctx);
vm.runInContext(block('  function picker(value,key,label)','  }\n',)+'  }',ctx);
vm.runInContext("var LANGUAGES={bs:'Bosanski',hr:'Hrvatski'}, selectedLanguage='bs', productQuantity=1;",ctx);
vm.runInContext(block('  var accOpen =','  function field(o)'),ctx);
const category='Dva različita karaktera. Jedna zajednička priča. Koji će biti tvoj saputnik kroz godinu?';
const shop=vm.runInContext("window.QL_THEME.shop({PRODUCTS,productCard})",ctx);
assert(shop.includes('Kalendari 2027</h1><p class="shop-description">'+category));
assert.equal((shop.match(/Zaviri unutra/g)||[]).length,2);
assert.equal((shop.match(/Bosanski i Hrvatski jezik/g)||[]).length,2);
assert.equal((shop.match(/>45 KM</g)||[]).length,2);
assert(/\.card__language\{[^}]*14px/.test(css));
assert(html.includes('data-nav="home">Home</a>'));
for(const id of ['kalendar-wanderlust','kalendar-serenity']){
 const p=vm.runInContext('byId('+JSON.stringify(id)+')',ctx);
 const page=vm.runInContext('pageProduct(byId('+JSON.stringify(id)+'))',ctx);
 assert.equal(p.price,45);assert.equal(p.story.length,3);
 assert(!page.includes(category));
 assert(page.indexOf(p.intro)>page.indexOf('365 dana u dobrom društvu.'));
 assert(page.indexOf(p.intro)<page.indexOf('pd-story__divider'));
 assert(page.indexOf(p.story[0])>page.indexOf('pd-story__divider'));
 for(const value of ['220 x 148 mm','300g papir, kunsdruck matt','kolor 4/4','Za pravna lica omogućeno je i žiralno plaćanje','QL\u00A0kalendar','42,75 KM / komad (5% popusta)','40,50 KM / komad (10% popusta)','38,25 KM / komad (15% popusta)','kontaktiraj nas za posebnu ponudu.','Sve cijene uključuju PDV. Dostava se obračunava posebno.'])assert(page.includes(value),id+': '+value);
 assert(page.includes('class="price pd-price">45 KM</p>'));
 assert(page.includes('45 KM</p><p class="price-note pd-price-note">PDV uključen + poštarina</p>'));
}
console.log('PASS: catalogue and both detail templates, approved prices, stories, specifications, business discounts and payment copy.');
