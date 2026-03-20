/* Core Game Engine - IdleUniverse */
const Game = {
    saveKey: 'idleuniverse_save',
    tickRate: 100, // ms per tick (10 ticks/sec)
    autoSaveInterval: 30000, // 30 seconds
    lastTick: 0,
    lastSave: 0,
    running: false,

    init() {
        this.loadGame();
        Combat.init();

        // Create first enemy if none exists
        if (!Enemies.currentEnemy) {
            Enemies.createEnemy(Stages.current);
        }

        // Init UI
        UI.init();

        // Set auto-combat checkbox state
        document.getElementById('auto-combat-checkbox').checked = Combat.autoCombat;

        // Start game loop
        this.lastTick = Date.now();
        this.lastSave = Date.now();
        this.running = true;
        this.loop();
    },

    loop() {
        if (!this.running) return;

        const now = Date.now();
        const dt = (now - this.lastTick) / 1000; // delta in seconds
        this.lastTick = now;

        // Update combat
        Combat.update(dt);

        // Update UI periodically (every 100ms for smooth display)
        UI.updateHeader();
        UI.updateCombatArea();

        // Auto save
        if (now - this.lastSave >= this.autoSaveInterval) {
            this.saveGame();
            this.lastSave = now;
        }

        requestAnimationFrame(() => this.loop());
    },

    levelUp() {
        if (Player.levelUp()) {
            UI.updateAll();
        }
    },

    shopBuy(id) {
        const upgrade = UI._shopUpgrades && UI._shopUpgrades.find(u => u.id === id);
        if (!upgrade) return;

        if (upgrade.currency === 'free') {
            upgrade.action();
        } else if (upgrade.currency === 'gold' && Player.gold >= upgrade.cost) {
            Player.gold -= upgrade.cost;
            upgrade.action();
        } else if (upgrade.currency === 'gems' && Player.gems >= upgrade.cost) {
            Player.gems -= upgrade.cost;
            upgrade.action();
        }
    },

    rebirth() {
        if (!Prestige.canRebirth()) return;
        const shards = Prestige.rebirth();
        if (shards) {
            UI.updateAll();
        }
    },

    buyPrestigeUpgrade(id) {
        if (Prestige.buyUpgrade(id)) {
            UI.updateAll();
        }
    },

    saveGame() {
        const saveData = {
            version: 1,
            timestamp: Date.now(),
            player: Player.getSaveData(),
            stages: Stages.getSaveData(),
            enemies: Enemies.getSaveData(),
            prestige: Prestige.getSaveData(),
            autoCombat: Combat.autoCombat
        };

        // Save equipment IDs
        saveData.player.equipment = {};
        for (const slot in Player.equipment) {
            if (Player.equipment[slot]) {
                saveData.player.equipment[slot] = Player.equipment[slot].id;
            }
        }

        try {
            localStorage.setItem(this.saveKey, JSON.stringify(saveData));
        } catch (e) {
            console.warn('Save failed:', e);
        }
    },

    loadGame() {
        try {
            const raw = localStorage.getItem(this.saveKey);
            if (!raw) return;

            const data = JSON.parse(raw);
            if (!data || !data.version) return;

            Player.loadSaveData(data.player || {});
            Stages.loadSaveData(data.stages || {});
            Enemies.loadSaveData(data.enemies || {});
            Prestige.loadSaveData(data.prestige || {});
            Combat.autoCombat = data.autoCombat || false;

            // Calculate offline progress
            if (data.timestamp && Combat.autoCombat) {
                const elapsed = (Date.now() - data.timestamp) / 1000;
                if (elapsed > 60) { // at least 1 minute away
                    const progress = Combat.calculateOfflineProgress(elapsed);
                    if (progress.gold > 0) {
                        Player.gold += progress.gold;
                        setTimeout(() => {
                            UI.showOfflinePopup(elapsed, progress.gold, progress.kills);
                        }, 500);
                    }
                }
            }

            // Create enemy for current stage
            Enemies.createEnemy(Stages.current);

        } catch (e) {
            console.warn('Load failed:', e);
        }
    },

    resetGame() {
        if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
            localStorage.removeItem(this.saveKey);
            location.reload();
        }
    },

    exportSave() {
        this.saveGame();
        const raw = localStorage.getItem(this.saveKey);
        if (raw) {
            const encoded = btoa(raw);
            prompt('Copy this save code:', encoded);
        }
    },

    importSave(code) {
        try {
            const decoded = atob(code);
            const data = JSON.parse(decoded);
            if (data && data.version) {
                localStorage.setItem(this.saveKey, decoded);
                location.reload();
            }
        } catch (e) {
            alert('Invalid save code');
        }
    }
};

// Start game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Game.init();
});
