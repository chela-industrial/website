const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PR=[{"k": "yolcu", "s": "personenaufzuege"}, {"k": "panorama", "s": "panoramaaufzuege"}, {"k": "hydraulik", "s": "hydraulikaufzuege"}, {"k": "lasten", "s": "lastenaufzuege"}, {"k": "plattform", "s": "hubplattformen"}, {"k": "fahrzeug", "s": "autoaufzuege"}, {"k": "kleingut", "s": "kleingueteraufzuege"}, {"k": "exschutz", "s": "ex-schutz-aufzuege"}, {"k": "peraguard", "s": "peraguard"}, {"k": "heliport", "s": "heliport-aufzuege"}, {"k": "marine", "s": "marine-aufzuege"}, {"k": "autonom", "s": "autonome-aufzuege"}];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WIDE=matchMedia('(min-width:1025px)');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=p=>1-Math.pow(1-p,3);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang=document.documentElement.lang;if(!['de','en','tr'].includes(lang))lang='de';
const LOC={de:'de-DE',en:'en-GB',tr:'tr-TR'};

/* ---------- images ---------- */
$$('img[data-img]').forEach(i=>{const s=PH[i.dataset.img];if(s)i.src=s});

/* ---------- language ---------- */
function wrapWords(el){
  const txt=el.textContent.trim().split(/\s+/);let n=0;
  el.textContent='';
  txt.forEach((w,k)=>{const o=document.createElement('span');o.className='w'+(w.indexOf('\u00ad')>-1?' sh':'');const i=document.createElement('span');i.style.setProperty('--i',n++);i.textContent=w;o.appendChild(i);el.appendChild(o);if(k<txt.length-1)el.appendChild(document.createTextNode(' '))});
}
function fmtCount(el,v){const n=el.firstChild;if(!n)return;n.nodeValue=el.dataset.plain?String(Math.round(v)):Math.round(v).toLocaleString(LOC[lang])}
function applyLang(l){
  lang=l;store.set('chela-lang',l);document.documentElement.lang=l;
  $$('[data-t]').forEach(e=>{const v=T[e.dataset.t];if(!v)return;const s=v[l];if(s.indexOf('<')>-1)e.innerHTML=s;else e.textContent=s});
  $$('[data-ta]').forEach(e=>e.dataset.ta.split(';').forEach(p=>{const[a,k]=p.split(':');if(T[k])e.setAttribute(a,T[k][l])}));
  $$('.split').forEach(wrapWords);
  $$('[data-count]').forEach(e=>fmtCount(e,+e.dataset.count));
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  setMeta(cur);bfUpd();evCount();window.evpFill&&window.evpFill();relink();
}
function setMeta(p){
  const t=T['pt_'+p],d=T['pd_'+p]||T.pd_home;
  if(t)document.title=t[lang];
  const m=$('meta[name=description]');if(m&&d)m.content=d[lang];
  try{seo(p)}catch(e){}
}
/* ---------- SEO / LLM layer (mockup: shows what the real site must output server-side) ---------- */
const SITE='https://www.chela-industrial.de';
const PU={home:'',pera:'pera/',gebaeude:'pera/gebaeude/',industrie:'pera/industrie/',einsatz:'pera/einsatz/',bestand:'pera/nachruestung/',produkte:'pera/produkte/',projekte:'pera/projekte/',technik:'pera/technik/',events:'events/',ueber:'ueber-chela/',kontakt:'kontakt/',impressum:'impressum/',datenschutz:'datenschutz/'};
PR.forEach(p=>PU['pr_'+p.k]='pera/produkte/'+p.s+'/');
const LP={de:'',en:'en/',tr:'tr/'},LOCALE={de:'de_DE',en:'en_GB',tr:'tr_TR'};
const absUrl=(p,l)=>SITE+'/'+LP[l]+(PU[p]||'');
const hrefPage=h=>{const k=linkKey(h);return k?(R[k]||(AL[k]&&R[AL[k]])||null):null};
function headTag(sel,tag,attrs){let e=$(sel);if(!e){e=document.createElement(tag);document.head.appendChild(e)}Object.keys(attrs).forEach(k=>e.setAttribute(k,attrs[k]));return e}
function seo(p){
  if(!p||p==='404'){return}
  const l=lang,url=absUrl(p,l),pg=$('.pg:not([hidden])');if(!pg)return;
  const txt=e=>e?e.textContent.replace(/\u00ad/g,'').replace(/\s+/g,' ').trim():'';
  headTag('link[rel=canonical]','link',{rel:'canonical',href:url});
  $$('link[data-seo]').forEach(e=>e.remove());
  ['de','en','tr'].forEach(x=>{const e=document.createElement('link');e.rel='alternate';e.hreflang=x;e.href=absUrl(p,x);e.dataset.seo='1';document.head.appendChild(e)});
  {const e=document.createElement('link');e.rel='alternate';e.hreflang='x-default';e.href=absUrl(p,'de');e.dataset.seo='1';document.head.appendChild(e)}
  const title=document.title,desc=($('meta[name=description]')||{}).content||'';
  headTag('meta[name=robots]','meta',{name:'robots',content:(p==='impressum'||p==='datenschutz')?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1'});
  [['og:type',p==='home'?'website':'article'],['og:site_name','CHELA Industrial'],['og:title',title],['og:description',desc],['og:url',url],['og:locale',LOCALE[l]],['og:image',SITE+'/og/chela-pera-'+l+'.jpg'],['og:image:width','1200'],['og:image:height','630'],['og:image:alt',T.og_alt[l]]].forEach(([k,v])=>headTag('meta[property="'+k+'"]','meta',{property:k,content:v}));
  headTag('meta[name="twitter:card"]','meta',{name:'twitter:card',content:'summary_large_image'});
  const org=SITE+'/#org',pera=SITE+'/#pera',web=SITE+'/#website',g=[];
  g.push({'@type':'Organization','@id':org,name:'CHELA Industrial UG (haftungsbeschränkt)',alternateName:'CHELA Industrial',url:SITE+'/',email:'info@chela-industrial.de',telephone:'+49 421 56341718',description:T.ld_org[l],
    address:{'@type':'PostalAddress',streetAddress:'Erfweiler Straße 12',postalCode:'66994',addressLocality:'Dahn',addressCountry:'DE'},
    legalName:'CHELA Industrial UG (haftungsbeschränkt)',identifier:{'@type':'PropertyValue',propertyID:'Handelsregister',value:'HRB 33566, Amtsgericht Zweibrücken'},areaServed:{'@type':'Continent',name:'Europe'},knowsLanguage:['de','en','tr'],sameAs:['https://www.linkedin.com/company/chela-industrial'],
    contactPoint:{'@type':'ContactPoint',contactType:'sales',email:'info@chela-industrial.de',telephone:'+49 421 56341718',availableLanguage:['German','English','Turkish'],areaServed:'Europe'},
    hasOfferCatalog:{'@type':'OfferCatalog',name:T.pr_h0[l],itemListElement:PR.map(p=>({'@type':'Offer',itemOffered:{'@type':'Product',name:T['pn_'+p.k][l],url:absUrl('pr_'+p.k,l),brand:{'@type':'Brand',name:'PERA'},manufacturer:{'@id':pera}}}))},
    knowsAbout:['Elevators','Freight lifts','Vehicle lifts','Panoramic lifts','Lifting platforms','Hydraulic lifts','Explosion-protected lifts (ATEX)','Marine lifts','Heliport lifts','Personenaufzüge','Lastenaufzüge','Hubplattformen']});
  g.push({'@type':'Organization','@id':pera,name:'PERA Mühendislik',legalName:'PERA Mühendislik Makine San. ve Tic. Ltd. Şti.',url:'https://www.peramuhendislik.com',sameAs:['https://www.youtube.com/@peramuhendislik'],description:T.ld_pera[l],
    address:{'@type':'PostalAddress',streetAddress:'İdealtepe Mah. Keklik Sok. No:11',postalCode:'34841',addressLocality:'Maltepe, İstanbul',addressCountry:'TR'},telephone:'+90 216 417 22 65',
    makesOffer:{'@type':'Offer',seller:{'@id':org},areaServed:'Europe',itemOffered:{'@type':'Service',name:T.ld_offer[l]}}});
  g.push({'@type':'WebSite','@id':web,url:SITE+'/',name:'CHELA Industrial',inLanguage:['de','en','tr'],publisher:{'@id':org}});
  const crumbs=$$('.crumb > *',pg),bc=[];
  crumbs.forEach((c,i)=>{const hp=c.tagName==='A'?hrefPage(c.getAttribute('href')):p;bc.push({'@type':'ListItem',position:i+1,name:txt(c),item:absUrl(hp||p,l)})});
  const wpt=p==='kontakt'?'ContactPage':p==='ueber'?'AboutPage':(p==='produkte'||p==='projekte')?'CollectionPage':'WebPage';
  const wp={'@type':wpt,'@id':url+'#webpage',url,name:title,description:desc,inLanguage:l,isPartOf:{'@id':web},about:{'@id':p.indexOf('pr_')===0?url+'#product':org},dateModified:'2026-11-29',publisher:{'@id':org}};
  if(bc.length){wp.breadcrumb={'@id':url+'#bc'};g.push({'@type':'BreadcrumbList','@id':url+'#bc',itemListElement:bc})}
  g.push(wp);
  if(p.indexOf('pr_')===0){
    const pr={'@type':'Product','@id':url+'#product',name:txt($('h1',pg)),description:txt($('.ph .lede',pg)),url,category:'Elevators and lifting equipment',brand:{'@type':'Brand',name:'PERA'},manufacturer:{'@id':pera},
      additionalProperty:$$('dl.spec > div',pg).map(d=>({'@type':'PropertyValue',name:txt($('dt',d)),value:txt($('dd',d))}))};
    g.push(pr);
  }
  if(p==='ueber')g.push({'@type':'Service','@id':url+'#service','name':T.k8[l],serviceType:'Sales and sourcing partner',provider:{'@id':org},areaServed:{'@type':'Continent',name:'Europe'},description:T.k37[l],isRelatedTo:{'@id':pera}});
  const faq=$$('.faq details',pg);
  if(faq.length)g.push({'@type':'FAQPage','@id':url+'#faq',mainEntity:faq.map(d=>({'@type':'Question',name:txt($('summary',d)),acceptedAnswer:{'@type':'Answer',text:txt($('p',d))}}))});
  if(p==='produkte'||p==='projekte'){const cs=$$('.pgrid .pt',pg);g.push({'@type':'ItemList','@id':url+'#list',name:txt($('h1',pg)),numberOfItems:cs.length,itemListElement:cs.map((c,i)=>{const o={'@type':'ListItem',position:i+1,name:txt($('h3',c))};const hp=c.tagName==='A'?hrefPage(c.getAttribute('href')):null;if(hp&&PU[hp]!=null)o.url=absUrl(hp,l);return o})})}
  if(p==='produkte')g.push({'@type':'DefinedTermSet','@id':url+'#glossary',name:txt($('[data-t=pr_gl]',pg)),hasDefinedTerm:$$('.gl > div',pg).map(d=>({'@type':'DefinedTerm',name:txt($('dt',d)),description:txt($('dd',d))}))});
  let e=$('#ld');if(!e){e=document.createElement('script');e.type='application/ld+json';e.id='ld';document.head.appendChild(e)}
  e.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g});
}

