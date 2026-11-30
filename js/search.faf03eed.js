/* CHELA site search: full text, per-language index, no external service. Built from the finished pages by gen/build_static.py */
(function(){
'use strict';
var LANGS={"de": "", "en": "/en", "tr": "/tr"};            /* {code: url prefix} */
var LANG=document.documentElement.lang||'de';if(!LANGS.hasOwnProperty(LANG))LANG='de';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var MAP={'ß':'s','ä':'a','ö':'o','ü':'u','ı':'i','İ':'i','ş':'s','ç':'c','ğ':'g','Ä':'a','Ö':'o','Ü':'u','Ş':'s','Ç':'c','Ğ':'g','é':'e','è':'e','ê':'e','à':'a','â':'a','î':'i','û':'u','ô':'o','ç':'c','ñ':'n','á':'a','í':'i','ó':'o','ú':'u','ł':'l','ø':'o','å':'a','œ':'o','æ':'a'};
function norm(s){var o='';s=String(s);for(var i=0;i<s.length;i++){var c=s[i];o+=MAP[c]!==undefined?MAP[c]:c.toLowerCase()}return o}
function words(s){return norm(s).split(/[^a-z0-9]+/).filter(Boolean)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ------------------------------------------------------------------ arrival: highlight the searched word on the page */
(function(){
  var q;try{q=new URLSearchParams(location.search).get('q')}catch(e){}
  if(!q)return;
  try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
  var ts=words(q).filter(function(t){return t.length>=2});if(!ts.length)return;
  function run(){
    var main=document.getElementById('main');if(!main)return;
    var w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|NOSCRIPT|MARK)$/.test(p.nodeName)||(p.closest&&p.closest('[hidden]')))return NodeFilter.FILTER_REJECT;return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
    var nodes=[],n;while((n=w.nextNode()))nodes.push(n);
    var marks=[];
    nodes.forEach(function(node){
      var s=node.nodeValue,ns=norm(s),re=/[a-z0-9]+/g,m,ranges=[];
      while((m=re.exec(ns))){var wd=m[0],hit=ts.some(function(t){return wd.indexOf(t)===0||(t.length>=4&&wd.indexOf(t)>0)});if(hit)ranges.push([m.index,m.index+wd.length])}
      if(!ranges.length)return;
      var frag=document.createDocumentFragment(),pos=0;
      ranges.forEach(function(r){if(r[0]>pos)frag.appendChild(document.createTextNode(s.slice(pos,r[0])));var mk=document.createElement('mark');mk.className='sx-hit';mk.textContent=s.slice(r[0],r[1]);frag.appendChild(mk);marks.push(mk);pos=r[1]});
      if(pos<s.length)frag.appendChild(document.createTextNode(s.slice(pos)));
      node.parentNode.replaceChild(frag,node);
    });
    if(!marks.length)return;
    marks.forEach(function(mk){var d=mk.closest&&mk.closest('details');while(d){d.open=true;d=d.parentNode&&d.parentNode.closest&&d.parentNode.closest('details')}});
    var target=marks[0],id=decodeURIComponent((location.hash||'').slice(1)),anchor=id&&document.getElementById(id);
    if(anchor){for(var i=0;i<marks.length;i++){if(anchor.compareDocumentPosition(marks[i])&Node.DOCUMENT_POSITION_FOLLOWING||anchor.contains(marks[i])){target=marks[i];break}}}
    setTimeout(function(){target.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})},60);
    setTimeout(function(){marks.forEach(function(mk){mk.classList.add('off')})},6500);
    setTimeout(function(){marks.forEach(function(mk){var p=mk.parentNode;if(!p)return;p.replaceChild(document.createTextNode(mk.textContent),mk);p.normalize()})},8000);
  }
  function go(){setTimeout(run,window.__door?1200:650)}
  if(document.readyState==='complete')go();else addEventListener('load',go);
})();

