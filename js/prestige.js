/* Prestige/Rebirth System - IdleUniverse */
const PrestigeUpgrades = [
    { id: 'atk_boost', name: 'Soul Strike', desc: '+10% ATK per level', stat: 'atk', bonus: 0.10, cost: 5, maxLevel: 100 },
    { id: 'def_boost', name: 'Soul Guard', desc: '+10% DEF per level', stat: 'def', bonus: 0.10, cost: 5, maxLevel: 100 },
    { id: 'hp_boost', name: 'Soul Vigor', desc: '+10% HP per level', stat: 'hp', bonus: 0.10, cost: 5, maxLevel: 100 },
    { id: 'gold_boost', name: 'Soul Fortune', desc: '+10% Gold per level', stat: 'gold', bonus: 0.10, cost: 3, maxLevel: 100 },
    { id: 'drop_boost', name: 'Soul Luck', desc: '+5% Item drop rate per level', stat: 'itemDrop', bonus: 0.05, cost: 10, maxLevel: 50 },
    { id: 'offline_boost', name: 'Soul Rest', desc: '+10% Offline earnings per level', stat: 'offline', bonus: 0.10, cost: 8, maxLevel: 50 },
    { id: 'speed_boost', name: 'Soul Haste', desc: '+5% Attack speed per level', stat: 'spd', bonus: 0.05, cost: 15, maxLevel: 50 },
    { id: 'crit_boost', name: 'Soul Precision', desc: '+5% Crit rate per level', stat: 'critRate', bonus: 0.05, cost: 12, maxLevel: 40 },
    { id: 'critdmg_boost', name: 'Soul Fury', desc: '+10% Crit damage per level', stat: 'critDmg', bonus: 0.10, cost: 12, maxLevel: 50 },
    { id: 'magic_boost', name: 'Soul Arcana', desc: '+10% Magic per level', stat: 'magic', bonus: 0.10, cost: 5, maxLevel: 100 }
];

const Prestige = {
    soulShards: 0,
    totalShards: 0,
    rebirthCount: 0,
    upgradeLevels: {},

    init() {
        for (const u of PrestigeUpgrades) {
            this.upgradeLevels[u.id] = 0;
        }
    },

    getShardsForRebirth() {
        const highest = Stages.highest;
        return Math.floor(highest / 10) + Math.floor(highest / 100) * 5;
    },

    canRebirth() {
        return Stages.highest >= 20;
    },

    rebirth() {
        if (!this.canRebirth()) return false;

        const shards = this.getShardsForRebirth();
        this.soulShards += shards;
        this.totalShards += shards;
        this.rebirthCount++;

        // Reset player progress but keep items and prestige
        Player.reset();
        Stages.reset();
        Enemies.createEnemy(1);

        // Keep inventory and equipment
        Player.fullHeal();

        return shards;
    },

    getUpgradeCost(upgradeId) {
        const upgrade = PrestigeUpgrades.find(u => u.id === upgradeId);
        if (!upgrade) return Infinity;
        const level = this.upgradeLevels[upgradeId] || 0;
        return Math.floor(upgrade.cost * Math.pow(1.15, level));
    },

    canBuyUpgrade(upgradeId) {
        const cost = this.getUpgradeCost(upgradeId);
        const upgrade = PrestigeUpgrades.find(u => u.id === upgradeId);
        const level = this.upgradeLevels[upgradeId] || 0;
        return this.soulShards >= cost && level < upgrade.maxLevel;
    },

    buyUpgrade(upgradeId) {
        if (!this.canBuyUpgrade(upgradeId)) return false;
        const cost = this.getUpgradeCost(upgradeId);
        this.soulShards -= cost;
        this.upgradeLevels[upgradeId] = (this.upgradeLevels[upgradeId] || 0) + 1;
        return true;
    },

    getMultipliers() {
        const mults = {
            atk: 1, def: 1, hp: 1, spd: 1,
            critRate: 1, critDmg: 1, magic: 1,
            gold: 1, itemDrop: 1, offline: 1
        };

        for (const u of PrestigeUpgrades) {
            const level = this.upgradeLevels[u.id] || 0;
            if (level > 0 && mults[u.stat] !== undefined) {
                mults[u.stat] += u.bonus * level;
            }
        }

        return mults;
    },

    getSaveData() {
        return {
            soulShards: this.soulShards,
            totalShards: this.totalShards,
            rebirthCount: this.rebirthCount,
            upgradeLevels: { ...this.upgradeLevels }
        };
    },

    loadSaveData(data) {
        this.soulShards = data.soulShards || 0;
        this.totalShards = data.totalShards || 0;
        this.rebirthCount = data.rebirthCount || 0;
        this.upgradeLevels = {};
        for (const u of PrestigeUpgrades) {
            this.upgradeLevels[u.id] = (data.upgradeLevels && data.upgradeLevels[u.id]) || 0;
        }
    }
};

Prestige.init();
