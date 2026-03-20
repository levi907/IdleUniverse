// === IDLE UNIVERSE - Core Game Engine ===

class IdleGame {
    constructor() {
        this.hero = {
            level: 1,
            xp: 0,
            xpToNext: 20,
            hp: 100,
            maxHp: 100,
            atk: 10,
            def: 5,
            spd: 1.0,
            crit: 5,
        };

        this.resources = {
            gold: 0,
            gems: 0,
            soulShards: 0,
        };

        this.stage = 1;
        this.substage = 1;
        this.enemiesPerStage = 10;
        this.enemiesKilled = 0;

        this.equipment = {
            weapon: null,
            armor: null,
            accessory: null,
            artifact: null,
        };

        this.inventory = [];
        this.maxInventory = 30;

        this.upgradeCosts = {
            atk: 10,
            def: 10,
            hp: 15,
            spd: 25,
            crit: 30,
        };

        this.upgradeCount = {
            atk: 0,
            def: 0,
            hp: 0,
            spd: 0,
            crit: 0,
        };

        this.buffs = {};
        this.skillCooldowns = {};
        this.currentEnemy = null;
        this.isBossFight = false;
        this.bossTimer = 0;
        this.bossMaxTime = 30;
        this.autoBattle = true;
        this.lastTick = Date.now();
        this.attackTimer = 0;
        this.enemyAttackTimer = 0;

        this.totalDamageDealt = 0;
        this.dpsTracker = [];

        this.prestigeMultiplier = 1;
        this.prestigeUpgrades = {
            dmgBoost: { level: 0, cost: 5, effect: 0.1, name: 'Soul Power', desc: '+10% damage per level' },
            goldBoost: { level: 0, cost: 3, effect: 0.15, name: 'Golden Soul', desc: '+15% gold per level' },
            hpBoost: { level: 0, cost: 4, effect: 0.1, name: 'Soul Vitality', desc: '+10% HP per level' },
            critBoost: { level: 0, cost: 8, effect: 2, name: 'Soul Precision', desc: '+2% crit per level' },
            dropRate: { level: 0, cost: 10, effect: 0.05, name: 'Soul Fortune', desc: '+5% drop rate per level' },
        };

        this.dropChance = 0.15; // 15% base drop chance

        this.spawnEnemy();
        this.loadGame();
    }

    saveGame() {
        const saveData = {
            hero: this.hero,
            resources: this.resources,
            stage: this.stage,
            substage: this.substage,
            enemiesKilled: this.enemiesKilled,
            equipment: this.equipment,
            inventory: this.inventory,
            upgradeCosts: this.upgradeCosts,
            upgradeCount: this.upgradeCount,
            prestigeUpgrades: this.prestigeUpgrades,
            timestamp: Date.now(),
        };
        try {
            localStorage.setItem('idleUniverse_save', JSON.stringify(saveData));
        } catch (e) {
            // Storage full or unavailable
        }
    }

    loadGame() {
        try {
            const data = localStorage.getItem('idleUniverse_save');
            if (!data) return;
            const save = JSON.parse(data);
            Object.assign(this.hero, save.hero);
            Object.assign(this.resources, save.resources);
            this.stage = save.stage || 1;
            this.substage = save.substage || 1;
            this.enemiesKilled = save.enemiesKilled || 0;
            this.equipment = save.equipment || this.equipment;
            this.inventory = save.inventory || [];
            this.upgradeCosts = save.upgradeCosts || this.upgradeCosts;
            this.upgradeCount = save.upgradeCount || this.upgradeCount;
            if (save.prestigeUpgrades) {
                for (const key in save.prestigeUpgrades) {
                    if (this.prestigeUpgrades[key]) {
                        this.prestigeUpgrades[key].level = save.prestigeUpgrades[key].level || 0;
                    }
                }
            }
            // Calculate offline earnings
            if (save.timestamp) {
                const elapsed = (Date.now() - save.timestamp) / 1000;
                if (elapsed > 60) {
                    const dps = this.getDPS();
                    const goldRate = this.getGoldRate();
                    const offlineGold = Math.floor(goldRate * elapsed * 0.5); // 50% efficiency offline
                    if (offlineGold > 0) {
                        this.resources.gold += offlineGold;
                        setTimeout(() => {
                            this.showToast('Welcome back! Earned ' + formatNumber(offlineGold) + ' gold while away!');
                        }, 500);
                    }
                }
            }
            this.spawnEnemy();
        } catch (e) {
            // Bad save data
        }
    }

