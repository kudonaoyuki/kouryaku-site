// 1巻 第1章 1-2：データはパケットに小分けして送り、受け取った側で組み立て直す（図1-2と本文に合わせる）
ANIM.register('packet',function(stage){
  var S=ANIM.svg, W=640, H=270;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'データをパケットに小分けして送る動く図'},stage);
  // 背景：送る側・ネットワーク・受け取る側
  S('text',{x:90,y:22,'text-anchor':'middle','class':'a-lbl'},svg,'送る側');
  S('text',{x:320,y:22,'text-anchor':'middle','class':'a-lbl'},svg,'ネットワーク（いくつもの道）');
  S('text',{x:555,y:22,'text-anchor':'middle','class':'a-lbl'},svg,'受け取る側');
  var lanes=[70,140,210];
  lanes.forEach(function(y){ S('path',{d:'M190 140 C230 140 230 '+y+' 270 '+y+' L370 '+y+' C410 '+y+' 410 140 450 140','class':'a-road'},svg); });
  [[270,70],[370,70],[270,140],[370,140],[270,210],[370,210]].forEach(function(p){ S('circle',{cx:p[0],cy:p[1],r:9,'class':'a-node'},svg); });
  // 元のデータと、届いたデータ
  var src=S('g',{'class':'a-mv'},svg); S('rect',{x:0,y:0,width:132,height:54,rx:8,'class':'a-data'},src); S('text',{x:66,y:33,'text-anchor':'middle','class':'a-in'},src,'資料（データ）');
  var dst=S('g',{'class':'a-mv'},svg); S('rect',{x:0,y:0,width:132,height:54,rx:8,'class':'a-data'},dst); S('text',{x:66,y:33,'text-anchor':'middle','class':'a-in'},dst,'届いたデータ');
  ANIM.move(src,24,113); ANIM.move(dst,490,113);
  // パケット3つ：［札＋本体n］
  var pk=[1,2,3].map(function(n){
    var g=S('g',{'class':'a-mv'},svg);
    var tag=S('g',{'class':'a-fade'},g);
    S('rect',{x:0,y:0,width:22,height:40,rx:4,'class':'a-tag'},tag); S('text',{x:11,y:25,'text-anchor':'middle','class':'a-tagt'},tag,'札');
    S('rect',{x:22,y:0,width:24,height:40,rx:4,'class':'a-body'},g); S('text',{x:34,y:25,'text-anchor':'middle','class':'a-in'},g,n);
    return {g:g,tag:tag};
  });
  var note=S('text',{x:320,y:262,'text-anchor':'middle','class':'a-note a-fade'},svg,'札（ヘッダ）＝宛先・差出人・何番目か');
  function at(p,x,y){ ANIM.move(p.g,x-23,y-20); }
  var frames=[
    {cap:'大きなデータを1つの塊で送ると、その間ずっと回線を独り占めしてしまう'},
    {cap:'そこで、データをパケット（小包）という小さな単位に小分けする'},
    {cap:'1つ1つに荷札（ヘッダ）がつく。宛先・差出人・何番目かが書いてある'},
    {cap:'パケットは、空いている別々の道を通ることもある'},
    {cap:'届く順番は、送った順とは限らない'},
    {cap:'受け取った側は、札の番号を見て順に並べ直す'},
    {cap:'組み立てると、元のデータに戻る'}
  ];
  function draw(i){
    ANIM.show(src,i===0); ANIM.show(dst,i===6); ANIM.show(note,i>=2&&i<=5);
    pk.forEach(function(p,k){
      ANIM.show(p.g,i>=1&&i<=5); ANIM.show(p.tag,i>=2);
      if(i<=2) at(p,48+k*52,140);
      else if(i===3) at(p,320+(k-1)*22,lanes[[1,0,2][k]]);            // 本体1は真ん中、2は上、3は下の道
      else if(i===4) at(p,[600,500,550][k],140);                       // 届いた順：2→3→1
      else at(p,500+k*52,140);                                         // 番号順：1,2,3
    });
  }
  return {title:'データを小分けにして送る（パケット）',frames:frames,draw:draw};
});
