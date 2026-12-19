(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clone=x=>JSON.parse(JSON.stringify(x));
const NPCS={momo:{name:'毛毛',species:'熊熊居民',emoji:'🐻',x:12,y:8,color:'#d99a68',personality:'熱情、善良、喜歡幫助別人',gifts:['apple','bread']},mimi:{name:'咪咪',species:'貓咪居民',emoji:'🐱',x:18,y:8,color:'#d28fc2',personality:'有點傲嬌、喜歡甜點',gifts:['flower','coffee']},anna:{name:'安娜',species:'人類居民',emoji:'👩',x:8,y:11,color:'#e8a6a0',personality:'喜歡旅行、細心、善於規劃',gifts:['flower','star_card']},kai:{name:'凱',species:'人類居民',emoji:'🧑',x:21,y:11,color:'#83a9d6',personality:'認真、熱愛料理、樂於分享',gifts:['coffee','bread']},toto:{name:'兔兔',species:'兔子居民',emoji:'🐰',x:12,y:15,color:'#e8d18a',personality:'害羞、喜歡花草',gifts:['apple','flower']}};
const ITEMS={apple:{name:'紅蘋果',emoji:'🍎',type:'food',price:20,hunger:15},bread:{name:'香香麵包',emoji:'🍞',type:'food',price:35,hunger:25},flower:{name:'小雛菊',emoji:'🌼',type:'gift',price:30},coffee:{name:'暖心咖啡',emoji:'☕',type:'food',price:50,hunger:10,energy:20},star_card:{name:'星星收藏卡',emoji:'🌟',type:'collectible',price:100}};
const NPC_EVENTS = {
  momo: {
    first_memory: {
      title: '毛毛的蘋果約定',
      story: '毛毛想起你第一次來找牠聊天的日子。牠拿出珍藏的蘋果，說：「以後只要你來，我就把最甜的那顆留給你！」',
      reward: { money: 50, exp: 20, item: 'apple' }
    },
    friend_memory: {
      title: '森林裡的野餐',
      story: '毛毛邀請你到森林公園野餐。牠準備了麵包和蘋果，還偷偷說，能和你一起度過悠閒的下午，是最近最開心的事。',
      reward: { money: 80, exp: 35, item: 'bread' }
    },
    best_friend_memory: {
      title: '最重要的朋友',
      story: '夕陽下，毛毛送給你一張手繪的小鎮地圖。牠說：「謝謝你讓這個小鎮變得更溫暖。這張地圖代表我們一起走過的每個地方！」',
      reward: { money: 150, exp: 60, item: 'star_card' }
    }
  },

  mimi: {
    first_memory: {
      title: '咪咪的小花束',
      story: '咪咪假裝只是剛好經過，卻悄悄把一束小花放在你手上。牠小聲說：「才不是特別準備給你的呢……只是覺得你可能會喜歡。」',
      reward: { money: 50, exp: 20, item: 'flower' }
    },
    friend_memory: {
      title: '咖啡廳的秘密',
      story: '咪咪帶你到星星咖啡廳，分享牠最喜歡的甜點。牠終於承認，其實每次看到你來，都會偷偷期待今天能聊些什麼。',
      reward: { money: 80, exp: 35, item: 'coffee' }
    },
    best_friend_memory: {
      title: '只給你的星星',
      story: '咪咪把珍藏的星星收藏卡送給你。牠說：「這是我最喜歡的收藏品之一，現在我想把它交給最重要的朋友。」',
      reward: { money: 150, exp: 60, item: 'star_card' }
    }
  },

  anna: {
    first_memory: {
      title: '安娜的旅行明信片',
      story: '安娜拿出一張旅行明信片，和你分享她最喜歡的地方。她說：「希望有一天，我們也能一起去看看更大的世界！」',
      reward: { money: 50, exp: 20, item: 'flower' }
    },
    friend_memory: {
      title: '一起規劃小旅行',
      story: '安娜邀請你一起規劃小鎮一日旅行。她準備了路線和地圖，還特別把你喜歡的景點排進第一站。',
      reward: { money: 80, exp: 35, item: 'coffee' }
    },
    best_friend_memory: {
      title: '世界的另一端',
      story: '安娜送你一張特別的星空明信片。她說：「旅行最珍貴的不是去了哪裡，而是能和重要的人分享沿途風景。」',
      reward: { money: 150, exp: 60, item: 'star_card' }
    }
  },

  kai: {
    first_memory: {
      title: '凱的第一份料理',
      story: '凱端出剛完成的料理，緊張地問你味道如何。聽見你的稱讚後，他開心地說：「下次我再做更厲害的料理給你！」',
      reward: { money: 50, exp: 20, item: 'bread' }
    },
    friend_memory: {
      title: '秘密食譜交換',
      story: '凱邀請你到咖啡廳分享食譜。他把自己最珍惜的筆記交給你，說：「這份食譜平常不輕易給別人看的喔！」',
      reward: { money: 80, exp: 35, item: 'coffee' }
    },
    best_friend_memory: {
      title: '專屬的幸福餐桌',
      story: '凱準備了一桌豐盛料理，慶祝你們成為摯友。他笑著說：「以後不管遇到什麼事，都記得來找我吃飯！」',
      reward: { money: 150, exp: 60, item: 'star_card' }
    }
  },

  toto: {
    first_memory: {
      title: '兔兔的秘密花園',
      story: '兔兔帶你走進一個藏在樹叢後的小花園。牠害羞地說：「這裡是我最喜歡的地方，今天想讓你也看看。」',
      reward: { money: 50, exp: 20, item: 'flower' }
    },
    friend_memory: {
      title: '花朵的祝福',
      story: '兔兔和你一起種下了一排小花。牠看著花圃說：「等它們盛開的時候，我們再一起來看，好不好？」',
      reward: { money: 80, exp: 35, item: 'apple' }
    },
    best_friend_memory: {
      title: '永遠盛開的花園',
      story: '兔兔送你一朵特別保存的星星花。牠輕輕地說：「即使花季過去了，我們一起創造的回憶也會一直留著。」',
      reward: { money: 150, exp: 60, item: 'star_card' }
    }
  }
};
const BUILDINGS=[{name:'陽光商店',x:3,y:3,w:5,h:3,emoji:'🏪',kind:'shop',front:[5,6]},{name:'星星咖啡廳',x:20,y:3,w:6,h:3,emoji:'☕',kind:'cafe',front:[23,6]},{name:'溫馨小屋',x:3,y:13,w:5,h:4,emoji:'🏡',kind:'home',front:[5,17]},{name:'花園小屋',x:20,y:13,w:6,h:4,emoji:'🌼',kind:'garden',front:[23,17]}];
const TREES=[[2,2],[10,3],[12,4],[17,3],[27,2],[2,11],[11,12],[17,14],[27,11],[10,17],[18,17],[27,17]];
const FLOWERS=[[9,5],[10,5],[11,5],[17,5],[18,5],[19,5],[9,14],[10,14],[18,15],[19,15]];
const W=30,H=20,canvas=$('#worldCanvas'),ctx=canvas.getContext('2d');
let map=Array.from({length:H},()=>Array(W).fill(0));
for(let x=0;x<W;x++)map[0][x]=map[H-1][x]=2;for(let y=0;y<H;y++)map[y][0]=map[y][W-1]=2;
for(let x=1;x<W-1;x++)map[9][x]=1;for(let y=1;y<H-1;y++)map[y][15]=1;
for(let y=5;y<10;y++){map[y][7]=1;map[y][23]=1}for(let y=14;y<19;y++){map[y][7]=1;map[y][23]=1}
BUILDINGS.forEach(b=>{for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)map[y][x]=4});TREES.forEach(([x,y])=>map[y][x]=3);FLOWERS.forEach(([x,y])=>map[y][x]=5);
const initial=()=>({player:{name:'小星',level:1,exp:0,money:500,energy:100,hunger:100,mood:80,health:100,day:1,hour:8,location:'中央廣場',x:15,y:10,dir:'down',steps:0},inventory:{apple:3,bread:2,flower:2},affinity:{momo:0,mimi:0,anna:0,kai:0,toto:0},quests:[{id:1,title:'認識新鄰居',story:'小鎮居民都很期待認識新朋友。',goal:'和任意一位居民聊聊天。',reward_money:40,reward_exp:20,status:'available',kind:'talk'},{id:2,title:'公園散步',story:'到森林公園走走，收集一點自然靈感。',goal:'探索一次小鎮。',reward_money:30,reward_exp:15,status:'available',kind:'explore'}],log:[{day:1,hour:8,message:'搬進夢想小鎮，展開新的生活。'}],achievements:[],sound:true});
let S;try{S=Object.assign(initial(),JSON.parse(localStorage.getItem('mll_save')||'{}'));S.player=Object.assign(initial().player,S.player||{});}catch{S=initial()};
// 新版遊戲資料：保留舊存檔並補齊新欄位

S.npcMeta = S.npcMeta || {};

Object.keys(NPCS).forEach(id => {
  S.npcMeta[id] = Object.assign({
    interaction_count: 0,
    conversation_history: [],
    gift_history: [],
    unlocked_special_events: [],
    claimed_special_events: [],
    last_interaction_day: 0
  }, S.npcMeta[id] || {});
});

S.taskHistory = Array.isArray(S.taskHistory)
  ? S.taskHistory
  : [];

S.settings = Object.assign({
  auto_save: true,
  sound: true
}, S.settings || {});

