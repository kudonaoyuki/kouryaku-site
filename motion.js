// 動く図。スマホの幅（360）で描き、コマからコマへ、ばねの動きでつなぐ。途中で押しても今の位置から動き直す
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg', R={}, body=document.body;
var IC={
 pc:'M3 5h18v11H3zM8 20h8M12 16v4', server:'M4 4h16v6H4zM4 14h16v6H4zM7.5 7h.01M7.5 17h.01M11 7h5M11 17h5',
 router:'M3 13h18v6H3zM7 16h.01M11 16h.01M12 13V9M8.5 6.8a5 5 0 0 1 7 0M6 4.2a8.6 8.6 0 0 1 12 0', phone:'M7 2.5h10v19H7zM11 18.5h2',
 db:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
 lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', key:'M8 11.5a4 4 0 1 0 0 .1M12 11.5h9M17.5 11.5v3.5M21 11.5v3', mail:'M3 6h18v12H3zM3 7l9 7 9-7',
 doc:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
 globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3.4 3 3.4 15 0 18M12 3c-3.4 3-3.4 15 0 18', ai:'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z',
 search:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5l5 5', cpu:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
 eye:'M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', box:'M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'};
function E(t,a,p,x){ var e=document.createElementNS(NS,t); for(var k in a) if(a[k]!=null) e.setAttribute(k,a[k]); if(x!=null) e.textContent=x; if(p) p.appendChild(e); return e; }
function H(t,c,p,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; if(p) p.appendChild(e); return e; }
function tw(s,fs){ var w=0; s=String(s); for(var i=0;i<s.length;i++){ var c=s.charCodeAt(i); w+=c<0x2000?((c>=65&&c<=90)?.68:.57):c<0x2100?.7:1; } return w*fs; }
function calm(){ return body.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }
var ANI=['x','y','k','o','p','w'];
function Scene(svg){ this.svg=svg; this.it={}; this.order=[]; }
Scene.prototype={
 reg:function(id,g,st,api){ st.x=st.x||0; st.y=st.y||0; if(st.k==null) st.k=1; if(st.o==null) st.o=1; if(st.p==null) st.p=1; if(st.w==null) st.w=1;
  var o={id:id,g:g,init:st,cur:{},vel:{},to:{},way:[],api:api||{},tm:null}; ANI.forEach(function(a){ o.cur[a]=o.to[a]=st[a]; o.vel[a]=0; }); this.it[id]=o; this.order.push(id); return o; },
 // 箱：t=題 sub=小さい字 ic=絵 tone=色 top=題を上に付ける
 box:function(id,x,y,w,h,t,a){ a=a||{}; var g=E('g',{'class':'mo-n'},this.svg), fs=a.fs||13, sf=a.sf||10.5, api={};
  E('rect',{x:-w/2-3.5,y:-h/2-3.5,width:w+7,height:h+7,rx:(a.r==null?11:a.r)+3.5,'class':'mo-halo'},g);
  E('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:a.r==null?11:a.r,'class':'mo-r'},g);
  var ty=a.top?-h/2+fs*.5+5:0, tx=0;
  if(a.ic){ var s=a.is||20; if(a.icl){ E('path',{d:IC[a.ic],'class':'mo-i',transform:'translate('+(-w/2+9)+','+(-s/2)+') scale('+s/24+')'},g); tx=s/2+2; if(a.sub!=null) ty=-sf*.68; } else { E('path',{d:IC[a.ic],'class':'mo-i',transform:'translate('+(-s/2)+','+(-h/2+7)+') scale('+s/24+')'},g); ty=h/2-(a.sub!=null?sf+fs*.5+7:fs*.5+7); } }
  else if(a.sub!=null&&!a.top) ty=-sf*.62;
  var T=E('text',{x:a.left?-w/2+10:tx,y:ty,'font-size':fs,'class':'mo-t'+(a.left?' l':'')+(a.mono?' m':'')},g,t);
  var S=a.sub!=null?E('text',{x:a.left?-w/2+10:tx,y:a.top?ty+fs+3:ty+fs*.5+sf*.72+2,'font-size':sf,'class':'mo-s'+(a.left?' l':'')},g,a.sub):null;
  api.t=function(v){ T.textContent=v; }; api.sub=function(v){ if(S) S.textContent=v; };
  return this.reg(id,g,{x:x,y:y,k:a.k,o:a.o,t:t,sub:a.sub,tone:a.tone||'',hl:a.hl||0},api); },
 // 小さい札
 chip:function(id,x,y,t,a){ a=a||{}; var g=E('g',{'class':'mo-n mo-c'},this.svg), fs=a.fs||12, h=a.h||fs+12, r=E('rect',{y:-h/2,height:h,rx:h/2,'class':'mo-r'},g), I=null;
  if(a.ic) I=E('path',{d:IC[a.ic],'class':'mo-i'},g); var T=E('text',{y:0,'font-size':fs,'class':'mo-t'},g,'');
  var api={t:function(v){ T.textContent=v; var ic=a.ic?fs+5:0, w=Math.max(h,(v?tw(v,fs):0)+ic+(v?18:8)); r.setAttribute('x',-w/2); r.setAttribute('width',w); T.setAttribute('x',ic/2); if(I) I.setAttribute('transform','translate('+(v?-w/2+8:-(fs+3)/2)+','+(-(fs+3)/2)+') scale('+(fs+3)/24+')'); }}; api.t(t);
  return this.reg(id,g,{x:x,y:y,k:a.k,o:a.o,t:t,tone:a.tone||'',hl:0},api); },
 txt:function(id,x,y,t,a){ a=a||{}; var g=E('g',{'class':'mo-n mo-x'},this.svg), T=E('text',{'font-size':a.fs||12,'class':'mo-t'+(a.left?' l':a.right?' r':'')+(a.b?' b':'')+(a.mono?' m':'')},g,t);
  return this.reg(id,g,{x:x,y:y,o:a.o,t:t,tone:a.tone||'mut'},{t:function(v){ T.textContent=v; }}); },
 // 線：点を結ぶ。p=どこまで描いたか（0〜1）。base=薄い線をいつも見せる
 link:function(id,pts,a){ a=a||{}; var g=E('g',{'class':'mo-l'+(a.dash?' d':'')},this.svg), d=typeof pts==='string'?pts:pts.map(function(q,i){ return (i?'L':'M')+q[0]+' '+q[1]; }).join('');
  if(a.base) E('path',{d:d,'class':'mo-base'},g); var P=E('path',{d:d,'class':'mo-p'},g), L=P.getTotalLength?P.getTotalLength():100, A=null, m=null;
  if(a.dash){ var mid='mk'+(Scene.n=(Scene.n||0)+1); m=E('mask',{id:mid,maskUnits:'userSpaceOnUse',x:-400,y:-800,width:1200,height:1600},g); m=E('path',{d:d,stroke:'#fff','stroke-width':14,fill:'none'},m); P.setAttribute('mask','url(#'+mid+')'); }
  var Q=m||P; Q.setAttribute('stroke-dasharray',L+' '+(L+2));
  if(a.arrow!==0) A=E('path',{d:'M-7 -4.5L1 0L-7 4.5','class':'mo-a'},g);
  return this.reg(id,g,{o:a.o,p:a.p==null?0:a.p,tone:a.tone||''},{p:function(v){ v=Math.max(0,Math.min(1,v)); Q.setAttribute('stroke-dashoffset',L*(1-v)); if(A){ var e=P.getPointAtLength(L*v), b=P.getPointAtLength(Math.max(0,L*v-2)); A.setAttribute('transform','translate('+e.x+','+e.y+') rotate('+(Math.atan2(e.y-b.y,e.x-b.x)*180/Math.PI||0)+')'); A.style.opacity=v>.04?1:0; } }}); },
 area:function(id,x,y,w,h,t,a){ a=a||{}; var g=E('g',{'class':'mo-g'},this.svg); E('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:14},g); if(t) E('text',{x:a.c?0:-w/2+11,y:-h/2+14,'font-size':a.fs||11,'class':'mo-t'+(a.c?'':' l')},g,t);
  return this.reg(id,g,{x:x,y:y,o:a.o,tone:a.tone||''},{}); },
 // 棒：w（0〜1）で長さが変わる
 bar:function(id,x,y,w,h,a){ a=a||{}; var g=E('g',{'class':'mo-n mo-b'},this.svg); if(a.rail) E('rect',{x:0,y:-h/2,width:w,height:h,rx:Math.min(h/2,6),'class':'mo-rail'},g); var r=E('rect',{x:0,y:-h/2,width:w,height:h,rx:a.r==null?Math.min(h/2,6):a.r,'class':'mo-r'},g), T=a.t!=null?E('text',{x:w/2,y:0,'font-size':a.fs||11,'class':'mo-t'},g,a.t):null;
  return this.reg(id,g,{x:x,y:y,o:a.o,w:a.w==null?1:a.w,tone:a.tone||'ac',t:a.t},{w:function(v){ r.setAttribute('width',Math.max(0,w*v)); },t:function(v){ if(T) T.textContent=v; }}); }
};
function put(o){ var c=o.cur; o.g.setAttribute('transform','translate('+c.x.toFixed(2)+','+c.y.toFixed(2)+')'+(c.k!==1?' scale('+c.k.toFixed(3)+')':'')); o.g.style.opacity=c.o<.004?0:c.o>.996?1:c.o.toFixed(3); if(o.api.p) o.api.p(c.p); if(o.api.w) o.api.w(c.w); }
function disc(o,s){ ['t','sub'].forEach(function(k){ if(s[k]!=null&&o[k]!==s[k]&&o.api[k]){ o.api[k](s[k]); } o[k]=s[k]; }); o.g.setAttribute('data-tone',s.tone||''); o.g.classList.toggle('hl',!!s.hl); }
function init(box){
 var name=box.getAttribute('data-anim'), D=R[name]; if(!D||box.__mo) return; box.__mo=1; box.innerHTML=''; box.classList.add('mo');
 var head=H('div','mo-h',box); H('span','mo-tag',head,'動く図'); H('b','',head,D.t);
 var seg=H('div','mo-seg',box), stage=H('div','mo-stage',box), svg=E('svg',{viewBox:'0 0 360 '+D.h,role:'img','aria-label':'動く図：'+D.t},stage);
 var S=new Scene(svg); D.s(S); var F=D.f, n=F.length, st=[], base={};
 S.order.forEach(function(id){ var o=S.it[id]; base[id]=Object.assign({},o.init); });
 F.forEach(function(f){ var c={}, ch=f[1]||{}; for(var id in base) c[id]=Object.assign({},base[id]); for(var k in ch){ k.split(' ').forEach(function(id){ if(!c[id]) throw new Error(name+': '+id); Object.assign(c[id],ch[k]); }); } st.push(c); base={}; for(var q in c){ base[q]=Object.assign({},c[q]); delete base[q].v; delete base[q].d; if(!f[2]||!f[2].keep) base[q].hl=0; } });
 var cap=H('div','mo-cap',box), cs=F.map(function(f,i){ var p=H('p','',cap); H('i','',p,i+1); H('span','',p,f[0]); return p; }); cap.setAttribute('aria-live','polite');
 var ex=D.x?D.x(S,H('div','mo-x',box),stage):null;
 var bar=H('div','mo-bar',box), prev=btn('mo-pv','前のコマ','M15 5l-7 7 7 7'), play=btn('mo-pl','再生','M8 5l11 7-11 7z'), next=btn('mo-nx','次のコマ','M9 5l7 7-7 7'), lab=H('span','mo-pl-t',play,'再生');
 var segs=F.map(function(){ var s=H('span','',seg); return H('i','',s); });
 function btn(c,l,d){ var b=H('button',c,bar); b.type='button'; b.setAttribute('aria-label',l); var v=E('svg',{viewBox:'0 0 24 24',width:22,height:22,'aria-hidden':'true'},b); E('path',{d:d},v); return b; }
 var i=-1, raf=0, last=0, on=false, left=0, dur=0, vis=true;
 function wake(){ if(!raf){ last=performance.now(); raf=requestAnimationFrame(tick); } }
 function tick(t){ raf=0; var dt=Math.min(.034,(t-last)/1000)||.016, busy=false; last=t;
  S.order.forEach(function(id){ var o=S.it[id], mv=false;
   ANI.forEach(function(a){ var w=a==='o'?15:a==='p'||a==='w'?8.5:9.2, tg=o.to[a]; if(o.way.length&&(a==='x'||a==='y')){ tg=o.way[0][a==='x'?0:1]; w=11; }
    var e=o.cur[a]-tg, z=o.vel[a]; if(Math.abs(e)<(a==='x'||a==='y'?.12:.002)&&Math.abs(z)<(a==='x'||a==='y'?1.2:.02)&&!o.way.length){ if(e){ o.cur[a]=tg; mv=true; } o.vel[a]=0; return; }
    for(var q=0;q<2;q++){ var h=dt/2; z+=(-w*w*(o.cur[a]-tg)-2*w*z)*h; o.cur[a]+=z*h; } o.vel[a]=z; mv=true; });
   if(o.way.length&&Math.hypot(o.cur.x-o.way[0][0],o.cur.y-o.way[0][1])<14) o.way.shift();
   if(mv){ put(o); busy=true; } });
  if(on&&vis){ left-=dt; segs[i].style.transform='scaleX('+Math.max(0,Math.min(1,1-left/dur))+')'; if(left<=0){ if(i<n-1) go(i+1,true); else stop(); } busy=true; }
  if(busy) wake(); }
 function go(k,anim){ var fw=k===i+1&&anim&&!calm(), s=st[k]; i=k; if(ex&&ex.step) ex.step(k,fw);
  S.order.forEach(function(id){ var o=S.it[id], q=s[id], run=function(){ disc(o,q); ANI.forEach(function(a){ o.to[a]=q[a]; }); o.way=fw&&q.v?q.v.slice():[]; if(!fw){ ANI.forEach(function(a){ if(calm()||!anim) { o.cur[a]=q[a]; o.vel[a]=0; } }); put(o); } wake(); };
   clearTimeout(o.tm); if(fw&&q.d) o.tm=setTimeout(run,q.d); else run(); });
  cs.forEach(function(p,j){ p.classList.toggle('on',j===k); p.setAttribute('aria-hidden',j===k?'false':'true'); }); segs.forEach(function(e,j){ e.style.transform='scaleX('+(j<k||(j===k&&!on)?1:0)+')'; });
  prev.disabled=k===0; next.disabled=k===n-1; dur=left=Math.max(2.3,Math.min(5.6,1.1+F[k][0].length*.075)); }
 function stop(){ on=false; ui(); segs[i].style.transform='scaleX(1)'; }
 function ui(){ play.classList.toggle('on',on); play.querySelector('path').setAttribute('d',on?'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z':i>=n-1?'M12 5a7 7 0 1 1-6.6 4.7M5 4v5.5h5.5':'M8 5l11 7-11 7z'); play.classList.toggle('st',!on&&i>=n-1); lab.textContent=on?'止める':i>=n-1?'もう一度':i>0?'続き':'再生'; play.setAttribute('aria-label',lab.textContent); }
 play.addEventListener('click',function(){ if(on){ stop(); return; } on=true; if(i>=n-1) go(0,false); else if(i===0) go(1,true); else go(i,false); ui(); wake(); });
 prev.addEventListener('click',function(){ on=false; if(i>0) go(i-1,true); ui(); }); next.addEventListener('click',function(){ on=false; if(i<n-1) go(i+1,true); ui(); });
 stage.addEventListener('click',function(e){ if(e.target.closest('input')) return; on=false; if(i<n-1) go(i+1,true); ui(); });
 seg.addEventListener('click',function(e){ var r=seg.getBoundingClientRect(); on=false; go(Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/r.width*n))),false); ui(); });
 box.addEventListener('keydown',function(e){ if(e.target.tagName==='INPUT') return; if(e.key==='ArrowRight'){ next.click(); e.preventDefault(); } if(e.key==='ArrowLeft'){ prev.click(); e.preventDefault(); } });
 if(window.IntersectionObserver) new IntersectionObserver(function(x){ vis=x[0].isIntersecting; if(vis) wake(); },{threshold:.15}).observe(stage);
 go(0,false); S.order.forEach(function(id){ put(S.it[id]); }); ui(); box.__go=go; box.__n=n;
}
window.MO={add:function(n,d){ R[n]=d; },run:function(){ document.querySelectorAll('.anim[data-anim]').forEach(function(b){ if(R[b.getAttribute('data-anim')]) init(b); }); },tw:tw,calm:calm,E:E,H:H};
})();

