/* 壽司郎等候俱樂部 — 互動示範
   原版小遊戲以 iframe 原樣嵌入，玩法不改动；外層負責等位、積分、圖鑑與雙語。*/

const KEY = 'sushiro_waitclub_v1';
const HKD = n => n.toLocaleString('en-US');
const LANG_KEY = 'sushiro_club_lang';

/* ============================================================
   i18n — 繁中 / 英文
   ============================================================ */
const I18N = {
  zh: {
    'brand.sub':'等候俱樂部 · Waiting Club',
    'hero.kicker':"DON'T JUST WAIT. PLAY SUSHI.",
    'hero.title':'等待，也是一場<br>好玩的壽司之旅。',
    'home.playTitle':'等多少，玩多少','home.playSub':'一局遊戲，一點積分，一場期待',
    'home.allGames':'全部遊戲 ›','home.myCoins':'我的 Sushi Coins','home.viewLog':'查看紀錄 ›',
    'home.recent':'最近活動','home.disclaimer':'本頁為互動示範 · 排隊與叫號為模擬數據，並非真實門市系統',
    'home.noTicket':'尚未取號 · 先取號，等候就有意義','home.takeNow':'立即取號',
    'home.noLog':'還沒有遊戲紀錄','home.noLogSub':'玩一局就開始累積 Sushi Coins',
    'home.playGame':'去玩遊戲 ›','home.queueDetail':'排隊詳情',
    'tab.home':'首頁','tab.queue':'排隊','tab.games':'遊戲','tab.board':'排行','tab.me':'我的',
    'queue.title':'排隊取號','queue.sub':'取號後可以先去逛逛，快到號時我們會提醒你。',
    'queue.store':'選擇分店','queue.party':'用餐人數','queue.take':'取號 · 開始等候',
    'queue.hint':'示範取號不會佔用真實門市名額','queue.live':'等候中','queue.bell':'提醒',
    'queue.ahead':'前方組數','queue.minutes':'預計分鐘','queue.partyN':'用餐人數',
    'queue.called':'目前叫號','queue.progress':'等待進度','queue.alertSet':'叫號提醒 · 剩幾組通知我',
    'queue.goGames':'等候期間去玩遊戲','queue.cancel':'取消排隊','queue.simHint':'模擬數據每 9 秒推進一組，示範用',
    'games.title':'遊戲中心','games.sub':'等待時光不空白 · 每一局都能賺 Sushi Coins',
    'games.disclaimer':'以下為同事已完成的原版小遊戲，玩法完整保留，計分依原遊戲規則',
    'game.back':'遊戲中心','game.claim':'完成 · 領取 Sushi Coins ›',
    'game.claimHint':'玩完原版遊戲後，返回領取獎勵與圖鑑收藏','game.best':'最佳',
    'game.claimLocked':'🔒 玩完一局才能領取','game.claimLockedHint':'完成一局遊戲後，按鈕會自動解鎖','game.claimReady':'本局完成！可以領取獎勵與圖鑑收藏',
    'game.original':'原始遊戲','game.playNow':'開始遊戲',
    'board.title':'排行榜','board.sub':'今日誰最會「等」？','board.today':'今日積分','board.score':'遊戲成績',
    'board.disclaimer':'排行榜玩家為模擬數據，展示用','board.me':'（我）',
    'me.achievements':'成就勳章','me.dex':'壽司圖鑑','me.records':'遊戲紀錄','me.reset':'重置示範資料',
    'me.member':'會員編號 SHK-8821','me.coins':'Sushi Coins','me.plays':'遊戲局數','me.collected':'圖鑑收集',
    'me.dexGot':'已收集壽司','me.dexHint':'玩遊戲、等位、到店打卡，都可以解鎖新壽司',
    'me.recentUnlock':'最近解鎖','me.noDex':'尚未開始收集','me.noDexSub':'到遊戲中心玩一局，第一盤壽司就到手',
    'me.noLog':'尚無紀錄','me.noLogSub':'去遊戲中心玩一局吧',
    'plate.red':'赤盤','plate.silver':'銀盤','plate.gold':'金盤','plate.black':'黑盤',
    'cat.握壽司':'握壽司','cat.卷物':'卷物','cat.刺身':'刺身','cat.軍艦':'軍艦','cat.熟食':'熟食','cat.甜品':'甜品',
    'badge.first':'初出茅蘆','badge.five':'玩五次','badge.rich':'萬 coin 戶','badge.dex':'圖鑑達人',
    'badge.dexall':'圖鑑大師','badge.waiter':'等候戰士','badge.plate_red':'赤盤達人','badge.plate_silver':'銀盤達人',
    'badge.plate_gold':'金盤達人','badge.plate_black':'黑盤達人',
    'rank.1':'壽司見習生','rank.2':'資深筷子手','rank.3':'芥末達人','rank.4':'板前學徒','rank.5':'壽司大師','rank.6':'迴轉傳奇',
    'src.game':'玩「{x}」獲得','src.wait':'{x} · 等位時加碼','src.checkin':'{x} · 到店打卡限定',
    'src.legacy':'先前收集','src.default':'收藏',
    'trace.title':'解鎖足跡','trace.wait':'{x} · 等位時前方還有 {n} 組','trace.checkin':'{x} · 籌號 {t} 到店打卡',
    'dex.locked':'尚未解鎖','dex.lockedDesc':'{p} · 約 HK${v}<br>{c}<br><br>玩遊戲、等位或到店打卡，有機會解鎖這款壽司。',
    'dex.close':'收起','dex.unknown':'未解鎖','filter.all':'全部',
    'unlock.title':'新收藏解鎖！','unlock.new':'NEW COLLECTION',
    'unlock.got':'已加入你的壽司圖鑑','unlock.cta':'繼續探險 ›',
    'unlock.game':'玩「{x}」獲得','unlock.wait':'{x} · 等位時解鎖','unlock.checkin':'{x} · 到店打卡限定',
    'unlock.multi':'等位加碼','toast.remind5':'溫馨提示：前方只剩 5 組，準備出發啦',
    'toast.callAlert':'叫號提醒：前方只剩 {n} 組','toast.alertSet':'已設定：前方剩 {n} 組時提醒',
    'toast.cancelled':'已取消排隊','toast.reset':'示範資料已重置',
    'modal.callTitle':'就快輪到您','modal.callDesc':'前方只剩 5 組，遊戲將在叫號時自動暫停。',
    'modal.callOk':'我知道，繼續玩','modal.callNote':'貼心提醒 · 叫號時會自動暫停遊戲',
    'modal.yourTurn':'輪到您了！','modal.checkin':'打卡解鎖黑盤限定：','modal.checkinDone':'你的圖鑑已全集齊，太厲害了！',
    'modal.checkinNote':'到店打卡 · 這是模擬叫號示範','modal.takeOk':'開始等候','modal.takeNote':'模擬取號 · 別忘了開叫號提醒',
    'modal.takeTitle':'取號成功','modal.cancelTitle':'取消排隊？','modal.cancelDesc':'取消後籌號會失效，遊戲積分會保留。',
    'modal.cancelOk':'確定取消','modal.cancelNo':'繼續等候','modal.resetTitle':'重置示範資料？',
    'modal.resetDesc':'所有積分、紀錄、圖鑑與排隊狀態將清空。','modal.resetOk':'確定重置','modal.cancel':'取消',
  },
  en: {
    'brand.sub':'Waiting Club · SUSHIRO HK',
    'hero.kicker':"DON'T JUST WAIT. PLAY SUSHI.",
    'hero.title':'Waiting can be<br>a tasty little journey.',
    'home.playTitle':'Wait more, play more','home.playSub':'One game, one reward, one more reason to smile',
    'home.allGames':'All games ›','home.myCoins':'My Sushi Coins','home.viewLog':'View history ›',
    'home.recent':'Recent activity','home.disclaimer':'Interactive demo · Queue & calling are simulated, not a real store system',
    'home.noTicket':'No ticket yet · Take one to make the wait worthwhile','home.takeNow':'Take a ticket',
    'home.noLog':'No game history yet','home.noLogSub':'Play a game to start earning Sushi Coins',
    'home.playGame':'Play a game ›','home.queueDetail':'Queue details',
    'tab.home':'Home','tab.queue':'Queue','tab.games':'Games','tab.board':'Ranks','tab.me':'Me',
    'queue.title':'Take a ticket','queue.sub':'Grab a ticket and look around — we will alert you when it is nearly your turn.',
    'queue.store':'Choose branch','queue.party':'Party size','queue.take':'Take ticket · Start waiting',
    'queue.hint':'Demo tickets do not occupy real store seats','queue.live':'Waiting','queue.bell':'Alert',
    'queue.ahead':'Groups ahead','queue.minutes':'Est. minutes','queue.partyN':'Party size',
    'queue.called':'Now calling','queue.progress':'Wait progress','queue.alertSet':'Call alert · notify me when',
    'queue.goGames':'Play while you wait','queue.cancel':'Cancel ticket','queue.simHint':'Simulated data advances one group every 9 seconds',
    'games.title':'Game Center','games.sub':'No dull moments while waiting · Every game earns Sushi Coins',
    'games.disclaimer':'Original mini-games by the team — gameplay fully preserved, scoring per each game',
    'game.back':'Game Center','game.claim':'Done · Claim Sushi Coins ›',
    'game.claimHint':'Finish the original game, then come back to claim rewards & collection','game.best':'Best',
    'game.claimLocked':'🔒 Finish a round to claim','game.claimLockedHint':'The button unlocks automatically after you finish one round','game.claimReady':'Round finished! Claim your rewards & collection',
    'game.original':'Original game','game.playNow':'Start game',
    'board.title':'Leaderboard','board.sub':'Who waits the best today?','board.today':'Today’s coins','board.score':'Game scores',
    'board.disclaimer':'Leaderboard players are simulated for display','board.me':' (me)',
    'me.achievements':'Achievements','me.dex':'Sushi Collection','me.records':'Game history','me.reset':'Reset demo data',
    'me.member':'Member No. SHK-8821','me.coins':'Sushi Coins','me.plays':'Games played','me.collected':'Collected',
    'me.dexGot':'Sushi collected','me.dexHint':'Play games, wait, or check in at the store to unlock new sushi',
    'me.recentUnlock':'Recently unlocked','me.noDex':'Nothing collected yet','me.noDexSub':'Play a game and your first plate is yours',
    'me.noLog':'No records yet','me.noLogSub':'Head to the Game Center',
    'plate.red':'Red plate','plate.silver':'Silver plate','plate.gold':'Gold plate','plate.black':'Black plate',
    'cat.握壽司':'Nigiri','cat.卷物':'Maki roll','cat.刺身':'Sashimi','cat.軍艦':'Gunkan','cat.熟食':'Cooked','cat.甜品':'Dessert',
    'badge.first':'First Bite','badge.five':'Five Plays','badge.rich':'Coin Tycoon','badge.dex':'Collector',
    'badge.dexall':'Master Collector','badge.waiter':'Wait Warrior','badge.plate_red':'Red Plate Pro','badge.plate_silver':'Silver Plate Pro',
    'badge.plate_gold':'Gold Plate Pro','badge.plate_black':'Black Plate Pro',
    'rank.1':'Sushi Rookie','rank.2':'Chopstick Pro','rank.3':'Wasabi Master','rank.4':'Apprentice Chef','rank.5':'Sushi Master','rank.6':'Conveyor Legend',
    'src.game':'Unlocked by playing "{x}"','src.wait':'{x} · bonus while waiting','src.checkin':'{x} · store check-in exclusive',
    'src.legacy':'Previously collected','src.default':'Collected',
    'trace.title':'Unlock trace','trace.wait':'{x} · {n} groups ahead while waiting','trace.checkin':'{x} · checked in with ticket {t}',
    'dex.locked':'Locked','dex.lockedDesc':'{p} · approx. HK${v}<br>{c}<br><br>Play games, wait, or check in to unlock this sushi.',
    'dex.close':'Close','dex.unknown':'Locked','filter.all':'All',
    'unlock.title':'New Collection!','unlock.new':'NEW COLLECTION',
    'unlock.got':'Added to your sushi collection','unlock.cta':'Keep exploring ›',
    'unlock.game':'Unlocked by playing "{x}"','unlock.wait':'{x} · unlocked while waiting','unlock.checkin':'{x} · store check-in exclusive',
    'unlock.multi':'Wait bonus','toast.remind5':'Heads up: only 5 groups left, get ready!',
    'toast.callAlert':'Call alert: only {n} groups left','toast.alertSet':'Set: alert when {n} groups remain',
    'toast.cancelled':'Ticket cancelled','toast.reset':'Demo data reset',
    'modal.callTitle':'Almost your turn','modal.callDesc':'Only 5 groups left — games will pause when you are called.',
    'modal.callOk':'Got it, keep playing','modal.callNote':'Friendly reminder · games pause when you are called',
    'modal.yourTurn':'Your turn!','modal.checkin':'Check-in unlocked black-plate exclusive: ','modal.checkinDone':'Your collection is complete. Amazing!',
    'modal.checkinNote':'Store check-in · simulated call demonstration','modal.takeOk':'Start waiting','modal.takeNote':'Simulated ticket · turn on call alerts',
    'modal.takeTitle':'Ticket issued','modal.cancelTitle':'Cancel ticket?','modal.cancelDesc':'Your ticket will be void, but game points stay.',
    'modal.cancelOk':'Yes, cancel','modal.cancelNo':'Keep waiting','modal.resetTitle':'Reset demo data?',
    'modal.resetDesc':'All points, history, collection and queue state will be cleared.','modal.resetOk':'Reset','modal.cancel':'Cancel',
  },
};