S.inventoryCapacity = Number(S.inventoryCapacity) || 30;
// ===== MY LITTLE LIFE：第三階段探索系統 =====

S.exploreScene = S.exploreScene || 'town';
S.gatheredNodes = S.gatheredNodes || {};

// 新增採集素材
Object.assign(ITEMS, {
  wood: { name: '森林木材', emoji: '🪵', type: 'material', price: 12 },
  mushroom: { name: '森林蘑菇', emoji: '🍄', type: 'material', price: 18 },
  berry: { name: '野生莓果', emoji: '🫐', type: 'food', price: 15, hunger: 8 },
  shell: { name: '漂亮貝殼', emoji: '🐚', type: 'collectible', price: 25 },
  daisy: { name: '星星小花', emoji: '🌸', type: 'gift', price: 30 },
  pearl: { name: '閃亮珍珠', emoji: '🦪', type: 'collectible', price: 120 },
  star_fragment: { name: '星星碎片', emoji: '🌟', type: 'collectible', price: 180 }
});

// 三個探索場景
const SCENES = {
  town: {
    name: '夢想小鎮',
    emoji: '🏡',
    description: '回到熟悉的小鎮，和居民見面吧！',
    start: [15, 10]
  },
  forest: {
    name: '森林秘境',
    emoji: '🌲',
    description: '在森林裡尋找木材、蘑菇和莓果。',
    start: [13, 8]
  },
  beach: {
    name: '夢幻海岸',
    emoji: '🏖️',
    description: '沿著海岸散步，尋找貝殼與珍珠。',
    start: [17, 8]
  },
  flower: {
    name: '星星花田',
    emoji: '🌷',
    description: '在花田裡收集漂亮的小花與星星碎片。',
    start: [14, 11]
  }
};

// ===== 四個場景的傳送入口 =====
const SCENE_PORTALS = {
  town: [
    {
      x: 14, y: 8,
      to: 'forest',
      emoji: '🌲',
      label: '森林入口'
    },
    {
      x: 16, y: 8,
      to: 'beach',
      emoji: '🏖️',
      label: '海邊入口'
    },
    {
      x: 15, y: 11,
      to: 'flower',
      emoji: '🌷',
      label: '花田入口'
    }
  ],

  forest: [
    {
      x: 14, y: 8,
      to: 'town',
      emoji: '🏡',
      label: '返回小鎮'
    }
  ],

  beach: [
    {
      x: 16, y: 8,
      to: 'town',
      emoji: '🏡',
      label: '返回小鎮'
    }
  ],

  flower: [
    {
      x: 15, y: 11,
      to: 'town',
      emoji: '🏡',
      label: '返回小鎮'
    }
  ]
};

// 採集點位置
const SCENE_NODES = {
  forest: [
    { id: 'f1', x: 13, y: 7, emoji: '🪵', item: 'wood' },
    { id: 'f2', x: 14, y: 11, emoji: '🍄', item: 'mushroom' },
    { id: 'f3', x: 17, y: 11, emoji: '🫐', item: 'berry' },
    { id: 'f4', x: 12, y: 12, emoji: '🌿', item: 'wood' },
    { id: 'f5', x: 16, y: 12, emoji: '🍄', item: 'mushroom' }
  ],
  beach: [
    { id: 'b1', x: 18, y: 8, emoji: '🐚', item: 'shell' },
    { id: 'b2', x: 17, y: 7, emoji: '🐚', item: 'shell' },
    { id: 'b3', x: 17, y: 11, emoji: '🫧', item: 'shell' },
    { id: 'b4', x: 14, y: 11, emoji: '🐚', item: 'shell' },
    { id: 'b5', x: 18, y: 12, emoji: '🫧', item: 'shell' }
  ],
  flower: [
    { id: 'p1', x: 13, y: 12, emoji: '🌸', item: 'daisy' },
    { id: 'p2', x: 14, y: 13, emoji: '🌷', item: 'daisy' },
    { id: 'p3', x: 17, y: 12, emoji: '🌼', item: 'daisy' },
    { id: 'p4', x: 18, y: 13, emoji: '🌸', item: 'daisy' },
    { id: 'p5', x: 12, y: 8, emoji: '🌷', item: 'daisy' }
  ]
};

// 遊戲時間與天氣
function getDayPhase() {
  const h = S.player.hour;
  if (h < 6) return 'night';
  if (h < 9) return 'morning';
  if (h < 17) return 'day';
  if (h < 19) return 'sunset';
  return 'night';
}

function getWeather() {
  return ['sunny', 'cloudy', 'rainy'][(S.player.day - 1) % 3];
}

function getWeatherLabel() {
  return {
    sunny: '☀️ 晴天',
    cloudy: '☁️ 多雲',
    rainy: '🌧️ 下雨'
  }[getWeather()];
}

function getPhaseLabel() {
  return {
    morning: '🌅 早晨',
    day: '☀️ 白天',
    sunset: '🌇 黃昏',
    night: '🌙 夜晚'
  }[getDayPhase()];
}

// ===== 場景切換與傳送動畫 =====
function changeScene(id) {
  if (!SCENES[id]) return;
  if (S.exploreScene === id) return;

  const scene = SCENES[id];

  // 建立傳送動畫
  const frameElement = document.querySelector('.game-frame');

  if (frameElement) {
    const oldEffect = document.getElementById('sceneTransition');

    if (oldEffect) oldEffect.remove();

    const effect = document.createElement('div');

    effect.id = 'sceneTransition';
    effect.className = 'scene-transition';

    effect.innerHTML = `
      <div class="portal-stars">✦　✧　✦</div>
      <div class="portal-emoji">${scene.emoji}</div>
      <div class="portal-title">正在前往${scene.name}</div>
      <div class="portal-subtitle">✨ 穿越小小世界 ✨</div>
    `;

    frameElement.appendChild(effect);

    effect.addEventListener('animationend', () => {
      effect.remove();
    }, { once: true });
  }

  // 切換場景
  S.exploreScene = id;

  S.player.x = scene.start[0];
  S.player.y = scene.start[1];
  S.player.location = scene.name;

  renderStats();
  draw();
  save(true);

  toast(`${scene.emoji} 已抵達${scene.name}！`);
}

// 判斷採集點是否已經採過
function isNodeGathered(node) {
  const key = `${S.player.day}_${S.exploreScene}_${node.id}`;
  return !!S.gatheredNodes[key];
}

// 採集素材
function gatherResource(node) {
  if (S.player.energy < 4) {
    toast('體力不足，先休息一下吧！');
    return;
  }

  const key = `${S.player.day}_${S.exploreScene}_${node.id}`;

  if (S.gatheredNodes[key]) {
    toast('這個地方已經採集過了，明天再來看看吧！');
    return;
  }

  S.gatheredNodes[key] = true;

  let item = node.item;
  let amount = 1;

  // 稀有掉落機率
  const roll = Math.random();

  if (roll < 0.08) {
    item = S.exploreScene === 'beach'
      ? 'pearl'
      : 'star_fragment';
    toast(`✨ 太幸運了！發現稀有物品：${ITEMS[item].name}！`);
  } else {
    toast(`${ITEMS[item].emoji} 採集成功！獲得 ${ITEMS[item].name}`);
  }

  S.inventory[item] = (S.inventory[item] || 0) + amount;

  status(-4, 0, 3, 0);
  timePass(1);

  log(`在${SCENES[S.exploreScene].name}採集，獲得${ITEMS[item].name}。`);

  refreshAll();
  save(true);
}
S.schemaVersion = '2.0';


// NPC 關係階段與互動記憶
function npcStage(affinity) {
  if (affinity >= 80) return '摯友';
  if (affinity >= 50) return '好朋友';
  if (affinity >= 20) return '熟悉的朋友';
  return '初次認識';
}

function getNpcMeta(id) {
  if (!S.npcMeta[id]) {
    S.npcMeta[id] = {
      interaction_count: 0,
      conversation_history: [],
      gift_history: [],
      unlocked_special_events: [],
      claimed_special_events: [],
      last_interaction_day: 0
    };
  }

  S.npcMeta[id].claimed_special_events =
    S.npcMeta[id].claimed_special_events || [];

  S.npcMeta[id].unlocked_special_events =
    S.npcMeta[id].unlocked_special_events || [];

  return S.npcMeta[id];
}

function recordNpcConversation(id, choice, speech) {
  const meta = getNpcMeta(id);

  meta.interaction_count++;
  meta.conversation_history.unshift({
    day: S.player.day,
    hour: S.player.hour,
    choice,
    speech,
    affinity: S.affinity[id] || 0,
    time: new Date().toISOString()
  });

  meta.conversation_history =
    meta.conversation_history.slice(0, 30);

  meta.last_interaction_day = S.player.day;
}

// NPC 好感度里程碑與事件自動觸發
function checkNpcMilestone(id) {
  const meta = getNpcMeta(id);
  const affinity = S.affinity[id] || 0;
  const newlyUnlocked = [];

  const milestones = [
    { value: 20, event: 'first_memory', name: '初次熟識' },
    { value: 50, event: 'friend_memory', name: '好朋友邀約' },
    { value: 80, event: 'best_friend_memory', name: '摯友故事' }
  ];

  milestones.forEach(m => {
    if (
      affinity >= m.value &&
      !meta.unlocked_special_events.includes(m.event)
    ) {
      meta.unlocked_special_events.push(m.event);
      newlyUnlocked.push(m.event);

      log(`和${NPCS[id].name}解鎖了專屬事件：${m.name}`);
    }
  });

  return newlyUnlocked;
}
  // 顯示 NPC 專屬事件
