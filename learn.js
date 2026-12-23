// 動く学習サイト：全章共通の動き（外部ライブラリなし）
(function(){
'use strict';
var root=document.documentElement; root.classList.add('js');
var body=document.body, main=document.querySelector('main');
if(!main) return;
try{

/* ---- 切り替えボタン（全部開く／動きを減らす） ---- */
function toggle(id,cls){
  var b=document.getElementById(id); if(!b) return;
  b.setAttribute('aria-pressed',body.classList.contains(cls)?'true':'false');
  b.addEventListener('click',function(){
    body.classList.toggle(cls);
    b.setAttribute('aria-pressed',body.classList.contains(cls)?'true':'false');
    if(cls==='calm') revealAll();
  });
}
if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) body.classList.add('calm');
toggle('tgopen','openall'); toggle('tgcalm','calm');

function el(tag,cls,text){var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e;}

/* ---- 用語カード ---- */
document.querySelectorAll('.tc').forEach(function(tc){
  var name=tc.querySelector('.tc-name'); if(!name) return;
  var hint=el('p','tc-hint','▶ 意味を思い出してから、タップしてめくる'); name.after(hint);
  var steps=[].slice.call(tc.querySelectorAll('.tc-seven > dt, .tc-seven > dd'));
  // dt と dd を1組として扱う
  var pairs=[]; steps.forEach(function(s){ s.classList.add('step'); if(s.tagName==='DT'||!pairs.length) pairs.push([s]); else pairs[pairs.length-1].push(s); });
  var shown=0, ctrl=null, nextBtn=null;
  if(pairs.length){
    ctrl=el('div','tc-ctrl');
    nextBtn=el('button',null,'次の観点を開く（1/'+pairs.length+'）');
    var allBtn=el('button',null,'観点を全部開く');
    nextBtn.addEventListener('click',function(e){e.stopPropagation(); showPair();});
    allBtn.addEventListener('click',function(e){e.stopPropagation(); while(shown<pairs.length) showPair();});
    ctrl.append(nextBtn,allBtn);
    var seven=tc.querySelector('.tc-seven'); seven.after(ctrl);
  }
  function showPair(){
    if(shown>=pairs.length) return;
    pairs[shown].forEach(function(s){s.classList.add('shown');});
    shown++;
    if(shown>=pairs.length){ nextBtn.disabled=true; nextBtn.textContent='観点はここまで'; }
    else nextBtn.textContent='次の観点を開く（'+(shown+1)+'/'+pairs.length+'）';
  }
  function flip(){ if(!tc.classList.contains('flipped')){ tc.classList.add('flipped'); name.setAttribute('aria-expanded','true'); } }
  tc.addEventListener('click',function(e){
    if(tc.classList.contains('flipped')) return;
    if(e.target.closest('a,button')) return;
    flip();
  });
  name.setAttribute('tabindex','0'); name.setAttribute('role','button'); name.setAttribute('aria-expanded','false');
  name.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); flip(); } });
  // 5段階
  tc.querySelectorAll('.tc-five ol').forEach(stairs);
});

/* ---- 5段階：1段ずつ上がる ---- */
function stairs(ol){
  var lis=[].slice.call(ol.children).filter(function(x){return x.tagName==='LI';});
  // 3巻：段の名前が見出しの <small> にまとめて入っている形 → 表示のときだけ各段の頭に付ける
  var LB=['小学生','中学生','高校生','IT未経験の社会人','専門家'];
  var sm=ol.parentNode.querySelector('h5 > small, h4 > small');
  if(sm && lis.length===5 && sm.textContent.replace(/\s/g,'')===LB.join('') && !lis.some(function(l){return l.querySelector('strong');})){
    sm.hidden=true;
    lis.forEach(function(l,k){ var b=el('strong','five-lbl',LB[k]); l.prepend(b,' '); });
  }
  if(lis.length<2){ lis.forEach(function(l){l.classList.add('shown');}); return; }
  var i=0; lis[0].classList.add('shown','now');
  var b=el('button','five-next','次の段へ（2/'+lis.length+'）');
  b.addEventListener('click',function(e){
    e.stopPropagation();
    if(i>=lis.length-1) return;
    lis[i].classList.remove('now'); i++;
    lis[i].classList.add('shown','now');
    if(i>=lis.length-1){ b.disabled=true; b.textContent='いちばん上の段です'; }
    else b.textContent='次の段へ（'+(i+2)+'/'+lis.length+'）';
  });
  ol.after(b);
}

