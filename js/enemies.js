// === IDLE UNIVERSE - Enemies Database ===

// SVG generators for enemies
const ENEMY_SVGS = {
    slime: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="95" rx="40" ry="10" fill="rgba(0,0,0,0.3)"/>
        <path d="M15 80 Q10 50 25 35 Q35 20 50 18 Q65 20 75 35 Q90 50 85 80 Q75 95 50 95 Q25 95 15 80Z" fill="${color}" stroke="#333" stroke-width="1.5"/>
        <path d="M25 60 Q30 45 45 42 Q35 50 30 65Z" fill="rgba(255,255,255,0.3)"/>
        <circle cx="38" cy="55" r="6" fill="white"/>
        <circle cx="62" cy="55" r="6" fill="white"/>
        <circle cx="40" cy="56" r="3" fill="#222"/>
        <circle cx="64" cy="56" r="3" fill="#222"/>
        <path d="M42 72 Q50 78 58 72" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    skeleton: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="110" rx="15" ry="5" fill="rgba(0,0,0,0.3)"/>
        <circle cx="50" cy="30" r="18" fill="${color}" stroke="#888" stroke-width="1.5"/>
        <circle cx="42" cy="28" r="6" fill="#222"/>
        <circle cx="58" cy="28" r="6" fill="#222"/>
        <circle cx="42" cy="28" r="2" fill="${color === '#e8e8e8' ? '#e74c3c' : '#ff4444'}"/>
        <circle cx="58" cy="28" r="2" fill="${color === '#e8e8e8' ? '#e74c3c' : '#ff4444'}"/>
        <path d="M43 38 L46 42 L50 38 L54 42 L57 38" fill="none" stroke="#222" stroke-width="1.5"/>
        <line x1="50" y1="48" x2="50" y2="85" stroke="${color}" stroke-width="4"/>
        <line x1="50" y1="55" x2="30" y2="70" stroke="${color}" stroke-width="3"/>
        <line x1="50" y1="55" x2="70" y2="70" stroke="${color}" stroke-width="3"/>
        <line x1="50" y1="85" x2="35" y2="108" stroke="${color}" stroke-width="3"/>
        <line x1="50" y1="85" x2="65" y2="108" stroke="${color}" stroke-width="3"/>
    </svg>`,
    goblin: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="112" rx="18" ry="5" fill="rgba(0,0,0,0.3)"/>
        <ellipse cx="50" cy="75" rx="20" ry="28" fill="${color}" stroke="#333" stroke-width="1.5"/>
        <circle cx="50" cy="40" r="20" fill="${color}" stroke="#333" stroke-width="1.5"/>
        <polygon points="30,30 20,10 35,25" fill="${color}" stroke="#333" stroke-width="1"/>
        <polygon points="70,30 80,10 65,25" fill="${color}" stroke="#333" stroke-width="1"/>
        <circle cx="42" cy="38" r="5" fill="white"/>
        <circle cx="58" cy="38" r="5" fill="white"/>
        <circle cx="43" cy="39" r="2.5" fill="#222"/>
        <circle cx="59" cy="39" r="2.5" fill="#222"/>
        <ellipse cx="50" cy="48" rx="4" ry="2" fill="#2d8b2d"/>
        <path d="M42 54 Q50 60 58 54" fill="none" stroke="#333" stroke-width="1.5"/>
        <line x1="30" y1="65" x2="15" y2="80" stroke="${color}" stroke-width="4"/>
        <line x1="70" y1="65" x2="85" y2="80" stroke="${color}" stroke-width="4"/>
        <line x1="40" y1="100" x2="35" y2="112" stroke="${color}" stroke-width="4"/>
        <line x1="60" y1="100" x2="65" y2="112" stroke="${color}" stroke-width="4"/>
    </svg>`,
    dragon: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="112" rx="25" ry="6" fill="rgba(0,0,0,0.3)"/>
        <path d="M30 70 Q25 50 35 35 L50 25 L65 35 Q75 50 70 70 Q70 95 50 100 Q30 95 30 70Z" fill="${color}" stroke="#333" stroke-width="1.5"/>
        <polygon points="42,25 35,8 48,20" fill="${color}" stroke="#333" stroke-width="1"/>
        <polygon points="58,25 65,8 52,20" fill="${color}" stroke="#333" stroke-width="1"/>
        <path d="M20 50 Q5 35 15 25 Q20 35 30 45Z" fill="${color}" stroke="#333" stroke-width="1" opacity="0.8"/>
        <path d="M80 50 Q95 35 85 25 Q80 35 70 45Z" fill="${color}" stroke="#333" stroke-width="1" opacity="0.8"/>
        <circle cx="42" cy="42" r="5" fill="#ffd700"/>
        <circle cx="58" cy="42" r="5" fill="#ffd700"/>
        <circle cx="43" cy="43" r="2.5" fill="#222"/>
        <circle cx="59" cy="43" r="2.5" fill="#222"/>
        <path d="M45 55 L47 60 L50 55 L53 60 L55 55" fill="none" stroke="#ff4444" stroke-width="1.5"/>
        <path d="M35 90 Q30 105 25 110" stroke="${color}" stroke-width="3" fill="none"/>
        <path d="M65 90 Q70 105 75 110" stroke="${color}" stroke-width="3" fill="none"/>
    </svg>`,
    demon: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="112" rx="20" ry="6" fill="rgba(0,0,0,0.3)"/>
        <path d="M30 65 Q28 45 38 32 L50 25 L62 32 Q72 45 70 65 Q68 95 50 100 Q32 95 30 65Z" fill="${color}" stroke="#333" stroke-width="1.5"/>
        <polygon points="38,30 25,5 42,22" fill="#333"/>
        <polygon points="62,30 75,5 58,22" fill="#333"/>
        <circle cx="42" cy="42" r="5" fill="#ff0000"/>
        <circle cx="58" cy="42" r="5" fill="#ff0000"/>
        <circle cx="42" cy="42" r="2" fill="#ffd700"/>
        <circle cx="58" cy="42" r="2" fill="#ffd700"/>
        <path d="M40 58 Q50 65 60 58" fill="none" stroke="#ff4444" stroke-width="2"/>
        <path d="M22 50 Q8 40 12 30 L28 45Z" fill="${color}" opacity="0.7"/>
        <path d="M78 50 Q92 40 88 30 L72 45Z" fill="${color}" opacity="0.7"/>
    </svg>`,
    ghost: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 55 Q25 20 50 18 Q75 20 75 55 L75 95 L65 85 L55 95 L45 85 L35 95 L25 85Z" fill="${color}" stroke="#555" stroke-width="1" opacity="0.8"/>
        <circle cx="40" cy="48" r="7" fill="white"/>
        <circle cx="60" cy="48" r="7" fill="white"/>
        <circle cx="42" cy="50" r="3" fill="#222"/>
        <circle cx="62" cy="50" r="3" fill="#222"/>
        <ellipse cx="50" cy="68" rx="6" ry="8" fill="#222" opacity="0.6"/>
    </svg>`,
    golem: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="114" rx="22" ry="6" fill="rgba(0,0,0,0.3)"/>
        <rect x="30" y="55" width="40" height="45" rx="5" fill="${color}" stroke="#555" stroke-width="2"/>
        <rect x="32" y="25" width="36" height="32" rx="8" fill="${color}" stroke="#555" stroke-width="2"/>
        <rect x="42" cy="38" width="5" height="5" rx="1" fill="#ffd700"/>
        <rect x="53" cy="38" width="5" height="5" rx="1" fill="#ffd700"/>
        <rect x="15" y="58" width="15" height="35" rx="5" fill="${color}" stroke="#555" stroke-width="1.5"/>
        <rect x="70" y="58" width="15" height="35" rx="5" fill="${color}" stroke="#555" stroke-width="1.5"/>
        <rect x="33" y="100" width="14" height="14" rx="3" fill="${color}" stroke="#555" stroke-width="1.5"/>
        <rect x="53" y="100" width="14" height="14" rx="3" fill="${color}" stroke="#555" stroke-width="1.5"/>
        <circle cx="44" cy="40" r="4" fill="#ffd700"/>
        <circle cx="56" cy="40" r="4" fill="#ffd700"/>
    </svg>`,
    wizard: (color) => `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="112" rx="16" ry="5" fill="rgba(0,0,0,0.3)"/>
        <path d="M30 55 L50 5 L70 55Z" fill="${color}" stroke="#333" stroke-width="1.5"/>
        <circle cx="50" cy="12" r="4" fill="#ffd700"/>
        <circle cx="50" cy="55" r="18" fill="#f5deb3" stroke="#333" stroke-width="1"/>
        <circle cx="44" cy="52" r="3" fill="white"/>
        <circle cx="56" cy="52" r="3" fill="white"/>
        <circle cx="44" cy="53" r="1.5" fill="#222"/>
        <circle cx="56" cy="53" r="1.5" fill="#222"/>
        <path d="M30 70 L50 65 L70 70 L65 112 L35 112Z" fill="${color}" stroke="#333" stroke-width="1"/>
        <line x1="75" y1="78" x2="92" y2="45" stroke="#8B7355" stroke-width="3"/>
        <circle cx="92" cy="42" r="4" fill="#9b59b6"/>
    </svg>`,
};

