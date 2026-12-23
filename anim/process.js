// 7巻 第2章 2-2〜2-4：ウォーターフォールは工程を1回ずつ順に、アジャイルは短い周期をくり返す（図2-1・図2-3・表2-3に合わせる）
ANIM.register('process',function(stage){
  var S=ANIM.svg, W=640, H=310;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'ウォーターフォールとアジャイルの進め方を比べる動く図'},stage);
  var defs=S('defs',{},svg);
  function arrowHead(id,color){
    var m=S('marker',{id:id,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'},defs);
    S('path',{d:'M0 0 L10 5 L0 10 z',fill:color},m);
  }
  arrowHead('pr-ah','#667'); arrowHead('pr-ahr','#b3261e'); arrowHead('pr-ahg','#1d7a46');
  var BW=118, STEP=124, X0=40;
  // 時間の軸
  S('line',{x1:X0,y1:284,x2:628,y2:284,stroke:'#667','stroke-width':2,'marker-end':'url(#pr-ah)'},svg);
  S('text',{x:628,y:302,'text-anchor':'end','class':'a-lbl'},svg,'時間');
  // 今の時点を示す縦線
  var now=S('g',{'class':'a-mv'},svg);
  S('line',{x1:0,y1:30,x2:0,y2:276,stroke:'#667','stroke-width':2,'stroke-dasharray':'5 4'},now);
  // 見出し
  var t0=S('text',{x:320,y:76,'text-anchor':'middle','class':'a-note a-fade','font-size':14},svg,'第1章の工程（どの進め方でも、やることは同じ）');
  var tW=S('text',{x:20,y:22,'class':'a-in a-fade','font-weight':700,'font-size':15},svg,'ウォーターフォール：全体を1回で順に');
  var tA=S('text',{x:20,y:184,'class':'a-in a-fade','font-weight':700,'font-size':15},svg,'アジャイル：小さく区切ってくり返す');
  // ハイライト（動くものを見る時期）
  var hlW=S('rect',{x:X0+4*STEP-4,y:120,width:102,height:34,rx:8,'class':'a-hl a-fade'},svg);
  var hlA=S('rect',{x:X0+20,y:232,width:78,height:32,rx:8,'class':'a-hl a-fade'},svg);
  // ウォーターフォールの工程（滝のように1段ずつ下がる）
  var names=['要件定義','設計','実装','テスト'];
  var st=names.map(function(nm,k){
    var g=S('g',{'class':'a-mv'},svg);
    S('rect',{x:0,y:0,width:BW,height:26,rx:5,'class':'a-data'},g);
    S('text',{x:BW/2,y:18,'text-anchor':'middle','class':'a-in'},g,nm);
    return g;
  });
  var wArr=S('g',{'class':'a-fade'},svg);
  [0,1,2].forEach(function(k){
    var x=X0+k*STEP, y=34+k*30;
    S('path',{d:'M'+(x+BW-14)+' '+(y+26)+' V'+(y+43)+' H'+(x+STEP-2),fill:'none',stroke:'#667','stroke-width':2,'marker-end':'url(#pr-ah)'},wArr);
  });
  var wDel=S('g',{'class':'a-mv'},svg);
  S('rect',{x:0,y:0,width:94,height:26,rx:5,fill:'#e3f5ea',stroke:'#1d7a46','stroke-width':2},wDel);
  S('text',{x:47,y:18,'text-anchor':'middle','class':'a-in'},wDel,'動くもの');
  var wLate=S('text',{x:X0+4*STEP+47,y:112,'text-anchor':'middle','class':'a-note a-fade'},svg,'最後のほう');
  // 「前の工程には戻らない」
  var noBack=S('g',{'class':'a-fade'},svg);
  S('path',{d:'M215 64 Q215 40 162 45',fill:'none',stroke:'#b3261e','stroke-width':2,'stroke-dasharray':'5 4','marker-end':'url(#pr-ahr)'},noBack);
  S('text',{x:226,y:48,'text-anchor':'middle',fill:'#b3261e','font-size':16,'font-weight':700},noBack,'✕');
  S('text',{x:330,y:50,'class':'a-note'},noBack,'原則として、前の工程には戻らない');
  // アジャイルの周期と、周期ごとの動くもの
  var cy=[], cd=[];
  for(var k=0;k<4;k++){
    var g=S('g',{'class':'a-mv'},svg);
    S('rect',{x:0,y:0,width:BW,height:30,rx:6,fill:'#dce8ff',stroke:'#1f5fbf','stroke-width':2},g);
    S('text',{x:BW/2,y:20,'text-anchor':'middle','class':'a-in'},g,'周期'+(k+1)+' ↻');
    cy.push(g);
    var d=S('g',{'class':'a-mv'},svg);
    S('rect',{x:0,y:0,width:70,height:24,rx:5,fill:'#e3f5ea',stroke:'#1d7a46','stroke-width':2},d);
    S('text',{x:35,y:17,'text-anchor':'middle','class':'a-in','font-size':13},d,'動くもの');
    cd.push(d);
  }
  var aEarly=S('text',{x:X0+59,y:276,'text-anchor':'middle','class':'a-note a-fade','font-size':12},svg,'1周目から見られる');
  // 途中の変更
  var chg=S('g',{'class':'a-fade'},svg);
  S('rect',{x:266,y:150,width:44,height:22,rx:4,'class':'a-tag'},chg);
  S('text',{x:288,y:166,'text-anchor':'middle','class':'a-in','font-size':13},chg,'変更');
  var chgW=S('g',{'class':'a-fade'},svg);
  S('path',{d:'M306 94 Q306 34 162 42',fill:'none',stroke:'#b3261e','stroke-width':2.5,'marker-end':'url(#pr-ahr)'},chgW);
  S('text',{x:330,y:50,fill:'#b3261e','font-size':13},chgW,'要件定義まで戻る → 高くつく');
  var chgA=S('g',{'class':'a-fade'},svg);
  S('path',{d:'M300 172 Q318 180 322 190',fill:'none',stroke:'#1d7a46','stroke-width':2.5,'marker-end':'url(#pr-ahg)'},chgA);
  S('text',{x:628,y:184,'text-anchor':'end',fill:'#1d7a46','font-size':13},chgA,'次の周期で取り入れやすい');
  var NOW=[null,X0+2*STEP,X0+4*STEP-6,X0+4*STEP-6,X0+STEP-3,X0+4*STEP-6,X0+4*STEP-6,X0+2*STEP];
  var frames=[
    {cap:'工程（要件定義・設計・実装・テスト）は同じ。ちがうのは回し方'},
    {cap:'ウォーターフォール：工程を上から順に、1段ずつ進める'},
    {cap:'前の工程が終わってから次へ。原則として前の工程には戻らない'},
    {cap:'使う人が動くものを見られるのは、最後のほう'},
    {cap:'アジャイル：短い周期で、動くものを少しずつ作って届ける'},
    {cap:'1回の周期がイテレーション。これを何度もくり返す'},
    {cap:'アジャイルでは、使う人が周期ごとに（早く）動くものを見られる'},
    {cap:'途中の変更：WFは戻ると高くつく。アジャイルは次の周期で'}
  ];
  function draw(i){
    ANIM.show(t0,i===0); ANIM.show(tW,i>=1); ANIM.show(tA,i>=4);
    st.forEach(function(g,k){ ANIM.move(g,X0+k*STEP,i===0?90:34+k*30); });   // 横一列 → 滝の形
    ANIM.show(wArr,i>=1); ANIM.show(noBack,i===2);
    ANIM.show(wDel,i>=3); ANIM.move(wDel,X0+4*STEP,i>=3?124:100);
    ANIM.show(wLate,i===3||i===6);
    cy.forEach(function(g,k){
      var on=(k===0)?i>=4:i>=5;
      ANIM.show(g,on); ANIM.move(g,X0+k*STEP,on?192:170);
      ANIM.show(cd[k],on); ANIM.move(cd[k],X0+k*STEP+24,on?236:200);
    });
    ANIM.show(hlW,i===6); ANIM.show(hlA,i===6); ANIM.show(aEarly,i===6);
    ANIM.show(chg,i===7); ANIM.show(chgW,i===7); ANIM.show(chgA,i===7);
    ANIM.show(now,NOW[i]!=null); if(NOW[i]!=null) ANIM.move(now,NOW[i],0);
  }
  return {title:'工程の回し方（ウォーターフォールとアジャイル）',frames:frames,draw:draw};
});