/* ---- 4択 ---- */
function findExp(qid){
  var items=document.querySelectorAll('.ans-item');
  for(var k=0;k<items.length;k++){ if(items[k].getAttribute('data-qid')===qid && !items[k].closest('.qz-exp')) return items[k]; }
  var ts=document.querySelectorAll('template.ans-src');
  for(var j=0;j<ts.length;j++){ if(ts[j].getAttribute('data-qid')===qid) return ts[j].content.firstElementChild; }
  return null;
}
document.querySelectorAll('.qz[data-ans]').forEach(function(qz){
  var ans=qz.getAttribute('data-ans'), qid=qz.getAttribute('data-qid');
  var lis=[].slice.call(qz.querySelectorAll('.qz-ch > li[data-k]'));
  if(!lis.some(function(l){return l.getAttribute('data-k')===ans;})) return;
  qz.classList.add('live');
  lis.forEach(function(li){
    li.setAttribute('role','button'); li.setAttribute('tabindex','0');
    li.addEventListener('click',function(){ choose(li); });
    li.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); choose(li); } });
  });
  function choose(li){
    if(qz.classList.contains('done')) return;
    qz.classList.add('done');
    var ok=li.getAttribute('data-k')===ans;
    // 章の中で解いた結果も、問題集の「復習」に入れる（1ページにつき最初の1回だけ）
    if(!qz.__rec && window.PLAYER){ qz.__rec=1; PLAYER.answer((body.getAttribute('data-p')||'')+'#'+qid+'#0',ok); }
    li.classList.add(ok?'ok':'ng');
    if(!ok) lis.forEach(function(l){ if(l.getAttribute('data-k')===ans) l.classList.add('ok'); });
    var res=el('p','qz-res '+(ok?'ok':'ng'), ok?'正解！':'ざんねん。正解は「'+ans+'」です。');
    var box=el('div','qz-fb'); box.setAttribute('role','status'); box.appendChild(res);
    var src=findExp(qid);
    if(src){ var ex=el('div','qz-exp'); ex.appendChild(src.cloneNode(true)); box.appendChild(ex); }
    var again=el('button','qz-again','もう一度解く');
    again.addEventListener('click',function(){ if(lis[0]) lis[0].focus(); box.remove(); qz.classList.remove('done'); lis.forEach(function(l){l.classList.remove('ok','ng');}); });
    box.appendChild(again);
    qz.querySelector('.qz-ch').after(box);
  }
});

/* ---- 章の中の「答えと解説」欄を閉じる ---- */
document.querySelectorAll('.ans').forEach(function(a){
  // 解答・解説編（data-ch 付きの解説）は読む用のページなので閉じない
  if(!a.querySelector('.ans-item:not([data-ch])')) return;
  a.classList.add('closed');
  var b=el('button','ans-btn','答えと解説を開く');
  b.setAttribute('aria-expanded','false');
  b.addEventListener('click',function(){ var c=a.classList.toggle('closed'); b.textContent=c?'答えと解説を開く':'答えと解説を閉じる'; b.setAttribute('aria-expanded',c?'false':'true'); });
  var h=a.querySelector('h3,h4'); if(h) h.after(b); else a.prepend(b);
});