function showNpcEvents(id) {
  const n = NPCS[id];
  const meta = getNpcMeta(id);

  meta.claimed_special_events =
    meta.claimed_special_events || [];

  const unlocked = meta.unlocked_special_events || [];

  const eventNames = {
    first_memory: '初次熟識',
    friend_memory: '好朋友邀約',
    best_friend_memory: '摯友故事'
  };

  const cards = unlocked.map(eventId => {
    const event = NPC_EVENTS[id]?.[eventId];

    if (!event) return '';

    const claimed =
      meta.claimed_special_events.includes(eventId);

    return `
      <div class="quest-mini" style="padding:16px;margin:12px 0">
        <h3>💌 ${event.title}</h3>

        <small>${eventNames[eventId] || '專屬事件'}</small>

        <p class="letter">${event.story}</p>

        <p class="muted">
          🎁 獎勵：生活幣 ${event.reward.money}
          ・經驗值 ${event.reward.exp}
          ・${ITEMS[event.reward.item]?.name || '特別物品'}
        </p>

        ${
          claimed
            ? '<button disabled>✓ 已完成並領取獎勵</button>'
            : `<button class="primary-btn" data-claim-npc-event="${eventId}">
                🎁 完成故事並領取獎勵
              </button>`
        }
      </div>
    `;
  }).join('');

  openModal(`
    <div class="big-avatar">${n.emoji}</div>
    <h2>${n.name}的專屬故事</h2>
    <p class="muted">
      這些都是你們一起累積的回憶。
    </p>

    ${cards || '<p>目前還沒有解鎖故事。</p>'}

    <button class="primary-btn full" id="backNpc">
      💗 回到居民身邊
    </button>
  `);

  $('#backNpc').onclick = () => openNpc(id);
}


// 領取 NPC 專屬事件獎勵
function claimNpcEvent(eventId) {
  const id = activeNpc;
  if (!id) return;

  const meta = getNpcMeta(id);

  meta.claimed_special_events =
    meta.claimed_special_events || [];

  if (!meta.unlocked_special_events.includes(eventId)) {
    toast('這個故事還沒有解鎖喔！');
    return;
  }

  if (meta.claimed_special_events.includes(eventId)) {
    toast('這份故事的獎勵已經領取過囉！');
    return;
  }

  const event = NPC_EVENTS[id]?.[eventId];
  if (!event) return;

  const reward = event.reward;

  // 發放獎勵
  S.player.money += reward.money;
  S.player.exp += reward.exp;

  if (reward.item && ITEMS[reward.item]) {
    S.inventory[reward.item] =
      (S.inventory[reward.item] || 0) + 1;
  }

  // 標記已領取，避免重複領獎
  meta.claimed_special_events.push(eventId);

  levelUp();

  log(
    `完成${NPCS[id].name}的專屬故事「${event.title}」，獲得獎勵。`
  );

  toast(`🎉 完成故事！獲得 ${reward.money} 生活幣和特別禮物！`);

  refreshAll();
  save(true);

  // 更新故事視窗
  showNpcEvents(id);
}

let activeNpc=null,activeBuilding=null,toastTimer=null,questFilter='all',lastFrame=0,frame=0;
function save(silent=false){
  try {
    S.schemaVersion = '2.0';
    S.meta = S.meta || {};
    S.meta.updatedAt = new Date().toISOString();
    S.meta.saveCount = (S.meta.saveCount || 0) + 1;

    const data = JSON.stringify(S);

    // 舊版存檔：保留既有玩家進度
    localStorage.setItem('mll_save', data);

    // 新版同步存檔
    if (window.MLLGameSync) {
      window.MLLGameSync.save(S);
    }

    if (!silent) toast('🌷 進度已保存！');
    return true;

  } catch (error) {
    console.error('存檔失敗：', error);
    if (!silent) toast('存檔失敗，請匯出備份！');
    return false;
  }
}
function log(msg){S.log.unshift({day:S.player.day,hour:S.player.hour,message:msg});S.log=S.log.slice(0,40)}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function timePass(h=0){S.player.hour+=h;while(S.player.hour>=24){S.player.hour-=24;S.player.day++;S.player.energy=Math.min(100,S.player.energy+20);S.player.hunger=Math.max(0,S.player.hunger-10);log('新的一天開始了！體力恢復了一些。')}}
function status(energy=0,hunger=0,mood=0,health=0){let p=S.player;p.energy=Math.max(0,Math.min(100,p.energy+energy));p.hunger=Math.max(0,Math.min(100,p.hunger+hunger));p.mood=Math.max(0,Math.min(100,p.mood+mood));p.health=Math.max(0,Math.min(100,p.health+health))}
function levelUp(){while(S.player.exp>=S.player.level*100){S.player.exp-=S.player.level*100;S.player.level++;S.player.money+=100;toast(`🎉 升級啦！Lv.${S.player.level}，獲得 100 生活幣！`)}}
function locate() {
  if (S.exploreScene && S.exploreScene !== 'town') {
    S.player.location = SCENES[S.exploreScene].name;
    return;
  }

  let p = S.player;
  let x = p.x;
  let y = p.y;

  if (y >= 13 && x <= 10) p.location = '溫馨小屋';
  else if (y >= 13 && x >= 19) p.location = '花園小屋';
  else if (x <= 9 && y <= 7) p.location = '陽光商店';
  else if (x >= 19 && y <= 7) p.location = '星星咖啡廳';
  else if (y >= 12 && x >= 10) p.location = '森林公園';
  else p.location = '中央廣場';
}
function blocked(x,y){if(x<0||y<0||x>=W||y>=H||[2,3,4].includes(map[y][x]))return true;return Object.values(NPCS).some(n=>n.x===x&&n.y===y)}
// ===== 玩家移動與自動場景傳送 =====
function move(dir) {
  const directions = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0]
  };

  const d = directions[dir];

  if (!d) return;

  S.player.dir = dir;

  if (S.player.energy < 1) {
    toast('😵 體力不足，先休息一下吧！');
    return;
  }

  const x = S.player.x + d[0];
  const y = S.player.y + d[1];

  if (blocked(x, y)) {
    toast('🚧 前方有障礙物！');
    return;
  }

  // 檢查目前場景是否有入口
  const portals = SCENE_PORTALS[S.exploreScene] || [];

  const portal = portals.find(p =>
    p.x === x && p.y === y
  );

  // 走進入口就自動傳送
  if (portal) {
    status(-1, -1, 0, 0);
    S.player.steps++;

    changeScene(portal.to);

    save(true);
    return;
  }

  // 正常移動
  S.player.x = x;
  S.player.y = y;
  S.player.steps++;

  status(-1, -1, 0, 0);

  locate();

  if (S.player.steps % 18 === 0) {
    timePass(1);
  }

  render();
  save(true);
}
function nearest() {
  let p = S.player;

  let arr = Object.entries(NPCS).map(([id, n]) => ({
    type: 'npc',
    id,
    name: n.name,
    d: Math.abs(p.x - n.x) + Math.abs(p.y - n.y),
    x: n.x,
    y: n.y
  }));

  BUILDINGS.forEach((b, i) => {
    arr.push({
      type: 'building',
      id: i,
      name: b.name,
      d: Math.abs(p.x - b.front[0]) + Math.abs(p.y - b.front[1]),
      x: b.front[0],
      y: b.front[1]
    });
  });

  // 加入目前場景的採集點
  (SCENE_NODES[S.exploreScene] || []).forEach(node => {
    if (!isNodeGathered(node)) {
      arr.push({
        type: 'resource',
        id: node.id,
        name: ITEMS[node.item].name,
        node,
        d: Math.abs(p.x - node.x) + Math.abs(p.y - node.y),
        x: node.x,
        y: node.y
      });
    }
  });

  return arr
    .filter(o => o.d <= 1)
    .sort((a, b) => a.d - b.d)[0] || null;
}

