// === IDLE UNIVERSE - Magical Items Database ===
// Items from every conceivable genre of media, games, anime, mythology, and fantasy

const RARITY = {
    COMMON: { name: 'Common', color: '#aaaaaa', multiplier: 1.0 },
    UNCOMMON: { name: 'Uncommon', color: '#2ecc71', multiplier: 1.5 },
    RARE: { name: 'Rare', color: '#3498db', multiplier: 2.5 },
    EPIC: { name: 'Epic', color: '#9b59b6', multiplier: 4.0 },
    LEGENDARY: { name: 'Legendary', color: '#f39c12', multiplier: 7.0 },
    MYTHIC: { name: 'Mythic', color: '#e74c3c', multiplier: 12.0 },
    DIVINE: { name: 'Divine', color: '#ffd700', multiplier: 20.0 },
};

const ITEM_TYPES = {
    WEAPON: 'weapon',
    ARMOR: 'armor',
    ACCESSORY: 'accessory',
    ARTIFACT: 'artifact',
};

// SVG icon generators for weapons
const WEAPON_SVGS = {
    sword: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="blade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="#fff"/>
        </linearGradient></defs>
        <line x1="32" y1="8" x2="32" y2="44" stroke="url(#blade)" stroke-width="5" stroke-linecap="round"/>
        <line x1="22" y1="40" x2="42" y2="40" stroke="#8B7355" stroke-width="4" stroke-linecap="round"/>
        <line x1="32" y1="44" x2="32" y2="56" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <circle cx="32" cy="8" r="2" fill="${color}"/>
    </svg>`,
    axe: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="12" x2="32" y2="56" stroke="#8B7355" stroke-width="4" stroke-linecap="round"/>
        <path d="M20 12 Q15 20 20 28 L32 20 Z" fill="${color}" stroke="#555" stroke-width="1"/>
        <path d="M44 12 Q49 20 44 28 L32 20 Z" fill="${color}" stroke="#555" stroke-width="1"/>
    </svg>`,
    staff: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="16" x2="32" y2="58" stroke="#8B7355" stroke-width="4" stroke-linecap="round"/>
        <circle cx="32" cy="12" r="8" fill="none" stroke="${color}" stroke-width="2"/>
        <circle cx="32" cy="12" r="4" fill="${color}" opacity="0.7"/>
        <circle cx="32" cy="12" r="2" fill="#fff"/>
    </svg>`,
    bow: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 10 Q10 32 20 54" fill="none" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <line x1="20" y1="10" x2="20" y2="54" stroke="${color}" stroke-width="1.5"/>
        <line x1="20" y1="32" x2="50" y2="32" stroke="#8B7355" stroke-width="2" stroke-linecap="round"/>
        <polygon points="50,28 56,32 50,36" fill="${color}"/>
    </svg>`,
    dagger: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="14" x2="32" y2="38" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <line x1="26" y1="38" x2="38" y2="38" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <line x1="32" y1="38" x2="32" y2="52" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    hammer: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="24" x2="32" y2="58" stroke="#8B7355" stroke-width="4" stroke-linecap="round"/>
        <rect x="18" y="10" width="28" height="16" rx="3" fill="${color}" stroke="#555" stroke-width="1"/>
    </svg>`,
    scythe: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="36" y1="14" x2="28" y2="58" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <path d="M36 14 Q50 10 52 24 Q46 22 36 26 Z" fill="${color}" stroke="#555" stroke-width="1"/>
    </svg>`,
    wand: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="18" x2="32" y2="54" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <polygon points="32,8 28,18 36,18" fill="${color}"/>
        <circle cx="32" cy="12" r="2" fill="#fff"/>
    </svg>`,
    shield: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 14 L32 10 L48 14 L48 36 Q48 52 32 58 Q16 52 16 36 Z" fill="${color}" stroke="#555" stroke-width="1.5" opacity="0.8"/>
        <path d="M24 20 L32 18 L40 20 L40 34 Q40 44 32 48 Q24 44 24 34 Z" fill="none" stroke="#fff" stroke-width="1" opacity="0.5"/>
    </svg>`,
    spear: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="20" x2="32" y2="58" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <polygon points="32,6 26,20 38,20" fill="${color}" stroke="#555" stroke-width="1"/>
    </svg>`,
    katana: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M34 8 Q30 28 32 44" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <line x1="26" y1="44" x2="38" y2="42" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <line x1="32" y1="44" x2="30" y2="56" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    trident: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <line x1="32" y1="20" x2="32" y2="58" stroke="#8B7355" stroke-width="3" stroke-linecap="round"/>
        <polygon points="32,6 28,20 36,20" fill="${color}"/>
        <polygon points="22,10 20,22 28,18" fill="${color}"/>
        <polygon points="42,10 44,22 36,18" fill="${color}"/>
    </svg>`,
};

