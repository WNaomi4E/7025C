/* 郎了個郎 牌面插畫 — 只用香港壽司郎有售的品項。
   設計原則：每款「形狀 + 主色」都不同，一眼就能分清：
   握壽司只留一款紅（吞拿魚腩）、一款橙（三文魚），其餘用不同外形（軍艦、杯、碗、甜品）。 */
(() => {
  const names={
    salmon:'三文魚', toro:'吞拿魚腩', unagi:'鰻魚', tamago:'玉子', ebi:'鮮蝦', hotate:'帆立貝',
    tempura:'天婦羅', uni:'海膽', ikura:'三文魚籽', chawan:'茶碗蒸', ebifry:'炸蝦',
    tako:'章魚燒', crepe:'千層蛋糕', pudding:'布丁', ramen:'拉麵', matcha:'抹茶'
  };
  const cache=new Map();
  const ink='#60362b';

  function drawFood(id){
    if(cache.has(id))return cache.get(id);
    if(!names[id])return null;
    const canvas=document.createElement('canvas');
    canvas.width=128;canvas.height=108;
    const c=canvas.getContext('2d');
    c.scale(2,2);c.lineWidth=1.8;c.lineCap='round';c.lineJoin='round';
    function box(x,y,w,h,r,fill,edge=ink){
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
      if(edge){c.strokeStyle=edge;c.stroke()}
    }
    function oval(x,y,rx,ry,fill,edge=ink){
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
      if(edge){c.strokeStyle=edge;c.stroke()}
    }
    function line(points,color,width=2){
      c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));
      c.strokeStyle=color;c.lineWidth=width;c.stroke();c.lineWidth=1.8;
    }
    function shape(points,fill,edge=ink){
      c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.closePath();
      c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.stroke()}
    }
    function rice(){
      box(10,26,44,17,8,'#fff8e7');
      for(const [x,y] of [[18,36],[24,39],[31,35],[39,39],[46,36]])oval(x,y,1.8,1,'#e6cdb1',null);
    }
    function nori(){ box(13,20,38,23,8,'#33463b'); oval(32,21,19,7,'#fff4d7'); }   // 軍艦
    function bowlShadow(){ oval(32,47,24,4,'#6d3f262d',null); }
    bowlShadow();

    switch(id){
      case 'salmon':   // 鮮橙色 + 白色脂肪紋
        rice(); box(6,13,52,20,9,'#f7743a');
        for(let x=14;x<=46;x+=8)line([[x,15],[x+5,23],[x+7,30]],'#ffe2c4',2.6);
        break;
      case 'toro':     // 深紅色，無條紋
        rice(); box(6,13,52,20,9,'#c4213a');
        oval(20,19,7,2.2,'#ea6f7f',null);
        break;
      case 'unagi':    // 深啡色 + 醬汁光澤 + 海苔帶
        rice(); box(6,14,52,19,8,'#6b3518');
        for(let x=12;x<=50;x+=6)line([[x,17],[x,30]],'#9a5428',1.4);
        line([[12,20],[50,20]],'#c98a4f',1.6);
        box(27,12,10,32,3,'#2c3a30');
        break;
      case 'tamago':   // 黃色厚塊 + 海苔帶
        rice(); box(7,11,50,22,4,'#ffd23f');
        line([[10,18],[54,18]],'#f0a91f',2);line([[10,25],[54,25]],'#f0a91f',2);
        box(27,9,10,35,3,'#2c3a30');
        break;
      case 'ebi':      // 整隻蝦形：白紅條紋 + 紅色尾巴
        rice();
        shape([[8,26],[12,15],[44,13],[50,18],[44,30],[14,30]],'#fff1ea');
        for(const x of [17,25,33,41])line([[x,14],[x-2,29]],'#f0553c',3.2);
        shape([[48,16],[60,8],[58,22],[60,32],[46,27]],'#e8452f');
        break;
      case 'hotate':   // 白色圓形帆立貝
        rice(); oval(32,22,17,11,'#fdf6ea');
        oval(32,22,10,6,'#f3e6cf',null);
        oval(26,18,4,2,'#ffffff',null);
        break;
      case 'tempura':  // 天婦羅拼盤：方竹籃 + 白紙 + 綠紫蘇葉、橙南瓜、金黃炸物
        box(6,18,52,26,4,'#d9b77a');
        for(let x=12;x<=52;x+=8)line([[x,19],[x,43]],'#b8935a',1.2);
        shape([[12,14],[50,12],[54,34],[16,38]],'#fffdf6','#c9b79a');
        c.save();c.translate(22,24);c.rotate(-.5);oval(0,0,10,6,'#7fbf4a','#4d8a2c');line([[-8,0],[8,0]],'#4d8a2c',1.2);
          for(const [x,y] of [[-5,-2],[2,3],[5,-3]])oval(x,y,1.6,1.1,'#fff1c4',null);c.restore();
        c.beginPath();c.arc(40,32,10,Math.PI*1.05,Math.PI*1.95);c.lineTo(40,32);c.closePath();
        c.fillStyle='#f39a2c';c.fill();c.strokeStyle=ink;c.stroke();
        c.beginPath();c.arc(40,32,7,Math.PI*1.1,Math.PI*1.9);c.strokeStyle='#ffd27a';c.lineWidth=2;c.stroke();c.lineWidth=1.8;
        oval(34,36,8,5,'#f2c55a');for(const [x,y] of [[31,35],[36,37],[38,34]])oval(x,y,1.4,1,'#fff1c4',null);
        break;
      case 'uni':      // 海膽軍艦：金黃色長條瓣 + 綠葉（和紅橙圓粒的魚籽分開）
        nori();
        oval(16,15,6,4,'#6fb34a','#3f7d2c');line([[11,15],[21,15]],'#3f7d2c',1);
        for(const [x,y,r] of [[22,19,-.35],[29,18,-.12],[36,18,.1],[43,19,.35]]){
          c.save();c.translate(x,y);c.rotate(r);
          box(-4,-5,8,10,4,'#f6b72c','#b87a17');
          line([[0,-3],[0,3]],'#ffd98a',1.4);
          c.restore();
        }
        break;
      case 'ikura':    // 軍艦：亮橙紅魚子
        nori();
        for(let i=0;i<12;i++)oval(18+i%6*5.6,16+Math.floor(i/6)*5.5,3.2,3.2,i%2?'#ff7a1f':'#f2481e','#a8321a');
        for(let i=0;i<12;i++)oval(17+i%6*5.6,15+Math.floor(i/6)*5.5,0.9,0.9,'#fff',null);
        break;
      case 'chawan':   // 白碗藍邊 + 掀開的蓋，黃蒸蛋
        box(14,24,36,20,9,'#fbfaf6');
        line([[16,34],[48,34]],'#3f6fa8',2.6);
        oval(32,24,18,6,'#fff0a8');
        oval(27,23,3.4,2,'#ff8a7a',null);oval(37,24,3,1.6,'#5aa34a',null);
        c.save();c.translate(49,13);c.rotate(.5);
        box(-11,-4,22,8,4,'#fbfaf6');line([[-9,1],[9,1]],'#3f6fa8',2);oval(0,-5,3,2,'#3f6fa8',null);
        c.restore();
        break;
      case 'ebifry':   // 金黃炸蝦
        line([[14,40],[24,32],[34,23],[44,16]],'#8d4b2b',15);
        line([[14,40],[24,32],[34,23],[44,16]],'#f2b33d',11);
        for(let i=0;i<7;i++)oval(15+i*4.5,38-i*3.6,1.6,1.2,'#ffe7a8',null);
        shape([[44,16],[52,7],[56,13],[50,19]],'#e8452f');
        break;
      case 'tako':     // 章魚燒：木舟 + 6 粒丸子 + 醬汁 + 白色蛋黃醬 + 青海苔
        shape([[4,30],[60,30],[54,44],[10,44]],'#e3c08a');line([[8,37],[56,37]],'#c79e5f',1.4);
        for(const [x,y] of [[16,30],[28,30],[40,30],[52,30],[22,22],[34,22],[46,22]].slice(0,6)){
          oval(x,y,6.4,6.2,'#d39a52');oval(x,y-2,5.6,3.6,'#6b3416',null);
        }
        line([[11,24],[19,20],[25,27],[33,20],[39,27],[47,20],[53,26]],'#ffffff',2.2);
        for(const [x,y] of [[15,22],[27,19],[37,24],[45,19],[51,24],[21,27]])oval(x,y,1.2,1.2,'#3f8f33',null);
        for(const [x,y] of [[30,14],[42,15]])shape([[x,y],[x+4,y-2],[x+5,y+1]],'#f5b2a6',null);
        break;
      case 'crepe':    // 三角形千層蛋糕（側面看到層次）
        shape([[8,42],[56,42],[56,22],[18,14]],'#fff6df');
        for(const y of [21,26,31,36])line([[8+(42-y)*10/28+1.5, y],[55,y]],'#e9b54a',2.6);
        shape([[18,14],[56,22],[56,24],[16,16]],'#f3c057',null);
        line([[8,42],[18,14]],ink,1.8);
        break;
      case 'pudding':  // 布丁 + 焦糖 + 櫻桃
        oval(32,42,22,4,'#f3efe6');
        shape([[16,41],[21,15],[43,15],[48,41]],'#f7d77a');
        c.beginPath();c.moveTo(21,15);c.lineTo(43,15);c.lineTo(42,21);c.quadraticCurveTo(36,25,32,21);c.quadraticCurveTo(27,25,22,21);c.closePath();
        c.fillStyle='#8e4a22';c.fill();
        oval(32,12,3,3,'#e2414b',null);
        break;
      case 'ramen':    // 拉麵：黑碗紅邊 + 黃麵 + 叉燒 + 半隻蛋 + 紫菜 + 筷子
        box(46,6,4,26,2,'#d9a35b');                       // 紫菜後的筷子
        c.beginPath();c.moveTo(8,24);c.lineTo(56,24);c.quadraticCurveTo(54,46,32,46);c.quadraticCurveTo(10,46,8,24);c.closePath();
        c.fillStyle='#2b2a30';c.fill();c.strokeStyle=ink;c.stroke();
        line([[12,31],[52,31]],'#d8312b',2.4);
        oval(32,24,24,7,'#e9b46a');                        // 湯
        for(const x of [16,21,26])line([[x,20],[x+3,26],[x+1,29]],'#ffd86b',2.2);   // 麵
        box(37,9,9,15,1.5,'#2c3a30');                      // 紫菜
        oval(30,21,7,4.5,'#a8643a');oval(30,21,4,2.4,'#e7b48c',null);  // 叉燒
        oval(43,25,5,3.6,'#ffffff');oval(43,25,2.4,1.8,'#f6a623',null); // 蛋
        for(const [x,y] of [[22,25],[36,26],[25,22]])oval(x,y,1.4,1,'#5aa34a',null);  // 蔥
        line([[20,4],[50,22]],'#b97a3a',2.4);line([[24,3],[54,20]],'#b97a3a',2.4);     // 筷子
        break;
      case 'matcha':   // 抹茶：淺色茶碗 + 鮮綠泡沫 + 竹茶筅
        c.beginPath();c.moveTo(10,22);c.lineTo(50,22);c.quadraticCurveTo(49,44,30,44);c.quadraticCurveTo(11,44,10,22);c.closePath();
        c.fillStyle='#e9dcc6';c.fill();c.strokeStyle=ink;c.stroke();
        line([[13,32],[47,32]],'#b9a37f',1.4);
        oval(30,22,20,6,'#7cc243');
        for(const [x,y] of [[22,21],[30,23],[37,20],[26,24]])oval(x,y,2.4,1.2,'#b6e27c',null);
        box(51,8,5,10,2,'#d9b77a');                         // 茶筅柄
        for(let k=0;k<5;k++)line([[51.5+k,18],[49+k*2,31]],'#e8cf98',1.2);
        break;
    }
    const image=canvas.toDataURL('image/png');
    cache.set(id,image);
    return image;
  }

  window.langMatchIds=Object.keys(names);
  window.langMatchName=id=>names[id]||id;
  const en={salmon:'Salmon',toro:'Tuna Belly',unagi:'Eel',tamago:'Tamago',ebi:'Shrimp',hotate:'Scallop',
    tempura:'Tempura',uni:'Sea Urchin',ikura:'Salmon Roe',chawan:'Chawanmushi',ebifry:'Fried Prawn',
    tako:'Takoyaki',crepe:'Mille Crêpe',pudding:'Pudding',ramen:'Ramen',matcha:'Matcha'};
  const isEn=()=>{ try{ return (window.CLUB_LANG||localStorage.getItem('sushiro_club_lang'))==='en'; }catch(e){ return document.documentElement.lang==='en'; } };
  window.langMatchNameEn=id=>en[id]||id;
  window.langMatchTile=id=>{
    const art=drawFood(id);
    if(!art)return null;
    const E=isEn(), n=E?en[id]:names[id];
    const fs=E?(n.length>8?8.5:10):(n.length>=5?8:10);
    // 英文名較長時壓縮到牌寬內
    const fit=E&&n.length*fs*0.58>58?' textLength="58" lengthAdjust="spacingAndGlyphs"':'';
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><image href="'+art+'" x="3" y="1" width="58" height="50" preserveAspectRatio="xMidYMid meet"/><text x="32" y="59" text-anchor="middle" font-size="'+fs+'" font-weight="700" fill="#552a1b"'+fit+'>'+n+'</text></svg>';
  };
})();