/* ---------- routing ---------- */
const R={'start':'home','pera':'pera','pera-gebaeude':'gebaeude','pera-industrie':'industrie','pera-einsatz':'einsatz','pera-nachruestung':'bestand','pera-projekte':'projekte','pera-technik':'technik','events':'events','ueber':'ueber','kontakt':'kontakt','kontakt-pera':'kontakt','kontakt-chela':'kontakt','kontakt-partnerschaft':'kontakt','kontakt-projekt':'kontakt','impressum':'impressum','datenschutz':'datenschutz'};
const AL={partner:'kontakt-partnerschaft','ueber-partner':'kontakt-partnerschaft','kontakt-partner':'kontakt-partnerschaft','kontakt-katalog':'kontakt-pera',katalog:'kontakt-pera',catalog:'kontakt-pera',projekte:'pera-projekte',technik:'pera-technik',referenzen:'pera-projekte',messen:'events',veranstaltungen:'events',produkte:'pera-produkte',products:'pera-produkte',home:'start',partnership:'kontakt-partnerschaft',kfw:'pera-nachruestung',about:'ueber',leistungen:'pera',services:'pera'};
const FL=['home','pera','gebaeude','industrie','einsatz','bestand','projekte','technik','events','ueber','kontakt','impressum','datenschutz','404'];
const FLB=['EG','1','2','3','4','5','6','7','8','9','10','U','U','U'];
const NAV={home:'home',pera:'pera',gebaeude:'pera',industrie:'pera',einsatz:'pera',bestand:'pera',projekte:'pera',technik:'pera',events:'events',ueber:'ueber',kontakt:'kontakt'};
(()=>{const i=FL.indexOf('bestand')+1;const ks=['produkte',...PR.map(p=>'pr_'+p.k)];FL.splice(i,0,...ks);FLB.splice(i,0,...ks.map(()=>'P'));
 R['pera-produkte']='produkte';NAV.produkte='pera';PR.forEach(p=>{R['pera-produkte-'+p.s]='pr_'+p.k;NAV['pr_'+p.k]='pera'})})();
