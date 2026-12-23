// 4巻 第11章 11-9：2分探索法。真ん中と比べて範囲を半分ずつにし、比べた回数を数える（コード11-7の配列と探す値に合わせる）
ANIM.register('bsearch',function(stage){
  var S=ANIM.svg, W=640, H=268;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'2分探索法で、並んだデータから23を探す動く図'},stage);
  var A=[5,8,12,23,38], KEY=23, BW=80, GAP=16, X0=88, Y0=78;
  function cx(k){ return X0+k*(BW+GAP)+BW/2; }
  // 上の段：探す値と、比べた回数
  S('rect',{x:16,y:12,width:150,height:30,rx:6,'class':'a-tag'},svg);
  S('text',{x:91,y:32,'text-anchor':'middle','class':'a-in'},svg,'探す値（key）：'+KEY);
  var cnt=S('text',{x:624,y:32,'text-anchor':'end','class':'a-in','font-weight':'bold'},svg,'');
  // 並んでいるデータ（0番〜4番）
  var box=A.map(function(v,k){
    var x=X0+k*(BW+GAP);
    S('text',{x:cx(k),y:Y0-8,'text-anchor':'middle','class':'a-lbl'},svg,k+'番');
    S('rect',{x:x,y:Y0,width:BW,height:50,rx:8,'class':'a-body'},svg);
    var hl=S('rect',{x:x,y:Y0,width:BW,height:50,rx:8,fill:'#ffe39a',stroke:'#e0a800','stroke-width':2,'class':'a-fade'},svg);
    var ok=S('rect',{x:x,y:Y0,width:BW,height:50,rx:8,fill:'#e3f5ea',stroke:'#1d7a46','stroke-width':3,'class':'a-fade'},svg);
    S('text',{x:cx(k),y:Y0+32,'text-anchor':'middle','class':'a-in','font-size':20},svg,v);
    var out=S('rect',{x:x-2,y:Y0-2,width:BW+4,height:54,fill:'#fff','fill-opacity':0.75,'class':'a-fade'},svg);
    var lin=S('text',{x:cx(k),y:Y0+76,'text-anchor':'middle','class':'a-note a-fade'},svg,(k+1)+'回目');
    return {hl:hl,ok:ok,out:out,lin:lin};
  });
  // lo・hi・mid の印
  function mark(t,col){
    var g=S('g',{'class':'a-mv'},svg);
    S('path',{d:'M0 0 l-7 10 h14 z',fill:col},g);
    S('text',{x:0,y:26,'text-anchor':'middle','font-size':14,fill:col,'font-weight':'bold'},g,t);
    return g;
  }
  var lo=mark('lo','#1f5fbf'), hi=mark('hi','#1f5fbf'), mid=mark('mid','#8a5a00');
  var say=S('text',{x:320,y:224,'text-anchor':'middle','class':'a-in'},svg,'');
  var note=S('text',{x:320,y:254,'text-anchor':'middle','class':'a-note a-fade'},svg,'');
  var frames=[
    {cap:'並んでいるデータから23を探す。範囲は全体（lo=0、hi=4）'},
    {cap:'真ん中 mid=(0+4)÷2=2 の12と比べる（1回目）'},
    {cap:'23の方が大きいので、右半分だけ残す（lo←mid+1）'},
    {cap:'残りの真ん中 mid=(3+4)÷2=3 の23と比べる（2回目）'},
    {cap:'等しいので見つかった。2回比べて、3番にあった'},
    {cap:'線形探索法なら、先頭から順に4回比べることになる'},
    {cap:'1回比べるたびに候補が半分。100万件でも約20回で済む'}
  ];
  // 各コマの状態：[lo, hi, mid(なしは-1), 比べた回数, 見つかったか]
  var st=[[0,4,-1,0,0],[0,4,2,1,0],[3,4,-1,1,0],[3,4,3,2,0],[3,4,3,2,1],[0,4,-1,4,0],[3,4,3,2,1]];
  var says=['範囲：0番〜4番（5個）','12 と 23 を比べる → 23 の方が大きい','左半分（0番〜2番）を外す。範囲：3番〜4番','23 と 23 を比べる → 等しい','見つかった：3番（擬似言語では4番）',
            '5 → 8 → 12 → 23 と、1つずつ比べる','2分探索法：2回　／　線形探索法：4回'];
  function draw(i){
    var s=st[i], linear=(i===5);
    box.forEach(function(b,k){
      ANIM.show(b.out,!linear&&(k<s[0]||k>s[1]));
      ANIM.show(b.hl,(!linear&&k===s[2]&&!s[4])||(linear&&k<=3&&A[k]!==KEY));
      ANIM.show(b.ok,(s[4]&&k===s[2])||(linear&&A[k]===KEY));
      ANIM.show(b.lin,linear&&k<=3);
    });
    ANIM.show(lo,!linear&&i!==6); ANIM.show(hi,!linear&&i!==6); ANIM.show(mid,!linear&&s[2]>=0&&i!==6);
    var same=(s[0]===s[1]);
    ANIM.move(lo,cx(s[0])-(same?14:0),Y0+58); ANIM.move(hi,cx(s[1])+(same?14:0),Y0+58);
    ANIM.move(mid,cx(s[2]<0?2:s[2]),Y0+58+(s[2]===s[0]||s[2]===s[1]?34:0));
    cnt.textContent=linear?'線形探索法で比べた回数：4回':'比べた回数：'+s[3]+'回';
    say.textContent=says[i];
    note.textContent=i===6?'線形探索法は、n 個なら多いときで n 回比べる':(i===0?'2分探索法は、並んでいることが前提':'');
    ANIM.show(note,i===0||i===6);
  }
  return {title:'真ん中と比べて半分ずつ（2分探索法）',frames:frames,draw:draw};
});