/* ------------------------------------------------------------------ search */
var I={
 s:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
 x:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg>',
 a:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 P:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18"/></svg>',
 G:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>',
 N:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
 F:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/></svg>',
 S:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>'
};
var KIND={P:'product',G:'page',L:'page',N:'norm',F:'faq',S:'text',X:'text'};
var BONUS={P:3,G:1,L:-2,N:2,F:0,S:0,X:-2};
var STORE={};      /* lang -> prepared index */
var SYN=null;
function terms(q){var t=[q];(SYN||[]).forEach(function(g){var hit=g.some(function(m){return m===q||(q.length>=3&&m.indexOf(q)===0)});if(hit)g.forEach(function(m){if(t.indexOf(m)<0)t.push(m)})});return t}
function load(lang){
  if(STORE[lang])return STORE[lang];
  STORE[lang]=fetch('/search/'+lang+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
    if(j.syn)SYN=j.syn;
    var voc={};
    var docs=j.d.map(function(a){
      var o={k:a[0],u:a[1],a:a[2],pt:a[3],h:a[4],x:a[5],th:a[6]};
      o.tw=words(o.pt);o.hw=words(o.h);o.xw=words(o.x);
      var add=function(ws,src,w){src.split(/[\s,.:;()\/„“"«»]+/).forEach(function(raw){if(raw.length<4)return;var n=norm(raw);if(!/^[a-z0-9]+$/.test(n))return;var e=voc[n];if(!e)voc[n]={w:w?raw:raw.toLowerCase(),n:w}; else e.n+=w===0?1:w})};
      add(o.tw,o.pt,3);add(o.hw,o.h,3);add(o.xw,o.x.slice(0,600),1);
      return o;
    });
    var vl=Object.keys(voc).map(function(k){return{k:k,w:voc[k].w,n:voc[k].n}}).sort(function(a,b){return b.n-a.n});
    return {ui:j.ui,docs:docs,voc:vl,vset:Object.keys(voc)};
  });
  return STORE[lang];
}
function wscore(ws,ts,hi,lo){var best=0;for(var i=0;i<ws.length;i++)for(var j=0;j<ts.length;j++){var w=ws[i],t=ts[j];if(w===t){if(hi+2>best)best=hi+2}else if(w.indexOf(t)===0){if(hi>best)best=hi}else if(t.length>=4&&w.indexOf(t)>0){if(lo>best)best=lo}}return best}
function ed1(a,b){if(a===b)return true;var la=a.length,lb=b.length;if(Math.abs(la-lb)>1)return false;var i=0;while(i<la&&i<lb&&a[i]===b[i])i++;if(la===lb){if(a.slice(i+1)===b.slice(i+1))return true;return a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)}
  return la>lb?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1)}
