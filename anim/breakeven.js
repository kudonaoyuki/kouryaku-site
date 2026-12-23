// 8巻 第5章 5-4〜5-5：売上を動かすと、利益が0になる点（損益分岐点）が分かる（図5-4・表5-5の例：固定費300・変動費率0.4・単位万円）
ANIM.register('breakeven',function(stage){
  var S=ANIM.svg, W=640, H=300;
  var FC=300, VR=0.4, MAX=1000;             // 表5-5：固定費300、変動費率0.4（売上1,000で変動費400）
  var BEP=FC/(1-VR);                        // 500
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'売上高を動かして損益分岐点を確かめる動く図'},stage);
  // グラフの座標（売上 0〜1,000、金額 0〜1,000）
  var GX0=70, GX1=400, GY0=260, GY1=30;
  function px(v){ return GX0+(GX1-GX0)*v/MAX; }
  function py(v){ return GY0-(GY0-GY1)*v/MAX; }
  function cost(s){ return FC+VR*s; }
  function yen(v){ v=Math.round(v); var neg=v<0, t=String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g,','); return (neg?'−':'')+t; }
  // 赤字・黒字の範囲
  var loss=S('polygon',{points:[px(0),py(0),px(BEP),py(BEP),px(0),py(FC)].join(' '),fill:'#fde8e6','class':'a-fade'},svg);
  var prof=S('polygon',{points:[px(BEP),py(BEP),px(MAX),py(MAX),px(MAX),py(cost(MAX))].join(' '),fill:'#e3f5ea','class':'a-fade'},svg);
  var lossT=S('text',{x:px(0)+6,y:py(120),fill:'#b3261e','font-size':13,'class':'a-fade'},svg,'損失');
  var profT=S('text',{x:px(MAX)-6,y:py(830),'text-anchor':'end',fill:'#1d7a46','font-size':13,'class':'a-fade'},svg,'利益');
  // 軸
  S('line',{x1:GX0,y1:GY0,x2:GX1+10,y2:GY0,stroke:'#667','stroke-width':1.5},svg);
  S('line',{x1:GX0,y1:GY0,x2:GX0,y2:GY1-8,stroke:'#667','stroke-width':1.5},svg);
  [0,500,1000].forEach(function(v){ S('text',{x:px(v),y:GY0+16,'text-anchor':'middle','class':'a-lbl','font-size':12},svg,yen(v)); });
  [300,500,1000].forEach(function(v){
    S('line',{x1:GX0-4,y1:py(v),x2:GX0,y2:py(v),stroke:'#667'},svg);
    S('text',{x:GX0-7,y:py(v)+4,'text-anchor':'end','class':'a-lbl','font-size':12},svg,yen(v));
  });
  S('text',{x:(GX0+GX1)/2,y:GY0+34,'text-anchor':'middle','class':'a-lbl','font-size':12},svg,'売上高（万円）');
  S('text',{x:GX0-7,y:18,'text-anchor':'end','class':'a-lbl','font-size':12},svg,'（万円）');
  // 線：固定費・総費用・売上高
  var fcL=S('g',{'class':'a-fade'},svg);
  S('line',{x1:px(0),y1:py(FC),x2:px(MAX),y2:py(FC),stroke:'#667','stroke-width':2,'stroke-dasharray':'6 4'},fcL);
  S('text',{x:px(MAX)-2,y:py(FC)-6,'text-anchor':'end','font-size':13,fill:'#667'},fcL,'固定費 300');
  var tcL=S('g',{'class':'a-fade'},svg);
  S('line',{x1:px(0),y1:py(FC),x2:px(MAX),y2:py(cost(MAX)),stroke:'#b3261e','stroke-width':3},tcL);
  S('text',{x:px(MAX)-2,y:py(cost(MAX))+26,'text-anchor':'end','font-size':13,fill:'#b3261e'},tcL,'総費用');
  var slL=S('g',{'class':'a-fade'},svg);
  S('line',{x1:px(0),y1:py(0),x2:px(MAX),y2:py(MAX),stroke:'#1f5fbf','stroke-width':3},slL);
  S('text',{x:px(800)-6,y:py(860),'text-anchor':'end','font-size':13,fill:'#1f5fbf'},slL,'売上高');
  // 損益分岐点
  var bep=S('g',{'class':'a-fade'},svg);
  S('circle',{cx:px(BEP),cy:py(BEP),r:7,fill:'#ffe39a',stroke:'#e0a800','stroke-width':3},bep);
  S('text',{x:px(BEP)+10,y:py(BEP)+24,'font-size':13,fill:'#8a5a00','font-weight':700},bep,'損益分岐点（500）');
  // 今の売上の位置（縦線・2つの点・差）
  var mk=S('line',{stroke:'#667','stroke-width':1.5,'stroke-dasharray':'3 3'},svg);
  var gap=S('line',{'stroke-width':6,'stroke-linecap':'round','stroke-opacity':0.75,'class':'a-fade'},svg);
  var dS=S('circle',{r:5,fill:'#1f5fbf'},svg);
  var dC=S('circle',{r:5,fill:'#b3261e'},svg);
  // 右の数字の表
  var RX0=425, RX1=628;
  S('text',{x:RX0,y:36,'class':'a-in','font-weight':700},svg,'今の数字（万円）');
  function row(y,label){
    S('text',{x:RX0,y:y,'class':'a-in','font-size':14},svg,label);
    return S('text',{x:RX1,y:y,'text-anchor':'end','class':'a-in','font-size':15,'font-weight':700},svg,'');
  }
  var vS=row(62,'売上高'), vV=row(86,'変動費（売上×0.4）'), vF=row(110,'固定費'), vT=row(134,'総費用');
  S('line',{x1:RX0,y1:144,x2:RX1,y2:144,stroke:'#cfd8ea','stroke-width':2},svg);
  var vPl=S('text',{x:RX0,y:166,'class':'a-in','font-size':14},svg,'利益');
  var vP=S('text',{x:RX1,y:166,'text-anchor':'end','font-size':15,'font-weight':700},svg,'');
  // 式（表5-5 ③）
  var fm=S('g',{'class':'a-fade'},svg);
  S('text',{x:RX0,y:204,'class':'a-note','font-size':13,'font-weight':700},fm,'損益分岐点売上高');
  S('text',{x:RX0,y:226,'class':'a-in','font-size':14},fm,'＝ 固定費 ÷（1 − 変動費率）');
  S('text',{x:RX0,y:248,'class':'a-in','font-size':14,'font-weight':700},fm,'＝ 300 ÷（1 − 0.4）＝ 500');
  // スライダー（stage の中）
  var bar=document.createElement('div');
  bar.style.display='flex'; bar.style.alignItems='center'; bar.style.gap='.6rem'; bar.style.margin='.3rem 0 0'; bar.style.fontSize='.9rem';
  var lab=document.createElement('label'); lab.textContent='売上高を動かす'; lab.style.whiteSpace='nowrap';
  var rng=document.createElement('input');
  rng.setAttribute('type','range'); rng.setAttribute('min','0'); rng.setAttribute('max',String(MAX)); rng.setAttribute('step','10');
  rng.setAttribute('aria-label','売上高（万円）'); rng.style.flex='1'; rng.style.minWidth='0';
  var out=document.createElement('span'); out.style.minWidth='6.5em'; out.style.textAlign='right'; out.style.fontWeight='700';
  bar.appendChild(lab); bar.appendChild(rng); bar.appendChild(out); stage.appendChild(bar);
  // 値を描く
  var cur=0, tw=null;
  function set(s){
    cur=s;
    var c=cost(s), p=s-c, x=px(s);
    mk.setAttribute('x1',x); mk.setAttribute('x2',x); mk.setAttribute('y1',GY0); mk.setAttribute('y2',Math.min(py(s),py(c)));
    dS.setAttribute('cx',x); dS.setAttribute('cy',py(s));
    dC.setAttribute('cx',x); dC.setAttribute('cy',py(c));
    gap.setAttribute('x1',x); gap.setAttribute('x2',x); gap.setAttribute('y1',py(s)); gap.setAttribute('y2',py(c));
    var r=Math.round(p), col=r<0?'#b3261e':(r>0?'#1d7a46':'#8a5a00');
    gap.setAttribute('stroke',col);
    vS.textContent=yen(s); vV.textContent=yen(VR*s); vF.textContent=yen(FC); vT.textContent=yen(c);
    vPl.textContent=r<0?'損失（赤字）':(r>0?'利益（黒字）':'利益（ちょうど0）');
    vP.textContent=(r>0?'+':'')+yen(r); vP.setAttribute('fill',col); vPl.setAttribute('fill',col);
    rng.value=String(Math.round(s)); out.textContent=yen(s)+' 万円';
  }
  function quiet(){
    if(document.body.classList.contains('calm')) return true;
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function stopTw(){ if(tw){ tw.stop=true; tw=null; } }
  function goTo(s){
    stopTw();
    if(quiet()||cur===s){ set(s); return; }
    var from=cur, t0=Date.now(), me={stop:false}; tw=me;
    (function step(){
      if(me.stop) return;
      var k=Math.min(1,(Date.now()-t0)/700), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      set(k>=1?s:from+(s-from)*e);
      if(k<1) requestAnimationFrame(step); else if(tw===me) tw=null;
    })();
  }
  rng.addEventListener('input',function(){ stopTw(); set(Number(rng.value)||0); });
  var SV=[0,1000,0,300,500,600,500,500];
  var frames=[
    {cap:'固定費は売上に関係なく同じ。売上が0でも300かかる'},
    {cap:'変動費は売上に比例。売上1,000なら変動費400（変動費率0.4）'},
    {cap:'売上高の線は0から、総費用の線は固定費300から始まる'},
    {cap:'売上が少ないと総費用のほうが大きく、損失（赤字）になる'},
    {cap:'売上500で売上高と総費用が同じ。利益0＝損益分岐点'},
    {cap:'損益分岐点より多いと利益（黒字）。売上600なら利益60'},
    {cap:'式：固定費300÷（1−変動費率0.4）＝500'},
    {cap:'スライダーで売上高を動かし、赤字と黒字の境目を確かめよう'}
  ];
  function draw(i){
    ANIM.show(fcL,true); ANIM.show(tcL,i>=1); ANIM.show(slL,i>=2);
    ANIM.show(loss,i>=3); ANIM.show(lossT,i>=3); ANIM.show(prof,i>=5); ANIM.show(profT,i>=5);
    ANIM.show(bep,i>=4); ANIM.show(fm,i>=6);
    ANIM.show(dS,i>=2); ANIM.show(gap,i>=3);                    // 売上高の点は線を引いてから、差（赤字・黒字）は 3コマ目から
    goTo(SV[i]);
  }
  set(0);
  return {title:'売上高を動かして、損益分岐点を見つける',frames:frames,draw:draw};
});
