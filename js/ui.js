/* UI System - IdleUniverse */
const UI = {
    activeTab: 'hero-tab',
    lootTimeout: null,
    selectedItem: null,
    inventoryFilter: 'all',

    init() {
        this.bindTabs();
        this.bindActions();
        this.bindFilters();
        this.updateAll();
    },

    bindTabs() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                const tabId = btn.dataset.tab;
                document.getElementById(tabId).classList.add('active');
                this.activeTab = tabId;
                this.updateTabContent();
            });
        });
    },

    bindActions() {
        document.getElementById('tap-attack-btn').addEventListener('click', () => {
            Combat.tapAttack();
            this.flashEnemy();
            this.updateCombatArea();
            this.updateHeader();
        });

        document.getElementById('auto-combat-checkbox').addEventListener('change', (e) => {
            Combat.autoCombat = e.target.checked;
        });

        document.getElementById('item-popup-close').addEventListener('click', () => {
            this.hideItemPopup();
        });

        document.getElementById('item-popup').addEventListener('click', (e) => {
            if (e.target === document.getElementById('item-popup')) {
                this.hideItemPopup();
            }
        });

        document.getElementById('offline-close-btn').addEventListener('click', () => {
            document.getElementById('offline-popup').classList.add('hidden');
        });
    },

    bindFilters() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.inventoryFilter = btn.dataset.filter;
                this.updateInventory();
            });
        });
    },

    formatNumber(n) {
        if (n < 1000) return Math.floor(n).toString();
        const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
        const tier = Math.floor(Math.log10(Math.abs(n)) / 3);
        if (tier >= suffixes.length) return n.toExponential(2);
        const scaled = n / Math.pow(1000, tier);
        return scaled.toFixed(scaled < 10 ? 2 : scaled < 100 ? 1 : 0) + suffixes[tier];
    },

    updateAll() {
        this.updateHeader();
        this.updateStageInfo();
        this.updateCombatArea();
        this.updateTabContent();
    },

    updateHeader() {
        document.getElementById('gold-display').textContent = this.formatNumber(Player.gold);
        document.getElementById('gems-display').textContent = this.formatNumber(Player.gems);
        document.getElementById('dps-display').textContent = this.formatNumber(Player.getDPS()) + ' DPS';
    },

    updateStageInfo() {
        const zone = Stages.getZoneName(Stages.current);
        document.getElementById('zone-name').textContent = zone;
        document.getElementById('stage-number').textContent = 'Stage ' + Stages.current;

        const bossTimer = document.getElementById('boss-timer');
        if (Enemies.currentEnemy && Enemies.currentEnemy.isBoss && Enemies.bossTimer > 0) {
            bossTimer.classList.remove('hidden');
            bossTimer.textContent = 'BOSS! ' + Math.ceil(Enemies.bossTimer) + 's';
        } else {
            bossTimer.classList.add('hidden');
        }

        // Update combat area background based on zone
        const zoneData = Stages.getZoneData(Stages.current);
        document.getElementById('combat-area').style.background =
            `linear-gradient(180deg, ${zoneData.bg} 0%, ${this.adjustColor(zoneData.bg, 20)} 100%)`;
    },

    adjustColor(hex, amount) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.min(255, ((num >> 16) & 0xFF) + amount);
        const g = Math.min(255, ((num >> 8) & 0xFF) + amount);
        const b = Math.min(255, (num & 0xFF) + amount);
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    },

    updateCombatArea() {
        // Player
        const playerSprite = document.getElementById('player-sprite');
        if (typeof Art !== 'undefined') {
            playerSprite.innerHTML = Art.player(Player.equipment);
        }
        document.getElementById('player-level').textContent = 'Lv. ' + Player.level;

        const playerHPPct = (Player.currentHP / Player.maxHP) * 100;
        document.getElementById('player-hp-fill').style.width = playerHPPct + '%';
        document.getElementById('player-hp-text').textContent =
            this.formatNumber(Player.currentHP) + '/' + this.formatNumber(Player.maxHP);

        // Enemy
        const enemy = Enemies.currentEnemy;
        if (enemy) {
            const enemySprite = document.getElementById('enemy-sprite');
            if (typeof Art !== 'undefined') {
                const zone = Stages.getZone(Stages.current);
                enemySprite.innerHTML = Art.enemy(enemy.type, enemy.isBoss, zone);
            }
            document.getElementById('enemy-name').textContent = enemy.name;
            document.getElementById('enemy-level').textContent = 'Lv. ' + enemy.stage;

            const enemyHPPct = (enemy.currentHP / enemy.maxHP) * 100;
            document.getElementById('enemy-hp-fill').style.width = enemyHPPct + '%';
            document.getElementById('enemy-hp-text').textContent =
                this.formatNumber(enemy.currentHP) + '/' + this.formatNumber(enemy.maxHP);

            // Boss styling
            const enemySide = document.getElementById('enemy-side');
            if (enemy.isBoss) {
                enemySide.classList.add('boss-enemy');
            } else {
                enemySide.classList.remove('boss-enemy');
            }
        }

        this.updateStageInfo();
    },

    flashEnemy() {
        const side = document.getElementById('enemy-side');
        side.classList.add('enemy-hit');
        setTimeout(() => side.classList.remove('enemy-hit'), 150);
    },

    renderDamageNumber(damage, isCrit, side) {
        const container = document.getElementById('damage-numbers');
        const el = document.createElement('div');
        el.className = 'damage-num' + (isCrit ? ' crit' : '');
        el.textContent = (isCrit ? 'CRIT! ' : '') + this.formatNumber(damage);

        const rect = container.getBoundingClientRect();
        if (side === 'right') {
            el.style.left = (55 + Math.random() * 30) + '%';
        } else {
            el.style.left = (10 + Math.random() * 25) + '%';
        }
        el.style.top = (20 + Math.random() * 40) + '%';

        container.appendChild(el);
        setTimeout(() => el.remove(), 1000);
    },

    showLootNotification(item) {
        const el = document.getElementById('loot-notification');
        el.className = 'loot-' + item.rarity;
        el.textContent = 'Loot: ' + item.name + ' (' + item.rarity.toUpperCase() + ')';
        el.classList.remove('hidden');

        if (this.lootTimeout) clearTimeout(this.lootTimeout);
        this.lootTimeout = setTimeout(() => {
            el.classList.add('hidden');
        }, 2500);
    },

    updateTabContent() {
        switch (this.activeTab) {
            case 'hero-tab': this.updateHeroTab(); break;
            case 'items-tab': this.updateInventory(); break;
            case 'shop-tab': this.updateShop(); break;
            case 'prestige-tab': this.updatePrestige(); break;
        }
    },

    updateHeroTab() {
        const stats = Player.getTotalStats();
        const equipStats = Player.getEquipmentStats();
        const grid = document.getElementById('hero-stats-grid');

        const statNames = {
            atk: 'ATK', def: 'DEF', hp: 'HP', spd: 'SPD',
            critRate: 'CRIT%', critDmg: 'CRIT DMG', magic: 'MAGIC'
        };

        const formatStat = (key, val) => {
            if (key === 'critRate') return (val * 100).toFixed(1) + '%';
            if (key === 'critDmg') return (val * 100).toFixed(0) + '%';
            if (key === 'spd') return val.toFixed(2);
            return this.formatNumber(val);
        };

        let html = '';
        for (const key in statNames) {
            const bonus = equipStats[key] || 0;
            const bonusStr = bonus > 0 ? `+${formatStat(key, bonus)} from gear` : '';
            html += `<div class="hero-stat-card">
                <span class="hero-stat-label">${statNames[key]}</span>
                <span class="hero-stat-value">${formatStat(key, stats[key])}</span>
                ${bonusStr ? `<span class="hero-stat-bonus">${bonusStr}</span>` : ''}
            </div>`;
        }

        // Level up button
        const cost = Player.getLevelUpCost();
        const canLevel = Player.canLevelUp();
        html += `<button class="hero-level-btn" ${canLevel ? '' : 'disabled'} onclick="Game.levelUp()">
            <span>Level Up (Lv. ${Player.level})</span>
            <span class="cost">${this.formatNumber(cost)} Gold</span>
        </button>`;

        grid.innerHTML = html;

        // Equipment slots
        const slots = document.getElementById('equipment-slots');
        const slotNames = { weapon: 'Weapon', shield: 'Shield', armor: 'Armor', helmet: 'Helmet', accessory: 'Accessory', special: 'Special' };
        let slotsHtml = '';
        for (const slot in slotNames) {
            const item = Player.equipment[slot];
            if (item) {
                const iconSvg = typeof Art !== 'undefined' ? Art.itemIcon(item.artKey, item.rarity) : '';
                slotsHtml += `<div class="equip-slot filled rarity-${item.rarity}" onclick="UI.showItemPopup('${item.id}', 'equipped', '${slot}')">
                    <div class="equip-slot-icon">${iconSvg}</div>
                    <div class="equip-slot-name text-${item.rarity}">${item.name}</div>
                    <div class="equip-slot-label">${slotNames[slot]}</div>
                </div>`;
            } else {
                slotsHtml += `<div class="equip-slot">
                    <div class="equip-slot-label">${slotNames[slot]}</div>
                </div>`;
            }
        }
        slots.innerHTML = slotsHtml;
    },

    updateInventory() {
        const grid = document.getElementById('inventory-grid');
        let items = Player.inventory;

        if (this.inventoryFilter !== 'all') {
            const filterMap = {
                weapon: ['weapon'],
                armor: ['armor', 'shield', 'helmet'],
                accessory: ['accessory', 'special']
            };
            const allowed = filterMap[this.inventoryFilter] || [];
            items = items.filter(i => allowed.includes(i.slot));
        }

        // Sort by rarity then level
        const rarityOrder = { mythical: 0, legendary: 1, epic: 2, rare: 3, common: 4 };
        items.sort((a, b) => (rarityOrder[a.rarity] || 5) - (rarityOrder[b.rarity] || 5) || b.levelReq - a.levelReq);

        let html = '';
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const iconSvg = typeof Art !== 'undefined' ? Art.itemIcon(item.artKey, item.rarity) : '';
            html += `<div class="inv-item rarity-${item.rarity}" onclick="UI.showItemPopup('${item.id}', 'inventory')">
                <div class="inv-item-icon">${iconSvg}</div>
                <div class="inv-item-name text-${item.rarity}">${item.name}</div>
            </div>`;
        }

        if (items.length === 0) {
            html = '<div style="grid-column:1/-1;text-align:center;color:var(--text-secondary);padding:20px;">No items yet. Kill enemies to find loot!</div>';
        }

        grid.innerHTML = html;
    },

    showItemPopup(itemId, source, slot) {
        const item = source === 'equipped'
            ? Player.equipment[slot]
            : Player.inventory.find(i => i.id === itemId);

        if (!item) return;

        this.selectedItem = { item, source, slot };

        document.getElementById('item-popup-name').textContent = item.name;
        document.getElementById('item-popup-name').className = 'text-' + item.rarity;
        document.getElementById('item-popup-source').textContent = item.source + ' | ' + item.slot.toUpperCase();

        const rarityEl = document.getElementById('item-popup-rarity');
        rarityEl.textContent = item.rarity.toUpperCase();
        rarityEl.className = 'text-' + item.rarity;
        rarityEl.style.background = `${ItemDB.getRarityColor(item.rarity)}22`;
        rarityEl.style.border = `1px solid ${ItemDB.getRarityColor(item.rarity)}`;

        // Icon
        const iconEl = document.getElementById('item-popup-icon');
        iconEl.innerHTML = typeof Art !== 'undefined' ? Art.itemIcon(item.artKey, item.rarity) : '';

        // Stats
        const statsEl = document.getElementById('item-popup-stats');
        const statNames = { atk: 'Attack', def: 'Defense', hp: 'Health', spd: 'Speed', critRate: 'Crit Rate', critDmg: 'Crit Damage', magic: 'Magic' };
        let statsHtml = `<div class="stat-line"><span>Required Level</span><span>${item.levelReq}</span></div>`;
        for (const stat in item.stats) {
            if (item.stats[stat] && statNames[stat]) {
                let val = item.stats[stat];
                if (stat === 'critRate') val = (val * 100).toFixed(1) + '%';
                else if (stat === 'critDmg') val = (val * 100).toFixed(0) + '%';
                else if (stat === 'spd') val = '+' + val.toFixed(2);
                else val = '+' + this.formatNumber(val);
                statsHtml += `<div class="stat-line"><span>${statNames[stat]}</span><span class="stat-val">${val}</span></div>`;
            }
        }
        if (item.special) {
            statsHtml += `<div class="stat-line"><span>Special</span><span class="stat-val" style="color:#ffaa00">${item.special}</span></div>`;
        }
        statsEl.innerHTML = statsHtml;

        // Lore
        document.getElementById('item-popup-lore').textContent = item.lore || '';

        // Button
        const btn = document.getElementById('item-popup-equip');
        if (source === 'equipped') {
            btn.textContent = 'Unequip';
            btn.className = 'unequip-btn';
            btn.onclick = () => {
                Player.unequip(slot);
                this.hideItemPopup();
                this.updateAll();
            };
        } else {
            const canEquip = Player.level >= item.levelReq;
            btn.textContent = canEquip ? 'Equip' : `Requires Lv. ${item.levelReq}`;
            btn.className = '';
            btn.disabled = !canEquip;
            btn.onclick = () => {
                if (Player.equip(item)) {
                    this.hideItemPopup();
                    this.updateAll();
                }
            };
        }

        document.getElementById('item-popup').classList.remove('hidden');
    },

    hideItemPopup() {
        document.getElementById('item-popup').classList.add('hidden');
        this.selectedItem = null;
    },

    updateShop() {
        const container = document.getElementById('shop-upgrades');
        const upgrades = [
            { id: 'buy_gems', name: 'Find Gems', desc: 'Search for gems (free)', cost: 0, currency: 'free', action: () => { Player.gems += 1; this.updateAll(); } },
            { id: 'heal', name: 'Full Heal', desc: 'Restore all HP', cost: Math.floor(Player.getLevelUpCost() * 0.3), currency: 'gold', action: () => { Player.fullHeal(); this.updateAll(); } },
            { id: 'expand_inv', name: 'Expand Inventory', desc: '+10 slots', cost: 5, currency: 'gems', action: () => { Player.maxInventory += 10; this.updateAll(); } }
        ];

        let html = '';
        for (const u of upgrades) {
            const canBuy = u.currency === 'free' || (u.currency === 'gold' ? Player.gold >= u.cost : Player.gems >= u.cost);
            const costText = u.currency === 'free' ? 'Free' : u.cost + (u.currency === 'gold' ? ' Gold' : ' Gems');
            html += `<div class="shop-item">
                <div class="shop-item-info">
                    <h4>${u.name}</h4>
                    <p>${u.desc}</p>
                </div>
                <button class="shop-buy-btn" ${canBuy ? '' : 'disabled'} onclick="Game.shopBuy('${u.id}')">${costText}</button>
            </div>`;
        }
        container.innerHTML = html;

        // Store references for Game to use
        UI._shopUpgrades = upgrades;
    },

    updatePrestige() {
        const info = document.getElementById('prestige-info');
        const shardsToEarn = Prestige.getShardsForRebirth();
        const canRebirth = Prestige.canRebirth();

        info.innerHTML = `
            <h3>Rebirth</h3>
            <div class="prestige-currency">${this.formatNumber(Prestige.soulShards)} Soul Shards</div>
            <div class="prestige-earn-info">Rebirths: ${Prestige.rebirthCount} | Highest Stage: ${Stages.highest}</div>
            <div class="prestige-earn-info">Rebirth now for: <strong style="color:var(--mythical-color)">${shardsToEarn} Soul Shards</strong></div>
            <div class="prestige-earn-info" style="font-size:10px;margin-top:4px;">Resets level & gold. Keeps items & prestige upgrades.</div>
            <button id="rebirth-btn" ${canRebirth ? '' : 'disabled'} onclick="Game.rebirth()">
                ${canRebirth ? 'REBIRTH' : 'Reach Stage 20'}
            </button>`;

        const upgradesContainer = document.getElementById('prestige-upgrades');
        let html = '<h3 style="font-size:14px;color:var(--text-secondary);text-transform:uppercase;letter-spacing:1px;margin:12px 0 8px;padding-bottom:4px;border-bottom:1px solid var(--border-color);">Soul Upgrades</h3>';

        for (const u of PrestigeUpgrades) {
            const level = Prestige.upgradeLevels[u.id] || 0;
            const cost = Prestige.getUpgradeCost(u.id);
            const canBuy = Prestige.canBuyUpgrade(u.id);
            const maxed = level >= u.maxLevel;

            html += `<div class="prestige-upgrade">
                <div class="prestige-upgrade-info">
                    <h4>${u.name}</h4>
                    <p>${u.desc}</p>
                    <span class="p-level">Level ${level}/${u.maxLevel}</span>
                </div>
                <button class="prestige-buy-btn" ${canBuy && !maxed ? '' : 'disabled'} onclick="Game.buyPrestigeUpgrade('${u.id}')">
                    ${maxed ? 'MAX' : cost + ' Shards'}
                </button>
            </div>`;
        }

        upgradesContainer.innerHTML = html;
    },

    showOfflinePopup(time, gold, kills) {
        const hours = Math.floor(time / 3600);
        const mins = Math.floor((time % 3600) / 60);
        let timeStr = '';
        if (hours > 0) timeStr += hours + 'h ';
        timeStr += mins + 'm';

        document.getElementById('offline-time').textContent = `You were away for ${timeStr}`;
        document.getElementById('offline-earnings').innerHTML =
            `Earned: <strong style="color:var(--gold-color)">${this.formatNumber(gold)} Gold</strong> from ${this.formatNumber(kills)} kills`;
        document.getElementById('offline-popup').classList.remove('hidden');
    }
};