/* ---- スクロールで現れる（1回だけ） ---- */
var targets=main.querySelectorAll('.box,.point,.tip,.warn,.memo,.tc,.qz,figure,.tablewrap,main > table,.anim');
var io=null;
function revealAll(){ targets.forEach(function(t){t.classList.add('in');}); }
if('IntersectionObserver' in window){
  var fired=false;
  io=new IntersectionObserver(function(es){ fired=true; es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{rootMargin:'0px'});
  setTimeout(function(){ if(!fired) revealAll(); },2500);
  targets.forEach(function(t){
    if(t.parentElement && t.parentElement.closest('.rv')) return;
    t.classList.add('rv');
    t.querySelectorAll('tr').forEach(function(tr,i){ tr.style.setProperty('--i',Math.min(i,12)); });
    io.observe(t);
  });
}

/* ---- 章の地図と進み具合 ---- */
var hs=[].slice.call(main.querySelectorAll('h2')).filter(function(h){ return !h.classList.contains('tc-name') && !h.closest('.tc'); });
var map=null, links=[], hsSpy=[];
function setCur(k){
  links.forEach(function(a,i){ a.classList.toggle('cur',i===k); a.classList.toggle('read',i<k); });
  var a=links[k], side=a && a.closest('nav.side');
  if(a && side && side.scrollHeight>side.clientHeight){
    var ar=a.getBoundingClientRect(), sr=side.getBoundingClientRect();
    if(ar.top<sr.top+8) side.scrollTop-= (sr.top+8-ar.top);
    else if(ar.bottom>sr.bottom-8) side.scrollTop+= (ar.bottom-sr.bottom+8);
  }
}
if(hs.length>=2 && document.querySelector('nav.side a.cur')){
  map=el('nav','chmap'); map.appendChild(el('b',null,'この章の地図'));
  hs.forEach(function(h,i){
    if(!h.id) h.id='s'+(i+1);
    var a=el('a',null,h.textContent); a.href='#'+h.id; map.appendChild(a); links.push(a);
  });
  var cur=document.querySelector('nav.side a.cur');
  var side=document.querySelector('nav.side');
  if(cur && side && getComputedStyle(side).display!=='none') cur.after(map);
  else {
    var h1=main.querySelector('h1'), sub=h1&&h1.nextElementSibling;
    if(sub && !sub.classList.contains('subtitle')) sub=null;            // 「― クラウド・…」の副題は見出しから離さない
    if(h1) (sub||h1).after(map); else main.prepend(map);
    // スマホでは、たたんでおく（押すと開く）
    map.classList.add('fold'); var mb=map.querySelector('b'); mb.textContent='この章の地図（'+hs.length+'）'; mb.setAttribute('role','button'); mb.setAttribute('tabindex','0'); mb.setAttribute('aria-expanded','false');
    var tf=function(){ mb.setAttribute('aria-expanded',map.classList.toggle('open')?'true':'false'); };
    mb.addEventListener('click',tf); mb.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); tf(); } });
  }
}
// 地図がないページでも、左メニューにページ内の見出しへのリンクがあれば、それを追いかける
if(!links.length){
  [].forEach.call(document.querySelectorAll('nav.side a[href^="#"]'),function(a){
    var t=document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if(t){ links.push(a); hsSpy.push(t); }
  });
} else { hsSpy=hs; }
links.forEach(function(a,i){ a.addEventListener('click',function(){ setCur(i); }); });
var prog=document.getElementById('prog'), ticking=false;
function onScroll(){
  ticking=false;
  var d=document.documentElement, max=d.scrollHeight-d.clientHeight;
  if(prog) prog.style.width=(max>0?Math.min(100,d.scrollTop/max*100):0)+'%';
  if(!links.length) return;
  var k=0; for(var i=0;i<hsSpy.length;i++){ if(hsSpy[i].getBoundingClientRect().top<120) k=i; }
  if(max>0 && d.scrollTop>=max-2) k=hsSpy.length-1;
  setCur(k);
}
window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(onScroll);} },{passive:true});
onScroll();
// 印刷のときは全部開いて出す
var wasOpen=false;
window.addEventListener('beforeprint',function(){ wasOpen=body.classList.contains('openall'); body.classList.add('openall'); revealAll(); });
window.addEventListener('afterprint',function(){ if(!wasOpen) body.classList.remove('openall'); });
}catch(err){ root.classList.remove('js'); if(window.console) console.error(err); }
})();