let lang = loadLang();
function loadLang(){ try{ const l=localStorage.getItem(LANG_KEY); return (l==='en'||l==='zh')?l:'zh'; }catch(e){ return 'zh'; } }
function saveLang(){ try{ localStorage.setItem(LANG_KEY, lang); }catch(e){} }
function t(k, vars){
  let s = (I18N[lang] && I18N[lang][k]) || (I18N.zh[k]) || k;
  if(vars) Object.keys(vars).forEach(v=>{ s = s.split('{'+v+'}').join(vars[v]); });
  return s;
}
function toggleLang(){ lang = lang==='zh'?'en':'zh'; saveLang(); applyStaticI18n(); render(); toast(lang==='zh'?'已切換為繁體中文':'Switched to English'); }
function applyStaticI18n(){
  document.documentElement.lang = lang==='zh'?'zh-Hant':'en';
  document.getElementById('langLabel').textContent = lang==='zh'?'繁':'EN';
  document.querySelectorAll('[data-i18n]').forEach(el=>{ el.innerHTML = t(el.getAttribute('data-i18n')); });
  if(typeof setClaimReady==='function') setClaimReady(claimReady);
}

/* ============================================================
   數據
   ============================================================ */
/* 每次更新網站時改一下 BUILD，遊戲頁就不會用到瀏覽器裡的舊版 */
const BUILD='20261216d';
/* 原版遊戲：iframe 原樣載入，玩法不改动 */
const GAMES = [
  {coverClass:'atlas-sushi-hop', id:'sushi-hop', name:'壽司跳一跳', en:'Sushi Plate Hop', desc:'按住蓄力，鬆手跳到下一個餐盤。', enDesc:'Hold to charge and release to hop to the next plate.', icon:'跳', c1:'#D98C3F', c2:'#A96528', tag:'時機/Timing', drop:['握壽司'], base:150, src:'games/sushi-hop/index.html', img:'assets/game-covers/q-collection.webp'},
  {id:'catchplate',name:'郎了個郎', en:'Sushi Match', desc:'點壽司收進托盤，三盤同款就消除。', enDesc:'Click sushi into your tray — match three to clear.', icon:'盤', c1:'#2E7D5B', c2:'#1E5E42', tag:'三消/Match', drop:['握壽司','卷物'], base:160, src:'games/hcx-sushiro/index.html', img:'assets/game-covers/lang-match-v2.webp'},
  {id:'merge',  name:'合成大壽司', en:'Sushi Merge', desc:'讓兩個相同的角色碰在一起，合成更大的壽司。', enDesc:'Drop matching characters together to merge them into a larger sushi.', icon:'合', c1:'#D98C3F', c2:'#A96528', tag:'合成/Merge', dropPlate:['gold','black'], base:160, src:'games/merge/index.html', img:'assets/game-covers/merge-explained.webp'},
  {coverClass:'atlas-master', id:'master', name:'樓下壽司店', en:'Downstairs Sushi Shop', desc:'捏一貫好壽司，招待今天的客人。', enDesc:'Make great sushi and serve today’s guests.', icon:'店', c1:'#B81D23', c2:'#8E1519', tag:'經營/Manage', drop:['熟食','甜品'], base:150, src:'games/sushi-master/index.html', img:'assets/game-covers/q-collection.webp'},
  {coverClass:'atlas-catch', id:'catch',  name:'壽司大捕撈', en:'Sushi Catch', desc:'落筷夾對壽司，小心炸彈扣時間。', enDesc:'Catch the right sushi, avoid bombs that cost time.', icon:'撈', c1:'#E9A23B', c2:'#C97A1E', tag:'反應/Reflex', drop:['刺身'], base:150, src:'games/wasabi/catch.html', img:'assets/game-covers/q-collection.webp'},
  {coverClass:'atlas-kitchen', id:'kitchen',name:'胡鬧壽司', en:'Sushi Kitchen Chaos', desc:'當個板前，按訂單捏出壽司。', enDesc:'Be the chef — make sushi to fulfil orders.', icon:'廚', c1:'#7C6BB0', c2:'#58498A', tag:'經營/Chef', drop:['熟食','甜品'], base:140, src:'games/sushiro-play/kitchen.html', img:'assets/game-covers/q-collection.webp'},
  {coverClass:'atlas-wasabi', id:'wasabi', name:'芥末剛剛好', en:'Wasabi Perfect', desc:'指針入綠點就擠，考你時機。', enDesc:'Hit the button when the needle enters the green zone.', icon:'芥', c1:'#7FB069', c2:'#4E7C3A', tag:'時機/Timing', drop:['軍艦'], base:120, src:'games/wasabi/index.html', img:'assets/game-covers/q-collection.webp'},
  {coverClass:'atlas-carousel', id:'carousel',name:'迴轉抓壽司', en:'Carousel Catch', desc:'看準顧客想吃的，從輸送帶抓對那盤。', enDesc:'Grab the plate customers want off the conveyor belt.', icon:'迴', c1:'#4A90A4', c2:'#2E6B7C', tag:'反應/Reflex', drop:['握壽司'], base:150, src:'games/sushiro-play/catch.html', img:'assets/game-covers/q-collection.webp'},
  {coverClass:'atlas-checkout', id:'checkout',name:'疊盤子結帳', en:'Plate Checkout', desc:'算對客人吃掉的盤子，準時結帳。', enDesc:'Count the plates and check out correctly.', icon:'帳', c1:'#3F8A6B', c2:'#276A4E', tag:'心算/Math', dropPlate:['gold','black'], base:140, src:'games/sushiro-play/checkout.html', img:'assets/game-covers/q-collection.webp'},
];