(function(){ 'use strict'; var A=MO.add;
/* 第1巻：ネットワーク */
A('packet',{t:'データを小分けにして送る（パケット）',h:372,s:function(s){
  [74,180,286].forEach(function(x,i){ s.link('r'+i,'M180 74 C180 '+(i===1?110:104)+' '+x+' 100 '+x+' 142 L'+x+' 226 C'+x+' 268 180 262 180 298',{base:1,p:0,arrow:0,o:1}); s.box('n'+i+'a',x,150,34,30,'',{ic:'router',is:18,r:9}); s.box('n'+i+'b',x,218,34,30,'',{ic:'router',is:18,r:9}); });
  s.box('S',180,34,150,44,'送る側のPC',{ic:'pc',icl:1}); s.box('D',180,338,150,44,'受け取る側のPC',{ic:'pc',icl:1});
  s.box('big',180,88,190,34,'大きなデータ',{tone:'ac'});
  [1,2,3,4].forEach(function(n){ s.chip('p'+n,180,88,String(n),{o:0,tone:'so',k:.8}); });
  s.box('done',180,286,190,34,'元のデータ',{tone:'ok',o:0,k:.9}); },
 f:[['大きなデータを1つの塊で送ると、その間ずっと回線を独り占めしてしまう',{big:{hl:1}}],
  ['そこで、データをパケット（小包）という小さな単位に小分けする',{big:{o:0,k:1.05},p1:{x:75,o:1,k:1},p2:{x:145,o:1,k:1},p3:{x:215,o:1,k:1},p4:{x:285,o:1,k:1}}],
  ['1つ1つに荷札（ヘッダ）がつく。宛先・差出人・何番目かが書いてある',{p1:{x:45,t:'宛先・1番'},p2:{x:135,t:'宛先・2番'},p3:{x:225,t:'宛先・3番'},p4:{x:315,t:'宛先・4番'}}],
  ['パケットは、空いている別々の道を通ることもある',{p1:{t:'1',x:74,y:190,v:[[74,120]]},p2:{t:'2',x:180,y:184,v:[[180,120]],d:90},p3:{t:'3',x:286,y:204,v:[[286,120]],d:180},p4:{t:'4',x:180,y:120,d:320},r0:{p:.45},r1:{p:.45},r2:{p:.45}}],
  ['届く順番は、送った順とは限らない',{r0:{p:1},r1:{p:1},r2:{p:1},p2:{x:75,y:286,v:[[180,250]]},p4:{x:145,y:286,v:[[180,240]],d:260},p1:{x:215,y:286,v:[[74,240],[140,268]],d:420},p3:{x:285,y:286,v:[[286,240]],d:560}}],
  ['受け取った側は、札の番号を見て順に並べ直す',{r0:{o:.35},r1:{o:.35},r2:{o:.35},p1:{x:75,y:286},p2:{x:145,y:286},p3:{x:215,y:286},p4:{x:285,y:286}}],
  ['組み立てると、元のデータに戻る',{'p1 p2 p3 p4':{x:180,o:0},done:{o:1,k:1,d:180,hl:1}}]]});

A('encap',{t:'封筒に入れて送り、開けて受け取る',h:440,s:function(s){
  var Y=[62,158,254,350], N=['アプリケーション層','トランスポート層','インターネット層','ネットワーク'];
  s.txt('ta',58,12,'送る側',{b:1}); s.txt('tb',302,12,'受け取る側',{b:1});
  Y.forEach(function(y,i){ s.area('L'+i,180,y,352,88,''); s.box('n'+i,180,y,118,i===3?46:34,N[i],{fs:12,sub:i===3?'インタフェース層':null,sf:12}); });
  s.link('w','M58 396 L58 418 L302 418 L302 396',{base:1});
  function env(id,w,h,dy,t,o){ s.box(id,58,62+dy,w,h,t,{top:1,fs:10,o:o,r:8,k:.9}); }
  env('m',108,92,-22,'MAC札＋誤り検出',0); env('i',90,69,-14,'IP札',0); env('c',74,46,-7,'TCP札',0); s.box('d',58,62,60,24,'データ',{tone:'so',fs:12,r:7}); },
 f:(function(){ function at(x,y,o){ var r={}; r.d={x:x,y:y}; r.c={x:x,y:y-7,o:o>0?1:0,k:o>0?1:.9}; r.i={x:x,y:y-14,o:o>1?1:0,k:o>1?1:.9}; r.m={x:x,y:y-22,o:o>2?1:0,k:o>2?1:.9}; return r; }
  function f(c,x,y,o,n,ex){ var r=at(x,y,o); if(n!=null) r['n'+n]={hl:1}; ['c','i','m'].forEach(function(k,j){ r[k].tone=['ac','wa','ok'][j]; }); for(var q in ex||{}) r[q]=Object.assign(r[q]||{},ex[q]); return [c,r]; }
  return [f('送る側のアプリケーション層に、データ（Webページの要求）がある',58,62,0,0),f('トランスポート層へ渡すと、TCP札（ヘッダ）が前につく',58,164,1,1),f('インターネット層で、IP札がさらに外側につく',58,266,2,2),f('ネットワークインタフェース層で、MAC札と誤り検出がつく',58,368,3,3),
   f('封筒に何重にも入れた形で送る。これをカプセル化という',302,368,3,null,{w:{p:1},d:{v:[[58,400],[180,404],[290,400]]},c:{v:[[58,394],[180,398],[290,394]]},i:{v:[[58,388],[180,392],[290,388]]},m:{v:[[58,381],[180,385],[290,381]]}}),
   f('受け取る側は下の層から開ける。まずMAC札と誤り検出を外す',302,362,2,3,{m:{k:1.25}}),f('インターネット層で、IP札を外す',302,260,1,2,{i:{k:1.25}}),f('トランスポート層で、TCP札を外す',302,158,0,1,{c:{k:1.25}}),f('最後に、アプリケーション層が中身（データ）を取り出す',302,62,0,0)]; })()});

A('napt',{t:'1つの住所をみんなで使う（NAPT）',h:430,s:function(s){
  s.area('in',180,48,352,88,'社内のLAN'); s.box('a',88,54,150,52,'PC-A',{ic:'pc',icl:1,sub:'192.168.10.25'}); s.box('b',272,54,150,52,'PC-B',{ic:'pc',icl:1,sub:'192.168.10.26'});
  s.box('r',180,212,352,146,'ルーターの変換表（NAPT）',{top:1,fs:12.5}); s.txt('h1',92,172,'社内側（差出人）',{fs:11}); s.txt('h2',268,172,'外側（書き換え後）',{fs:11});
  s.box('l1',92,204,158,30,'192.168.10.25 : 50001',{fs:12,o:0,tone:'ac'}); s.box('g1',268,204,158,30,'203.0.113.10 : 61001',{fs:12,o:0,tone:'ac'});
  s.box('l2',92,246,158,30,'192.168.10.26 : 50001',{fs:12,o:0,tone:'wa'}); s.box('g2',268,246,158,30,'203.0.113.10 : 61002',{fs:12,o:0,tone:'wa'});
  s.box('n',180,396,180,48,'インターネット',{ic:'globe',icl:1,tone:'dk'});
  s.chip('p',88,96,'差出人 192.168.10.25 : 50001',{o:0,tone:'so',k:.9}); s.chip('q',272,96,'差出人 192.168.10.26 : 50001',{o:0,tone:'wa',k:.9}); },
 f:[['社内のPCの住所（プライベートIPアドレス）は、インターネットでは使えない',{'a b':{hl:1}}],
  ['PC-Aがパケットを出す。差出人は自分の住所と、ポート番号 50001',{p:{x:112,y:108,o:1,k:1},a:{hl:1}}],
  ['ルーターは差出人を会社の住所に書き換え、その組み合わせを表に書いておく',{p:{x:180,y:310,t:'差出人 203.0.113.10 : 61001',v:[[180,212]]},'l1 g1':{o:1,d:260,hl:1}}],
  ['外から見えるのは、会社の住所 203.0.113.10 だけ',{p:{y:360},n:{hl:1}}],
  ['PC-Bも同じ住所で出る。区別するのはポート番号（61002）',{p:{o:0},q:{x:180,y:310,o:1,k:1,t:'差出人 203.0.113.10 : 61002',v:[[248,120],[180,212]]},'l2 g2':{o:1,d:300,hl:1}}],
  ['返事は「203.0.113.10 の 61001番」宛てに戻ってくる',{q:{o:0},p:{x:180,y:320,o:1,t:'宛先 203.0.113.10 : 61001',tone:'ok'},n:{hl:1}}],
  ['表を逆に引くと、61001番はPC-Aだと分かる',{p:{y:310},'g1 l1':{hl:1,tone:'ok'}}],
  ['宛先を元の住所に戻して、PC-Aに届ける。PCが何台いても、住所は1つで足りる',{p:{x:112,y:108,t:'宛先 192.168.10.25 : 50001',v:[[180,212]]},a:{hl:1,tone:'ok'}}]]});

A('tcp',{t:'返事をもらいながら送る（TCP）',h:446,s:function(s){
  s.link('v1',[[56,58],[56,430]],{base:1,arrow:0}); s.link('v2',[[304,58],[304,430]],{base:1,arrow:0}); s.box('a',56,32,100,42,'送る側',{ic:'pc',icl:1}); s.box('b',304,32,100,42,'受ける側',{ic:'server',icl:1});
  var M=[[92,1,'① 接続していい？（SYN）'],[132,0,'② いいよ（SYN+ACK）'],[172,1,'③ OK（ACK）'],[226,1,'データ1番'],[266,0,'受け取った（ACK）'],[312,1,'データ2番'],[366,1,'データ2番（送り直し）'],[406,0,'受け取った（ACK）']];
  M.forEach(function(m,i){ var x0=m[1]?60:300, x1=m[1]?300:60; if(i===5) x1=212; s.link('l'+i,[[x0,m[0]],[x1,m[0]+10]],{tone:i<3?'ac':m[1]?'wa':'ok'}); s.chip('c'+i,x0,m[0],m[2],{o:0,fs:11.5,tone:i<3?'ac':m[1]?'wa':'ok'}); });
  s.chip('x',226,324,'✕ 途中で消えた',{o:0,tone:'ng',fs:11.5}); s.chip('hs',180,200,'3回の握手で準備完了',{o:0,tone:'so',fs:11}); },
 f:(function(){ var Y=[92,132,172,226,266,312,366,406]; function m(i,ex){ var r={}; r['l'+i]={p:1}; r['c'+i]={x:180,y:Y[i]-5,o:1}; r[(i===1||i===4||i===7)?'b':'a']={hl:1}; return Object.assign(r,ex||{}); }
  return [['TCPは、確実に届けるための決まり。書留郵便のように、返事をもらいながら進める',{}],['送る前に、まずあいさつ。「接続していい？」',m(0)],['「いいよ。そっちもいい？」と返ってくる',m(1)],['「OK」と返して準備完了。これが3ウェイハンドシェイク',m(2,{hs:{o:1,d:420}})],['ここからデータを送る',m(3,{hs:{o:.0}})],['受け取った側は「ここまで受け取った」と返事をする（ACK）',m(4)],['もし途中で消えてしまったら…',m(5,{c5:{x:118,y:308,o:1},x:{o:1,d:380}})],['返事が来ないので、もう一度送る（再送）',m(6)],['今度は届いた。UDPは、あいさつも返事も送り直しもしない代わりに速い',m(7)]]; })()});

A('dhcp',{t:'住所を自動でもらう（DHCP）',h:420,s:function(s){
  s.area('lan',180,128,352,236,'同じLANの中'); s.box('o1',62,64,96,58,'ほかのPC',{ic:'pc',fs:12}); s.box('d',180,64,116,58,'DHCPサーバー',{ic:'server',fs:12}); s.box('o2',298,64,96,58,'ほかのPC',{ic:'pc',fs:12}); s.box('n',180,208,128,58,'新しいPC',{ic:'pc'});
  [62,180,298].forEach(function(x,i){ s.link('b'+i,[[180,176],[x,98]],{dash:1,tone:'wa',o:0}); s.chip('m'+i,180,176,'',{o:0,tone:'wa',k:.8,fs:11}); });
  s.chip('u',180,98,'',{o:0,tone:'ok'}); s.txt('say',180,268,'',{fs:12.5,b:1});
  ['IPアドレス 192.168.10.25','サブネットマスク','デフォルトゲートウェイ','DNSサーバー'].forEach(function(t,i){ s.box('c'+i,i%2?272:88,320+(i>>1)*42,170,34,t,{fs:12,tone:'ok',o:0,k:.9}); }); s.chip('lt',180,402,'期限つきの貸し出し（リース）',{o:0,fs:11}); },
 f:[['新しいPCには、まだ住所（IPアドレス）がない。自分で決めずに、もらいに行く',{n:{hl:1}}],
  ['① DISCOVER：だれが受付か分からないので、全員に向けて叫ぶ',{say:{t:'「受付はどこですか？」'},'b0 b1 b2':{o:1,p:1},m0:{x:62,y:108,o:1,k:1,t:'？'},m1:{x:180,y:108,o:1,k:1,t:'？'},m2:{x:298,y:108,o:1,k:1,t:'？'}}],
  ['返事をするのはDHCPサーバーだけ。ほかのPCは何もしない',{'m0 m2 b0 b2':{o:0},'o1 o2':{o:.35},b1:{o:0},m1:{o:0},d:{hl:1,tone:'ok'}}],
  ['② OFFER：「この席（192.168.10.25）はどう？」と提案する',{say:{t:'「この席はどう？」'},u:{y:162,o:1,t:'192.168.10.25'},n:{hl:1}}],
  ['③ REQUEST：「その席をください」を、もう一度全員に伝える。受付が複数いても、どの案に決めたかが分かる',{say:{t:'「その席をください」'},u:{o:0},'o1 o2':{o:1},'b0 b1 b2':{o:1,p:1},m0:{x:62,y:108,o:1,t:'決めた'},m1:{x:180,y:108,o:1,t:'決めた'},m2:{x:298,y:108,o:1,t:'決めた'}}],
  ['④ ACK：「決定」。住所と一緒に、必要な設定がまとめて届く',{say:{t:'「決定。設定一式をどうぞ」'},'b0 b1 b2 m0 m1 m2':{o:0},n:{hl:1,tone:'ok'},c0:{o:1,k:1},c1:{o:1,k:1,d:120},c2:{o:1,k:1,d:240},c3:{o:1,k:1,d:360}}],
  ['住所は期限つきの貸し出し。続けて使うときは、期限の前に延長する',{lt:{o:1},say:{t:''},c0:{hl:1}}]]});

A('dns',{t:'名前からIPアドレスを調べる（DNS）',h:424,s:function(s){
  var X=[62,180,298], N=[['ルート','サーバー'],['jp の','権威サーバー'],['example.jp','の権威サーバー']];
  X.forEach(function(x,i){ s.link('q'+i,[[180,196],[x,84]],{base:1}); s.box('s'+i,x,52,108,60,N[i][0],{sub:N[i][1],sf:11}); }); s.link('pq',[[180,318],[180,256]],{base:1});
  s.box('r',180,226,214,56,'フルリゾルバ',{sub:'代わりに聞いて回る係',icl:1,ic:'search'}); s.box('p',180,356,214,72,'あなたのPC',{ic:'pc',icl:1,sub:'www.example.jp を開きたい'}); s.chip('mm',180,408,'手帳（キャッシュ）',{fs:11}); s.chip('tk',180,300,'住所は？',{o:0,tone:'so'}); s.chip('note',180,166,'',{o:0,fs:11,tone:'ok'}); },
 f:[['まずPCの手帳（キャッシュ・hosts）を見る。最近の名前なら、ここで分かる',{mm:{hl:1,tone:'wa',k:1.06}}],
  ['手帳になければ、フルリゾルバに頼む（再帰問い合わせ）',{mm:{tone:'',k:1},tk:{y:262,o:1},pq:{p:1},r:{hl:1}}],
  ['フルリゾルバが代わりに調べる。最初はルートサーバーに聞く',{pq:{p:0},tk:{x:62,y:98,v:[[180,190]]},q0:{p:1},s0:{hl:1}}],
  ['ルートの答えは「.jp の担当はあっち」',{q0:{p:0},tk:{x:180,y:188,t:'.jp の担当はあっち',tone:'ok'},r:{hl:1}}],
  ['次に、jp の権威サーバーに聞く（反復問い合わせ）',{tk:{x:180,y:98,t:'住所は？',tone:'so'},q1:{p:1},s1:{hl:1}}],
  ['答えは「example.jp の担当はあっち」',{q1:{p:0},tk:{y:188,t:'example.jp の担当はあっち',tone:'ok'},r:{hl:1}}],
  ['最後に、example.jp の権威サーバーに聞く',{tk:{x:298,y:98,t:'住所は？',tone:'so'},q2:{p:1},s2:{hl:1}}],
  ['ここで本当の答え「www は 192.0.2.10」が返ってくる',{q2:{p:0},tk:{x:180,y:188,t:'192.0.2.10',tone:'ok',k:1.1},r:{hl:1}}],
  ['PCに答えを返す。PCもフルリゾルバも、一定時間（TTL）覚えておく',{tk:{y:300,k:1.1},mm:{t:'手帳：www.example.jp ＝ 192.0.2.10',tone:'wa'},p:{hl:1,tone:'ok'},r:{hl:1}}]]});

A('mail',{t:'メールが届くまで',h:452,s:function(s){
  s.area('A1',90,226,172,444,'送る側（a.example）'); s.area('B1',270,300,172,296,'受け取る側（b.example）');
  s.link('l1',[[90,112],[90,174]],{base:1}); s.link('l2',[[132,176],[212,112]],{base:1,dash:1,tone:'wa'}); s.link('l3',[[162,216],[196,216]],{base:1}); s.link('l4',[[270,342],[270,266]],{base:1,dash:1,tone:'ok'});
  s.box('u',90,78,140,64,'送信者',{ic:'user',sub:'メールソフト'}); s.box('m1',90,216,140,80,'メールサーバー',{ic:'server',sub:'自分の会社の'}); s.box('dn',270,78,140,64,'DNS',{ic:'search',sub:'名前の案内係'}); s.box('m2',270,216,140,80,'メールサーバー',{ic:'server',sub:'相手の会社の'}); s.box('v',270,380,140,72,'受信者',{ic:'user',sub:'メールソフト'}); s.chip('bx',270,286,'私書箱：0通',{fs:11});
  s.chip('ml',90,120,'',{ic:'mail',tone:'so',o:0}); s.chip('qq',140,170,'b.example のMXは？',{o:0,tone:'wa',fs:11}); s.txt('p1',90,300,'',{b:1}); s.txt('p2',90,322,'',{fs:11.5}); },
 f:[['メールは「送る決まり」と「受け取る決まり」が別。郵便局どうしのリレーに似ている',{u:{hl:1}}],
  ['① 送信者のメールソフトが、自分の会社のメールサーバーに預ける',{ml:{x:152,y:180,o:1},l1:{p:1},m1:{hl:1},p1:{t:'SMTP',tone:'ac'},p2:{t:'587番など'}}],
  ['② サーバーは相手の場所を知らないので、DNSに聞く',{l1:{p:0},qq:{x:200,y:122,o:1},l2:{p:1},dn:{hl:1},p1:{t:'DNSに問い合わせ',tone:'wa'},p2:{t:'MX＝メールの届け先'}}],
  ['DNSが、相手のメールサーバーを教えてくれる',{qq:{x:96,y:154,t:'このサーバーです',tone:'ok'},l2:{p:0},m1:{hl:1}}],
  ['③ 相手のメールサーバーへ届ける。ここもSMTP',{qq:{o:0},l3:{p:1},ml:{x:332,y:180,v:[[180,216]]},m2:{hl:1},p1:{t:'SMTP',tone:'ac'},p2:{t:'25番（サーバーどうし）'}}],
  ['メールは、受信者の私書箱に入って待っている',{l3:{p:0},ml:{x:270,y:284,o:0,k:.7},bx:{t:'私書箱：1通',tone:'wa',hl:1,k:1.08},p1:{t:''},p2:{t:''}}],
  ['④ 受信者が自分で取りに行く。押し込まれるのではなく、見に行く',{bx:{k:1},l4:{p:1},v:{hl:1},p1:{t:'POP3 または IMAP',tone:'ok'},p2:{t:'取りに行く決まり'}}],
  ['届いた。POP3は手元に持ち帰り、IMAPはサーバーに預けたまま見る',{ml:{o:1,k:1,y:334},l4:{p:0},v:{hl:1,tone:'ok'}}]]});
})();

