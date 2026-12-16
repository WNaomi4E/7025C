/* Food illustrations for Catch the Sushi. Tile type IDs still belong to the game. */
(() => {
  const colors={
    otoro:['#d76880','#fbd7d9'], tuna:['#a93450','#e58292'],
    salmon:['#f4794e','#ffe2b0'], tai:['#f3e8df','#d2939c'],
    shrimp:['#ffadab','#fff7e5'], unagi:['#90522b','#db9557'],
    tako:['#df93b8','#f9e2ef'], tamago:['#f4c844','#fff0a4']
  };
  const names={otoro:'大拖羅',tuna:'吞拿魚',salmon:'三文魚',tai:'鯛魚',shrimp:'鮮蝦',avocado:'牛油果',unagi:'鰻魚',tako:'八爪魚',tempura:'天婦羅',soy:'豉油',tamago:'玉子',miso:'味噌湯',ikura:'魚籽',sake:'清酒'};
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
      box(7,13,50,20,id==='tamago'?4:9,top);
      if(id==='tamago'){
        stroke([[12,19],[51,19]],accent,2);box(27,12,10,31,3,'#45564b');
      }else if(id==='tako'){
        for(let x=15;x<=49;x+=8)oval(x,24,2,2,accent,null);
      }else{
        for(let x=15;x<=45;x+=8)stroke([[x,17],[x+4,23],[x+6,28]],accent,id==='unagi'?1.5:2.5);
        if(id==='shrimp')stroke([[52,21],[58,13],[61,16]],'#d8696b',4);
      }
    }else if(id==='ikura'||id==='avocado'){
      box(13,19,38,22,8,'#405a48');
      oval(32,20,19,8,'#fff4d7');
      if(id==='ikura'){
        for(let i=0;i<11;i++)oval(19+i%6*5,17+Math.floor(i/6)*5,3,3,i%2?'#f39a3b':'#ed7635','#aa4c2d');
      }else{
        oval(32,20,11,5,'#98be65','#5d8739');oval(33,19,4,2,'#e3e9a4',null);
      }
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

  window.langMatchTile=id=>{
    const art=drawFood(id);
    if(!art)return null;
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><image href="'+art+'" x="3" y="1" width="58" height="50" preserveAspectRatio="xMidYMid meet"/><text x="32" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#552a1b">'+names[id]+'</text></svg>';
  };
})();
