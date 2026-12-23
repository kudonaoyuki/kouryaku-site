// 5巻 第7章 7-2：SQL 7-1。表から条件に合う行が残り（WHERE）、ほしい列だけが取り出される（SELECT）
// 表の中身は 0-4 の例の表 customers（この章の SQL 7-1 はこの表に対して実行している）
ANIM.register('select',function(stage){
  var S=ANIM.svg, W=640, H=300;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'WHEREで行を絞り、SELECTで列を決める動く図'},stage);
  // 左：SQL 7-1（書く順番）と、処理の順番の番号
  S('text',{x:12,y:30,'class':'a-lbl'},svg,'SQL 7-1（書く順番）');
  var LY=[72,102,132,162];
  var lines=['SELECT name, prefecture, rank','FROM customers',"WHERE rank = 'B'",'ORDER BY customer_id;'];
  var nums=['⑤','①','②','⑥'];
  var hl=[], badge=[];
  lines.forEach(function(t,k){
    hl.push(S('rect',{x:6,y:LY[k]-19,width:266,height:27,rx:5,fill:'#ffe39a','class':'a-fade'},svg));
    var b=S('g',{'class':'a-fade'},svg);
    S('circle',{cx:20,cy:LY[k]-5,r:11,fill:'#1f5fbf'},b);
    S('text',{x:20,y:LY[k]-0.5,'text-anchor':'middle','font-size':13,fill:'#fff'},b,nums[k]);
    badge.push(b);
    S('text',{x:36,y:LY[k],'class':'a-in',style:'font-size:13px','font-family':'monospace'},svg,t);
  });
  var numLbl=S('text',{x:12,y:200,'class':'a-lbl a-fade'},svg,'丸の数字＝処理される順番');
  // 右：表 customers（customer_id・name・prefecture・rank）
  var DATA=[[101,'佐藤 一郎','石川県','A'],[102,'鈴木 花子','福岡県','B'],[103,'高橋 健太','石川県','B'],[104,'田中 美穂','栃木県','C'],
            [105,'伊藤 翔','東京都','A'],[106,'渡辺 由美','千葉県','C'],[107,'山本 拓海','石川県','B'],[108,'中村 愛','大阪府','C']];
  var HEAD=['customer_id','name','prefecture','rank'];
  var CW=[80,100,92,50], CX=[282,362,462,554], CX2=[0,282,382,474], RH=24, TY=40;
  function cell(t,w,head){
    var g=S('g',{'class':'a-mv'},svg);
    var r=S('rect',{x:0,y:0,width:w,height:RH,fill:head?'#dce8ff':'#fff',stroke:'#9fb3d9','stroke-width':1},g);
    S('text',{x:w/2,y:17,'text-anchor':'middle','class':'a-in',style:'font-size:'+(head?12:13)+'px'},g,t);
    return {g:g,r:r};
  }
  var head=HEAD.map(function(t,c){ return cell(t,CW[c],true); });
  var rows=DATA.map(function(d){ return {b:d[3]==='B',c:d.map(function(v,c){ return cell(v,CW[c],false); })}; });
  var tcap=S('text',{x:442,y:278,'text-anchor':'middle','class':'a-lbl'},svg,'');
  var order=S('text',{x:320,y:294,'text-anchor':'middle','class':'a-note a-fade'},svg,'処理の順番：① FROM → ② WHERE → ⑤ SELECT → ⑥ ORDER BY');
  var frames=[
    {cap:'SQL 7-1：ランクがBの顧客の名前・都道府県・ランクを取り出す'},
    {cap:'① FROM：まず材料になる表 customers を用意する'},
    {cap:'② WHERE：ランクがBか、1行ずつ確かめる'},
    {cap:'条件に合わない行は消え、Bの3行だけが残る（選択）'},
    {cap:'⑤ SELECT：結果の表に出す列を決める'},
    {cap:'name・prefecture・rank の列だけが残る（射影）'},
    {cap:'⑥ ORDER BY：顧客番号の小さい順に並べて、結果は3行'},
    {cap:'SELECTは最初に書くが、処理は5番目'}
  ];
  var ACT=[-1,1,2,2,0,0,3,0];          // そのコマで光らせる SQL の行
  var STEP=[4,1,2,6];                   // その行の番号を出し始めるコマ
  function draw(i){
    hl.forEach(function(h,k){ ANIM.show(h,ACT[i]===k); });
    badge.forEach(function(b,k){ ANIM.show(b,i>=STEP[k]); });
    ANIM.show(numLbl,i>=1);
    var cut=(i>=5);                     // customer_id の列を外したあと
    head.forEach(function(h,c){
      ANIM.show(h.g,i>=1&&!(cut&&c===0));
      ANIM.move(h.g,cut?CX2[c]:CX[c],TY);
      h.r.setAttribute('fill',i===4?(c===0?'#fde8e6':'#ffe39a'):'#dce8ff');
    });
    var n=0;
    rows.forEach(function(row,k){
      var keep=row.b, slot=k;
      if(i>=3){ if(keep) slot=n++; }
      row.c.forEach(function(e,c){
        ANIM.show(e.g,i>=1&&(i<3||keep)&&!(cut&&c===0));
        ANIM.move(e.g,cut?CX2[c]:CX[c],TY+RH*(slot+1));
        var f='#fff';
        if(i===2) f=keep?'#e3f5ea':'#fde8e6';
        if(i===4&&c===0) f='#fde8e6';
        e.r.setAttribute('fill',f);
      });
    });
    tcap.setAttribute('y',i>=3?160:278);
    tcap.textContent=i===0?'':(i>=6?'結果の表（3行）':'表 customers（phone・created_at は省略）');
    ANIM.show(order,i===7);
  }
  return {title:'行を絞って（WHERE）、列を選ぶ（SELECT）',frames:frames,draw:draw};
});
