/* Combat System - IdleUniverse */
const Combat = {
    autoCombat: false,
    autoTimer: 0,
    lastAttackTime: 0,
    damageNumbers: [],
    isInCombat: true,

    init() {
        this.autoCombat = false;
        this.autoTimer = 0;
    },

    getAttackInterval() {
        const stats = Player.getTotalStats();
        return Math.max(0.1, 1.0 / stats.spd);
    },

    calculateDamage(attacker) {
        const stats = typeof attacker === 'object' && attacker.atk !== undefined
            ? attacker
            : Player.getTotalStats();

        let dmg = stats.atk + Math.floor(stats.magic * 0.3);
        let isCrit = false;

        if (stats.critRate && Math.random() < stats.critRate) {
            dmg = Math.floor(dmg * (1 + (stats.critDmg || 0.5)));
            isCrit = true;
        }

        // Add some variance (90-110%)
        dmg = Math.floor(dmg * (0.9 + Math.random() * 0.2));
        return { damage: Math.max(1, dmg), isCrit };
    },

    playerAttack() {
        if (!Enemies.currentEnemy || Enemies.isDead()) return null;

        const { damage, isCrit } = this.calculateDamage(Player.getTotalStats());
        const actual = Enemies.takeDamage(damage);

        this.spawnDamageNumber(actual, isCrit, 'enemy');

        if (Enemies.isDead()) {
            this.onEnemyKilled();
        }

        return { damage: actual, isCrit };
    },

    tapAttack() {
        if (!Enemies.currentEnemy || Enemies.isDead()) return null;

        const stats = Player.getTotalStats();
        let dmg = Math.floor(stats.atk * 0.5 + stats.magic * 0.2);
        let isCrit = false;

        if (Math.random() < stats.critRate) {
            dmg = Math.floor(dmg * (1 + stats.critDmg));
            isCrit = true;
        }

        dmg = Math.floor(dmg * (0.9 + Math.random() * 0.2));
        dmg = Math.max(1, dmg);

        const actual = Enemies.takeDamage(dmg);
        this.spawnDamageNumber(actual, isCrit, 'enemy');

        if (Enemies.isDead()) {
            this.onEnemyKilled();
        }

        return { damage: actual, isCrit };
    },

    enemyAttack() {
        if (!Enemies.currentEnemy || !Player.isAlive()) return null;

        const enemy = Enemies.currentEnemy;
        let dmg = enemy.atk;
        dmg = Math.floor(dmg * (0.85 + Math.random() * 0.3));
        dmg = Math.max(1, dmg);

        const actual = Player.takeDamage(dmg);
        this.spawnDamageNumber(actual, false, 'player');

        if (!Player.isAlive()) {
            this.onPlayerDeath();
        }

        return { damage: actual };
    },

    onEnemyKilled() {
        const enemy = Enemies.currentEnemy;
        if (!enemy) return;

        // Award gold
        const prestige = Player.getPrestigeMultipliers();
        const goldEarned = Math.floor(enemy.gold * prestige.gold);
        Player.gold += goldEarned;
        Enemies.killCount++;

        // Try drop
        const drop = Enemies.rollDrop(Player.level);
        if (drop) {
            if (Player.addItem(drop)) {
                if (typeof UI !== 'undefined') {
                    UI.showLootNotification(drop);
                }
            }
        }

        // Check stage advancement
        const shouldAdvance = Stages.enemyKilled();

        if (shouldAdvance) {
            Stages.advance();
        }

        // Spawn new enemy
        Enemies.createEnemy(Stages.current);
        Player.heal(Math.floor(Player.maxHP * 0.05)); // heal 5% on kill

        if (typeof UI !== 'undefined') {
            UI.updateAll();
        }
    },

    onPlayerDeath() {
        // Revive at current stage with full HP after a brief delay
        Player.fullHeal();
        // Optionally retreat one stage
        if (Stages.current > 1 && Enemies.currentEnemy && Enemies.currentEnemy.isBoss) {
            Stages.retreat();
            Enemies.createEnemy(Stages.current);
        }
    },

    update(dt) {
        if (!this.isInCombat || !Enemies.currentEnemy) return;

        // Boss timer
        if (Enemies.currentEnemy.isBoss && Enemies.bossTimer > 0) {
            const expired = Enemies.updateBossTimer(dt);
            if (expired) {
                // Boss timer ran out - retreat
                Stages.retreat();
                Enemies.createEnemy(Stages.current);
                Player.fullHeal();
                if (typeof UI !== 'undefined') UI.updateAll();
                return;
            }
        }

        // Auto combat
        if (this.autoCombat) {
            this.autoTimer += dt;
            const interval = this.getAttackInterval();
            if (this.autoTimer >= interval) {
                this.autoTimer -= interval;
                this.playerAttack();

                // Enemy attacks back
                if (Enemies.currentEnemy && !Enemies.isDead()) {
                    this.enemyAttack();
                }
            }
        }

        // Cleanup old damage numbers
        this.damageNumbers = this.damageNumbers.filter(d => Date.now() - d.time < 1000);
    },

    spawnDamageNumber(damage, isCrit, target) {
        const side = target === 'enemy' ? 'right' : 'left';
        this.damageNumbers.push({
            damage,
            isCrit,
            side,
            x: side === 'right' ? 60 + Math.random() * 20 : 10 + Math.random() * 20,
            y: 30 + Math.random() * 40,
            time: Date.now()
        });

        if (typeof UI !== 'undefined') {
            UI.renderDamageNumber(damage, isCrit, side);
        }
    },

    calculateOfflineProgress(seconds) {
        if (!this.autoCombat) return { gold: 0, kills: 0 };

        const maxSeconds = 8 * 3600; // cap at 8 hours
        seconds = Math.min(seconds, maxSeconds);

        const dps = Player.getDPS();
        const stage = Stages.current;
        const enemyType = Enemies.getEnemyTypeForStage(stage);
        const baseHP = 20;
        const baseGold = 5;

        const avgEnemyHP = Math.floor(baseHP * enemyType.hpMult * Math.pow(1.15, stage - 1));
        const avgGold = Math.floor(baseGold * enemyType.goldMult * Math.pow(1.12, stage - 1));

        if (dps <= 0 || avgEnemyHP <= 0) return { gold: 0, kills: 0 };

        const killTime = avgEnemyHP / dps;
        const kills = Math.floor(seconds / Math.max(killTime, 0.5));

        const prestige = Player.getPrestigeMultipliers();
        const offlineEfficiency = 0.5 * prestige.offline;
        const gold = Math.floor(kills * avgGold * prestige.gold * offlineEfficiency);

        return { gold, kills };
    }
};