/* ---------- deploy: real URLs (folder per page and language), history API ---------- */
const PAGEBYURL={};Object.keys(PU).forEach(p=>PAGEBYURL[PU[p].replace(/\/$/,'')]=p);
const KEYOF={};Object.keys(R).forEach(k=>{if(!(R[k] in KEYOF))KEYOF[R[k]]=k});
function keyFromPath(pathname,search){
  let l='de',p=pathname.replace(/^\/+/,'').replace(/\/+$/,'');
  const m=p.match(/^(en|tr)(\/|$)/);if(m){l=m[1];p=p.slice(m[0].length)}
  if(!(p in PAGEBYURL))return{lang:l,page:null,key:null};
  const page=PAGEBYURL[p];let key=KEYOF[page];
  if(page==='kontakt'){const t=new URLSearchParams(search||'').get('t');if(t&&R['kontakt-'+t])key='kontakt-'+t}
  return{lang:l,page,key};
}
function routeUrl(key,l){
  const kk=R[key]?key:(AL[key]&&R[AL[key]]?AL[key]:null);if(!kk)return null;
  let u='/'+LP[l]+PU[R[kk]];if(kk!=='kontakt'&&kk.indexOf('kontakt-')===0)u+='?t='+kk.slice(8);return u;
}
function linkKey(h){
  if(!h)return null;
  if(h[0]==='#')return h.replace(/^#\/?/,'').replace(/\/$/,'').replace(/\//g,'-')||'start';
  try{const x=new URL(h,location.origin);if(x.origin!==location.origin)return null;return keyFromPath(x.pathname,x.search).key}catch(e){return null}
}
function navTo(key,l){const u=routeUrl(key,l||lang);if(!u)return;history.pushState(null,'',u);route()}
function relink(){$$('a[href^="/"]').forEach(a=>{const k=linkKey(a.getAttribute('href'));if(!k)return;const u=routeUrl(k,lang);if(u&&u!==a.getAttribute('href'))a.setAttribute('href',u)})}
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target||a.hasAttribute('download'))return;
  const h=a.getAttribute('href'),k=linkKey(h);if(!k||!(R[k]||(AL[k]&&R[AL[k]])))return;
  if(h[0]==='#'&&!hrefPage(h))return;
  e.preventDefault();navTo(k);
});
let cur=null,busy=false,first=true,queued=false;