const PLATES = {
  red:   {name:'赤盤', en:'Red plate', price:12, color:'#D64545'},
  silver:{name:'銀盤', en:'Silver plate', price:16, color:'#AEB7C0'},
  gold:  {name:'金盤', en:'Gold plate', price:22, color:'#D9A441'},
  black: {name:'黑盤', en:'Black plate', price:32, color:'#2E2B2A'},
};
const SUSHI = [
  {id:'salmon', name:'三文魚', en:'Salmon', e:'鮭', plate:'red', cat:'握壽司', note:'壽司郎人氣之王，油脂豐腴，入口即化。', enNote:'The crowd favourite — rich, buttery and melts in your mouth.', img:'u4.jpg'},
  {id:'tamago', name:'玉子', en:'Tamago', e:'玉', plate:'red', cat:'握壽司', note:'甜味玉子燒，小朋友的最愛。', enNote:'Sweet rolled omelette, a favourite for little ones.', img:'u4.jpg'},
  {id:'kani',   name:'蟹棒', en:'Crab stick', e:'蟹', plate:'red', cat:'握壽司', note:'口感彈牙，抵食之選。', enNote:'Springy and great value.', img:'u4.jpg'},
  {id:'kappa',  name:'黃瓜卷', en:'Cucumber roll', e:'瓜', plate:'red', cat:'卷物', note:'清爽黃瓜卷，平衡口味的好拍檔。', enNote:'A refreshing roll to balance your meal.', img:'u2.jpg'},
  {id:'pudding',name:'焦糖布丁', en:'Caramel pudding', e:'布', plate:'red', cat:'甜品', note:'餐後甜品，焦糖香甜滑溜。', enNote:'Silky caramel dessert to finish.', img:'s3.jpg'},
  {id:'tuna',   name:'吞拿魚', en:'Tuna', e:'鮪', plate:'silver', cat:'握壽司', note:'魚味濃郁，經典不敗。', enNote:'Deep, rich fish flavour — a timeless classic.', img:'u3.jpg'},
  {id:'shrimp', name:'甜蝦', en:'Sweet shrimp', e:'蝦', plate:'silver', cat:'握壽司', note:'肉質軟腍，帶天然甘甜。', enNote:'Tender with a natural sweetness.', img:'u4.jpg'},
  {id:'saba',   name:'鯖魚', en:'Mackerel', e:'鯖', plate:'silver', cat:'握壽司', note:'油脂豐富，加點檸檬汁更鮮。', enNote:'Oily and rich — a squeeze of lemon lifts it.', img:'u3.jpg'},
  {id:'cali',   name:'加州卷', en:'California roll', e:'卷', plate:'silver', cat:'卷物', note:'蟹肉、牛油果與魚籽的經典組合。', enNote:'Classic crab, avocado and roe combination.', img:'u1.jpg'},
  {id:'sashimi',name:'三文魚刺身', en:'Salmon sashimi', e:'刺', plate:'silver', cat:'刺身', note:'厚切上碟，鮮味十足。', enNote:'Thick-cut and wonderfully fresh.', img:'s1.webp'},
  {id:'ikura',  name:'三文魚子', en:'Salmon roe', e:'卵', plate:'gold', cat:'軍艦', note:'一粒粒咬下去會爆汁。', enNote:'Each little egg bursts with flavour.', img:'s6.jpg'},
  {id:'negi',   name:'蔥吞拿魚', en:'Negitoro', e:'蔥', plate:'gold', cat:'軍艦', note:'蔥花與吞拿魚蓉拌勻，軍艦經典。', enNote:'Spring onion and minced tuna — a gunkan classic.', img:'s4.jpg'},
  {id:'ebi',    name:'炸蝦', en:'Tempura shrimp', e:'蝦', plate:'gold', cat:'熟食', note:'天婦羅外脆內嫩，熱食最美味。', enNote:'Crispy outside, tender inside — best served hot.', img:'u2.jpg'},
  {id:'unagi',  name:'蒲燒鰻', en:'Grilled eel', e:'鰻', plate:'gold', cat:'握壽司', note:'甜醬汁配鰻魚，元氣滿滿。', enNote:'Eel glazed with sweet sauce — full of energy.', img:'u4.jpg'},
  {id:'matcha', name:'抹茶雪糕', en:'Matcha ice cream', e:'茶', plate:'gold', cat:'甜品', note:'微苦回甘，完美作結。', enNote:'Slightly bitter, sweet finish — the perfect ending.', img:'s3.jpg'},
  {id:'uni',    name:'海膽', en:'Sea urchin', e:'膽', plate:'black', cat:'軍艦', note:'濃郁奶油感，黑盤限定。', enNote:'Rich and creamy — black plate exclusive.', img:'s6.jpg'},
  {id:'otoro',  name:'大吞拿魚', en:'Otoro tuna', e:'大', plate:'black', cat:'刺身', note:'腹肉油花極致，黑盤限定。', enNote:'The ultimate marbled belly cut — black plate exclusive.', img:'s5.jpg'},
  {id:'wagyu',  name:'和牛', en:'Wagyu beef', e:'牛', plate:'black', cat:'握壽司', note:'入口即溶，黑盤限定。', enNote:'Melts in your mouth — black plate exclusive.', img:'s4.jpg'},
  {id:'kanimiso',name:'蟹膏蟹肉', en:'Crab miso', e:'膏', plate:'black', cat:'軍艦', note:'雙重鮮味，黑盤限定。', enNote:'Double the umami — black plate exclusive.', img:'s6.jpg'},
  {id:'anago',  name:'星鰻', en:'Conger eel', e:'鰻', plate:'black', cat:'握壽司', note:'肉質幼滑，炭香四溢，黑盤限定。', enNote:'Silky texture, charcoal aroma — black plate exclusive.', img:'u4.jpg'},
];

