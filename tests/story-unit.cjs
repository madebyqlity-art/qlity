const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),crypto=require('node:crypto');
const html=fs.readFileSync('index.html','utf8'), css=fs.readFileSync('commerce.css','utf8');
const nav=['home','shop','ql-prica'].map(key=>({
 key, active:false, current:null, getAttribute(){return key;},
 classList:{toggle(_,on){nav.find(a=>a.key===key).active=on;}},
 setAttribute(_,value){this.current=value;},removeAttribute(){this.current=null;}
}));
const app={innerHTML:''};
const ctx=vm.createContext({app,document:{querySelectorAll:()=>nav,title:''},location:{hash:'#ql-prica'},window:{QL_PRIVACY_CONTENT:{has:()=>false}},byId:()=>null,pageHome:()=>'<h1>Home</h1>',pageShop:()=>'<h1>QL proizvodi</h1>'});
function block(a,b){const start=html.indexOf(a),end=html.indexOf(b,start);assert(start>=0&&end>start);return html.slice(start,end);}
vm.runInContext(block('  function pageStory()','  function confirmationItem'),ctx);
vm.runInContext(block('  var TITLES =','  function onRouteChange'),ctx);
assert.equal(ctx.parseRoute(),'ql-prica');ctx.render();
assert.equal(ctx.document.title,'QL priča | QLITY');
assert.equal(nav.find(a=>a.key==='ql-prica').current,'page');
assert.equal(nav.find(a=>a.key==='home').current,null);
assert(app.innerHTML.includes('<h1 id="ql-story-title" tabindex="-1">Novo poglavlje. U ritmu kreiranja slučajnih neslučajnosti</h1>'));
assert.equal((app.innerHTML.match(/<p(?: |>)/g)||[]).length,12);
assert(app.innerHTML.includes('Iza svakog dobrog brenda stoji dobra priča.'));
assert(app.innerHTML.includes('Tako je nastala ideja za QL proizvode.'));
assert(app.innerHTML.includes('<span class="ql-story__serendipity">Serendipity</span>'));
assert(css.includes('font-family: "Marck Script"'));
assert(fs.existsSync('fonts/MarckScript-Regular.ttf'));
assert(fs.existsSync('fonts/MarckScript-OFL.txt'));
assert(app.innerHTML.includes('Da QL Shop bude mjesto'));
assert(app.innerHTML.includes('QL Shop je mnogo više'));
assert(app.innerHTML.includes('<em>Zašto ovako nešto nemamo i kod nas?</em>'));
assert(app.innerHTML.includes('U oblikovanju ove priče važnu ulogu ima dizajnerica Amina Begovac'));
assert(app.innerHTML.includes('Do tada, ostanite radoznali. Nikad ne znate šta vas lijepo može pronaći usput.'));
assert(app.innerHTML.includes('Amna Tuzović • CEO, Qlity'));
assert(app.innerHTML.includes('src="assets/amna-tuzovic.webp" width="1364" height="2048" alt="Amna Tuzović"'));
assert.equal(crypto.createHash('sha256').update(fs.readFileSync('assets/amna-tuzovic.webp')).digest('hex'),'7c1946c22f09dbec2dbb9a7e1f437e64e4a5ff4418970babda444e6b97cc7285');
assert(html.includes('data-nav="ql-prica">QL priča</a>'));
assert(html.includes('data-nav="shop">Made by Qlity</a>'));
assert(html.includes('<a href="#shop">Made by Qlity</a>'));
assert(html.includes('<a href="#ql-prica">QL priča</a>'));
assert(css.includes('grid-template-areas: "heading" "portrait" "copy"'));
assert(!/\.ql-story__portrait\s*\{[^}]*position:\s*sticky/.test(css));
ctx.location.hash='#shop';ctx.render();assert.equal(nav.find(a=>a.key==='shop').current,'page');assert.equal(nav.find(a=>a.key==='ql-prica').current,null);
ctx.location.hash='#home';ctx.render();assert.equal(nav.find(a=>a.key==='home').current,'page');
console.log('PASS: QL priča navigation, route, tab title, story, image bytes, responsive layout and active-link state.');
