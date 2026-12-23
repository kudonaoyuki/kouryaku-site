// 6巻 第10章 10-2／第11章 11-2：仮想マシンはOSごと分け、コンテナはアプリの部屋だけを分ける（表10-1・表11-1に合わせる）
ANIM.register('virt',function(stage){
  var S=ANIM.svg, W=640, H=300;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'仮想マシンとコンテナの分け方のちがいを示す動く図'},stage);
  var LX=165, RX=475;                       // 左（仮想マシン）・右（コンテナ）の中心
  var lx=[30,123,216], rx=[340,433,526];    // 箱3つずつの左端
  function box(g,x,y,w,h,fill,stroke,txt,fs){
    S('rect',{x:x,y:y,width:w,height:h,rx:5,fill:fill,stroke:stroke,'stroke-width':2},g);
    if(txt) S('text',{x:x+w/2,y:y+h/2+5,'text-anchor':'middle','class':'a-in','font-size':fs||14},g,txt);
  }
  // 見出し
  var tL=S('text',{x:LX,y:22,'text-anchor':'middle','class':'a-in a-fade','font-weight':700,'font-size':15},svg,'仮想マシン（VM）');
  var tR=S('text',{x:RX,y:22,'text-anchor':'middle','class':'a-in a-fade','font-weight':700,'font-size':15},svg,'コンテナ');
  // 土台：物理の機械（両方）
  box(svg,30,192,270,30,'#eef1f6','#667','物理の機械（CPU・メモリ・ディスク）',13);
  box(svg,340,192,270,30,'#eef1f6','#667','物理の機械（CPU・メモリ・ディスク）',13);
  var n0=S('text',{x:320,y:120,'text-anchor':'middle','class':'a-note a-fade','font-size':14},svg,'どちらも、1台の物理の機械の上に載せる');
  // 左の中段：ハイパーバイザー／右の中段：1つのOS（カーネルを共有）
  var hyp=S('g',{'class':'a-fade'},svg); box(hyp,30,156,270,30,'#ffe39a','#e0a800','ハイパーバイザー');
  var os=S('g',{'class':'a-fade'},svg); box(os,340,156,270,30,'#e3f5ea','#1d7a46','OS（カーネルはみんなで共有）');
  var osHl=S('rect',{x:337,y:153,width:276,height:36,rx:7,fill:'none',stroke:'#e0a800','stroke-width':4,'class':'a-fade'},svg);
  // 仮想マシン3台：［アプリ／部品／ゲストOS］
  var vms=lx.map(function(x){
    var g=S('g',{'class':'a-mv'},svg);
    S('rect',{x:0,y:0,width:84,height:106,rx:7,fill:'#fff',stroke:'#1f5fbf','stroke-width':2},g);
    var inner=S('g',{'class':'a-fade'},g);
    box(inner,4,4,76,30,'#dce8ff','#1f5fbf','アプリ');
    box(inner,4,38,76,30,'#fff','#1f5fbf','部品');
    box(inner,4,72,76,30,'#e3f5ea','#1d7a46','ゲストOS');
    var hl=S('rect',{x:1,y:69,width:82,height:36,rx:6,fill:'none',stroke:'#e0a800','stroke-width':4,'class':'a-fade'},g);
    return {g:g,inner:inner,hl:hl,x:x};
  });
  // コンテナ3つ：［アプリ／部品］だけ
  var cts=rx.map(function(x){
    var g=S('g',{'class':'a-mv'},svg);
    S('rect',{x:0,y:0,width:84,height:72,rx:7,fill:'#fff',stroke:'#1f5fbf','stroke-width':2,'stroke-dasharray':'6 3'},g);
    box(g,4,4,76,30,'#dce8ff','#1f5fbf','アプリ');
    box(g,4,38,76,30,'#fff','#1f5fbf','部品');
    return {g:g,x:x};
  });
  var noOS=S('text',{x:RX,y:62,'text-anchor':'middle','class':'a-note a-fade','font-size':14},svg,'ゲストOSなし（カーネルを共有）');
  // 比べる文（表11-1）
  function pair(y,l,r){
    return [S('text',{x:LX,y:y,'text-anchor':'middle','class':'a-in','font-size':13},null,l),
            S('text',{x:RX,y:y,'text-anchor':'middle','class':'a-in','font-size':13},null,r)];
  }
  function group(rows){ var g=S('g',{'class':'a-fade'},svg); rows.forEach(function(r){ r.forEach(function(t){ g.appendChild(t); }); }); return g; }
  var cmpSize=group([pair(248,'大きさ：大きい（GB単位が多い）','大きさ：小さい（MB単位も多い）'),
                     pair(272,'起動：OSの起動を待つ（数十秒〜）','起動：すぐ（数秒以内も多い）')]);
  var cmpWall=group([pair(248,'分け方の強さ：強い','分け方の強さ：VMより弱いとされる'),
                     pair(272,'ちがうOSも動かせる','基本は同じ種類のカーネルの上のみ')]);
  var frames=[
    {cap:'どちらも1台の機械を分ける技術。違いは、どこから下を分けるか'},
    {cap:'仮想マシン：ハイパーバイザーが物理の資源を切り分けて配る'},
    {cap:'VMはそれぞれ自分のOS（ゲストOS）を持ち、その上でアプリが動く'},
    {cap:'コンテナ：1つのOSのカーネルを、みんなで共有する'},
    {cap:'箱に入るのは部品とアプリだけ。アプリの部屋だけを分ける'},
    {cap:'VMはOSごと丸ごと分け、コンテナはアプリの部屋だけを分ける'},
    {cap:'OSを持たない分、コンテナは小さく、すぐ起動する（目安）'},
    {cap:'分け方の強さはVMが上。VMはちがうOSも動かせる'}
  ];
  function draw(i){
    ANIM.show(n0,i===0);
    ANIM.show(tL,i>=1); ANIM.show(hyp,i>=1);
    ANIM.show(tR,i>=3); ANIM.show(os,i>=3);
    vms.forEach(function(v){
      ANIM.show(v.g,i>=1); ANIM.move(v.g,v.x,i>=1?46:10);       // 上から降りてきて、ハイパーバイザーの上に載る
      ANIM.show(v.inner,i>=2); ANIM.show(v.hl,i===5);
    });
    cts.forEach(function(c){
      ANIM.show(c.g,i>=4); ANIM.move(c.g,c.x,i>=4?80:40);       // 背が低い（ゲストOSが無い）
    });
    ANIM.show(noOS,i===5); ANIM.show(osHl,i===5);
    ANIM.show(cmpSize,i===6); ANIM.show(cmpWall,i===7);
  }
  return {title:'仮想マシンとコンテナ（どこから下を分けるか）',frames:frames,draw:draw};
});