function interact() {
  const n = nearest();

  if (!n) {
    toast('附近沒有可以互動的對象，再靠近一點吧！');
    return;
  }

  if (n.type === 'npc') {
    openNpc(n.id);
  } else if (n.type === 'building') {
    openBuilding(BUILDINGS[n.id]);
  } else if (n.type === 'resource') {
    gatherResource(n.node);
  }
}
function speak(text){if(!S.sound)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ac=new AC(),now=ac.currentTime;[0,.09,.18].forEach((t,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=430+(text.charCodeAt(i%Math.max(1,text.length))%13)*27;g.gain.setValueAtTime(.0001,now+t);g.gain.exponentialRampToValueAtTime(.045,now+t+.015);g.gain.exponentialRampToValueAtTime(.0001,now+t+.065);o.connect(g);g.connect(ac.destination);o.start(now+t);o.stop(now+t+.07)});setTimeout(()=>ac.close(),500)}catch{}}
function openModal(html){$('#modalContent').innerHTML=html;$('#modal').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden');activeNpc=null;activeBuilding=null}

function openNpc(id) {
  activeNpc = id;

  const n = NPCS[id];
  const aff = S.affinity[id] || 0;
  const meta = getNpcMeta(id);
  const stage = npcStage(aff);

  const todayVisited =
    meta.last_interaction_day === S.player.day;

  const greeting = todayVisited
    ? `又見面了！今天已經和你聊過 ${meta.conversation_history.filter(x => x.day === S.player.day).length} 次了呢！`
    : aff >= 80
      ? `最喜歡和你相處了！今天也想和你分享很多事情！`
      : aff >= 50
        ? `嘿！你來啦！最近過得還好嗎？`
        : aff >= 20
          ? `看到你真開心！我們已經越來越熟悉了呢！`
          : `嗨嗨！今天也來小鎮散步嗎？`;

  const events = meta.unlocked_special_events || [];
  const claimedEvents = meta.claimed_special_events || [];
  const unclaimedEvents = events.length - claimedEvents.length;

  openModal(`
    <div class="dialog-person">
      <div class="big-avatar">${n.emoji}</div>

      <span class="ai-tag" id="npcRelation">
        ${n.species}・${stage}
      </span>

      <h2>${n.name}</h2>

      <p>${n.personality}</p>

      <div class="affinity">
        <i style="width:${aff}%"></i>
      </div>

      <p class="muted">
        💗 好感度 ${aff}/100
      </p>

      <p class="letter" id="npcSpeech">
        ${greeting}
      </p>

      <p class="muted" id="npcMemory">
        已互動 ${meta.interaction_count} 次
        ・已解鎖 ${events.length} 個故事
        ・尚有 ${unclaimedEvents} 個獎勵可領取
      </p>

      <div class="dialog-options">
        <button data-talk="friendly">
          🌷 親切地打招呼
        </button>

        <button data-talk="ask">
          💬 詢問小鎮消息
        </button>

        <button data-talk="hobby">
          🎨 聊聊彼此興趣
        </button>

        <button data-gift="1">
          🎁 送一份禮物
        </button>

        ${
          events.length
            ? `<button data-npc-event="1">
                💌 查看特殊回憶 (${events.length})
              </button>`
            : ''
        }
      </div>

      <small class="muted">
        按下選項和居民互動，不需要打字。
      </small>
    </div>
  `);

  speak('嗨嗨');
}


async function npcTalk(choice) {
  const id = activeNpc;
  if (!id) return;

  const n = NPCS[id];
  const gain = {
    friendly: 5,
    ask: 3,
    hobby: 6
  }[choice] || 3;

  S.affinity[id] = Math.min(
    100,
    (S.affinity[id] || 0) + gain
  );

  status(-3, 0, 5, 0);
  timePass(1);

  let speech =
    '今天和你聊天好開心！下次也要再來找我玩喔！';

  try {
   
const meta = getNpcMeta(id);

const previousConversations =
  meta.conversation_history
    .slice(0, 5)
    .reverse()
    .map(item => ({
      day: item.day,
      topic: item.choice,
      reply: String(item.speech || '').slice(0, 120)
    }));

const previousGifts =
  meta.gift_history
    .slice(0, 5)
    .map(item => ({
      item: ITEMS[item.item]?.name || item.item,
      liked: item.liked,
      day: item.day
    }));

const daysSinceLastVisit =
  meta.last_interaction_day
    ? Math.max(0, S.player.day - meta.last_interaction_day)
    : S.player.day;

speech = await MLL_AI.npcChat(
  id,
  choice,
  S.affinity[id],
  S.player.name,
  {
    stage: npcStage(S.affinity[id]),
    interaction_count: meta.interaction_count,
    previous_conversations: previousConversations,
    previous_gifts: previousGifts,
    days_since_last_visit: daysSinceLastVisit
  }
);

  } catch (e) {
    speech = choice === 'ask'
      ? '最近小鎮很熱鬧，大家都在準備季節活動呢！'
      : '謝謝你來找我聊天！今天也要開開心心的喔！';

    toast('AI 暫時無法連線，已使用居民備用對話。');
  }

  // 保存這次聊天內容
  recordNpcConversation(id, choice, speech);

  // 檢查是否達成新的關係階段
  const newEvents = checkNpcMilestone(id);

  log(`和${n.name}聊了聊天，好感度 +${gain}`);

  const speechEl = $('#npcSpeech');
  if (speechEl) speechEl.textContent = speech;

  const relationEl = $('#npcRelation');
  if (relationEl) {
    relationEl.textContent =
      `${n.species}・${npcStage(S.affinity[id])}`;
  }

  const memoryEl = $('#npcMemory');
  if (memoryEl) {
    const meta = getNpcMeta(id);
    memoryEl.textContent =
      `已互動 ${meta.interaction_count} 次・已解鎖 ${meta.unlocked_special_events.length} 個特殊回憶`;
  }

  speak(speech);

updateQuestProgress('talk');
refreshAll();
save(true);

// 達成好感度條件，自動開啟新事件
if (newEvents.length > 0) {
  showNpcEvents(id);
}

} // 結束 npcTalk()

function openGift(){let id=activeNpc,n=NPCS[id],items=Object.keys(ITEMS).filter(k=>(S.inventory[k]||0)>0);openModal(`<h2>送給${n.name}一份心意 🎁</h2><p class="muted">居民喜歡的禮物會增加更多好感度。</p><div class="dialog-options">${items.length?items.map(k=>`<button data-give="${k}">${ITEMS[k].emoji} ${ITEMS[k].name} ×${S.inventory[k]}</button>`).join(''):'<p>背包裡目前沒有可以送出的物品。</p>'}</div>`)}

function giveGift(item) {
  const id = activeNpc;

  if (!id || !S.inventory[item] || !ITEMS[item]) return;

  const meta = getNpcMeta(id);
  const liked = NPCS[id].gifts.includes(item);

  S.inventory[item]--;

  const gain = liked ? 15 : 5;

  S.affinity[id] = Math.min(
    100,
    S.affinity[id] + gain
  );

  meta.gift_history.unshift({
    item,
    liked,
    gain,
    day: S.player.day,
    time: new Date().toISOString()
  });

  meta.gift_history = meta.gift_history.slice(0, 30);
  meta.last_interaction_day = S.player.day;

  status(0, 0, 8, 0);
  timePass(1);

  const newEvents = checkNpcMilestone(id);

  log(`送給${NPCS[id].name}${ITEMS[item].name}，好感度 +${gain}`);

  toast(
    liked
      ? `🥰 ${NPCS[id].name}超喜歡這份禮物！好感度 +${gain}`
      : `😊 ${NPCS[id].name}收下了禮物。好感度 +${gain}`
  );

  closeModal();
  refreshAll();
  save(true);

  // 送禮達成好感度條件，自動開啟新事件
  if (newEvents.length > 0) {
    showNpcEvents(id);
  }
}

function openBuilding(b){activeBuilding=b;if(b.kind==='shop'){openModal(`<h2>🏪 陽光商店</h2><p class="muted">歡迎光臨！今天想帶什麼回家？</p><div class="dialog-options">${Object.entries(ITEMS).map(([id,it])=>`<button data-buy="${id}">${it.emoji} ${it.name}　$${it.price}</button>`).join('')}</div>`)}else{openModal(`<div class="big-avatar">${b.emoji}</div><h2>${b.name}</h2><p>${b.kind==='cafe'?'坐下來喝杯咖啡，讓自己放鬆一下吧。':b.kind==='home'?'歡迎回家！好好休息，補充能量。':'花園裡有好多漂亮的花朵。'}</p><div class="dialog-options">${b.kind==='garden'?'<button data-action="explore">🌼 在花園探索</button>':'<button data-action="rest">🛏️ 休息兩小時</button>'}${b.kind==='cafe'?'<button data-action="work">💼 在咖啡廳打工</button>':''}</div>`)} }
function buy(id){let it=ITEMS[id];if(S.player.money<it.price){toast('生活幣不足！');return}S.player.money-=it.price;S.inventory[id]=(S.inventory[id]||0)+1;timePass(1);log(`購買${it.name}`);toast(`🛍️ 購買${it.name}成功！`);closeModal();refreshAll();save(true)}
function action(type){let p=S.player;if(type==='rest'){status(35,-5,10,5);timePass(2);log('休息了兩小時，恢復精神。');toast('🛏️ 休息完成！')}if(type==='work'){if(p.energy<15){toast('體力不足，先休息一下吧！');return}let reward=60+Math.floor(Math.random()*41);p.money+=reward;p.exp+=10;status(-15,-10,-5,0);timePass(2);log(`打工賺取 ${reward} 生活幣。`);toast(`💰 打工完成，獲得 ${reward} 生活幣！`);levelUp()}if(type==='explore'){if(p.energy<10){toast('體力不足，無法探索。');return}let events=[['撿到了蘋果！','apple',1],['發現一朵小雛菊！','flower',1],['找到一個小錢包！',null,50],['今天沒有特別的發現。',null,0]],e=events[Math.floor(Math.random()*events.length)];if(e[1])S.inventory[e[1]]=(S.inventory[e[1]]||0)+e[2];else p.money+=e[2];status(-10,-8,5,0);timePass(1);log('在小鎮探索：'+e[0]);toast('🌳 '+e[0]);updateQuestProgress('explore')}refreshAll();closeModal();save(true)}

function updateQuestProgress(kind) {
  const q = S.quests.find(
    q => q.kind === kind && q.status === 'active'
  );

  if (!q) return;

  q.progress = 1;

  award(q, 'auto');

  refreshAll();
  save(true);
}

function acceptQuest(id){let q=S.quests.find(q=>q.id===id);if(q&&q.status==='available'){q.status='active';toast('已接取任務！');refreshAll();save(true)}}

function completeQuest(id) {
  const q = S.quests.find(q => q.id === id);
  if (!q || q.status !== 'active' || q._evaluating) return;

  openModal(`
    <div class="big-avatar">🌷</div>
    <h2>準備完成這項任務了嗎？</h2>
    <p>${esc(q.title)}</p>
    <p class="muted">${esc(q.goal || q.story || '完成今天的小挑戰。')}</p>
    <div class="dialog-options">
      <button class="primary-btn full" id="confirmQuestDone">
        ✨ 我已完成任務
      </button>
      <button class="soft-btn full" id="cancelQuestDone">
        再努力一下
      </button>
    </div>
  `);

  $('#confirmQuestDone').onclick = () => {
    finishQuest(q, `我已完成任務：${q.goal || q.title}`);
  };

  $('#cancelQuestDone').onclick = closeModal;
}

async function finishQuest(q, actionText) {
  if (!q || q.status !== 'active' || q._evaluating) return;

  q._evaluating = true;

  let result = {
    score: 80,
    feedback: '做得很好！願意踏出第一步就是很棒的開始。',
    knowledge: q.knowledge || '持續練習生活規劃。',
    next_step: '繼續完成下一個生活挑戰。'
  };

  try {
    const r = await MLL_AI.evaluateTask(
      q,
      actionText,
      S.player.level
    );

    result = {
      score: r.score ?? 80,
      feedback: r.feedback || result.feedback,
      knowledge: r.knowledge || result.knowledge,
      next_step: r.next_step || result.next_step
    };

  } catch (error) {
    console.warn('AI 任務評價暫時無法使用：', error);
    toast('AI 評價暫時無法連線，仍可領取獎勵。');
  }

  q._evaluating = false;

  openModal(`
    <div class="big-avatar">🌟</div>
    <h2>任務評價完成！</h2>
    <div class="date-pill">${esc(result.score)} 分</div>
    <p>${esc(result.feedback)}</p>
    <p><b>📚 生活知識</b></p>
    <p>${esc(result.knowledge)}</p>
    <p>${esc(result.next_step)}</p>
    <div class="reward">
      獎勵：◈ ${q.reward_money}　
      ✦ ${q.reward_exp} EXP
    </div>
    <button class="primary-btn full" id="awardQuest">
      🎁 領取任務獎勵
    </button>
  `);

  $('#awardQuest').onclick = () => award(q);
}

function award(q, source = 'manual') {
  if (!q || q.status === 'completed' || q.rewardClaimed) return;

  q.status = 'completed';
  q.rewardClaimed = true;
  q.completedAt = new Date().toISOString();
  q.completionSource = source;

  S.player.money += Number(q.reward_money) || 0;
  S.player.exp += Number(q.reward_exp) || 0;

  levelUp();

  S.taskHistory = Array.isArray(S.taskHistory)
    ? S.taskHistory
    : [];

  S.taskHistory.unshift({
    id: q.id,
    title: q.title,
    completedAt: q.completedAt,
    reward_money: q.reward_money,
    reward_exp: q.reward_exp,
    source
  });

  log(`完成任務：${q.title}`);

  closeModal();
  refreshAll();
  save(true);

  toast('🎉 任務完成！獎勵已放進你的生活帳戶！');
}

async function generateQuest(){let btn=$('#generateQuestBtn');btn.disabled=true;btn.textContent='AI 正在想任務…';try{let q=await MLL_AI.generateTask(S.player);S.quests.push({id:Date.now(),title:q.title||'生活小挑戰',story:q.story||'',goal:q.goal||'完成一項生活挑戰',reward_money:Math.min(100,Number(q.reward_money)||20),reward_exp:Math.min(100,Number(q.reward_exp)||10),status:'available',steps:q.steps||[],knowledge:q.knowledge||'',kind:'ai'});log('AI 為你準備了一項新任務。');toast('✨ AI 新任務已加入日誌！')}catch(e){S.quests.push({id:Date.now(),title:'整理今日待辦',story:'給自己一點時間，把生活整理得更舒服。',goal:'列出三件今天想完成的小事。',reward_money:20,reward_exp:10,status:'available',kind:'ai'});toast('AI 暫時無法連線，已提供備用任務。')}btn.disabled=false;btn.textContent='✨ AI 生成任務';renderQuests();save(true)}
async function askAdvisor(){let btn=$('#advisorBtn'),budget=Math.max(0,Number($('#advisorBudget').value)||0),situation=$('#advisorSituation').value;btn.disabled=true;btn.textContent='AI 正在整理…';$('#advisorResult').innerHTML='<p>🌷 正在為你整理生活建議，請稍等一下…</p>';try{let r=await MLL_AI.lifeAdvisor({money:S.player.money,budget,situation,plans:[]});$('#advisorResult').innerHTML=`<h3>🌼 今日生活建議</h3><p>${r.analysis||''}</p><ul>${(r.suggestions||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>預算安排</b></p><p>必要支出 ${r.budget_plan?.necessary??0}｜儲蓄 ${r.budget_plan?.saving??0}｜娛樂 ${r.budget_plan?.entertainment??0}</p><p>${r.warning||''}</p><div class="letter">${r.message||'慢慢規劃，也能過得很精彩！'}</div>`}catch(e){$('#advisorResult').innerHTML=`<h3>🌷 生活小提醒</h3><p>先安排必要支出，再預留一點儲蓄，最後才規劃娛樂預算。</p><p class="muted">${esc(e.message)}</p>`}btn.disabled=false;btn.textContent='請 AI 幫我規劃'}
async function newEvent(){let btn=$('#eventBtn');btn.disabled=true;btn.textContent='正在尋找奇遇…';try{let e=await MLL_AI.randomEvent(S.player.location,S.player.level);$('#eventResult').innerHTML=`<div class="big-avatar">🎐</div><h2>${esc(e.event_name||'小鎮奇遇')}</h2><p>${esc(e.description||'今天遇見一件有趣的事。')}</p><div>${(e.choices||[]).map((c,i)=>`<button class="event-choice" data-event-choice="${i}">${esc(c.text)}</button>`).join('')}</div><p class="muted">${esc(e.knowledge||'')}</p>`;$('#eventResult').dataset.event=JSON.stringify(e)}catch(err){let e={event_name:'公園裡的小驚喜',description:'你在散步時發現一位居民正在整理花圃。',choices:[{text:'幫忙澆花',result:'居民送你一朵小雛菊！',mood_change:8},{text:'在旁邊欣賞',result:'欣賞花朵讓心情放鬆了。',mood_change:5}],knowledge:'照顧植物需要穩定且適量的水分。'};$('#eventResult').innerHTML=`<h2>🌼 ${e.event_name}</h2><p>${e.description}</p>${e.choices.map((c,i)=>`<button class="event-choice" data-event-choice="${i}">${c.text}</button>`).join('')}<p class="muted">${e.knowledge}</p>`;$('#eventResult').dataset.event=JSON.stringify(e);toast('AI 暫時無法連線，出現一個小鎮備用事件。')}btn.disabled=false;btn.textContent='✨ 尋找新奇遇'}
function chooseEvent(i){let e=JSON.parse($('#eventResult').dataset.event||'{}'),c=e.choices?.[i];if(!c)return;status(0,0,Number(c.mood_change)||0,0);log(`奇遇「${e.event_name}」：${c.result}`);$('#eventResult').innerHTML=`<h2>💌 ${esc(c.result)}</h2><p>心情 ${Number(c.mood_change)>=0?'+':''}${c.mood_change||0}</p><p class="muted">${esc(e.knowledge||'')}</p>`;refreshAll();save(true)}
function eat(id){let it=ITEMS[id];if(!it||it.type!=='food'||!S.inventory[id])return;S.inventory[id]--;status(it.energy||0,it.hunger||0,5,0);timePass(1);log(`使用${it.name}`);toast(`🍽️ 使用了${it.name}！`);refreshAll();save(true)}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

function draw() {
  const cw = canvas.width;
  const ch = canvas.height;
  const tw = cw / W;
  const th = ch / H;

  ctx.clearRect(0, 0, cw, ch);

  // 圓角矩形工具
  function roundedRect(x, y, w, h, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();
  }

    // ===== 場景入口光圈與文字提示 =====
  function drawPortalMarkers(sceneId) {
    const portals = SCENE_PORTALS[sceneId] || [];
    const p = S.player;

    let nearbyPortal = null;

    portals.forEach(portal => {
      const x = (portal.x + .5) * tw;
      const y = (portal.y + .5) * th;

      const distance =
        Math.abs(p.x - portal.x) +
        Math.abs(p.y - portal.y);

      const nearby = distance <= 1;
      const pulse = 1 + Math.sin(frame / 5) * .12;

      if (nearby) nearbyPortal = portal;

      // 入口外圈
      ctx.save();

      ctx.globalAlpha = .65 + Math.sin(frame / 5) * .2;
      ctx.strokeStyle = nearby ? '#fff2ad' : '#ffffff';
      ctx.lineWidth = nearby ? 4 : 2;

      ctx.beginPath();
      ctx.arc(x, y, 20 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      // 入口內部光暈
      ctx.fillStyle = nearby
        ? 'rgba(255,239,170,.35)'
        : 'rgba(255,255,255,.22)';

      ctx.beginPath();
      ctx.arc(x, y, 15 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;

      // 入口圖示
      ctx.font = '25px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(portal.emoji, x, y);

      // 入口名稱標籤
      ctx.font = 'bold 12px sans-serif';

      const labelWidth =
        ctx.measureText(portal.label).width + 20;

      roundedRect(
        x - labelWidth / 2,
        y - 42,
        labelWidth,
        22,
        10,
        'rgba(255,250,240,.94)'
      );

      ctx.fillStyle = '#74594b';
      ctx.fillText(portal.label, x, y - 31);

      ctx.restore();
    });

    // 靠近入口時的操作提示
    if (nearbyPortal) {
      ctx.save();

      ctx.fillStyle = 'rgba(85,65,55,.88)';

      roundedRect(
        cw / 2 - 145,
        ch - 53,
        290,
        36,
        16,
        'rgba(85,65,55,.88)'
      );

      ctx.fillStyle = '#fff9e9';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillText(
        `${nearbyPortal.emoji} 再走一步即可前往${SCENES[nearbyPortal.to].name}`,
        cw / 2,
        ch - 35
      );

      ctx.restore();
    }
  }

  
  // ===== 不同探索場景的專屬地圖 =====
  if (S.exploreScene !== 'town') {
    const scene = S.exploreScene;
    const p = S.player;

    const backgrounds = {
      forest: ['#b8dba5', '#6d9d70'],
      beach: ['#f8e7b5', '#e8c98b'],
      flower: ['#d7edbd', '#a9d78e']
    };

    const colors = backgrounds[scene] || backgrounds.forest;
    const gradient = ctx.createLinearGradient(0, 0, 0, ch);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, cw, ch);

    // 森林場景
    if (scene === 'forest') {
      for (let i = 0; i < 16; i++) {
        const x = ((i * 137) % cw);
        const y = ((i * 83) % ch);

        ctx.fillStyle = '#8b6245';
        ctx.fillRect(x - 7, y + 12, 14, 30);

        ctx.fillStyle = i % 2 ? '#4e8959' : '#609e63';
        ctx.beginPath();
        ctx.arc(x, y, 25 + (i % 3) * 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#a8d18a';
        ctx.beginPath();
        ctx.arc(x - 8, y - 9, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#d5c39a';
      ctx.fillRect(cw * .36, 0, cw * .28, ch);
    }

    // 海邊場景
    if (scene === 'beach') {
      ctx.fillStyle = '#79cddd';
      ctx.fillRect(0, 0, cw, ch * .43);

      ctx.fillStyle = '#a5e3e5';
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.ellipse(
          (i * 113 + 40) % cw,
          30 + i * 13,
          42, 5, 0, 0, Math.PI * 2
        );
        ctx.fill();
      }

      ctx.fillStyle = '#fff0c9';
      ctx.fillRect(0, ch * .43, cw, ch * .57);

      ctx.fillStyle = '#e8d39e';
      ctx.fillRect(0, ch * .43, cw, 8);
    }

    // 花田場景
    if (scene === 'flower') {
      const flowerColors = [
        '#fff7e5', '#f4b8d0', '#f7d879', '#d9c1f5'
      ];

      for (let i = 0; i < 95; i++) {
        const x = (i * 71) % cw;
        const y = (i * 47) % ch;

        ctx.strokeStyle = '#679b58';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y + 5);
        ctx.lineTo(x, y + 15);
        ctx.stroke();

        ctx.fillStyle = flowerColors[i % flowerColors.length];
        for (let j = 0; j < 5; j++) {
          const a = j * Math.PI * 2 / 5;
          ctx.beginPath();
          ctx.arc(
            x + Math.cos(a) * 5,
            y + Math.sin(a) * 5,
            4, 0, Math.PI * 2
          );
          ctx.fill();
        }

        ctx.fillStyle = '#e9b95d';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = 'rgba(255,255,255,.25)';
      ctx.fillRect(cw * .35, 0, cw * .3, ch);
    }

    // 採集資源
    (SCENE_NODES[scene] || []).forEach(node => {
      if (isNodeGathered(node)) return;

      const x = (node.x + .5) * cw / W;
      const y = (node.y + .5) * ch / H;

      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '25px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.emoji, x, y);
    });

  // 繪製目前場景的返回入口
  drawPortalMarkers(scene);
    
    // 玩家角色
    const px = (p.x + .5) * cw / W;
    const py = (p.y + .5) * ch / H;

    ctx.fillStyle = 'rgba(70,60,50,.2)';
    ctx.beginPath();
    ctx.ellipse(px, py + 15, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e9aeb8';
    roundedRect(px - 11, py - 1, 22, 23, 7, '#e9aeb8');

    ctx.fillStyle = '#f3cda9';
    ctx.beginPath();
    ctx.arc(px, py - 10, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#76513f';
    ctx.beginPath();
    ctx.arc(px, py - 14, 11, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#59483d';
    ctx.fillText(p.name, px, py - 28);

    // 場景名稱
    ctx.fillStyle = 'rgba(255,250,240,.9)';
    roundedRect(12, 12, 145, 32, 12, 'rgba(255,250,240,.9)');

    ctx.fillStyle = '#59483d';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(SCENES[scene].emoji + ' ' + SCENES[scene].name, 23, 33);

    // 天氣與時間
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#59483d';
    ctx.fillText(getWeatherLabel() + '　' + getPhaseLabel(), cw - 14, 28);

    // 夜晚效果
    if (getDayPhase() === 'night') {
      ctx.fillStyle = 'rgba(35,45,85,.35)';
      ctx.fillRect(0, 0, cw, ch);
      ctx.font = '17px sans-serif';
      ctx.fillStyle = '#fff5c9';

      for (let i = 0; i < 24; i++) {
        ctx.fillText('✦', (i * 83) % cw, (i * 47) % ch);
      }
    }

    // 下雨效果
    if (getWeather() === 'rainy') {
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 1.5;

      for (let i = 0; i < 55; i++) {
        const x = (i * 71 + frame * 3) % cw;
        const y = (i * 43 + frame * 5) % ch;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 4, y + 12);
        ctx.stroke();
      }
    }

    return;
  }

  // 1. 地面底色
  ctx.fillStyle = '#a9d69a';
  ctx.fillRect(0, 0, cw, ch);

  // 草地細節
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const px = x * tw;
      const py = y * th;
      const tile = map[y][x];

      if (tile === 0 || tile === 5) {
        ctx.fillStyle = (x + y) % 3 === 0
          ? '#b1dba1'
          : '#a8d495';
        ctx.fillRect(px, py, tw, th);

        // 小草
        if ((x * 7 + y * 13) % 9 === 0) {
          ctx.strokeStyle = '#78b777';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(px + tw * .5, py + th * .7);
          ctx.lineTo(px + tw * .43, py + th * .52);
          ctx.moveTo(px + tw * .5, py + th * .7);
          ctx.lineTo(px + tw * .58, py + th * .49);
          ctx.stroke();
        }

        // 地面小花
        if ((x * 11 + y * 5) % 23 === 0) {
          ctx.fillStyle = '#fff3d9';
          ctx.beginPath();
          ctx.arc(px + tw * .7, py + th * .3, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e9b85f';
          ctx.beginPath();
          ctx.arc(px + tw * .7, py + th * .3, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 道路
      if (tile === 1) {
        ctx.fillStyle = '#e9d7b6';
        ctx.fillRect(px, py, tw, th);

        ctx.fillStyle = '#f4e6ca';
        ctx.fillRect(px + 2, py + 2, tw - 4, th - 4);

        ctx.strokeStyle = '#ddc8a6';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 2, py + 2, tw - 4, th - 4);

        // 石磚小紋理
        ctx.fillStyle = '#d8c29f';
        if ((x + y) % 2 === 0) {
          ctx.fillRect(px + tw * .25, py + th * .45, 3, 2);
        } else {
          ctx.fillRect(px + tw * .68, py + th * .65, 3, 2);
        }
      }

      // 水面
      if (tile === 2) {
        ctx.fillStyle = '#8ed1dc';
        ctx.fillRect(px, py, tw, th);

        ctx.strokeStyle = '#d4f5ef';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px + tw * .2, py + th * .4);
        ctx.lineTo(px + tw * .75, py + th * .4);
        ctx.moveTo(px + tw * .35, py + th * .7);
        ctx.lineTo(px + tw * .8, py + th * .7);
        ctx.stroke();
      }
    }
  }

  // 2. 裝飾小石頭
  const stones = [
    [8, 3], [16, 4], [25, 10],
    [4, 11], [16, 16], [25, 17]
  ];

  stones.forEach(([x, y]) => {
    const px = (x + .5) * tw;
    const py = (y + .5) * th;

    ctx.fillStyle = '#8eaa83';
    ctx.beginPath();
    ctx.ellipse(px, py + 5, tw * .18, th * .1, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#dedbd0';
    ctx.beginPath();
    ctx.ellipse(px, py, tw * .17, th * .12, -.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3. 花朵
  FLOWERS.forEach(([x, y], i) => {
    const px = (x + .5) * tw;
    const py = (y + .5) * th;

    ctx.fillStyle = '#6d9d5e';
    ctx.fillRect(px - 1, py, 2, th * .2);

    const colors = ['#fff4d9', '#f6c7d7', '#f8e6a5', '#e8d5fa'];
    ctx.fillStyle = colors[i % colors.length];

    for (let j = 0; j < 5; j++) {
      const angle = j * Math.PI * 2 / 5;
      ctx.beginPath();
      ctx.arc(
        px + Math.cos(angle) * 4,
        py + Math.sin(angle) * 4,
        3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.fillStyle = '#e6b95f';
    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // 4. 樹木：樹影、樹幹、分層樹冠
  TREES.forEach(([x, y], i) => {
    const px = (x + .5) * tw;
    const py = (y + .5) * th;

    // 地面陰影
    ctx.fillStyle = 'rgba(66,93,57,.19)';
    ctx.beginPath();
    ctx.ellipse(px + 3, py + th * .27, tw * .43, th * .2, 0, 0, Math.PI * 2);
    ctx.fill();

    // 樹幹
    roundedRect(
      px - tw * .09,
      py + th * .05,
      tw * .18,
      th * .4,
      3,
      '#9b6948'
    );

    // 樹冠底層
    ctx.fillStyle = '#5b985c';
    ctx.beginPath();
    ctx.arc(px, py - th * .04, tw * .42, 0, Math.PI * 2);
    ctx.fill();

    // 樹冠主體
    ctx.fillStyle = i % 2 ? '#75b66d' : '#80bd75';
    ctx.beginPath();
    ctx.arc(px - tw * .1, py - th * .13, tw * .32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#a0d18b';
    ctx.beginPath();
    ctx.arc(px - tw * .18, py - th * .23, tw * .13, 0, Math.PI * 2);
    ctx.fill();

    // 樹冠小亮點
    ctx.fillStyle = '#c4dfa0';
    ctx.beginPath();
    ctx.arc(px + tw * .12, py - th * .25, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  // 5. 建築物
  BUILDINGS.forEach((b, i) => {
    const x = b.x * tw;
    const y = b.y * th;
    const w = b.w * tw;
    const h = b.h * th;

    const roofColors = ['#d77f79', '#8e9fc9', '#bd8d76', '#d6a66d'];
    const wallColors = ['#ffe8cc', '#f8e5e8', '#fff0d8', '#f8edcf'];

    // 建築陰影
    ctx.fillStyle = 'rgba(75,64,49,.2)';
    roundedRect(x - 3, y + 8, w + 8, h + 5, 7, 'rgba(75,64,49,.2)');

    // 房屋牆面
    roundedRect(x, y, w, h, 5, wallColors[i]);

    // 屋頂
    ctx.fillStyle = roofColors[i];
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 12);
    ctx.lineTo(x + w / 2, y - 18);
    ctx.lineTo(x + w + 9, y + 12);
    ctx.closePath();
    ctx.fill();

    // 屋頂邊線
    ctx.strokeStyle = '#fff2dc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 12);
    ctx.lineTo(x + w / 2, y - 18);
    ctx.lineTo(x + w + 9, y + 12);
    ctx.stroke();

    // 屋頂窗戶：夜晚亮起暖黃色燈光
const isNight = getDayPhase() === 'night';

ctx.save();

if (isNight) {
  ctx.shadowColor = '#ffd66e';
  ctx.shadowBlur = 18;
}

ctx.fillStyle = isNight ? '#ffe08a' : '#fff0cf';
ctx.beginPath();
ctx.arc(x + w / 2, y + 2, 5, 0, Math.PI * 2);
ctx.fill();

ctx.restore();

    // 左右窗戶
    const winY = y + h * .43;

   [x + w * .2, x + w * .8].forEach(wx => {
  // 夜晚窗戶暖光
  ctx.save();

  if (isNight) {
    ctx.shadowColor = '#ffd36b';
    ctx.shadowBlur = 20;
  }

  roundedRect(
    wx - 7,
    winY - 7,
    14,
    16,
    3,
    isNight ? '#ffdc86' : '#a9d7dc'
  );

  ctx.restore();
      ctx.strokeStyle = '#fff8e8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wx, winY - 7);
      ctx.lineTo(wx, winY + 9);
      ctx.moveTo(wx - 7, winY + 1);
      ctx.lineTo(wx + 7, winY + 1);
      ctx.stroke();
    });

    // 門
    roundedRect(
      x + w * .42,
      y + h * .48,
      w * .16,
      h * .52,
      4,
      '#a87959'
    );

    ctx.fillStyle = '#f8d77c';
    ctx.beginPath();
    ctx.arc(x + w * .55, y + h * .75, 2, 0, Math.PI * 2);
    ctx.fill();

    // 建築招牌
    roundedRect(
      x + w * .22,
      y - 5,
      w * .56,
      15,
      5,
      '#fffaf0'
    );

    ctx.fillStyle = '#745746';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.name, x + w / 2, y + 6);

    // 建築圖示
    ctx.font = `${Math.min(tw * .65, 23)}px sans-serif`;
    ctx.fillText(b.emoji, x + w / 2, y + h * .43);
  });

  // 繪製小鎮的三個探索入口
  drawPortalMarkers('town');
  
  // 6. NPC 居民
  Object.entries(NPCS).forEach(([id, n], i) => {
    const px = (n.x + .5) * tw;
    const py = (n.y + .5) * th;

    // 腳下陰影
    ctx.fillStyle = 'rgba(65,65,55,.2)';
    ctx.beginPath();
    ctx.ellipse(px, py + 9, tw * .31, th * .12, 0, 0, Math.PI * 2);
    ctx.fill();

    // 居民底色圓
    ctx.fillStyle = '#fff8e9';
    ctx.beginPath();
    ctx.arc(px, py, tw * .39, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = n.color;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 居民表情圖示
    ctx.font = `${tw * .55}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(n.emoji, px, py + 1);

    // 名字標籤
    const label = n.name;
    ctx.font = 'bold 10px sans-serif';
    const labelW = ctx.measureText(label).width + 12;

    roundedRect(
      px - labelW / 2,
      py + th * .43,
      labelW,
      15,
      7,
      'rgba(255,250,240,.94)'
    );

    ctx.fillStyle = '#624d40';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px, py + th * .43 + 7);
  });

  // 7. 玩家角色動畫
  const p = S.player;
  const walking = frame % 8 < 4 ? 1 : -1;
  const bob = Math.sin(frame / 3) * 1.8;

  const px = (p.x + .5) * tw;
  const py = (p.y + .5) * th + bob;

  // 玩家陰影
  ctx.fillStyle = 'rgba(65,65,55,.23)';
  ctx.beginPath();
  ctx.ellipse(
    px,
    py + th * .28,
    tw * .29,
    th * .12,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // 腳
  ctx.strokeStyle = '#795b4c';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();

  ctx.moveTo(px - tw * .09, py + th * .15);
  ctx.lineTo(px - tw * .11 + walking * tw * .04, py + th * .32);

  ctx.moveTo(px + tw * .09, py + th * .15);
  ctx.lineTo(px + tw * .11 - walking * tw * .04, py + th * .32);
  ctx.stroke();

  // 身體
  roundedRect(
    px - tw * .23,
    py - th * .02,
    tw * .46,
    th * .27,
    7,
    '#e9aeb8'
  );

  // 衣服裝飾
  ctx.fillStyle = '#fff3e6';
  ctx.beginPath();
  ctx.arc(px, py + th * .07, 3, 0, Math.PI * 2);
  ctx.fill();

  // 頭部
  ctx.fillStyle = '#f3cda9';
  ctx.beginPath();
  ctx.arc(px, py - th * .16, tw * .22, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#9a7259';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 頭髮
  ctx.fillStyle = '#76513f';
  ctx.beginPath();
  ctx.arc(px, py - th * .24, tw * .22, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(
    px - tw * .22,
    py - th * .23,
    tw * .09,
    th * .11
  );
  ctx.fillRect(
    px + tw * .13,
    py - th * .23,
    tw * .09,
    th * .11
  );

  // 眼睛方向
  ctx.fillStyle = '#493a33';

  if (p.dir === 'down') {
    ctx.beginPath();
    ctx.arc(px - tw * .075, py - th * .13, 2, 0, Math.PI * 2);
    ctx.arc(px + tw * .075, py - th * .13, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.dir === 'left' || p.dir === 'right') {
    ctx.beginPath();
    ctx.arc(
      px + (p.dir === 'left' ? -tw * .09 : tw * .09),
      py - th * .13,
      2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // 玩家名字
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#59483d';
  ctx.fillText(p.name, px, py - th * .43);

  // 8. 最近可互動對象提示
  const near = nearest();

  if (near) {
    const nx = (near.x + .5) * tw;
    const ny = (near.y + .5) * th;

    const pulse = 1 + Math.sin(frame / 5) * .06;

    ctx.strokeStyle = '#fff7d9';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 4]);

    ctx.beginPath();
    ctx.arc(nx, ny, tw * .65 * pulse, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([]);

    // 互動提示小星星
    ctx.fillStyle = '#fff2a8';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('✦', nx + tw * .4, ny - th * .55);
  }

    // 小鎮下雨效果
  if (getWeather() === 'rainy') {
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 1.5;

    for (let i = 0; i < 65; i++) {
      const x = (i * 71 + frame * 3) % cw;
      const y = (i * 43 + frame * 5) % ch;

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 4, y + 12);
      ctx.stroke();
    }

    // 雨天柔和的灰藍色氛圍
    ctx.fillStyle = 'rgba(90,110,130,.08)';
    ctx.fillRect(0, 0, cw, ch);
  }
}

function animate(t){if(t-lastFrame>110){frame++;draw();lastFrame=t}requestAnimationFrame(animate)}
function renderStats(){let p=S.player;$('#worldStatus').textContent =
  `${getPhaseLabel()}・${getWeatherLabel()}`;$('#dayTime').textContent=`第 ${p.day} 天・${String(p.hour).padStart(2,'0')}:00` ;$('#coinTop').textContent=`◈ ${p.money}`;$('#sideName').textContent=p.name;$('#sideLevel').textContent=`Lv.${p.level} 新手居民`;$('#xpBar').style.width=`${p.exp/(p.level*100)*100}%` ;$('#xpText').textContent=`${p.exp} / ${p.level*100} EXP`;$('#datePill').textContent=`DAY ${String(p.day).padStart(2,'0')}`;$('#locationPill').textContent=p.location;$('#homeStats').innerHTML=[['⚡','體力',p.energy],['🍎','飢餓',p.hunger],['💗','心情',p.mood],['🌿','健康',p.health]].map(([ic,n,v])=>`<div class="stat-card"><small>${ic} ${n}</small><strong>${v}<small> / 100</small></strong><div class="meter"><i style="width:${v}%"></i></div></div>`).join('');$('#nearbyInfo').textContent=nearest()?`附近是${nearest().name}，按下互動就能打招呼！`:`你正站在${p.location}，四處看看也許會有新發現。`;$('#profileName').textContent=p.name;$('#profileLevel').textContent=`Lv.${p.level}・${p.exp} EXP`;$('#profileStats').innerHTML=`<p>◈ ${p.money} 生活幣</p><p>📅 第 ${p.day} 天</p><p>📍 ${p.location}</p>`;$('#nameInput').value=p.name;$('#profileStats').dataset.x='1';$('#profileStats').insertAdjacentHTML('beforeend','')}
function renderQuests(){let qs=S.quests.filter(q=>questFilter==='all'||q.status===questFilter);$('#questList').innerHTML=qs.length?qs.map(q=>`<article class="quest-card"><span class="date-pill">${{available:'可接取',active:'進行中',completed:'已完成'}[q.status]||q.status}</span><h3>${esc(q.title)}</h3><p>${esc(q.story||q.goal)}</p><p><b>目標：</b>${esc(q.goal)}</p>${q.steps?.length?`<p>${q.steps.map(esc).join(' → ')}</p>`:''}<div class="reward">獎勵：◈ ${q.reward_money}　✦ ${q.reward_exp} EXP</div>${q.status==='available'?`<button class="soft-btn" data-accept="${q.id}">接取任務</button>`:''}${q.status==='active'?`<button class="primary-btn" data-complete="${q.id}">完成並評價</button>`:''}</article>`).join(''):'<div class="panel">目前沒有符合條件的任務。</div>';$('#homeQuests').innerHTML=S.quests.filter(q=>q.status!=='completed').slice(0,3).map(q=>`<div class="quest-mini"><span>${esc(q.title)}</span><small>${q.status==='active'?'進行中':'待接取'}</small></div>`).join('')||'<p class="muted">今天沒有待辦任務，享受悠閒時光吧！</p>'}

function renderResidents() {
  $('#residentGrid').innerHTML =
    Object.entries(NPCS).map(([id, n]) => {
      const a = S.affinity[id] || 0;
      const meta = getNpcMeta(id);
      const stage = npcStage(a);

      return `
        <article class="resident-tile">
          <div class="resident-emoji">${n.emoji}</div>

          <div style="flex:1">
            <h3>${n.name}</h3>

            <small>
              ${n.species}・${stage}
            </small>

            <div class="affinity">
              <i style="width:${a}%"></i>
            </div>

            <small>
              💗 ${a}/100
              ・聊天 ${meta.interaction_count} 次
            </small>

            <button class="text-btn" data-resident="${id}">
              前往聊天 →
            </button>
          </div>
        </article>
      `;
    }).join('');
}

function renderBag(){$('#inventoryGrid').innerHTML=Object.entries(ITEMS).map(([id,it])=>`<div class="item-card"><div class="item-icon">${it.emoji}</div><b>${it.name}</b><small>持有 ${S.inventory[id]||0}</small>${it.type==='food'?`<button data-eat="${id}" ${!S.inventory[id]?'disabled':''}>使用</button>`:''}</div>`).join('');$('#bagCount').textContent=Object.values(S.inventory).reduce((a,b)=>a+b,0)+' 件';$('#shopList').innerHTML=Object.entries(ITEMS).map(([id,it])=>`<div class="quest-mini"><span>${it.emoji} ${it.name}　$${it.price}</span><button class="text-btn" data-buy="${id}">購買</button></div>`).join('')}
function renderLog(){$('#gameLog').innerHTML=S.log.slice(0,15).map(l=>`<div class="log-row">DAY ${l.day}・${String(l.hour).padStart(2,'0')}:00　${esc(l.message)}</div>`).join('')}
function refreshAll(){renderStats();renderQuests();renderResidents();renderBag();renderLog();draw()}
function goto(page){$$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${page}`));$$('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===page));if(page==='town')draw();window.scrollTo({top:0,behavior:'smooth'})}
$$('.nav-btn').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.page)));$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>goto(b.dataset.goto)));
$$('[data-move]').forEach(b=>b.addEventListener('click',()=>move(b.dataset.move)));$$('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));$('#interactBtn').onclick=interact;$('#closeInteraction').onclick=()=>{$('#interactionPanel').innerHTML='<div class="panel-head"><h3>💬 小鎮互動</h3><button class="text-btn" id="closeInteraction">收起</button></div><p class="muted">靠近 NPC 或建築物後，這裡會出現互動內容。</p>';$('#closeInteraction').onclick=()=>{};};
$('#modalClose').onclick=closeModal;$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});$('#modalContent').addEventListener('click',e=>{let t=e.target.closest('button');if(!t)return;if(t.dataset.talk)npcTalk(t.dataset.talk);if(t.dataset.gift)openGift();if(t.dataset.give)giveGift(t.dataset.give);
if (t.dataset.npcEvent && activeNpc) {
  showNpcEvents(activeNpc);
}

if (t.dataset.claimNpcEvent && activeNpc) {
  claimNpcEvent(t.dataset.claimNpcEvent);
}
if(t.dataset.action)action(t.dataset.action)});
document.addEventListener('click', e => {
  let t = e.target.closest('button');
  if (!t) return;

  if (t.dataset.buy) buy(t.dataset.buy);
  if (t.dataset.accept) acceptQuest(Number(t.dataset.accept));

  if (t.dataset.complete) {
    let q = S.quests.find(q => q.id === Number(t.dataset.complete));
    if (q) completeQuest(q.id);
  }

  if (t.dataset.eat) eat(t.dataset.eat);

  if (t.dataset.resident) {
    goto('town');
    let id = t.dataset.resident;
    S.player.x = NPCS[id].x + (NPCS[id].x < 15 ? 1 : -1);
    S.player.y = NPCS[id].y;
    locate();
    draw();
    openNpc(id);
  }

  if (t.dataset.eventChoice) {
    chooseEvent(Number(t.dataset.eventChoice));
  }

  // 場景切換
  if (t.dataset.scene) {
    changeScene(t.dataset.scene);
  }
});
$('#generateQuestBtn').onclick=generateQuest;$('#advisorBtn').onclick=askAdvisor;$('#eventBtn').onclick=newEvent;$$('.quest-tabs button').forEach(b=>b.onclick=()=>{$$('.quest-tabs button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');questFilter=b.dataset.filter;renderQuests()});$('#nameSave').onclick=()=>{S.player.name=$('#nameInput').value.trim()||'小星';refreshAll();save(true);toast('暱稱更新完成！')};$('#soundToggle').onclick=()=>{S.sound=!S.sound;$('#soundToggle').textContent=S.sound?'🔊':'🔇';toast(S.sound?'語音效果已開啟':'語音效果已關閉');save(true)};
function saveFile(){save(true);let blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='my_little_life_save.json';a.click();URL.revokeObjectURL(a.href)}$('#saveBtn').onclick=()=>save();$('#saveBtn2').onclick=()=>save();$('#exportSave').onclick=saveFile;$('#importSave').onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let data=JSON.parse(r.result);if(!data.player||!data.inventory||!data.quests)throw Error();S=Object.assign(initial(),data);refreshAll();save(true);toast('存檔匯入成功！')}catch{toast('存檔格式不正確，無法匯入。')}};r.readAsText(f)};$('#resetGame').onclick=()=>{if(confirm('確定重新開始？目前瀏覽器存檔將被覆蓋。')){S=initial();refreshAll();save(true);goto('home');toast('已開始新的小鎮生活。')}};
$('#checkApi').onclick = async () => {
  const status = $('#apiStatus');
  status.textContent = '正在檢查 AI 連線…';

  try {
    const response = await fetch(
      `${MLL_API_BASE}/health`,
      { cache: 'no-store' }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!data.ok) {
      throw new Error('後端回應異常');
    }

    status.textContent =
      `✅ 連線成功：${data.service}（${data.model}）`;

  } catch (error) {
    status.textContent =
      `❌ 連線失敗：${error.message}`;
  }
};
document.addEventListener('keydown',e=>{if(!$('#modal').classList.contains('hidden')){if(e.key==='Escape')closeModal();return}let k=e.key.toLowerCase(),d={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'}[k];if(d){e.preventDefault();move(d)}if(k==='e'||k===' '){e.preventDefault();interact()}});
renderStats();refreshAll();$('#soundToggle').textContent=S.sound?'🔊':'🔇';requestAnimationFrame(animate);setInterval(()=>save(true),15000);
})();
