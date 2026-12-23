// トップページ：続きから・今日やること・巻ごとの進み具合・記録の引き継ぎ
(function(){
'use strict';
var P=window.PLAYER, $=function(i){ return document.getElementById(i); }, opened=false;
var links=[].slice.call(document.querySelectorAll('.vl li a')), names={}, order=[];
links.forEach(function(a){ var p=a.getAttribute('href'); names[p]=a.textContent; if(/\/ch/.test(p)) order.push(p); });
function vol(p){ return (p.match(/^vol(\d+)/)||[])[1]; }
function draw(){
  var r=P.load(), R=P.loadR(), T=P.loadT(), now=Date.now();
  function row(id,n,unit,zero){ var a=$(id); a.classList.toggle('zero',!n); a.querySelector('em').textContent=n?n+unit:zero; }
  row('tdDrill',Object.keys(r.s).filter(function(k){ return P.isDue(r.s[k],now); }).length,'問','なし');
  row('tdTango',Object.keys(T.m).filter(function(k){ return P.isDue(T.m[k],now); }).length,'語','なし');
  // 続きから：最後に開いた章。読み終えていたら次の章
  var last=R.last&&names[R.last.p]?R.last.p:null, go=last, c=$('resume');
  if(last&&R.done[last]>0){ var i=order.indexOf(last), nx=order.slice(i+1).filter(function(p){ return !(R.done[p]>0); })[0]; go=nx||null; }
  if(!last) go=order[0];
  c.hidden=!go;
  if(go){ var pc=R.pos[go]?Math.round(R.pos[go][0]*100):0; c.href=go; $('rsLab').textContent=(!last?'ここから始める':go===last?'続きから読む':'次の章')+'　第'+vol(go)+'巻'; $('rsName').textContent=names[go]; $('rsFill').style.width=pc+'%'; }
  links.forEach(function(a){ a.classList.toggle('done',R.done[a.getAttribute('href')]>0); });
  document.querySelectorAll('.vl details[data-v]').forEach(function(d){
    var a=[].slice.call(d.querySelectorAll('li a')).filter(function(x){ return /\/ch/.test(x.getAttribute('href')); }), n=a.filter(function(x){ return x.classList.contains('done'); }).length;
    d.querySelector('.vc').textContent=n+' / '+a.length+'章'; d.querySelector('.pbar i').style.width=(n/a.length*100)+'%'; d.classList.toggle('full',n===a.length);
    if(!opened&&last&&d.dataset.v===vol(go||last)) { d.open=true; }
  });
  opened=true;
}
var ST={wait:'記録の保存先を確かめています…',save:'記録をそろえています…',on:'✓ 記録は、同じアカウントのスマホとPCで自動でそろいます',err:'いまは記録をそろえられません（この端末には保存しています）。あとで自動でやり直します',none:'記録はこの端末だけに保存しています。別の端末に移すときは、下の「引き継ぎコード」を使ってください'};
function sync(s){ $('syncst').textContent=ST[s]||ST.none; }
document.addEventListener('kouryaku:sync',function(e){ sync(e.detail); }); document.addEventListener('kouryaku:synced',draw);
window.addEventListener('pageshow',function(e){ if(e.persisted) draw(); });
$('kOut').addEventListener('click',function(){ var t=$('kBox'); t.value=P.exportCode(); t.focus(); t.select(); var ok=function(){ $('kMsg').textContent='コピーしました。別の端末のこのページで貼り付けて「読み込む」を押してください'; }, no=function(){ $('kMsg').textContent='上のコードを全部選んでコピーしてください'; };
  try{ navigator.clipboard.writeText(t.value).then(ok,no); }catch(e){ no(); } });
$('kIn').addEventListener('click',function(){ $('kMsg').textContent=P.importCode($('kBox').value)?'読み込みました。今の記録と合わせてあります':'コードが正しくありません。KOURYAKU1: から始まる全部を貼り付けてください'; draw(); });
sync(P.syncState()); draw();
if(location.hash==='#shikaku'){ var d=document.querySelector('#shikaku'); if(d) d.open=true; }
})();
