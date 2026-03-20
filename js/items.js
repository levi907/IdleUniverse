/* Item Database - IdleUniverse */
const ItemDB = {
    items: [
        // === COMMON WEAPONS ===
        { id: 'w_wooden_sword', name: 'Wooden Sword', slot: 'weapon', rarity: 'common', levelReq: 1, artKey: 'sword', source: 'Forest Drop', stats: { atk: 3 }, lore: 'A simple training sword.' },
        { id: 'w_rusty_blade', name: 'Rusty Blade', slot: 'weapon', rarity: 'common', levelReq: 3, artKey: 'sword', source: 'Forest Drop', stats: { atk: 5 }, lore: 'Dull but functional.' },
        { id: 'w_iron_dagger', name: 'Iron Dagger', slot: 'weapon', rarity: 'common', levelReq: 5, artKey: 'dagger', source: 'Forest Drop', stats: { atk: 7, spd: 0.1 }, lore: 'Quick and light.' },
        { id: 'w_stone_mace', name: 'Stone Mace', slot: 'weapon', rarity: 'common', levelReq: 8, artKey: 'mace', source: 'Cavern Drop', stats: { atk: 10 }, lore: 'Heavy stone on a stick.' },
        { id: 'w_bone_club', name: 'Bone Club', slot: 'weapon', rarity: 'common', levelReq: 10, artKey: 'mace', source: 'Skeleton Drop', stats: { atk: 12 }, lore: 'Made from fallen foes.' },
        { id: 'w_bronze_axe', name: 'Bronze Axe', slot: 'weapon', rarity: 'common', levelReq: 12, artKey: 'axe', source: 'Forest Drop', stats: { atk: 15 }, lore: 'Standard issue for woodcutters.' },
        { id: 'w_short_spear', name: 'Short Spear', slot: 'weapon', rarity: 'common', levelReq: 15, artKey: 'spear', source: 'Goblin Drop', stats: { atk: 18, critRate: 0.01 }, lore: 'Goblin craftsmanship.' },

        // === RARE WEAPONS ===
        { id: 'w_steel_longsword', name: 'Steel Longsword', slot: 'weapon', rarity: 'rare', levelReq: 20, artKey: 'sword', source: 'Orc Drop', stats: { atk: 30, critRate: 0.02 }, lore: 'Forged by human smiths.' },
        { id: 'w_frozen_blade', name: 'Frozen Blade', slot: 'weapon', rarity: 'rare', levelReq: 25, artKey: 'sword', source: 'Elemental Drop', stats: { atk: 35, magic: 10 }, lore: 'Cold to the touch, colder to the enemy.' },
        { id: 'w_shadow_knife', name: 'Shadow Knife', slot: 'weapon', rarity: 'rare', levelReq: 28, artKey: 'dagger', source: 'Wraith Drop', stats: { atk: 25, spd: 0.2, critRate: 0.03 }, lore: 'Slips between the folds of reality.' },
        { id: 'w_war_hammer', name: 'War Hammer', slot: 'weapon', rarity: 'rare', levelReq: 30, artKey: 'mace', source: 'Golem Drop', stats: { atk: 45, critDmg: 0.15 }, lore: 'Shatters stone and bone alike.' },
        { id: 'w_flame_staff', name: 'Flame Staff', slot: 'weapon', rarity: 'rare', levelReq: 32, artKey: 'staff', source: 'Elemental Drop', stats: { atk: 20, magic: 30 }, lore: 'Channels the primal flame.' },
        { id: 'w_serpent_fang', name: 'Serpent Fang', slot: 'weapon', rarity: 'rare', levelReq: 35, artKey: 'dagger', source: 'Cave Drop', stats: { atk: 32, spd: 0.15, critRate: 0.04 }, lore: 'Venomous and swift.' },

        // === EPIC WEAPONS ===
        { id: 'w_dragon_blade', name: 'Dragonbone Blade', slot: 'weapon', rarity: 'epic', levelReq: 50, artKey: 'sword', source: 'Dragon Drop', stats: { atk: 80, critRate: 0.05, critDmg: 0.2 }, lore: 'Carved from ancient dragon bone.' },
        { id: 'w_void_scythe', name: 'Void Scythe', slot: 'weapon', rarity: 'epic', levelReq: 55, artKey: 'axe', source: 'Void Drop', stats: { atk: 90, magic: 25 }, lore: 'Tears reality where it strikes.' },
        { id: 'w_storm_glaive', name: 'Storm Glaive', slot: 'weapon', rarity: 'epic', levelReq: 60, artKey: 'spear', source: 'Sky Drop', stats: { atk: 75, spd: 0.25, critRate: 0.04 }, lore: 'Lightning dances along its edge.' },
        { id: 'w_crystal_wand', name: 'Crystal Wand', slot: 'weapon', rarity: 'epic', levelReq: 65, artKey: 'staff', source: 'Cave Drop', stats: { atk: 40, magic: 70, critDmg: 0.3 }, lore: 'Pure crystallized mana.' },
        { id: 'w_titan_cleaver', name: 'Titan Cleaver', slot: 'weapon', rarity: 'epic', levelReq: 70, artKey: 'axe', source: 'Titan Drop', stats: { atk: 120, critDmg: 0.25 }, lore: 'Too heavy for mortal hands... almost.' },
        { id: 'w_phantom_bow', name: 'Phantom Bow', slot: 'weapon', rarity: 'epic', levelReq: 75, artKey: 'bow', source: 'Wraith Drop', stats: { atk: 85, spd: 0.3, critRate: 0.06 }, lore: 'Its arrows pass through walls.' },

        // === LEGENDARY WEAPONS ===
        { id: 'w_excalibur', name: 'Excalibur', slot: 'weapon', rarity: 'legendary', levelReq: 100, artKey: 'sword', source: 'Divine Drop', stats: { atk: 200, critRate: 0.08, critDmg: 0.4, magic: 50 }, special: 'Holy damage', lore: 'The blade of kings, blessed by divine light.' },
        { id: 'w_maelstrom', name: 'Maelstrom', slot: 'weapon', rarity: 'legendary', levelReq: 110, artKey: 'staff', source: 'Chaos Drop', stats: { atk: 100, magic: 180, critDmg: 0.5 }, special: 'Chaos magic', lore: 'The eye of the eternal storm.' },
        { id: 'w_godslayer', name: 'Godslayer Axe', slot: 'weapon', rarity: 'legendary', levelReq: 120, artKey: 'axe', source: 'Infinity Drop', stats: { atk: 280, critDmg: 0.6 }, special: 'Armor pierce', lore: 'Even gods fear its edge.' },
        { id: 'w_twin_fangs', name: 'Twin Fangs', slot: 'weapon', rarity: 'legendary', levelReq: 130, artKey: 'dagger', source: 'Demon Drop', stats: { atk: 160, spd: 0.5, critRate: 0.10, critDmg: 0.3 }, special: 'Double strike', lore: 'Two blades, one lethal dance.' },

        // === MYTHICAL WEAPONS ===
        { id: 'w_ragnarok', name: 'Ragnarok', slot: 'weapon', rarity: 'mythical', levelReq: 200, artKey: 'sword', source: 'Infinity Drop', stats: { atk: 500, critRate: 0.12, critDmg: 0.8, magic: 100, spd: 0.3 }, special: 'World Ender', lore: 'The final sword, forged at the end of days.' },
        { id: 'w_eternity_staff', name: 'Staff of Eternity', slot: 'weapon', rarity: 'mythical', levelReq: 220, artKey: 'staff', source: 'Celestial Drop', stats: { atk: 200, magic: 400, critDmg: 1.0, spd: 0.2 }, special: 'Time warp', lore: 'Commands the flow of time itself.' },

        // === COMMON SHIELDS ===
        { id: 's_wooden_shield', name: 'Wooden Shield', slot: 'shield', rarity: 'common', levelReq: 1, artKey: 'shield', source: 'Forest Drop', stats: { def: 3 }, lore: 'Basic protection.' },
        { id: 's_iron_buckler', name: 'Iron Buckler', slot: 'shield', rarity: 'common', levelReq: 5, artKey: 'shield', source: 'Forest Drop', stats: { def: 6 }, lore: 'Small but sturdy.' },
        { id: 's_bone_shield', name: 'Bone Shield', slot: 'shield', rarity: 'common', levelReq: 10, artKey: 'shield', source: 'Skeleton Drop', stats: { def: 10, hp: 15 }, lore: 'Assembled from skeletal remains.' },

        // === RARE SHIELDS ===
        { id: 's_steel_shield', name: 'Steel Kite Shield', slot: 'shield', rarity: 'rare', levelReq: 20, artKey: 'shield', source: 'Orc Drop', stats: { def: 20, hp: 30 }, lore: 'Standard military issue.' },
        { id: 's_crystal_ward', name: 'Crystal Ward', slot: 'shield', rarity: 'rare', levelReq: 30, artKey: 'shield', source: 'Cave Drop', stats: { def: 25, magic: 15, hp: 20 }, lore: 'Refracts hostile magic.' },

        // === EPIC SHIELDS ===
        { id: 's_dragon_aegis', name: 'Dragon Aegis', slot: 'shield', rarity: 'epic', levelReq: 50, artKey: 'shield', source: 'Dragon Drop', stats: { def: 50, hp: 80 }, lore: 'Scaled in dragonhide.' },
        { id: 's_void_barrier', name: 'Void Barrier', slot: 'shield', rarity: 'epic', levelReq: 65, artKey: 'shield', source: 'Void Drop', stats: { def: 60, hp: 60, magic: 20 }, lore: 'Absorbs attacks into nothingness.' },

        // === LEGENDARY SHIELDS ===
        { id: 's_aegis_divine', name: 'Aegis of Divinity', slot: 'shield', rarity: 'legendary', levelReq: 100, artKey: 'shield', source: 'Divine Drop', stats: { def: 120, hp: 200, magic: 40 }, special: 'Divine block', lore: 'The gods themselves once bore this shield.' },

        // === MYTHICAL SHIELDS ===
        { id: 's_infinity_wall', name: 'Infinity Wall', slot: 'shield', rarity: 'mythical', levelReq: 200, artKey: 'shield', source: 'Infinity Drop', stats: { def: 300, hp: 500, magic: 80 }, special: 'Absolute defense', lore: 'An impenetrable barrier from beyond the rift.' },

        // === COMMON ARMOR ===
        { id: 'a_cloth_tunic', name: 'Cloth Tunic', slot: 'armor', rarity: 'common', levelReq: 1, artKey: 'armor', source: 'Forest Drop', stats: { def: 2, hp: 10 }, lore: 'Better than nothing.' },
        { id: 'a_leather_vest', name: 'Leather Vest', slot: 'armor', rarity: 'common', levelReq: 5, artKey: 'armor', source: 'Forest Drop', stats: { def: 4, hp: 20 }, lore: 'Tanned hide armor.' },
        { id: 'a_chain_mail', name: 'Chain Mail', slot: 'armor', rarity: 'common', levelReq: 10, artKey: 'armor', source: 'Skeleton Drop', stats: { def: 8, hp: 30 }, lore: 'Interlocking metal rings.' },
        { id: 'a_iron_plate', name: 'Iron Plate', slot: 'armor', rarity: 'common', levelReq: 15, artKey: 'armor', source: 'Orc Drop', stats: { def: 12, hp: 40 }, lore: 'Heavy but protective.' },

        // === RARE ARMOR ===
        { id: 'a_mithril_mail', name: 'Mithril Mail', slot: 'armor', rarity: 'rare', levelReq: 20, artKey: 'armor', source: 'Cave Drop', stats: { def: 22, hp: 60, spd: 0.05 }, lore: 'Light as silk, strong as steel.' },
        { id: 'a_shadow_cloak', name: 'Shadow Cloak', slot: 'armor', rarity: 'rare', levelReq: 30, artKey: 'armor', source: 'Wraith Drop', stats: { def: 18, hp: 40, critRate: 0.03, spd: 0.1 }, lore: 'Woven from living shadows.' },
        { id: 'a_flame_plate', name: 'Flame Plate', slot: 'armor', rarity: 'rare', levelReq: 35, artKey: 'armor', source: 'Volcano Drop', stats: { def: 28, hp: 70, atk: 10 }, lore: 'Forged in volcanic fire.' },

        // === EPIC ARMOR ===
        { id: 'a_dragon_scale', name: 'Dragon Scale Armor', slot: 'armor', rarity: 'epic', levelReq: 50, artKey: 'armor', source: 'Dragon Drop', stats: { def: 55, hp: 120, atk: 15 }, lore: 'Impervious to flame and fang.' },
        { id: 'a_celestial_robe', name: 'Celestial Robe', slot: 'armor', rarity: 'epic', levelReq: 60, artKey: 'armor', source: 'Celestial Drop', stats: { def: 35, hp: 80, magic: 50 }, lore: 'Woven from starlight threads.' },
        { id: 'a_titan_plate', name: 'Titan Plate', slot: 'armor', rarity: 'epic', levelReq: 70, artKey: 'armor', source: 'Titan Drop', stats: { def: 75, hp: 180 }, lore: 'Armor of the ancient colossi.' },

        // === LEGENDARY ARMOR ===
        { id: 'a_godforge', name: 'Godforge Plate', slot: 'armor', rarity: 'legendary', levelReq: 100, artKey: 'armor', source: 'Divine Drop', stats: { def: 140, hp: 350, atk: 30, magic: 30 }, special: 'Divine protection', lore: 'Hammered on the anvil of creation.' },
        { id: 'a_chaos_weave', name: 'Chaosweave Robe', slot: 'armor', rarity: 'legendary', levelReq: 120, artKey: 'armor', source: 'Chaos Drop', stats: { def: 80, hp: 200, magic: 120, critDmg: 0.3 }, special: 'Chaos aura', lore: 'Reality bends around its wearer.' },

        // === MYTHICAL ARMOR ===
        { id: 'a_eternity_mail', name: 'Eternity Mail', slot: 'armor', rarity: 'mythical', levelReq: 200, artKey: 'armor', source: 'Infinity Drop', stats: { def: 350, hp: 800, atk: 60, magic: 60, spd: 0.15 }, special: 'Immortal aura', lore: 'Armor that exists outside of time.' },

        // === COMMON HELMETS ===
        { id: 'h_leather_cap', name: 'Leather Cap', slot: 'helmet', rarity: 'common', levelReq: 1, artKey: 'helmet', source: 'Forest Drop', stats: { def: 1, hp: 5 }, lore: 'Simple head protection.' },
        { id: 'h_iron_helm', name: 'Iron Helm', slot: 'helmet', rarity: 'common', levelReq: 8, artKey: 'helmet', source: 'Cave Drop', stats: { def: 4, hp: 15 }, lore: 'Heavy iron headgear.' },
        { id: 'h_bone_mask', name: 'Bone Mask', slot: 'helmet', rarity: 'common', levelReq: 12, artKey: 'helmet', source: 'Skeleton Drop', stats: { def: 5, hp: 20 }, lore: 'Intimidating to look at.' },

        // === RARE HELMETS ===
        { id: 'h_mage_hood', name: 'Mage Hood', slot: 'helmet', rarity: 'rare', levelReq: 20, artKey: 'helmet', source: 'Elemental Drop', stats: { def: 8, magic: 20, hp: 25 }, lore: 'Enhances magical focus.' },
        { id: 'h_horned_helm', name: 'Horned Helm', slot: 'helmet', rarity: 'rare', levelReq: 30, artKey: 'helmet', source: 'Demon Drop', stats: { def: 15, hp: 40, atk: 8 }, lore: 'Demonic horns adorn the crown.' },

        // === EPIC HELMETS ===
        { id: 'h_dragon_crown', name: 'Dragon Crown', slot: 'helmet', rarity: 'epic', levelReq: 50, artKey: 'helmet', source: 'Dragon Drop', stats: { def: 30, hp: 80, critRate: 0.04 }, lore: 'Crown of the dragon lords.' },
        { id: 'h_void_visor', name: 'Void Visor', slot: 'helmet', rarity: 'epic', levelReq: 65, artKey: 'helmet', source: 'Void Drop', stats: { def: 35, hp: 60, magic: 30, critDmg: 0.15 }, lore: 'See through the veil of reality.' },

        // === LEGENDARY HELMETS ===
        { id: 'h_crown_kings', name: 'Crown of Kings', slot: 'helmet', rarity: 'legendary', levelReq: 100, artKey: 'helmet', source: 'Divine Drop', stats: { def: 70, hp: 150, atk: 25, magic: 25, critRate: 0.05 }, special: 'Royal decree', lore: 'Worn by the sovereigns of legend.' },

        // === MYTHICAL HELMETS ===
        { id: 'h_omniscient', name: 'Helm of Omniscience', slot: 'helmet', rarity: 'mythical', levelReq: 200, artKey: 'helmet', source: 'Infinity Drop', stats: { def: 150, hp: 300, atk: 40, magic: 80, critRate: 0.08, critDmg: 0.4 }, special: 'All-seeing', lore: 'The wearer perceives all possible futures.' },

        // === COMMON ACCESSORIES ===
        { id: 'ac_wooden_ring', name: 'Wooden Ring', slot: 'accessory', rarity: 'common', levelReq: 1, artKey: 'ring', source: 'Forest Drop', stats: { hp: 10 }, lore: 'A carved wooden trinket.' },
        { id: 'ac_copper_amulet', name: 'Copper Amulet', slot: 'accessory', rarity: 'common', levelReq: 5, artKey: 'amulet', source: 'Cave Drop', stats: { magic: 3 }, lore: 'Faintly magical.' },
        { id: 'ac_bone_charm', name: 'Bone Charm', slot: 'accessory', rarity: 'common', levelReq: 10, artKey: 'amulet', source: 'Skeleton Drop', stats: { atk: 3, critRate: 0.01 }, lore: 'A grim good-luck charm.' },

        // === RARE ACCESSORIES ===
        { id: 'ac_ruby_ring', name: 'Ruby Ring', slot: 'accessory', rarity: 'rare', levelReq: 20, artKey: 'ring', source: 'Cave Drop', stats: { atk: 12, critRate: 0.03 }, lore: 'A blood-red gemstone.' },
        { id: 'ac_wind_pendant', name: 'Wind Pendant', slot: 'accessory', rarity: 'rare', levelReq: 25, artKey: 'amulet', source: 'Sky Drop', stats: { spd: 0.15, critRate: 0.02 }, lore: 'Hums with captured breezes.' },
        { id: 'ac_life_stone', name: 'Life Stone', slot: 'accessory', rarity: 'rare', levelReq: 30, artKey: 'amulet', source: 'Golem Drop', stats: { hp: 60, def: 8 }, lore: 'Pulses with vital energy.' },

        // === EPIC ACCESSORIES ===
        { id: 'ac_dragon_eye', name: 'Dragon Eye Ring', slot: 'accessory', rarity: 'epic', levelReq: 50, artKey: 'ring', source: 'Dragon Drop', stats: { atk: 25, magic: 25, critRate: 0.05 }, lore: 'The dragon still watches through it.' },
        { id: 'ac_shadow_cloak_pin', name: 'Shadow Brooch', slot: 'accessory', rarity: 'epic', levelReq: 55, artKey: 'amulet', source: 'Wraith Drop', stats: { spd: 0.25, critRate: 0.06, critDmg: 0.2 }, lore: 'Pins shadows to the soul.' },
        { id: 'ac_titan_belt', name: 'Titan Belt', slot: 'accessory', rarity: 'epic', levelReq: 70, artKey: 'ring', source: 'Titan Drop', stats: { hp: 120, def: 25, atk: 20 }, lore: 'Grants the strength of giants.' },

        // === LEGENDARY ACCESSORIES ===
        { id: 'ac_infinity_band', name: 'Infinity Band', slot: 'accessory', rarity: 'legendary', levelReq: 100, artKey: 'ring', source: 'Infinity Drop', stats: { atk: 50, magic: 50, spd: 0.2, critRate: 0.08, critDmg: 0.3 }, special: 'Infinite power', lore: 'A ring with no beginning or end.' },
        { id: 'ac_soul_pendant', name: 'Soul Pendant', slot: 'accessory', rarity: 'legendary', levelReq: 120, artKey: 'amulet', source: 'Divine Drop', stats: { hp: 200, def: 40, magic: 60 }, special: 'Soul link', lore: 'Contains a fragment of a departed hero.' },

        // === MYTHICAL ACCESSORIES ===
        { id: 'ac_cosmic_sigil', name: 'Cosmic Sigil', slot: 'accessory', rarity: 'mythical', levelReq: 200, artKey: 'ring', source: 'Infinity Drop', stats: { atk: 100, magic: 100, spd: 0.3, critRate: 0.10, critDmg: 0.5, hp: 200 }, special: 'Cosmic power', lore: 'Contains the essence of a dying star.' },

        // === COMMON SPECIALS ===
        { id: 'sp_lucky_coin', name: 'Lucky Coin', slot: 'special', rarity: 'common', levelReq: 1, artKey: 'trinket', source: 'Any Drop', stats: { critRate: 0.01 }, lore: 'Heads you win.' },
        { id: 'sp_power_stone', name: 'Power Stone', slot: 'special', rarity: 'common', levelReq: 8, artKey: 'trinket', source: 'Golem Drop', stats: { atk: 5 }, lore: 'Radiates raw power.' },

        // === RARE SPECIALS ===
        { id: 'sp_demon_heart', name: 'Demon Heart', slot: 'special', rarity: 'rare', levelReq: 25, artKey: 'trinket', source: 'Demon Drop', stats: { atk: 15, critDmg: 0.1 }, lore: 'Still beating.' },
        { id: 'sp_fairy_dust', name: 'Fairy Dust', slot: 'special', rarity: 'rare', levelReq: 30, artKey: 'trinket', source: 'Forest Drop', stats: { magic: 20, spd: 0.1 }, lore: 'Sparkles with enchantment.' },

        // === EPIC SPECIALS ===
        { id: 'sp_void_crystal', name: 'Void Crystal', slot: 'special', rarity: 'epic', levelReq: 55, artKey: 'trinket', source: 'Void Drop', stats: { magic: 40, critDmg: 0.25 }, lore: 'A shard of the void.' },
        { id: 'sp_phoenix_feather', name: 'Phoenix Feather', slot: 'special', rarity: 'epic', levelReq: 60, artKey: 'trinket', source: 'Sky Drop', stats: { hp: 100, atk: 20, magic: 20 }, lore: 'Burns with eternal flame.' },

        // === LEGENDARY SPECIALS ===
        { id: 'sp_world_seed', name: 'World Seed', slot: 'special', rarity: 'legendary', levelReq: 100, artKey: 'trinket', source: 'Celestial Drop', stats: { hp: 150, atk: 40, def: 30, magic: 40 }, special: 'Life bloom', lore: 'The seed from which a world could grow.' },

        // === MYTHICAL SPECIALS ===
        { id: 'sp_primordial_core', name: 'Primordial Core', slot: 'special', rarity: 'mythical', levelReq: 200, artKey: 'trinket', source: 'Infinity Drop', stats: { hp: 300, atk: 80, def: 50, magic: 80, spd: 0.2, critRate: 0.05, critDmg: 0.3 }, special: 'Genesis force', lore: 'The heart of creation itself.' }
    ],

    getById(id) {
        return this.items.find(i => i.id === id) || null;
    },

    getDropPool(playerLevel) {
        return this.items.filter(i => i.levelReq <= playerLevel + 10);
    },

    getByRarity(rarity) {
        return this.items.filter(i => i.rarity === rarity);
    },

    getBySlot(slot) {
        return this.items.filter(i => i.slot === slot);
    },

    getRarityColor(rarity) {
        const colors = {
            common: '#888899',
            rare: '#4488ff',
            epic: '#aa44ff',
            legendary: '#ffaa00',
            mythical: '#ff3355'
        };
        return colors[rarity] || '#888899';
    }
};