function search(ix,q){
  var qs=words(q);if(!qs.length)return null;
  var tl=qs.map(function(t){
    var ts=terms(t),found=ix.vset.some(function(w){return ts.some(function(x){return w.indexOf(x)===0||(x.length>=4&&w.indexOf(x)>0)})});
    if(!found&&t.length>=5){ix.vset.forEach(function(w){if(Math.abs(w.length-t.length)<=1&&ed1(w,t)&&ts.indexOf(w)<0)ts.push(w)})}
    return ts});
  var res=[];
  ix.docs.forEach(function(d){
    var tot=0,content=false,tm=true,sec=d.k!=='P'&&d.k!=='G'&&d.k!=='L';
    for(var i=0;i<tl.length;i++){
      var st=wscore(d.tw,tl[i],sec?1:8,sec?0:3),sh=wscore(d.hw,tl[i],8,3),sx=wscore(d.xw,tl[i],2,1),s=Math.max(st,sh,sx);
      if(!s)return;if(sh||sx||!sec)content=true;if(!(st||sh))tm=false;tot+=s;
    }
    if(!content)return;
    if((d.k==='G'||d.k==='L')&&!tm)return;   /* general pages only show when title or heading matches; their sections cover the text */
    tot+=BONUS[d.k]||0;
    var qn=norm(q.trim());if(norm(d.pt).indexOf(qn)===0&&!sec)tot+=6;if(norm(d.h).indexOf(qn)===0)tot+=4;
    res.push({d:d,s:tot,tl:tl});
  });
  res.sort(function(a,b){return b.s-a.s});
  return {res:res,tl:tl};
}
function snippet(d,tl){
  var x=d.x;if(!x)return'';
  var ts=[];tl.forEach(function(a){a.forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)})});
  var n=norm(x),re=/[a-z0-9]+/g,m,pos=-1,hit=[];
  while((m=re.exec(n))){var w=m[0];if(ts.some(function(t){return w.indexOf(t)===0||(t.length>=4&&w.indexOf(t)>0)})){if(pos<0)pos=m.index;if(hit.indexOf(w)<0&&hit.length<4)hit.push(w)}}
  var a=0,b=Math.min(x.length,170);
  if(pos>70){a=x.lastIndexOf(' ',pos-55);if(a<0)a=0;b=Math.min(x.length,a+190)}
  var s=x.slice(a,b).trim();if(b<x.length){var c=s.lastIndexOf(' ');if(c>120)s=s.slice(0,c);s+='…'}if(a>0)s='…'+s;
  return{t:s,hit:hit};
}
function hl(text,ts){
  var n=norm(text),out='',i=0,re=/[a-z0-9]+/g,m;
  while((m=re.exec(n))){var w=m[0],len=0;for(var j=0;j<ts.length;j++){var t=ts[j];if(w.indexOf(t)===0&&t.length>len)len=t.length;else if(t.length>=4&&w.indexOf(t)>0)len=w.length-0}
    if(len){var st=m.index,en=m.index+(w.indexOf(ts[0])===0?len:w.length);if(len===w.length)st=m.index;out+=esc(text.slice(i,st))+'<mark>'+esc(text.slice(st,Math.max(en,st)))+'</mark>';i=Math.max(en,st)}}
  return out+esc(text.slice(i));
}
function flat(tl){var ts=[];tl.forEach(function(a){a.forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)})});return ts}
function complete(ix,q){
  var m=/(\S+)$/.exec(q);if(!m||/\s$/.test(q))return'';var last=m[1],nl=norm(last);if(nl.length<2)return'';
  for(var i=0;i<ix.voc.length;i++){var v=ix.voc[i];if(v.k.indexOf(nl)===0&&v.k.length>nl.length&&norm(v.w).indexOf(nl)===0)return v.w.slice(last.length)}return'';
}

