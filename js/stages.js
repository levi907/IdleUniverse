/* Stage Progression System - IdleUniverse */
const ZoneData = [
    { name: 'Enchanted Forest', minStage: 1, bg: '#0a1a0a', accent: '#22aa44' },
    { name: 'Crystal Caverns', minStage: 101, bg: '#0a0a1a', accent: '#6688cc' },
    { name: 'Volcanic Depths', minStage: 201, bg: '#1a0a0a', accent: '#cc4422' },
    { name: 'Sunken Abyss', minStage: 301, bg: '#0a0a1a', accent: '#2266cc' },
    { name: 'Sky Citadel', minStage: 401, bg: '#0a1a1a', accent: '#44cccc' },
    { name: 'Void Wastes', minStage: 501, bg: '#0f0a1a', accent: '#8844cc' },
    { name: 'Celestial Plane', minStage: 601, bg: '#1a1a0a', accent: '#ccaa44' },
    { name: 'Chaos Realm', minStage: 701, bg: '#1a0a0f', accent: '#cc44aa' },
    { name: 'Divine Sanctum', minStage: 801, bg: '#1a1a1a', accent: '#eeeeee' },
    { name: 'Infinity Rift', minStage: 901, bg: '#0a0a0a', accent: '#ff4488' }
];

const ZoneKeys = ['forest', 'cave', 'volcano', 'ocean', 'sky', 'void', 'celestial', 'chaos', 'divine', 'infinity'];

const Stages = {
    current: 1,
    highest: 1,
    enemiesOnStage: 0,
    enemiesPerStage: 10,

    getZone(stage) {
        for (let i = ZoneData.length - 1; i >= 0; i--) {
            if (stage >= ZoneData[i].minStage) return ZoneKeys[i];
        }
        return 'forest';
    },

    getZoneData(stage) {
        for (let i = ZoneData.length - 1; i >= 0; i--) {
            if (stage >= ZoneData[i].minStage) return ZoneData[i];
        }
        return ZoneData[0];
    },

    getZoneName(stage) {
        return this.getZoneData(stage).name;
    },

    isBossStage() {
        return this.current % 10 === 0;
    },

    advance() {
        this.current++;
        this.enemiesOnStage = 0;
        if (this.current > this.highest) {
            this.highest = this.current;
        }
    },

    enemyKilled() {
        this.enemiesOnStage++;
        if (this.isBossStage()) {
            return true; // boss killed = advance
        }
        if (this.enemiesOnStage >= this.enemiesPerStage) {
            return true; // enough enemies killed = advance
        }
        return false;
    },

    retreat() {
        if (this.current > 1) {
            this.current--;
            this.enemiesOnStage = 0;
        }
    },

    setStage(stage) {
        this.current = Math.max(1, stage);
        this.enemiesOnStage = 0;
    },

    getSaveData() {
        return {
            current: this.current,
            highest: this.highest,
            enemiesOnStage: this.enemiesOnStage
        };
    },

    loadSaveData(data) {
        this.current = data.current || 1;
        this.highest = data.highest || 1;
        this.enemiesOnStage = data.enemiesOnStage || 0;
    },

    reset() {
        this.current = 1;
        this.enemiesOnStage = 0;
    }
};
