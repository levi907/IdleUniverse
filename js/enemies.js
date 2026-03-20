/* Enemy System - IdleUniverse */
const EnemyTypes = [
    { type: 'slime', name: 'Slime', hpMult: 0.8, goldMult: 0.9, atkMult: 0.7 },
    { type: 'skeleton', name: 'Skeleton', hpMult: 1.0, goldMult: 1.0, atkMult: 1.0 },
    { type: 'goblin', name: 'Goblin', hpMult: 0.9, goldMult: 1.2, atkMult: 0.9 },
    { type: 'orc', name: 'Orc', hpMult: 1.3, goldMult: 1.1, atkMult: 1.2 },
    { type: 'dragon', name: 'Dragon', hpMult: 1.5, goldMult: 1.5, atkMult: 1.4 },
    { type: 'demon', name: 'Demon', hpMult: 1.4, goldMult: 1.3, atkMult: 1.5 },
    { type: 'elemental', name: 'Elemental', hpMult: 1.1, goldMult: 1.2, atkMult: 1.1 },
    { type: 'golem', name: 'Golem', hpMult: 1.8, goldMult: 1.0, atkMult: 0.8 },
    { type: 'wraith', name: 'Wraith', hpMult: 0.7, goldMult: 1.4, atkMult: 1.3 },
    { type: 'titan', name: 'Titan', hpMult: 2.0, goldMult: 1.6, atkMult: 1.6 }
];

const BossNames = [
    'Ancient', 'Corrupted', 'Infernal', 'Spectral', 'Divine',
    'Dread', 'Elder', 'Primordial', 'Chaos', 'Eternal',
    'Shadow', 'Arcane', 'Void', 'Storm', 'Frost'
];

const Enemies = {
    currentEnemy: null,
    killCount: 0,
    bossTimer: 0,
    bossTimeLimit: 30,

    getEnemyTypeForStage(stage) {
        const idx = (stage - 1) % EnemyTypes.length;
        return EnemyTypes[idx];
    },

    isBossStage(stage) {
        return stage % 10 === 0;
    },

    createEnemy(stage) {
        const typeInfo = this.getEnemyTypeForStage(stage);
        const isBoss = this.isBossStage(stage);
        const baseHP = 20;
        const baseGold = 5;
        const baseAtk = 3;

        let hp = Math.floor(baseHP * typeInfo.hpMult * Math.pow(1.15, stage - 1));
        let gold = Math.floor(baseGold * typeInfo.goldMult * Math.pow(1.12, stage - 1));
        let atk = Math.floor(baseAtk * typeInfo.atkMult * Math.pow(1.1, stage - 1));

        let name = typeInfo.name;

        if (isBoss) {
            hp = Math.floor(hp * 10);
            gold = Math.floor(gold * 3);
            atk = Math.floor(atk * 2);
            const prefix = BossNames[Math.floor(stage / 10) % BossNames.length];
            name = prefix + ' ' + typeInfo.name + ' Lord';
        }

        const zone = Stages ? Stages.getZone(stage) : 'forest';

        this.currentEnemy = {
            type: typeInfo.type,
            name: name,
            maxHP: hp,
            currentHP: hp,
            gold: gold,
            atk: atk,
            stage: stage,
            isBoss: isBoss,
            zone: zone
        };

        if (isBoss) {
            this.bossTimer = this.bossTimeLimit;
        } else {
            this.bossTimer = 0;
        }

        return this.currentEnemy;
    },

    takeDamage(dmg) {
        if (!this.currentEnemy) return 0;
        const actual = Math.max(1, dmg);
        this.currentEnemy.currentHP = Math.max(0, this.currentEnemy.currentHP - actual);
        return actual;
    },

    isDead() {
        return this.currentEnemy && this.currentEnemy.currentHP <= 0;
    },

    getDropRarity(playerLevel) {
        const prestige = typeof Prestige !== 'undefined' ? Prestige.getMultipliers() : { itemDrop: 1 };
        const dropBoost = prestige.itemDrop;
        const roll = Math.random();
        const bossBonus = this.currentEnemy && this.currentEnemy.isBoss ? 2 : 1;

        const mythicalChance = 0.01 * dropBoost * bossBonus;
        const legendaryChance = 0.04 * dropBoost * bossBonus;
        const epicChance = 0.10 * dropBoost * bossBonus;
        const rareChance = 0.25 * dropBoost * bossBonus;

        if (roll < mythicalChance && playerLevel >= 200) return 'mythical';
        if (roll < mythicalChance + legendaryChance && playerLevel >= 100) return 'legendary';
        if (roll < mythicalChance + legendaryChance + epicChance && playerLevel >= 50) return 'epic';
        if (roll < mythicalChance + legendaryChance + epicChance + rareChance && playerLevel >= 20) return 'rare';
        return 'common';
    },

    rollDrop(playerLevel) {
        const dropChance = this.currentEnemy && this.currentEnemy.isBoss ? 1.0 : 0.15;
        if (Math.random() > dropChance) return null;

        const rarity = this.getDropRarity(playerLevel);
        const pool = typeof ItemDB !== 'undefined' ? ItemDB.getDropPool(playerLevel).filter(i => i.rarity === rarity) : [];
        if (pool.length === 0) return null;

        const item = pool[Math.floor(Math.random() * pool.length)];
        return { ...item };
    },

    updateBossTimer(dt) {
        if (!this.currentEnemy || !this.currentEnemy.isBoss) return false;
        this.bossTimer -= dt;
        if (this.bossTimer <= 0) {
            this.bossTimer = 0;
            return true; // timer expired
        }
        return false;
    },

    getSaveData() {
        return { killCount: this.killCount };
    },

    loadSaveData(data) {
        this.killCount = data.killCount || 0;
    }
};