const ARMOR_SVGS = {
    chestplate: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 16 L32 12 L46 16 L48 40 L40 48 L24 48 L16 40 Z" fill="${color}" stroke="#555" stroke-width="1.5" opacity="0.85"/>
        <line x1="32" y1="12" x2="32" y2="48" stroke="#fff" stroke-width="1" opacity="0.3"/>
    </svg>`,
    robe: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 14 L32 10 L42 14 L46 54 L18 54 Z" fill="${color}" stroke="#555" stroke-width="1" opacity="0.8"/>
        <path d="M22 14 Q20 20 18 26 L22 24 Z" fill="${color}" opacity="0.6"/>
        <path d="M42 14 Q44 20 46 26 L42 24 Z" fill="${color}" opacity="0.6"/>
    </svg>`,
    helmet: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 36 Q18 14 32 10 Q46 14 46 36 L42 40 L22 40 Z" fill="${color}" stroke="#555" stroke-width="1.5"/>
        <rect x="24" y="30" width="16" height="6" rx="1" fill="#222" opacity="0.6"/>
    </svg>`,
};

const ACCESSORY_SVGS = {
    ring: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="14" fill="none" stroke="${color}" stroke-width="5"/>
        <circle cx="32" cy="18" r="4" fill="${color}"/>
        <circle cx="32" cy="18" r="2" fill="#fff" opacity="0.7"/>
    </svg>`,
    amulet: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 10 Q32 14 40 10" fill="none" stroke="#888" stroke-width="2"/>
        <circle cx="32" cy="36" r="14" fill="${color}" stroke="#555" stroke-width="1.5" opacity="0.8"/>
        <circle cx="32" cy="36" r="6" fill="#fff" opacity="0.3"/>
        <line x1="28" y1="18" x2="32" y2="22" stroke="#888" stroke-width="2"/>
        <line x1="36" y1="18" x2="32" y2="22" stroke="#888" stroke-width="2"/>
    </svg>`,
    cape: (color) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12 L42 12 Q48 32 44 56 L20 56 Q16 32 22 12 Z" fill="${color}" stroke="#555" stroke-width="1" opacity="0.8"/>
        <path d="M26 12 L38 12 Q42 28 38 44 L26 44 Q22 28 26 12 Z" fill="${color}" opacity="0.5"/>
    </svg>`,
};

function getWeaponSVG(type, color) {
    const gen = WEAPON_SVGS[type] || WEAPON_SVGS.sword;
    return gen(color);
}

function getArmorSVG(type, color) {
    const gen = ARMOR_SVGS[type] || ARMOR_SVGS.chestplate;
    return gen(color);
}

function getAccessorySVG(type, color) {
    const gen = ACCESSORY_SVGS[type] || ACCESSORY_SVGS.ring;
    return gen(color);
}

