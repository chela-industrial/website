const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PR=[{"k": "yolcu", "s": "personenaufzuege"}, {"k": "panorama", "s": "panoramaaufzuege"}, {"k": "hydraulik", "s": "hydraulikaufzuege"}, {"k": "lasten", "s": "lastenaufzuege"}, {"k": "fahrzeug", "s": "autoaufzuege"}, {"k": "kleingut", "s": "kleingueteraufzuege"}, {"k": "exschutz", "s": "ex-schutz-aufzuege"}, {"k": "peraguard", "s": "peraguard"}, {"k": "heliport", "s": "heliport-aufzuege"}, {"k": "marine", "s": "marine-aufzuege"}, {"k": "autonom", "s": "autonome-aufzuege"}];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const WIDE=matchMedia('(min-width:1025px)');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=p=>1-Math.pow(1-p,3);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const lang=document.documentElement.lang||'de';
const LOC={de:'de-DE',en:'en-GB',tr:'tr-TR'};

/* ---------- language ---------- */
function wrapWords(el){
  const txt=el.textContent.trim().split(/\s+/);let n=0;
  el.textContent='';
  txt.forEach((w,k)=>{const o=document.createElement('span');o.className='w'+(w.indexOf('\u00ad')>-1?' sh':'');const i=document.createElement('span');i.style.setProperty('--i',n++);i.textContent=w;o.appendChild(i);el.appendChild(o);if(k<txt.length-1)el.appendChild(document.createTextNode(' '))});
}
function fmtCount(el,v){const n=el.firstChild;if(!n)return;n.nodeValue=el.dataset.plain?String(Math.round(v)):Math.round(v).toLocaleString(LOC[lang])}
function initPage(){
  $$('.split').forEach(wrapWords);
  $$('[data-count]').forEach(e=>fmtCount(e,+e.dataset.count));
  bfUpd();evCount();window.evpFill&&window.evpFill();
}
let cur=document.body.dataset.page,first=true;
const pg0=()=>$('.pg:not([hidden])');
function fixHeadings(pg){if(!pg)return;let prev=0;$$('h1,h2,h3,h4',pg).forEach(h=>{if(h.closest('[hidden]')&&h.closest('[hidden]')!==pg)return;let l=+h.tagName[1];h.removeAttribute('aria-level');if(prev>0&&l>prev+1){h.setAttribute('aria-level',prev+1);l=prev+1}prev=l})}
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
document.addEventListener('submit',e=>{if(e.target.id!=='bf')return;e.preventDefault();const p=bfParts();const msg=p.length?T.bf_pre[lang]+' '+p.join(', ')+'.':'';try{sessionStorage.setItem('chela-brief',msg)}catch(x){}location.href=document.body.dataset.kontakt+'#projekt'});
/* ---------- contact: one simple form, topic preset by #hash (/kontakt/#pera, #partnerschaft, #projekt, #chela) ---------- */
const FORM_ENDPOINT="https://formspree.io/f/xwlkqqkb";
const KT={pera:'pera',partnerschaft:'partner',projekt:'project',chela:'other'};
function kontaktShow(){
  const s=$('#kf-topic');if(!s)return;
  const h=location.hash.replace('#','');if(KT[h])s.value=KT[h];
  const m=$('#kf-msg');let b='';try{b=sessionStorage.getItem('chela-brief')||'';sessionStorage.removeItem('chela-brief')}catch(e){}
  if(m&&b&&!m.value)m.value=b;
}
addEventListener('hashchange',()=>{if(cur==='kontakt')kontaktShow()});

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
addEventListener('resize',()=>{initScrub(pg0());onScroll()});
WIDE.addEventListener&&WIDE.addEventListener('change',()=>{initScrub($('.pg:not([hidden])'));onScroll()});

