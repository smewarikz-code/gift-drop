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
function renderCases(){ $('cases').innerHTML=cases.map(c=>`<article class="case-card"><div class="case-emoji">${c.emoji}</div><h3>${c.name}</h3><p>${c.desc}</p><button class="primary" data-case="${c.id}">${c.free?'Открыть':`◆ ${c.price}`}</button></article>`).join('');document.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.case))); }
function pickGift(){const total=gifts.reduce((s,g)=>s+g.weight,0);let n=Math.random()*total;return gifts.find(g=>(n-=g.weight)<0)||gifts[0]}
function openCase(id){const c=cases.find(x=>x.id===id);if(!c)return;if(c.free){const day=new Date().toISOString().slice(0,10);if(state.lastFreeDay===day){alert('Бесплатный кейс уже открыт сегодня.');return}state.lastFreeDay=day}else{if(state.balance<c.price){alert('Недостаточно виртуальных монет.');return}state.balance-=c.price}const gift=pickGift();state.inventory.unshift({...gift,at:Date.now()});$('result-icon').textContent=gift.emoji;$('result-name').textContent=gift.name;$('result-rarity').textContent=gift.rarity;$('result-modal').classList.remove('hidden');render();}
function render(){ $('balance').textContent=state.balance.toLocaleString('ru-RU');$('item-count').textContent=`${state.inventory.length} предметов`;if(!state.inventory.length){$('inventory').innerHTML='<div class="empty">🎁<b>Пока пусто</b><span>Открой первый кейс, чтобы получить подарок.</span></div>'}else{$('inventory').innerHTML='<div class="inventory-grid">'+state.inventory.map(g=>`<div class="item"><span>${g.emoji}</span><b>${g.name}</b><small>${g.rarity}</small></div>`).join('')+'</div>'}}
$('free-open').addEventListener('click',()=>openCase('starter'));$('close-modal').addEventListener('click',()=>$('result-modal').classList.add('hidden'));$('claim').addEventListener('click',()=>$('result-modal').classList.add('hidden'));$('collection-nav').addEventListener('click',()=>$('inventory').scrollIntoView({behavior:'smooth'}));$('profile-nav').addEventListener('click',()=>alert('Профиль и Telegram-авторизация подключаются на следующем этапе.'));
renderCases();render();

// Demonstration catalog. Live Telegram inventory requires a trusted server calling getAvailableGifts.
const catalogItems=[
 {name:'Подарок Telegram',emoji:'🎁',kind:'regular',rarity:'Обычный',detail:'Стандартные подарки, доступные для отправки ботом'},
 {name:'Лимитированный подарок',emoji:'🎀',kind:'regular',rarity:'Редкий',detail:'Ограниченный выпуск; наличие меняется'},
 {name:'Коллекционный подарок',emoji:'💎',kind:'collectible',rarity:'Эпический',detail:'Уникальные модели, символы и оформление'},
 {name:'Уникальный подарок',emoji:'👑',kind:'collectible',rarity:'Легендарный',detail:'Коллекционный предмет с индивидуальными атрибутами'},
 {name:'Коллекционный фон',emoji:'🌌',kind:'collectible',rarity:'Редкий',detail:'Варианты оформления фона'},
 {name:'Коллекционный символ',emoji:'🔮',kind:'collectible',rarity:'Эпический',detail:'Разные символы и уровни редкости'}
];
let catalogKind='all',catalogRarity='all';
function renderCatalog(){const q=($('catalog-search')?.value||'').trim().toLowerCase();const items=catalogItems.filter(g=>(catalogKind==='all'||g.kind===catalogKind)&&(catalogRarity==='all'||g.rarity===catalogRarity)&&(`${g.name} ${g.detail} ${g.rarity}`).toLowerCase().includes(q));$('gift-catalog-grid').innerHTML=items.length?items.map(g=>`<article class="catalog-card"><div class="catalog-art">${g.emoji}</div><div class="catalog-meta"><b>${g.name}</b><span class="rarity-tag">${g.rarity}</span><small>${g.detail}</small><em>${g.kind==='regular'?'Обычный':'Коллекционный'}</em></div></article>`).join(''):'<div class="catalog-empty">Ничего не найдено. Попробуй изменить поиск или фильтр.</div>';}
document.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{catalogKind=b.dataset.kind;document.querySelectorAll('[data-kind]').forEach(x=>x.classList.toggle('active',x===b));renderCatalog()}));
document.querySelectorAll('[data-rarity]').forEach(b=>b.addEventListener('click',()=>{catalogRarity=b.dataset.rarity;document.querySelectorAll('[data-rarity]').forEach(x=>x.classList.toggle('active',x===b));renderCatalog()}));
$('catalog-search').addEventListener('input',renderCatalog);
renderCatalog();