// Master item database - magical items from all genres of media
const ALL_ITEMS = [
    // === STAGE 1-10: Common Starting Items ===
    { id: 'rusty_sword', name: 'Rusty Sword', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'COMMON', level: 1, atk: 3, desc: 'A worn blade, still sharp enough.', origin: 'Classic RPG', lore: 'Every adventure begins with a humble blade.' },
    { id: 'wooden_shield', name: 'Wooden Shield', type: ITEM_TYPES.ARMOR, subtype: 'shield', rarity: 'COMMON', level: 1, def: 3, desc: 'Basic wooden protection.', origin: 'Classic RPG', lore: 'Carved from an old oak tree.' },
    { id: 'copper_ring', name: 'Copper Ring', type: ITEM_TYPES.ACCESSORY, subtype: 'ring', rarity: 'COMMON', level: 1, hp: 10, desc: '+10 HP', origin: 'Classic RPG', lore: 'A simple band with faint warmth.' },
    { id: 'training_dagger', name: 'Training Dagger', type: ITEM_TYPES.WEAPON, subtype: 'dagger', rarity: 'COMMON', level: 2, atk: 5, spd: 0.1, desc: 'Quick and light.', origin: 'Roguelike', lore: 'Practice makes perfect.' },
    { id: 'leather_vest', name: 'Leather Vest', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'COMMON', level: 2, def: 4, hp: 5, desc: 'Basic leather armor.', origin: 'Classic RPG', lore: 'Smells like adventure.' },
    { id: 'herb_pouch', name: 'Herb Pouch', type: ITEM_TYPES.ACCESSORY, subtype: 'amulet', rarity: 'COMMON', level: 3, hp: 15, desc: 'Passive healing herbs.', origin: 'JRPG', lore: 'Fresh healing herbs from the village.' },

    // === STAGE 5-15: Uncommon Items ===
    { id: 'iron_longsword', name: 'Iron Longsword', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'UNCOMMON', level: 5, atk: 12, desc: 'A proper warrior\'s blade.', origin: 'Dark Souls', lore: 'Forged in the fires of the first forge.' },
    { id: 'hunters_bow', name: 'Hunter\'s Bow', type: ITEM_TYPES.WEAPON, subtype: 'bow', rarity: 'UNCOMMON', level: 5, atk: 10, crit: 3, desc: 'Steady aim, true flight.', origin: 'Monster Hunter', lore: 'Used by forest wardens for generations.' },
    { id: 'apprentice_staff', name: 'Apprentice Staff', type: ITEM_TYPES.WEAPON, subtype: 'staff', rarity: 'UNCOMMON', level: 6, atk: 8, crit: 2, desc: 'Channels raw magical energy.', origin: 'Harry Potter', lore: 'The staff chose you.' },
    { id: 'chainmail', name: 'Chainmail Shirt', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'UNCOMMON', level: 6, def: 10, desc: 'Interlocking metal rings.', origin: 'Medieval', lore: 'Each ring was hand-forged by a blacksmith.' },
    { id: 'silver_amulet', name: 'Silver Amulet', type: ITEM_TYPES.ACCESSORY, subtype: 'amulet', rarity: 'UNCOMMON', level: 7, hp: 25, def: 3, desc: 'Protective silver charm.', origin: 'Gothic Horror', lore: 'Wards off evil spirits.' },
    { id: 'iron_helm', name: 'Iron Helm', type: ITEM_TYPES.ARMOR, subtype: 'helmet', rarity: 'UNCOMMON', level: 8, def: 8, hp: 10, desc: 'Sturdy headgear.', origin: 'Skyrim', lore: 'Forged in Whiterun.' },
    { id: 'battle_axe', name: 'Battle Axe', type: ITEM_TYPES.WEAPON, subtype: 'axe', rarity: 'UNCOMMON', level: 8, atk: 16, desc: 'Heavy, devastating swings.', origin: 'Vikings', lore: 'Stained with the blood of fallen foes.' },

    // === STAGE 10-25: Rare Items ===
    { id: 'flamebrand', name: 'Flamebrand', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'RARE', level: 10, atk: 28, crit: 4, desc: 'A blade wreathed in fire.', origin: 'Final Fantasy', lore: 'Forged in the heart of a volcano.' },
    { id: 'elven_bow', name: 'Elven Longbow', type: ITEM_TYPES.WEAPON, subtype: 'bow', rarity: 'RARE', level: 11, atk: 24, spd: 0.15, crit: 5, desc: 'Graceful and deadly.', origin: 'Lord of the Rings', lore: 'Crafted in the forests of Lothlórien.' },
    { id: 'mithril_coat', name: 'Mithril Coat', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'RARE', level: 12, def: 25, hp: 20, desc: 'Light as silk, hard as steel.', origin: 'Lord of the Rings', lore: 'Worth more than the entire Shire.' },
    { id: 'staff_of_magnus', name: 'Staff of Magnus', type: ITEM_TYPES.WEAPON, subtype: 'staff', rarity: 'RARE', level: 13, atk: 30, crit: 6, desc: 'Ancient magical conduit.', origin: 'Elder Scrolls', lore: 'Created by Magnus himself before fleeing Mundus.' },
    { id: 'pendant_of_wisdom', name: 'Pendant of Wisdom', type: ITEM_TYPES.ACCESSORY, subtype: 'amulet', rarity: 'RARE', level: 14, hp: 40, crit: 4, desc: 'Enhances perception.', origin: 'Zelda', lore: 'Glows with the Triforce of Wisdom.' },
    { id: 'demon_slayer_katana', name: 'Nichirin Blade', type: ITEM_TYPES.WEAPON, subtype: 'katana', rarity: 'RARE', level: 15, atk: 32, spd: 0.1, desc: 'Changes color with its wielder.', origin: 'Demon Slayer', lore: 'Forged from ore that absorbed sunlight.' },
    { id: 'war_hammer', name: 'Dwarven War Hammer', type: ITEM_TYPES.WEAPON, subtype: 'hammer', rarity: 'RARE', level: 15, atk: 38, desc: 'Shatters stone and bone.', origin: 'Warhammer', lore: 'Rune-etched by dwarven runesmiths.' },
    { id: 'cloak_of_elvenkind', name: 'Cloak of Elvenkind', type: ITEM_TYPES.ACCESSORY, subtype: 'cape', rarity: 'RARE', level: 16, def: 12, spd: 0.1, desc: 'Near-invisible when still.', origin: 'D&D', lore: 'Woven from starlight and shadow.' },

    // === STAGE 20-40: Epic Items ===
    { id: 'buster_sword', name: 'Buster Sword', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'EPIC', level: 20, atk: 65, hp: 20, desc: 'Impossibly large blade.', origin: 'Final Fantasy VII', lore: 'A symbol of honor and dreams.' },
    { id: 'master_sword', name: 'Blade of Evil\'s Bane', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'EPIC', level: 22, atk: 60, crit: 8, desc: 'Repels darkness itself.', origin: 'Legend of Zelda', lore: 'Only the chosen hero may wield it.' },
    { id: 'deaths_scythe', name: 'Death\'s Scythe', type: ITEM_TYPES.WEAPON, subtype: 'scythe', rarity: 'EPIC', level: 23, atk: 70, crit: 10, desc: 'Reaps souls.', origin: 'Castlevania', lore: 'Borrowed from the Grim Reaper himself.' },
    { id: 'dragon_armor', name: 'Dragonscale Armor', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'EPIC', level: 24, def: 50, hp: 40, desc: 'Forged from dragon scales.', origin: 'Skyrim', lore: 'Impervious to fire and frost.' },
    { id: 'keyblade', name: 'Kingdom Key', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'EPIC', level: 25, atk: 55, def: 15, desc: 'Unlocks any heart.', origin: 'Kingdom Hearts', lore: 'The weapon that connects all worlds.' },
    { id: 'elder_wand_replica', name: 'Wand of the Elder', type: ITEM_TYPES.WEAPON, subtype: 'wand', rarity: 'EPIC', level: 26, atk: 58, crit: 12, desc: 'Unbeatable in a duel.', origin: 'Harry Potter', lore: 'One of three legendary artifacts.' },
    { id: 'genji_armor', name: 'Genji Armor', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'EPIC', level: 28, def: 55, spd: 0.2, desc: 'Legendary samurai armor.', origin: 'Final Fantasy', lore: 'Worn by the greatest warrior monks.' },
    { id: 'triforce_shard', name: 'Triforce Shard', type: ITEM_TYPES.ARTIFACT, subtype: 'ring', rarity: 'EPIC', level: 30, atk: 25, def: 25, hp: 50, desc: 'Fragment of divine power.', origin: 'Legend of Zelda', lore: 'A piece of the golden power.' },
    { id: 'vorpal_blade', name: 'Vorpal Blade', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'EPIC', level: 30, atk: 72, crit: 15, desc: 'Snicker-snack!', origin: 'Alice in Wonderland', lore: 'One, two! And through and through!' },
    { id: 'soul_reaper', name: 'Zanpakuto', type: ITEM_TYPES.WEAPON, subtype: 'katana', rarity: 'EPIC', level: 32, atk: 68, spd: 0.2, desc: 'A soul-cutting sword.', origin: 'Bleach', lore: 'Call its name to release its true form.' },

    // === STAGE 35-60: Legendary Items ===
    { id: 'excalibur', name: 'Excalibur', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'LEGENDARY', level: 35, atk: 120, crit: 12, def: 20, desc: 'The sword of kings.', origin: 'Arthurian Legend', lore: 'Drawn from the stone by the true king.' },
    { id: 'mjolnir', name: 'Mjolnir', type: ITEM_TYPES.WEAPON, subtype: 'hammer', rarity: 'LEGENDARY', level: 38, atk: 135, crit: 15, desc: 'Hammer of thunder.', origin: 'Norse Mythology', lore: 'Only the worthy may lift it.' },
    { id: 'gungnir', name: 'Gungnir', type: ITEM_TYPES.WEAPON, subtype: 'spear', rarity: 'LEGENDARY', level: 40, atk: 130, crit: 18, desc: 'Odin\'s spear, never misses.', origin: 'Norse Mythology', lore: 'Forged by the sons of Ivaldi.' },
    { id: 'aegis_shield', name: 'Aegis of Athena', type: ITEM_TYPES.ARMOR, subtype: 'shield', rarity: 'LEGENDARY', level: 42, def: 90, hp: 80, desc: 'Divine protection.', origin: 'Greek Mythology', lore: 'Bears the face of Medusa.' },
    { id: 'one_ring', name: 'The One Ring', type: ITEM_TYPES.ACCESSORY, subtype: 'ring', rarity: 'LEGENDARY', level: 44, atk: 50, def: 50, spd: 0.3, desc: 'One ring to rule them all.', origin: 'Lord of the Rings', lore: 'In the Land of Mordor where the Shadows lie.' },
    { id: 'masamune', name: 'Masamune', type: ITEM_TYPES.WEAPON, subtype: 'katana', rarity: 'LEGENDARY', level: 45, atk: 140, spd: 0.3, crit: 20, desc: 'Impossibly long nodachi.', origin: 'Final Fantasy VII', lore: 'Sephiroth\'s blade of despair.' },
    { id: 'dragon_balls', name: 'Dragon Orb', type: ITEM_TYPES.ARTIFACT, subtype: 'amulet', rarity: 'LEGENDARY', level: 48, atk: 60, hp: 100, desc: 'Grants one wish.', origin: 'Dragon Ball', lore: 'Gather all seven to summon the dragon.' },
    { id: 'infinity_gauntlet_shard', name: 'Power Stone Fragment', type: ITEM_TYPES.ARTIFACT, subtype: 'ring', rarity: 'LEGENDARY', level: 50, atk: 80, crit: 20, desc: 'Raw cosmic power.', origin: 'Marvel', lore: 'A fragment of infinite power.' },
    { id: 'gae_bolg', name: 'Gáe Bolg', type: ITEM_TYPES.WEAPON, subtype: 'spear', rarity: 'LEGENDARY', level: 50, atk: 145, crit: 22, desc: 'Reverses causality.', origin: 'Fate Series / Celtic Myth', lore: 'The spear that always pierces the heart.' },
    { id: 'soul_edge', name: 'Soul Edge', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'LEGENDARY', level: 52, atk: 155, crit: 18, hp: -30, desc: 'Cursed blade of souls.', origin: 'Soul Calibur', lore: 'Feeds on the souls of the fallen.' },

    // === STAGE 50-80: Mythic Items ===
    { id: 'ea_sword', name: 'Ea - Sword of Rupture', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'MYTHIC', level: 55, atk: 250, crit: 25, desc: 'Sunders the world itself.', origin: 'Fate Series', lore: 'The sword that split heaven and earth.' },
    { id: 'kusanagi', name: 'Kusanagi-no-Tsurugi', type: ITEM_TYPES.WEAPON, subtype: 'katana', rarity: 'MYTHIC', level: 58, atk: 240, spd: 0.4, crit: 22, desc: 'Grass-cutting sword of legend.', origin: 'Japanese Mythology', lore: 'Found within the eight-headed serpent.' },
    { id: 'chaos_emeralds', name: 'Chaos Emerald', type: ITEM_TYPES.ARTIFACT, subtype: 'ring', rarity: 'MYTHIC', level: 60, atk: 100, spd: 0.5, hp: 150, desc: 'Infinite chaos energy.', origin: 'Sonic', lore: 'The servers are the seven chaos.' },
    { id: 'divine_axe_rhitta', name: 'Divine Axe Rhitta', type: ITEM_TYPES.WEAPON, subtype: 'axe', rarity: 'MYTHIC', level: 62, atk: 280, desc: 'Stores the power of the sun.', origin: 'Seven Deadly Sins', lore: 'Wielded by the Lion Sin of Pride.' },
    { id: 'cloth_of_gold', name: 'Cloth of Athena', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'MYTHIC', level: 65, def: 160, hp: 120, desc: 'Cosmos-infused divine armor.', origin: 'Saint Seiya', lore: 'Resonates with the power of the cosmos.' },
    { id: 'yggdrasil_staff', name: 'Staff of Yggdrasil', type: ITEM_TYPES.WEAPON, subtype: 'staff', rarity: 'MYTHIC', level: 68, atk: 260, crit: 28, hp: 80, desc: 'Branch of the World Tree.', origin: 'Norse Mythology', lore: 'Contains the essence of all nine realms.' },
    { id: 'cape_of_invisibility', name: 'Cloak of Invisibility', type: ITEM_TYPES.ACCESSORY, subtype: 'cape', rarity: 'MYTHIC', level: 70, def: 80, spd: 0.5, crit: 20, desc: 'True invisibility.', origin: 'Harry Potter', lore: 'One of the three Deathly Hallows.' },
    { id: 'poseidons_trident', name: 'Poseidon\'s Trident', type: ITEM_TYPES.WEAPON, subtype: 'trident', rarity: 'MYTHIC', level: 72, atk: 290, crit: 25, desc: 'Commands the seas.', origin: 'Greek Mythology', lore: 'Forged by the Cyclopes for the god of the sea.' },

    // === STAGE 75-100: Divine Items ===
    { id: 'sword_of_rupture', name: 'Enuma Elish', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'DIVINE', level: 80, atk: 500, crit: 30, desc: 'The Star of Creation.', origin: 'Fate Series', lore: 'The oldest Noble Phantasm, wielded by the King of Heroes.' },
    { id: 'true_longinus', name: 'True Longinus', type: ITEM_TYPES.WEAPON, subtype: 'spear', rarity: 'DIVINE', level: 85, atk: 520, crit: 35, desc: 'The Holy Spear of Destiny.', origin: 'Highschool DxD / Christian Myth', lore: 'The spear that pierced the Son of God.' },
    { id: 'armor_of_achilles', name: 'Armor of Achilles', type: ITEM_TYPES.ARMOR, subtype: 'chestplate', rarity: 'DIVINE', level: 88, def: 300, hp: 200, desc: 'Near-invulnerable divine armor.', origin: 'Greek Mythology', lore: 'Forged by Hephaestus himself.' },
    { id: 'philosophers_stone', name: 'Philosopher\'s Stone', type: ITEM_TYPES.ARTIFACT, subtype: 'ring', rarity: 'DIVINE', level: 90, atk: 200, def: 200, hp: 300, crit: 25, desc: 'Transmutes reality.', origin: 'Fullmetal Alchemist', lore: 'The ultimate alchemical achievement.' },
    { id: 'galaxy_sword', name: 'Galaxy Sword', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'DIVINE', level: 92, atk: 550, crit: 40, spd: 0.4, desc: 'Forged from a dying star.', origin: 'Stardew Valley / Cosmic', lore: 'Contains the light of a thousand suns.' },
    { id: 'ragnarok_blade', name: 'Ragnarök', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'DIVINE', level: 95, atk: 600, crit: 35, desc: 'The Twilight of the Gods.', origin: 'Norse Mythology', lore: 'Born from the end of all things.' },
    { id: 'door_to_truth', name: 'Gate of Truth', type: ITEM_TYPES.ARTIFACT, subtype: 'amulet', rarity: 'DIVINE', level: 98, atk: 300, def: 300, hp: 500, crit: 30, spd: 0.5, desc: 'Contains all knowledge.', origin: 'Fullmetal Alchemist', lore: 'All is one, and one is all.' },
    { id: 'omnislash', name: 'Ultima Weapon', type: ITEM_TYPES.WEAPON, subtype: 'sword', rarity: 'DIVINE', level: 100, atk: 700, crit: 40, hp: 100, spd: 0.3, desc: 'The final weapon.', origin: 'Final Fantasy', lore: 'Power grows with the strength of the wielder\'s spirit.' },
];