const STORES = ['旺角店','尖沙咀店','銅鑼灣店','沙田店','屯門店','觀塘店'];
const STORES_EN = ['Mong Kok','Tsim Sha Tsui','Causeway Bay','Sha Tin','Tuen Mun','Kwun Tong'];
const FAKE_NAMES = [
  ['壽司達人K','SushiPro K',6,'🍣'],['既細又肥美','Small & Juicy',5,'🐟'],['Wasabi戰士','Wasabi Warrior',4,'🌿'],
  ['等左成個鐘','Waited An Hour',4,'⏳'],['MISO一點','Miso Point',3,'🍥'],['魚生控','Sashimi Lover',3,'🐠'],
  ['放筷吧','Drop Chopsticks',2,'🥢'],['醬油哥哥','Soy Bros',2,'🫙'],['迴轉之王','Conveyor King',1,'🔄'],
];

let S = load();
let timer = null, party = 2, boardType = 'coins', dexFilter = 'all', claimGameId = null;

function load(){
  try{
    const d = JSON.parse(localStorage.getItem(KEY));
    if(d && d.v===1){
      if(Array.isArray(d.dex)){ const o={}; d.dex.forEach(id=>{ if(typeof id==='string') o[id]={src:'legacy',t:Date.now()}; }); d.dex=o; }
      d.dex = d.dex || {};
      // 舊存檔一開始被送了 12,500 假積分：改成只算真正玩遊戲賺到的
      if(!d.realBest){ d.best={}; (d.log||[]).forEach(l=>{ l.score=null; }); d.realBest=true; }
      if(!d.noSeed){ d.coins = Object.values(d.earned||{}).reduce((a,b)=>a+(+b||0),0); d.noSeed=true; }
      return d;
    }
  }catch(e){}
  return {v:1, noSeed:true, realBest:true, coins:0, name:'我', queue:null, best:{}, plays:{}, log:[], earned:{}, dex:{}, dexLog:[], badge:[], taken:{}};
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function gname(g){ return lang==='en'?g.en:g.name; }
function gdesc(g){ return lang==='en'?g.enDesc:g.desc; }
function sname(s){ return lang==='en'?s.en:s.name; }
function snote(s){ return lang==='en'?s.enNote:s.note; }
function pname(p){ return t('plate.'+p); }
function catName(c){ return t('cat.'+c); }
function storeName(idx){ return lang==='en'?STORES_EN[idx]:STORES[idx]; }
function storeIndex(name){ const i=STORES.indexOf(name); return i>=0?i:0; }

/* ============================================================
   toast / modal
   ============================================================ */
let toastT;
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(()=>el.classList.remove('show'), 2400);
}
function modal(opt){
  const m = document.getElementById('modal'), c = document.getElementById('modalCard');
  if(opt.html){ c.innerHTML = opt.html; }
  else{
    c.innerHTML = `<div class="mi">${opt.icon||'🍣'}</div><h3>${opt.title}</h3><p>${opt.desc}</p>`+
      `<button class="mbtn" onclick="closeModal();${opt.onOk||''}">${opt.ok||t('dex.close')}</button>`+
      (opt.cancel?`<button class="mbtn sec" onclick="closeModal();${opt.onCancel||''}">${opt.cancel}</button>`:'')+
      (opt.note?`<div class="ming">${opt.note}</div>`:'');
  }
  m.classList.add('on');
}
function closeModal(){ document.getElementById('modal').classList.remove('on'); }

/* ============================================================
   nav
   ============================================================ */
function go(tab){
  closeGame();
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById('p-'+tab).classList.add('on');
  document.querySelectorAll('.tabbar button').forEach(b=>b.classList.toggle('on', b.dataset.tab===tab));
  document.getElementById('main').scrollTop = 0;
  render();
}

/* ============================================================
   coins & collection
   ============================================================ */
