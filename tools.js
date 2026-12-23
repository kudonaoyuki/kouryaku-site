// さわれる図：章の中の <div class="tool" data-tool="名前" data-opt="…"></div> を、数字を入れて動かせる図にする
(function(){
'use strict';
var T={};
function esc(t){ return String(t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function fmt(n,d){ if(!isFinite(n)) return '—'; return Number(n).toLocaleString('ja-JP',{maximumFractionDigits:d==null?3:d}); }
function sci(n){ // 大きな数を「×10の何乗」でも見せる
  if(!isFinite(n)) return '—'; if(n===0) return '0';
  var e=Math.floor(Math.log10(Math.abs(n)));
  if(e<4&&e>-3) return fmt(n,4);
  var m=n/Math.pow(10,e); return fmt(m,3)+'×10<sup>'+e+'</sup>';
}
function reduced(){ return document.body.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }
function frame(el,title,body,note){
  el.innerHTML='<div class="tl-h"><span class="tl-tag">さわってみよう</span><b class="tl-t">'+title+'</b></div><div class="tl-b">'+body+'</div>'+(note?'<p class="tl-n">'+note+'</p>':'');
  return el.querySelector('.tl-b');
}
function q(el,s){ return el.querySelector(s); }
function qa(el,s){ return Array.prototype.slice.call(el.querySelectorAll(s)); }
function num(v,def){ var x=parseFloat(String(v).replace(/[,，]/g,'')); return isFinite(x)?x:def; }
function field(id,label,val,extra){ return '<label class="tl-f"><span>'+label+'</span><input inputmode="decimal" data-k="'+id+'" value="'+esc(val)+'"'+(extra||'')+'></label>'; }
function sel(id,label,opts,val){ return '<label class="tl-f"><span>'+label+'</span><select data-k="'+id+'">'+opts.map(function(o){return '<option value="'+esc(o[0])+'"'+(o[0]==val?' selected':'')+'>'+esc(o[1])+'</option>';}).join('')+'</select></label>'; }
function vals(el){ var o={}; qa(el,'[data-k]').forEach(function(i){ o[i.dataset.k]=i.type==='checkbox'?i.checked:i.value; }); return o; }
function live(el,fn){ el.addEventListener('input',fn); el.addEventListener('change',fn); fn(); }
function steps(rows){ return '<ol class="tl-steps">'+rows.map(function(r){return '<li>'+r+'</li>';}).join('')+'</ol>'; }
function ans(label,v){ return '<p class="tl-ans"><span>'+label+'</span><b>'+v+'</b></p>'; }

/* ===== 2進数スイッチ（data-opt: signed / shift） ===== */
T.binary=function(el,opt){
  var signed=opt==='signed', shift=opt==='shift';
  var title=signed?'2の補数スイッチ（8ビット）':shift?'シフト演算スイッチ（8ビット）':'2進数スイッチ（8ビット）';
  var b=frame(el,title,
    '<div class="bits"></div><div class="bw"></div>'+
    '<div class="tl-row">'+field('v',signed?'10進数（−128〜127）':'10進数（0〜255）',signed?'-5':'161')+'</div>'+
    (signed?'<div class="tl-btns"><button type="button" data-a="neg">符号を反転（反転して＋1）</button></div>':'')+
    (shift?'<div class="tl-btns"><button type="button" data-a="sl">← 左へ1つ（論理）</button><button type="button" data-a="sr">右へ1つ（論理）→</button><button type="button" data-a="sa">右へ1つ（算術）→</button></div>':'')+
    '<div class="out"></div>',
    signed?'先頭（いちばん左）のビットが1なら負の数です。ビットをタップするか、数を入れてください。':shift?'左へ1つずらすと×2、右へ1つずらすと÷2（あまりは捨てる）。はみ出たビットは消えます。算術シフトは、符号のビットを残します。':'ビットをタップすると0と1が切り替わります。数を入れると、ビットのほうが動きます。');
  var w=[128,64,32,16,8,4,2,1], bits=[0,0,0,0,0,0,0,0], lastNote='', lastErr=false;
  var bx=q(b,'.bits'); bx.innerHTML=w.map(function(x,i){return '<button type="button" class="bit" data-i="'+i+'" aria-label="'+x+'の位">0</button>';}).join('');
  q(b,'.bw').innerHTML=w.map(function(x,i){return '<span>'+(signed&&i===0?'−128':x)+'</span>';}).join('');
  function val(){ var u=0; bits.forEach(function(x,i){ u+=x*w[i]; }); return u; }
  function sval(){ var u=val(); return u>=128?u-256:u; }
  function setFrom(n){ var u=((n%256)+256)%256; bits=w.map(function(x){ var r=u>=x?1:0; if(r) u-=x; return r; }); }
  function draw(src){
    qa(bx,'.bit').forEach(function(btn,i){ btn.textContent=bits[i]; btn.classList.toggle('on',!!bits[i]); });
    var u=val(), parts=[]; bits.forEach(function(x,i){ if(x) parts.push(signed&&i===0?'(−128)':w[i]); });
    var hex=u.toString(16).toUpperCase(); if(hex.length<2) hex='0'+hex;
    var html='<p class="tl-sum">'+(parts.length?parts.join(' ＋ '):'0')+' ＝ <b>'+(signed?sval():u)+'</b></p>';
    html+='<div class="tl-grid">'+ans('2進数',bits.join(''))+ans('10進数'+(signed?'（2の補数として）':''),signed?sval():u)+ans('16進数',hex)+(signed?ans('符号なしで読むと',u):'')+'</div>';
    if(lastNote) html+='<p class="'+(lastErr?'tl-msg':'tl-info')+'">'+lastNote+'</p>';
    q(b,'.out').innerHTML=html;
    if(src!=='input') q(b,'[data-k=v]').value=signed?sval():u;
  }
  bx.addEventListener('click',function(e){ var t=e.target.closest('.bit'); if(!t) return; var i=+t.dataset.i; bits[i]=1-bits[i]; lastNote=''; draw(); });
  q(b,'[data-k=v]').addEventListener('input',function(e){
    var n=Math.trunc(num(e.target.value,NaN)); if(!isFinite(n)) return;
    var lo=signed?-128:0, hi=signed?127:255;
    if(n<lo||n>hi){ lastNote='8ビットで表せるのは '+lo+'〜'+hi+' です。'; lastErr=true; draw('input'); return; }
    lastNote=''; lastErr=false; setFrom(n); draw('input');
  });
  b.addEventListener('click',function(e){
    var a=e.target.closest('[data-a]'); if(!a) return; a=a.dataset.a; lastErr=false;
    if(a==='neg'){
      var before=bits.join(''), inv=bits.map(function(x){return 1-x;}), invs=inv.join('');
      var v=sval(); setFrom(-v);
      lastNote=v===-128?'−128 は反転して＋1 しても −128 に戻ります（＋128 は8ビットで表せないため）。':before+' → 反転 '+invs+' → ＋1 → '+bits.join('');
    }else if(a==='sl'){ var out=bits[0]; bits=bits.slice(1).concat([0]); lastNote='左へずらした（はみ出たビット：'+out+'）'+(out?'。あふれたので ×2 になりません':''); }
    else if(a==='sr'){ var o2=bits[7]; bits=[0].concat(bits.slice(0,7)); lastNote='右へずらした（はみ出たビット：'+o2+'）。左には0が入る'; }
    else if(a==='sa'){ var o3=bits[7]; bits=[bits[0]].concat(bits.slice(0,7)); lastNote='算術シフト：左には符号のビット（'+bits[0]+'）が入る（はみ出たビット：'+o3+'）。負の数として読むと '+sval(); }
    draw(); pulse(bx);
  });
  setFrom(signed?-5:161); draw();
};
function pulse(x){ if(reduced()) return; x.classList.remove('pulse'); void x.offsetWidth; x.classList.add('pulse'); }

/* ===== 転送時間 ===== */
T.transfer=function(el){
  var b=frame(el,'ファイルの転送時間',
    '<div class="tl-row">'+field('s','データ量','500')+sel('su','単位',[['1','B（バイト）'],['1e3','KB'],['1e6','MB'],['1e9','GB']],'1e6')+'</div>'+
    '<div class="tl-row">'+field('r','回線速度','100')+sel('ru','単位',[['1e3','kbps'],['1e6','Mbps'],['1e9','Gbps']],'1e6')+field('e','伝送効率（%）','80')+'</div>'+
    '<div class="out"></div><div class="pipe"><div class="pipe-f"></div></div><div class="tl-btns"><button type="button" data-a="go">送ってみる（時間は縮めて表示）</button></div>',
    '本文と同じく 1K＝10<sup>3</sup>、1M＝10<sup>6</sup> で計算します。');
  live(b,function(){
    var v=vals(b), bytes=num(v.s,0)*num(v.su,1), bitsN=bytes*8, rate=num(v.r,0)*num(v.ru,1), eff=num(v.e,100)/100, real=rate*eff;
    var t=real>0?bitsN/real:NaN;
    q(b,'.out').innerHTML=steps(['大きさをビットにする：'+sci(bytes)+' バイト × 8 ＝ <b>'+sci(bitsN)+' ビット</b>',
      '実際の速さ：'+sci(rate)+' bps × '+fmt(eff,3)+' ＝ <b>'+sci(real)+' bps</b>',
      '割る：'+sci(bitsN)+' ÷ '+sci(real)+' ＝ <b>'+fmt(t,4)+' 秒</b>'])+ans('転送時間',human(t));
    b.dataset.t=t;
  });
  q(b,'[data-a=go]').addEventListener('click',function(){
    var f=q(b,'.pipe-f'), t=+b.dataset.t; if(!isFinite(t)) return;
    var ms=Math.max(600,Math.min(4000,Math.log10(t+1)*1500+600));
    f.style.transition='none'; f.style.width='0'; void f.offsetWidth;
    f.style.transition=reduced()?'none':'width '+ms+'ms linear'; f.style.width='100%';
  });
};
function human(s){
  if(!isFinite(s)) return '—';
  if(s<1) return fmt(s*1000,2)+' ミリ秒';
  if(s<60) return fmt(s,3)+' 秒';
  if(s<3600) return fmt(Math.floor(s/60),0)+' 分 '+fmt(s%60,1)+' 秒';
  if(s<86400) return fmt(s/3600,2)+' 時間';
  if(s<86400*365) return fmt(s/86400,1)+' 日';
  return sci(s/(86400*365))+' 年';
}

/* ===== IPアドレス計算 ===== */
T.ipcalc=function(el){
  var b=frame(el,'IPアドレスとサブネットの計算',
    '<div class="tl-row">'+field('ip','IPアドレス','192.168.1.130',' inputmode="text"')+'</div>'+
    '<label class="tl-f tl-wide"><span>ネットワーク部のビット数（/<b class="pv">26</b>）</span><input type="range" min="8" max="32" value="26" data-k="p"></label>'+
    '<div class="out"></div>','');
  live(b,function(){
    var v=vals(b), p=+v.p; q(b,'.pv').textContent=p;
    var m=String(v.ip).trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if(!m||m.slice(1).some(function(x){return +x>255;})){ q(b,'.out').innerHTML='<p class="tl-msg">「192.168.1.130」のように、0〜255の数を4つ、点でつないで入れてください。</p>'; return; }
    var ip=((+m[1]<<24)>>>0)+(+m[2]<<16)+(+m[3]<<8)+(+m[4]);
    var mask=p===0?0:((0xFFFFFFFF<<(32-p))>>>0), net=(ip&mask)>>>0, bc=(net|(~mask>>>0))>>>0, h=32-p;
    function dot(x){ return [x>>>24,(x>>>16)&255,(x>>>8)&255,x&255].join('.'); }
    function bin(x){ var s=('00000000000000000000000000000000'+x.toString(2)).slice(-32), o=''; for(var i=0;i<32;i++){ o+=(i&&i%8===0?'<i>.</i>':'')+'<span class="'+(i<p?'nb':'hb')+'">'+s[i]+'</span>'; } return o; }
    var cnt=h>=2?Math.pow(2,h)-2:(h===1?2:1);
    var html='<div class="ipbin"><p><small>IPアドレス</small>'+bin(ip)+'</p><p><small>マスク</small>'+bin(mask)+'</p><p><small>AND</small>'+bin(net)+'</p></div>'+
      '<p class="tl-leg"><span class="nb">■</span> ネットワーク部（'+p+'ビット）　<span class="hb">■</span> ホスト部（'+h+'ビット）</p>'+
      '<div class="tl-grid">'+ans('サブネットマスク',dot(mask))+ans('ネットワークアドレス',dot(net))+ans('ブロードキャストアドレス',h>=2?dot(bc):'—')+
      ans('機器に使えるアドレス',h>=2?dot(net+1)+' 〜 '+dot(bc-1):'—')+ans('機器に使える数',h>=2?'2<sup>'+h+'</sup> − 2 ＝ <b>'+fmt(cnt,0)+'</b> 個':(h===1?'2個（/31 は2台をつなぐ専用の特別な使い方）':'1個（/32 はその1台だけを表す）'))+'</div>';
    q(b,'.out').innerHTML=html;
  });
};

/* ===== 論理演算 ===== */
T.logic=function(el){
  var b=frame(el,'論理演算のランプ',
    '<div class="tl-btns lg-in"><button type="button" class="lg" data-x="A">A ＝ <b>0</b></button><button type="button" class="lg" data-x="B">B ＝ <b>0</b></button></div><div class="lamps"></div><div class="tbl"></div>',
    'A と B をタップして 0／1 を切り替えると、ランプと真理値表の行が変わります。');
  var s={A:0,B:0}, ops=[['AND（論理積）',function(a,c){return a&c;}],['OR（論理和）',function(a,c){return a|c;}],['XOR（排他的論理和）',function(a,c){return a^c;}],['NAND',function(a,c){return 1-(a&c);}],['NOR',function(a,c){return 1-(a|c);}],['NOT A（否定）',function(a){return 1-a;}]];
  function draw(){
    qa(b,'.lg').forEach(function(x){ var k=x.dataset.x; q(x,'b').textContent=s[k]; x.classList.toggle('on',!!s[k]); });
    q(b,'.lamps').innerHTML=ops.map(function(o){ var r=o[1](s.A,s.B); return '<div class="lamp'+(r?' on':'')+'"><i></i><span>'+o[0]+'</span><b>'+r+'</b></div>'; }).join('');
    var rows=[[0,0],[0,1],[1,0],[1,1]];
    q(b,'.tbl').innerHTML='<div class="tablewrap"><table><tr><th>A</th><th>B</th>'+ops.map(function(o){return '<th>'+o[0].split('（')[0]+'</th>';}).join('')+'</tr>'+rows.map(function(r){ return '<tr'+(r[0]===s.A&&r[1]===s.B?' class="cur"':'')+'><td>'+r[0]+'</td><td>'+r[1]+'</td>'+ops.map(function(o){return '<td>'+o[1](r[0],r[1])+'</td>';}).join('')+'</tr>'; }).join('')+'</table></div>';
  }
  b.addEventListener('click',function(e){ var t=e.target.closest('.lg'); if(!t) return; s[t.dataset.x]=1-s[t.dataset.x]; draw(); });
  draw();
};

/* ===== CPI・MIPS ===== */
T.cpu=function(el){
  var b=frame(el,'CPUの性能（平均CPI・MIPS）',
    '<div class="tl-row">'+field('g','クロック周波数（GHz）','1.6')+'</div><div class="mix"></div><div class="tl-btns"><button type="button" data-a="add">命令の種類を足す</button></div><div class="out"></div>','');
  var rows=[[60,2],[40,5]];
  function drawRows(){ q(b,'.mix').innerHTML=rows.map(function(r,i){ return '<div class="tl-row mixr">'+field('p'+i,'命令'+'ABCDE'[i]+'の割合（%）',r[0])+field('c'+i,'CPI',r[1])+(rows.length>1?'<button type="button" class="x" data-del="'+i+'" aria-label="この命令を消す">×</button>':'')+'</div>'; }).join(''); }
  function calc(){
    var v=vals(b), g=num(v.g,0)*1e9, tot=0, cpi=0, parts=[];
    rows.forEach(function(r,i){ r[0]=num(v['p'+i],0); r[1]=num(v['c'+i],0); tot+=r[0]; cpi+=r[0]/100*r[1]; parts.push(fmt(r[0]/100,3)+'×'+fmt(r[1],3)); });
    var ips=cpi>0?g/cpi:NaN;
    q(b,'.out').innerHTML=(Math.abs(tot-100)>0.001?'<p class="tl-msg">割合の合計が '+fmt(tot,2)+'% です。100% にしてください。</p>':'')+
      steps(['平均CPI ＝ '+parts.join(' ＋ ')+' ＝ <b>'+fmt(cpi,4)+'</b>','1秒の命令数 ＝ '+sci(g)+' ÷ '+fmt(cpi,4)+' ＝ <b>'+sci(ips)+'</b>'])+
      '<div class="tl-grid">'+ans('MIPS',fmt(ips/1e6,3))+ans('1命令の平均時間',fmt(1e9/ips,4)+' ナノ秒')+'</div>';
  }
  b.addEventListener('click',function(e){
    var d=e.target.closest('[data-del]'), a=e.target.closest('[data-a=add]');
    if(d){ calc(); rows.splice(+d.dataset.del,1); drawRows(); calc(); }
    if(a&&rows.length<5){ calc(); rows.push([0,1]); drawRows(); calc(); }
  });
  drawRows(); live(b,calc);
};

/* ===== アムダールの法則 ===== */
T.amdahl=function(el){
  var b=frame(el,'アムダールの法則',
    '<label class="tl-f tl-wide"><span>並列化できる割合 p ＝ <b class="pv"></b>%</span><input type="range" min="0" max="100" value="80" data-k="p"></label>'+
    '<label class="tl-f tl-wide"><span>コア数 n ＝ <b class="nv"></b></span><input type="range" min="1" max="64" value="4" data-k="n"></label><div class="out"></div>','');
  live(b,function(){
    var v=vals(b), p=v.p/100, n=+v.n; q(b,'.pv').textContent=v.p; q(b,'.nv').textContent=n;
    var t=(1-p)+p/n, s=1/t, lim=p<1?1/(1-p):Infinity;
    q(b,'.out').innerHTML='<div class="bars2"><p><small>1コアのとき</small><span class="b-s" style="width:'+(1-p)*100+'%"></span><span class="b-p" style="width:'+p*100+'%"></span></p>'+
      '<p><small>'+n+'コアのとき</small><span class="b-s" style="width:'+(1-p)*100+'%"></span><span class="b-p" style="width:'+p/n*100+'%"></span></p></div>'+
      '<p class="tl-leg"><span class="b-s-c">■</span> 並列化できない部分　<span class="b-p-c">■</span> 並列化できる部分</p>'+
      steps(['時間 ＝ （1 − '+fmt(p,2)+'）＋ '+fmt(p,2)+' ÷ '+n+' ＝ <b>'+fmt(t,4)+'</b>（元の '+fmt(t*100,2)+'%）'])+
      '<div class="tl-grid">'+ans('速度向上率',fmt(s,3)+' 倍')+ans('コアを無限に増やしても',isFinite(lim)?fmt(lim,3)+' 倍まで':'上限なし')+'</div>';
  });
};

/* ===== HDDのアクセス時間 ===== */
T.hdd=function(el){
  var b=frame(el,'HDDのアクセス時間',
    '<div class="disk"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="d0"/><circle cx="50" cy="50" r="30" class="d1"/><circle cx="50" cy="50" r="6" class="d2"/><rect x="48" y="4" width="4" height="14" class="d3"/></svg></div>'+
    '<div class="tl-row">'+field('rpm','回転数（回転／分）','6000')+field('seek','平均シークタイム（ミリ秒）','10')+'</div>'+
    '<div class="tl-row">'+field('rate','転送速度（MB／秒）','20')+field('kb','データ量（KB）','200')+'</div><div class="out"></div>','');
  live(b,function(){
    var v=vals(b), rpm=num(v.rpm,0), one=rpm>0?60/rpm*1000:NaN, search=one/2, tr=num(v.kb,0)*1e3/(num(v.rate,0)*1e6)*1000, seek=num(v.seek,0), all=seek+search+tr;
    var svg=q(b,'svg'); svg.style.animationDuration=(rpm>0?Math.max(0.15,Math.min(3,60/rpm*40)):0)+'s';
    q(b,'.out').innerHTML=steps(['1回転の時間 ＝ 60秒 ÷ '+fmt(rpm,0)+' ＝ '+fmt(one,4)+' ミリ秒 → 平均サーチタイム（半回転）＝ <b>'+fmt(search,4)+' ミリ秒</b>',
      'データ転送時間 ＝ '+sci(num(v.kb,0)*1e3)+' バイト ÷ '+sci(num(v.rate,0)*1e6)+' バイト／秒 ＝ <b>'+fmt(tr,4)+' ミリ秒</b>',
      'アクセス時間 ＝ '+fmt(seek,4)+' ＋ '+fmt(search,4)+' ＋ '+fmt(tr,4)])+ans('アクセス時間',fmt(all,4)+' ミリ秒');
  });
};

/* ===== ページの置換え（FIFO・LRU） ===== */
T.paging=function(el){
  var b=frame(el,'ページの置換え（FIFO と LRU）',
    '<div class="tl-row">'+field('ref','参照するページの順番','1 2 3 1 4 1 5',' inputmode="text"')+field('n','ページ枠の数','3')+'</div>'+
    '<div class="tl-btns"><button type="button" data-a="prev">1つ戻る</button><button type="button" data-a="next">1つ進む</button><button type="button" data-a="all">全部見る</button></div><div class="out"></div>',
    'F はページフォールト（枠になかった）、〇 は枠にあった（読み込み不要）。赤い字は追い出されたページです。');
  var shown=0;
  function sim(ref,n,lru){
    var fr=[], use=[], res=[];
    ref.forEach(function(p,t){
      var i=fr.indexOf(p), out=null, hit=i>=0;
      if(hit){ if(lru) use[i]=t; }
      else if(fr.length<n){ fr.push(p); use.push(t); }
      else { var k=use.indexOf(Math.min.apply(null,use)); out=fr[k]; fr[k]=p; use[k]=t; }
      res.push({p:p,hit:hit,out:out,fr:fr.slice()});
    });
    return res;
  }
  function draw(){
    var v=vals(b), ref=String(v.ref).trim().split(/[\s,、]+/).filter(Boolean), n=Math.max(1,Math.min(6,Math.round(num(v.n,3))));
    if(!ref.length){ q(b,'.out').innerHTML=''; return; }
    if(shown>ref.length) shown=ref.length;
    q(b,'.out').innerHTML=['FIFO',false,'LRU',true].reduce(function(a,x,i,arr){ if(i%2) return a; var r=sim(ref,n,arr[i+1]), f=r.filter(function(x){return !x.hit;}).length;
      var h='<div class="pg"><p class="pg-h"><b>'+x+'</b>　ページフォールト <b>'+(shown>=ref.length?f:r.slice(0,shown).filter(function(x){return !x.hit;}).length)+'</b> 回'+(shown<ref.length?'（ここまで）':'')+'</p><div class="tablewrap"><table><tr><th>参照</th>'+ref.map(function(p,t){return '<th'+(t===shown-1?' class="cur"':'')+'>'+esc(p)+'</th>';}).join('')+'</tr>';
      for(var k=0;k<n;k++){ h+='<tr><th>枠'+(k+1)+'</th>'+r.map(function(c,t){ return t<shown?'<td>'+(c.fr[k]!=null?esc(c.fr[k]):'')+'</td>':'<td></td>'; }).join('')+'</tr>'; }
      h+='<tr><th>結果</th>'+r.map(function(c,t){ return t<shown?'<td class="'+(c.hit?'hit':'flt')+'">'+(c.hit?'〇':'F')+(c.out!=null?'<br><s>'+esc(c.out)+'</s>':'')+'</td>':'<td></td>'; }).join('')+'</tr></table></div></div>';
      return a+h; },'');
  }
  b.addEventListener('click',function(e){ var a=e.target.closest('[data-a]'); if(!a) return; var len=String(vals(b).ref).trim().split(/[\s,、]+/).filter(Boolean).length;
    shown=a.dataset.a==='next'?Math.min(len,shown+1):a.dataset.a==='prev'?Math.max(0,shown-1):len; draw(); });
  b.addEventListener('input',function(){ shown=0; draw(); });
  shown=0; draw();
};

/* ===== RAID ===== */
T.raid=function(el){
  var b=frame(el,'RAIDの容量と故障',
    '<div class="tl-row">'+sel('lv','RAIDの種類',[['0','RAID0（ストライピング）'],['1','RAID1（ミラーリング）'],['5','RAID5（パリティ分散）'],['6','RAID6（パリティ2つ）'],['10','RAID10（ミラー＋ストライプ）']],'5')+field('n','ディスクの台数','4')+field('tb','1台の容量（TB）','2')+'</div>'+
    '<div class="disks"></div><div class="out"></div>','ディスクをタップすると「故障」させられます。もう一度タップで元に戻ります。');
  var broken={};
  function draw(){
    var v=vals(b), lv=v.lv, n=Math.round(num(v.n,4)), tb=num(v.tb,2), min={'0':2,'1':2,'5':3,'6':4,'10':4}[lv], msg='';
    if(n<min){ msg='RAID'+lv+' には '+min+'台以上が必要です。'; }
    if(lv==='10'&&n%2){ msg='RAID10 は偶数の台数にしてください（2台ずつの組を作るため）。'; }
    if(n>12) msg='ここでは12台までにしています。';
    if(msg){ q(b,'.disks').innerHTML=''; q(b,'.out').innerHTML='<p class="tl-msg">'+msg+'</p>'; return; }
    Object.keys(broken).forEach(function(k){ if(+k>=n) delete broken[k]; });
    var cap={'0':n*tb,'1':tb,'5':(n-1)*tb,'6':(n-2)*tb,'10':n/2*tb}[lv], capF={'0':n+'×'+fmt(tb),'1':fmt(tb)+'（全部に同じもの）','5':'('+n+'−1)×'+fmt(tb),'6':'('+n+'−2)×'+fmt(tb),'10':n+'÷2×'+fmt(tb)}[lv];
    var tol={'0':'0台（1台でも壊れると全部だめ）','1':(n-1)+'台まで','5':'1台まで','6':'2台まで','10':'各組で1台ずつまで（同じ組の2台が壊れるとだめ）'}[lv];
    var bad=Object.keys(broken).map(Number), alive;
    if(lv==='0') alive=bad.length===0; else if(lv==='1') alive=bad.length<n; else if(lv==='5') alive=bad.length<=1; else if(lv==='6') alive=bad.length<=2;
    else { alive=true; for(var g=0;g<n;g+=2) if(broken[g]&&broken[g+1]) alive=false; }
    q(b,'.disks').innerHTML=Array.apply(null,{length:n}).map(function(_,i){
      var lab=lv==='0'?'D':lv==='1'?'M':lv==='10'?('組'+(Math.floor(i/2)+1)):(lv==='5'?'D＋P':'D＋P＋Q');
      return '<button type="button" class="disk1'+(broken[i]?' bad':'')+(lv==='10'?' g'+(Math.floor(i/2)%2):'')+'" data-i="'+i+'"><i></i><span>'+(i+1)+'</span><small>'+lab+'</small></button>'; }).join('');
    q(b,'.out').innerHTML='<div class="tl-grid">'+ans('使える容量',capF+' ＝ <b>'+fmt(cap)+' TB</b>')+ans('全体の容量のうち',fmt(cap/(n*tb)*100,1)+'% が使える')+ans('壊れても大丈夫な台数',tol)+'</div>'+
      '<p class="raid-st '+(alive?'ok':'ng')+'">'+(bad.length?(alive?'故障 '+bad.length+'台：まだデータは読めます（早く交換を）':'故障 '+bad.length+'台：データが失われました'):'すべて正常')+'</p>';
  }
  b.addEventListener('click',function(e){ var t=e.target.closest('.disk1'); if(!t) return; var i=+t.dataset.i; if(broken[i]) delete broken[i]; else broken[i]=1; draw(); });
  b.addEventListener('input',function(){ broken={}; draw(); }); b.addEventListener('change',function(){ broken={}; draw(); });
  draw();
};

/* ===== 稼働率 ===== */
T.avail=function(el){
  var b=frame(el,'稼働率（直列・並列）',
    '<div class="tl-row">'+field('mtbf','MTBF（時間）','480')+field('mttr','MTTR（時間）','20')+'</div><div class="o1"></div>'+
    '<div class="tl-row">'+field('a','装置Aの稼働率','0.9')+field('bb','装置Bの稼働率','0.95')+sel('how','つなぎ方',[['s','直列（両方動くと動く）'],['p','並列（どちらかが動けば動く）']],'s')+'</div><div class="out"></div>','');
  live(b,function(){
    var v=vals(b), f=num(v.mtbf,0), r=num(v.mttr,0), a1=f+r>0?f/(f+r):NaN;
    q(b,'.o1').innerHTML=steps(['稼働率 ＝ MTBF ÷（MTBF ＋ MTTR）＝ '+fmt(f)+' ÷ '+fmt(f+r)+' ＝ <b>'+fmt(a1,4)+'</b>'])+ans('1年で止まる時間（目安）',fmt((1-a1)*8760,1)+' 時間');
    var A=num(v.a,0), B=num(v.bb,0), s=v.how==='s', t=s?A*B:1-(1-A)*(1-B);
    var bad=(A<0||A>1||B<0||B>1)?'<p class="tl-msg">稼働率は 0〜1 の数で入れてください（96% なら 0.96）。</p>':'';
    q(b,'.out').innerHTML=bad+'<div class="sys '+(s?'ser':'par')+'"><span class="in">入口</span><div class="units"><b>A<small>'+fmt(A,4)+'</small></b><b>B<small>'+fmt(B,4)+'</small></b></div><span class="in">出口</span></div>'+
      steps([s?'直列 ＝ A × B ＝ '+fmt(A,4)+' × '+fmt(B,4)+' ＝ <b>'+fmt(t,6)+'</b>':'並列 ＝ 1 −（1 − A）×（1 − B）＝ 1 − '+fmt(1-A,4)+' × '+fmt(1-B,4)+' ＝ <b>'+fmt(t,6)+'</b>'])+
      '<div class="tl-grid">'+ans('全体の稼働率',fmt(t*100,4)+'%')+ans('1日で止まる時間（目安）',fmt((1-t)*24*60,1)+' 分')+'</div>';
  });
};

/* ===== 総当たり攻撃の時間 ===== */
T.brute=function(el){
  var b=frame(el,'パスワードの総当たりにかかる時間',
    '<div class="tl-checks"><label><input type="checkbox" data-k="d" checked> 数字（10種類）</label><label><input type="checkbox" data-k="l" checked> 英小文字（26種類）</label><label><input type="checkbox" data-k="u"> 英大文字（26種類）</label><label><input type="checkbox" data-k="s"> 記号（32種類）</label></div>'+
    '<label class="tl-f tl-wide"><span>文字数 ＝ <b class="lv"></b> 文字</span><input type="range" min="4" max="20" value="8" data-k="len"></label>'+
    '<div class="tl-row">'+sel('rate','1秒に試せる回数（仮定）',[['1e3','1,000回（ログイン画面から）'],['1e6','100万回'],['1e9','10億回'],['1e10','100億回（高性能な計算機）'],['1e12','1兆回']],'1e10')+'</div><div class="out"></div>',
    '試せる回数は仮定の数字です。実際は、ログインの回数制限・パスワードの保存方法（ハッシュ化）などで大きく変わります。');
  live(b,function(){
    var v=vals(b), N=(v.d?10:0)+(v.l?26:0)+(v.u?26:0)+(v.s?32:0), L=+v.len, R=num(v.rate,1);
    q(b,'.lv').textContent=L;
    if(!N){ q(b,'.out').innerHTML='<p class="tl-msg">使う文字の種類を1つ以上選んでください。</p>'; return; }
    var all=Math.pow(N,L), t=all/R;
    q(b,'.out').innerHTML=steps(['組合せの数 ＝ '+N+'<sup>'+L+'</sup> ＝ <b>'+sci(all)+'</b> 通り','全部試す時間 ＝ '+sci(all)+' ÷ '+sci(R)+' ＝ '+sci(t)+' 秒'])+
      '<div class="tl-grid">'+ans('全部試すと（最悪）',human(t))+ans('平均（半分で当たる）',human(t/2))+'</div>'+
      '<div class="meter"><i style="width:'+Math.min(100,Math.max(3,Math.log10(t+1)/12*100))+'%"></i></div><p class="tl-leg">長さを1文字増やすと、時間は '+N+' 倍になります。</p>';
  });
};

/* ===== シーザー暗号 ===== */
T.caesar=function(el){
  var b=frame(el,'シーザー暗号（ずらすだけの暗号）',
    '<label class="tl-f tl-wide"><span>平文（英字で）</span><input data-k="t" value="HELLO WORLD" autocomplete="off"></label>'+
    '<label class="tl-f tl-wide"><span>鍵：<b class="kv"></b> 文字ずらす</span><input type="range" min="0" max="25" value="3" data-k="k"></label><div class="abc"></div><div class="out"></div>',
    '鍵（ずらす数）を知っていれば元に戻せます。でも26通りしかないので、総当たりですぐ破られます。今の暗号（AESなど）は、鍵の候補がけた違いに多いのが違いです。');
  live(b,function(){
    var v=vals(b), k=+v.k, A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    q(b,'.kv').textContent=k;
    function sh(s,d){ return s.replace(/[A-Za-z]/g,function(c){ var up=c<='Z', base=up?65:97; return String.fromCharCode((c.charCodeAt(0)-base+d+26)%26+base); }); }
    q(b,'.abc').innerHTML='<p><small>平文</small>'+A.split('').map(function(c){return '<span>'+c+'</span>';}).join('')+'</p><p><small>暗号文</small>'+A.split('').map(function(c,i){return '<span class="'+(i<3?'hl':'')+'">'+A[(i+k)%26]+'</span>';}).join('')+'</p>';
    var enc=sh(String(v.t),k);
    q(b,'.out').innerHTML='<div class="tl-grid">'+ans('暗号文',esc(enc))+ans('鍵で戻すと（復号）',esc(sh(enc,-k)))+'</div>';
  });
};

/* ===== ハッシュ ===== */
T.hash=function(el){
  var b=frame(el,'ハッシュ値（SHA-256）を見る',
    '<label class="tl-f tl-wide"><span>文字を入れる（1文字変えてみよう）</span><input data-k="t" value="Hello" autocomplete="off"></label><div class="out"></div>',
    '入れた文字はこの画面の中だけで計算し、どこにも送りません。1文字変えるだけで、ハッシュ値は全体がまるで違う値になります。ハッシュ値から元の文字には戻せません。');
  var prev=null;
  function draw(){
    var t=String(vals(b).t);
    if(!(window.crypto&&crypto.subtle&&window.TextEncoder)){ q(b,'.out').innerHTML='<p class="tl-msg">このブラウザではハッシュの計算ができません。</p>'; return; }
    crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(buf){
      var hex=Array.prototype.map.call(new Uint8Array(buf),function(x){return ('0'+x.toString(16)).slice(-2);}).join('');
      var diff=0, html='';
      for(var i=0;i<64;i++){ var d=prev&&prev[i]!==hex[i]; if(d) diff++; html+='<span'+(d?' class="chg"':'')+'>'+hex[i]+'</span>'; }
      q(b,'.out').innerHTML='<p class="hex">'+html+'</p>'+ans('長さ','いつも 256ビット（16進数で64文字）')+(prev?ans('前の値から変わった文字',diff+' / 64'):'');
      prev=hex;
    });
  }
  b.addEventListener('input',draw); draw();
};

/* ===== 擬似言語のトレース ===== */
var PROGS={
  sum:{name:'配列の合計',input:'3, 8, 2, 5',code:['○整数型: sum(整数型の配列: a)','  整数型: s ← 0','  整数型: i','  for (i を 1 から aの要素数 まで 1 ずつ増やす)','    s ← s ＋ a[i]','  endfor','  return s'],
    run:function(a,Y){ var s=0,i; Y(1,{s:s}); Y(2,{s:s,i:'未定義'}); for(i=1;i<=a.length;i++){ Y(3,{s:s,i:i}); s=s+a[i-1]; Y(4,{s:s,i:i},'s ← '+(s-a[i-1])+' ＋ '+a[i-1]); } Y(3,{s:s,i:i},'i が '+i+' になり、要素数 '+a.length+' を超えたので繰返しを終える'); Y(6,{s:s,i:i},'戻り値は '+s); }},
  max:{name:'最大値を探す',input:'4, 9, 2, 7, 9',code:['○整数型: maxOf(整数型の配列: a)','  整数型: m ← a[1]','  整数型: i','  for (i を 2 から aの要素数 まで 1 ずつ増やす)','    if (a[i] ＞ m)','      m ← a[i]','    endif','  endfor','  return m'],
    run:function(a,Y){ var m=a[0],i; Y(1,{m:m}); Y(2,{m:m,i:'未定義'}); for(i=2;i<=a.length;i++){ Y(3,{m:m,i:i}); var c=a[i-1]>m; Y(4,{m:m,i:i},'a['+i+'] は '+a[i-1]+'。'+a[i-1]+' ＞ '+m+' は '+(c?'真':'偽')); if(c){ m=a[i-1]; Y(5,{m:m,i:i}); } } Y(3,{m:m,i:i},'i が要素数を超えたので終える'); Y(8,{m:m,i:i},'戻り値は '+m); }},
  bubble:{name:'バブルソート（大きい順に後ろへ）',input:'5, 3, 8, 1',code:['○bubble(整数型の配列: a)','  整数型: i, j, tmp','  for (i を aの要素数 から 2 まで 1 ずつ減らす)','    for (j を 1 から i − 1 まで 1 ずつ増やす)','      if (a[j] ＞ a[j ＋ 1])','        tmp ← a[j]','        a[j] ← a[j ＋ 1]','        a[j ＋ 1] ← tmp','      endif','    endfor','  endfor'],
    run:function(a,Y){ var i,j,tmp='未定義'; Y(1,{i:'未定義',j:'未定義',tmp:tmp}); for(i=a.length;i>=2;i--){ Y(2,{i:i,j:'—',tmp:tmp}); for(j=1;j<=i-1;j++){ Y(3,{i:i,j:j,tmp:tmp}); var c=a[j-1]>a[j]; Y(4,{i:i,j:j,tmp:tmp},'a['+j+']＝'+a[j-1]+' と a['+(j+1)+']＝'+a[j]+' をくらべる → '+(c?'入れかえる':'そのまま'),[j,j+1]); if(c){ tmp=a[j-1]; Y(5,{i:i,j:j,tmp:tmp}); a[j-1]=a[j]; Y(6,{i:i,j:j,tmp:tmp},null,[j]); a[j]=tmp; Y(7,{i:i,j:j,tmp:tmp},null,[j+1]); } } Y(3,{i:i,j:j,tmp:tmp},'内側の繰返しが終わり、a['+i+'] の値が決まった'); } Y(2,{i:i,j:j,tmp:tmp},'外側の繰返しも終わり。並べかえ完了'); }}
};
T.trace=function(el){
  var b=frame(el,'擬似言語のトレース（1行ずつ追う）',
    '<div class="tl-row">'+sel('pg','プログラム',Object.keys(PROGS).map(function(k){return [k,PROGS[k].name];}),'sum')+'<label class="tl-f"><span>配列 a（カンマで区切る）</span><input data-k="a" inputmode="text" value="3, 8, 2, 5"></label></div>'+
    '<div class="tr-wrap"><pre class="code"></pre><div class="tr-side"><div class="arr"></div><div class="vars"></div></div></div><p class="tr-note"></p>'+
    '<div class="tl-btns"><button type="button" data-a="reset">最初から</button><button type="button" data-a="prev">1行戻る</button><button type="button" data-a="next" class="pri">1行進む</button><button type="button" data-a="play">自動で進む</button></div><p class="tr-step"></p>',
    '光っている行が、今これから実行する行です。変わった変数は色がつきます。配列の要素番号は1から数えます（擬似言語の決まり）。');
  var states=[], at=0, timer=null, cur='sum';
  function build(){
    var v=vals(b), P=PROGS[v.pg]; if(v.pg!==cur){ cur=v.pg; q(b,'[data-k=a]').value=P.input; v=vals(b); }
    var a=String(v.a).split(/[,，、\s]+/).filter(Boolean).map(Number).filter(isFinite).slice(0,8);
    if(a.length<2){ a=P.input.split(',').map(Number); }
    states=[]; var arr=a.slice();
    P.run(arr,function(line,vars,note,hl){ if(states.length<400) states.push({line:line,vars:JSON.parse(JSON.stringify(vars)),arr:arr.slice(),note:note||'',hl:hl||[]}); });
    q(b,'.code').innerHTML=P.code.map(function(l,i){ return '<span data-l="'+i+'">'+esc(l)+'</span>'; }).join('\n');
    at=0; draw();
  }
  function draw(){
    var s=states[at], p=at>0?states[at-1]:null;
    qa(b,'.code span').forEach(function(x){ x.classList.toggle('cur',+x.dataset.l===s.line); });
    q(b,'.arr').innerHTML='<p class="mini">配列 a</p><div class="cells">'+s.arr.map(function(x,i){ var ch=p&&p.arr[i]!==x; return '<span class="'+(s.hl.indexOf(i+1)>=0?'hl ':'')+(ch?'chg':'')+'"><b>'+x+'</b><small>'+(i+1)+'</small></span>'; }).join('')+'</div>';
    q(b,'.vars').innerHTML='<p class="mini">変数</p><table>'+Object.keys(s.vars).map(function(k){ var ch=p&&p.vars[k]!==s.vars[k]; return '<tr class="'+(ch?'chg':'')+'"><th>'+k+'</th><td>'+esc(s.vars[k])+'</td></tr>'; }).join('')+'</table>';
    q(b,'.tr-note').textContent=s.note||' ';
    q(b,'.tr-step').textContent='手順 '+(at+1)+' / '+states.length;
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; q(b,'[data-a=play]').textContent='自動で進む'; } }
  b.addEventListener('click',function(e){
    var a=e.target.closest('[data-a]'); if(!a) return; a=a.dataset.a;
    if(a==='play'){ if(timer){ stop(); return; } q(b,'[data-a=play]').textContent='止める'; timer=setInterval(function(){ if(at<states.length-1){ at++; draw(); } else stop(); },reduced()?1400:800); return; }
    stop();
    if(a==='next'&&at<states.length-1) at++; if(a==='prev'&&at>0) at--; if(a==='reset') at=0; draw();
  });
  b.addEventListener('change',function(e){ if(e.target.dataset.k){ stop(); build(); } });
  build();
};

/* ===== スタック・キュー ===== */
T.stack=function(el,opt){
  var isQ=opt==='queue';
  var b=frame(el,isQ?'キュー（入れた順に出る）':'スタック（最後に入れた物から出る）',
    '<div class="tl-row">'+field('v','入れる数','7')+'</div><div class="tl-btns"><button type="button" data-a="in" class="pri">'+(isQ?'入れる（エンキュー）':'積む（プッシュ）')+'</button><button type="button" data-a="out">'+(isQ?'出す（デキュー）':'取り出す（ポップ）')+'</button></div>'+
    '<div class="sq '+(isQ?'qu':'st')+'"></div><p class="tl-info sqm"></p>',
    isQ?'コールセンターの「順番待ち」と同じ。先に並んだ人から応対します。':'積み重ねたお皿と同じ。上に置いた物から取ります。');
  var items=[3,5], seq=0;
  function draw(newIdx){
    q(b,'.sq').innerHTML=(items.length?items.map(function(x,i){ return '<span class="'+(i===newIdx?'new':'')+'">'+esc(x)+'</span>'; }).join(''):'<em>空っぽ</em>');
  }
  b.addEventListener('click',function(e){
    var a=e.target.closest('[data-a]'); if(!a) return; var m=q(b,'.sqm');
    if(a.dataset.a==='in'){ if(items.length>=8){ m.textContent='いっぱいです（ここでは8個まで）'; return; } var v=String(vals(b).v).trim().slice(0,4)||String(++seq); items.push(v); m.textContent=v+' を'+(isQ?'後ろに入れた':'いちばん上に積んだ'); draw(items.length-1); q(b,'[data-k=v]').value=Math.floor(Math.random()*90)+10; }
    else { if(!items.length){ m.textContent='空なので出せません'; return; } var o=isQ?items.shift():items.pop(); m.textContent=o+' が出た（'+(isQ?'いちばん先に入れた物':'いちばん上の物')+'）'; draw(); }
  });
  draw();
};

/* ===== 並べ替え ===== */
T.sort=function(el){
  var b=frame(el,'並べ替えの動き',
    '<div class="tl-row">'+sel('alg','方法',[['sel','選択ソート'],['bub','バブルソート'],['ins','挿入ソート'],['quick','クイックソート（先頭が基準値）']],'bub')+'<label class="tl-f"><span>数（カンマで区切る・10個まで）</span><input data-k="a" inputmode="text" value="5, 3, 8, 1, 9, 2"></label></div>'+
    '<div class="sbars"></div><p class="tr-note"></p><p class="cnts"></p>'+
    '<div class="tl-btns"><button type="button" data-a="reset">最初から</button><button type="button" data-a="next" class="pri">1手進む</button><button type="button" data-a="play">自動で進む</button></div>',
    '青＝くらべている所、オレンジ＝入れかえた所、緑＝位置が決まった所。');
  var st=[], at=0, timer=null;
  function gen(a,alg){
    var s=[], n=a.length, cmp=0, sw=0, done=[];
    function P(c,w,note){ s.push({a:a.slice(),c:c||[],w:w||[],d:done.slice(),cmp:cmp,sw:sw,note:note,q:alg==='quick'}); }
    P([],[],'スタート');
    if(alg==='sel'){ for(var i=0;i<n-1;i++){ var m=i; for(var j=i+1;j<n;j++){ cmp++; P([m,j],[],a[j]+' と今の最小 '+a[m]+' をくらべる'); if(a[j]<a[m]) m=j; } if(m!==i){ var t=a[i]; a[i]=a[m]; a[m]=t; sw++; } done.push(i); P([],[i,m],'最小の '+a[i]+' を '+(i+1)+'番目へ'); } done.push(n-1); }
    else if(alg==='bub'){ for(var i2=n-1;i2>0;i2--){ for(var j2=0;j2<i2;j2++){ cmp++; var c=a[j2]>a[j2+1]; P([j2,j2+1],[],a[j2]+' と '+a[j2+1]+' をくらべる → '+(c?'入れかえる':'そのまま')); if(c){ var t2=a[j2]; a[j2]=a[j2+1]; a[j2+1]=t2; sw++; P([],[j2,j2+1],'入れかえた'); } } done.push(i2); P([],[],'いちばん大きい '+a[i2]+' が後ろで決まった'); } done.push(0); }
    else if(alg==='ins'){ done.push(0); for(var i3=1;i3<n;i3++){ var j3=i3; while(j3>0){ cmp++; var c3=a[j3-1]>a[j3]; P([j3-1,j3],[],a[j3]+' を左の '+a[j3-1]+' とくらべる → '+(c3?'左へ':'ここで止まる')); if(!c3) break; var t3=a[j3]; a[j3]=a[j3-1]; a[j3-1]=t3; sw++; P([],[j3-1,j3],'1つ左へ'); j3--; } done.push(i3); } }
    else { (function q2(lo,hi){ if(lo>hi) return; if(lo===hi){ done.push(lo); P([],[],a[lo]+' は1つだけなので決まり'); return; }
        var p=a[lo], small=[], big=[]; for(var k=lo+1;k<=hi;k++){ cmp++; P([lo,k],[],a[k]+' を基準値 '+p+' とくらべる → '+(a[k]<p?'小さい方':'大きい方（以上）')); (a[k]<p?small:big).push(a[k]); }
        var arr=small.concat([p],big); for(var k2=0;k2<arr.length;k2++) a[lo+k2]=arr[k2]; sw++; var pi=lo+small.length; done.push(pi);
        P([],[pi],'小さい方 ['+small.join(', ')+'] ＋ 基準値 '+p+' ＋ 大きい方 ['+big.join(', ')+'] に分けた'); q2(lo,pi-1); q2(pi+1,hi); })(0,n-1); }
    var all=[]; for(var z=0;z<n;z++) all.push(z); done=all; P([],[],'並べかえ完了');
    return s;
  }
  function build(){ var v=vals(b), a=String(v.a).split(/[,，、\s]+/).filter(Boolean).map(Number).filter(isFinite).slice(0,10); if(a.length<2) a=[5,3,8,1,9,2]; st=gen(a,v.alg); at=0; draw(); }
  function draw(){
    var s=st[at], mx=Math.max.apply(null,s.a.map(Math.abs))||1;
    q(b,'.sbars').innerHTML=s.a.map(function(x,i){ var cl=s.w.indexOf(i)>=0?'w':s.c.indexOf(i)>=0?'c':s.d.indexOf(i)>=0?'d':''; return '<span class="'+cl+'"><i style="height:'+Math.max(6,Math.abs(x)/mx*100)+'%"></i><b>'+x+'</b></span>'; }).join('');
    q(b,'.tr-note').textContent=s.note; q(b,'.cnts').textContent='比較 '+s.cmp+' 回　'+(s.q?'分けた ':'入れかえ ')+s.sw+' 回　（手順 '+(at+1)+' / '+st.length+'）';
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; q(b,'[data-a=play]').textContent='自動で進む'; } }
  b.addEventListener('click',function(e){ var a=e.target.closest('[data-a]'); if(!a) return; a=a.dataset.a;
    if(a==='play'){ if(timer){ stop(); return; } if(at>=st.length-1) at=0; q(b,'[data-a=play]').textContent='止める'; timer=setInterval(function(){ if(at<st.length-1){ at++; draw(); } else stop(); },reduced()?1200:600); return; }
    stop(); if(a==='next'&&at<st.length-1) at++; if(a==='reset') at=0; draw(); });
  b.addEventListener('change',function(e){ if(e.target.dataset.k){ stop(); build(); } });
  build();
};

/* ===== 逆ポーランド表記法 ===== */
T.rpn=function(el){
  var b=frame(el,'逆ポーランド表記法をスタックで計算',
    '<label class="tl-f tl-wide"><span>式（数と演算子をスペースで区切る）</span><input data-k="e" inputmode="text" value="3 4 ＋ 2 ×"></label>'+
    '<div class="tl-btns"><button type="button" data-a="reset">最初から</button><button type="button" data-a="next" class="pri">1つ読む</button></div><div class="rp"></div><p class="tl-info rpm"></p>',
    '演算子は ＋ − × ÷（+ - * / でも可）。演算子を読んだら、スタックから2つ取り出して計算します（先に取り出した方が右の数）。');
  var tok=[], at=0, stackS=[], log=[];
  function reset(){ tok=String(vals(b).e).trim().split(/\s+/).filter(Boolean); at=0; stackS=[]; log=[]; draw(); }
  function draw(){
    q(b,'.rp').innerHTML='<p class="tokens">'+tok.map(function(t,i){return '<span class="'+(i<at?'used':i===at?'cur':'')+'">'+esc(t)+'</span>';}).join('')+'</p><div class="sq st">'+(stackS.length?stackS.map(function(x,i){return '<span class="'+(i===stackS.length-1?'new':'')+'">'+fmt(x,4)+'</span>';}).join(''):'<em>空っぽ</em>')+'</div>';
    q(b,'.rpm').innerHTML=log.length?log[log.length-1]:'';
  }
  b.addEventListener('click',function(e){ var a=e.target.closest('[data-a]'); if(!a) return;
    if(a.dataset.a==='reset'){ reset(); return; }
    if(at>=tok.length){ log.push(stackS.length===1?'答え：<b>'+fmt(stackS[0],4)+'</b>（最後に残った1つ）':'式の形が正しくないようです（最後に1つだけ残るはず）'); draw(); return; }
    var t=tok[at].replace('＋','+').replace('−','-').replace('×','*').replace('÷','/').replace('x','*');
    if(/^[+\-*/]$/.test(t)){
      if(stackS.length<2){ log.push('スタックに数が2つないので計算できません'); draw(); return; }
      var r=stackS.pop(), l=stackS.pop(), v=t==='+'?l+r:t==='-'?l-r:t==='*'?l*r:l/r;
      stackS.push(v); log.push('「'+esc(tok[at])+'」：'+fmt(l,4)+' と '+fmt(r,4)+' を取り出し、'+fmt(l,4)+' '+esc(tok[at])+' '+fmt(r,4)+' ＝ '+fmt(v,4)+' を積む');
    }else if(isFinite(+t)){ stackS.push(+t); log.push('数 '+esc(t)+' を積む'); }
    else { log.push('「'+esc(tok[at])+'」は数でも演算子でもありません'); }
    at++; draw(); });
  b.addEventListener('input',reset); reset();
};

/* ===== パリティ ===== */
T.parity=function(el){
  var b=frame(el,'偶数パリティで誤りを見つける',
    '<p class="mini">送るデータ（7ビット）：タップで変える</p><div class="bits pdat"></div><div class="out"></div><div class="tl-btns"><button type="button" data-a="noise">通信の途中で1ビットこわす</button><button type="button" data-a="fix">元に戻す</button></div><div class="out2"></div>',
    '1の個数が偶数になるように、最後に1ビット（パリティビット）を足します。受け取った側で1の個数が奇数なら「どこかがこわれた」と分かります。2ビット同時にこわれると気づけません。');
  var d=[1,0,1,1,0,0,1], broke=-1;
  function draw(){
    var ones=d.filter(Boolean).length, p=ones%2, sent=d.concat([p]), recv=sent.slice(); if(broke>=0) recv[broke]=1-recv[broke];
    q(b,'.pdat').innerHTML=d.map(function(x,i){return '<button type="button" class="bit'+(x?' on':'')+'" data-i="'+i+'">'+x+'</button>';}).join('');
    q(b,'.out').innerHTML='<p class="tl-sum">1の個数 '+ones+' 個 → パリティビット <b>'+p+'</b>　送る8ビット：<b>'+sent.join('')+'</b></p>';
    var r1=recv.filter(Boolean).length;
    q(b,'.out2').innerHTML='<p class="mini">受け取った8ビット</p><div class="bits">'+recv.map(function(x,i){return '<span class="bit'+(x?' on':'')+(i===broke?' bad':'')+(i===7?' par':'')+'">'+x+'</span>';}).join('')+'</div>'+
      '<p class="raid-st '+(r1%2?'ng':'ok')+'">1の個数 '+r1+' 個 → '+(r1%2?'奇数なので「誤りあり」と分かる':'偶数なので「誤りなし」と判断')+'</p>';
  }
  b.addEventListener('click',function(e){
    var t=e.target.closest('.pdat .bit'); if(t){ var i=+t.dataset.i; d[i]=1-d[i]; broke=-1; draw(); return; }
    var a=e.target.closest('[data-a]'); if(!a) return; broke=a.dataset.a==='noise'?Math.floor(Math.random()*8):-1; draw();
  });
  draw();
};

/* ===== 待ち行列（M/M/1） ===== */
T.mm1=function(el){
  var b=frame(el,'待ち行列（M/M/1）の待ち時間',
    '<div class="tl-row">'+field('lam','平均到着率 λ（人／分）','0.2')+field('svc','平均応対時間（分）','4')+'</div><div class="out"></div>',
    '窓口が1つ、来る間隔も応対時間もばらばら（ランダム）なときの式です。');
  live(b,function(){
    var v=vals(b), lam=num(v.lam,0), ts=num(v.svc,0), mu=ts>0?1/ts:NaN, rho=lam/mu;
    if(!(rho<1)){ q(b,'.out').innerHTML=steps(['利用率 ρ ＝ λ ÷ μ ＝ '+fmt(lam,4)+' ÷ '+fmt(mu,4)+' ＝ <b>'+fmt(rho,4)+'</b>'])+'<p class="tl-msg">利用率が 1 以上なので、列はどこまでも長くなります（応対が追いつかない）。</p>'; return; }
    var w=rho/(1-rho)*ts;
    q(b,'.out').innerHTML=steps(['平均サービス率 μ ＝ 1 ÷ '+fmt(ts,4)+' ＝ '+fmt(mu,4)+'（人／分）','利用率 ρ ＝ λ ÷ μ ＝ '+fmt(lam,4)+' ÷ '+fmt(mu,4)+' ＝ <b>'+fmt(rho,4)+'</b>','平均待ち時間 ＝ ρ ÷ (1 − ρ) × 平均応対時間 ＝ '+fmt(rho,4)+' ÷ '+fmt(1-rho,4)+' × '+fmt(ts,4)])+
      '<div class="tl-grid">'+ans('平均待ち時間',fmt(w,2)+' 分')+ans('窓口がふさがっている割合',fmt(rho*100,1)+'%')+'</div>'+
      '<div class="meter"><i style="width:'+Math.min(100,rho*100)+'%"></i></div>';
  });
};

/* ===== 画像・音声のデータ量 ===== */
T.media=function(el){
  var b=frame(el,'画像と音声のデータ量',
    '<p class="mini">画像（圧縮しないとき）</p><div class="tl-row">'+field('w','横の画素数','1920')+field('h','縦の画素数','1080')+sel('bit','1画素の色',[['1','白黒（1ビット）'],['8','256色（8ビット）'],['24','フルカラー（24ビット）'],['32','フルカラー＋透明度（32ビット）']],'24')+'</div><div class="o1"></div>'+
    '<p class="mini">音声（圧縮しないとき）</p><div class="tl-row">'+field('hz','サンプリング周波数（Hz）','44100')+field('qb','量子化ビット数','16')+sel('ch','チャンネル',[['1','モノラル（1）'],['2','ステレオ（2）']],'2')+field('sec','時間（秒）','60')+'</div><div class="o2"></div>',
    '1KB＝10<sup>3</sup>バイト、1MB＝10<sup>6</sup>バイトで計算します。');
  live(b,function(){
    var v=vals(b), img=num(v.w,0)*num(v.h,0)*num(v.bit,0)/8, snd=num(v.hz,0)*num(v.qb,0)*num(v.ch,1)*num(v.sec,0)/8;
    q(b,'.o1').innerHTML=steps([fmt(num(v.w,0),0)+' × '+fmt(num(v.h,0),0)+' 画素 × '+v.bit+' ビット ÷ 8 ＝ '+sci(img)+' バイト'])+ans('画像のデータ量',size(img));
    q(b,'.o2').innerHTML=steps([fmt(num(v.hz,0),0)+' 回／秒 × '+fmt(num(v.qb,0),0)+' ビット × '+v.ch+' × '+fmt(num(v.sec,0))+' 秒 ÷ 8 ＝ '+sci(snd)+' バイト'])+ans('音声のデータ量',size(snd));
  });
};
function size(x){ return x>=1e9?fmt(x/1e9,2)+' GB':x>=1e6?fmt(x/1e6,2)+' MB':x>=1e3?fmt(x/1e3,2)+' KB':fmt(x,0)+' バイト'; }

function init(){ qa(document,'div.tool[data-tool]').forEach(function(el){ var f=T[el.dataset.tool]; if(f&&!el.dataset.ready){ el.dataset.ready='1'; try{ f(el,el.dataset.opt||''); }catch(e){ el.innerHTML='<p class="tl-msg">この図を表示できませんでした。</p>'; } } }); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
window.TOOLS=T;
})();