/* ---------- header, menu, language ---------- */
$('.burger').addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');$('.burger').setAttribute('aria-expanded',o)});
$$('#mm a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu-open');$('.burger').setAttribute('aria-expanded','false')}));
$$('.sb').forEach(sb=>{sb.addEventListener('mouseleave',()=>sb.classList.remove('shut'));sb.addEventListener('mouseenter',()=>sb.classList.remove('shut'));sb.addEventListener('focusin',()=>{if(!sb._g)sb.classList.remove('shut')});sb.addEventListener('click',e=>{if(e.target.closest('.sub a')){sb.classList.add('shut');const f=document.activeElement;if(f&&f.blur)f.blur()}})});
addEventListener('keydown',e=>{if(e.key==='Escape'){const sb=document.querySelector('.sb:focus-within,.sb:hover');if(sb){sb._g=1;sb.classList.add('shut');const a=sb.querySelector(':scope>a');if(a)a.focus();sb._g=0}}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open')){document.body.classList.remove('menu-open');$('.burger').setAttribute('aria-expanded','false');$('.burger').focus()}});

/* ---------- projects filter ---------- */
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{
  $$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.pt').forEach(c=>{c.hidden=!(b.dataset.f==='*'||c.dataset.g===b.dataset.f)});
}));

/* ---------- reference list (Projekte) ---------- */
(function(){
  const dn=document.getElementById('rf-data');if(!dn)return;
  const D=JSON.parse(dn.textContent),L=D.l,li=({de:0,en:1,tr:2})[document.documentElement.lang]||0;
  const G={hpl:'P',epl:'P',hfl:'L',efl:'L',hfc:'L',hfp:'L',car:'A',svc:'K',hpp:'F',dis:'F',heli:'S',str:'S'};
  const lc=({de:'de-DE',en:'en-GB',tr:'tr-TR'})[document.documentElement.lang]||'de-DE';
  const nf=(v,d)=>v.toLocaleString(lc,{minimumFractionDigits:d,maximumFractionDigits:d});
  const tb=$('#rf-b'),q=$('#rf-q'),sy=$('#rf-y'),st=$('#rf-t'),ss=$('#rf-s'),nE=$('#rf-n'),mb=$('#rf-m'),xb=$('#rf-x');
  const PAGE=20;let shown=PAGE;
  const name=r=>r[1]||L.w[r[3]==='res'?'priv':'anon'][li];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  const sum=r=>{const c={};r[4].forEach(u=>{c[u[0]]=(c[u[0]]||0)+u[5]});return Object.keys(c).map(k=>(c[k]>1?c[k]+' × ':'')+L.t[k][li]).join(', ')};
  const spec=u=>{const p=[u[1]+' '+L.w.st[li],nf(u[2],0)+' kg'];if(u[3])p.push(nf(u[3]/1000,u[3]%100?2:(u[3]%1000?1:0))+' m');if(u[4])p.push(nf(u[4],2)+' m/s');
    const f=(u[6]||'').split('').filter(Boolean).map(k=>L.f[k][li]);return (u[5]>1?u[5]+' × ':'')+L.t[u[0]][li]+(f.length?' ('+f.join(', ')+')':'')+': '+p.join(' · ')};
  const R=D.r.map((r,i)=>({r,i,g:new Set(r[4].map(u=>G[u[0]])),n:r[4].reduce((a,u)=>a+u[5],0),k:(name(r)+' '+L.c[r[2]][li]).toLocaleLowerCase(lc)}));
  function list(){
    const qq=q.value.trim().toLocaleLowerCase(lc),y=sy.value,t=st.value,s=ss.value;
    return R.filter(o=>(!qq||o.k.includes(qq))&&(!y||o.r[0]==y)&&(!t||o.g.has(t))&&(!s||o.r[3]===s));
  }
  function draw(){
    const a=list(),h=[];
    a.slice(0,shown).forEach(o=>{const r=o.r;
      h.push('<tr class="rf-r" tabindex="0" aria-expanded="false" data-i="'+o.i+'"><td>'+r[0]+'</td><td>'+esc(name(r))+'</td><td>'+esc(L.c[r[2]][li])+'</td><td>'+esc(L.s[r[3]][li])+'</td><td>'+esc(sum(r))+'</td></tr>'+
        '<tr class="rf-d" hidden><td colspan="5"><ul>'+r[4].map(u=>'<li>'+esc(spec(u))+'</li>').join('')+'</ul></td></tr>')});
    tb.innerHTML=h.join('')||'<tr><td colspan="5" class="rf-0">'+esc(L.w.none[li])+'</td></tr>';
    nE.textContent=L.w.n[li].replace('{n}',a.length).replace('{t}',R.length);
    mb.hidden=a.length<=shown;
    xb.hidden=!(q.value||sy.value||st.value||ss.value);
    $$('.rf-bar').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rt===st.value));
    $$('.rf-yb').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ry===sy.value));
  }
  const reset=()=>{shown=PAGE;draw()};
  [q,sy,st,ss].forEach(e=>e.addEventListener(e===q?'input':'change',reset));
  mb.addEventListener('click',()=>{shown+=PAGE;draw()});
  xb.addEventListener('click',()=>{q.value='';sy.value='';st.value='';ss.value='';reset()});
  const tog=tr=>{const d=tr.nextElementSibling;if(!d||!d.classList.contains('rf-d'))return;d.hidden=!d.hidden;tr.setAttribute('aria-expanded',!d.hidden)};
  tb.addEventListener('click',e=>{const tr=e.target.closest('.rf-r');if(tr)tog(tr)});
  tb.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('rf-r')){e.preventDefault();tog(e.target)}});
  const go=()=>{const el=$('#referenzliste');if(el)el.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
  $$('.rf-bar').forEach(b=>b.addEventListener('click',()=>{st.value=st.value===b.dataset.rt?'':b.dataset.rt;reset();go()}));
  $$('.rf-yb').forEach(b=>b.addEventListener('click',()=>{sy.value=sy.value===b.dataset.ry?'':b.dataset.ry;reset();go()}));
  draw();
})();

