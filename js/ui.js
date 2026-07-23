// === IDLE UNIVERSE - UI Controller ===

const game = new IdleGame();
let activeTab = 'hero';
let saveInterval;

// === INIT ===
function init() {
    setupHeroSprite();
    setupEnemySprite();
    setupNavigation();
    setupUpgradeButtons();
    setupBossButton();
    setupPrestige();
    setupSkills();
    setupShop();
    setupLootPopup();
    setupSummon();

    // Pre-load some items for demo if inventory is empty
    if (game.inventory.length === 0 && game.equipment.weapon === null) {
        game.inventory.push({ ...ALL_ITEMS.find(i => i.id === 'flamebrand') });
        game.inventory.push({ ...ALL_ITEMS.find(i => i.id === 'mithril_coat') });
        game.inventory.push({ ...ALL_ITEMS.find(i => i.id === 'pendant_of_wisdom') });
        game.inventory.push({ ...ALL_ITEMS.find(i => i.id === 'iron_longsword') });
        game.inventory.push({ ...ALL_ITEMS.find(i => i.id === 'cloak_of_elvenkind') });
        game.equipItem(0); // equip flamebrand
    }

    // Game loop
    requestAnimationFrame(gameLoop);

    // Auto-save every 30 seconds
    saveInterval = setInterval(() => game.saveGame(), 30000);

    // Save on page close
    window.addEventListener('beforeunload', () => game.saveGame());

    updateUI();
}

// === GAME LOOP ===
let lastFrame = Date.now();
function gameLoop() {
    const now = Date.now();
    const dt = Math.min((now - lastFrame) / 1000, 0.1); // Cap at 100ms
    lastFrame = now;

    game.tick(dt);
    updateUI();

    requestAnimationFrame(gameLoop);
}

// === UPDATE UI ===
function updateUI() {
    // Resources
    document.getElementById('gold-value').textContent = formatNumber(game.resources.gold);
    document.getElementById('gems-value').textContent = formatNumber(game.resources.gems);
    document.getElementById('xp-value').textContent = formatNumber(game.hero.xp) + '/' + formatNumber(game.hero.xpToNext);

    // Stage
    document.getElementById('stage-value').textContent = game.stage + '-' + game.substage;

    // Hero
    document.getElementById('hero-level').textContent = 'Lv. ' + game.hero.level;
    const heroHpPct = Math.max(0, (game.hero.hp / game.hero.maxHp) * 100);
    document.getElementById('hero-hp-fill').style.width = heroHpPct + '%';
    document.getElementById('hero-hp-text').textContent = formatNumber(game.hero.hp) + '/' + formatNumber(game.hero.maxHp);

    // Enemy
    if (game.currentEnemy) {
        document.getElementById('enemy-name').textContent =
            (game.isBossFight ? '👑 ' : '') + game.currentEnemy.name;
        const enemyHpPct = Math.max(0, (game.currentEnemy.hp / game.currentEnemy.maxHp) * 100);
        document.getElementById('enemy-hp-fill').style.width = enemyHpPct + '%';
        document.getElementById('enemy-hp-text').textContent =
            formatNumber(Math.max(0, game.currentEnemy.hp)) + '/' + formatNumber(game.currentEnemy.maxHp);
        document.getElementById('enemy-count').textContent =
            game.isBossFight ?
                'BOSS - ' + Math.ceil(Math.max(0, game.bossTimer)) + 's' :
                (game.enemiesKilled + 1) + '/' + game.enemiesPerStage;

        // Update enemy sprite
        const enemySprite = document.getElementById('enemy-sprite');
        const newSvg = getEnemySVG(game.currentEnemy.type, game.currentEnemy.color);
        if (enemySprite.dataset.currentEnemy !== game.currentEnemy.name) {
            enemySprite.innerHTML = newSvg;
            enemySprite.dataset.currentEnemy = game.currentEnemy.name;
        }
    }

    // DPS
    document.getElementById('dps-value').textContent = 'DPS: ' + formatNumber(game.getDPS());
    document.getElementById('idle-earnings').textContent = 'Idle: +' + formatNumber(game.getGoldRate()) + '/s';

    // Boss button state
    const bossBtn = document.getElementById('boss-btn');
    if (game.isBossFight) {
        bossBtn.textContent = '⏱️ ' + Math.ceil(Math.max(0, game.bossTimer)) + 's';
        bossBtn.classList.add('fighting');
    } else {
        bossBtn.textContent = '⚔️ BOSS';
        bossBtn.classList.remove('fighting');
    }

    // Update active tab content
    if (activeTab === 'hero') updateHeroTab();
    else if (activeTab === 'equipment') updateEquipmentTab();
    else if (activeTab === 'skills') updateSkillsTab();
    else if (activeTab === 'summon') {} // static content
    else if (activeTab === 'prestige') updatePrestigeTab();
    else if (activeTab === 'shop') updateShopTab();
}

