// 全ページ共通：明るさの切り替え、スマホの目次、読んだ章の記録、続きから読む、図の拡大
(function(){
'use strict';
var P=window.PLAYER, body=document.body, main=document.querySelector('main'), page=body.getAttribute('data-p')||'', root=(typeof ROOT==='string'?ROOT:'');
var hdr=document.querySelector('header.top'), res=document.getElementById('res');
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
/* 明るさ */
if(hdr&&window.KBTHEME){
  var L={auto:'画面：自動',light:'画面：明るい',dark:'画面：暗い'}, b=el('button',null,L[KBTHEME.mode()]); b.id='tgtheme'; b.type='button'; b.title='画面の明るさを切り替える';
  b.addEventListener('click',function(e){ e.stopPropagation(); b.textContent=L[KBTHEME.next()]; }); hdr.insertBefore(b,document.getElementById('tgmenu')||res||null);
}
/* 図の拡大（写真の図も、タップで文字が読める大きさにする） */
var vs=null; function view(f){ if(!vs){ vs=document.createElement('script'); vs.src=root+'figview.js'; vs.onerror=function(){ vs.remove(); vs=null; }; document.head.appendChild(vs); } if(f) vs.addEventListener('load',f,{once:true}); }
function zoomify(scope){
  scope.querySelectorAll('figure > img, figure > svg:not(.redrawn), .ctx figure svg.figsvg').forEach(function(g){
    if(g.closest('.figbox')) return; var w=+g.getAttribute('width')||((g.viewBox&&g.viewBox.baseVal&&g.viewBox.baseVal.width)||0); if(w<420) return;
    var box=el('div','figbox'); g.parentNode.insertBefore(box,g); box.appendChild(g); g.classList.add('figsvg'); g.style.setProperty('--mw',Math.min(w,1100)+'px');
  });
  scope.querySelectorAll('.figbox').forEach(function(box){
    if(box.__z) return; box.__z=1; var g=box.querySelector('.figsvg'); if(!g) return; var mw=parseFloat(g.style.getPropertyValue('--mw'))||0;
    var hint=el('span','fighint','図をタップすると、画面いっぱいで見られます'); box.parentNode.insertBefore(hint,box.nextSibling);
    function small(){ return box.clientWidth<mw*.95; }
    function sync(){ var o=small(); hint.style.display=o?'':'none'; box.style.cursor=o?'zoom-in':'default'; if(o){ box.tabIndex=0; box.setAttribute('role','button'); box.setAttribute('aria-label','図を画面いっぱいで見る'); } else { box.removeAttribute('tabindex'); box.removeAttribute('role'); box.removeAttribute('aria-label'); } }
    function go(){ if(!small()) return; if(!window.FIGVIEW){ view(go); return; } var f=box.closest('figure'), c=f&&f.querySelector('figcaption'); FIGVIEW(g,c?c.textContent.trim():''); }
    box.addEventListener('click',go); box.addEventListener('keydown',function(e){ if(e.target===box&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); go(); } });
    window.addEventListener('resize',sync); sync();
  });
}
window.KBZOOM=zoomify; if(main) zoomify(main); if(innerWidth<900&&document.querySelector('.figbox')) window.addEventListener('load',function(){ view(); });
document.addEventListener('toggle',function(e){ if(e.target.classList&&e.target.classList.contains('mo-alt')) window.dispatchEvent(new Event('resize')); },true);
window.addEventListener('beforeprint',function(){ document.querySelectorAll('.mo-alt').forEach(function(d){ d.open=true; }); document.querySelectorAll('img[loading=lazy]').forEach(function(i){ i.loading='eager'; }); });

var side=document.querySelector('nav.side'), cur=side&&side.querySelector('a.cur');
if(!main||!/^vol/.test(page)||!P) return;
/* 目次：読んだ章に印を付ける。スマホでは「目次」ボタンで開く */
var rec=P.loadR(), vol=page.split('/')[0];
function marks(){ if(!side) return; side.querySelectorAll('a[href$=".html"]').forEach(function(a){ a.classList.toggle('done',rec.done[vol+'/'+a.getAttribute('href')]>0); }); }
marks();
if(side&&hdr){
  var t=el('button',null,'目次'); t.id='tgtoc'; t.type='button'; t.setAttribute('aria-expanded','false');
  var veil=el('div'); veil.id='tocveil'; body.appendChild(veil);
  var toc=function(o){ body.classList.toggle('toc-open',o); t.setAttribute('aria-expanded',o?'true':'false'); if(o&&cur) side.scrollTop=Math.max(0,cur.offsetTop-120); };
  t.addEventListener('click',function(e){ e.stopPropagation(); toc(!body.classList.contains('toc-open')); }); veil.addEventListener('click',function(){ toc(false); });
  side.addEventListener('click',function(e){ if(e.target.closest('a')) toc(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') toc(false); });
  hdr.insertBefore(t,document.getElementById('q'));
}
/* 読んだ章・続きの場所 */
var pager=main.querySelector('.pager'), de=document.documentElement, bar=el('div','donebar'), btn=el('button',null,''); btn.type='button';
function end(){ var y=pager?pager.getBoundingClientRect().top+de.scrollTop:de.scrollHeight; return Math.max(1,y-de.clientHeight*.9); }
function label(){ var d=rec.done[page]>0; btn.textContent=d?'✓ 読み終えた章です（取り消す）':'この章を読み終えた'; bar.classList.toggle('on',d); }
btn.addEventListener('click',function(){ var d=!(rec.done[page]>0); P.setDone(page,d); rec=P.loadR(); label(); marks(); if(d) P.toast('<span>読み終えた章に記録しました</span>'); });
bar.appendChild(btn); if(pager) pager.before(bar); else main.appendChild(bar); label();
var ttl=((main.querySelector('h1')||{}).textContent||document.title).trim(), was=rec.pos[page], tm=null, moved=false;
function keep(){ var p=Math.max(0,Math.min(1,de.scrollTop/end())), r={done:{},pos:{},last:{p:page,n:ttl,t:Date.now()}}; r.pos[page]=[Math.round(p*1000)/1000,Date.now()]; P.saveR(r); }
window.addEventListener('scroll',function(){ moved=true; clearTimeout(tm); tm=setTimeout(keep,700); },{passive:true});
P.saveR({done:{},pos:{},last:{p:page,n:ttl,t:Date.now()}});
if(was&&was[0]>.04&&was[0]<.97&&!location.hash){
  var go=el('button','resume','前の続きから読む（'+Math.round(was[0]*100)+'%の場所）'); go.type='button';
  go.addEventListener('click',function(){ window.scrollTo({top:end()*was[0],behavior:'auto'}); go.remove(); }); body.appendChild(go);
  setTimeout(function(){ go.classList.add('bye'); setTimeout(function(){ go.remove(); },400); },9000);
}
document.addEventListener('kouryaku:synced',function(){ rec=P.loadR(); label(); marks(); });
// 数字の表が画面からはみ出すときだけ、文字の途中でも折り返す
document.querySelectorAll('table.tfit').forEach(function(t){ var m=t.closest('.box,.card,main'); if(t.scrollWidth>(t.parentElement||m).clientWidth+1) t.classList.add('tw'); });
})();