    getEquipmentBonus(stat) {
        let bonus = 0;
        for (const slot in this.equipment) {
            const item = this.equipment[slot];
            if (item && item[stat]) {
                bonus += item[stat] * RARITY[item.rarity].multiplier;
            }
        }
        return bonus;
    }

    getTotalStat(stat) {
        let base = this.hero[stat];
        let equipBonus = this.getEquipmentBonus(stat);
        let prestigeBonus = 0;

        if (stat === 'atk') {
            prestigeBonus = base * this.prestigeUpgrades.dmgBoost.level * this.prestigeUpgrades.dmgBoost.effect;
        } else if (stat === 'hp' || stat === 'maxHp') {
            prestigeBonus = base * this.prestigeUpgrades.hpBoost.level * this.prestigeUpgrades.hpBoost.effect;
        } else if (stat === 'crit') {
            prestigeBonus = this.prestigeUpgrades.critBoost.level * this.prestigeUpgrades.critBoost.effect;
        }

        return base + equipBonus + prestigeBonus;
    }

    getHeroDamage() {
        let dmg = this.getTotalStat('atk');
        if (this.buffs.berserk) dmg *= this.buffs.berserk.multiplier;
        // Random variance ±15%
        dmg *= (0.85 + Math.random() * 0.3);
        return Math.floor(dmg);
    }

    isCritical() {
        if (this.buffs.critEye) return true;
        return Math.random() * 100 < this.getTotalStat('crit');
    }

    getDPS() {
        const baseDmg = this.getTotalStat('atk');
        const critChance = Math.min(this.getTotalStat('crit') / 100, 1);
        const speed = this.getTotalStat('spd');
        return Math.floor(baseDmg * (1 + critChance) * speed);
    }

    getGoldRate() {
        if (!this.currentEnemy) return 0;
        const dps = this.getDPS();
        const enemyHp = this.currentEnemy.hp;
        const goldPerKill = this.currentEnemy.gold;
        const killsPerSecond = Math.max(dps / Math.max(enemyHp, 1), 0.01);
        let rate = killsPerSecond * goldPerKill;
        if (this.buffs.goldRush) rate *= this.buffs.goldRush.multiplier;
        rate *= (1 + this.prestigeUpgrades.goldBoost.level * this.prestigeUpgrades.goldBoost.effect);
        return Math.floor(rate);
    }

    spawnEnemy() {
        if (this.isBossFight) {
            this.currentEnemy = getBossForStage(this.stage);
            this.currentEnemy.maxHp = this.currentEnemy.hp;
            this.bossTimer = this.bossMaxTime;
        } else {
            this.currentEnemy = getEnemyForStage(this.stage);
            this.currentEnemy.maxHp = this.currentEnemy.hp;
        }
    }

    dealDamageToEnemy(dmg, isSkill = false) {
        if (!this.currentEnemy) return;
        const crit = isSkill || this.isCritical();
        if (crit) dmg = Math.floor(dmg * 2);

        this.currentEnemy.hp -= dmg;
        this.totalDamageDealt += dmg;
        this.showDamageNumber(dmg, crit ? 'crit' : 'normal');

        if (this.currentEnemy.hp <= 0) {
            this.onEnemyKilled();
        }
    }

