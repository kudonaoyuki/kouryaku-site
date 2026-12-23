// 検索：まず見出しと用語（軽い）から探し、「本文からも探す」を押したときだけ本文のデータを巻ごとに読む
(function(){
var root=(typeof ROOT==='string'?ROOT:''), got={}, KS=window.KS=window.KS||{toc:null,full:{}};
function load(src){ if(got[src]) return got[src]; got[src]=new Promise(function(ok,ng){ var s=document.createElement('script'); s.src=root+src; s.onload=ok; s.onerror=function(){ got[src]=null; ng(); }; document.head.appendChild(s); }); return got[src]; }
var q=document.getElementById('q'), r=document.getElementById('res'); 
function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}); }
function hitRow(u,t,sn,s){ var i=sn.toLowerCase().indexOf(s), x=esc(sn); if(i>=0) x=esc(sn.slice(0,i))+'<b>'+esc(sn.slice(i,i+s.length))+'</b>'+esc(sn.slice(i+s.length)); return '<a href="'+root+esc(u)+'">'+esc(t)+(sn?'<small>'+x+'</small>':'')+'</a>'; }
var run=0;
function show(h){ r.innerHTML=h; r.style.display='block'; }
function key(){ return q.value.trim().toLowerCase(); }
function short(s){
  var out=[], n=0, seen={};
  KS.toc.w.forEach(function(w){ if(n<8&&w[0].toLowerCase().indexOf(s)>=0){ n++; out.push(hitRow(w[2],'用語：'+w[0],w[1],s)); } });
  KS.toc.p.forEach(function(p){ if(out.length>=30) return; if(p[1].toLowerCase().indexOf(s)>=0){ seen[p[0]]=1; out.push(hitRow(p[0],p[1],'',s)); }
    (p[2]||[]).forEach(function(h){ if(out.length<30&&h[1].toLowerCase().indexOf(s)>=0) out.push(hitRow(p[0]+(h[0]?'#'+h[0]:''),p[1],h[1],s)); }); });
  return out;
}
function onInput(){
  var s=key(), my=++run; if(!s){ r.style.display='none'; return; }
  if(!KS.toc) show('<p class="res-n">読み込み中…</p>');
  load('search/toc.js').then(function(){
    if(my!==run) return; var out=short(s);
    show((out.join('')||'<p class="res-n">見出しと用語には見つかりませんでした</p>')+(s.length>=2?'<button type="button" id="resfull">本文からも探す</button>':''));
    var b=document.getElementById('resfull'); if(b) b.addEventListener('click',function(){ full(s); });
  },function(){ show('<p class="res-n">検索データを読み込めませんでした。通信を確認してください</p>'); });
}
function full(s){
  var my=++run, files=KS.toc.f.slice(), cur=(document.body.getAttribute('data-p')||'').split('/')[0], out=[], all=files.length;
  files.sort(function(a,b){ return (b===cur)-(a===cur); });      // 今読んでいる巻から先に探す
  (function step(){
    if(my!==run) return;
    if(!files.length||out.length>=40){ show(out.join('')||'<p class="res-n">本文にも見つかりませんでした</p>'); return; }
    var f=files.shift(); show(out.join('')+'<p class="res-n">本文を探しています… '+(all-files.length)+'/'+all+'</p>');
    load('search/'+f+'.js').then(function(){
      (KS.full[f]||[]).forEach(function(d){ if(out.length>=40) return; var i=d[2].toLowerCase().indexOf(s); if(i>=0) out.push(hitRow(d[0],d[1],d[2].slice(Math.max(0,i-20),i+50),s)); }); step();
    },step);
  })();
}
if(q&&r){
  q.setAttribute('aria-label','全巻から検索'); q.addEventListener('focus',function(){ load('search/toc.js').catch(function(){}); if(key()&&r.innerHTML) r.style.display='block'; });
  var tm=null; q.addEventListener('input',function(){ clearTimeout(tm); tm=setTimeout(onInput,120); });
  document.addEventListener('click',function(e){ if(!e.target.closest('#res,#q')) r.style.display='none'; });
  q.addEventListener('keydown',function(e){ if(e.key==='Escape'){ r.style.display='none'; q.blur(); } });
}
var tg=document.getElementById('tgfix'); tg&&tg.addEventListener('click',function(){ document.body.classList.toggle('nofix'); });
// 章のページだけ：図の「▶ 順番に見る」と、本文の色分け
if(/^vol/.test(document.body.getAttribute('data-p')||'')) ['figplay.js','hl.js'].forEach(function(f){ var s=document.createElement('script'); s.src=root+f; document.head.appendChild(s); });
})();