/* ---------- forms: validation, payload, send ---------- */
const T0=Date.now();
$$('form.kf').forEach(form=>{
  const ok=$('.okm',form),er=$('.kf-err',form),btn=$('button[type=submit]',form);
  form.addEventListener('input',()=>{ok.hidden=true;er.hidden=true});
  const pc=$('[name=pera_contact]',form),pdw=$('#kf-pdw',form);if(pc&&pdw){pc.addEventListener('change',()=>{pdw.hidden=pc.value!=='yes'});form.addEventListener('reset',()=>{pdw.hidden=true})}
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    let good=true,first=null;
    const bad=(el,key,isBad)=>{const p=$('.err',el.closest('.fld'));el.setAttribute('aria-invalid',isBad);p.textContent=isBad?T[key][lang]:'';if(isBad){good=false;if(!first)first=el}};
    bad($('[name=topic]',form),'e_topic',!$('[name=topic]',form).value);
    $$('[name=first_name],[name=last_name]',form).forEach(el=>bad(el,'e_name',!el.value.trim()));
    {const m=$('[name=email]',form);bad(m,'e_mail',!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim()))}
    if(!good){first.focus();return}
    const d={};new FormData(form).forEach((v,k)=>{if(typeof v==='string'&&v.trim()!=='')d[k]=v.trim()});
    d.lang=lang;d.page=location.hash||'#start';d.path=location.pathname;d.source=document.referrer||'';{const q=new URLSearchParams(location.search).get('src');if(q)d.src=q.slice(0,60)}if(d.pera_contact!=='yes')delete d.pera_contact_detail;d.elapsed_s=Math.round((Date.now()-T0)/1000);
    ok.hidden=true;er.hidden=true;btn.disabled=true;btn.textContent=T.kf_busy[lang];
    try{
      if(d.website||d.elapsed_s<3){/* honeypot filled or too fast: pretend success, send nothing */}
      else if(FORM_ENDPOINT){const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw new Error(r.status)}
      form.reset();$$('[aria-invalid]',form).forEach(x=>x.removeAttribute('aria-invalid'));
      if(!(d.website||d.elapsed_s<3)&&window.chelaEvent)chelaEvent('anfrage_gesendet','anfrage_thema',d.topic);
      ok.hidden=false;ok.setAttribute('tabindex','-1');ok.focus();
    }catch(x){er.hidden=false;er.setAttribute('tabindex','-1');er.focus()}
    btn.disabled=false;btn.textContent=T[btn.dataset.t][lang];
  });
});

