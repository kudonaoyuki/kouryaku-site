// 問題集：4択。範囲を選び、忘れたころにもう一度出す（間隔は player.js の grade）
(function(){
'use strict';
var P=window.PLAYER, ALL=window.DRILL||[], BY={}, VOLQ={};
ALL.forEach(function(d){ BY[d.id]=d; (VOLQ[d.v]=VOLQ[d.v]||[]).push(d.id); });
var VOLS=Object.keys(VOLQ).map(Number).sort(function(a,b){return a-b;});
var $=function(id){return document.getElementById(id);};
var rec=P.load();
function save(){ P.save(rec); }
/* ---- 範囲 ---- */
var VN=['','ネットワーク','コンピューター','セキュリティ','プログラミング','データベース','Linux・クラウド','システム開発','経営・法務','データ分析','AI','デザイン','AWS入門','支援士','AWS設計','高度試験','実践編'];
var SETS=[['all','全部','第1〜16巻',function(){return true;}],['fe','基本情報だけ','第1〜11巻',function(v){return v<=11;}]];
var scope='all'; try{ scope=localStorage.getItem('kb-scope')||'all'; }catch(e){}
function inScope(d){ for(var k=0;k<SETS.length;k++) if(SETS[k][0]===scope) return SETS[k][3](d.v); return String(d.v)===scope; }
function scopeName(){ for(var k=0;k<SETS.length;k++) if(SETS[k][0]===scope) return SETS[k][1]+'（'+SETS[k][2]+'）'; return '第'+scope+'巻 '+VN[+scope]; }
if(!ALL.some(inScope)) scope='all';
function pool(){ return ALL.filter(inScope).map(function(d){return d.id;}); }
function solved(id){ var e=rec.s[id]; return !!e&&(e[0]+e[1])>0; }
function wrongIds(){ return pool().filter(function(id){ return rec.s[id]&&rec.s[id][5]; }); }
function dueIds(){ var now=Date.now(); return pool().filter(function(id){ return P.isDue(rec.s[id],now); }).sort(function(a,b){ return rec.s[a][4]-rec.s[b][4]; }); }
function newIds(){ return pool().filter(function(id){ return !solved(id); }); }
function reduced(){ return document.body.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }
function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

/* ---- 最初の画面 ---- */
var mode='auto', n=10;
function radio(group,btn){ group.querySelectorAll('[role=radio]').forEach(function(b){ b.setAttribute('aria-checked',b===btn?'true':'false'); }); }
document.querySelectorAll('.opt').forEach(function(b){
  b.addEventListener('click',function(){ if(b.getAttribute('aria-disabled')==='true') return; mode=b.dataset.mode; radio(b.parentNode,b); refresh(); });
});
document.querySelectorAll('.seg button').forEach(function(b){
  b.addEventListener('click',function(){ n=+b.dataset.n; radio(b.parentNode,b); refresh(); });
});
function refresh(){
  rec=P.load();
  var ok=0,ng=0; Object.keys(rec.s).forEach(function(id){ if(!BY[id]||!inScope(BY[id])) return; ok+=rec.s[id][0]; ng+=rec.s[id][1]; });
  var w=wrongIds().length, due=dueIds().length, fresh=newIds().length, all=pool().length, good=pool().filter(function(id){ var s=rec.s[id]; return s&&s[0]>0; }).length;
  $('stDone').innerHTML=(all-fresh)+'<small>/'+all+'</small>';
  $('stRate').textContent=(ok+ng)?Math.round(ok*100/(ok+ng))+'%':'–';
  $('stDue').textContent=due+'問';
  $('meterFill').style.width=(all?good/all*100:0)+'%'; $('meterTxt').textContent=scopeName()+'の'+all+'問のうち、'+good+'問に正解しました';
  $('scopeNow').textContent=scopeName()+'・'+all+'問';
  document.querySelectorAll('#scopes button').forEach(function(b){ b.setAttribute('aria-checked',b.dataset.v===scope?'true':'false'); });
  $('autoSub').textContent=due?'復習 '+Math.min(due,n)+'問'+(due<n&&fresh?' ＋ 新しい問題 '+Math.min(fresh,n-due)+'問':''):fresh?'今日の復習はありません。新しい問題を出します':'今日の復習はありません。前に解いた問題から出します';
  $('dueSub').textContent=due?due+'問。忘れかけたころにもう一度解くと、覚えやすくなります':'今日の分はありません';
  $('newSub').textContent=fresh?'残り '+fresh+'問':'この範囲は全部解きました';
  $('wrongSub').textContent=w?w+'問。日をあけて2回正解すると、リストから外れます':'まだありません。間違えるとここにたまります';
  [['due',due],['new',fresh],['wrong',w]].forEach(function(x){ var b=document.querySelector('.opt[data-mode='+x[0]+']'); b.setAttribute('aria-disabled',x[1]?'false':'true');
    if(!x[1]&&mode===x[0]){ mode='auto'; radio(b.parentNode,document.querySelector('.opt[data-mode=auto]')); } });
  $('startNote').textContent=P.canSave()?'':'この端末では記録を保存できないため、正解の数や間違いリストは残りません';
  var vb=$('vols'); vb.innerHTML='';
  VOLS.forEach(function(v){
    var c=VOLQ[v].filter(function(id){ var s=rec.s[id]; return s&&s[0]>0; }).length, all=VOLQ[v].length, done=c===all;
    var el=document.createElement('div'); el.className='vol'+(done?' got':'');
    el.innerHTML='<b>'+v+'</b><i style="--p:'+(c/all*100)+'%"></i><span>'+c+'/'+all+'</span>';
    el.title='第'+v+'巻：'+c+' / '+all+'問 正解ずみ';
    vb.appendChild(el);
  });
}
/* ---- 出題 ---- */
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function pick(){
  if(mode==='wrong') return shuffle(wrongIds()).slice(0,n);
  if(mode==='due') return shuffle(dueIds().slice(0,n));
  if(mode==='new') return shuffle(newIds()).slice(0,n);
  // おまかせ：今日の復習 → 新しい問題 → 前に解いた問題（古い順）
  var a=dueIds().slice(0,n); if(a.length<n) a=a.concat(shuffle(newIds()).slice(0,n-a.length));
  if(a.length<n){ var has={}; a.forEach(function(id){has[id]=1;}); a=a.concat(pool().filter(function(id){return !has[id]&&solved(id);}).sort(function(x,y){return rec.s[x][2]-rec.s[y][2];}).slice(0,n-a.length)); }
  return shuffle(a);
}
var list=[], i=0, score=0, missed=[], answered=false, lastSet=null;

function show(view){ ['home','play','done'].forEach(function(v){ $(v).hidden=(v!==view); }); window.scrollTo(0,0); }
function startWith(ids,keepMode){
  if(!ids.length) return;
  rec=P.load();
  list=ids; i=0; score=0; missed=[];
  lastSet={mode:mode,n:n};
  show('play'); render(false);
}
function volName(d){ return d.c.replace(/^(第\d+巻)\s*/,'$1 '); }

function render(animate){
  var d=BY[list[i]], card=$('card');
  answered=false; card.classList.remove('answered');
  $('count').textContent=(i+1)+' / '+list.length;
  $('score').textContent='正解 '+score;
  $('fill').style.width=(i/list.length*100)+'%';
  $('src').textContent=volName(d); $('src').href=d.p;
  // 本の中の番号（問2など）ではなく、この回の何問目かを見せる
  var lab='第'+(i+1)+'問'+(d.q==='ボス'?'（章末のまとめ問題）':'');
  $('stem').innerHTML=d.s.replace(/<strong>[^<]*<\/strong>/,'<strong>'+lab+'</strong>')+(d.f?'<div class="ctx">'+d.f+'</div>':'');
  if(d.f&&window.KBZOOM) KBZOOM($('stem'));
  var box=$('choices'); box.innerHTML='';
  d.ch.forEach(function(c){
    var b=document.createElement('button'); b.className='ch'; b.type='button'; b.dataset.k=c[0]; b.innerHTML=c[1];
    b.addEventListener('click',function(){ answer(c[0]); });
    box.appendChild(b);
  });
  $('fb').hidden=true; $('next').hidden=true;
  if(animate){ card.classList.remove('out','go'); card.classList.add('in'); void card.offsetWidth; card.classList.remove('in'); card.classList.add('go'); }
}
function answer(k){
  if(answered) return; answered=true;
  var d=BY[list[i]], ok=(k===d.a), card=$('card');
  card.classList.add('answered');
  $('choices').querySelectorAll('.ch').forEach(function(b){
    b.disabled=true;
    if(b.dataset.k===d.a) b.classList.add('ok'); else if(b.dataset.k===k) b.classList.add('ng');
  });
  var had=rec.s[d.id], hadWrong=!!(had&&had[5]), s=P.grade(had,ok); rec.s[d.id]=s;
  var note='';
  if(ok){
    score++;
    var days=Math.max(0,Math.ceil((s[4]-Date.now())/864e5));
    if(hadWrong&&!s[5]) note='間違いリストから外しました';
    else note=hadWrong?'明日もう一度出します。日をあけて正解すると、間違いリストから外れます':(days>0?'次は'+(days)+'日後ごろに、復習として出します':'');
  }else{
    missed.push(d.id); note='間違いリストに入れました。今日の復習にも、もう一度出ます';
    if(navigator.vibrate) try{ navigator.vibrate(12); }catch(e){}
  }
  save();
  var v=$('verdict'); v.className='verdict '+(ok?'ok':'ng');
  var right=d.ch.filter(function(c){return c[0]===d.a;})[0][1];
  v.innerHTML=(ok?'正解！':'ちがいます')+(ok?'':'<span class="right"><i>正解</i>'+right+'</span>')+(note?'<small>'+note+'</small>':'');
  $('exp').innerHTML=d.e||'<p>解説はこの章のページにあります。</p>';
  $('readmore').href=d.p;
  $('score').textContent='正解 '+score;
  $('fill').style.width=((i+1)/list.length*100)+'%';
  $('fb').hidden=false;
  var nx=$('next'); nx.hidden=false; nx.textContent=(i+1<list.length)?'次の問題へ':'結果を見る';
  // 解説が画面の外に隠れないように、正誤のところまで動かす
  requestAnimationFrame(function(){ $('fb').scrollIntoView({block:'start',behavior:reduced()?'auto':'smooth'}); });
}
function next(){
  if(!answered) return;
  if(i+1>=list.length){ finish(); return; }
  var card=$('card'); i++;
  if(reduced()){ render(false); window.scrollTo(0,0); return; }
  card.classList.remove('go','in'); card.classList.add('out');
  setTimeout(function(){ card.classList.remove('out'); window.scrollTo(0,0); render(true); },200);
}
function finish(){
  save(); var r=score/list.length;
  $('dScore').textContent=score; $('dTotal').textContent=' / '+list.length;
  $('dMsg').textContent=r===1?'全問正解です。':r>=.8?'よくできています。間違えた問題だけ、もう一度。':r>=.5?'半分以上できています。間違えた問題を解き直すと定着します。':'まずは間違えた問題の解説と、その章を読み直しましょう。';
  var box=$('dWrong'); box.innerHTML='';
  missed.forEach(function(id){
    var d=BY[id], a=document.createElement('a'); a.href=d.p; a.target='_blank'; a.rel='noopener';
    var tmp=document.createElement('div'); tmp.innerHTML=d.s; var t=tmp.textContent.trim();
    a.innerHTML='<small></small>'; a.firstChild.textContent=volName(d); a.appendChild(document.createTextNode(t.length>70?t.slice(0,70)+'…':t));
    box.appendChild(a);
  });
  $('dWrongH').hidden=!missed.length; box.hidden=!missed.length; $('redo').hidden=!missed.length;
  show('done');
}

$('start').addEventListener('click',function(){ startWith(pick()); });
$('next').addEventListener('click',next);
$('quit').addEventListener('click',function(){ save(); refresh(); show('home'); });
$('again').addEventListener('click',function(){ mode=lastSet.mode; n=lastSet.n; refresh(); startWith(pick()); });
$('redo').addEventListener('click',function(){ startWith(shuffle(missed.slice())); });
$('home2').addEventListener('click',function(){ refresh(); show('home'); });
P.confirmBtn($('reset'),'本当に消しますか？ 元に戻せません（もう一度押すと消えます）',function(){ P.reset(); refresh(); });
$('scopes').addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; scope=b.dataset.v; try{ localStorage.setItem('kb-scope',scope); }catch(x){} refresh(); });
document.addEventListener('kouryaku:synced',function(){ if(!$('home').hidden) refresh(); });
document.addEventListener('keydown',function(e){
  if($('play').hidden) return;
  var tg=e.target.tagName; if(tg==='INPUT'||tg==='BUTTON'||tg==='A') return;
  var m={'1':0,'2':1,'3':2,'4':3}[e.key];
  if(m!=null&&!answered){ var b=$('choices').children[m]; if(b) b.click(); }
  else if((e.key==='Enter'||e.key===' ')&&answered){ e.preventDefault(); next(); }
});
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) document.body.classList.add('calm');
(function(){ // 範囲のボタン
  var h=''; SETS.forEach(function(s){ var c=ALL.filter(function(x){return s[3](x.v);}).length; h+='<button type="button" role="radio" class="wide" data-v="'+s[0]+'"><b>'+s[1]+'</b><small>'+s[2]+'・'+c+'問</small></button>'; });
  VOLS.forEach(function(v){ h+='<button type="button" role="radio" data-v="'+v+'"><b>第'+v+'巻</b><small>'+VN[v]+'</small><small>'+VOLQ[v].length+'問</small></button>'; });
  $('scopes').innerHTML=h;
})();
if(location.hash==='#review') mode='due', radio(document.querySelector('.opt').parentNode,document.querySelector('.opt[data-mode=due]'));
refresh();
})();