function parse(){
  const u=keyFromPath(location.pathname,location.search);
  return{path:u.key||'404',page:u.page||'404'};
}
function route(){
  const r=parse();
  {const u=keyFromPath(location.pathname,location.search);if(u.page&&u.lang!==lang)applyLang(u.lang)}
  if(busy){queued=true;return}
  const samePage=cur===r.page;
  if(samePage){afterShow(r);return}
  const fam=x=>x==='produkte'||(x||'').indexOf('pr_')===0;
  if(first||RM||!cur||(fam(cur)&&fam(r.page))){first=false;showPage(r);return}
  busy=true;
  const doors=$('#doors'),fd=$('#fd'),a=FL.indexOf(cur),b=FL.indexOf(r.page);
  fd.className=b<a?'dn':'up';$('#fdt').textContent=FLB[b];
  doors.classList.add('on');
  requestAnimationFrame(()=>requestAnimationFrame(()=>doors.classList.add('shut')));
  setTimeout(()=>{
    showPage(r);
    setTimeout(()=>{
      doors.classList.add('opening');doors.classList.remove('shut');
      setTimeout(()=>{doors.classList.remove('on','opening');busy=false;if(queued){queued=false;route()}},360);
    },150);
  },290);
}
function showPage(r){
  teardown();
  $$('.pg').forEach(p=>p.hidden=p.dataset.page!==r.page);
  cur=r.page;
  document.body.dataset.page=r.page;
  $$('.sub a[data-sub],#mm a[data-sub]').forEach(a=>{const q=a.dataset.sub,on=q===r.page||(q==='produkte'&&(r.page||'').indexOf('pr_')===0);a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $$('.mn a[data-nav],#mm a[data-nav]').forEach(a=>{const on=a.dataset.nav===NAV[r.page];a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  setMeta(r.page);
  window.scrollTo(0,0);
  document.body.classList.remove('menu-open');$('.burger').setAttribute('aria-expanded','false');
  setup();fixHeadings(pg0());
  afterShow(r,true);mcUpdate();
}
const pg0=()=>$('.pg:not([hidden])');
function fixHeadings(pg){if(!pg)return;let prev=0;$$('h1,h2,h3,h4',pg).forEach(h=>{if(h.closest('[hidden]')&&h.closest('[hidden]')!==pg)return;let l=+h.tagName[1];h.removeAttribute('aria-level');if(prev>0&&l>prev+1){h.setAttribute('aria-level',prev+1);l=prev+1}prev=l})}
let pre=null;
document.addEventListener('click',e=>{const a=e.target.closest('a'),k=a&&linkKey(a.getAttribute('href'));pre=((k==='kontakt-pera'||k==='kontakt')&&cur&&cur!=='kontakt')?cur:null});
let briefMsg=null;
function bfParts(){const f=$('#bf');if(!f)return[];const t=f.querySelector('input[name=bf-t]:checked'),ld=$('#bf-load').value.trim(),st=$('#bf-stops').value.trim(),lo=$('#bf-loc').value.trim(),p=[];
  if(t)p.push(T['bf_ty_'+t.value][lang]);if(ld&&+ld>0)p.push((+ld).toLocaleString({de:'de-DE',tr:'tr-TR',en:'en-GB'}[lang])+' '+T.bf_kg[lang]);if(st&&+st>0)p.push(Math.round(+st)+' '+T.bf_st[lang]);if(lo)p.push(T.bf_lo[lang]+' '+lo);return p}
function bfUpd(){const f=$('#bf');if(!f)return;const p=bfParts(),o=$('#bf-sum');o.textContent=p.length?T.bf_sum[lang]+' '+p.join(' · '):T.bf_sum_e[lang];o.classList.toggle('on',p.length>0);
  bfDraw()}
function bfDraw(){const fl=$('#bf-fl');if(!fl)return;const n=clamp(Math.round(+$('#bf-stops').value)||4,2,10),ld=+$('#bf-load').value,yb=270,ch=clamp(Math.round(150/(n-1)),16,52),yt=30+ch+12,dl=yb-yt,pt=dl/(n-1),dh=Math.min(ch,pt-6),hw=clamp(250-dl,20,60);let h='';
  for(let i=0;i<n;i++){const y=(yb-pt*i).toFixed(1),yn=+y;h+='<line class="lv" x1="66" x2="196" y1="'+y+'" y2="'+y+'"/><rect class="dr" x="56.6" y="'+(yn-dh).toFixed(1)+'" width="8.8" height="'+dh.toFixed(1)+'"/><path class="lm" d="M16 '+y+'H56"/><path class="lt" d="M20 '+(yn-7).toFixed(1)+'H32L26 '+y+'Z"/><text x="2" y="'+(yn+3.4).toFixed(1)+'">'+i+'</text>'}
  fl.innerHTML=h;
  const ct=yb-ch,q=ld>0?'Q '+Math.round(ld).toLocaleString({de:'de-DE',tr:'tr-TR',en:'en-GB'}[lang])+' kg':'Q';
  const cb=$('#bf-cbg'),cw=$('#bf-cwg');
  cb.innerHTML='<path class="rp" d="M111 '+(ct-320)+'V'+ct+'"/><rect class="cbo" x="74" y="'+ct+'" width="74" height="'+ch+'"/><rect class="cbi" x="78" y="'+(ct+4)+'" width="66" height="'+(ch-8)+'"/><path class="cbf" d="M74 '+yb+'H148"/><path class="cbd" d="M148 '+(ct+4)+'V'+(yb-2)+'"/>'+(ch>=26?'<text class="ql" x="111" y="'+(ct+ch/2+3.2).toFixed(1)+'" text-anchor="middle">'+q+'</text>':'');
  cw.innerHTML='<path class="rp" d="M170 -300V34"/><rect class="cwb" x="160" y="34" width="20" height="'+hw+'"/><path class="cwl" d="M160 '+(34+hw/3).toFixed(1)+'H180M160 '+(34+hw*2/3).toFixed(1)+'H180"/>';
  cb.style.setProperty('--bfy',-dl.toFixed(1)+'px');cw.style.setProperty('--bfy',dl.toFixed(1)+'px');
  $('#bf-dm').innerHTML='<path class="dm" d="M206 '+yt+'H228M206 '+yb+'H228M222 '+yt+'V'+yb+'M219 '+(yt+3)+'l6 -6M219 '+(yb+3)+'l6 -6"/><text x="230" y="'+((yt+yb)/2+3).toFixed(1)+'">H</text>'}
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#bf'))bfUpd()});
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#bf'))bfUpd()});
document.addEventListener('submit',e=>{if(e.target.id!=='bf')return;e.preventDefault();const p=bfParts();briefMsg=p.length?T.bf_pre[lang]+' '+p.join(', ')+'.':null;navTo('kontakt')});
/* ---------- contact: one simple form, topic preset by route ---------- */
const FORM_ENDPOINT='https://formspree.io/f/xwlkqqkb';/* deploy: set to the backend URL (see Round 24 doc); empty = demo mode, nothing is sent */
const KT={'kontakt-pera':'pera','kontakt-partnerschaft':'partner','kontakt-projekt':'project','kontakt-chela':'other'};
function kontaktShow(r,fresh){
  const s=$('#kf-topic');if(!s)return;
  if(KT[r.path])s.value=KT[r.path];else if(fresh)s.value='';
  const e=$('#e-kf-topic');if(e){e.textContent='';s.removeAttribute('aria-invalid')}
}
function afterShow(r,fresh){
  if(r.page==='kontakt')kontaktShow(r,fresh);
  if(fresh)pre=null;
  if(fresh){const h=$('.pg:not([hidden]) h1');const m=$('#main');m.focus({preventScroll:true})}
}
addEventListener('popstate',route);

/* ---------- reveals, counters, scrub ---------- */
let io=null,scr=[],cio=null,raf=0;
function teardown(){
  if(io){io.disconnect();io=null}
  scr=[];
  $$('.pg [data-r],.pg .split,.pg [data-r-clip]').forEach(e=>e.classList.remove('in'));
  $$('.sheet').forEach(e=>e.classList.remove('run'));
}
function setup(){
  const pg=$('.pg:not([hidden])');if(!pg)return;
  io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const t=e.target;t.classList.add('in');t.dataset.seen='1';
      if(t.dataset.count&&!t.dataset.done){t.dataset.done='1';countUp(t)}
      if(t.hasAttribute('data-pgx')||t.hasAttribute('data-sheet'))t.classList.add('run');
      io.unobserve(t);
    }
  }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  $$('[data-r],.split:not([data-split-now]),[data-r-clip],[data-count]',pg).forEach(e=>{e.dataset.done='';io.observe(e)});
  $$('[data-pgx]',pg).forEach(e=>{
    const o=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('run',x.isIntersecting)),{threshold:.2});o.observe(e);
  });
  const now=$('[data-split-now]',pg);
  if(now){now.classList.remove('in');setTimeout(()=>now.classList.add('in'),first?350:120)}
  const cabf=$('#cabf',pg);if(cabf){heroCycle(pg);cabf.classList.remove('open');setTimeout(()=>cabf.classList.add('open'),RM?0:450)}
  initScrub(pg);
  $$('[data-count]',pg).forEach(e=>fmtCount(e,RM?+e.dataset.count:0));
  onScroll();
}
function countUp(el){
  const to=+el.dataset.count;
  if(RM){fmtCount(el,to);return}
  const t0=performance.now(),d=1500;
  (function f(n){const p=clamp((n-t0)/d);fmtCount(el,to*ease(p));if(p<1)requestAnimationFrame(f)})(t0);
}