(function(){ 'use strict'; var A=MO.add;
/* 第2巻：コンピューター */
A('cpucycle',{t:'命令を取り出し、読み解き、実行する',h:420,s:function(s){
  s.area('mem',180,80,352,150,'主記憶（メモリ）'); s.area('cpu',180,287,352,254,'CPU');
  [['番地1','命令1「100番地を足す」'],['番地2','命令2（次の命令）'],['番地100','データ']].forEach(function(r,i){ s.txt('a'+i,48,46+i*39,r[0],{fs:11.5}); s.box('m'+i,212,46+i*39,250,31,r[1],{fs:12.5}); });
  s.box('pc',96,214,164,48,'プログラムカウンター',{sub:'次は 番地1',fs:12}); s.box('ir',266,214,160,48,'命令レジスタ',{sub:'（空）',fs:12}); s.box('de',266,290,160,48,'デコーダ',{sub:'命令を読み解く',fs:12}); s.box('rg',96,290,164,48,'汎用レジスタ',{sub:'（空）',fs:12}); s.box('al',180,368,190,48,'演算装置',{sub:'計算する',fs:12.5,ic:'cpu',icl:1});
  s.link('pt','M15 206 L8 206 L8 46 L18 46',{tone:'wa'}); s.link('d1',[[266,238],[266,266]],{}); s.link('d2',[[96,314],[130,344]],{}); s.link('d3',[[266,314],[232,344]],{});
  s.chip('t',212,46,'命令1',{o:0,tone:'so'}); s.chip('u',212,124,'データ',{o:0,tone:'ok'}); },
 f:[['主記憶に命令が並んでいる。1つの命令は「何をするか」と「どこの番地か」でできている',{'m0 m1':{hl:1}}],
  ['① フェッチ：プログラムカウンターが指す番地から、命令を取り出す',{pt:{p:1},m0:{hl:1},pc:{hl:1,tone:'wa'},t:{x:322,y:190,o:1,v:[[330,120]]},ir:{sub:'命令1',d:420}}],
  ['取り出したらすぐ、カウンターは次の命令の番地へ進む',{t:{o:0},ir:{tone:'ac'},pt:{p:0},pc:{sub:'次は 番地2',hl:1}}],
  ['② デコード：命令の中身を読み解く。「100番地のデータを足す」と分かる',{d1:{p:1},de:{hl:1,tone:'ac',sub:'100番地を足す'}}],
  ['③ オペランド：100番地のデータを読む（命令によっては省かれる）',{d1:{p:0},m2:{hl:1,tone:'ok'},u:{x:154,y:266,o:1,v:[[180,190]]},rg:{sub:'データ',d:420,tone:'ok'}}],
  ['④ 実行：計算して、結果を書く',{u:{o:0},'d2 d3':{p:1},al:{hl:1,tone:'so',sub:'計算して結果を書く'}}],
  ['また①に戻る。進めておいた番地2から、次の命令を取り出す。これを高速にくり返す',{'d2 d3':{p:0},'al de rg':{tone:''},m0:{o:.4},m1:{hl:1},pt:{p:0},t:{x:322,y:190,o:1,t:'命令2',v:[[330,120]]},ir:{sub:'命令2',d:300},pc:{hl:1}}]]});

A('pipeline',{t:'ずらして重ねると速い（パイプライン）',h:318,s:function(s){
  var F=['F','D','O','E'], C=['ac','wa','ok','so'];
  s.bar('ph',61,162,46,176,{r:10,tone:'ac',o:0}); for(var c=0;c<6;c++) s.txt('c'+c,84+c*49,62,String(c+1),{b:1,fs:13}); s.txt('ct',30,62,'時刻',{fs:11.5});
  [0,1,2].forEach(function(r){ s.txt('n'+r,30,104+r*52,'命令'+(r+1),{b:1}); F.forEach(function(f,k){ s.box('b'+r+k,84+(r+k)*49,104+r*52,42,40,f,{o:0,k:.7,tone:C[k],fs:15}); }); });
  ['F 取り出す','D 読み解く','O データを読む','E 実行'].forEach(function(t,i){ s.chip('k'+i,[41,125,217,306][i],22,t,{fs:11,tone:C[i]}); }); s.box('rs',180,282,340,48,'',{sub:'',o:0,tone:'ok',fs:14,sf:12}); },
 f:(function(){ function step(c,cap){ var r={ph:{o:.13,x:61+(c-1)*49}}; for(var a=0;a<3;a++){ var k=c-1-a; if(k>=0&&k<4) r['b'+a+k]={o:1,k:1,d:60+a*90}; } return [cap,r]; }
  return [['1つの命令は、F・D・O・E の4つの段階で進む',{'k0 k1 k2 k3':{hl:1}}],step(1,'命令1が最初の段階に入る'),step(2,'命令1が次へ進むと、空いた所に命令2が入る。洗濯機が空いたら、すぐ次を洗うのと同じ'),step(3,'3つの命令が、同時に違う段階を進んでいる'),step(4,'命令1が終わった'),step(5,'続けて命令2が終わる'),step(6,'命令3も終わり。3つの命令が、6サイクルで済んだ'),['重ねないと 4×3＝12サイクルかかる。1つの命令が速くなるのではなく、重ねるから速い',{ph:{o:0},rs:{o:1,t:'重ねる：6サイクル　重ねない：12',sub:'3命令 × 4段階の場合'}}]]; })()});

A('cache',{t:'よく使うものは手元に置く（キャッシュ）',h:420,s:function(s){
  s.link('w1',[[180,68],[180,122]],{base:1,arrow:0}); s.link('w2',[[180,190],[180,272]],{base:1,arrow:0});
  s.box('cpu',180,42,130,48,'CPU',{ic:'cpu',icl:1,tone:'dk'}); s.box('ca',180,156,250,68,'キャッシュ（小さくて速い）',{top:1,fs:12}); s.box('mm',180,318,346,92,'主記憶（大きいが遅い）',{top:1,fs:12});
  [0,1,2].forEach(function(i){ s.box('s'+i,104+i*76,166,64,30,'',{r:7,tone:'gh'}); }); ['A','B','C','D','E','F'].forEach(function(t,i){ s.box('m'+i,43+i*54.8,330,46,34,t,{r:7,fs:14}); });
  s.txt('t1',300,96,'10ナノ秒',{fs:11.5}); s.txt('t2',300,234,'60ナノ秒',{fs:11.5}); s.chip('rq',180,80,'A がほしい',{o:0,tone:'so'}); s.chip('d',43,330,'A',{o:0,tone:'ok',fs:14}); s.chip('st',70,96,'',{o:0}); s.box('f',180,394,346,36,'',{o:0,tone:'ok',fs:13}); },
 f:[['CPUはとても速いが、主記憶は遅い。そこで間に、小さくて速いキャッシュを置く',{ca:{hl:1}}],
  ['CPUが「A」をほしがる。まずキャッシュを探すが、まだない（ミス）',{rq:{o:1,y:104},st:{o:1,t:'ミス',tone:'ng'}}],
  ['仕方なく、遅い主記憶まで取りに行く',{rq:{y:256,v:[[180,190]]},m0:{hl:1,tone:'ok'},t2:{tone:'ng'}}],
  ['CPUに渡すついでに、写しをキャッシュに置いておく',{rq:{o:0},t2:{tone:'mut'},d:{o:1,x:104,y:166,v:[[100,262]]},s0:{tone:'ok',t:'A',d:380},st:{o:0}}],
  ['もう一度「A」がほしくなった。今度はキャッシュにある（ヒット）',{d:{o:0},rq:{o:1,y:104,t:'また A がほしい'},s0:{hl:1},st:{o:1,t:'ヒット！',tone:'ok'},t1:{tone:'ok'}}],
  ['主記憶まで行かずに、すぐ返せる',{rq:{o:0},d:{o:1,x:180,y:78,v:[[150,130]]},cpu:{hl:1}}],
  ['ヒット率90%なら、平均は 0.9×10＋0.1×60＝15ナノ秒。主記憶だけの60より、ずっと速い',{d:{o:0},st:{o:0},f:{o:1,t:'平均 15ナノ秒（ヒット率90%のとき）'},ca:{hl:1}}]]});

A('rr',{t:'少しずつ順番に回す（ラウンドロビン）',h:356,s:function(s){
  s.box('cpu',180,58,148,84,'CPU',{top:1,ic:null,fs:13}); s.area('qa',180,160,352,84,'順番を待つ列（左が先頭）');
  [['A','3','ac',76],['B','5','wa',180],['C','2','ok',284]].forEach(function(p){ s.box('p'+p[0],p[3],170,86,40,p[0]+'（残り'+p[1]+'）',{tone:p[2],fs:13}); });
  s.txt('q',62,58,'持ち時間 2',{b:1}); s.txt('tl',14,226,'時刻',{left:1,fs:11}); s.bar('rail',20,264,320,34,{r:7,tone:'mut'}); 
  [['A',0,2,'ac'],['B',2,2,'wa'],['C',4,2,'ok'],['A',6,1,'ac'],['B',7,2,'wa'],['B',9,1,'wa']].forEach(function(b,i){ s.bar('g'+i,20+b[1]*32,264,b[2]*32-2,32,{r:6,tone:b[3],w:0,t:b[0],o:0,fs:13}); });
  [0,2,4,6,7,9,10].forEach(function(t){ s.txt('k'+t,20+t*32,294,String(t),{fs:11.5}); }); s.box('rs',180,330,330,34,'',{o:0,fs:12.5,tone:'ok'}); },
 f:[['仕事が3つ。CPUは1つ。持ち時間を2と決めて、順番に回す',{q:{tone:'ac'},'pA pB pC':{hl:1}}],
  ['まずAを2だけ進める。残りは1',{pA:{x:180,y:64,t:'A（残り1）'},pB:{x:76},pC:{x:180},g0:{w:1,o:1}}],
  ['時間切れ。Aは列の最後に並び直し、次のBが2だけ進む',{pA:{x:180,y:170,v:[[320,120]]},pB:{x:180,y:64,t:'B（残り3）'},pC:{x:76},g1:{w:1,o:1}}],
  ['Cは残り2なので、ここで終わる（時刻6）',{pB:{x:180,y:170,v:[[320,120]]},pA:{x:76},pC:{x:180,y:64,t:'C（残り0）'},g2:{w:1,o:1},}],
  ['Aは残り1だけ進めて終わり（時刻7）',{pC:{o:0,y:20},pA:{x:180,y:64,t:'A（残り0）'},pB:{x:76},g3:{w:1,o:1}}],
  ['残ったBが2進む。残りは1',{pA:{o:0,y:20},pB:{x:180,y:64,t:'B（残り1）'},g4:{w:1,o:1}}],
  ['ほかに待つ仕事がないので、Bが続けて進んで終わり（時刻10）',{pB:{t:'B（残り0）'},g5:{w:1,o:1}}],
  ['どの仕事も少しずつ進むので、画面の操作のように「すぐ反応してほしい」場面に向く',{pB:{o:0,y:20},rs:{o:1,t:'終わった時刻　C＝6　A＝7　B＝10'}}]]});

A('raid5',{t:'1台壊れても元に戻せる（RAID5）',h:352,s:function(s){
  var X=[50,137,223,310], V=[[1,0,1,'P0'],[1,1,'P1',1],[0,'P1',1,0]]; X.forEach(function(x,c){ s.box('d'+c,x,120,78,192,'ディスク'+(c+1),{top:1,fs:12}); V.forEach(function(r,i){ var p=String(r[c])[0]==='P'; s.box('v'+i+c,x,70+i*54,58,42,p?'P＝'+String(r[c])[1]:String(r[c]),{fs:p?14:17,tone:p?'wa':'ac',r:8}); }); });
  s.box('nw',137,120,78,192,'新しい2番',{top:1,fs:12,o:0,tone:''}); V.forEach(function(r,i){ s.box('n'+i,137,70+i*54,58,42,i===2?'P＝1':String(r[1]),{fs:i===2?14:17,tone:'ok',o:0,k:.6,r:8}); });
  s.chip('xx',137,124,'✕ 故障',{o:0,tone:'ng',fs:14}); s.box('eq',180,258,346,52,'',{sub:'',o:0,fs:14,sf:11.5}); s.box('wn',180,318,346,36,'',{o:0,tone:'ng',fs:12.5}); },
 f:[['データを4台に分けて書く。青がデータ、黄色のPは復元用の値（パリティ）',{'v03 v12 v21':{hl:1}}],
  ['Pは、同じ段のデータを足し合わせて作る（XOR：1の数が奇数なら1、偶数なら0）',{'v00 v01 v02 v03':{hl:1},eq:{o:1,t:'1 ⊕ 0 ⊕ 1 ＝ 0（P）',sub:'1段目：1が2個で偶数なので、P は 0'}}],
  ['Pを全部の台に散らして置くのがRAID5。1台に集めない',{'v03 v12 v21':{hl:1},eq:{o:0}}],
  ['ディスク2が壊れた。中身は全部読めない',{'v01 v11 v21':{o:.12},d1:{tone:'ng',hl:1},xx:{o:1,k:1.1}}],
  ['でも、残りの3台を同じように計算すると、消えた値が出てくる',{'v00 v02 v03':{hl:1},xx:{k:1},eq:{o:1,t:'1 ⊕ 1 ⊕ 0 ＝ 0（消えた値）',sub:'1段目：残った 1・1・P0 から計算'}}],
  ['新しいディスクに、計算した値を書き込んで元どおり',{xx:{o:0},'v01 v11 v21 d1':{o:0},nw:{o:1},n0:{o:1,k:1,d:150},n1:{o:1,k:1,d:330},n2:{o:1,k:1,d:510},eq:{t:'2段目 1 ⊕ 1 ⊕ 1 ＝ 1　3段目 0 ⊕ 1 ⊕ 0 ＝ 1',sub:'ほかの段も同じ計算で戻せる'}}],
  ['ただし、同時に2台壊れると戻せない。間違って消したファイルも戻らないので、バックアップは別に要る',{eq:{o:0},wn:{o:1,t:'RAIDは、バックアップの代わりにはならない'}}]]});
})();

