// 単語帳：表に用語、裏に一言の意味。下の4択で正しい意味を選ぶ。忘れたころにもう一度出す（間隔は player.js の grade）
(function(){
'use strict';
var D=window.TANGO||[], P=window.PLAYER;
var VN=['','ネットワーク','コンピューター','セキュリティ','プログラミング','データベース','Linux・クラウド','システム開発','経営・法務','データ分析','AI','デザイン','AWS入門','支援士','AWS設計','高度試験','実践編'];
function $(id){ return document.getElementById(id); }
function esc(t){ return String(t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function href(r){ return 'vol'+r[2]+'/'+r[3]+'.html'; }
function volLabel(v){ return '第'+v+'巻 '+VN[v]; }

// 記録：rec.m[用語]=[正解,間違い,最後の時刻,段,次に出す時刻,「まだ」]。日をあけて正解すると「覚えた」になる
var rec=P.loadT(), canSave=P.canSave();
function save(){ P.saveT(rec); }
function state(t){ var e=rec.m[t]; return !e?'new':(e[3]>=2&&!e[5])?'known':'not'; }

var vol=0, mode='auto', n=10;           // 0=全巻
var list=[], i=0, score=0, missed=[], answered=false, lastSet=null;

// ===== 最初の画面 =====
function counts(rows){
  var c={known:0,not:0,fresh:0,due:0,all:rows.length}, now=Date.now();
  rows.forEach(function(r){ var s=state(r[0]); c[s==='new'?'fresh':s]++; if(P.isDue(rec.m[r[0]],now)) c.due++; });
  return c;
}
function inRange(){ return D.filter(function(r){ return !vol||r[2]===vol; }); }
function buildVols(){
  var box=$('vols'), per={};
  D.forEach(function(r){ per[r[2]]=(per[r[2]]||0)+1; });
  var h='<button role="radio" class="all" data-v="0" aria-checked="true"><b>全巻</b><small>'+D.length+'語</small></button>';
  for(var v=1;v<=16;v++){ if(per[v]) h+='<button role="radio" data-v="'+v+'" aria-checked="false"><b>第'+v+'巻</b><small>'+esc(VN[v])+'</small><small>'+per[v]+'語</small></button>'; }
  box.innerHTML=h;
  box.querySelectorAll('button').forEach(function(b){
    b.addEventListener('click',function(){ vol=+b.dataset.v; box.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-checked',x===b?'true':'false'); }); refresh(); });
  });
}
function refresh(){
  rec=P.loadT(); var c=counts(inRange());
  $('stKnown').textContent=c.known; $('stNot').textContent=c.not; $('stNew').textContent=c.fresh;
  $('meterFill').style.width=(c.all?c.known/c.all*100:0)+'%';
  $('meterTxt').textContent=(vol?volLabel(vol):'全巻')+'の'+c.all+'語のうち、'+c.known+'語を覚えました'+(c.known===c.all&&c.all?'。全部覚えました！':'');
  $('volNow').textContent=vol?volLabel(vol):'全巻';
  $('autoSub').textContent=c.due?'復習 '+Math.min(c.due,n)+'語'+(c.due<n&&c.fresh?' ＋ 新しい単語 '+Math.min(c.fresh,n-c.due)+'語':''):c.fresh?'今日の復習はありません。新しい単語を出します':'今日の復習はありません。前の単語から出します';
  $('dueSub').textContent=c.due?c.due+'語。忘れかけたころにもう一度見ると覚えやすくなります':'今日の分はありません';
  $('notSub').textContent=c.not?c.not+'語。日をあけてもう一度正解すると「覚えた」に移ります':'今の範囲にはありません';
  $('startNote').textContent=canSave?'':'この画面では記録を保存できません（プライベートブラウズなど）';
}
function radio(sel,attr,cb){
  document.querySelectorAll(sel).forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll(sel).forEach(function(x){ x.setAttribute('aria-checked',x===b?'true':'false'); });
      cb(b.getAttribute(attr));
    });
  });
}
radio('.opt[data-mode]','data-mode',function(v){ mode=v; });
radio('.seg [data-n]','data-n',function(v){ n=+v; refresh(); });

function pickList(){
  var rows=inRange(), now=Date.now(), due=rows.filter(function(r){ return P.isDue(rec.m[r[0]],now); }).sort(function(a,b){ return rec.m[a[0]][4]-rec.m[b[0]][4]; });
  if(mode==='due') return shuffle(due.slice(0,n));
  if(mode==='not') return shuffle(rows.filter(function(r){ return state(r[0])==='not'; })).slice(0,n);
  // おまかせ：今日の復習 → 新しい単語 → 前の単語（古い順）
  var a=due.slice(0,n), has={};
  if(a.length<n) a=a.concat(shuffle(rows.filter(function(r){ return !rec.m[r[0]]; })).slice(0,n-a.length));
  a.forEach(function(r){ has[r[0]]=1; });
  if(a.length<n) a=a.concat(rows.filter(function(r){ return rec.m[r[0]]&&!has[r[0]]; }).sort(function(x,y){ return rec.m[x[0]][2]-rec.m[y[0]][2]; }).slice(0,n-a.length));
  return shuffle(a);
}

// ===== 出題 =====
function show(id){ ['home','play','done'].forEach(function(x){ $(x).hidden=(x!==id); }); window.scrollTo(0,0); }
function start(rows){
  if(!rows.length){ $('startNote').textContent=mode==='auto'?'この範囲に単語がありません':'この出し方で出せる単語はありません。「おまかせ」を選んでください'; return; }
  list=rows; i=0; score=0; missed=[];
  show('play'); render();
}
// まぎらわしい意味を3つ選ぶ（同じ巻の用語を優先。長さも近いものにする）
function distractors(r){
  var norm=function(s){ return s.replace(/[。、\s]/g,''); }, used={}, out=[], same=D.filter(function(c){ return c[2]===r[2]; });
  used[norm(r[1])]=1;
  for(var t=0;t<240&&out.length<3;t++){
    var src=(t<120&&same.length>8)?same:D, c=src[Math.floor(Math.random()*src.length)], ratio=c[1].length/r[1].length;
    if(c[0]===r[0]||used[norm(c[1])]||c[1].indexOf(r[0])>=0) continue;
    if(t<180&&(ratio<.55||ratio>1.8)) continue;
    used[norm(c[1])]=1; out.push(c);
  }
  return out;
}
var card=$('fcard'), choiceKey='';
function render(){
  var r=list[i];
  answered=false;
  card.classList.remove('flip','ok','ng','in');
  card.style.transition='none'; void card.offsetWidth; card.style.transition='';
  $('fVol').textContent=$('bVol').textContent=volLabel(r[2]);
  $('fTerm').textContent=r[0]; $('fTerm').classList.toggle('long',r[0].length>14);
  $('bTerm').textContent=r[0]; $('bMean').textContent=r[1];
  card.classList.add('in');
  $('count').textContent=(i+1)+' / '+list.length;
  $('score').textContent='正解 '+score;
  $('fill').style.width=(i/list.length*100)+'%';
  var opts=shuffle([[1,r[1]]].concat(distractors(r).map(function(c){ return [0,c[1],c[0]]; }))), box=$('choices');
  box.innerHTML=''; box.classList.remove('done');
  opts.forEach(function(o,j){
    var b=document.createElement('button'); b.type='button'; b.className='ch'; b.dataset.ok=o[0];
    b.innerHTML='<i>'+'ABCD'.charAt(j)+'</i><span>'+esc(o[1])+(o[2]?'<em class="who">これは「<b>'+esc(o[2])+'</b>」の意味です</em>':'')+'</span>';
    b.addEventListener('click',function(){ answer(b); });
    box.appendChild(b);
  });
  $('qTxt').textContent='正しい意味はどれ？'; $('qTxt').className='tg-q';
  $('readmore').hidden=true; $('next').hidden=true;
}
function finishCard(ok,picked){
  answered=true;
  var r=list[i];
  $('choices').classList.add('done');
  $('choices').querySelectorAll('.ch').forEach(function(b){
    b.disabled=true;
    if(b.dataset.ok==='1') b.classList.add('ok'); else if(b===picked) b.classList.add('ng');
  });
  card.classList.remove('in'); card.classList.add('flip',ok?'ok':'ng');
  rec.m[r[0]]=P.grade(rec.m[r[0]],ok); save();
  if(ok){
    score++; $('qTxt').textContent='正解！';
  }else{
    missed.push(r);
    $('qTxt').textContent=picked?'ざんねん。緑が正しい意味です':'緑が正しい意味です。「まだ」に入れました。あとでもう一度出ます';
  }
  $('qTxt').className='tg-q '+(ok?'ok':'ng');
  $('score').textContent='正解 '+score;
  var rm=$('readmore'); rm.href=href(r); rm.hidden=false;
  $('next').hidden=false; $('next').textContent=(i+1<list.length)?'次のカード':'結果を見る';
  $('next').focus({preventScroll:true});
  requestAnimationFrame(function(){ var g=$('choices').querySelector('.ok'), t=g.getBoundingClientRect(); if(t.bottom>innerHeight-90||t.top<60) g.scrollIntoView({block:'center',behavior:'smooth'}); });
}
function answer(b){ if(answered) return; finishCard(b.dataset.ok==='1',b); }
card.addEventListener('click',function(){
  if(!answered){ finishCard(false,null); return; }
  card.classList.toggle('flip');
});
function next(){ if(++i<list.length) render(); else done(); }
$('next').addEventListener('click',next);
$('quit').addEventListener('click',function(){ show('home'); refresh(); });
$('start').addEventListener('click',function(){ lastSet={vol:vol,mode:mode,n:n}; start(pickList()); });

// ===== 結果 =====
function done(){
  $('fill').style.width='100%';
  var t=list.length, rate=score/t;
  $('dScore').textContent=score; $('dTotal').textContent=' / '+t;
  $('dMsg').textContent=rate===1?'全問正解！ この調子で次の範囲へ':rate>=.8?'あと少しで全部覚えられます':rate>=.5?'半分以上できました。まちがえた単語をもう一度見ておきましょう':'最初はこれで大丈夫。何回かめくるうちに覚えます';
  $('redo').hidden=!missed.length; $('dWrongH').hidden=!missed.length; $('dWrong').hidden=!missed.length;
  $('dWrong').innerHTML=missed.map(function(r){ return '<a href="'+href(r)+'"><small>'+esc(volLabel(r[2]))+'</small><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></a>'; }).join('');
  show('done');
}
$('again').addEventListener('click',function(){ start(pickList()); });
$('redo').addEventListener('click',function(){ start(shuffle(missed.slice())); });
$('home2').addEventListener('click',function(){ show('home'); refresh(); });
P.confirmBtn($('reset'),'本当に消しますか？（もう一度押すと消えます）',function(){ P.resetT(); refresh(); });
document.addEventListener('kouryaku:synced',function(){ if(!$('home').hidden) refresh(); });

// キーボード：1〜4（A〜D）で選ぶ、スペースでめくる、Enterで次へ
document.addEventListener('keydown',function(e){
  if($('play').hidden||(e.target&&e.target.tagName==='INPUT')) return;
  var k=(e.key||'').toLowerCase(), bs=$('choices').querySelectorAll('.ch');
  var j='1234'.indexOf(k); if(j<0) j='abcd'.indexOf(k);
  if(k.length===1&&j>=0&&bs[j]){ answer(bs[j]); e.preventDefault(); }
  else if(k===' '&&e.target===document.body){ card.click(); e.preventDefault(); }
  else if(k==='enter'&&answered&&e.target!==$('next')){ next(); e.preventDefault(); }
});

buildVols(); if(location.hash==='#review'&&counts(D).due){ mode='due'; document.querySelectorAll('.opt[data-mode]').forEach(function(x){ x.setAttribute('aria-checked',x.dataset.mode==='due'?'true':'false'); }); } refresh();
})();