const sc={};
let hcT=0,hcS=0,hcI=0,hcP=false;
function heroCycle(pg){
  clearTimeout(hcT);clearTimeout(hcS);
  const f=$('#cabf',pg),cab=$('#cab',pg);if(!f||!cab)return;
  const sl=$$('.sl',f),cp=$$('.cp',cab),dt=$$('.cdot',cab),fd=$('#fdv',pg),FL=['EG','1','2','3','4'];
  const show=i=>{hcI=i;sl.forEach((e,k)=>e.classList.toggle('on',k===i));cp.forEach((e,k)=>e.classList.toggle('on',k===i));dt.forEach((e,k)=>{e.classList.toggle('on',k===i);e.setAttribute('aria-current',k===i?'true':'false')});fd.textContent=FL[i]};
  const go=i=>{clearTimeout(hcS);if(RM){show(i);return}f.classList.remove('open');hcS=setTimeout(()=>{show(i);hcS=setTimeout(()=>f.classList.add('open'),70)},760)};
  const tick=()=>{
    if(pg.hidden)return;
    const r=cab.getBoundingClientRect();
    if(document.hidden||hcP||r.bottom<0||r.top>innerHeight){hcT=setTimeout(tick,1500);return}
    go((hcI+1)%5);hcT=setTimeout(tick,7600)};
  dt.forEach((b,k)=>{b.onclick=()=>{if(k===hcI)return;clearTimeout(hcT);go(k);hcT=setTimeout(tick,10000)}});
  cab.onmouseenter=()=>{hcP=true};cab.onmouseleave=()=>{hcP=false};
  show(0);
  if(!RM)hcT=setTimeout(tick,7000);
}
function initScrub(pg){
  scr=[];
  const stat=!WIDE.matches||RM;
  $$('[data-scrub]',pg).forEach(e=>e.classList.toggle('static',stat));
  const hero=$('[data-scrub=hero]',pg);
  if(hero){
    const cab=$('#cab'),tx=$('.hero-tx'),fdv=$('#fdv'),pin=$('.hero-pin',hero);
    if(stat){cab.style.transform='';tx.style.cssText=''}
    else scr.push((vh)=>{
      const r=hero.getBoundingClientRect(),p=clamp(-r.top/(r.height-vh));
      const q=ease(p);
      cab.style.transform='translate3d('+(-17*q)+'vw,'+(-2*q)+'vh,0) scale('+(1+.2*q)+')';
      tx.style.transform='translate3d(0,'+(-70*q)+'px,0)';tx.style.opacity=String(clamp(1-1.5*p));
    });
  }
  const rail=$('[data-scrub=rail]',pg);
  if(rail){
    const tr=$('#track'),bar=$('#rbi');
    if(stat){tr.style.transform='';rail.style.height='';bar.style.transform=''}
    else{
      const size=()=>{const mx=Math.max(0,tr.scrollWidth-innerWidth);rail.style.height=(mx*1.05+innerHeight)+'px';rail._mx=mx};size();
      addEventListener('resize',size);
      scr.push((vh)=>{const r=rail.getBoundingClientRect(),p=clamp(-r.top/(r.height-vh));tr.style.transform='translate3d('+(-p*rail._mx)+'px,0,0)';bar.style.transform='scaleX('+p+')'});
    }
  }
  const show=$('[data-scrub=show]',pg);
  if(show){
    const cl=$('#sclip'),im=$('img',cl);
    if(stat){cl.style.clipPath='';im.style.scale=''}
    else scr.push((vh)=>{
      const r=show.getBoundingClientRect(),p=clamp(-r.top/(r.height-vh)),q=ease(clamp(p*1.7));
      cl.style.clipPath='inset('+16*(1-q)+'vh '+12*(1-q)+'vw round '+8*(1-q)+'px)';
      im.style.scale=String(1.15-.15*q);
    });
  }
  const rt=$('[data-route]',pg);
  if(rt){
    const path=$('#rp',rt),len=path.getTotalLength(),cab=$('#rc',rt),n2=$('#n2',rt),n3=$('#n3',rt),g2=$('#g2',rt),g3=$('#g3',rt),fa=$$('.fa',rt),dn=$$('.dn',rt);
    const draw=p=>{
      const a=clamp(p/.5),b=clamp((p-.5)/.42);
      path.style.strokeDashoffset=1-a;const pt=path.getPointAtLength(a*len);
      cab.setAttribute('transform','translate('+pt.x+' '+pt.y+')');cab.style.opacity=a>.985?0:1;
      const ger=a>.97;n2.classList.toggle('f',ger);g2.classList.toggle('f',ger);
      fa.forEach((f,i)=>{f.style.strokeDashoffset=1-clamp((b-i*.06)/.5)});
      dn.forEach((d,i)=>d.classList.toggle('f',b>.25+i*.07));
      const fin=b>.9;n3.classList.toggle('f',fin);g3.classList.toggle('f',fin);
    };
    if(RM){draw(1)}else scr.push((vh)=>{const r=rt.getBoundingClientRect();draw(clamp((vh*.92-r.top)/(r.height+vh*.2)*1.3))});
  }
  legalSpy(pg);evInit(pg);
  $$('[data-cad]',pg).forEach(c=>{
    const w=$('.w1',c),s=$('.scan',c);
    const hp=$$('.hp',c);const set=p=>{w.style.clipPath='inset(0 '+(100-100*p)+'% 0 0)';s.style.left=(p*100)+'%';s.style.opacity=(p>0&&p<1)?'1':'0';hp.forEach(h=>h.classList.toggle('on',p>=1||p*100>+h.dataset.x+3))};
    if(RM){set(1)}else scr.push((vh)=>{const r=c.getBoundingClientRect();set(clamp((vh*.85-r.top)/(r.height*.85)))});
  });
}
function legalSpy(pg){
  if(!$('.lgx',pg))return;
  scr.push(()=>{const l=$$('.lgx',pg).find(e=>e.offsetParent);if(!l)return;let k=0;const ss=$$('.lg section[id]',l);ss.forEach((x,i)=>{if(x.getBoundingClientRect().top<innerHeight*.35)k=i});$$('.toc button',l).forEach((b,i)=>b.classList.toggle('on',i===k))});
}
function onScroll(){
  if(raf)return;
  raf=requestAnimationFrame(()=>{
    raf=0;const vh=innerHeight,y=scrollY;
    $('header.hd').classList.toggle('sc',y>30);
    const dh=document.documentElement.scrollHeight-vh;$('#prog').style.transform='scaleX('+(dh>0?y/dh:0)+')';
    scr.forEach(f=>f(vh));
  });
}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{initScrub($('.pg:not([hidden])'));onScroll()});
WIDE.addEventListener&&WIDE.addEventListener('change',()=>{initScrub($('.pg:not([hidden])'));onScroll()});