(function(){ 'use strict'; var A=MO.add;
/* 第3巻：セキュリティ */
A('pubkey',{t:'公開鍵で閉めて、秘密鍵で開ける',h:392,s:function(s){
  s.box('a',76,46,128,56,'Aさん',{ic:'user',icl:1,sub:'送る人'}); s.box('b',284,46,128,56,'Bさん',{ic:'user',icl:1,sub:'受け取る人'}); s.link('w','M76 226 C76 300 284 300 284 226',{base:1,arrow:0}); s.box('c',200,344,170,56,'途中で見る人',{ic:'eye',icl:1,sub:'盗み見ている'});
  s.chip('pub',284,104,'公開鍵',{ic:'key',tone:'ok',o:0,k:.7}); s.chip('pub2',284,104,'公開鍵',{ic:'key',tone:'ok',o:0,k:.7}); s.chip('pub3',284,104,'公開鍵',{ic:'key',tone:'ok',o:0,k:.7}); s.chip('sec',284,142,'秘密鍵',{ic:'key',tone:'ng',o:0,k:.7});
  s.box('m',76,196,120,48,'こんにちは',{sub:'平文（読める）',tone:'ac'}); s.chip('no',180,298,'読めない！',{o:0,tone:'ng'}); },
 f:[['AさんからBさんへ、途中で見られても困らないように送りたい',{m:{hl:1}}],
  ['受け取るBさんが、公開鍵と秘密鍵の「鍵の組」を作る',{pub:{o:1,k:1},sec:{o:1,k:1,d:200},b:{hl:1}}],
  ['公開鍵は、だれに見せてもよい。Aさんにも配る',{'pub2 pub3':{o:1,k:1},pub2:{x:76,y:104,o:1,k:1,v:[[180,86]]},pub3:{o:1,k:1,x:56,y:344,v:[[210,230]],d:160},a:{hl:1}}],
  ['秘密鍵は、Bさんだけが持つ。だれにも渡さない',{sec:{k:1.15,hl:1},b:{hl:1}}],
  ['Aさんは、Bさんの公開鍵で文章を暗号にする',{sec:{k:1},pub2:{y:158,k:1.05},m:{t:'x7#Qz…',sub:'暗号文（読めない）',tone:'dk',hl:1,d:280}}],
  ['送っている途中で見られても、暗号なので読めない',{pub2:{y:104,k:1},m:{x:180,y:262,v:[[96,244]]},c:{hl:1},no:{o:1,d:350,y:304}}],
  ['公開鍵を持っていても、公開鍵では元に戻せない',{pub3:{x:126,y:304,tone:'ng'},no:{o:0}}],
  ['Bさんは、対になった自分の秘密鍵で開ける',{pub3:{x:56,y:344,tone:'ok'},m:{x:284,y:196,v:[[262,248]]},sec:{y:158,k:1.05,d:300,hl:1}}],
  ['元の文章に戻った。開けられるのは、秘密鍵を持つBさんだけ',{sec:{y:142,k:1},m:{t:'こんにちは',sub:'平文（読める）',tone:'ok',hl:1},b:{hl:1}}]]});

A('tls',{t:'相手を確かめてから、暗号で話す（TLS）',h:420,s:function(s){
  s.link('v1',[[66,66],[66,400]],{base:1,arrow:0}); s.link('v2',[[294,66],[294,400]],{base:1,arrow:0}); s.box('a',66,38,120,50,'ブラウザ',{ic:'pc',icl:1}); s.box('b',294,38,120,50,'Webサーバー',{ic:'server',icl:1,fs:12});
  s.link('l1',[[70,100],[290,108]],{}); s.chip('c1',66,100,'使える暗号と、鍵の材料',{o:0,fs:11.5,tone:'ac'}); s.link('l2',[[290,152],[70,160]],{tone:'ok'}); s.chip('c2',294,152,'暗号を決定＋鍵の材料＋証明書',{o:0,fs:11.5,tone:'ok'});
  s.box('ck',118,216,212,62,'証明書を確かめる',{top:1,o:0,tone:'wa',fs:12,sub:'期限・名前・署名・失効していないか'}); s.chip('good',118,240,'本物の相手だ',{o:0,tone:'ok',fs:11.5});
  s.chip('k1',66,292,'共通の鍵',{ic:'key',o:0,tone:'so',k:.6}); s.chip('k2',294,292,'共通の鍵',{ic:'key',o:0,tone:'so',k:.6}); s.bar('tn',70,352,220,40,{o:0,w:0,tone:'ok',r:12}); s.chip('e1',90,352,'Xk9…',{ic:'lock',o:0,tone:'dk'}); s.txt('nt',180,394,'',{fs:11.5}); },
 f:[['https:// のページを開くと、ページより先に、この準備が行われる',{'a b':{hl:1}}],
  ['① ブラウザが「使える暗号の種類」と「鍵を作る材料」を送る',{l1:{p:1},c1:{x:180,y:99,o:1}}],
  ['② サーバーが暗号を決め、自分の材料とサーバー証明書を返す',{l2:{p:1},c2:{x:180,y:151,o:1}}],
  ['③ ブラウザは証明書を調べる。期限・名前・認証局の署名・失効の有無を見る',{ck:{o:1},a:{hl:1}}],
  ['問題がなければ、相手は本物だと分かる',{ck:{tone:'ok'},good:{o:1,hl:1}}],
  ['④ 両方が、交換した材料から同じ鍵を計算する。鍵そのものは送らない',{k1:{o:1,k:1},k2:{o:1,k:1,d:150},'a b':{hl:1}}],
  ['⑤ ここから先は、その鍵で暗号にして送る。途中で書き換えられても気づける',{tn:{o:.28,w:1},e1:{o:1,x:268,d:300},nt:{t:'盗み見も、書き換えも防ぐ'}}]]});
})();