// === HERO SPRITE ===
function setupHeroSprite() {
    document.getElementById('hero-sprite').innerHTML = HERO_SVG;
}

function setupEnemySprite() {
    if (game.currentEnemy) {
        document.getElementById('enemy-sprite').innerHTML =
            getEnemySVG(game.currentEnemy.type, game.currentEnemy.color);
    }
}

// === NAVIGATION ===
function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            activeTab = tab;

            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            document.getElementById('tab-' + tab).classList.add('active');
        });
    });
}

// === HERO TAB ===
function setupUpgradeButtons() {
    document.querySelectorAll('.upgrade-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const stat = btn.dataset.stat;
            game.upgradeStat(stat);
        });
    });
}

function updateHeroTab() {
    document.getElementById('stat-atk').textContent = formatNumber(game.getTotalStat('atk'));
    document.getElementById('stat-def').textContent = formatNumber(game.getTotalStat('def'));
    document.getElementById('stat-hp').textContent = formatNumber(game.hero.maxHp);
    document.getElementById('stat-spd').textContent = game.hero.spd.toFixed(2);
    document.getElementById('stat-crit').textContent = game.getTotalStat('crit').toFixed(0) + '%';

    document.querySelectorAll('.upgrade-btn').forEach(btn => {
        const stat = btn.dataset.stat;
        const cost = game.upgradeCosts[stat];
        btn.querySelector('.upgrade-cost').textContent = formatNumber(cost) + 'g';
        btn.disabled = game.resources.gold < cost;
    });
}

// === EQUIPMENT TAB ===
function updateEquipmentTab() {
    for (const slot in game.equipment) {
        const el = document.getElementById('slot-' + slot);
        const item = game.equipment[slot];
        const iconEl = el.querySelector('.equip-icon');
        const nameEl = el.querySelector('.equip-name');

        if (item) {
            iconEl.innerHTML = getItemSVG(item);
            iconEl.style.borderStyle = 'solid';
            iconEl.style.borderColor = RARITY[item.rarity].color;
            nameEl.textContent = item.name;
            nameEl.style.color = RARITY[item.rarity].color;
            el.classList.add('equipped');
        } else {
            iconEl.innerHTML = getSlotPlaceholder(slot);
            iconEl.style.borderStyle = 'dashed';
            iconEl.style.borderColor = '#666';
            nameEl.textContent = slot.charAt(0).toUpperCase() + slot.slice(1);
            nameEl.style.color = '#aaa';
            el.classList.remove('equipped');
        }
    }

    // Inventory list
    const invList = document.getElementById('inventory-list');
    invList.innerHTML = '';

    if (game.inventory.length === 0) {
        invList.innerHTML = '<div style="text-align:center;color:#666;padding:20px;">No items yet. Kill enemies to find loot!</div>';
        return;
    }

    game.inventory.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'inventory-item';
        div.innerHTML = `
            <div class="inv-icon" style="border: 2px solid ${RARITY[item.rarity].color}">${getItemSVG(item)}</div>
            <div class="inv-info">
                <div class="inv-name" style="color:${RARITY[item.rarity].color}">${item.name}</div>
                <div class="inv-stats">${getItemStatText(item)}</div>
            </div>
            <button class="inv-equip-btn" data-idx="${idx}">Equip</button>
        `;
        div.querySelector('.inv-equip-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            game.equipItem(idx);
        });
        invList.appendChild(div);
    });
}

function getSlotPlaceholder(slot) {
    const placeholders = {
        weapon: '⚔️',
        armor: '🛡️',
        accessory: '💍',
        artifact: '🔮',
    };
    return `<span style="font-size:24px;opacity:0.3">${placeholders[slot] || '?'}</span>`;
}