    onEnemyKilled() {
        const enemy = this.currentEnemy;
        let goldEarned = enemy.gold;
        let xpEarned = enemy.xp;

        goldEarned *= (1 + this.prestigeUpgrades.goldBoost.level * this.prestigeUpgrades.goldBoost.effect);
        if (this.buffs.goldRush) goldEarned *= this.buffs.goldRush.multiplier;

        this.resources.gold += Math.floor(goldEarned);
        this.addXP(Math.floor(xpEarned));

        // Loot drop check
        let dropRate = this.dropChance + this.prestigeUpgrades.dropRate.level * this.prestigeUpgrades.dropRate.effect;
        if (enemy.isBoss) dropRate = Math.min(dropRate * 3, 1); // Bosses have 3x drop rate

        if (Math.random() < dropRate) {
            const loot = getRandomDrop(this.stage);
            if (this.inventory.length < this.maxInventory) {
                this.inventory.push(loot);
                if (typeof window.showLootPopup === 'function') {
                    window.showLootPopup(loot);
                }
            } else {
                this.showToast('Inventory full! Item lost.');
            }
        }

        if (enemy.isBoss) {
            this.isBossFight = false;
            this.stage++;
            this.substage = 1;
            this.enemiesKilled = 0;
            this.showToast('Boss defeated! Stage ' + this.stage + '!');
        } else {
            this.enemiesKilled++;
            if (this.enemiesKilled >= this.enemiesPerStage) {
                this.substage++;
                this.enemiesKilled = 0;
                if (this.substage > 5) {
                    // Auto boss fight
                    this.substage = 5;
                }
            }
        }

        this.spawnEnemy();
    }

    addXP(amount) {
        this.hero.xp += amount;
        while (this.hero.xp >= this.hero.xpToNext) {
            this.hero.xp -= this.hero.xpToNext;
            this.hero.level++;
            this.hero.xpToNext = Math.floor(this.hero.xpToNext * 1.3);
            // Level up bonuses
            this.hero.atk += 2;
            this.hero.def += 1;
            this.hero.maxHp += 10;
            this.hero.hp = this.hero.maxHp;
            this.showToast('Level up! Now Lv.' + this.hero.level + '!');
            // Gems every 5 levels
            if (this.hero.level % 5 === 0) {
                this.resources.gems += 5;
                this.showToast('+5 Gems!');
            }
        }
    }

    upgradeStat(stat) {
        const cost = this.upgradeCosts[stat];
        if (this.resources.gold < cost) return false;

        this.resources.gold -= cost;
        this.upgradeCount[stat]++;

        switch (stat) {
            case 'atk': this.hero.atk += 3; break;
            case 'def': this.hero.def += 2; break;
            case 'hp':
                this.hero.maxHp += 15;
                this.hero.hp += 15;
                break;
            case 'spd': this.hero.spd = Math.round((this.hero.spd + 0.05) * 100) / 100; break;
            case 'crit': this.hero.crit += 1; break;
        }

        // Cost scaling
        this.upgradeCosts[stat] = Math.floor(cost * 1.2);
        return true;
    }

    equipItem(inventoryIndex) {
        const item = this.inventory[inventoryIndex];
        if (!item) return;

        let slot;
        if (item.type === ITEM_TYPES.WEAPON) slot = 'weapon';
        else if (item.type === ITEM_TYPES.ARMOR) slot = 'armor';
        else if (item.type === ITEM_TYPES.ACCESSORY) slot = 'accessory';
        else if (item.type === ITEM_TYPES.ARTIFACT) slot = 'artifact';

        // Swap with current equipment
        const current = this.equipment[slot];
        this.equipment[slot] = item;
        this.inventory.splice(inventoryIndex, 1);
        if (current) {
            this.inventory.push(current);
        }

        this.showToast('Equipped ' + item.name + '!');
    }

    startBossFight() {
        if (this.isBossFight) return;
        this.isBossFight = true;
        this.spawnEnemy();
        this.showToast('Boss fight! Defeat it in ' + this.bossMaxTime + 's!');
    }

    getPrestigeGain() {
        return Math.floor(Math.sqrt(this.stage * this.hero.level / 10));
    }

