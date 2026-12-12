// Gift Drop — frontend prototype. Rewards and balances are demo-only until a trusted backend is connected.
const tg = window.Telegram?.WebApp;
tg?.ready(); tg?.expand();
const state={balance:1000,inventory:[],lastFreeDay:null};
const cases=[
 {id:'starter',name:'Стартовый',emoji:'🎁',price:0,desc:'Бесплатный ежедневный кейс',free:true},
 {id:'blue',name:'Голубой',emoji:'🩵',price:150,desc:'Яркие коллекционные находки'},
 {id:'royal',name:'Королевский',emoji:'👑',price:400,desc:'Шанс на эпические редкости'}
];
const gifts=[
 {name:'Звёздочка',emoji:'⭐',rarity:'Обычный',weight:48},
 {name:'Сердце',emoji:'💙',rarity:'Обычный',weight:25},
 {name:'Роза',emoji:'🌹',rarity:'Необычный',weight:15},
 {name:'Кристалл',emoji:'💎',rarity:'Редкий',weight:8},
 {name:'Золотая корона',emoji:'👑',rarity:'Эпический',weight:3},
 {name:'Сияющий кубок',emoji:'🏆',rarity:'Легендарный',weight:1}
];
const $=id=>document.getElementById(id);
function renderCases(){ $('cases').innerHTML=cases.map(c=>`<article class="case-card" data-preview="${c.id}" tabindex="0" role="button" aria-label="Посмотреть содержимое кейса ${c.name}"><div class="case-emoji">${c.emoji}</div><h3>${c.name}</h3><p>${c.desc}</p><button class="primary" type="button">${c.free?'Бесплатно':`◆ ${c.price}`}</button></article>`).join('');document.querySelectorAll('[data-preview]').forEach(card=>{card.addEventListener('click',()=>showCasePreview(card.dataset.preview));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showCasePreview(card.dataset.preview)}})}); }
function showCasePreview(id){const c=cases.find(x=>x.id===id);if(!c)return;$('preview-title').textContent=c.name;$('preview-price').textContent=c.free?'Бесплатно':`◆ ${c.price} монет`;$('preview-desc').textContent=c.free?'Ежедневный бесплатный кейс':'Возможные виртуальные награды из этого кейса';$('preview-drops').innerHTML=gifts.map(g=>{const chance=(g.weight/gifts.reduce((s,x)=>s+x.weight,0)*100);return `<div class="drop-item"><span class="drop-emoji">${g.emoji}</span><span class="drop-name">${g.name}<small>${g.rarity}</small></span><b class="drop-chance">${chance<1?chance.toFixed(1):chance.toFixed(0)}%</b></div>`}).join('');$('preview-open').dataset.case=id;$('case-preview-modal').classList.remove('hidden');}
function pickGift(){const total=gifts.reduce((s,g)=>s+g.weight,0);let n=Math.random()*total;return gifts.find(g=>(n-=g.weight)<0)||gifts[0]}
function openCase(id){const c=cases.find(x=>x.id===id);if(!c)return;if(c.free){const day=new Date().toISOString().slice(0,10);if(state.lastFreeDay===day){alert('Бесплатный кейс уже открыт сегодня.');return}state.lastFreeDay=day}else{if(state.balance<c.price){alert('Недостаточно виртуальных монет.');return}state.balance-=c.price}const gift=pickGift();state.inventory.unshift({...gift,at:Date.now()});$('result-icon').textContent=gift.emoji;$('result-name').textContent=gift.name;$('result-rarity').textContent=gift.rarity;$('result-modal').classList.remove('hidden');render();}
function render(){ $('balance').textContent=state.balance.toLocaleString('ru-RU');$('item-count').textContent=`${state.inventory.length} предметов`;if(!state.inventory.length){$('inventory').innerHTML='<div class="empty">🎁<b>Пока пусто</b><span>Открой первый кейс, чтобы получить подарок.</span></div>'}else{$('inventory').innerHTML='<div class="inventory-grid">'+state.inventory.map(g=>`<div class="item"><span>${g.emoji}</span><b>${g.name}</b><small>${g.rarity}</small></div>`).join('')+'</div>'}}
$('free-open').addEventListener('click',()=>showCasePreview('starter'));$('preview-close').addEventListener('click',()=>$('case-preview-modal').classList.add('hidden'));$('preview-open').addEventListener('click',()=>{const id=$('preview-open').dataset.case;$('case-preview-modal').classList.add('hidden');openCase(id)});$('case-preview-modal').addEventListener('click',e=>{if(e.target===$('case-preview-modal'))$('case-preview-modal').classList.add('hidden')});$('close-modal').addEventListener('click',()=>$('result-modal').classList.add('hidden'));$('claim').addEventListener('click',()=>$('result-modal').classList.add('hidden'));$('collection-nav').addEventListener('click',()=>$('inventory').scrollIntoView({behavior:'smooth'}));$('profile-nav').addEventListener('click',()=>alert('Профиль и Telegram-авторизация подключаются на следующем этапе.'));
renderCases();render();