function getItemStatText(item) {
    const stats = [];
    if (item.atk) stats.push('ATK+' + item.atk);
    if (item.def) stats.push('DEF+' + item.def);
    if (item.hp) stats.push('HP+' + item.hp);
    if (item.spd) stats.push('SPD+' + item.spd);
    if (item.crit) stats.push('CRIT+' + item.crit + '%');
    return stats.join(' | ') + ' [' + RARITY[item.rarity].name + ']';
}

// === SKILLS TAB ===
function setupSkills() {
    // Skills are rendered in updateSkillsTab
}

function updateSkillsTab() {
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = '';

    SKILLS.forEach(skill => {
        const unlocked = game.hero.level >= skill.unlockLevel;
        const cooldown = game.skillCooldowns[skill.id] || 0;
        const onCooldown = cooldown > 0;

        const card = document.createElement('div');
        card.className = 'skill-card' + (!unlocked ? ' locked' : '') + (onCooldown ? ' on-cooldown' : '');

        card.innerHTML = `
            <div class="skill-icon">${skill.icon}</div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-desc">${unlocked ? skill.desc : 'Unlock Lv.' + skill.unlockLevel}</div>
            ${onCooldown ? '<div class="skill-cooldown">' + Math.ceil(cooldown) + 's</div>' : ''}
        `;

        if (unlocked && !onCooldown) {
            card.addEventListener('click', () => game.useSkill(skill.id));
        }

        grid.appendChild(card);
    });
}

// === SHOP TAB ===
function setupShop() {
    // Shop rendered in updateShopTab
}

function updateShopTab() {
    const shopDiv = document.getElementById('shop-items');
    shopDiv.innerHTML = '';

    const shopItems = [
        { name: 'HP Potion', icon: '🧪', desc: 'Restore full HP', cost: 50, currency: 'gold', action: () => { game.hero.hp = game.hero.maxHp; game.showToast('HP restored!'); }},
        { name: 'XP Scroll', icon: '📜', desc: '+100 XP', cost: 100, currency: 'gold', action: () => { game.addXP(100); game.showToast('+100 XP!'); }},
        { name: 'Lucky Charm', icon: '🍀', desc: 'Guaranteed loot drop', cost: 5, currency: 'gems', action: () => {
            const loot = getRandomDrop(game.stage);
            if (game.inventory.length < game.maxInventory) {
                game.inventory.push(loot);
                window.showLootPopup(loot);
            } else {
                game.showToast('Inventory full!');
                game.resources.gems += 5;
            }
        }},
        { name: 'Gold Boost', icon: '💰', desc: '3x gold for 60s', cost: 10, currency: 'gems', action: () => { game.buffs.goldRush = { remaining: 60, multiplier: 3 }; game.showToast('3x Gold for 60s!'); }},
        { name: 'Power Elixir', icon: '⚡', desc: '2x damage for 60s', cost: 15, currency: 'gems', action: () => { game.buffs.berserk = { remaining: 60, multiplier: 2 }; game.showToast('2x Damage for 60s!'); }},
        { name: 'Inventory Expand', icon: '🎒', desc: '+5 inventory slots', cost: 25, currency: 'gems', action: () => { game.maxInventory += 5; game.showToast('Inventory expanded to ' + game.maxInventory + '!'); }},
    ];

    shopItems.forEach(item => {
        const currencyAmount = item.currency === 'gold' ? game.resources.gold : game.resources.gems;
        const canAfford = currencyAmount >= item.cost;
        const div = document.createElement('div');
        div.className = 'shop-item';
        div.innerHTML = `
            <div class="shop-icon">${item.icon}</div>
            <div class="shop-info">
                <div class="shop-name">${item.name}</div>
                <div class="shop-desc">${item.desc}</div>
            </div>
            <button class="shop-buy-btn" ${!canAfford ? 'disabled' : ''}>${item.cost} ${item.currency === 'gold' ? '💰' : '💎'}</button>
        `;
        const btn = div.querySelector('.shop-buy-btn');
        if (canAfford) {
            btn.addEventListener('click', () => {
                if (item.currency === 'gold') game.resources.gold -= item.cost;
                else game.resources.gems -= item.cost;
                item.action();
            });
        }
        shopDiv.appendChild(div);
    });
}

