/* Food illustrations for 郎了個郎. Tile type IDs still belong to the game. */
(() => {
  const colors={
    otoro:['#d76880','#fbd7d9'], tuna:['#a93450','#e58292'],
    salmon:['#f4794e','#ffe2b0'], tai:['#f3e8df','#d2939c'],
    shrimp:['#ffadab','#fff7e5'], unagi:['#90522b','#db9557'],
    tako:['#df93b8','#f9e2ef'], tamago:['#f4c844','#fff0a4'],
    hamachi:['#f6cbb0','#e48f73'], hotate:['#fbefdc','#e5c49a'],
    ika:['#fbfaf4','#c9d3d6']
  };
  const names={otoro:'大拖羅',tuna:'吞拿魚',salmon:'三文魚',tai:'鯛魚',shrimp:'鮮蝦',avocado:'牛油果',unagi:'鰻魚',tako:'八爪魚',tempura:'天婦羅',soy:'豉油',tamago:'玉子',miso:'味噌湯',ikura:'魚籽',sake:'清酒',
    hamachi:'油甘魚',hotate:'帆立貝',ika:'魷魚',uni:'海膽',kappa:'青瓜卷',inari:'稻荷',edamame:'枝豆',chawan:'茶碗蒸',tea:'綠茶',pudding:'布丁'};
  const cache=new Map();
  const ink='#60362b';

  function drawFood(id){
    if(cache.has(id))return cache.get(id);
    const canvas=document.createElement('canvas');
    canvas.width=128;canvas.height=108;
    const c=canvas.getContext('2d');
    c.scale(2,2);c.lineWidth=1.8;c.lineCap='round';
    function box(x,y,w,h,r,fill,edge=ink){
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
      if(edge){c.strokeStyle=edge;c.stroke()}
    }
    function oval(x,y,rx,ry,fill,edge=ink){
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
      if(edge){c.strokeStyle=edge;c.stroke()}
    }
    function stroke(points,color,width=2){
      c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));
      c.strokeStyle=color;c.lineWidth=width;c.stroke();c.lineWidth=1.8;
    }
    oval(32,47,24,4,'#6d3f262d',null);
    if(colors[id]){
      const [top,accent]=colors[id];
      box(10,24,44,18,8,'#fff8e7');
      for(const [x,y] of [[18,35],[24,38],[31,34],[39,38],[46,35]])oval(x,y,1.8,1,'#e6cdb1',null);
      if(id==='hotate'){
        oval(32,22,22,10,top);
        stroke([[22,18],[28,23],[36,23],[42,18]],accent,1.6);
        oval(26,19,4,2,'#ffffffaa',null);
      }else{
        box(7,13,50,20,id==='tamago'?4:9,top);
      }
      if(id==='tamago'){
        stroke([[12,19],[51,19]],accent,2);box(27,12,10,31,3,'#45564b');
      }else if(id==='tako'){
        for(let x=15;x<=49;x+=8)oval(x,24,2,2,accent,null);
      }else if(id==='ika'){
        for(let x=14;x<=48;x+=6)stroke([[x,16],[x+5,29]],accent,1.2);
        stroke([[12,22],[52,22]],accent,1.2);
      }else if(id!=='hotate'){
        for(let x=15;x<=45;x+=8)stroke([[x,17],[x+4,23],[x+6,28]],accent,id==='unagi'?1.5:2.5);
        if(id==='shrimp')stroke([[52,21],[58,13],[61,16]],'#d8696b',4);
      }
    }else if(id==='ikura'||id==='avocado'||id==='uni'){
      box(13,19,38,22,8,'#405a48');
      oval(32,20,19,8,'#fff4d7');
      if(id==='ikura'){
        for(let i=0;i<11;i++)oval(19+i%6*5,17+Math.floor(i/6)*5,3,3,i%2?'#f39a3b':'#ed7635','#aa4c2d');
      }else if(id==='uni'){
        for(let i=0;i<7;i++)oval(19+i*4.3,17+(i%2)*3,4.2,3,i%2?'#f6b13d':'#eea12c','#b8701f');
        oval(42,13,3,2,'#8fc06a','#5d8739');
      }else{
        oval(32,20,11,5,'#98be65','#5d8739');oval(33,19,4,2,'#e3e9a4',null);
      }
    }else if(id==='kappa'){
      for(const x of [20,44]){
        oval(x,30,12,12,'#33463b');
        oval(x,30,9,9,'#fff8e7',null);
        oval(x,30,4,4,'#7fbf5a','#4f8a36');
        oval(x-1,29,1.4,1.4,'#d8efb4',null);
      }
    }else if(id==='inari'){
      c.beginPath();c.moveTo(10,40);c.quadraticCurveTo(8,16,26,14);c.lineTo(46,14);
      c.quadraticCurveTo(58,16,55,40);c.closePath();c.fillStyle='#c97a34';c.fill();c.strokeStyle=ink;c.stroke();
      oval(32,17,20,6,'#fff8e7');
      for(const [x,y] of [[24,16],[31,18],[38,16],[43,18]])oval(x,y,1.8,1,'#e6cdb1',null);
      stroke([[16,30],[48,30]],'#a75f25',1.4);stroke([[18,36],[46,36]],'#a75f25',1.4);
    }else if(id==='edamame'){
      box(8,30,48,13,6,'#f6efe0');
      for(const [x,y,r] of [[22,26,-.35],[37,28,.25],[29,20,.1]]){
        c.save();c.translate(x,y);c.rotate(r);
        box(-11,-4,22,8,4,'#7fb24a');
        for(const dx of [-6,0,6])oval(dx,0,2.6,2.6,'#a6d16a',null);
        c.restore();
      }
    }else if(id==='chawan'){
      box(14,24,36,20,8,'#f3efe6');
      stroke([[16,33],[48,33]],'#5f87a8',2);
      oval(32,24,18,6,'#f2cf5b');
      oval(27,23,3,2,'#e57b6a',null);oval(37,24,3,1.6,'#7fae5a',null);
      box(24,10,16,8,4,'#f3efe6');oval(32,10,4,2,'#5f87a8',null);
    }else if(id==='tea'){
      box(17,14,30,30,9,'#f1eadb');
      oval(32,15,15,5,'#8fb35d');
      c.beginPath();c.arc(48,29,6,-Math.PI/2,Math.PI/2);c.strokeStyle=ink;c.stroke();
      stroke([[22,26],[42,26]],'#5f87a8',2);
      oval(32,34,4,4,'#5f87a8',null);
      stroke([[27,8],[29,4]],'#c9b79a',1.4);stroke([[35,8],[37,4]],'#c9b79a',1.4);
    }else if(id==='pudding'){
      oval(32,42,22,4,'#f3efe6');
      c.beginPath();c.moveTo(16,41);c.lineTo(21,15);c.lineTo(43,15);c.lineTo(48,41);c.closePath();
      c.fillStyle='#f7d77a';c.fill();c.strokeStyle=ink;c.stroke();
      c.beginPath();c.moveTo(21,15);c.lineTo(43,15);c.lineTo(42,21);c.quadraticCurveTo(36,25,32,21);c.quadraticCurveTo(27,25,22,21);c.closePath();
      c.fillStyle='#8e4a22';c.fill();
      oval(32,12,3,3,'#e2414b',null);
    }else if(id==='miso'){
      box(9,26,46,19,10,'#a85b4b');
      oval(32,26,23,8,'#d69c58');
      box(22,23,7,5,1,'#fff0c1',null);box(36,26,6,4,1,'#6d934b',null);
    }else if(id==='tempura'){
      stroke([[17,40],[25,33],[34,24],[45,17]],'#8d4b2b',14);
      stroke([[17,40],[25,33],[34,24],[45,17]],'#e6a04a',10);
      stroke([[45,17],[50,11],[54,12]],'#db7053',4);
      for(let i=0;i<6;i++)oval(17+i*5,38-i*4,1.5,1.2,'#ffe1a1',null);
    }else if(id==='soy'||id==='sake'){
      const isSoy=id==='soy';
      box(21,12,22,33,5,isSoy?'#63392d':'#8bad89');
      box(25,6,14,9,3,isSoy?'#b84134':'#527666');
      box(23,25,18,10,2,isSoy?'#f5d5a8':'#f6eed9',null);
    }else return null;
    const image=canvas.toDataURL('image/png');
    cache.set(id,image);
    return image;
  }

  window.langMatchIds=Object.keys(names);
  window.langMatchName=id=>names[id]||id;
  window.langMatchTile=id=>{
    const art=drawFood(id);
    if(!art)return null;
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><image href="'+art+'" x="3" y="1" width="58" height="50" preserveAspectRatio="xMidYMid meet"/><text x="32" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#552a1b">'+names[id]+'</text></svg>';
  };
})();