// Get items available at a given stage level
function getItemsForLevel(level) {
    return ALL_ITEMS.filter(item => item.level <= level);
}

// Get a random drop for a given stage
function getRandomDrop(stageLevel) {
    const available = ALL_ITEMS.filter(item => {
        const minLvl = Math.max(1, stageLevel - 5);
        const maxLvl = stageLevel + 3;
        return item.level >= minLvl && item.level <= maxLvl;
    });
    if (available.length === 0) {
        // Fallback: get closest items
        const sorted = ALL_ITEMS.slice().sort((a, b) => Math.abs(a.level - stageLevel) - Math.abs(b.level - stageLevel));
        return sorted[0];
    }
    // Weighted by rarity (rarer = less likely)
    const weights = available.map(item => {
        const r = RARITY[item.rarity];
        return 1 / r.multiplier;
    });
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let roll = Math.random() * totalWeight;
    for (let i = 0; i < available.length; i++) {
        roll -= weights[i];
        if (roll <= 0) return { ...available[i] };
    }
    return { ...available[available.length - 1] };
}

function getItemSVG(item) {
    const rarity = RARITY[item.rarity];
    const color = rarity.color;
    if (item.type === ITEM_TYPES.WEAPON) {
        return getWeaponSVG(item.subtype, color);
    } else if (item.type === ITEM_TYPES.ARMOR) {
        return getArmorSVG(item.subtype, color);
    } else if (item.type === ITEM_TYPES.ACCESSORY || item.type === ITEM_TYPES.ARTIFACT) {
        return getAccessorySVG(item.subtype, color);
    }
    return getWeaponSVG('sword', color);
}

function formatNumber(num) {
    if (num >= 1e15) return (num / 1e15).toFixed(1) + 'Q';
    if (num >= 1e12) return (num / 1e12).toFixed(1) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return Math.floor(num).toString();
}