/* ---------- header, menu, language ---------- */
$('.burger').addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');$('.burger').setAttribute('aria-expanded',o)});
$$('#mm a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu-open');$('.burger').setAttribute('aria-expanded','false')}));
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{const l=b.dataset.lang;if(l===lang)return;const r=parse(),u=routeUrl(r.path,l);if(u)history.pushState(null,'',u);applyLang(l)}));
$$('.sb').forEach(sb=>{sb.addEventListener('mouseleave',()=>sb.classList.remove('shut'));sb.addEventListener('mouseenter',()=>sb.classList.remove('shut'));sb.addEventListener('focusin',()=>{if(!sb._g)sb.classList.remove('shut')});sb.addEventListener('click',e=>{if(e.target.closest('.sub a')){sb.classList.add('shut');const f=document.activeElement;if(f&&f.blur)f.blur()}})});
addEventListener('keydown',e=>{if(e.key==='Escape'){const sb=document.querySelector('.sb:focus-within,.sb:hover');if(sb){sb._g=1;sb.classList.add('shut');const a=sb.querySelector(':scope>a');if(a)a.focus();sb._g=0}}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open')){document.body.classList.remove('menu-open');$('.burger').focus()}});

/* ---------- projects filter ---------- */
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{
  $$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.pt').forEach(c=>{c.hidden=!(b.dataset.f==='*'||c.dataset.g===b.dataset.f)});
}));

/* ---------- forms: validation, payload, send ---------- */
const T0=Date.now();
$$('form.kf').forEach(form=>{
  const ok=$('.okm',form),er=$('.kf-err',form),btn=$('button[type=submit]',form);
  form.addEventListener('input',()=>{ok.hidden=true;er.hidden=true});
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    let good=true,first=null;
    const bad=(el,key,isBad)=>{const p=$('.err',el.closest('.fld'));el.setAttribute('aria-invalid',isBad);p.textContent=isBad?T[key][lang]:'';if(isBad){good=false;if(!first)first=el}};
    bad($('[name=topic]',form),'e_topic',!$('[name=topic]',form).value);
    $$('[name=first_name],[name=last_name]',form).forEach(el=>bad(el,'e_name',!el.value.trim()));
    {const m=$('[name=email]',form);bad(m,'e_mail',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim()))}
    if(!good){first.focus();return}
    const d={};new FormData(form).forEach((v,k)=>{if(typeof v==='string'&&v.trim()!=='')d[k]=v.trim()});
    d.lang=lang;d.page=location.pathname+location.search;d.source=document.referrer||'';d.elapsed_s=Math.round((Date.now()-T0)/1000);
    ok.hidden=true;er.hidden=true;btn.disabled=true;btn.textContent=T.kf_busy[lang];
    try{
      if(d.website){/* honeypot filled: pretend success, send nothing */}
      else if(FORM_ENDPOINT){const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw new Error(r.status)}
      form.reset();$$('[aria-invalid]',form).forEach(x=>x.removeAttribute('aria-invalid'));
      ok.hidden=false;ok.setAttribute('tabindex','-1');ok.focus();
    }catch(x){er.hidden=false;er.setAttribute('tabindex','-1');er.focus()}
    btn.disabled=false;btn.textContent=T[btn.dataset.t][lang];
  });
});

/* ---------- sticky mobile enquiry bar ---------- */
const mc=$('#mcta');
function mcUpdate(){if(!mc)return;const hide=['kontakt','impressum','datenschutz','404'].includes(cur)||document.body.classList.contains('menu-open')||!$('#ck').hidden;mc.classList.toggle('on',!hide&&scrollY>520)}
addEventListener('scroll',mcUpdate,{passive:true});
/* ---------- consent ---------- */
const ck=$('#ck');
const CLARITY_ID='zdpixja2eg';
function loadClarity(){if(window.__clarityLoaded)return;window.__clarityLoaded=true;(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script',CLARITY_ID);window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'})}
function consent(v){const prev=store.get('chela-consent');store.set('chela-consent',v);ck.hidden=true;mcUpdate();
  if(v==='granted')loadClarity();else if(prev==='granted'){try{window.clarity&&window.clarity('consent',false)}catch(e){}location.reload();return}
  document.dispatchEvent(new CustomEvent('chela:consent',{detail:{analytics:v==='granted'}}))}
if(store.get('chela-consent')==='granted')loadClarity();
if(!store.get('chela-consent'))setTimeout(()=>ck.hidden=false,1400);
$('#ck-y').addEventListener('click',()=>consent('granted'));$('#ck-n').addEventListener('click',()=>consent('denied'));
$$('.ckre').forEach(b=>b.addEventListener('click',()=>{ck.hidden=false;$('#ck-y').focus()}));

document.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(!b)return;const el=document.getElementById(b.dataset.sc);if(el)el.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
(function(){
  function pick(tab,focus){
    const g=tab.closest('[data-tabs]');if(!g)return;
    $$('[role=tab]',g).forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;const p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on});
    if(focus)tab.focus();
    tab.scrollIntoView({block:'nearest',inline:'center',behavior:RM?'auto':'smooth'});
  }
  document.addEventListener('click',e=>{const t=e.target.closest('[data-tabs] [role=tab]');if(t)pick(t,false)});
  document.addEventListener('keydown',e=>{
    const t=e.target.closest&&e.target.closest('[data-tabs] [role=tab]');if(!t)return;
    const l=$$('[role=tab]',t.closest('[data-tabs]'));let i=l.indexOf(t);
    if(e.key==='ArrowRight'||e.key==='ArrowDown')i=(i+1)%l.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')i=(i-1+l.length)%l.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=l.length-1;else return;
    e.preventDefault();pick(l[i],true);
  });
})();
$('.skip').addEventListener('click',e=>{e.preventDefault();$('#main').focus()});
/* ---------- start ---------- */
applyLang(lang);
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{route();document.documentElement.classList.add('chela-on')});
setTimeout(()=>{if(!cur)route();document.documentElement.classList.add('chela-on')},1500);