/* ---- 読みやすさ調整（2026-12）：スマホで表をカードに、上のバーを1段に ---- */
(function(){
'use strict';
try{
var main=document.querySelector('main'); if(!main) return;
function txt(c){ return (c.textContent||'').replace(/\s+/g,' ').trim(); }

/* 表：見出し行の文字を各マスに配り、カード表示・横スクロール表示の目印を付ける */
main.querySelectorAll('table').forEach(function(t){
  if(t.closest('.anim')) return;
  var rows=[].slice.call(t.rows); if(!rows.length) return;
  var head=null, start=0;
  if(t.tHead && t.tHead.rows.length===1){ head=t.tHead.rows[0]; start=rows.indexOf(head)+1; }
  else if([].every.call(rows[0].cells,function(c){return c.tagName==='TH';}) && rows.length>1){ head=rows[0]; start=1; }
  var cols=0, spans=false, total=0, n=0, maxLen=0;
  rows.forEach(function(r){ cols=Math.max(cols,r.cells.length); [].forEach.call(r.cells,function(c){ if(c.rowSpan>1||c.colSpan>1) spans=true; }); });
  rows.slice(start).forEach(function(r){ [].forEach.call(r.cells,function(c){ var l=txt(c).length; total+=l; n++; if(l>maxLen) maxLen=l; }); });
  var avg=n?total/n:0;
  // 短いマスは折り返さない（「ページ」「7-1」などが1文字ずつ割れるのを防ぐ）
  rows.forEach(function(r){ [].forEach.call(r.cells,function(c){ var s=txt(c); if(s.length>0 && s.length<=6 && !/\s/.test(s)) c.classList.add('nw'); }); });
  var same=head && rows.slice(start).every(function(r){ return r.cells.length===head.cells.length; });
  // 数字や短い言葉だけの表は、見比べやすいように表のまま（文字だけ小さく）
  if(head && !spans && same && cols>=3 && cols<=4 && maxLen<=16 && avg<=9){ t.classList.add('tfit'); }
  else if(head && !spans && same && cols>=3 && (avg>=5 || maxLen>=16)){
    var labels=[].map.call(head.cells,txt);
    head.classList.add('t-head');
    rows.slice(start).forEach(function(r){ [].forEach.call(r.cells,function(c,i){
      if(labels[i]==='□') c.classList.add('chkc'); else if(labels[i]) c.setAttribute('data-label',labels[i]);
      // 中身を1つにまとめる（太字などが混ざると、カードの中で別の段に割れるため）
      if(c.childNodes.length>1 || (c.firstElementChild)){ var w=document.createElement('div'); w.className='cellw'; while(c.firstChild) w.appendChild(c.firstChild); c.appendChild(w); }
    }); });
    t.classList.add('tcard');
  } else if(cols>=4){
    t.classList.add('tscroll');
  }
});
/* 横にはみ出す表にだけ「横にスクロールできます」を出す */
var hinted=[];
main.querySelectorAll('table').forEach(function(t){
  var h=document.createElement('div'); h.className='tscroll-hint'; h.textContent='← 表は横にスクロールできます →';
  t.after(h); hinted.push([t,h]);
});
function checkHints(){ hinted.forEach(function(p){ var t=p[0]; p[1].style.display=(t.offsetParent && t.scrollWidth>t.clientWidth+4 && getComputedStyle(t).display!=='table')?'block':'none'; }); }
var rt=null; window.addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(checkHints,150); });
document.addEventListener('click',function(){ setTimeout(checkHints,50); });
checkHints(); setTimeout(checkHints,600);

/* 上のバー：スマホではボタンを「表示」メニューにしまう */
var hdr=document.querySelector('header.top');
if(hdr && !document.getElementById('tgmenu')){
  var mb=document.createElement('button'); mb.id='tgmenu'; mb.type='button'; mb.textContent='表示 ▾';
  mb.setAttribute('aria-expanded','false'); mb.title='表示の切り替えボタンを出す';
  var res=document.getElementById('res'); hdr.insertBefore(mb,res||null);
  mb.addEventListener('click',function(e){ e.stopPropagation(); var o=hdr.classList.toggle('open'); mb.setAttribute('aria-expanded',o?'true':'false'); mb.textContent=o?'閉じる ▴':'表示 ▾'; });
}
}catch(err){ if(window.console) console.error(err); }
})();

/* ---- 修正ハイライト：最初は出さない（ボタンで出せる。選んだ状態はページをまたいで覚える） ---- */
(function(){
try{
var b=document.body, show=false;
try{ show=localStorage.getItem('kb-showfix')==='1'; }catch(e){}
b.classList.toggle('nofix',!show);
var btn=document.getElementById('tgfix');
function sync(){ if(btn) btn.setAttribute('aria-pressed',b.classList.contains('nofix')?'false':'true'); }
sync();
if(btn) btn.addEventListener('click',function(){ setTimeout(function(){ sync(); try{ localStorage.setItem('kb-showfix',b.classList.contains('nofix')?'0':'1'); }catch(e){} },0); });
}catch(err){}
})();