// Hero SVG
const HERO_SVG = `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
    <!-- Shadow -->
    <ellipse cx="50" cy="114" rx="20" ry="5" fill="rgba(0,0,0,0.3)"/>
    <!-- Body -->
    <rect x="35" y="55" width="30" height="40" rx="4" fill="#3a6bc5" stroke="#2a4a8a" stroke-width="1.5"/>
    <!-- Belt -->
    <rect x="35" y="80" width="30" height="5" fill="#8B7355"/>
    <rect x="47" y="78" width="6" height="9" rx="1" fill="#ffd700"/>
    <!-- Armor details -->
    <line x1="50" y1="55" x2="50" y2="80" stroke="#2a4a8a" stroke-width="1" opacity="0.5"/>
    <path d="M35 58 L50 65 L65 58" fill="none" stroke="#4a8eff" stroke-width="1.5" opacity="0.6"/>
    <!-- Head -->
    <circle cx="50" cy="40" r="16" fill="#f5deb3" stroke="#d4a76a" stroke-width="1"/>
    <!-- Hair -->
    <path d="M34 35 Q34 22 50 20 Q66 22 66 35" fill="#4a3728" stroke="none"/>
    <path d="M34 35 Q30 30 34 25" fill="#4a3728"/>
    <path d="M66 35 Q70 30 66 25" fill="#4a3728"/>
    <!-- Eyes -->
    <circle cx="44" cy="40" r="2.5" fill="#4a9eff"/>
    <circle cx="56" cy="40" r="2.5" fill="#4a9eff"/>
    <circle cx="44" cy="40" r="1" fill="#222"/>
    <circle cx="56" cy="40" r="1" fill="#222"/>
    <!-- Mouth -->
    <path d="M46 48 Q50 52 54 48" fill="none" stroke="#c4956a" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Arms -->
    <rect x="18" y="58" width="17" height="8" rx="4" fill="#3a6bc5" stroke="#2a4a8a" stroke-width="1"/>
    <rect x="65" y="58" width="17" height="8" rx="4" fill="#3a6bc5" stroke="#2a4a8a" stroke-width="1"/>
    <!-- Hands -->
    <circle cx="18" cy="62" r="5" fill="#f5deb3"/>
    <circle cx="82" cy="62" r="5" fill="#f5deb3"/>
    <!-- Sword in right hand -->
    <line x1="82" y1="57" x2="82" y2="30" stroke="#c0c0c0" stroke-width="3" stroke-linecap="round"/>
    <line x1="76" y1="57" x2="88" y2="57" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
    <polygon points="82,30 79,24 82,18 85,24" fill="#c0c0c0"/>
    <!-- Legs -->
    <rect x="37" y="95" width="11" height="18" rx="3" fill="#2a2a5a" stroke="#1a1a3a" stroke-width="1"/>
    <rect x="52" y="95" width="11" height="18" rx="3" fill="#2a2a5a" stroke="#1a1a3a" stroke-width="1"/>
    <!-- Boots -->
    <rect x="35" y="108" width="15" height="6" rx="3" fill="#5a3a1a"/>
    <rect x="50" y="108" width="15" height="6" rx="3" fill="#5a3a1a"/>
    <!-- Cape -->
    <path d="M38 55 Q25 75 30 112 L35 112 Q32 80 40 60Z" fill="#c0392b" opacity="0.8"/>
</svg>`;

