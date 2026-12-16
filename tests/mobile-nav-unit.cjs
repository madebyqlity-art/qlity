const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('commerce.css','utf8');
function element(parent){
 const attrs=new Map(),classes=new Set(),listeners=new Map();
 return {parent,attrs,classes,listeners,contains(e){return !!e&&(e===this||this.contains(e.parent));},
 setAttribute(k,v){attrs.set(k,v);},getAttribute(k){return attrs.get(k);},
 classList:{add(c){classes.add(c);},remove(c){classes.delete(c);}},
 addEventListener(k,f){listeners.set(k,f);},emit(k,e={}){listeners.get(k)?.(e);},focus(){doc.activeElement=this;}};
}
const doc=element(),header=element(doc),navToggle=element(header),navLinks=element(header),home=element(navLinks),shop=element(navLinks),outside=element(doc),cart=element(header);
navToggle.setAttribute('aria-expanded','false');home.dataset={nav:'home'};shop.dataset={nav:'shop'};
home.closest=()=>home;shop.closest=()=>shop;navLinks.querySelector=()=>home;
const mobileNav=element();mobileNav.matches=true;
let cartOpen=false,closed=0;
const ctx=vm.createContext({document:doc,header,navToggle,navLinks,mobileNav,currentRoute:'home',closeCart(){cartOpen=false;closed++;},location:{hash:''}});
const begin=html.indexOf('  function menuIsOpen()'),end=html.indexOf('  function openCart()',begin);
assert(begin>=0&&end>begin);vm.runInContext(html.slice(begin,end),ctx);
const open=()=>{navToggle.emit('click');assert(ctx.menuIsOpen());assert.equal(navToggle.getAttribute('aria-label'),'Zatvori meni');assert(header.classes.has('is-menu-open'));};
const closedMenu=()=>{assert(!ctx.menuIsOpen());assert.equal(navToggle.getAttribute('aria-label'),'Otvori meni');assert(!header.classes.has('is-menu-open'));};
cartOpen=true;open();assert(!cartOpen&&closed===1);navToggle.emit('click');closedMenu();assert.equal(doc.activeElement,navToggle);
open();doc.emit('click',{target:home});assert(ctx.menuIsOpen());navLinks.emit('click',{target:home});closedMenu();assert.equal(doc.activeElement,navToggle);
open();navLinks.emit('click',{target:shop});closedMenu();
open();doc.emit('click',{target:outside});closedMenu();
open();header.emit('focusout',{relatedTarget:home});assert(ctx.menuIsOpen());header.emit('focusout',{relatedTarget:cart});closedMenu();
open();navToggle.focus();mobileNav.matches=false;mobileNav.emit('change',{matches:false});closedMenu();assert.equal(doc.activeElement,home);
navToggle.emit('click');closedMenu();mobileNav.matches=true;mobileNav.emit('change',{matches:true});assert.equal(doc.activeElement,navToggle);
assert(html.includes('if (menuIsOpen()) { closeMenu(true); return; }'));
assert(/function openCart\(\) \{\s*closeMenu\(false\)/.test(html));
assert(/function onRouteChange\(\)[\s\S]*?closeMenu\(false\)/.test(html));
assert(css.includes('@media (max-width: 760px)')&&css.includes('.site-header.is-menu-open .nav__links'));
assert(!css.includes('--header-h: 110px'));
console.log('PASS: mobile navigation disclosure, outside click, focus dismissal, route links, cart and breakpoint transitions.');
