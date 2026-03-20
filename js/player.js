/* Player System - IdleUniverse */
const Player = {
    level: 1,
    xp: 0,
    gold: 0,
    gems: 0,
    maxHP: 100,
    currentHP: 100,
    baseStats: {
        atk: 10,
        def: 5,
        hp: 100,
        spd: 1.0,
        critRate: 0.05,
        critDmg: 0.5,
        magic: 5
    },
    equipment: {
        weapon: null,
        shield: null,
        armor: null,
        helmet: null,
        accessory: null,
        special: null
    },
    inventory: [],
    maxInventory: 60,

    getStatGrowth(stat) {
        const growth = { atk: 3, def: 2, hp: 15, spd: 0.02, critRate: 0.002, critDmg: 0.02, magic: 2 };
        return growth[stat] || 0;
    },

    getLevelStats() {
        const s = {};
        for (const stat in this.baseStats) {
            s[stat] = this.baseStats[stat] + this.getStatGrowth(stat) * (this.level - 1);
        }
        return s;
    },

    getEquipmentStats() {
        const s = { atk: 0, def: 0, hp: 0, spd: 0, critRate: 0, critDmg: 0, magic: 0 };
        for (const slot in this.equipment) {
            const item = this.equipment[slot];
            if (item && item.stats) {
                for (const stat in item.stats) {
                    if (s[stat] !== undefined) s[stat] += item.stats[stat];
                }
            }
        }
        return s;
    },

    getPrestigeMultipliers() {
        if (typeof Prestige === 'undefined') return { atk: 1, def: 1, hp: 1, spd: 1, critRate: 1, critDmg: 1, magic: 1, gold: 1, itemDrop: 1, offline: 1 };
        return Prestige.getMultipliers();
    },

    getTotalStats() {
        const level = this.getLevelStats();
        const equip = this.getEquipmentStats();
        const prestige = this.getPrestigeMultipliers();
        return {
            atk: Math.floor((level.atk + equip.atk) * prestige.atk),
            def: Math.floor((level.def + equip.def) * prestige.def),
            hp: Math.floor((level.hp + equip.hp) * prestige.hp),
            spd: Math.round(((level.spd + equip.spd) * prestige.spd) * 100) / 100,
            critRate: Math.min(Math.round(((level.critRate + equip.critRate) * prestige.critRate) * 1000) / 1000, 0.95),
            critDmg: Math.round(((level.critDmg + equip.critDmg) * prestige.critDmg) * 100) / 100,
            magic: Math.floor((level.magic + equip.magic) * prestige.magic)
        };
    },

    getDPS() {
        const s = this.getTotalStats();
        const avgDmg = s.atk * (1 + s.critRate * s.critDmg);
        return Math.floor(avgDmg * s.spd);
    },

    getLevelUpCost() {
        return Math.floor(10 * Math.pow(1.12, this.level));
    },

    canLevelUp() {
        return this.gold >= this.getLevelUpCost();
    },

    levelUp() {
        const cost = this.getLevelUpCost();
        if (this.gold < cost) return false;
        this.gold -= cost;
        this.level++;
        const stats = this.getTotalStats();
        this.maxHP = stats.hp;
        this.currentHP = this.maxHP;
        return true;
    },

    equip(item) {
        if (this.level < item.levelReq) return false;
        const slot = this.getSlotForItem(item);
        if (!slot) return false;
        const current = this.equipment[slot];
        if (current) {
            this.inventory.push(current);
        }
        this.equipment[slot] = item;
        const idx = this.inventory.indexOf(item);
        if (idx > -1) this.inventory.splice(idx, 1);
        const stats = this.getTotalStats();
        this.maxHP = stats.hp;
        if (this.currentHP > this.maxHP) this.currentHP = this.maxHP;
        return true;
    },

    unequip(slot) {
        const item = this.equipment[slot];
        if (!item) return false;
        if (this.inventory.length >= this.maxInventory) return false;
        this.inventory.push(item);
        this.equipment[slot] = null;
        const stats = this.getTotalStats();
        this.maxHP = stats.hp;
        if (this.currentHP > this.maxHP) this.currentHP = this.maxHP;
        return true;
    },

    getSlotForItem(item) {
        const slotMap = {
            weapon: 'weapon', shield: 'shield', armor: 'armor',
            helmet: 'helmet', accessory: 'accessory', special: 'special'
        };
        return slotMap[item.slot] || null;
    },

    addItem(item) {
        if (this.inventory.length >= this.maxInventory) return false;
        this.inventory.push(item);
        return true;
    },

    takeDamage(dmg) {
        const stats = this.getTotalStats();
        const reduced = Math.max(1, dmg - Math.floor(stats.def * 0.3));
        this.currentHP = Math.max(0, this.currentHP - reduced);
        return reduced;
    },

    heal(amount) {
        this.currentHP = Math.min(this.maxHP, this.currentHP + amount);
    },

    isAlive() {
        return this.currentHP > 0;
    },

    fullHeal() {
        const stats = this.getTotalStats();
        this.maxHP = stats.hp;
        this.currentHP = this.maxHP;
    },

    getSaveData() {
        return {
            level: this.level,
            gold: this.gold,
            gems: this.gems,
            currentHP: this.currentHP,
            equipment: {},
            inventory: this.inventory.map(i => i.id)
        };
    },

    loadSaveData(data) {
        this.level = data.level || 1;
        this.gold = data.gold || 0;
        this.gems = data.gems || 0;
        this.inventory = [];
        if (data.inventory && typeof ItemDB !== 'undefined') {
            for (const id of data.inventory) {
                const item = ItemDB.getById(id);
                if (item) this.inventory.push({ ...item });
            }
        }
        this.equipment = { weapon: null, shield: null, armor: null, helmet: null, accessory: null, special: null };
        if (data.equipment && typeof ItemDB !== 'undefined') {
            for (const slot in data.equipment) {
                if (data.equipment[slot]) {
                    const item = ItemDB.getById(data.equipment[slot]);
                    if (item) this.equipment[slot] = { ...item };
                }
            }
        }
        const stats = this.getTotalStats();
        this.maxHP = stats.hp;
        this.currentHP = data.currentHP || this.maxHP;
        if (this.currentHP > this.maxHP) this.currentHP = this.maxHP;
    },

    reset() {
        this.level = 1;
        this.gold = 0;
        this.currentHP = 100;
        const stats = this.getTotalStats();
        this.maxHP = stats.hp;
        this.currentHP = this.maxHP;
    }
};