/* ---------- Round 11: gallery filmstrip + video facade ---------- */
(function(){
  document.addEventListener('click',e=>{
    const b=e.target.closest('.gl-b');
    if(b){const w=b.closest('[data-gal]'),s=$('.gstrip',w),f=s.querySelector('figure');const st=f.getBoundingClientRect().width+14;s.scrollBy({left:(+b.dataset.d)*Math.max(st,s.clientWidth*.6),behavior:RM?'auto':'smooth'});return}
    const a=e.target.closest('.vd-a[data-vid]');
    /* Plays inline on the CHELA page (youtube-nocookie, loaded only after this click; fullscreen stays on the page).
       If the host's content policy blocks the embed (e.g. a preview sandbox), the link opens YouTube instead. */
    /* inline embed only on a real top-level http(s) page; in a preview frame or from a local file YouTube refuses the embed, so the plain link (new tab) is used */
    let top=false;try{top=window.top===window.self&&/^https?:$/.test(location.protocol)}catch(x){}
    if(a&&top&&!a.classList.contains('on')){
      e.preventDefault();
      const keep=a.innerHTML,href=a.getAttribute('href');
      const f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.vid+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
      f.title=(a.closest('.vd').querySelector('b')||{}).textContent||'Video';
      const bad=v=>{if(/youtube/.test(v.blockedURI||'')){document.removeEventListener('securitypolicyviolation',bad);a.classList.remove('on');a.innerHTML=keep;a.setAttribute('href',href);window.open(href,'_blank','noopener')}};
      document.addEventListener('securitypolicyviolation',bad);
      a.classList.add('on');a.removeAttribute('href');a.replaceChildren(f);f.focus();
    }
  });
  function upd(s){
    const w=s.closest('[data-gal]'),n=$('.gl-n',w);if(!n)return;
    const fs=[...s.querySelectorAll('figure')];let k=0,m=1e9;
    fs.forEach((f,i)=>{const d=Math.abs(f.offsetLeft-s.scrollLeft-s.offsetLeft);if(d<m){m=d;k=i}});
    if(s.scrollLeft+s.clientWidth>=s.scrollWidth-4)k=fs.length-1;
    n.textContent=(k+1)+' / '+fs.length;
  }
  document.addEventListener('scroll',e=>{const s=e.target;if(s&&s.classList&&s.classList.contains('gstrip'))upd(s)},true);
})();

/* ---------- Round 12: hero video loop ---------- */
(function(){
  const v=$('.hv-v'),btn=$('#hvb');if(!v||!btn)return;
  const hero=v.closest('.hero'),nc=navigator.connection||{};
  v.muted=true;v.defaultMuted=true;
  const lite=RM||nc.saveData||/(^|-)2g|3g/.test(nc.effectiveType||'');
  if(lite){btn.hidden=true;return}                       // poster only: reduced motion, data saver, slow network
  let paused=false,seen=false,loaded=false;
  try{paused=sessionStorage.getItem('chela-hv')==='0'}catch(e){}
  const sync=()=>{btn.setAttribute('aria-pressed',paused);const k=paused?'hv_play':'hv_pause';btn.dataset.ta='aria-label:'+k;if(T[k])btn.setAttribute('aria-label',T[k][lang])};
  const load=()=>{if(loaded)return;loaded=true;[['w','video/webm; codecs="vp9"'],['m','video/mp4']].forEach(([k,t])=>{const s=document.createElement('source');s.src=v.dataset[k];s.type=t;v.appendChild(s)});v.load()};
  const play=()=>{if(paused||!seen||document.hidden)return;load();const p=v.play();if(p&&p.catch)p.catch(()=>{})};
  const stop=()=>{if(loaded)v.pause()};
  v.addEventListener('playing',()=>hero.classList.add('vplay'));
  v.addEventListener('error',()=>hero.classList.remove('vplay'),true);
  new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;seen?play():stop()}),{threshold:.15}).observe(hero);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():play());
  btn.addEventListener('click',()=>{paused=!paused;try{sessionStorage.setItem('chela-hv',paused?'0':'1')}catch(e){}sync();paused?stop():play()});
  sync();
})();


/* ---------- Round 27: framed film on Über CHELA ---------- */
(function(){
  $$('.fv').forEach(fv=>{
    const v=$('.fv-v',fv),btn=$('.fv-btn',fv);if(!v||!btn)return;
    const nc=navigator.connection||{};v.muted=true;v.defaultMuted=true;
    if(RM||nc.saveData||/(^|-)2g|3g/.test(nc.effectiveType||'')){btn.hidden=true;return}
    let paused=false,seen=false,loaded=false;
    try{paused=sessionStorage.getItem('chela-fv')==='0'}catch(e){}
    const sync=()=>{btn.setAttribute('aria-pressed',paused);const k=paused?'hv_play':'hv_pause';btn.dataset.ta='aria-label:'+k;if(T[k])btn.setAttribute('aria-label',T[k][lang])};
    const load=()=>{if(loaded)return;loaded=true;[['w','video/webm; codecs="vp9"'],['m','video/mp4']].forEach(([k,t])=>{const s=document.createElement('source');s.src=v.dataset[k];s.type=t;v.appendChild(s)});v.load()};
    const play=()=>{if(paused||!seen||document.hidden)return;load();const p=v.play();if(p&&p.catch)p.catch(()=>{})};
    const stop=()=>{if(loaded)v.pause()};
    v.addEventListener('playing',()=>fv.classList.add('vplay'));
    v.addEventListener('error',()=>fv.classList.remove('vplay'),true);
    new IntersectionObserver(es=>es.forEach(e=>{seen=e.isIntersecting;seen?play():stop()}),{threshold:.2}).observe(fv);
    document.addEventListener('visibilitychange',()=>document.hidden?stop():play());
    btn.addEventListener('click',()=>{paused=!paused;try{sessionStorage.setItem('chela-fv',paused?'0':'1')}catch(e){}sync();paused?stop():play()});
    sync();
  });
})();

/* ---------- Events timeline ---------- */
function evCount(){
  const e=$('#evd');if(!e||!T.ev_in)return;
  const d=Math.max(0,Math.ceil((new Date(e.dataset.date+'T00:00:00')-new Date())/864e5));
  e.textContent=T.ev_in[lang].replace('{n}',d);
}
function evInit(pg){
  const tl=$('#tl',pg);if(!tl)return;
  evCount();
  const rows=$$('.ev-row',tl),car=$('#tlcar',tl),cl=$('#tlcl',tl);
  let act=null;
  const upd=()=>{
    const r=tl.getBoundingClientRect(),H=r.height,mid=innerHeight*.5;
    const nodes=rows.map(w=>{const n=$('.ev-node',w).getBoundingClientRect();return n.top+n.height/2-r.top});
    const y=Math.max(nodes[0],Math.min(nodes[nodes.length-1]+60,mid-r.top));
    car.style.transform='translate3d(0,'+y+'px,0)';tl.style.setProperty('--p',String(Math.max(0,Math.min(1,y/H))));
    let k=0,b=1e9;nodes.forEach((v,i)=>{const d=Math.abs(v-y);if(d<b){b=d;k=i}});
    if(act!==k){act=k;rows.forEach((w,i)=>w.classList.toggle('act',i===k));const w=rows[k];cl.textContent=T['ev'+w.dataset.ev+'_m'][lang];car.classList.toggle('dn',!w.classList.contains('up'))}
    else cl.textContent=T['ev'+rows[k].dataset.ev+'_m'][lang];
  };
  scr.push(upd);upd();
  if(tl.dataset.bound)return;
  tl.dataset.bound='1';
  const hov=matchMedia('(hover:hover) and (pointer:fine)');
  const set=(ev,on)=>{ev.classList.toggle('open',on);ev.closest('.ev-row').classList.toggle('open',on);$('.ev-b',ev).setAttribute('aria-expanded',on?'true':'false')};
  const closeAll=(except,pinToo)=>$$('.ev',tl).forEach(e=>{if(e!==except&&(pinToo||!e.classList.contains('pin'))){e.classList.remove('pin');set(e,false)}});
  $$('.ev',tl).forEach(ev=>{
    let t=0;
    ev.addEventListener('mouseenter',()=>{if(!hov.matches)return;clearTimeout(t);closeAll(ev,false);set(ev,true)});
    ev.addEventListener('mouseleave',()=>{if(!hov.matches)return;clearTimeout(t);t=setTimeout(()=>{if(!ev.classList.contains('pin'))set(ev,false)},140)});
    $('.ev-b',ev).addEventListener('click',()=>{
      const pinned=ev.classList.contains('pin');
      if(pinned){ev.classList.remove('pin');set(ev,false)}
      else{closeAll(ev,true);ev.classList.add('pin');set(ev,true)}
    });
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll(null,true)});
  document.addEventListener('click',e=>{if(!e.target.closest('.ev'))closeAll(null,true)});
}

