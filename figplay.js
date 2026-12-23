// 図を順番に見せる（▶ 順番に見る）。流れ・手順の図だけが対象。最初は今までどおり全部表示
(function(){
'use strict';
var LIST={"vol4/ch19a.html":[[1,"図S-2","y"],[4,"図S-5"]],"vol8/ch20a.html":[[0,"図A-1"],[1,"図A-2"],[3,"図A-4"]],"vol8/ch20b.html":[[0,"図B-1"],[1,"図B-2"],[2,"図B-3"],[4,"図B-5"]],"vol9/ch01.html":[[0,"図1-1","y-"],[2,"図1-3"],[3,"図1-4"]],"vol9/ch02.html":[[0,"図2-1"],[4,"図2-5"]],"vol10/ch01.html":[[5,"図1-6"],[6,"図1-7"],[7,"図1-8"],[8,"図1-9"]],"vol10/ch02.html":[[2,"図2-3"]],"vol10/ch03.html":[[0,"図3-1"],[2,"図3-3"],[3,"図3-4"],[4,"図3-5"]],"vol11/ch01.html":[[0,"図1-1","y-"],[2,"図1-3"],[4,"図1-5","y"],[5,"図1-6"]],"vol11/ch02.html":[[5,"図2-6","y"],[6,"図2-7"]],"vol12/ch02.html":[[3,"図2-4"]],"vol12/ch05.html":[[1,"図5-2"],[3,"図5-4"]],"vol12/ch06.html":[[1,"図6-2"],[3,"図6-4"]],"vol12/ch07.html":[[0,"図7-1"],[2,"図7-3"]],"vol13/ch01.html":[[0,"図1-1"],[1,"図1-2"]],"vol13/ch02.html":[[1,"図2-2"],[2,"図2-3"],[3,"図2-4"]],"vol13/ch03.html":[[0,"図3-1"],[1,"図3-2"]],"vol13/ch04.html":[[1,"図4-2"]],"vol13/ch05.html":[[1,"図5-2"],[2,"図5-3"]],"vol13/ch06.html":[[0,"図6-1"],[1,"図6-2"]],"vol13/ch07.html":[[0,"図7-1"],[2,"図7-3"],[3,"図7-4"]],"vol13/ch08.html":[[1,"図8-2"]],"vol14/ch01.html":[[0,"図1-1"]],"vol14/ch02.html":[[1,"図2-2"]],"vol14/ch03.html":[[0,"図3-1"]],"vol14/ch04.html":[[0,"図4-1"],[1,"図4-2"],[2,"図4-3"]],"vol14/ch05.html":[[2,"図5-3"]],"vol14/ch06.html":[[1,"図6-2"]],"vol14/ch07.html":[[1,"図7-2"],[2,"図7-3"]],"vol14/ch08.html":[[0,"図8-1"]],"vol14/ch09.html":[[0,"図9-1"]],"vol15/ch01.html":[[0,"図1-1"]],"vol15/ch02.html":[[2,"図2-3"]],"vol15/ch03.html":[[3,"図3-4"]],"vol15/ch04.html":[[0,"図4-1"],[1,"図4-2"],[2,"図4-3"]],"vol15/ch05.html":[[1,"図5-2"],[2,"図5-3"]],"vol15/ch06.html":[[0,"図6-1"],[2,"図6-3"]],"vol15/ch07.html":[[0,"図7-1"],[2,"図7-3"],[3,"図7-4"]],"vol15/ch08.html":[[0,"図8-1"],[3,"図8-4"]],"vol15/ch09.html":[[0,"図9-1"]],"vol15/ch10.html":[[3,"図10-4"]],"vol15/ch11.html":[[2,"図11-3"],[3,"図11-4"]],"vol15/ch12.html":[[1,"図12-2"],[2,"図12-3"]],"vol15/ch13.html":[[3,"図13-4"]],"vol15/ch14.html":[[2,"図14-3"]],"vol1/ch03.html":[[1,"図3-2"]],"vol1/ch07.html":[[0,"図7-1"]],"vol1/ch08.html":[[0,"図8-1"]],"vol1/ch10.html":[[1,"図10-2"]],"vol1/ch11.html":[[0,"図11-1"]],"vol1/ch12.html":[[0,"図12-1"]],"vol2/ch01.html":[[0,"図1-1"]],"vol2/ch03.html":[[1,"図3-2"]],"vol2/ch07.html":[[1,"図7-2"]],"vol2/ch08.html":[[1,"図8-2"]],"vol3/ch02.html":[[1,"図2-2"]],"vol3/ch03.html":[[1,"図3-2"]],"vol3/ch06.html":[[1,"図6-2"]],"vol3/ch08.html":[[2,"図8-3"]],"vol3/ch09.html":[[0,"図9-1"],[1,"図9-2"],[2,"図9-3"]],"vol3/ch13.html":[[1,"図13-2"]],"vol3/ch18.html":[[0,"図18-1"]],"vol4/ch01.html":[[1,"図1-2"]],"vol4/ch04.html":[[0,"図4-1"],[1,"図4-2"]],"vol4/ch08.html":[[1,"図8-2"]],"vol4/ch09.html":[[0,"図9-1"]],"vol5/ch10.html":[[1,"図10-2"]],"vol5/ch16.html":[[0,"図16-1"]],"vol6/ch03.html":[[1,"図3-2"]],"vol6/ch06.html":[[3,"図6-4"]],"vol6/ch09.html":[[1,"図9-2"]],"vol7/ch02.html":[[4,"図2-5"],[5,"図2-6"]],"vol7/ch04.html":[[4,"図4-5"]],"vol7/ch13.html":[[2,"図13-3"]],"vol7/ch14.html":[[3,"図14-4"]],"vol7/ch15.html":[[1,"図15-2"]]};
var TITLES={"vol4/ch19a.html":"第4巻 補章 数理・データサイエンス・AIを題材にしたプログラム | ITのしくみ","vol8/ch20a.html":"第8巻 補章1 ガバナンスと監査 ― 会社を正しく動かし、確かめる | ITのしくみ","vol8/ch20b.html":"第8巻 補章2 デジタルサービスとデジタルツール ― 仕事を支える道具 | ITのしくみ","vol9/ch01.html":"第9巻 第1章 データマネジメント ― データを会社の資産として扱う | ITのしくみ","vol9/ch02.html":"第9巻 第2章 データ基盤とデータの下ごしらえ ― ためる・集める・整える | ITのしくみ","vol10/ch01.html":"第10巻 第1章 AIの仕組み ― 機械学習から生成AI・AIエージェントまで | ITのしくみ","vol10/ch02.html":"第10巻 第2章 AIを仕事で使う ― できること・できないことを見分ける | ITのしくみ","vol10/ch03.html":"第10巻 第3章 情報倫理とAI倫理 ― 技術者としての責任 | ITのしくみ","vol11/ch01.html":"第11巻 第1章 デザインのアプローチ ― 使う人から考える | ITのしくみ","vol11/ch02.html":"第11巻 第2章 情報デザインとデジタルメディア ― 伝わる形にする | ITのしくみ","vol12/ch02.html":"第12巻 第2章 AWSクラウドへの移行 | ITのしくみ","vol12/ch05.html":"第12巻 第5章 データベース・ネットワーク・ストレージ | ITのしくみ","vol12/ch06.html":"第12巻 第6章 AI・分析とその他のサービス | ITのしくみ","vol12/ch07.html":"第12巻 第7章 料金・請求・サポート | ITのしくみ","vol13/ch01.html":"第13巻 第1章 方針とリスクアセスメント | ITのしくみ","vol13/ch02.html":"第13巻 第2章 規程・点検・監査・コンプライアンス | ITのしくみ","vol13/ch03.html":"第13巻 第3章 人・取引先・情報の集め方と伝え方 | ITのしくみ","vol13/ch04.html":"第13巻 第4章 安全なシステムを企画・設計する | ITのしくみ","vol13/ch05.html":"第13巻 第5章 安全に作り、確かめ、運用する | ITのしくみ","vol13/ch06.html":"第13巻 第6章 暗号・マルウェア対策・データ保護・物理 | ITのしくみ","vol13/ch07.html":"第13巻 第7章 監視とログ・ネットワーク・脆弱性・アカウント | ITのしくみ","vol13/ch08.html":"第13巻 第8章 インシデント管理 | ITのしくみ","vol14/ch01.html":"第14巻 第1章 安全なアクセスを設計する | ITのしくみ","vol14/ch02.html":"第14巻 第2章 安全なネットワークとアプリを設計する | ITのしくみ","vol14/ch03.html":"第14巻 第3章 データを守る設計 | ITのしくみ","vol14/ch04.html":"第14巻 第4章 スケールする疎結合の設計 | ITのしくみ","vol14/ch05.html":"第14巻 第5章 止まらない設計と災害対策 | ITのしくみ","vol14/ch06.html":"第14巻 第6章 ストレージとコンピューティングの性能 | ITのしくみ","vol14/ch07.html":"第14巻 第7章 データベースとネットワークの性能 | ITのしくみ","vol14/ch08.html":"第14巻 第8章 データの取り込みと変換 | ITのしくみ","vol14/ch09.html":"第14巻 第9章 コストを最適化する設計 | ITのしくみ","vol15/ch01.html":"第15巻 第1章 システムの要件を決める | ITのしくみ","vol15/ch02.html":"第15巻 第2章 アーキテクチャを設計する | ITのしくみ","vol15/ch03.html":"第15巻 第3章 ネットワーク基盤を設計し、運用する | ITのしくみ","vol15/ch04.html":"第15巻 第4章 フィジカルコンピューティング | ITのしくみ","vol15/ch05.html":"第15巻 第5章 作って、確かめて、動かし続ける | ITのしくみ","vol15/ch06.html":"第15巻 第6章 データマネジメントの方針と体制 | ITのしくみ","vol15/ch07.html":"第15巻 第7章 データ活用を支え、組織に根づかせる | ITのしくみ","vol15/ch08.html":"第15巻 第8章 データ分析とAIの活用 | ITのしくみ","vol15/ch09.html":"第15巻 第9章 データ基盤とデータパイプライン | ITのしくみ","vol15/ch10.html":"第15巻 第10章 データ処理とアルゴリズム | ITのしくみ","vol15/ch11.html":"第15巻 第11章 ビジネスの変革とデジタル戦略 | ITのしくみ","vol15/ch12.html":"第15巻 第12章 サービスマネジメント | ITのしくみ","vol15/ch13.html":"第15巻 第13章 プロジェクトマネジメント | ITのしくみ","vol15/ch14.html":"第15巻 第14章 ガバナンス・内部統制・監査 | ITのしくみ","vol1/ch03.html":"第1巻 第3章 LANの中身 ― ケーブル・スイッチ・無線LAN | ITのしくみ","vol1/ch07.html":"第1巻 第7章 TCP・UDP・ポート番号 ― 届け方と部屋番号 | ITのしくみ","vol1/ch08.html":"第1巻 第8章 DHCP ― 設定を自動で配る係 | ITのしくみ","vol1/ch10.html":"第1巻 第10章 Webの仕組み ― ブラウザで何が起きているか | ITのしくみ","vol1/ch11.html":"第1巻 第11章 メールの仕組み ― 先輩が聞かれた質問に答える | ITのしくみ","vol1/ch12.html":"第1巻 第12章 回線と拠点をつなぐ ― WAN・インターネット回線・VPN・モバイル | ITのしくみ","vol2/ch01.html":"第2巻 第1章 コンピューターの全体像 | ITのしくみ","vol2/ch03.html":"第2巻 第3章 CPU | ITのしくみ","vol2/ch07.html":"第2巻 第7章 OSの役割 | ITのしくみ","vol2/ch08.html":"第2巻 第8章 プロセスとタスク管理 | ITのしくみ","vol3/ch02.html":"第3巻 第2章 攻撃する側を知る | ITのしくみ","vol3/ch03.html":"第3巻 第3章 マルウェア | ITのしくみ","vol3/ch06.html":"第3巻 第6章 Webアプリを狙う攻撃 | ITのしくみ","vol3/ch08.html":"第3巻 第8章 暗号の仕組み | ITのしくみ","vol3/ch09.html":"第3巻 第9章 デジタル署名と証明書 | ITのしくみ","vol3/ch13.html":"第3巻 第13章 組織の守り | ITのしくみ","vol3/ch18.html":"第3巻 第18章 「ウイルスかも？」と言われたら | ITのしくみ","vol4/ch01.html":"第4巻 第1章　プログラムとは何か | ITのしくみ","vol4/ch04.html":"第4巻 第4章　選択と繰返し | ITのしくみ","vol4/ch08.html":"第4巻 第8章　データ構造（1） | ITのしくみ","vol4/ch09.html":"第4巻 第9章　データ構造（2） | ITのしくみ","vol5/ch10.html":"第5巻 第10章 SQL（4）変える | ITのしくみ","vol5/ch16.html":"第5巻 第16章 速く探す | ITのしくみ","vol6/ch03.html":"第6巻 第3章 サーバーの役割いろいろ ― Web・メール・ファイル・DNS | ITのしくみ","vol6/ch06.html":"第6巻 第6章 ユーザーと権限 ― 誰が何をしてよいか | ITのしくみ","vol6/ch09.html":"第6巻 第9章 ソフトの入れ方と更新 ― ダウンロード・インストール・パッケージ | ITのしくみ","vol7/ch02.html":"第7巻 第2章 開発の進め方 | ITのしくみ","vol7/ch04.html":"第7巻 第4章 業務とデータを図にする | ITのしくみ","vol7/ch13.html":"第7巻 第13章 運用 | ITのしくみ","vol7/ch14.html":"第7巻 第14章 サービスマネジメント① | ITのしくみ","vol7/ch15.html":"第7巻 第15章 サービスマネジメント② | ITのしくみ"};
var path=decodeURIComponent(location.pathname), key=null;
Object.keys(LIST).forEach(function(k){ if(path.slice(-k.length)===k) key=k; });
if(!key){ var tt=(document.title||'').trim(); Object.keys(TITLES).forEach(function(k){ if(TITLES[k]===tt) key=k; }); }
if(!key) return;
var NS='http://www.w3.org/2000/svg';
function reduced(){ return document.body.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }
var css='.fp{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin:.5rem 0 .2rem}'+
 '.fp button{font:inherit;font-size:.85rem;font-weight:600;border:0;border-radius:999px;padding:.5rem .95rem;min-height:40px;background:rgba(0,113,227,.1);color:var(--ac,#0071e3);cursor:pointer;transition:transform .1s ease-out}'+
 '.fp button.pri{background:var(--ac,#0071e3);color:#fff}.fp button:active{transform:scale(.96)}.fp button:focus-visible{outline:3px solid rgba(0,113,227,.45);outline-offset:2px}'+
 '.fp span{font-size:.8rem;color:var(--mut,#6e6e73);font-variant-numeric:tabular-nums;margin-left:.2rem}'+
 'svg .fp-h{opacity:0}svg .fp-in{opacity:1;transition:opacity .45s ease,transform .5s cubic-bezier(.22,1,.36,1)}'+
 'svg .fp-node.fp-h{scale:.94}svg .fp-node{transform-box:fill-box;transform-origin:center}'+
 'svg .fp-now{filter:drop-shadow(0 0 6px rgba(255,204,0,.9))}'+
 '@media (prefers-reduced-motion:reduce){svg .fp-node.fp-h{scale:none}svg .fp-in{transition:opacity .3s}}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

function units(svg){
  var skip={defs:1,style:1,title:1,desc:1,marker:1,clippath:1,lineargradient:1,radialgradient:1,pattern:1,mask:1};
  var els=Array.prototype.filter.call(svg.children,function(e){ return !skip[e.tagName.toLowerCase()]; });
  var guard=0;
  while(els.length<5&&els.some(function(e){return e.tagName.toLowerCase()==='g';})&&guard++<4){
    els=els.reduce(function(a,e){ return a.concat(e.tagName.toLowerCase()==='g'?Array.prototype.filter.call(e.children,function(x){return !skip[x.tagName.toLowerCase()];}):[e]); },[]);
  }
  return els;
}
function bb(e){ try{ var b=e.getBBox(); return b; }catch(x){ return {x:0,y:0,width:0,height:0}; } }
function kind(e,VA){
  var t=e.tagName.toLowerCase(), b=bb(e), a=b.width*b.height;
  if(t==='text') return 'text';
  if(t==='g'){ var sh=e.querySelector('rect,circle,ellipse'); if(sh){ var sb=bb(sh); if(sb.width*sb.height>=Math.max(900,VA*0.004)) return a>=VA*0.6?'base':'node'; } return e.querySelector('text')?'text':'conn'; }
  if(t==='rect'||t==='circle'||t==='ellipse'){ if(a>=VA*0.6) return 'base'; return a>=Math.max(900,VA*0.004)?'node':'text'; }
  if(t==='polygon'){ return a>=Math.max(1400,VA*0.006)?'node':'conn'; }
  if(t==='path'){ var f=(e.getAttribute('fill')||'').toLowerCase(); if(f&&f!=='none'&&a>=Math.max(1400,VA*0.006)) return a>=VA*0.6?'base':'node'; return 'conn'; }
  if(t==='line'||t==='polyline') return 'conn';
  if(t==='image') return a>=VA*0.6?'base':'node';
  return 'text';
}
function inside(b,o){ return b.x>=o.x-1&&b.y>=o.y-1&&b.x+b.width<=o.x+o.width+1&&b.y+b.height<=o.y+o.height+1; }
function segment(svg,mode){
  var gs=svg.querySelectorAll('g[data-step]');
  if(gs.length){ var mm={}; Array.prototype.forEach.call(gs,function(g){ (mm[g.getAttribute('data-step')]=mm[g.getAttribute('data-step')]||[]).push(g); });
    return {base:[],steps:Object.keys(mm).sort(function(a,b){return a-b;}).map(function(k){ return {items:mm[k],node:mm[k],explicit:true}; })}; }
  var vb=svg.viewBox&&svg.viewBox.baseVal, VA=vb&&vb.width?vb.width*vb.height:(svg.clientWidth*svg.clientHeight||1);
  var els=units(svg), base=[], steps=[], cur=null, pend=[], lastNodeBox=null;
  if(mode) return spatial(svg,els,VA,mode);
  els.forEach(function(e){
    var k=kind(e,VA);
    if(k==='base'){ base.push(e); return; }
    if(k==='node'){
      var b=bb(e);
      if(cur&&lastNodeBox&&!pend.length&&inside(b,lastNodeBox)){ cur.items.push(e); return; }
      cur={items:pend.concat([e]),node:[e]}; pend=[]; steps.push(cur); lastNodeBox=b; return;
    }
    if(k==='conn'){ pend.push(e); return; }
    // text and small shapes
    if(pend.length){ pend.push(e); return; }
    if(!cur){ base.push(e); return; }
    cur.items.push(e);
  });
  if(pend.length){ // 最後にまとめて描かれた矢印は、1本ずつに分ける
    var ch=[], c0=null; pend.forEach(function(e){ var t=e.tagName.toLowerCase(); if(!c0||t==='line'||t==='path'||t==='polyline'){ if(!c0||c0.some(function(x){ var tt=x.tagName.toLowerCase(); return tt==='line'||tt==='path'||tt==='polyline'; })&&(t==='line'||t==='path'||t==='polyline')){ c0=[]; ch.push(c0); } } c0.push(e); });
    if(ch.length>6){ var mm=[]; var gg=Math.ceil(ch.length/6); for(var q=0;q<ch.length;q+=gg) mm.push([].concat.apply([],ch.slice(q,q+gg))); ch=mm; }
    ch.forEach(function(c){ steps.push({items:c,node:[]}); });
  }
  var notext=steps.filter(function(x){ return x.node.length&&!x.items.some(function(e){ return e.tagName.toLowerCase()==='text'||(e.querySelector&&e.querySelector('text')); }); }).length;
  if(steps.length<=2||notext>=2) return spatial(svg,els,VA);
  // too many steps: group them
  if(steps.length>12){ var g=Math.ceil(steps.length/10), m=[]; for(var i=0;i<steps.length;i+=g){ var it=[],nd=[]; steps.slice(i,i+g).forEach(function(s){ it=it.concat(s.items); nd=nd.concat(s.node); }); m.push({items:it,node:nd}); } steps=m; }
  return {base:base,steps:steps};
}
// 位置で分ける（左→右、または上→下）。描かれた順番が流れと合わない図のため
function spatial(svg,els,VA,mode){
  var vb=svg.viewBox.baseVal, W=vb.width||svg.clientWidth, H=vb.height||svg.clientHeight, ax=mode?mode.charAt(0):(W>H*1.15?'x':'y'), rev=mode&&mode.charAt(1)==='-';
  var base=[], it=[];
  els.forEach(function(e){ var b=bb(e), len=ax==='x'?b.width:b.height, span=ax==='x'?W:H;
    if(b.width*b.height>=VA*0.6||len>=span*0.6) base.push(e); else it.push({e:e,c:ax==='x'?b.x+b.width/2:b.y+b.height/2}); });
  it.sort(function(a,b){ return rev?b.c-a.c:a.c-b.c; });
  it.forEach(function(x){ if(rev) x.c=-x.c; });
  var N=Math.min(8,Math.max(3,Math.floor(it.length/4)));
  var gaps=[]; for(var i=1;i<it.length;i++) gaps.push({i:i,g:it[i].c-it[i-1].c});
  var cut=gaps.sort(function(a,b){ return b.g-a.g; }).slice(0,N-1).filter(function(x){ return x.g>2; }).map(function(x){ return x.i; }).sort(function(a,b){ return a-b; });
  var steps=[], from=0; cut.concat([it.length]).forEach(function(c){ var g=it.slice(from,c).map(function(x){ return x.e; }); from=c;
    if(g.length) steps.push({items:g,node:g.filter(function(e){ return kind(e,VA)==='node'; }).slice(0,1)}); });
  return {base:base,steps:steps,mode:ax};
}
function prepConn(e){
  var t=e.tagName.toLowerCase();
  if((t==='line'||t==='path'||t==='polyline')&&e.getTotalLength){
    try{ var L=e.getTotalLength(); e.__len=L; }catch(x){}
  }
}
function drawConn(e,ms){
  if(!e.__len||reduced()) return;
  var dash=e.getAttribute('stroke-dasharray');
  if(dash) return; // 点線はそのまま（フェードだけ）
  e.style.strokeDasharray=e.__len; e.style.strokeDashoffset=e.__len;
  e.getBoundingClientRect();
  e.style.transition='stroke-dashoffset '+ms+'ms ease-out';
  e.style.strokeDashoffset='0';
  setTimeout(function(){ e.style.strokeDasharray=''; e.style.strokeDashoffset=''; e.style.transition=''; },ms+60);
}
function setup(fig,svg,mode){
  var seg=null, at=-1, timer=null;
  var bar=document.createElement('div'); bar.className='fp';
  bar.innerHTML='<button type="button" class="pri" data-a="play">▶ 順番に見る</button><button type="button" data-a="next" hidden>1つ進む</button><button type="button" data-a="all" hidden>全体を見る</button><span hidden></span>';
  var cap=fig.querySelector('figcaption'); fig.insertBefore(bar,cap||null);
  var bPlay=bar.querySelector('[data-a=play]'), bNext=bar.querySelector('[data-a=next]'), bAll=bar.querySelector('[data-a=all]'), cnt=bar.querySelector('span');
  function ensure(){ if(!seg){ seg=segment(svg,mode); seg.steps.forEach(function(s){ s.items.forEach(function(e){ prepConn(e); if(s.explicit) Array.prototype.forEach.call(e.querySelectorAll('path,line,polyline'),prepConn); }); s.node.forEach(function(e){ e.classList.add('fp-node'); }); }); } return seg; }
  function allItems(){ var a=[]; seg.steps.forEach(function(s){ a=a.concat(s.items); }); return a; }
  function hideAll(){ allItems().forEach(function(e){ e.classList.remove('fp-in','fp-now'); e.classList.add('fp-h'); }); }
  function showStep(i){
    var s=seg.steps[i]; if(!s) return;
    allItems().forEach(function(e){ e.classList.remove('fp-now'); });
    if(s.explicit){ s.items.forEach(function(g){ Array.prototype.forEach.call(g.querySelectorAll('path,line,polyline'),function(p){ drawConn(p,420); }); g.classList.remove('fp-h'); g.classList.add('fp-in','fp-now'); }); cnt.textContent=(i+1)+' / '+seg.steps.length; return; }
    s.items.forEach(function(e,j){
      var isConn=!s.node.length||s.items.indexOf(s.node[0])>j;
      if(isConn) drawConn(e,380);
      setTimeout(function(){ e.classList.remove('fp-h'); e.classList.add('fp-in'); },isConn||reduced()?0:220);
    });
    s.node.forEach(function(e){ setTimeout(function(){ e.classList.add('fp-now'); },230); });
    cnt.textContent=(i+1)+' / '+seg.steps.length;
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; } bPlay.textContent=at>=seg.steps.length-1?'▶ もう一度':'▶ 続きを自動で'; }
  function finish(){ stop(); allItems().forEach(function(e){ e.classList.remove('fp-h','fp-now'); e.classList.add('fp-in'); }); at=-1; bPlay.textContent='▶ 順番に見る'; bNext.hidden=bAll.hidden=cnt.hidden=true; }
  function start(){ ensure(); if(!seg.steps.length) return; if(at<0||at>=seg.steps.length-1){ hideAll(); at=-1; } bNext.hidden=bAll.hidden=cnt.hidden=false; bPlay.textContent='❙❙ 止める';
    timer=setInterval(function(){ if(at<seg.steps.length-1){ at++; showStep(at); } else { stop(); } },reduced()?1300:1100);
    if(at<seg.steps.length-1){ at++; showStep(at); } }
  bar.addEventListener('click',function(e){
    var a=e.target.closest('[data-a]'); if(!a) return; a=a.dataset.a;
    if(a==='play'){ if(timer){ stop(); } else start(); }
    else if(a==='next'){ ensure(); if(timer) stop(); if(at<0){ hideAll(); } if(at<seg.steps.length-1){ at++; showStep(at); } stop(); }
    else if(a==='all'){ finish(); }
  });
  fig.__fp={segment:function(){ return ensure(); },show:showStep,hide:hideAll,finish:finish};
}
function init(){
  var figs=document.querySelectorAll('figure');
  LIST[key].forEach(function(x){
    var fig=figs[x[0]]; if(!fig) return;
    var cap=fig.querySelector('figcaption'), svg=fig.querySelector('svg');
    if(!svg||!cap||fig.closest('.mo-alt')||(fig.nextElementSibling&&fig.nextElementSibling.classList.contains('anim'))||cap.textContent.replace(/\s/g,'').indexOf(x[1].replace(/\s/g,''))!==0) return;
    setup(fig,svg,x[2]);
  });
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