function todayKey(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
function todayEarned(){ return S.earned[todayKey()]||0; }
function pickDrop(gameId, filter){
  let pool = SUSHI.filter(s=>!S.dex[s.id]);
  if(filter && filter.plates) pool = pool.filter(s=>filter.plates.includes(s.plate));
  if(gameId){
    const g = GAMES.find(x=>x.id===gameId);
    if(g){
      if(g.drop) pool = pool.filter(s=>g.drop.includes(s.cat));
      if(g.dropPlate) pool = pool.filter(s=>g.dropPlate.includes(s.plate));
    }
  }
  if(!pool.length && filter && filter.plates) pool = SUSHI.filter(s=>!S.dex[s.id]);
  if(!pool.length) return null;
  return pool[Math.floor(Math.random()*pool.length)];
}
function unlockSushi(s, meta){
  if(!s || S.dex[s.id]) return null;
  S.dex[s.id] = Object.assign({t:Date.now()}, meta||{});
  S.dexLog = S.dexLog || [];
  S.dexLog.unshift({id:s.id, t:Date.now(), meta:meta||{}});
  if(S.dexLog.length>40) S.dexLog.length=40;
  return s;
}
function award(gameId, baseScore, realScore){
  const g = GAMES.find(x=>x.id===gameId);
  const roundId = gameId+'_'+Date.now()+'_'+Math.floor(Math.random()*1e5);
  if(S.taken[roundId]) return {coins:0,dup:true};
  S.taken[roundId]=1;
  const coins = Math.max(10, Math.round(baseScore*0.2));
  S.coins += coins;
  S.earned[todayKey()] = todayEarned()+coins;
  S.log.unshift({g:gameId, score:(typeof realScore==='number'?realScore:null), coins, t:Date.now()});
  if(S.log.length>30) S.log.length=30;
  const prev = S.best[gameId]||0;
  const isBest = typeof realScore==='number' && realScore>prev;
  if(isBest) S.best[gameId]=realScore;
  S.plays[gameId]=(S.plays[gameId]||0)+1;
  const drop = pickDrop(gameId);
  const got1 = unlockSushi(drop, {src:'game', from:gname(g), gameId});
  let got2 = null;
  if(S.queue){
    const bonus = pickDrop(null, {plates:['gold','black']}) || pickDrop(null);
    got2 = unlockSushi(bonus, {src:'wait', from:gname(g), store:S.queue.store, ahead:S.queue.ahead});
  }
  checkBadges();
  save();
  return {coins, isBest, drop:got1, bonus:got2};
}
function checkBadges(){
  const total = Object.values(S.plays).reduce((a,b)=>a+b,0);
  const dexCount = Object.keys(S.dex).length;
  if(total>=1 && !S.badge.includes('first')) S.badge.push('first');
  if(total>=5 && !S.badge.includes('five')) S.badge.push('five');
  if(S.coins>=15000 && !S.badge.includes('rich')) S.badge.push('rich');
  if(dexCount>=6 && !S.badge.includes('dex')) S.badge.push('dex');
  if(dexCount>=20 && !S.badge.includes('dexall')) S.badge.push('dexall');
  if(S.queue && !S.badge.includes('waiter')) S.badge.push('waiter');
  Object.keys(PLATES).forEach(p=>{
    const ids = SUSHI.filter(s=>s.plate===p).map(s=>s.id);
    if(ids.length && ids.every(id=>S.dex[id]) && !S.badge.includes('plate_'+p)) S.badge.push('plate_'+p);
  });
}

/* ============================================================
   queue
   ============================================================ */
function takeTicket(){
  const store = storeName(parseInt(document.getElementById('storeSel').value,10));
  const ahead = 6 + Math.floor(Math.random()*9);
  const no = 21 + Math.floor(Math.random()*6);
  const ticket = 'A'+(no*10+ahead);
  S.queue = {store, party, ticket, ahead, initialAhead:ahead, called:'A'+(no*10-1), alertAt:10, notified5:false, alerted:false, t:Date.now()};
  save();
  modal({icon:'🎫', title:t('modal.takeTitle'), desc:`${store} · ${party}<br>${lang==='en'?'Your ticket is':'你的籌號是'} <b style="color:var(--red);font-size:20px">${ticket}</b><br>${lang==='en'?'Groups ahead':'前方尚有'} ${ahead} · ${lang==='en'?'est.':'預計約'} ${ahead*3} ${lang==='en'?'min':'分鐘'}。`, ok:t('modal.takeOk'), onOk:'startTimer()', note:t('modal.takeNote')});
}
function startTimer(){
  if(timer) clearInterval(timer);
  timer = setInterval(()=>{
    if(!S.queue || S.queue.ahead<=0){ clearInterval(timer); timer=null; return; }
    S.queue.ahead--;
    const q=S.queue;
    const cur = parseInt(q.called.slice(1),10);
    if(!isNaN(cur)) q.called = 'A'+(cur+1);
    save();
    if(q.ahead<=5 && !q.notified5){
      q.notified5=true;
      toast(t('toast.remind5'));
      if(isGameOpen()) modal({icon:'🔔', title:t('modal.callTitle'), desc:t('modal.callDesc'), ok:t('modal.callOk'), note:t('modal.callNote')});
    }
    if(q.ahead<=q.alertAt && !q.alerted){
      q.alerted=true;
      toast('🔔 '+t('toast.callAlert',{n:q.ahead}));
    }
    if(q.ahead<=0){
      clearInterval(timer); timer=null;
      closeGameFrameOnly();
      const checkinDrop = pickDrop(null, {plates:['black']}) || pickDrop(null);
      const got = unlockSushi(checkinDrop, {src:'checkin', store:q.store, ticket:q.ticket});
      checkBadges(); save();
      const gotLine = got ? (t('modal.checkin')+`<b>${sname(got)}</b>！`) : t('modal.checkinDone');
      modal({icon:'🎉', title:t('modal.yourTurn'), desc:`${lang==='en'?'Please show ticket':'請到'} <b>${q.store}</b> ${lang==='en'?'to the staff':'向店員出示籌號'} <b style="color:var(--red)">${q.ticket}</b> ${lang==='en'?'to be seated':'入座'}。<br>${gotLine}`, ok:lang==='en'?'Done · Clear ticket':'完成 · 清除排隊', onOk:'clearQueue()', note:t('modal.checkinNote')});
    }
    render();
  }, 9000);
}
function setAlertAt(n){
  if(!S.queue) return;
  S.queue.alertAt=n; S.queue.alerted=false; save(); render();
  toast(t('toast.alertSet',{n}));
}
function cancelQueue(){ modal({icon:'🚪', title:t('modal.cancelTitle'), desc:t('modal.cancelDesc'), ok:t('modal.cancelOk'), cancel:t('modal.cancelNo'), onOk:'clearQueue()'}); }
function clearQueue(){ if(timer){clearInterval(timer);timer=null;} S.queue=null; save(); render(); toast(t('toast.cancelled')); }

/* ============================================================
   render
   ============================================================ */
function render(){
  document.getElementById('coinNum').textContent = HKD(S.coins);
  document.getElementById('homeCoins').textContent = HKD(S.coins);
  document.getElementById('homeToday').textContent = (lang==='en'?'Today +':'今日 +')+HKD(todayEarned());
  renderHome(); renderQueue(); renderGames(); renderBoard(); renderMe(); renderMiniQueue();
}
function renderHome(){
  const box = document.getElementById('homeTicket');
  if(S.queue){
    const q=S.queue, pct=Math.max(4,Math.round((1-q.ahead/q.initialAhead)*100));
    box.innerHTML = `<div class="ticket">
      <div class="ticket-h"><span class="live"><span class="live-dot"></span>${t('queue.live')} · ${q.store}</span><span class="bell ${q.alertAt?'':'off'}" onclick="go('queue')">🔔 ${t('queue.bell')} ${q.alertAt}</span></div>
      <div class="ticket-b">
        <div class="ticket-nums"><div class="tnum">${q.ticket}</div>
          <div class="tmeta"><div><b>${q.ahead}</b><span>${t('queue.ahead')}</span></div><div><b>${q.ahead*3}</b><span>${t('queue.minutes')}</span></div><div><b>${q.party}</b><span>${t('queue.partyN')}</span></div></div>
        </div>
        <div class="prog"><i style="width:${pct}%"></i></div>
        <div class="prog-lbl"><span>${lang==='en'?'Now calling':'已叫至'} ${q.called}</span><span>${t('queue.progress')} ${pct}%</span></div>
        <div class="ticket-f"><button onclick="go('games')">${t('home.playGame')}</button><button class="gray" onclick="go('queue')">${t('home.queueDetail')}</button></div>
      </div></div>`;
  } else {
    box.innerHTML = `<div class="empty"><div class="empty-ico">號</div><div class="empty-tx"><b>${lang==='en'?'No ticket yet':'還未取號'}</b><span>${t('home.noTicket')}</span></div><button class="btn-primary" onclick="go('queue')">${t('home.takeNow')}</button></div>`;
  }
  document.getElementById('homeGames').innerHTML = GAMES.slice(0,5).map(g=>
    `<button class="mini" onclick="openGame('${g.id}')"><div class="mini-cover ${g.coverClass||''}" style="background-image:url(${g.img})"><span class="gico" style="background:linear-gradient(135deg,${g.c1},${g.c2})">${g.icon}</span></div><div class="mini-b"><div class="gn">${splitName(gname(g)).base}</div><div class="gd">${splitName(gname(g)).tag?`<i>${splitName(gname(g)).tag}</i>`:''}${t('game.best')} ${S.best[g.id]||0}</div></div></button>`).join('');
  document.getElementById('homeLog').innerHTML = S.log.length? S.log.slice(0,4).map(logRow).join('') : `<div class="log-row"><div class="log-tx"><b>${t('home.noLog')}</b><span>${t('home.noLogSub')}</span></div></div>`;
}
/* 「壽司消消樂（Q版）」→ base 與 tag 分開顯示 */
function splitName(n){ const m=n.match(/^(.*?)\s*[（(](.+)[）)]\s*$/); return m?{base:m[1],tag:m[2]}:{base:n,tag:''}; }
function logRow(l){
  const g=GAMES.find(x=>x.id===(l.g==='stack'?'catchplate':l.g))||GAMES[0];
  const d=new Date(l.t);
  return `<div class="log-row"><div class="log-ico" style="color:${g.c2}">${g.icon}</div><div class="log-tx"><b>${gname(g)}${typeof l.score==='number'?` · ${l.score} ${lang==='en'?'pts':'分'}`:''}</b><span>${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}</span></div><div class="log-amt">+${l.coins}</div></div>`;
}
function renderQueue(){
  const take=document.getElementById('takeBox'), qbox=document.getElementById('queueBox');
  const sel=document.getElementById('storeSel');
  sel.innerHTML = STORES.map((s,i)=>`<option value="${i}">${storeName(i)}</option>`).join('');
  document.getElementById('partyPick').innerHTML=[1,2,3,4,5,6].map(n=>`<button class="${n===party?'on':''}" onclick="setParty(${n})">${n}</button>`).join('');
  if(S.queue){
    take.style.display='none'; qbox.style.display='block';
    const q=S.queue, pct=Math.max(4,Math.round((1-q.ahead/q.initialAhead)*100));
    qbox.innerHTML=`<div class="qcard">
      <div class="qstore">📍 ${q.store} · ${q.party} ${lang==='en'?'guests':'位'}</div>
      <div class="qticket">${q.ticket}</div>
      <div class="qgrid"><div><b>${q.ahead}</b><span>${t('queue.ahead')}</span></div><div><b>${q.ahead*3}</b><span>${t('queue.minutes')}</span></div><div><b>${q.called}</b><span>${t('queue.called')}</span></div></div>
      <div class="prog"><i style="width:${pct}%"></i></div>
      <div class="alert-set"><div class="t">🔔 ${t('queue.alertSet')}</div><div class="opts">${[25,15,10,5].map(n=>`<button class="${q.alertAt===n?'on':''}" onclick="setAlertAt(${n})">${n} ${lang==='en'?'groups':'組'}</button>`).join('')}</div></div>
      <button class="btn-primary full" onclick="go('games')">${t('queue.goGames')}</button>
      <button class="btn-ghost full" style="margin-top:8px" onclick="cancelQueue()">${t('queue.cancel')}</button>
      <div class="hint">${t('queue.simHint')}</div>
    </div>`;
  } else { take.style.display='block'; qbox.style.display='none'; }
}
function setParty(n){ party=n; renderQueue(); }
function renderGames(){
  document.getElementById('gameGrid').innerHTML=GAMES.map(g=>
    `<button class="gcard" onclick="openGame('${g.id}')">
      <div class="gcover" style="background:linear-gradient(135deg,${g.c1},${g.c2})"><div class="gcover-photo ${g.coverClass||''}" style="background-image:url(${g.img})" aria-hidden="true"></div><div class="gcover-shade"></div><span class="badge">${lang==='en'?g.tag.split('/')[1]||g.tag:g.tag.split('/')[0]}</span><span class="gc-icon">${g.icon}</span></div>
      <div class="ginfo"><b>${splitName(gname(g)).base}${splitName(gname(g)).tag?`<i class="gtag">${splitName(gname(g)).tag}</i>`:''}</b><span>${gdesc(g)}</span><div class="gbest">${t('game.best')} ${S.best[g.id]||0} · ${splitName(g.en).base}</div></div>
    </button>`).join('');
}
function renderBoard(){
  let list;
  if(boardType==='coins'){
    list=FAKE_NAMES.map((n,i)=>({name:lang==='en'?n[1]:n[0],lv:n[2],av:n[3],score:9800-i*870}));
    list.push({name:S.name+t('board.me'),lv:Math.min(6,Math.floor(todayEarned()/2000)+1),av:lang==='en'?'ME':'我',score:todayEarned(),me:true});
    list.sort((a,b)=>b.score-a.score);
  } else {
    const ids=Object.keys(S.best);
    list=FAKE_NAMES.slice(0,5).map((n,i)=>({name:lang==='en'?n[1]:n[0],lv:n[2],av:n[3],score:820-i*90}));
    if(ids.length){const b=Math.max(...ids.map(k=>S.best[k]));list.push({name:S.name+t('board.me'),lv:3,av:lang==='en'?'ME':'我',score:b,me:true});}
    list.sort((a,b)=>b.score-a.score);
  }
  document.getElementById('boardList').innerHTML=list.map((p,i)=>
    `<div class="rank ${p.me?'me':''}"><div class="no ${i<3?'top':''}">${i<3?['①','②','③'][i]:i+1}</div><div class="av" style="background:${i===0?'var(--gold)':i===1?'#9AA3AB':i===2?'#C08457':'var(--red)'}">${p.av}</div><div class="who"><b>${p.name}</b><span>${t('rank.'+p.lv)}</span></div><div class="sc">${HKD(p.score)}</div></div>`).join('');
}
function setBoard(v){
  boardType=v;
  document.querySelectorAll('#boardSeg button').forEach(b=>b.classList.toggle('on',b.dataset.board===v));
  renderBoard();
}
function renderMe(){
  const lv=Math.min(6,Math.floor(S.coins/3000)+1);
  const dexCount=Object.keys(S.dex).length;
  document.getElementById('profileCard').innerHTML=`<div class="pav">${S.name.slice(0,1)}</div><div><b>${S.name}</b><span>${t('rank.'+lv)} · ${t('me.member')}</span></div>`;
  document.getElementById('statRow').innerHTML=`<div class="stat"><b style="color:var(--gold)">${HKD(S.coins)}</b><span>${t('me.coins')}</span></div><div class="stat"><b>${Object.values(S.plays).reduce((a,b)=>a+b,0)}</b><span>${t('me.plays')}</span></div><div class="stat"><b>${dexCount}/${SUSHI.length}</b><span>${t('me.collected')}</span></div>`;
  const badges=[['first','初','初'],['five','五','五'],['rich','金','金'],['dex','圖','圖'],['dexall','全','全'],['waiter','候','候'],['plate_red','赤','赤'],['plate_silver','銀','銀'],['plate_gold','金','金'],['plate_black','黑','黑']];
  document.getElementById('badges').innerHTML=badges.map(b=>`<div class="badge ${S.badge.includes(b[0])?'':'lock'}"><div class="circle">${b[1]}</div><span>${t('badge.'+b[0])}</span></div>`).join('');

  const pct=Math.round(dexCount/SUSHI.length*100);
  let bars='';
  Object.keys(PLATES).forEach(p=>{
    const all=SUSHI.filter(s=>s.plate===p), got=all.filter(s=>S.dex[s.id]).length;
    const done=got===all.length;
    bars+=`<div class="dex-plate-row"><span class="plate-dot" style="background:${PLATES[p].color}"></span><span class="dpr-name">${pname(p).replace(' plate','').replace('盤','')}</span><div class="dpr-bar"><i style="width:${Math.round(got/all.length*100)}%;background:${PLATES[p].color}"></i></div><span class="dpr-num ${done?'done':''}">${got}/${all.length}${done?' ✓':''}</span></div>`;
  });
  document.getElementById('dexBook').innerHTML=`
    <div class="dex-book-top"><div><div class="db-num">${dexCount}<span>/${SUSHI.length}</span></div><div class="db-lbl">${t('me.dexGot')}</div></div><div class="db-ring" style="--pct:${pct}"><span>${pct}%</span></div></div>
    <div class="dex-prog"><i style="width:${pct}%"></i></div>
    <div class="dex-plates">${bars}</div>
    <div class="dex-hint">${t('me.dexHint')}</div>`;

  const filters=[['all',t('filter.all')],...Object.keys(PLATES).map(p=>[p,pname(p)])];
  document.getElementById('dexFilter').innerHTML=filters.map(([k,n])=>`<button class="${dexFilter===k?'on':''}" onclick="setDexFilter('${k}')">${n}</button>`).join('');

  const list = dexFilter==='all' ? SUSHI : SUSHI.filter(s=>s.plate===dexFilter);
  document.getElementById('dex').innerHTML=list.map(s=>{
    const got=S.dex[s.id], plate=PLATES[s.plate];
    return `<button class="dex-card ${got?'got':'locked'}" onclick="openDex('${s.id}')">
      <img class="dc-photo" src="assets/sushi/${s.img}" alt="" loading="lazy">
      <div class="dc-plate" style="border-color:${plate.color};color:${got?plate.color:'var(--sub)'}">${got?s.e:'?'}</div>
      ${got?'':'<div class="dc-lock">🔒</div>'}
      <div class="dc-info"><div class="dc-name">${got?sname(s):t('dex.unknown')}</div><div class="dc-meta" style="color:${plate.color}">${pname(s.plate)} · $${plate.price}</div></div>
    </button>`;
  }).join('');

  const recent=(S.dexLog||[])[0];
  document.getElementById('dexFoot').innerHTML=recent
    ? `<div class="dex-foot-t">${t('me.recentUnlock')}</div><div class="dex-foot-c">${sname(SUSHI.find(x=>x.id===recent.id)||SUSHI[0])} · ${srcLabel(recent.meta)}</div>`
    : `<div class="dex-foot-t">${t('me.noDex')}</div><div class="dex-foot-c">${t('me.noDexSub')}</div>`;

  document.getElementById('meLog').innerHTML=S.log.length?S.log.slice(0,8).map(logRow).join(''):`<div class="log-row"><div class="log-tx"><b>${t('me.noLog')}</b><span>${t('me.noLogSub')}</span></div></div>`;
}
function srcLabel(meta){
  if(!meta) return t('src.default');
  if(meta.src==='game') return t('src.game',{x:meta.from||''});
  if(meta.src==='wait') return t('src.wait',{x:meta.store||''});
  if(meta.src==='checkin') return t('src.checkin',{x:meta.store||''});
  if(meta.src==='legacy') return t('src.legacy');
  return t('src.default');
}
function setDexFilter(k){ dexFilter=k; renderMe(); }
function openDex(id){
  const s=SUSHI.find(x=>x.id===id), meta=S.dex[id], plate=PLATES[s.plate];
  if(!meta){
    modal({icon:'🔒', title:t('dex.locked'), desc:t('dex.lockedDesc',{p:pname(s.plate),v:plate.price,c:catName(s.cat)}), ok:t('dex.close')});
    return;
  }
  const dt=new Date(meta.t);
  const date=`${dt.getFullYear()}/${dt.getMonth()+1}/${dt.getDate()}`;
  let srcLine;
  if(meta.src==='wait') srcLine=t('trace.wait',{x:meta.store||'',n:meta.ahead||0});
  else if(meta.src==='checkin') srcLine=t('trace.checkin',{x:meta.store||'',t:meta.ticket||''});
  else if(meta.src==='game') srcLine=t('src.game',{x:meta.from||''});
  else srcLine=t('src.legacy');
  modal({html:`
    <div class="dex-detail">
      <div class="dd-photo-wrap"><img class="dd-photo" src="assets/sushi/${s.img}" alt=""><div class="dd-plate-tag" style="background:${plate.color}"><span>${pname(s.plate)} · HK$${plate.price}</span></div></div>
      <h3>${sname(s)}</h3>
      <div class="dd-sub">${pname(s.plate)} · HK$${plate.price} · ${catName(s.cat)}</div>
      <p class="dd-note">${snote(s)}</p>
      <div class="dd-trace"><div class="dd-trace-t">${t('trace.title')}</div><div>${srcLine}</div><div class="dd-date">${date}</div></div>
      <button class="mbtn" onclick="closeModal()">${t('dex.close')}</button>
    </div>`});
}
function renderMiniQueue(){
  const el=document.getElementById('miniQueue');
  if(!S.queue || !isGameOpen()){ el.style.display='none'; el.classList.remove('urgent'); return; }
  const q=S.queue;
  el.style.display='flex';
  el.classList.toggle('urgent', q.ahead<=5);
  el.innerHTML=`<div><span style="opacity:.8;font-size:10px">${q.store} · ${lang==='en'?'My ticket':'我的籌號'}</span><div class="mq-n">${q.ticket} <span style="font-size:12px;font-weight:600">${lang==='en'?'Groups ahead':'前方'} ${q.ahead}</span></div></div><span class="mq-alert">🔔 ${q.alertAt}</span>`;
}

/* ============================================================
   game framework — iframe 原樣載入
   ============================================================ */
function isGameOpen(){ return document.getElementById('gameOv').classList.contains('on'); }
function openGame(id){
  const g=GAMES.find(x=>x.id===id);
  claimGameId = id;
  document.getElementById('gTitle').textContent=gname(g);
  document.getElementById('gBest').textContent=t('game.best')+' '+(S.best[id]||0);
  document.getElementById('gameOv').classList.add('on');
  const frame=document.getElementById('gameFrame');
  // 同站遊戲加上版本號，網站更新後瀏覽器一定拿到最新版
  const src=/^https?:/i.test(g.src)?g.src:g.src+(g.src.includes('?')?'&':'?')+'v='+BUILD+'-'+Date.now();
  frame.innerHTML=`<iframe src="${src}" title="${gname(g)}" allow="autoplay; fullscreen" loading="eager"></iframe>`;
  document.getElementById('gameBody').style.display='none';
  document.getElementById('gClaim').style.display='block';
  setClaimReady(false); lastRoundScore=null;
  clearTimeout(claimFallbackTimer);
  // 外站遊戲（跨網域）無法回報結束，改為至少遊玩一段時間後解鎖
  if(/^https?:/i.test(g.src) && !g.src.startsWith(location.origin)){
    claimFallbackTimer=setTimeout(()=>{ if(claimGameId===id) setClaimReady(true); }, 60000);
  }
  renderMiniQueue();
}
/* 領取鎖：必須真的玩完一局（遊戲 iframe 發出 sushi:round-end）才可領取 */
let claimReady=false, claimFallbackTimer=null, lastRoundScore=null;
function setClaimReady(on){
  claimReady=!!on;
  const btn=document.querySelector('#gClaim .btn-primary'), hint=document.querySelector('#gClaim .g-claim-hint');
  if(!btn) return;
  btn.disabled=!claimReady;
  btn.style.opacity=claimReady?'':'.45';
  btn.style.cursor=claimReady?'':'not-allowed';
  btn.textContent=t(claimReady?'game.claim':'game.claimLocked');
  if(hint) hint.textContent=t(claimReady?'game.claimReady':'game.claimLockedHint');
}
window.addEventListener('message', e=>{
  const d=e.data;
  if(!d || d.type!=='sushi:round-end' || !isGameOpen()) return;
  const ifr=document.querySelector('#gameFrame iframe');
  if(!ifr || e.source!==ifr.contentWindow) return;
  if(typeof d.score==='number' && isFinite(d.score)) lastRoundScore=Math.max(lastRoundScore??0, Math.round(d.score));
  if(!claimReady){ setClaimReady(true); toast(t('game.claimReady')); }
});
function closeGameFrameOnly(){
  clearTimeout(claimFallbackTimer); claimReady=false;
  const frame=document.getElementById('gameFrame'); if(frame) frame.innerHTML='';
  document.getElementById('gameBody').style.display='none';
  document.getElementById('gClaim').style.display='none';
  document.getElementById('gameOv').classList.remove('on');
}
function closeGame(){
  if(!isGameOpen()) return;
  closeGameFrameOnly();
  render();
}
function claimGame(){
  if(!claimGameId || !claimReady) return;
  setClaimReady(false); clearTimeout(claimFallbackTimer);
  const g=GAMES.find(x=>x.id===claimGameId);
  const r=award(g.id, g.base, lastRoundScore); lastRoundScore=null;
  const frame=document.getElementById('gameFrame'); if(frame) frame.innerHTML='';
  document.getElementById('gClaim').style.display='none';
  // 結算頁
  const body=document.getElementById('gameBody');
  body.style.display='flex';
  body.innerHTML=`<div class="res"><div class="medal">🏆</div><h3>${lang==='en'?'Round complete':'本輪完結'}</h3>
    <div class="score-big">+${r.coins}</div>
    <div class="row"><span>${lang==='en'?'Reward note':'獎勵說明'}</span><b>${lang==='en'?'Played original game':'完成原版遊戲'}</b></div>
    <div class="row"><span>Sushi Coins</span><b>+${r.coins}</b></div>
    ${r.isBest?`<div style="color:var(--gold);font-size:13px;font-weight:800;margin-top:10px">★ ${lang==='en'?'New record!':'新紀錄！'}</div>`:''}
    <div class="btns"><button class="again" onclick="openGame('${g.id}')">${lang==='en'?'Play again':'再玩一次'}</button><button class="back" onclick="closeGame()">${lang==='en'?'Back':'返回'}</button></div></div>`;
  render();
  // 解鎖動畫
  const drops=[];
  if(r.drop) drops.push({s:r.drop, kind:'game', from:gname(g)});
  if(r.bonus) drops.push({s:r.bonus, kind:'wait', from:S.queue?S.queue.store:''});
  playUnlockQueue(drops);
}

/* ============================================================
   解鎖收藏動畫
   ============================================================ */
let unlockQueue=[], unlockBusy=false;
function playUnlockQueue(drops){
  unlockQueue = unlockQueue.concat(drops||[]);
  if(unlockBusy) return;
  unlockBusy=true;
  nextUnlock();
}
function nextUnlock(){
  if(!unlockQueue.length){ unlockBusy=false; return; }
  const item=unlockQueue.shift();
  showUnlock(item.s, item.kind, item.from, ()=>setTimeout(nextUnlock, 260));
}
function showUnlock(s, kind, from, done){
  const ov=document.getElementById('unlockOv'), card=document.getElementById('unlockCard');
  const plate=PLATES[s.plate];
  let srcLine;
  if(kind==='wait') srcLine=t('unlock.wait',{x:from||''});
  else srcLine=t('unlock.game',{x:from||'Sushi'});
  // 制造放射粒子
  let sparks='';
  for(let i=0;i<14;i++){
    const a=(i/14)*Math.PI*2, d=90+Math.random()*70;
    sparks+=`<span class="uc-spark" style="--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;background:${i%2?'#E0A526':'#B81D23'}"></span>`;
  }
  card.innerHTML=`<div class="uc-glow"></div><div class="uc-burst">${sparks}</div>
    <div class="uc-badge">${t('unlock.new')}</div>
    <img class="uc-photo" src="assets/sushi/${s.img}" alt="">
    <div class="uc-title">${sname(s)}</div>
    <div class="uc-sub">${pname(s.plate)} · HK$${plate.price}</div>
    <div class="uc-src">${srcLine}<br>${t('unlock.got')}</div>
    <button class="uc-btn" onclick="closeUnlock()">${t('unlock.cta')}</button>`;
  ov.classList.remove('on'); void ov.offsetWidth; ov.classList.add('on');
  card.classList.remove('exit');
  unlockDone=done;
  clearTimeout(unlockTimer);
  unlockTimer=setTimeout(closeUnlock, 3400); // 未点击也自动收起
}
let unlockDone=null;
let unlockTimer=null;
function closeUnlock(){
  const ov=document.getElementById('unlockOv'), card=document.getElementById('unlockCard');
  card.classList.add('exit');
  clearTimeout(unlockTimer);
  unlockTimer=setTimeout(()=>{
    ov.classList.remove('on');
    const d=unlockDone; unlockDone=null;
    if(d) d();
  }, 280);
}
/* ============================================================
   misc
   ============================================================ */
function resetDemo(){ modal({icon:'♻️',title:t('modal.resetTitle'),desc:t('modal.resetDesc'),ok:t('modal.resetOk'),cancel:t('modal.cancel'),onOk:'doReset()'}); }
function doReset(){ localStorage.removeItem(KEY); S=load(); party=2; if(timer){clearInterval(timer);timer=null;} render(); toast(t('toast.reset')); }
function tickClock(){ const d=new Date(); document.getElementById('clock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }

applyStaticI18n();
render(); tickClock(); setInterval(tickClock,30000);
if(S.queue && S.queue.ahead>0) startTimer();

/* 自動關閉解鎖層（若用戶不點）*/
document.getElementById('unlockOv').addEventListener('click', e=>{ if(e.target.id==='unlockOv') closeUnlock(); });