/* ------------------------------------------------------------------ overlay */
var ov=null,input,ghost,list,cnt,clr,ui={},ix=null,active=-1,sugg='',lastFocus=null,seq=0;
function prefix(l){return LANGS[l]||''}
function hrefFor(l,d,qs){
  var u=(prefix(l)+d.u).replace(/\/\/+/g,'/'),q=qs&&qs.length?('?q='+encodeURIComponent(qs.join(' '))):'';
  return u+q+(d.a?'#'+d.a:'');
}
function build(){
  ov=document.createElement('div');ov.className='sx-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  ov.innerHTML='<div class="box"><div class="sx"><div class="sx-field">'+I.s+'<div class="sx-in"><div class="sx-ghost" aria-hidden="true"></div><input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="sx-list"></div><button type="button" class="sx-x" aria-label="×">'+I.x+'</button></div><div class="sx-panel"><div class="sx-body" id="sx-list" role="listbox"></div><div class="sx-foot"><span><kbd>↑↓</kbd><i class="f-sel"></i></span><span><kbd>↵</kbd><i class="f-open"></i></span><span class="sx-hint"><kbd>Tab</kbd><i class="f-tab"></i></span><span><kbd>Esc</kbd><i class="f-close"></i></span><span class="n"></span></div></div></div></div><button type="button" class="sx-close">'+I.x+'</button>';
  document.body.appendChild(ov);
  input=ov.querySelector('input');ghost=ov.querySelector('.sx-ghost');list=ov.querySelector('.sx-body');cnt=ov.querySelector('.n');clr=ov.querySelector('.sx-x');
  input.addEventListener('input',render);
  input.addEventListener('keydown',function(ev){
    var n=list.querySelectorAll('.sx-r').length;
    if(ev.key==='ArrowDown'){ev.preventDefault();if(n){active=(active+1)%n;paint()}}
    else if(ev.key==='ArrowUp'){ev.preventDefault();if(n){active=(active-1+n)%n;paint()}}
    else if(ev.key==='Enter'){ev.preventDefault();var el=list.querySelector('.sx-r[aria-selected=true]')||list.querySelector('.sx-r');if(el)el.click()}
    else if((ev.key==='Tab'||ev.key==='ArrowRight')&&sugg&&input.selectionStart===input.value.length){ev.preventDefault();input.value+=sugg;render()}
    else if(ev.key==='Escape'){if(input.value){input.value='';render()}else close()}
    else if(ev.key==='Tab'){ev.preventDefault();ov.querySelector('.sx-close').focus()}
  });
  list.addEventListener('mousemove',function(ev){var r=ev.target.closest&&ev.target.closest('.sx-r');if(r&&+r.dataset.i!==active){active=+r.dataset.i;paint()}});
  list.addEventListener('click',function(ev){var c=ev.target.closest&&ev.target.closest('button[data-q]');if(c){input.value=c.dataset.q;render();input.focus()}});
  clr.addEventListener('click',function(){input.value='';render();input.focus()});
  ov.querySelector('.sx-close').addEventListener('click',close);
  ov.addEventListener('mousedown',function(ev){if(ev.target===ov)close()});
  ov.addEventListener('keydown',function(ev){if(ev.key==='Escape')close()});
}
function open(){
  if(!ov)build();
  lastFocus=document.activeElement;
  var burger=document.querySelector('.burger[aria-expanded=true]');if(burger)burger.click();
  ov.classList.add('show');document.documentElement.classList.add('sx-lock');
  setTimeout(function(){input.focus();input.select()},40);
  input.placeholder='…';list.innerHTML='<p class="sx-none">…</p>';
  load(LANG).then(function(x){ix=x;ui=x.ui||{};ov.setAttribute('aria-label',ui.lbl||'');input.placeholder=ui.ph||'';input.setAttribute('aria-label',ui.lbl||'');
    ov.querySelector('.f-sel').textContent=ui.sel||'';ov.querySelector('.f-open').textContent=ui.open||'';ov.querySelector('.f-tab').textContent=ui.tab||'';ov.querySelector('.f-close').textContent=ui.close||'';ov.querySelector('.sx-close').setAttribute('aria-label',ui.close||'');
    render()}).catch(function(){list.innerHTML='<p class="sx-none">'+esc((ui&&ui.err)||'Search unavailable.')+'</p>'});
}
function close(){if(!ov)return;ov.classList.remove('show');document.documentElement.classList.remove('sx-lock');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
function row(d,tl,l,i,isHit){
  var th=d.th?'<span class="sx-th" style="background-image:url('+d.th+')"></span>':'<span class="sx-th ic">'+(I[d.k==='L'?'G':d.k==='X'?'S':d.k]||I.S)+'</span>';
  var sec=d.k!=='P'&&d.k!=='G'&&d.k!=='L';
  var ts=flat(tl),sn=snippet(d,tl),hits=(sn&&sn.hit)||[];
  var title=sec?d.h:d.pt,sub;
  if(sec){sub=(d.pt?'<span class="sx-pg">'+esc(d.pt)+'</span>':'')+(sn&&sn.t?'<small>'+hl(sn.t,ts)+'</small>':'')}
  else sub=sn&&sn.t?'<small>'+hl(sn.t,ts)+'</small>':'';
  var qs=[].concat(hits.length?hits:[]);words(inputVal()).forEach(function(w){if(qs.indexOf(w)<0&&qs.length<5)qs.push(w)});
  var badge=l!==LANG?'<span class="sx-lg">'+l.toUpperCase()+'</span>':'';
  return '<a class="sx-r" role="option" id="sx-r'+i+'" data-i="'+i+'" href="'+hrefFor(l,d,qs)+'">'+th+'<span class="sx-t"><b>'+hl(title,ts)+badge+'</b>'+sub+'</span><span class="sx-go">'+I.a+'</span></a>';
}
function inputVal(){return input?input.value:''}
function chipsHtml(){return '<div class="sx-pop">'+(ui.chips||[]).map(function(c){return '<button type="button" data-q="'+esc(c)+'">'+esc(c)+'</button>'}).join('')+'</div>'}
function groups(sr,seenPages){
  var out={product:[],page:[],norm:[],faq:[],text:[]},cap={product:4,page:3,norm:3,faq:4,text:4},pages={};
  sr.res.forEach(function(r){var g=KIND[r.d.k];if(g==='text')return;if(out[g].length<cap[g]){out[g].push(r);if(g==='product'||g==='page')pages[r.d.u]=1}});
  var per={};
  sr.res.forEach(function(r){if(KIND[r.d.k]!=='text')return;if(pages[r.d.u]||per[r.d.u])return;per[r.d.u]=1;if(out.text.length<cap.text)out.text.push(r)});
  return out;
}
function render(){
  if(!ix)return;
  var q=input.value,h='',n=0;ov.querySelector('.sx').classList.toggle('has',!!q);
  var qtrim=q.trim();var mySeq=++seq;
  if(!qtrim){
    h+='<p class="sx-gh">'+esc(ui.pop)+'</p>'+chipsHtml()+'<p class="sx-gh">'+esc(ui.quick)+'</p>';
    (ui.qa||[]).forEach(function(a){h+=row({k:'G',u:a[0],a:'',pt:a[1],h:'',x:a[2],th:''},[],LANG,n++,false).replace(/\?q=[^"#]*/,'')});
    cnt.textContent='';active=-1;list.innerHTML=h;paint();ghostUpd();return;
  }
  var sr=search(ix,q);
  if(sr&&sr.res.length){var g=groups(sr);var total=0;
    ['product','page','norm','faq','text'].forEach(function(k){if(!g[k].length)return;h+='<p class="sx-gh">'+esc(ui['g_'+k]||k)+'</p>';g[k].forEach(function(r){h+=row(r.d,r.tl,LANG,n++,true);total++})});
    cnt.textContent=total===1?(ui.cnt1||''):(ui.cnt||'').replace('{n}',total);active=0;list.innerHTML=h;list.scrollTop=0;paint();ghostUpd();return;
  }
  /* nothing in this language: look in the other languages */
  cnt.textContent='';active=-1;
  list.innerHTML='<div class="sx-none"><b>'+esc(ui.none)+'</b>'+esc(ui.nonep)+' <a href="'+prefix(LANG)+'/kontakt/">'+esc(ui.ask)+'</a></div>';ghostUpd();
  var others=Object.keys(LANGS).filter(function(l){return l!==LANG});
  Promise.all(others.map(function(l){return load(l).then(function(x){return{l:l,x:x}}).catch(function(){return null})})).then(function(all){
    if(mySeq!==seq)return;
    var h2='',n2=0;
    all.forEach(function(o){if(!o)return;var s2=search(o.x,q);if(!s2||!s2.res.length)return;
      var seen={},k=0;s2.res.forEach(function(r){if(k>=3||seen[r.d.u])return;seen[r.d.u]=1;k++;h2+=row(r.d,r.tl,o.l,n2++,true)})});
    if(h2){list.innerHTML='<p class="sx-gh">'+esc(ui.other)+'</p>'+h2+'<p class="sx-gh">'+esc(ui.pop)+'</p>'+chipsHtml();active=0;paint()}
    else list.innerHTML+='<p class="sx-gh">'+esc(ui.pop)+'</p>'+chipsHtml();
  });
}
function ghostUpd(){var q=input.value;sugg=q&&ix?complete(ix,q):'';ghost.innerHTML=sugg?'<i>'+esc(q)+'</i>'+esc(sugg):''}
function paint(){
  list.querySelectorAll('.sx-r').forEach(function(el){el.setAttribute('aria-selected',String(+el.dataset.i===active))});
  var a=list.querySelector('.sx-r[aria-selected=true]');
  if(a){input.setAttribute('aria-activedescendant',a.id);var b=list.getBoundingClientRect(),r=a.getBoundingClientRect();if(r.bottom>b.bottom)list.scrollTop+=r.bottom-b.bottom+8;else if(r.top<b.top)list.scrollTop-=b.top-r.top+8}else input.removeAttribute('aria-activedescendant');
}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-sx]');if(b){ev.preventDefault();open()}});
document.addEventListener('keydown',function(ev){
  var tag=(ev.target&&ev.target.tagName)||'',ed=ev.target&&ev.target.isContentEditable;
  if((ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&tag!=='INPUT'&&tag!=='TEXTAREA'&&tag!=='SELECT'&&!ed)||((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k')){ev.preventDefault();open()}
});
/* warm the index when the visitor shows intent */
document.addEventListener('pointerover',function(ev){if(ev.target.closest&&ev.target.closest('[data-sx]'))load(LANG).catch(function(){})},{once:true,passive:true});
window.chelaSearch={open:open,close:close};
})();