/* ---------- sticky mobile enquiry bar ---------- */
const mc=$('#mcta');
function mcUpdate(){if(!mc)return;const hide=['kontakt','impressum','datenschutz','404'].includes(cur)||document.body.classList.contains('menu-open')||!$('#ck').hidden;mc.classList.toggle('on',!hide&&scrollY>520)}
addEventListener('scroll',mcUpdate,{passive:true});
/* ---------- consent: nothing is requested from clarity.ms before "Accept" ---------- */
const ck=$('#ck'),CK='chela-consent',CLID="zdpixja2eg";
const okv=()=>{const v=store.get(CK);return v==='granted'||v==='yes'};
function loadClarity(){
  if(window.__clarityLoaded)return;window.__clarityLoaded=true;
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script',CLID);
  window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
  try{window.clarity('set','sprache',document.documentElement.lang||'de')}catch(e){}
}
function consent(yes){
  const was=okv();store.set(CK,yes?'granted':'denied');ck.hidden=true;mcUpdate();
  if(yes)loadClarity();
  else if(was){try{if(window.clarity)window.clarity('consent',false)}catch(e){}location.reload();return}
  document.dispatchEvent(new CustomEvent('chela:consent',{detail:{analytics:yes}}));
}
if(okv())loadClarity();else if(!store.get(CK))setTimeout(()=>ck.hidden=false,1400);
$('#ck-y').addEventListener('click',()=>consent(true));$('#ck-n').addEventListener('click',()=>consent(false));
$$('.ckre').forEach(b=>b.addEventListener('click',()=>{ck.hidden=false;$('#ck-y').focus()}));
/* ---------- Clarity custom events: only after consent, no personal data (names, e-mails, texts are never sent) ---------- */
const ce=(n,k,v)=>{try{if(window.__clarityLoaded&&window.clarity){window.clarity('event',n);if(k)window.clarity('set',k,String(v||''))}}catch(e){}};
window.chelaEvent=ce;
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';
  if(h.startsWith('tel:'))ce('telefon_klick');
  else if(h.startsWith('mailto:'))ce('email_klick');
  else if(a.hasAttribute('hreflang'))ce('sprache_wechsel','sprache_ziel',a.getAttribute('hreflang'));
  else if(/\/kontakt\/(#|$)/.test(h)&&!location.pathname.includes('/kontakt/'))ce('cta_kontakt');
  else if(a.matches('.vd-a[data-vid]'))ce('video_abgespielt');
  else if(a.classList.contains('sxo'))ce('suche_geoeffnet');
},true);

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
/* ---------- lift-door page transition (multi-page) ---------- */
(function(){
const FL=["home", "pera", "gebaeude", "industrie", "einsatz", "bestand", "produkte", "projekte", "technik", "events", "ueber", "kontakt", "impressum", "datenschutz", "pr_yolcu", "pr_panorama", "pr_hydraulik", "pr_lasten", "pr_fahrzeug", "pr_kleingut", "pr_exschutz", "pr_peraguard", "pr_heliport", "pr_marine", "pr_autonom", "gd_hub", "gd_heliport", "gd_exschutz", "gd_lasten", "gd_plattform", "gd_fahrzeug", "gd_marine", "gd_autonom", "gd_kleingut", "gd_panorama", "gd_hydraulik", "gd_region", "gd_turkei", "404"],FLB=["EG", "2", "2", "2", "2", "2", "2", "2", "2", "3", "1", "4", "U", "U", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "2", "U"],FLI=[0, 2, 2, 2, 2, 2, 2, 2, 2, 3, 1, 4, -1, -1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, -1],PATHS={"/": "home", "/en/": "home", "/tr/": "home", "/pera/": "pera", "/en/pera/": "pera", "/tr/pera/": "pera", "/pera/gebaeude/": "gebaeude", "/en/pera/gebaeude/": "gebaeude", "/tr/pera/gebaeude/": "gebaeude", "/pera/industrie/": "industrie", "/en/pera/industrie/": "industrie", "/tr/pera/industrie/": "industrie", "/pera/einsatz/": "einsatz", "/en/pera/einsatz/": "einsatz", "/tr/pera/einsatz/": "einsatz", "/pera/nachruestung/": "bestand", "/en/pera/nachruestung/": "bestand", "/tr/pera/nachruestung/": "bestand", "/pera/produkte/": "produkte", "/en/pera/produkte/": "produkte", "/tr/pera/produkte/": "produkte", "/pera/projekte/": "projekte", "/en/pera/projekte/": "projekte", "/tr/pera/projekte/": "projekte", "/pera/technik/": "technik", "/en/pera/technik/": "technik", "/tr/pera/technik/": "technik", "/events/": "events", "/en/events/": "events", "/tr/events/": "events", "/ueber-chela/": "ueber", "/en/ueber-chela/": "ueber", "/tr/ueber-chela/": "ueber", "/kontakt/": "kontakt", "/en/kontakt/": "kontakt", "/tr/kontakt/": "kontakt", "/impressum/": "impressum", "/en/impressum/": "impressum", "/tr/impressum/": "impressum", "/datenschutz/": "datenschutz", "/en/datenschutz/": "datenschutz", "/tr/datenschutz/": "datenschutz", "/pera/produkte/personenaufzuege/": "pr_yolcu", "/en/pera/produkte/personenaufzuege/": "pr_yolcu", "/tr/pera/produkte/personenaufzuege/": "pr_yolcu", "/pera/produkte/panoramaaufzuege/": "pr_panorama", "/en/pera/produkte/panoramaaufzuege/": "pr_panorama", "/tr/pera/produkte/panoramaaufzuege/": "pr_panorama", "/pera/produkte/hydraulikaufzuege/": "pr_hydraulik", "/en/pera/produkte/hydraulikaufzuege/": "pr_hydraulik", "/tr/pera/produkte/hydraulikaufzuege/": "pr_hydraulik", "/pera/produkte/lastenaufzuege/": "pr_lasten", "/en/pera/produkte/lastenaufzuege/": "pr_lasten", "/tr/pera/produkte/lastenaufzuege/": "pr_lasten", "/pera/produkte/autoaufzuege/": "pr_fahrzeug", "/en/pera/produkte/autoaufzuege/": "pr_fahrzeug", "/tr/pera/produkte/autoaufzuege/": "pr_fahrzeug", "/pera/produkte/kleingueteraufzuege/": "pr_kleingut", "/en/pera/produkte/kleingueteraufzuege/": "pr_kleingut", "/tr/pera/produkte/kleingueteraufzuege/": "pr_kleingut", "/pera/produkte/ex-schutz-aufzuege/": "pr_exschutz", "/en/pera/produkte/ex-schutz-aufzuege/": "pr_exschutz", "/tr/pera/produkte/ex-schutz-aufzuege/": "pr_exschutz", "/pera/produkte/peraguard/": "pr_peraguard", "/en/pera/produkte/peraguard/": "pr_peraguard", "/tr/pera/produkte/peraguard/": "pr_peraguard", "/pera/produkte/heliport-aufzuege/": "pr_heliport", "/en/pera/produkte/heliport-aufzuege/": "pr_heliport", "/tr/pera/produkte/heliport-aufzuege/": "pr_heliport", "/pera/produkte/marine-aufzuege/": "pr_marine", "/en/pera/produkte/marine-aufzuege/": "pr_marine", "/tr/pera/produkte/marine-aufzuege/": "pr_marine", "/pera/produkte/autonome-aufzuege/": "pr_autonom", "/en/pera/produkte/autonome-aufzuege/": "pr_autonom", "/tr/pera/produkte/autonome-aufzuege/": "pr_autonom", "/pera/ratgeber/": "gd_hub", "/en/pera/ratgeber/": "gd_hub", "/tr/pera/ratgeber/": "gd_hub", "/pera/ratgeber/aufzug-dachlandeplatz/": "gd_heliport", "/en/pera/ratgeber/aufzug-dachlandeplatz/": "gd_heliport", "/tr/pera/ratgeber/aufzug-dachlandeplatz/": "gd_heliport", "/pera/ratgeber/ex-geschuetzter-aufzug/": "gd_exschutz", "/en/pera/ratgeber/ex-geschuetzter-aufzug/": "gd_exschutz", "/tr/pera/ratgeber/ex-geschuetzter-aufzug/": "gd_exschutz", "/pera/ratgeber/lastenaufzug-planen/": "gd_lasten", "/en/pera/ratgeber/lastenaufzug-planen/": "gd_lasten", "/tr/pera/ratgeber/lastenaufzug-planen/": "gd_lasten", "/pera/ratgeber/hubplattform-oder-lastenaufzug/": "gd_plattform", "/en/pera/ratgeber/hubplattform-oder-lastenaufzug/": "gd_plattform", "/tr/pera/ratgeber/hubplattform-oder-lastenaufzug/": "gd_plattform", "/pera/ratgeber/autoaufzug-tiefgarage/": "gd_fahrzeug", "/en/pera/ratgeber/autoaufzug-tiefgarage/": "gd_fahrzeug", "/tr/pera/ratgeber/autoaufzug-tiefgarage/": "gd_fahrzeug", "/pera/ratgeber/aufzug-yacht-schiff/": "gd_marine", "/en/pera/ratgeber/aufzug-yacht-schiff/": "gd_marine", "/tr/pera/ratgeber/aufzug-yacht-schiff/": "gd_marine", "/pera/ratgeber/aufzug-transportroboter/": "gd_autonom", "/en/pera/ratgeber/aufzug-transportroboter/": "gd_autonom", "/tr/pera/ratgeber/aufzug-transportroboter/": "gd_autonom", "/pera/ratgeber/kleingueteraufzug-unterschiede/": "gd_kleingut", "/en/pera/ratgeber/kleingueteraufzug-unterschiede/": "gd_kleingut", "/tr/pera/ratgeber/kleingueteraufzug-unterschiede/": "gd_kleingut", "/pera/ratgeber/panoramaaufzug-planen/": "gd_panorama", "/en/pera/ratgeber/panoramaaufzug-planen/": "gd_panorama", "/tr/pera/ratgeber/panoramaaufzug-planen/": "gd_panorama", "/pera/ratgeber/hydraulikaufzug-oder-seilaufzug/": "gd_hydraulik", "/en/pera/ratgeber/hydraulikaufzug-oder-seilaufzug/": "gd_hydraulik", "/tr/pera/ratgeber/hydraulikaufzug-oder-seilaufzug/": "gd_hydraulik", "/pera/norddeutschland/": "gd_region", "/en/pera/norddeutschland/": "gd_region", "/tr/pera/norddeutschland/": "gd_region", "/pera/aufzug-aus-der-tuerkei/": "gd_turkei", "/en/pera/aufzug-aus-der-tuerkei/": "gd_turkei", "/tr/pera/aufzug-aus-der-tuerkei/": "gd_turkei"};
const doors=$('#doors'),fd=$('#fd'),fdt=$('#fdt'),root=document.documentElement,here=document.body.dataset.page;
if(!doors||!fd||!fdt)return;
let busy=false;
const arr=window.__door;
if(arr&&!RM){
  first=false;
  fd.className=arr.d;fdt.textContent=arr.l;
  doors.classList.add('on','shut');void doors.offsetWidth;root.classList.remove('door-pre');
  const h=$('img[fetchpriority=high]'),wait=h&&!h.complete?new Promise(r=>{h.addEventListener('load',r,{once:true});setTimeout(r,250)}):Promise.resolve();
  wait.then(()=>setTimeout(()=>{
    doors.classList.add('opening');doors.classList.remove('shut');
    setTimeout(()=>doors.classList.remove('on','opening'),240);
  },40));
}else root.classList.remove('door-pre');
const hsel=()=>$$('main h1,main h2,main h3,main h4').filter(h=>h.offsetParent&&!h.closest('[hidden]'));
const LG=window.__lang;
if(LG&&!RM)first=false;
window.__langRestore=function(){
  if(!LG)return;
  const hs=hsel();let y=LG.y;
  if(LG.i>=0&&hs[LG.i])y=hs[LG.i].getBoundingClientRect().top+scrollY-LG.d;
  scrollTo(0,Math.max(0,Math.round(y)));onScroll();
  root.classList.add('lang-in');root.classList.remove('lang-pre');
};
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('.lang a[href]');
  if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.getAttribute('aria-current')==='true')return;
  e.preventDefault();
  let i=-1,d=0;hsel().forEach((h,k)=>{const t=h.getBoundingClientRect().top;if(t<=1){i=k;d=t}});
  try{sessionStorage.setItem('chela-lang',JSON.stringify({i:i,d:d,y:scrollY,t:Date.now()}))}catch(x){}
  let href=a.href;if(here==='kontakt'&&location.hash&&href.indexOf('#')<0)href+=location.hash;
  if(!RM)root.classList.add('lang-out');
  setTimeout(()=>{location.href=href},RM?0:90);
});
const norm=p=>p.endsWith('/')?p:p+'/';
const CN=navigator.connection||{};const LOW=!!(CN.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2));
/* prefetch the next page on hover / touch so a click opens it from cache */
(function(){if(CN.saveData||/(^|-)2g$/.test(CN.effectiveType||''))return;const seen=new Set();
  const pf=h=>{try{const u=new URL(h,location.href);u.hash='';if(u.origin!==location.origin||u.href===location.href.split('#')[0]||seen.has(u.href)||/\.(pdf|txt|xml|webp|png|jpg|mp4)$/i.test(u.pathname))return;seen.add(u.href);const l=document.createElement('link');l.rel='prefetch';l.href=u.href;document.head.appendChild(l)}catch(x){}};
  ['pointerover','touchstart','focusin'].forEach(ev=>document.addEventListener(ev,e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&(!a.target||a.target==='_self'))pf(a.href)},{passive:true,capture:true}))})();