(function(){ 'use strict'; var A=MO.add;
/* 第4巻：プログラミング */
A('bsearch',{t:'真ん中と比べて半分ずつ（2分探索法）',h:330,s:function(s){
  s.box('key',180,38,150,44,'23 を探す',{tone:'so',fs:16}); [5,8,12,23,38].forEach(function(v,i){ var x=44+i*68; s.txt('i'+i,x,92,i+'番',{fs:11.5}); s.box('c'+i,x,130,60,54,String(v),{fs:19}); });
  s.chip('lo',44,184,'lo',{tone:'ac'}); s.chip('hi',316,184,'hi',{tone:'ac'}); s.chip('mid',180,216,'mid',{o:0,tone:'wa'}); s.txt('say',180,254,'',{b:1,fs:14}); s.box('n',180,298,330,40,'',{o:0,tone:'ok',fs:13.5}); },
 f:[['小さい順に並んだデータから、23を探す。最初の範囲は全体（lo＝0、hi＝4）',{key:{hl:1}}],
  ['真ん中は mid＝(0＋4)÷2＝2番。そこの12と比べる（1回目）',{mid:{o:1},c2:{hl:1,tone:'wa'},say:{t:'12 より 23 のほうが大きい'}}],
  ['23のほうが大きいので、左半分はもう見なくてよい。lo を右へ動かす',{'c0 c1 c2':{o:.22,tone:''},'i0 i1 i2':{o:.3},mid:{o:0},lo:{x:248},say:{t:'残りは 3番と4番だけ'}}],
  ['残りの真ん中は mid＝(3＋4)÷2＝3番（小数は切り捨て）。23と比べる（2回目）',{mid:{x:248,o:1},c3:{hl:1,tone:'wa'},say:{t:'23 と 23 を比べる'}}],
  ['等しいので見つかった。比べたのは2回だけ',{c3:{hl:1,tone:'ok',k:1.1},say:{t:'見つかった：3番'},mid:{tone:'ok'}}],
  ['先頭から順に比べる線形探索法なら、4回かかる',{c3:{k:1},'c0 c1 c2':{o:1},'i0 i1 i2':{o:1},c0:{o:1,hl:1},c1:{o:1,hl:1},c2:{o:1,hl:1},'lo hi mid':{o:0},say:{t:'5 → 8 → 12 → 23 で4回'}}],
  ['1回比べるたびに候補が半分になる。だから、データが増えるほど差が開く',{n:{o:1,t:'100万件でも、約20回で見つかる',hl:1},say:{t:''}}]]});

A('fact',{t:'自分を呼んで、答えを持って戻る（再帰）',h:400,s:function(s){
  s.area('st',180,204,320,344,'呼び出しの積み重なり（スタック）'); [4,3,2,1].forEach(function(n,i){ s.box('f'+n,180,340-i*78,290,62,'fact('+n+')',{sub:n>1?n+' × fact('+(n-1)+') の答えを待っている':'終了条件：1 を返す',o:0,k:.92,mono:1,fs:16,sf:12}); });
  s.chip('v',300,106,'1',{o:0,tone:'so',fs:16}); s.box('ans',180,340,290,62,'fact(4) ＝ 24',{o:0,tone:'ok',fs:19}); },
 f:[['4の階乗（4×3×2×1）を、fact(4) に頼む',{f4:{o:1,k:1,hl:1}}],
  ['fact(4) は「4 × fact(3)」。先に fact(3) を知りたいので、途中で止まって待つ',{f4:{tone:'wa'},f3:{o:1,k:1,hl:1}}],
  ['fact(3) も、fact(2) の答えを待つ。上にどんどん積み重なる',{f3:{tone:'wa'},f2:{o:1,k:1,hl:1}}],
  ['fact(1) は、もう自分を呼ばない。ここが終了条件',{f2:{tone:'wa'},f1:{o:1,k:1,hl:1,tone:'ok'}}],
  ['fact(1) が 1 を返す。ここから、答えを持って下へ戻る',{f1:{o:0,k:.92},v:{y:166,o:1},f2:{hl:1,tone:'ac',sub:'2 × 1 ＝ 2 を返す',d:250}}],
  ['2 を受け取って、3 × 2 ＝ 6',{f2:{o:0,k:.92},v:{y:244,t:'2'},f3:{hl:1,tone:'ac',sub:'3 × 2 ＝ 6 を返す',d:250}}],
  ['6 を受け取って、4 × 6 ＝ 24',{f3:{o:0,k:.92},v:{y:322,t:'6'},f4:{hl:1,tone:'ac',sub:'4 × 6 ＝ 24 を返す',d:250}}],
  ['全部戻って、答えは24。終了条件を書き忘れると、いつまでも積み重なって止まらない',{f4:{o:0},v:{o:0},ans:{o:1,hl:1}}]]});
})();