/* ---------- Round 19: next-event popup ---------- */
(function(){
  const box=$('#evpop'),tab=$('#evtab');if(!box||!tab)return;
  let list=[];try{list=JSON.parse(box.dataset.ev)}catch(e){}
  const KEY='chela-evp',DAYS=30*864e5,xb=$('#evp-x');
  const pick=()=>{const t=new Date();t.setHours(0,0,0,0);return list.filter(x=>new Date(x.e+'T23:59:59')>=t).sort((a,b)=>a.s<b.s?-1:1)[0]||null};
  const stamp=()=>{const v=+store.get(KEY);return v>0?v:0};
  let isOpen=false,ev=null;
  const fill=window.evpFill=()=>{
    ev=pick();if(!ev)return;
    const g=k=>(T[k]||{})[lang]||'';
    $('#evp-n').textContent=ev.n;
    $('#evp-d').textContent=g('ev'+ev.i+'_d')+' '+g('ev'+ev.i+'_m')+' · '+g('ev'+ev.i+'_p');
    $('#evp-t').textContent=g('ev'+ev.i+'_t');
    const d=Math.ceil((new Date(ev.s+'T00:00:00')-new Date())/864e5);
    $('#evp-c').textContent=d>0?g('ev_in').replace('{n}',d):g('evp_now');
  };
  const onEvents=()=>cur==='events';
  const syncTab=()=>{tab.hidden=isOpen||!stamp()||!pick()||onEvents()};
  const open=auto=>{
    if(isOpen||!pick())return;fill();isOpen=true;box.hidden=false;tab.hidden=true;
    requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.add('in')));
    if(!auto)setTimeout(()=>xb.focus(),50);
  };
  const close=()=>{
    if(!isOpen)return;isOpen=false;box.classList.remove('in');
    setTimeout(()=>{if(!isOpen)box.hidden=true},RM?0:450);syncTab();
  };
  const homeNow=()=>cur==='home'||cur==='start';
  const pastHero=()=>{const h=$('#pg-home .hero');if(!h)return false;const r=h.getBoundingClientRect();return r.height>0&&r.bottom<innerHeight*.4};
  const auto=()=>{
    syncTab();
    if(isOpen||!pick()||!homeNow()||!ck.hidden)return;
    if(Date.now()-stamp()<DAYS)return;
    if(!pastHero())return;
    store.set(KEY,String(Date.now()));open(true);
  };
  xb.addEventListener('click',close);
  tab.addEventListener('click',()=>open(false));
  box.addEventListener('click',e=>{if(e.target.closest('.evp-a'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen&&box.contains(document.activeElement)){close();tab.hidden||tab.focus()}});
  addEventListener('scroll',auto,{passive:true});
  addEventListener('popstate',()=>setTimeout(auto,1700));
  document.addEventListener('chela:consent',()=>setTimeout(auto,600));
  fill();setTimeout(auto,1600);
})();

/* ---------- Round 28: animated 3D sheets (pure function of time; transforms only) ---------- */
(function(){
  const E=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  $$('[data-s3d]').forEach(f=>{
    const D=+f.dataset.dur,P=+f.dataset.poster;
    const tr=$$('[data-k]',f).map(e=>({e,k:JSON.parse(e.dataset.k)})),ev=$$('[data-on]',f).map(e=>({e,iv:JSON.parse(e.dataset.on)}));
    const btn=$('.s3p',f),rg=$('.s3r',f);
    let t=RM?P:0,run=false,vis=false,paused=false,raf=0,last=0;
    function draw(){
      for(const {e,k} of tr){
        let i=0;while(i<k.length-2&&t>=k[i+1][0])i++;
        const a=k[i],b=k[i+1],w=b[0]>a[0]?Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]))):1,u=a[4]?w:E(w);
        e.setAttribute('transform','translate('+(a[1]+(b[1]-a[1])*u).toFixed(2)+' '+(a[2]+(b[2]-a[2])*u).toFixed(2)+')');
        if(a.length>3)e.style.opacity=(a[3]+(b[3]-a[3])*u).toFixed(3);
      }
      for(const {e,iv} of ev)e.classList.toggle('on',iv.some(r=>t>=r[0]&&t<r[1]));
      rg.value=Math.round(t/D*1000);
    }
    function frame(n){
      if(!run)return;
      t=(t+Math.min(.1,(n-last)/1000))%D;last=n;draw();raf=requestAnimationFrame(frame);
    }
    function set(on){
      if(on===run)return;run=on;f.classList.toggle('playing',on);btn.setAttribute('aria-pressed',on?'true':'false');
      cancelAnimationFrame(raf);if(on){last=performance.now();raf=requestAnimationFrame(frame)}
    }
    const sync=()=>set(vis&&!paused&&!document.hidden);
    btn.addEventListener('click',()=>{paused=run;if(!run&&!vis)vis=true;set(!run)});
    rg.addEventListener('input',()=>{paused=true;set(false);t=rg.value/1000*D;draw()});
    new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(!RM||!paused)sync();if(RM&&!run&&vis===false)sync()},{threshold:.35}).observe(f);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)set(false);else sync()});
    if(RM)paused=true;
    draw();
  });
})();