document.addEventListener('click',e=>{
  if(RM||LOW||busy||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download')||a.closest('.lang'))return;
  let u;try{u=new URL(a.href,location.href)}catch(x){return}
  if(u.origin!==location.origin)return;
  const to=PATHS[norm(u.pathname)];
  const ia=FL.indexOf(here),ib=FL.indexOf(to);
  if(!to||to===here||ia<0||ib<0||FLI[ia]===FLI[ib])return;   /* same floor: no door */
  e.preventDefault();busy=true;
  fd.className=FLI[ib]<FLI[ia]?'dn':'up';fdt.textContent=FLB[ib];
  try{sessionStorage.setItem('chela-door',JSON.stringify({d:fd.className,l:FLB[ib],t:Date.now()}))}catch(x){}
  doors.classList.add('on');
  requestAnimationFrame(()=>requestAnimationFrame(()=>doors.classList.add('shut')));
  setTimeout(()=>{location.href=u.href},190);
  setTimeout(()=>{busy=false;doors.classList.remove('on','shut')},5000);
});
addEventListener('pageshow',e=>{if(e.persisted){busy=false;root.classList.remove('lang-out','lang-pre');doors.classList.remove('on','shut','opening');root.classList.remove('door-pre')}});
})();

/* ---------- start ---------- */
initPage();fixHeadings(pg0());setup();kontaktShow();mcUpdate();
document.documentElement.classList.add('chela-on');
window.__langRestore&&window.__langRestore();
$('.skip').addEventListener('click',e=>{e.preventDefault();$('#main').focus()});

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
  let isOpen=false,ev=null,autoOpen=false;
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
    if(isOpen||!pick())return;fill();isOpen=true;autoOpen=!!auto;box.hidden=false;tab.hidden=true;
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
    if(isOpen&&autoOpen&&homeNow()&&innerWidth<768&&!pastHero()){close();return}  /* phones: never cover the hero CTA when scrolling back up */
    if(isOpen||!pick()||!homeNow()||!ck.hidden)return;
    if(Date.now()-stamp()<DAYS)return;
    if(!pastHero())return;
    store.set(KEY,String(Date.now()));open(true);
  };
  xb.addEventListener('click',close);
  tab.addEventListener('click',()=>open(false));
  box.addEventListener('click',e=>{if(e.target.closest('.evp-a'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen&&box.contains(document.activeElement)){close();tab.hidden||tab.focus()}});
  /* keep the card off the footer links: fade it out while the footer is on screen */
  const ftEl=document.querySelector('.ft');let ftOn=false;
  const nearFt=()=>{if(!ftEl)return;const on=ftEl.getBoundingClientRect().top<innerHeight-24;if(on!==ftOn){ftOn=on;box.classList.toggle('ft',on)}};
  addEventListener('scroll',nearFt,{passive:true});addEventListener('resize',nearFt);
  addEventListener('scroll',auto,{passive:true});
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