(function(){ 'use strict'; var A=MO.add;
/* 第5巻：データベース */
var D=[[101,'佐藤 一郎','石川県','A'],[102,'鈴木 花子','福岡県','B'],[103,'高橋 健太','石川県','B'],[104,'田中 美穂','栃木県','C'],[105,'伊藤 翔','東京都','A'],[106,'渡辺 由美','千葉県','C'],[107,'山本 拓海','石川県','B'],[108,'中村 愛','大阪府','C']];
A('select',{t:'行を絞って、列を選ぶ（SQL）',h:432,s:function(s){
  ['SELECT name, prefecture, rank','FROM   customers',"WHERE  rank = 'B'",'ORDER BY customer_id;'].forEach(function(t,i){ s.box('q'+i,180,24+i*31,346,27,t,{mono:1,left:1,fs:13,r:7}); s.chip('b'+i,330,24+i*31,['⑤','①','②','⑥'][i],{o:0,tone:'so',fs:13,h:22}); });
  s.box('hd',180,160,346,28,'',{tone:'dk',o:0,r:6}); ['番号','name','prefecture','rank'].forEach(function(t,c){ s.txt('h'+c,[34,112,212,312][c],160,t,{o:0,b:1,fs:12,tone:'w'}); });
  D.forEach(function(r,i){ s.box('r'+i,180,189+i*29,346,26,'',{o:0,r:6}); r.forEach(function(v,c){ s.txt('c'+i+c,[34,112,212,312][c],189+i*29,String(v),{o:0,fs:12.5,tone:'f'}); }); }); },
 f:(function(){ var X=[34,112,212,312]; function all(p,f){ var r={}; D.forEach(function(d,i){ var v=f(d,i); if(v) for(var k in v) r[(k==='r'?'r'+i:'c'+i+k)]=v[k]; }); return Object.assign(r,p); }
  var keep=[1,2,6];
  return [['「ランクがBの顧客の、名前・都道府県・ランクがほしい」と頼むSQL',{'q0 q1 q2 q3':{hl:1}}],
   ['最初に動くのは FROM。材料になる表を用意する',all({q1:{hl:1,tone:'ac'},b1:{o:1},'hd h0 h1 h2 h3':{o:1}},function(d,i){ var z=i*45; return {r:{o:1,d:z},0:{o:1,d:z},1:{o:1,d:z},2:{o:1,d:z},3:{o:1,d:z}}; })],
   ['次に WHERE。ランクがBかどうかを、1行ずつ確かめる',all({q1:{tone:''},q2:{hl:1,tone:'ac'},b2:{o:1}},function(d,i){ return {r:{tone:d[3]==='B'?'ok':'',hl:0,d:i*70}}; })],
   ['Bでない行が消えて、3行だけ残る（選択）',all({q2:{hl:1}},function(d,i){ var s=keep.indexOf(i), y=189+s*29, r={}; if(s<0){ r.r={o:0}; [0,1,2,3].forEach(function(c){ r[c]={o:0}; }); } else { r.r={y:y,d:160}; [0,1,2,3].forEach(function(c){ r[c]={y:y,d:160}; }); } return r; })],
   ['ここでやっと SELECT。結果に出す列を決める',all({q2:{tone:''},q0:{hl:1,tone:'ac'},b0:{o:1},h0:{o:.3}},function(d,i){ return keep.indexOf(i)>=0?{0:{o:.25}}:null; })],
   ['name・prefecture・rank の3つの列だけが残る（射影）',all({q0:{hl:1},h0:{o:0},h1:{x:70},h2:{x:190},h3:{x:300}},function(d,i){ return keep.indexOf(i)>=0?{0:{o:0},1:{x:70},2:{x:190},3:{x:300}}:null; })],
   ['最後に ORDER BY。顧客番号の小さい順に並べて、できあがり',all({q0:{tone:''},q3:{hl:1,tone:'ac'},b3:{o:1}},function(d,i){ return keep.indexOf(i)>=0?{r:{hl:1}}:null; })],
   ['いちばん上に書く SELECT は、実は5番目。書く順番と、動く順番は違う',{q3:{tone:''},'b0 b1 b2 b3':{k:1.15},q0:{hl:1}}]]; })()});

A('join',{t:'2つの表をつなぐ（結合）',h:470,s:function(s){
  s.txt('ta',88,14,'customers（顧客）',{b:1}); s.txt('tb',272,14,'calls（応対記録）',{b:1}); var C=[[101,'佐藤'],[102,'鈴木'],[103,'高橋'],[108,'中村']], K=[[1,101],[2,102],[3,103],[4,102]];
  C.forEach(function(r,i){ s.box('a'+i,84,46+i*42,156,34,r[0]+'　'+r[1],{fs:14,r:8}); }); K.forEach(function(r,i){ s.box('b'+i,276,46+i*42,156,34,'応対'+r[0]+'　顧客 '+r[1],{fs:13,r:8}); });
  [[0,0],[1,1],[1,3],[2,2]].forEach(function(l,i){ s.link('l'+i,[[163,46+l[0]*42],[197,46+l[1]*42]],{arrow:0,tone:'ok'}); });
  s.box('hd',180,236,350,28,'結果の表（顧客番号・名前・応対）',{tone:'dk',fs:13,r:7}); ['101　佐藤　　応対1','102　鈴木　　応対2','102　鈴木　　応対4','103　高橋　　応対3'].forEach(function(t,i){ s.box('r'+i,180,268+i*34,350,29,t,{o:0,fs:14,r:7,k:.96,tone:'ok'}); }); s.box('r4',180,404,350,29,'108　中村　　NULL（相手なし）',{o:0,fs:14,r:7,k:.96,tone:'wa'}); s.chip('md',180,446,'内部結合：相手がいる行だけ',{tone:'ac',fs:13}); },
 f:[['顧客の表と応対の表を、同じ顧客番号どうしでつなぐ（一部の行だけ抜き出した例）',{md:{hl:1}}],
  ['101の佐藤さんは、応対1とつながる。線1本が、結果の1行になる',{a0:{hl:1,tone:'ok'},b0:{hl:1,tone:'ok'},l0:{p:1},r0:{o:1,k:1,d:260}}],
  ['102の鈴木さんには応対が2件ある。だから結果も2行になる',{'a0 b0':{tone:''},'a1 b1 b3':{hl:1,tone:'ok'},'l1 l2':{p:1},r1:{o:1,k:1,d:260},r2:{o:1,k:1,d:380}}],
  ['103の高橋さんも、応対3とつながる',{'a1 b1 b3':{tone:''},'a2 b2':{hl:1,tone:'ok'},l3:{p:1},r3:{o:1,k:1,d:260}}],
  ['108の中村さんには応対がない。内部結合では、相手のいない行は結果に出ない',{'a2 b2':{tone:''},a3:{hl:1,tone:'ng'}}],
  ['左外部結合にすると、左の表の行は相手がいなくても残る。ない所は NULL で埋まる',{a3:{hl:1,tone:'wa'},r4:{o:1,k:1,d:200,hl:1},md:{t:'左外部結合：左の行は全部残す',tone:'wa'}}]]});

A('tx',{t:'全部やるか、全部やらないか（トランザクション）',h:400,s:function(s){
  s.area('db',180,96,352,164,'データベース'); s.box('k',100,96,168,92,'応対の記録',{top:1,fs:12.5}); s.box('kv',100,108,140,42,'顧客 107',{fs:16}); s.box('c',272,96,144,92,'顧客の表',{top:1,fs:12.5}); s.box('c7',272,108,116,42,'顧客 107',{fs:16});
  s.link('tl',[[28,244],[336,244]],{base:1,p:0}); [['BEGIN',52],['① 付け替え',142],['② 107を消す',238],['COMMIT',318]].forEach(function(r,i){ s.chip('s'+i,r[1],244,r[0],{fs:11.5,o:.35}); });
  s.chip('zz',238,284,'停電！',{o:0,tone:'ng',fs:14}); s.box('ms',180,346,346,46,'',{o:0,fs:15}); },
 f:[['同じ人が107と103で二重に登録されていた。107の記録を103にまとめたい（仮の例）',{'kv c7':{hl:1}}],
  ['BEGIN：ここから1つのまとまり、と宣言する',{s0:{o:1,tone:'so',hl:1},tl:{p:.1}}],
  ['① 応対の記録を、107から103に付け替える',{s0:{tone:''},s1:{o:1,tone:'so'},tl:{p:.4},kv:{t:'顧客 103',tone:'wa',hl:1}}],
  ['② 顧客107の行を消す',{s1:{tone:''},s2:{o:1,tone:'so'},tl:{p:.7},c7:{o:.15,tone:'ng'}}],
  ['COMMIT：両方できたので確定。もう元には戻らない',{s2:{tone:''},s3:{o:1,tone:'ok'},tl:{p:1,tone:'ok'},kv:{tone:'ok',hl:1},db:{tone:'ok'},ms:{o:1,t:'両方とも行われた',tone:'ok'}}],
  ['では、①のすぐ後に停電したら？ ①だけ終わった、食い違った状態で止まる',{s3:{o:.35,tone:'',t:'COMMIT'},s2:{o:.35},s1:{tone:'so'},tl:{p:.5,tone:'ng'},c7:{o:1,tone:''},kv:{tone:'wa',hl:1},db:{tone:'ng'},zz:{o:1,x:200,k:1.1},ms:{o:0}}],
  ['ROLLBACK：①もなかったことにして、始める前に戻す',{zz:{o:0},s1:{o:.35,tone:''},tl:{p:.02},kv:{t:'顧客 107',tone:'ok',hl:1},db:{tone:''},ms:{o:1,t:'両方とも行われていない',tone:'ac',d:200}}],
  ['「両方やる」か「両方やらない」のどちらかになる。中途半端が残らない',{'kv c7':{hl:1,tone:'ok'},ms:{t:'中途半端な状態を残さない',tone:'ok'}}]]});

A('deadlock',{t:'お互いに待って動けない（デッドロック）',h:392,s:function(s){
  s.link('h1',[[80,86],[80,190]],{tone:'ok'}); s.link('h2',[[280,86],[280,190]],{tone:'ok'}); s.link('w1',[[120,86],[244,190]],{dash:1,tone:'ng'}); s.link('w2',[[240,86],[116,190]],{dash:1,tone:'ng'});
  s.box('t1',80,54,146,60,'処理1（T1）',{ic:'user',icl:1,sub:'動いている'}); s.box('t2',280,54,146,60,'処理2（T2）',{ic:'user',icl:1,sub:'動いている'}); s.box('r1',80,222,146,60,'顧客101',{ic:'doc',icl:1,sub:'空いている'}); s.box('r2',280,222,146,60,'応対1',{ic:'doc',icl:1,sub:'空いている'});
  s.chip('k1',80,120,'鍵',{ic:'lock',o:0,tone:'ok'}); s.chip('k2',280,120,'鍵',{ic:'lock',o:0,tone:'ok'}); s.box('ms',180,328,346,64,'',{o:0,sub:'',fs:15,sf:12.5}); },
 f:[['2つの処理が、どちらも「顧客101」と「応対1」を書き換えたい',{'r1 r2':{hl:1}}],
  ['T1が先に、顧客101に鍵（ロック）をかけた',{h1:{p:1},k1:{o:1,y:182},r1:{sub:'T1が使用中',tone:'ok',d:200},t1:{hl:1}}],
  ['ほぼ同時に、T2は応対1に鍵をかけた',{h2:{p:1},k2:{o:1,y:182},r2:{sub:'T2が使用中',tone:'ok',d:200},t2:{hl:1}}],
  ['T1は次に応対1がほしい。でもT2が使っているので、待つ',{w1:{p:1},t1:{sub:'待っている…',tone:'wa',hl:1}}],
  ['T2は次に顧客101がほしい。でもT1が使っているので、待つ',{w2:{p:1},t2:{sub:'待っている…',tone:'wa',hl:1}}],
  ['お互いに相手が終わるのを待つので、いつまでも進まない',{'t1 t2':{tone:'ng',hl:1},ms:{o:1,t:'デッドロック',sub:'待ち合いが輪になっている',tone:'ng'}}],
  ['DBMSが輪に気づいて、片方（ここではT2）を取り消す。T2の鍵が外れる',{w2:{o:0},h2:{o:0},w1:{tone:'ok'},k2:{o:0,y:120},t2:{o:.45,tone:'',sub:'取り消し → やり直し'},r2:{sub:'空いた',tone:'',d:200},ms:{o:0}}],
  ['T1が進めるようになった。鍵を取る順番を全員でそろえておくと、起こりにくい',{t1:{tone:'ok',sub:'動いている',hl:1},r2:{sub:'T1が使用中',tone:'ok'},ms:{o:1,t:'いつも「顧客 → 応対」の順に取る',sub:'順番をそろえるのが予防になる',tone:'ok',d:300}}]]});

A('index',{t:'索引があると、すぐ見つかる（インデックス）',h:440,s:function(s){
  s.box('q',180,28,240,38,'電話番号「…-0007」を探す',{tone:'so',fs:14}); s.txt('ta',12,68,'索引なし：上から順に全部見る',{left:1,b:1,fs:12.5}); for(var i=0;i<9;i++) s.box('c'+i,24+i*39,104,35,34,'000'+(i+1),{fs:11,r:7}); s.txt('n1',348,140,'',{right:1,b:1,fs:13});
  s.txt('tb',12,176,'索引あり：木をたどる',{left:1,b:1,fs:12.5}); s.link('k0',[[140,224],[66,272]],{base:1,arrow:0}); s.link('k1',[[180,224],[180,272]],{base:1,arrow:0}); s.link('k2',[[220,224],[294,272]],{base:1,arrow:0}); s.link('k3',[[180,310],[180,342]],{base:1});
  s.box('rt',180,206,210,38,'〜0004 ｜ 〜0008 ｜ それ以上',{fs:12.5}); ['0001〜0004','0005〜0008','0009〜'].forEach(function(t,j){ s.box('lf'+j,66+j*114,291,104,38,t,{fs:12.5}); }); s.box('rw',180,362,210,38,'0007 の行の置き場所',{fs:13,o:.3}); s.box('rs',180,414,346,36,'',{o:0,fs:13,tone:'ok'}); },
 f:(function(){ var a={ta:{tone:'ac'}}, b={n1:{t:'7回目で見つかった',d:560}}; for(var i=0;i<7;i++) b['c'+i]={tone:i===6?'ok':'wa',hl:i===6?1:0,d:i*85};
  return [['同じ番号を、索引がある場合とない場合で探してみる',{q:{hl:1}}],['索引がないと、DBMSは表の行を1つずつ見ていくしかない',a],['7行目でやっと見つかった。100万件あれば、最大で100万回になる',b],['索引があると、まず木の根を見る。0007は「〜0008」のほうだと分かる',{ta:{tone:'mut'},tb:{tone:'ac'},rt:{hl:1,tone:'ac'}}],['真ん中の枝だけを下りる。ほかの枝は見なくてよい',{k1:{p:1},lf1:{hl:1,tone:'ac'},'lf0 lf2':{o:.35}}],['行の置き場所が見つかり、そこへ直接行ける',{k3:{p:1},rw:{o:1,hl:1,tone:'ok'}}],['100万件でも、数回たどるだけ。ただし行を足したり直したりするたびに索引も直すので、書き込みは少し遅くなる',{rs:{o:1,t:'探すのは速く、書き込みは少し遅く',hl:1}}]]; })()});
})();

