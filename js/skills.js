// === IDLE UNIVERSE - Skills System ===

const SKILLS = [
    {
        id: 'power_strike',
        name: 'Power Strike',
        icon: '⚔️',
        desc: 'Deal 3x damage',
        cooldown: 10,
        unlockLevel: 1,
        effect: (game) => {
            const dmg = game.getHeroDamage() * 3;
            game.dealDamageToEnemy(dmg, true);
            game.showToast('Power Strike! ' + formatNumber(dmg) + ' damage!');
        }
    },
    {
        id: 'heal',
        name: 'Healing Light',
        icon: '💚',
        desc: 'Restore 30% HP',
        cooldown: 15,
        unlockLevel: 3,
        effect: (game) => {
            const heal = Math.floor(game.hero.maxHp * 0.3);
            game.hero.hp = Math.min(game.hero.maxHp, game.hero.hp + heal);
            game.showDamageNumber(heal, 'heal');
            game.showToast('Healed ' + formatNumber(heal) + ' HP!');
        }
    },
    {
        id: 'berserk',
        name: 'Berserk',
        icon: '🔥',
        desc: 'Double ATK for 10s',
        cooldown: 30,
        unlockLevel: 5,
        duration: 10,
        effect: (game) => {
            game.buffs.berserk = { remaining: 10, multiplier: 2 };
            game.showToast('Berserk mode activated!');
        }
    },
    {
        id: 'critical_eye',
        name: 'Critical Eye',
        icon: '👁️',
        desc: '100% crit for 8s',
        cooldown: 25,
        unlockLevel: 8,
        duration: 8,
        effect: (game) => {
            game.buffs.critEye = { remaining: 8 };
            game.showToast('Critical Eye! All attacks crit!');
        }
    },
    {
        id: 'gold_rush',
        name: 'Gold Rush',
        icon: '💰',
        desc: '3x gold for 15s',
        cooldown: 45,
        unlockLevel: 10,
        duration: 15,
        effect: (game) => {
            game.buffs.goldRush = { remaining: 15, multiplier: 3 };
            game.showToast('Gold Rush! 3x gold!');
        }
    },
    {
        id: 'shield_wall',
        name: 'Shield Wall',
        icon: '🛡️',
        desc: 'Block all damage 5s',
        cooldown: 35,
        unlockLevel: 12,
        duration: 5,
        effect: (game) => {
            game.buffs.shield = { remaining: 5 };
            game.showToast('Shield Wall! Invincible!');
        }
    },
    {
        id: 'meteor',
        name: 'Meteor Strike',
        icon: '☄️',
        desc: 'Deal 10x damage',
        cooldown: 60,
        unlockLevel: 15,
        effect: (game) => {
            const dmg = game.getHeroDamage() * 10;
            game.dealDamageToEnemy(dmg, true);
            game.showToast('METEOR! ' + formatNumber(dmg) + ' damage!');
        }
    },
    {
        id: 'time_warp',
        name: 'Time Warp',
        icon: '⏰',
        desc: '3x speed for 10s',
        cooldown: 50,
        unlockLevel: 20,
        duration: 10,
        effect: (game) => {
            game.buffs.timeWarp = { remaining: 10, multiplier: 3 };
            game.showToast('Time Warp! 3x attack speed!');
        }
    },
];