// Enemy templates by stage ranges
const ENEMY_TEMPLATES = [
    // Stage 1-5
    { name: 'Green Slime', type: 'slime', color: '#4ecdc4', baseHp: 30, baseAtk: 3, gold: 5, xp: 3, minStage: 1, maxStage: 5 },
    { name: 'Blue Slime', type: 'slime', color: '#3498db', baseHp: 40, baseAtk: 4, gold: 6, xp: 4, minStage: 1, maxStage: 8 },
    { name: 'Forest Goblin', type: 'goblin', color: '#27ae60', baseHp: 50, baseAtk: 5, gold: 8, xp: 5, minStage: 3, maxStage: 10 },
    // Stage 5-15
    { name: 'Bone Walker', type: 'skeleton', color: '#e8e8e8', baseHp: 80, baseAtk: 8, gold: 12, xp: 8, minStage: 5, maxStage: 15 },
    { name: 'Cave Goblin', type: 'goblin', color: '#7f8c8d', baseHp: 90, baseAtk: 10, gold: 14, xp: 10, minStage: 6, maxStage: 18 },
    { name: 'Wailing Ghost', type: 'ghost', color: '#a8d8ea', baseHp: 70, baseAtk: 12, gold: 15, xp: 12, minStage: 8, maxStage: 20 },
    { name: 'Red Slime', type: 'slime', color: '#e74c3c', baseHp: 100, baseAtk: 9, gold: 13, xp: 9, minStage: 8, maxStage: 15 },
    // Stage 15-30
    { name: 'Dark Wizard', type: 'wizard', color: '#8e44ad', baseHp: 150, baseAtk: 20, gold: 25, xp: 18, minStage: 15, maxStage: 30 },
    { name: 'Stone Golem', type: 'golem', color: '#95a5a6', baseHp: 300, baseAtk: 15, gold: 30, xp: 20, minStage: 18, maxStage: 35 },
    { name: 'Phantom Knight', type: 'skeleton', color: '#bdc3c7', baseHp: 200, baseAtk: 22, gold: 28, xp: 22, minStage: 20, maxStage: 35 },
    // Stage 30-50
    { name: 'Shadow Demon', type: 'demon', color: '#5b2c6f', baseHp: 400, baseAtk: 35, gold: 50, xp: 35, minStage: 30, maxStage: 50 },
    { name: 'Elder Dragon', type: 'dragon', color: '#c0392b', baseHp: 600, baseAtk: 40, gold: 65, xp: 45, minStage: 35, maxStage: 55 },
    { name: 'Archmage', type: 'wizard', color: '#2980b9', baseHp: 350, baseAtk: 45, gold: 55, xp: 40, minStage: 35, maxStage: 50 },
    { name: 'Iron Golem', type: 'golem', color: '#7f8c8d', baseHp: 800, baseAtk: 30, gold: 60, xp: 38, minStage: 38, maxStage: 55 },
    // Stage 50-75
    { name: 'Abyssal Demon', type: 'demon', color: '#e74c3c', baseHp: 1000, baseAtk: 60, gold: 100, xp: 60, minStage: 50, maxStage: 75 },
    { name: 'Ancient Dragon', type: 'dragon', color: '#2c3e50', baseHp: 1500, baseAtk: 70, gold: 120, xp: 75, minStage: 55, maxStage: 80 },
    { name: 'Death Knight', type: 'skeleton', color: '#1a1a2e', baseHp: 900, baseAtk: 65, gold: 110, xp: 65, minStage: 50, maxStage: 75 },
    { name: 'Spectral Lord', type: 'ghost', color: '#d5d5ff', baseHp: 700, baseAtk: 75, gold: 115, xp: 70, minStage: 55, maxStage: 75 },
    // Stage 75-100
    { name: 'Void Dragon', type: 'dragon', color: '#1a0033', baseHp: 3000, baseAtk: 100, gold: 200, xp: 100, minStage: 75, maxStage: 100 },
    { name: 'Demon King', type: 'demon', color: '#660000', baseHp: 5000, baseAtk: 120, gold: 250, xp: 130, minStage: 80, maxStage: 100 },
    { name: 'World Golem', type: 'golem', color: '#ffd700', baseHp: 8000, baseAtk: 80, gold: 300, xp: 150, minStage: 85, maxStage: 100 },
    { name: 'God Wizard', type: 'wizard', color: '#ffd700', baseHp: 4000, baseAtk: 130, gold: 280, xp: 140, minStage: 90, maxStage: 100 },
];