(function(){ 'use strict'; var A=MO.add;
/* 第6巻：サーバー */
A('virt',{t:'仮想マシンとコンテナの違い',h:424,s:function(s){
  s.txt('ta',92,16,'仮想マシン（VM）',{b:1,fs:13.5}); s.txt('tb',268,16,'コンテナ',{b:1,fs:13.5}); [92,268].forEach(function(x,i){ s.box('hw'+i,x,322,166,40,'物理の機械',{tone:'dk',fs:13}); });
  s.box('hv',92,276,166,38,'ハイパーバイザー',{o:0,tone:'wa',fs:13,k:.95}); s.box('os',268,276,166,38,'1つのOSを共有',{o:0,tone:'ok',fs:13,k:.95});
  [0,1,2].forEach(function(i){ var x=36+i*56, z=212+i*56; s.area('v'+i,x,170,54,158,'',{o:0}); s.box('g'+i,x,226,48,38,'OS',{o:0,tone:'ok',fs:13,k:.8}); s.box('p'+i,x,182,48,36,'部品',{o:0,fs:12,k:.8}); s.box('a'+i,x,140,48,36,'アプリ',{o:0,tone:'ac',fs:12,k:.8}); s.area('w'+i,z,213,54,94,'',{o:0}); s.box('q'+i,z,234,48,36,'部品',{o:0,fs:12,k:.8}); s.box('b'+i,z,192,48,36,'アプリ',{o:0,tone:'ac',fs:12,k:.8}); });
  s.txt('ca',92,60,'',{fs:12.5}); s.txt('cb',268,60,'',{fs:12.5}); s.txt('cc',92,80,'',{fs:12.5}); s.txt('cd',268,80,'',{fs:12.5}); s.box('ms',180,386,346,40,'',{o:0,fs:13.5,tone:'ac'}); },
 f:[['どちらも、1台の機械を分けて使う技術。違うのは「どこから分けるか」',{'hw0 hw1':{hl:1}}],
  ['仮想マシンは、ハイパーバイザーという係が機械を切り分ける',{hv:{o:1,k:1,hl:1}}],
  ['分けた1つ1つに、それぞれ自分のOSが入る。その上でアプリが動く',(function(){ var r={}; [0,1,2].forEach(function(i){ r['v'+i]={o:1,d:i*80}; r['g'+i]={o:1,k:1,d:i*80+60,hl:1}; r['p'+i]={o:1,k:1,d:i*80+180}; r['a'+i]={o:1,k:1,d:i*80+300}; }); return r; })()],
  ['コンテナは、1つのOSをみんなで共有する',{os:{o:1,k:1,hl:1}}],
  ['箱に入るのは、部品とアプリだけ',(function(){ var r={}; [0,1,2].forEach(function(i){ r['w'+i]={o:1,d:i*80}; r['q'+i]={o:1,k:1,d:i*80+60}; r['b'+i]={o:1,k:1,d:i*80+180}; }); return r; })()],
  ['OSを持たない分、コンテナは小さくて、すぐ起動する',{'w0 w1 w2':{tone:'ok'},cb:{t:'小さい・すぐ起動'},ca:{t:'OSの分だけ重い'}}],
  ['分け方の強さは仮想マシンが上。中のOSを、別の種類にすることもできる',{'g0 g1 g2':{hl:1},cc:{t:'しっかり分かれる'},cd:{t:'OSは共通'},g1:{hl:1,tone:'wa'}}],
  ['仮想マシンは「家を丸ごと」、コンテナは「部屋だけ」分けるイメージ',{g1:{tone:'ok'},ms:{o:1,t:'VM＝家を丸ごと　コンテナ＝部屋だけ',hl:1}}]]});

A('lb',{t:'元気なサーバーに振り分ける（ロードバランサ）',h:424,s:function(s){
  [62,180,298].forEach(function(x,i){ s.link('u'+i,[[x,72],[180,142]],{base:1,arrow:0}); s.link('d'+i,[[180,200],[x,262]],{base:1}); s.box('us'+i,x,42,100,56,'利用者'+(i+1),{ic:'user',fs:12.5}); s.box('w'+i,x,302,104,78,'Web'+(i+1),{ic:'server',sub:'元気'}); });
  s.box('lb',180,171,180,56,'ロードバランサ',{ic:'router',icl:1,sub:'入口の振り分け係',tone:'dk'}); [0,1,2].forEach(function(i){ s.chip('r'+i,[62,180,298][i],72,'お願い',{o:0,tone:'so'}); s.chip('h'+i,180,204,'元気？',{o:0,tone:'wa',fs:11.5}); }); s.box('ms',180,386,346,42,'',{o:0,fs:13.5,tone:'ok'}); },
 f:[['サーバーを3台に増やしても、利用者が1台に集まると意味がない。入口に振り分け係を置く',{lb:{hl:1}}],
  ['利用者のお願いは、まず全部ロードバランサに届く',{r0:{o:1,x:120,y:138},r1:{o:1,y:132,d:90},r2:{o:1,x:240,y:138,d:180},lb:{hl:1}}],
  ['3台に分けて渡す。1台に集中しない',{r0:{x:62,y:262,v:[[180,172]]},r1:{y:262,v:[[180,172]],d:120},r2:{x:298,y:262,v:[[180,172]],d:240},'w0 w1 w2':{hl:1}}],
  ['ときどき「元気？」と聞いて回る。これがヘルスチェック',{'r0 r1 r2':{o:0},h0:{o:1,x:62,y:256},h1:{o:1,y:256},h2:{o:1,x:298,y:256}}],
  ['Web2から返事がない。壊れたようだ',{h0:{t:'はい',tone:'ok',y:240},h2:{t:'はい',tone:'ok',y:240},h1:{t:'返事なし',tone:'ng'},w1:{tone:'ng',sub:'応答なし',hl:1}}],
  ['Web2には送らず、残りの2台に振り分ける',{'h0 h1 h2':{o:0},d1:{o:.2},w1:{o:.45},r0:{o:1,x:62,y:262,v:[[62,80],[180,172]]},r1:{o:1,x:298,y:262,v:[[180,80],[180,172]],d:140},'w0 w2':{hl:1,tone:'ok'}}],
  ['1台壊れても、利用者は気づかずに使い続けられる。休憩中の人に電話を回さないのと同じ',{'r0 r1':{o:0},ms:{o:1,t:'1台壊れても、サービスは止まらない',hl:1}}]]});

/* 第7巻：開発の進め方 */
A('process',{t:'ウォーターフォールとアジャイル',h:452,s:function(s){
  s.txt('ta',12,16,'ウォーターフォール：全体を1回で',{left:1,b:1,fs:13}); ['要件定義','設計','実装','テスト'].forEach(function(t,i){ s.box('w'+i,54+i*76,54+i*38,84,34,t,{fs:13,o:.4}); if(i<3) s.link('l'+i,'M'+(54+i*76)+' '+(73+i*38)+' L'+(54+i*76)+' '+(92+i*38)+' L'+(84+i*76)+' '+(92+i*38),{}); });
  s.box('wo',318,216,72,38,'完成品',{o:0,tone:'ok',fs:13,k:.8}); s.link('bk','M206 110 C206 60 170 36 100 40',{tone:'ng'}); s.chip('ch',206,92,'変更！',{o:0,tone:'ng'});
  s.txt('tb',12,256,'アジャイル：小さく作って、くり返す',{left:1,b:1,fs:13}); [0,1,2].forEach(function(i){ s.box('c'+i,64+i*116,306,106,62,(i+1)+'周目',{o:.4,sub:'要件〜テスト',fs:14}); s.box('o'+i,64+i*116,372,94,34,'動くもの',{o:0,tone:'ok',fs:13,k:.8}); if(i<2) s.link('m'+i,[[118+i*116,306],[126+i*116,306]],{}); }); s.chip('c2x',180,266,'変更！',{o:0,tone:'ng'}); s.box('ms',180,424,346,38,'',{o:0,fs:13.5,tone:'ac'}); },
 f:[['やる仕事（要件定義・設計・実装・テスト）は同じ。違うのは、回し方',{'ta tb':{tone:'ac'}}],
  ['ウォーターフォールは、滝のように上から順に1段ずつ進める',{w0:{o:1,tone:'ac',hl:1},l0:{p:1,d:250},w1:{o:1,tone:'ac',d:380},l1:{p:1,d:640},w2:{o:1,tone:'ac',d:760},l2:{p:1,d:1000},w3:{o:1,tone:'ac',d:1120}}],
  ['使う人が動くものを見られるのは、最後のほう',{wo:{o:1,k:1,hl:1}}],
  ['アジャイルは、短い期間で小さく作り、すぐ見せる。この1周がイテレーション',{c0:{o:1,tone:'ac',hl:1},o0:{o:1,k:1,d:380}}],
  ['これを何度もくり返して、少しずつ育てる',{m0:{p:1},c1:{o:1,tone:'ac',hl:1,d:150},o1:{o:1,k:1,d:450},m1:{p:1,d:600},c2:{o:1,tone:'ac',d:740},o2:{o:1,k:1,d:1000}}],
  ['途中で「やっぱり変えたい」となったら？ ウォーターフォールは前の段に戻るので、高くつく',{ch:{o:1},bk:{p:1},'w0 w1 w2':{tone:'ng'}}],
  ['アジャイルなら、次の周で直せばよい',{c2x:{o:1,x:296,v:[[240,262]]},c2:{tone:'ok',hl:1}}],
  ['最初に全部決められるならウォーターフォール、作りながら決めたいならアジャイルが向く',{'ch bk c2x':{o:0},'w0 w1 w2 c2':{tone:'ac'},ms:{o:1,t:'どちらが上ではなく、向き不向き',hl:1}}]]});

/* 第8巻：損益分岐点（スライダーつき） */
var FC=300, VR=.4, gx=function(v){ return 52+v*.292; }, gy=function(v){ return 268-v*.236; };
function yen(v){ return Math.round(v).toLocaleString('ja-JP'); }
A('breakeven',{t:'売上を動かして、黒字の境目を探す',h:352,s:function(s){
  s.link('ax',[[52,268],[352,268]],{p:1,arrow:0,tone:'mut'}); s.link('ay',[[52,268],[52,20]],{p:1,arrow:0,tone:'mut'}); [0,500,1000].forEach(function(v){ s.txt('x'+v,gx(v),284,yen(v),{fs:11.5}); }); [300,500,1000].forEach(function(v){ s.txt('y'+v,46,gy(v),yen(v),{right:1,fs:11.5}); }); s.txt('xl',202,302,'売上高（万円）',{fs:11.5}); s.txt('yl',12,8,'万円',{left:1,fs:11});
  var g=MO.E('g',{},s.svg); this.a=MO.E('path',{d:'M'+gx(0)+' '+gy(0)+'L'+gx(500)+' '+gy(500)+'L'+gx(0)+' '+gy(300)+'Z',fill:'#e5584b','fill-opacity':0,style:'transition:fill-opacity .4s'},g); this.b=MO.E('path',{d:'M'+gx(500)+' '+gy(500)+'L'+gx(1000)+' '+gy(1000)+'L'+gx(1000)+' '+gy(700)+'Z',fill:'#34a853','fill-opacity':0,style:'transition:fill-opacity .4s'},g);
  s.link('fc',[[gx(0),gy(300)],[gx(1000),gy(300)]],{arrow:0,dash:1,tone:'mut'}); s.link('tc',[[gx(0),gy(300)],[gx(1000),gy(700)]],{arrow:0,tone:'ng'}); s.link('sl',[[gx(0),gy(0)],[gx(1000),gy(1000)]],{arrow:0});
  s.txt('tf',340,gy(300)+13,'固定費',{right:1,o:0,fs:12}); s.txt('tt',346,gy(700)+18,'総費用',{right:1,o:0,b:1,fs:12.5,tone:'ng2'}); s.txt('ts',270,gy(880),'売上高',{right:1,o:0,b:1,fs:12.5,tone:'ac2'}); s.txt('lo',80,gy(212),'赤字',{o:0,b:1,fs:13,tone:'ng2'}); s.txt('pr',318,gy(790),'黒字',{o:0,b:1,fs:13,tone:'ok2'});
  s.link('v',[[0,0],[0,-236]],{arrow:0,dash:1,tone:'wa',o:0,p:1}); s.chip('dt',gx(500),gy(500),'',{o:0,tone:'wa',h:15,fs:3}); s.chip('lb',150,gy(620),'損益分岐点 500',{o:0,tone:'wa'}); s.box('ms',180,332,346,34,'',{o:0,fs:13.5,tone:'wa'}); },
 f:[['固定費は、売れなくてもかかるお金。売上が0でも300かかる',{fc:{p:1},tf:{o:1}}],
  ['そこに、売れた分だけ増える変動費（売上の0.4倍）を足すと、総費用になる',{tc:{p:1},tt:{o:1,d:300}}],
  ['売上高の線は0から始まる',{sl:{p:1},ts:{o:1,d:300}}],
  ['売上が少ないうちは、総費用のほうが大きい。その差が赤字',{lo:{o:1}}],
  ['売上が500になると、2つの線がぴったり重なる。ここが損益分岐点',{v:{o:1,x:gx(500),y:268},dt:{o:1},lb:{o:1,d:200}}],
  ['それより多く売れると黒字。計算式は、固定費 ÷（1 − 変動費率）',{pr:{o:1},ms:{o:1,t:'300 ÷（1 − 0.4）＝ 500'}}],
  ['下のつまみで売上を動かして、赤字と黒字の境目を確かめよう',{lb:{o:0},ms:{hl:1}}]],
 x:function(S,el){ var D=this, r=MO.H('div','rw',el), a=MO.H('span','',r,'売上'), i=MO.H('input','',r), o=MO.H('span','',r,''); i.type='range'; i.min=0; i.max=1000; i.step=10; i.value=500; i.setAttribute('aria-label','売上高（万円）');
  function set(live){ var s=+i.value, p=Math.round(s-FC-VR*s); o.textContent=yen(s)+'万円'; if(!live) return; ['v','dt'].forEach(function(k){ var q=S.it[k]; q.cur.x=q.to.x=gx(s); q.cur.o=q.to.o=1; }); var q=S.it.dt; q.cur.y=q.to.y=gy(s); S.it.v.g.setAttribute('transform','translate('+gx(s)+',268)'); S.it.v.g.style.opacity=1; q.g.setAttribute('transform','translate('+gx(s)+','+gy(s)+')'); q.g.style.opacity=1;
    var m=S.it.ms; m.cur.o=m.to.o=1; m.g.style.opacity=1; m.api.t(p===0?'ちょうど0（損益分岐点）':p<0?'赤字　'+yen(p)+' 万円':'黒字　＋'+yen(p)+' 万円'); m.g.setAttribute('data-tone',p===0?'wa':p<0?'ng':'ok'); D.a.setAttribute('fill-opacity',p<0?.26:.1); D.b.setAttribute('fill-opacity',p>0?.26:.1); }
  i.addEventListener('input',function(){ set(true); }); set(false);
  return {step:function(k){ D.a.setAttribute('fill-opacity',k>=3?.2:0); D.b.setAttribute('fill-opacity',k>=5?.2:0); if(k>=4){ i.value=500; o.textContent='500万円'; } }}; }});
})();