    doPrestige() {
        const shards = this.getPrestigeGain();
        if (shards <= 0) return;

        this.resources.soulShards += shards;

        // Reset progress
        this.hero.level = 1;
        this.hero.xp = 0;
        this.hero.xpToNext = 20;
        this.hero.hp = 100;
        this.hero.maxHp = 100;
        this.hero.atk = 10;
        this.hero.def = 5;
        this.hero.spd = 1.0;
        this.hero.crit = 5;

        this.resources.gold = 0;
        this.resources.gems = 0;
        this.stage = 1;
        this.substage = 1;
        this.enemiesKilled = 0;
        this.equipment = { weapon: null, armor: null, accessory: null, artifact: null };
        this.inventory = [];
        this.upgradeCosts = { atk: 10, def: 10, hp: 15, spd: 25, crit: 30 };
        this.upgradeCount = { atk: 0, def: 0, hp: 0, spd: 0, crit: 0 };
        this.buffs = {};
        this.skillCooldowns = {};
        this.isBossFight = false;

        this.spawnEnemy();
        this.showToast('Dimensional Reset! +' + shards + ' Soul Shards!');
    }

    buyPrestigeUpgrade(key) {
        const upgrade = this.prestigeUpgrades[key];
        if (!upgrade) return;
        if (this.resources.soulShards < upgrade.cost) return;

        this.resources.soulShards -= upgrade.cost;
        upgrade.level++;
        upgrade.cost = Math.floor(upgrade.cost * 1.5);
        this.showToast(upgrade.name + ' upgraded to Lv.' + upgrade.level + '!');
    }

    useSkill(skillId) {
        const skill = SKILLS.find(s => s.id === skillId);
        if (!skill) return;
        if (this.hero.level < skill.unlockLevel) return;
        if (this.skillCooldowns[skillId] > 0) return;

        skill.effect(this);
        this.skillCooldowns[skillId] = skill.cooldown;
    }

    tick(dt) {
        // dt in seconds
        const speed = this.getTotalStat('spd');
        const effectiveSpeed = this.buffs.timeWarp ? speed * this.buffs.timeWarp.multiplier : speed;

        // Hero attacks
        this.attackTimer += dt * effectiveSpeed;
        if (this.attackTimer >= 1.0 && this.currentEnemy) {
            this.attackTimer -= 1.0;
            const dmg = this.getHeroDamage();
            this.dealDamageToEnemy(dmg);
        }

        // Enemy attacks hero
        if (this.currentEnemy) {
            this.enemyAttackTimer += dt;
            if (this.enemyAttackTimer >= 1.5) {
                this.enemyAttackTimer -= 1.5;
                if (!this.buffs.shield) {
                    const enemyDmg = Math.max(1, this.currentEnemy.atk - this.getTotalStat('def'));
                    this.hero.hp -= enemyDmg;
                    if (this.hero.hp <= 0) {
                        this.hero.hp = this.hero.maxHp;
                        // Go back one substage on death
                        if (this.isBossFight) {
                            this.isBossFight = false;
                            this.spawnEnemy();
                            this.showToast('Boss retreated...');
                        }
                    }
                }
            }
        }

        // Boss timer
        if (this.isBossFight) {
            this.bossTimer -= dt;
            if (this.bossTimer <= 0) {
                this.isBossFight = false;
                this.spawnEnemy();
                this.showToast('Boss escaped! Try again later.');
            }
        }

        // Buff timers
        for (const key in this.buffs) {
            if (this.buffs[key].remaining !== undefined) {
                this.buffs[key].remaining -= dt;
                if (this.buffs[key].remaining <= 0) {
                    delete this.buffs[key];
                }
            }
        }

        // Skill cooldowns
        for (const key in this.skillCooldowns) {
            if (this.skillCooldowns[key] > 0) {
                this.skillCooldowns[key] -= dt;
                if (this.skillCooldowns[key] < 0) this.skillCooldowns[key] = 0;
            }
        }

        // DPS tracking
        this.dpsTracker.push({ time: Date.now(), dmg: this.totalDamageDealt });
        if (this.dpsTracker.length > 60) this.dpsTracker.shift();
    }

    showDamageNumber(amount, type) {
        if (typeof window.createDamageNumber === 'function') {
            window.createDamageNumber(amount, type);
        }
    }

    showToast(message) {
        if (typeof window.showToast === 'function') {
            window.showToast(message);
        }
    }
}