// Boss templates (appear every 5 stages)
const BOSS_TEMPLATES = [
    { name: 'King Slime', type: 'slime', color: '#ffd700', hpMult: 5, atkMult: 2, goldMult: 10, xpMult: 5 },
    { name: 'Goblin Chief', type: 'goblin', color: '#e67e22', hpMult: 5, atkMult: 2, goldMult: 10, xpMult: 5 },
    { name: 'Lich Lord', type: 'skeleton', color: '#9b59b6', hpMult: 6, atkMult: 2.5, goldMult: 12, xpMult: 6 },
    { name: 'Inferno Dragon', type: 'dragon', color: '#ff4444', hpMult: 8, atkMult: 3, goldMult: 15, xpMult: 8 },
    { name: 'Demon Overlord', type: 'demon', color: '#ff0000', hpMult: 10, atkMult: 3.5, goldMult: 20, xpMult: 10 },
];

function getEnemySVG(type, color) {
    const gen = ENEMY_SVGS[type] || ENEMY_SVGS.slime;
    return gen(color);
}

function getEnemyForStage(stage) {
    const available = ENEMY_TEMPLATES.filter(e => stage >= e.minStage && stage <= e.maxStage);
    if (available.length === 0) {
        // Scale the last enemies
        const last = ENEMY_TEMPLATES[ENEMY_TEMPLATES.length - 1];
        const scaleFactor = Math.pow(1.15, stage - last.maxStage);
        return {
            name: last.name,
            type: last.type,
            color: last.color,
            hp: Math.floor(last.baseHp * scaleFactor * (1 + stage * 0.5)),
            atk: Math.floor(last.baseAtk * scaleFactor * (1 + stage * 0.3)),
            gold: Math.floor(last.gold * scaleFactor * (1 + stage * 0.2)),
            xp: Math.floor(last.xp * scaleFactor * (1 + stage * 0.2)),
        };
    }
    const template = available[Math.floor(Math.random() * available.length)];
    const scaleFactor = 1 + (stage - template.minStage) * 0.3;
    return {
        name: template.name,
        type: template.type,
        color: template.color,
        hp: Math.floor(template.baseHp * scaleFactor),
        atk: Math.floor(template.baseAtk * scaleFactor),
        gold: Math.floor(template.gold * scaleFactor),
        xp: Math.floor(template.xp * scaleFactor),
    };
}

function getBossForStage(stage) {
    const idx = Math.min(Math.floor(stage / 20), BOSS_TEMPLATES.length - 1);
    const boss = BOSS_TEMPLATES[idx];
    const baseEnemy = getEnemyForStage(stage);
    return {
        name: boss.name,
        type: boss.type,
        color: boss.color,
        hp: Math.floor(baseEnemy.hp * boss.hpMult),
        atk: Math.floor(baseEnemy.atk * boss.atkMult),
        gold: Math.floor(baseEnemy.gold * boss.goldMult),
        xp: Math.floor(baseEnemy.xp * boss.xpMult),
        isBoss: true,
    };
}