(function(){ 'use strict'; var A=MO.add;
/* 第10巻：AI */
A('llm',{t:'AIは、続きの言葉を1つずつ選ぶ',h:414,s:function(s){
  s.area('tx',180,63,352,114,'いまの文章'); ['お問い合わせ','ありがとう','ござい'].forEach(function(t,i){ s.box('w'+i,[74,190,284][i],58,[124,96,72][i],36,t,{fs:14,tone:'ac'}); }); s.box('n1',52,100,56,30,'ます',{o:0,fs:14,tone:'ok',k:.8}); s.box('n2',102,100,34,30,'。',{o:0,fs:14,tone:'ok',k:.8});
  s.link('d',[[180,121],[180,143]],{base:1}); s.box('m',180,170,220,50,'LLM（大規模言語モデル）',{ic:'ai',icl:1,tone:'dk',fs:13}); s.link('e',[[180,196],[180,222]],{base:1}); s.txt('q',14,240,'次に来る言葉の、ありそうな度合い',{left:1,fs:12});
  [['ます','とても高い',.94],['まし','低い',.2],['そのほか','とても低い',.07]].forEach(function(r,i){ s.txt('t'+i,66,272+i*38,r[0],{right:1,b:1,fs:14,tone:'f'}); s.bar('b'+i,76,272+i*38,190,22,{rail:1,w:0,tone:i?'mut2':'ac'}); s.txt('p'+i,274,272+i*38,'',{left:1,fs:12}); }); s.box('ms',180,388,346,40,'',{o:0,fs:13.5,tone:'wa'}); },
 f:[['文章を「トークン」という小さなかたまりに分けて、AIに渡す（区切り方は説明用の例）',{'w0 w1 w2':{hl:1}}],
  ['AIは、この続きに何が来そうかを計算する',{d:{p:1},m:{hl:1}}],
  ['候補ごとに、ありそうな度合い（確率）が出る。「ます」がとても高い',{e:{p:1},b0:{w:.94},p0:{t:'とても高い'},b1:{w:.2,d:120},p1:{t:'低い'},b2:{w:.07,d:240},p2:{t:'とても低い'}}],
  ['選んだ言葉を、文章の後ろにつなげる',{n1:{o:1,k:1,hl:1},t0:{tone:'ac'}}],
  ['長くなった文章をもう一度読んで、また次の言葉を予測する',{'d e':{p:0},'b0 b1 b2':{w:0},p0:{t:''},p1:{t:''},p2:{t:''},m:{hl:1},n1:{hl:1}}],
  ['「。」が選ばれた。これをくり返して、文章ができていく',{'d e':{p:1},t0:{t:'。',tone:'f'},t1:{t:'が'},b0:{w:.9},b1:{w:.12},b2:{w:.06},p0:{t:'とても高い'},p1:{t:'低い'},p2:{t:'とても低い'},n2:{o:1,k:1,d:450,hl:1}}],
  ['「正しいか」ではなく「続きとして自然か」で選んでいる。だから、もっともらしい間違いも書く',{ms:{o:1,t:'答えは、人が事実を確かめて使う',hl:1}}]]});

A('rag',{t:'社内の資料を見せて答えさせる（RAG）',h:462,s:function(s){
  s.link('l1',[[180,70],[180,112]],{base:1}); s.link('l2',[[180,238],[180,274]],{base:1}); s.link('l3',[[180,328],[180,362]],{base:1});
  s.box('q',180,42,300,52,'「解約の手続きは？」',{ic:'user',icl:1,sub:'質問'}); s.area('db',180,176,352,124,'社内の文書'); [['FAQ',.5],['手順書',.5],['規程',.5],['議事録',.5]].forEach(function(r,i){ s.box('d'+i,54+i*84,184,74,66,r[0],{ic:'doc',fs:13}); });
  s.box('m',180,301,240,52,'LLM',{ic:'ai',icl:1,tone:'dk',sub:'文章を作るAI'}); s.box('a',180,392,346,60,'',{o:0,sub:'',fs:14.5,sf:12.5,tone:'ok'}); s.chip('g',138,184,'手順書 3ページ',{o:0,tone:'wa'}); s.chip('k',180,80,'解約の手続きは？',{o:0,tone:'so'}); s.txt('n',180,444,'',{b:1,fs:12.5}); },
 f:[['AIは、あなたの会社の決まりを知らない。そのまま聞くと、それらしい作り話が返ることがある',{m:{hl:1}}],
  ['① 質問を受けたら、AIに渡す前に…',{q:{hl:1}}],
  ['② まず社内の文書から、関係のある部分を探す',{l1:{p:1},k:{o:1,y:126},'d0 d1 d2 d3':{hl:1}}],
  ['手順書の3ページが見つかった（ページは説明用の例）',{k:{o:0,x:120,y:300},'d0 d2 d3':{o:.35},d1:{hl:1,tone:'wa'},g:{o:1,y:232}}],
  ['③ 質問と、見つけた部分を、一緒にAIへ渡す。「この資料にもとづいて答えて」',{l2:{p:1},g:{x:246,y:268},k:{o:1,x:102,y:268},m:{hl:1}}],
  ['④ AIが、資料をもとに答える。根拠の文書も一緒に示せる',{'g k':{o:0,x:180,y:301},l3:{p:1},a:{o:1,t:'手続きは、○○の画面から行います',sub:'根拠：手順書 3ページ',hl:1,d:250}}],
  ['文書が古かったり間違っていたりすると、答えも間違う。根拠と見比べてから使う',{'d0 d2 d3':{o:1},d1:{hl:1},a:{hl:1},n:{t:'文書を新しく保つ係が大事',tone:'ac'}}]]});

/* 第12巻：AWS */
A('az',{t:'1か所が止まっても続ける（複数のAZ）',h:430,s:function(s){
  s.area('rg',180,240,352,302,'リージョン（ある地域の拠点）'); [96,264].forEach(function(x,i){ s.area('z'+i,x,276,156,200,i?'AZ-B':'AZ-A',{c:1,fs:13}); s.link('l'+i,[[180,170],[x,214]],{base:1}); s.box('ap'+i,x,252,128,64,'アプリ',{ic:'server',sub:'動いている',tone:'ac'}); s.box('d'+i,x,334,128,56,'データ',{ic:'db',icl:1,sub:i?'写し':'本体'}); });
  s.link('cp',[[162,334],[198,334]],{dash:1}); s.link('u',[[180,60],[180,114]],{base:1}); s.box('us',180,34,150,50,'利用者',{ic:'user',icl:1}); s.box('lb',180,142,170,50,'ロードバランサ',{ic:'router',icl:1,tone:'dk',fs:13}); s.chip('r1',180,66,'お願い',{o:0,tone:'so'}); s.chip('r2',180,66,'お願い',{o:0,tone:'so'}); s.chip('x',96,192,'✕ 障害',{o:0,tone:'ng',fs:14}); s.txt('n',180,412,'',{b:1,fs:13}); },
 f:[['AZ（アベイラビリティーゾーン）は、同じ地域の中の、独立した別々の場所',{'z0 z1':{tone:'ac'}}],
  ['同じ働きをするアプリを、2つのAZに置いておく',{'z0 z1':{tone:''},'ap0 ap1':{hl:1}}],
  ['データも、もう片方に写しておく',{cp:{p:1},'d0 d1':{hl:1}}],
  ['ふだんは、両方で仕事を分け合う',{r1:{o:1,x:96,y:210,v:[[180,142]]},r2:{o:1,x:264,y:210,v:[[180,142]],d:200},'l0 l1':{p:1}}],
  ['停電などで、AZ-Aが丸ごと止まった！',{'r1 r2':{o:0},z0:{tone:'ng'},x:{o:1,k:1.1},ap0:{o:.35,sub:'止まった',tone:''},d0:{o:.35},l0:{o:.15},cp:{o:0}}],
  ['お願いは、動いているAZ-Bだけに届く',{x:{k:1},r1:{o:1,x:264,y:210,v:[[180,70],[180,142]]},ap1:{hl:1,tone:'ok'},d1:{sub:'こちらを使う',tone:'ok',hl:1},z1:{tone:'ok'}}],
  ['1か所に全部を置かない。これが高可用性（止まりにくさ）の基本',{r1:{o:0},n:{t:'クラウドに置くだけでは、止まりにくくならない',tone:'ac'}}]]});
MO.run();
})();