// === BOSS BUTTON ===
function setupBossButton() {
    document.getElementById('boss-btn').addEventListener('click', () => {
        game.startBossFight();
    });
}

// === PRESTIGE ===
function setupPrestige() {
    document.getElementById('prestige-btn').addEventListener('click', () => {
        if (game.getPrestigeGain() > 0) {
            game.doPrestige();
            setupHeroSprite();
        }
    });
}

function updatePrestigeTab() {
    document.getElementById('shard-gain').textContent = game.getPrestigeGain();
    document.getElementById('shard-count').textContent = game.resources.soulShards;

    const upgradesDiv = document.getElementById('prestige-upgrades');
    upgradesDiv.innerHTML = '';

    for (const key in game.prestigeUpgrades) {
        const upg = game.prestigeUpgrades[key];
        const canAfford = game.resources.soulShards >= upg.cost;
        const div = document.createElement('div');
        div.className = 'prestige-upgrade';
        div.style.opacity = canAfford ? '1' : '0.5';
        div.innerHTML = `
            <div class="prestige-upgrade-name">${upg.name} (Lv.${upg.level})</div>
            <div class="prestige-upgrade-desc">${upg.desc}</div>
            <div class="prestige-upgrade-cost">Cost: ${upg.cost} Shards</div>
        `;
        if (canAfford) {
            div.addEventListener('click', () => game.buyPrestigeUpgrade(key));
        }
        upgradesDiv.appendChild(div);
    }
}

// === DAMAGE NUMBERS ===
window.createDamageNumber = function(amount, type) {
    const container = document.getElementById('damage-numbers');
    const el = document.createElement('div');
    el.className = 'damage-num' + (type === 'crit' ? ' crit' : '') + (type === 'heal' ? ' heal' : '');
    el.textContent = (type === 'heal' ? '+' : '') + formatNumber(amount);

    // Random position near enemy
    const x = 55 + (Math.random() * 30 - 15);
    const y = 30 + (Math.random() * 20);
    el.style.left = x + '%';
    el.style.top = y + '%';

    container.appendChild(el);
    setTimeout(() => el.remove(), 1000);
};

// === TOAST ===
window.showToast = function(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
};

// === LOOT POPUP ===
function setupLootPopup() {
    document.getElementById('loot-close').addEventListener('click', () => {
        document.getElementById('loot-popup').classList.add('hidden');
    });
}

window.showLootPopup = function(item) {
    const popup = document.getElementById('loot-popup');
    const lootDiv = document.getElementById('loot-item');
    lootDiv.innerHTML = `
        <div class="loot-icon" style="border: 2px solid ${RARITY[item.rarity].color}">${getItemSVG(item)}</div>
        <div class="loot-name" style="color:${RARITY[item.rarity].color}">${item.name}</div>
        <div class="loot-stats">${getItemStatText(item)}</div>
        <div style="font-size:10px;color:#888;margin-top:4px;font-style:italic">${item.lore || ''}</div>
    `;
    popup.classList.remove('hidden');
};

// === SUMMON / GACHA ===
function setupSummon() {
    document.getElementById('summon-1x').addEventListener('click', () => doSummon(1));
    document.getElementById('summon-10x').addEventListener('click', () => doSummon(10));
}

function doSummon(count) {
    const cost = count === 1 ? 5 : 45;
    if (game.resources.gems < cost) {
        game.showToast('Not enough gems!');
        return;
    }
    game.resources.gems -= cost;
    const results = [];
    for (let i = 0; i < count; i++) {
        const item = getRandomDrop(Math.max(1, game.stage));
        results.push(item);
        if (game.inventory.length < game.maxInventory) {
            game.inventory.push(item);
        }
    }
    showSummonResults(results);
}

function showSummonResults(items) {
    const container = document.getElementById('summon-results');
    container.innerHTML = '';
    items.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'summon-result-item';
        div.style.borderColor = RARITY[item.rarity].color;
        div.style.animationDelay = (idx * 0.08) + 's';
        div.innerHTML = `
            <div class="summon-result-icon">${getItemSVG(item)}</div>
            <div class="summon-result-name" style="color:${RARITY[item.rarity].color}">${item.name}</div>
        `;
        container.appendChild(div);
    });
}

// === START ===
document.addEventListener('DOMContentLoaded', init);
