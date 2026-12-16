/* =========================================================
   game-checkout.js —— 游戏 3：叠盘子结账
   玩法：彩色盘子在顶部左右摆动，点击 / 空格放下；
        完整立体盘子落下后摇晃；反向放盘可救回重心，失稳后倾倒散落。
        每个盘子按颜色计价，右侧实时显示“当前账单”；
        结束后进入“结账小测验”，选对本局账单总额额外奖励积分。
   接口说明见 game-catch.js 顶部注释。
   ========================================================= */
(function () {
  'use strict';
  const S = window.Sushi;
  const D = window.SUSHI_DATA;
  const I = window.I18N;
  const C = D.GAMES.checkout;

  const game = {
    id: 'checkout',
    titleKey: 'checkout.title',
    descKey: 'checkout.desc',
    helpKeys: ['checkout.help1', 'checkout.help2', 'checkout.help3', 'checkout.help4'],
    keysKey: 'checkout.keys',
    pausable: true,
    side: true,          // 显示右侧账单面板
    duration: null,      // 无时间限制，盘子掉落即结束

    height(W) { return S.clamp(W * 0.9, 400, 520); },

    layout(W,H) {
      const old=this.W;this.W=W;this.H=H;this.ph=S.clamp(H/26,16,20);this.baseY=H-48;
      if(old&&old!==W&&this.stack){const k=W/old;this.stack.forEach(p=>{p.x*=k;p.w*=k});if(this.cur){this.cur.x*=k;this.cur.w*=k}}
      if(!this.stack||!this.stack.length)this.reset();
    },
    reset(){if(!this.W)return;const w=Math.min(this.W*.45,210);this.stack=[{x:(this.W-w)/2,w,plate:null}];this.bill=[];this.falling=[];this.perfects=0;this.combo=0;this.camY=0;this.over=false;this.overT=0;this.glow=0;this.tilt=0;this.vel=0;this.risk=0;this.danger=0;this.settle=0;this.clock=0;this.fallDir=1;this.newPlate();this.renderBill()},
    newPlate(){const w=this.stack[0].w,n=this.bill.length;this.cur={w,x:-w*.15,dir:1,plate:S.pick(D.PLATES).id,speed:this.W*Math.min(1.25,C.speedStart+n*.04),y:this.yOf(this.stack.length)-95,vy:0,dropping:false}},
    yOf(level){return this.baseY-level*this.ph},
    drop(sh){if(this.over||!this.cur||this.cur.dropping)return;this.cur.dropping=true;this.cur.vy=150;sh.sfx('click')},
    land(sh){const c=this.cur,top=this.stack[this.stack.length-1],delta=c.x-top.x;const perfect=Math.abs(delta)<10;if(perfect){c.x=top.x;this.combo++;this.perfects++;sh.addScore(C.plateScore+C.perfectBonus);sh.float(sh.t('checkout.perfect')+(this.combo>1?' × '+this.combo:''),c.x+c.w/2,this.yOf(this.stack.length)-this.camY-28,'#b58d10');sh.flash('rgba(242,194,48,.3)');this.glow=.45;sh.sfx('perfect');sh.mood('happy')}else{this.combo=0;sh.addScore(C.plateScore);sh.sfx('good')}
      this.stack.push({x:c.x,w:c.w,plate:c.plate});this.bill.push({plate:c.plate,price:S.plateById(c.plate).price});sh.points+=C.pointsPerPlate;sh.plates++;this.renderBill();this.vel+=delta*.012;const stability=this.supportRisk();this.risk=stability.risk;this.fallDir=stability.direction;if(this.risk>1.15)this.danger=Math.max(this.danger,.2);this.cur=null;this.settle=.22;
    },
    supportRisk(){let worst=0,direction=1,sum=0,n=0;for(let i=this.stack.length-1;i>=1;i--){const p=this.stack[i];sum+=p.x+p.w/2;n++;const support=this.stack[i-1],offset=sum/n-(support.x+support.w/2);const r=Math.abs(offset)/(support.w*.44);if(r>worst){worst=r;direction=Math.sign(offset)||1}}return {risk:worst,direction}},
    update(dt,sh){dt=Math.min(dt,.035);this.clock+=dt;this.glow=Math.max(0,this.glow-dt);if(this.over){this.overT+=dt;if(this.overT>2.3)sh.end();return}
      const avg=this.stack.slice(1).reduce((n,p)=>n+p.x+p.w/2-this.W/2,0)/Math.max(1,this.bill.length);const stability=this.supportRisk();this.risk=stability.risk;this.fallDir=stability.direction;const target=avg/this.stack[0].w*.5+(this.risk>.65?this.fallDir*Math.pow(this.risk-.65,1.4)*.24:0);this.vel+=((target-this.tilt)*16-this.vel*2.1)*dt;this.tilt+=this.vel*dt;
      if(this.risk>.82||Math.abs(this.tilt)>.21){this.danger+=dt*Math.max(.55,(this.risk-.65)*3);if(this.danger>1.05||Math.abs(this.tilt)>.42){this.over=true;this.overT=0;this.fallDir=stability.direction;sh.sfx('bad');sh.mood('sad');return}}else this.danger=Math.max(0,this.danger-dt*2);
      if(!this.cur){this.settle-=dt;if(this.settle<=0)this.newPlate()}else{const c=this.cur;if(!c.dropping){c.x+=c.dir*c.speed*dt;const min=-c.w*.12,max=this.W-c.w*.88;if(c.x<min){c.x=min;c.dir=1}if(c.x>max){c.x=max;c.dir=-1}}else{c.vy+=1100*dt;c.y+=c.vy*dt;if(c.y>=this.yOf(this.stack.length))this.land(sh)}}
      const want=Math.min(0,this.yOf(this.stack.length)-this.H*.44);this.camY+=(want-this.camY)*Math.min(1,dt*6);
    },
    onPointer(x, y, sh) { this.drop(sh); },
    onKey(e, sh) {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') { this.drop(sh); return true; }
      return false;
    },

    total() { return this.bill.reduce((s, b) => s + b.price, 0); },

    hud(sh) {
      return [
        { key: 'hud.score', value: sh.score },
        { key: 'hud.plates', value: this.bill ? this.bill.length : 0 },
        { key: 'hud.bill', value: S.fmtPrice(this.bill ? this.total() : 0) },
      ];
    },

    /** 右侧“当前账单”面板（DOM，文字走 i18n） */
    renderBill() {
      const list = document.getElementById('bill-list');
      const totalEl = document.getElementById('bill-total');
      if (!list) return;
      if (!this.bill.length) {
        list.innerHTML = '<li class="bill-empty" data-i18n="checkout.billEmpty"></li>';
      } else {
        list.innerHTML = D.PLATES.map((p) => {
          const n = this.bill.filter((b) => b.plate === p.id).length;
          if (!n) return '';
          return `<li><span><i style="background:${S.plateColor(p.id)}"></i>
            <span data-i18n="checkout.billLine" data-i18n-vars='${S.vars({ plate: '@' + p.nameKey, n, price: S.fmtPrice(p.price) })}'></span></span>
            <span>${S.fmtPrice(n * p.price)}</span></li>`;
        }).join('');
      }
      totalEl.textContent = S.fmtPrice(this.total());
      I.apply(list);
    },

    drawPlate(c,sh,x,y,w,plate,glow){const col=sh.plateColor(plate);c.save();c.translate(x+w/2,y);const ry=this.ph*.65;const ellipse=(rx,yy,cy)=>{c.beginPath();c.ellipse(0,cy,rx,yy,0,0,Math.PI*2)};c.fillStyle='#35241425';ellipse(w/2+3,ry,11);c.fill();let edge=c.createLinearGradient(0,0,0,15);edge.addColorStop(0,col);edge.addColorStop(.5,col);edge.addColorStop(1,'#46352d');c.fillStyle=edge;ellipse(w/2,ry,6);c.fill();c.fillStyle=col;ellipse(w/2,ry,0);c.fill();let glaze=c.createLinearGradient(-w/2,-ry,w/2,ry);glaze.addColorStop(0,'#ffffff80');glaze.addColorStop(.35,'#ffffff05');glaze.addColorStop(.8,'#00000025');glaze.addColorStop(1,'#ffffff40');c.fillStyle=glaze;ellipse(w/2,ry,0);c.fill();c.strokeStyle=plate==='black'?'#cab787':'#fff9dfb0';c.lineWidth=2;ellipse(w/2-6,ry*.8,-1);c.stroke();c.fillStyle='#00000014';ellipse(w*.32,ry*.55,0);c.fill();c.strokeStyle='#ffffff66';c.lineWidth=1;ellipse(w*.32,ry*.55,0);c.stroke();c.fillStyle=plate==='black'?'#ead8a2':plate==='white'?'#d71938':'#fff8e9';c.font='bold 10px Arial';c.textAlign='center';c.fillText('スシロー',0,3);if(glow){c.strokeStyle='#ffd14e';c.lineWidth=3;ellipse(w/2+3,ry+3,0);c.stroke()}c.restore()},
    draw(c,sh){const {W,H}=this;if(!this.stack)return;let bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#fffdf7');bg.addColorStop(1,'#ecd7b8');c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='#b7916120';for(let x=22;x<W;x+=48){c.beginPath();c.moveTo(x,44);c.lineTo(x,H);c.stroke()}const pw=W/D.PLATES.length;D.PLATES.forEach((p,i)=>{sh.roundRect(i*pw+4,8,pw-8,26,13,sh.plateColor(p.id),sh.color('--soy'),1);sh.text(S.fmtPrice(p.price),i*pw+pw/2,21,{size:12,weight:900,color:p.id==='black'?'#fff':sh.color('--ink')})});
      c.save();c.translate(0,-this.camY);c.fillStyle='#c9a273';c.fillRect(0,this.baseY+12,W,H+this.camY-this.baseY);const base=this.stack[0];sh.roundRect(base.x-18,this.baseY,base.w+36,16,8,'#785037');
      c.save();c.translate(W/2,this.baseY);const a=this.over?this.tilt+this.fallDir*Math.pow(this.overT,1.6)*.7:this.tilt+Math.sin(this.clock*2.6)*Math.min(.022,this.bill.length*.0015);c.rotate(a);c.translate(-W/2,-this.baseY);for(let i=1;i<this.stack.length;i++){const p=this.stack[i],scatter=this.over?Math.max(0,this.overT-.65):0;c.save();c.translate(p.x+p.w/2+this.fallDir*scatter*scatter*i*12,this.yOf(i)+scatter*scatter*95);c.rotate(scatter*Math.sin(i*2.1)*.5);this.drawPlate(c,sh,-p.w/2,0,p.w,p.plate,i===this.stack.length-1?this.glow:0);c.restore()}c.restore();if(this.cur){const p=this.cur;this.drawPlate(c,sh,p.x,p.y,p.w,p.plate);if(!p.dropping){const top=this.stack[this.stack.length-1];c.setLineDash([4,6]);c.strokeStyle='#d7193835';c.beginPath();c.moveTo(top.x+top.w/2,p.y+20);c.lineTo(top.x+top.w/2,this.yOf(this.stack.length-1)-14);c.stroke();c.setLineDash([])}}c.restore();if(this.over)sh.text(sh.t('checkout.fell'),W/2,H*.3,{size:24,weight:900,color:sh.color('--brand-red'),stroke:'#fff',maxWidth:W-20});else if(this.risk>.72)sh.text(sh.t('checkout.warning'),W/2,65,{size:16,weight:900,color:sh.color('--brand-red'),stroke:'#fff',maxWidth:W-20})
    },

    /** 结账小测验：三个金额选项，选对额外奖励积分 */
    afterEnd() {
      const total = this.total();
      const plates = this.bill.length;
      if (!plates) return Promise.resolve({ msgKey: 'checkout.summaryNone' });
      const prices = D.PLATES.map((p) => p.price);
      const opts = new Set([total]);
      let guard = 0;
      while (opts.size < 3 && guard++ < 50) {
        const d = S.pick(prices) * (Math.random() < 0.5 ? 1 : 2);
        const v = Math.random() < 0.5 ? total + d : total - d;
        if (v > 0) opts.add(v);
      }
      while (opts.size < 3) opts.add(total + opts.size * 5);
      const options = Array.from(opts).sort(() => Math.random() - 0.5);

      return new Promise((resolve) => {
        let answered = null;
        const m = S.Modal.open({
          titleKey: 'quiz.title',
          closable: false,
          html: `<p data-i18n="quiz.q" data-i18n-vars='${S.vars({ n: plates })}'></p>
            <div class="quiz-options">${options.map((v) =>
              `<button type="button" class="btn btn-ghost" data-v="${v}">${S.fmtPrice(v)}</button>`).join('')}</div>
            <p id="quiz-feedback" aria-live="polite" style="margin-top:12px;font-weight:800"></p>`,
          actions: [{ key: 'quiz.continue', onClick: (close) => close() }],
          onClose: () => {
            const ok = answered === total;
            resolve(ok
              ? { bonusPoints: C.quizBonusPoints, msgKey: 'checkout.summaryOk', msgVars: { n: plates, total: S.fmtPrice(total), b: C.quizBonusPoints, p: this.perfects } }
              : { msgKey: 'checkout.summaryNo', msgVars: { n: plates, total: S.fmtPrice(total), p: this.perfects } });
          },
        });
        const cont = m.el.querySelector('.modal-actions .btn');
        cont.disabled = true;
        m.el.querySelector('.quiz-options .btn').focus();
        m.el.querySelectorAll('.quiz-options .btn').forEach((b) => b.addEventListener('click', () => {
          if (answered !== null) return;
          answered = Number(b.dataset.v);
          m.el.querySelectorAll('.quiz-options .btn').forEach((x) => {
            x.disabled = true;
            if (Number(x.dataset.v) === total) x.classList.add('is-correct');
            else if (x === b) x.classList.add('is-wrong');
          });
          const fb = m.el.querySelector('#quiz-feedback');
          const ok = answered === total;
          fb.setAttribute('data-i18n', ok ? 'quiz.right' : 'quiz.wrong');
          fb.setAttribute('data-i18n-vars', JSON.stringify({ b: C.quizBonusPoints, total: S.fmtPrice(total) }));
          I.apply(fb.parentNode);
          S.Sound.play(ok ? 'perfect' : 'bad');
          cont.disabled = false;
          cont.focus();
        }));
      });
    },
  };

  window.SushiGames = window.SushiGames || {};
  window.SushiGames.checkout = game;
})();

