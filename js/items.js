/* Item Database - IdleUniverse
   Iconic items from video games, anime, mythology, literature, D&D, movies, and comics */
const ItemDB = {
    items: [
        // =====================================================================
        // COMMON WEAPONS — Starter & recognizable early-game iconic gear
        // =====================================================================
        { id: 'w_kokiri_sword', name: 'Kokiri Sword', slot: 'weapon', rarity: 'common', levelReq: 1, artKey: 'sword', source: 'Forest Drop', stats: { atk: 3 }, lore: 'A small blade from a forest village. Perfect for a young hero.' },
        { id: 'w_iron_shortsword', name: 'Iron Shortsword', slot: 'weapon', rarity: 'common', levelReq: 3, artKey: 'sword', source: 'Forest Drop', stats: { atk: 5 }, lore: 'Every adventure has to start somewhere.' },
        { id: 'w_hidden_blade', name: 'Hidden Blade', slot: 'weapon', rarity: 'common', levelReq: 5, artKey: 'dagger', source: 'Cave Drop', stats: { atk: 7, spd: 0.1 }, lore: 'Nothing is true, everything is permitted.' },
        { id: 'w_club_of_herc', name: 'Wooden Club', slot: 'weapon', rarity: 'common', levelReq: 8, artKey: 'mace', source: 'Forest Drop', stats: { atk: 10 }, lore: 'A hero\'s first weapon is often the simplest.' },
        { id: 'w_broken_straight', name: 'Broken Straight Sword', slot: 'weapon', rarity: 'common', levelReq: 10, artKey: 'sword', source: 'Skeleton Drop', stats: { atk: 12 }, lore: 'Shattered but still sharp. An Undead\'s keepsake.' },
        { id: 'w_hand_axe', name: 'Handaxe', slot: 'weapon', rarity: 'common', levelReq: 12, artKey: 'axe', source: 'Forest Drop', stats: { atk: 15 }, lore: 'A simple weapon. Proficiency not required.' },
        { id: 'w_kunai', name: 'Kunai', slot: 'weapon', rarity: 'common', levelReq: 15, artKey: 'dagger', source: 'Goblin Drop', stats: { atk: 18, critRate: 0.01 }, lore: 'A throwing blade favored by shinobi of the Leaf.' },

        // =====================================================================
        // RARE WEAPONS — Mid-tier iconic weapons
        // =====================================================================
        { id: 'w_master_sword', name: 'Master Sword', slot: 'weapon', rarity: 'rare', levelReq: 20, artKey: 'sword', source: 'Divine Drop', stats: { atk: 30, critRate: 0.02 }, lore: 'The blade of evil\'s bane, pulled from a sacred pedestal.' },
        { id: 'w_frostmourne', name: 'Frostmourne', slot: 'weapon', rarity: 'rare', levelReq: 25, artKey: 'sword', source: 'Cave Drop', stats: { atk: 35, magic: 10 }, lore: 'Whomsoever takes up this blade shall wield power eternal.' },
        { id: 'w_vorpal_blade', name: 'Vorpal Blade', slot: 'weapon', rarity: 'rare', levelReq: 28, artKey: 'dagger', source: 'Chaos Drop', stats: { atk: 25, spd: 0.2, critRate: 0.03 }, lore: 'One, two! One, two! And through and through!' },
        { id: 'w_mjolnir', name: 'Mjolnir', slot: 'weapon', rarity: 'rare', levelReq: 30, artKey: 'mace', source: 'Sky Drop', stats: { atk: 45, critDmg: 0.15 }, lore: 'Whosoever holds this hammer, if they be worthy...' },
        { id: 'w_gandalf_staff', name: 'Wizard Staff', slot: 'weapon', rarity: 'rare', levelReq: 32, artKey: 'staff', source: 'Elemental Drop', stats: { atk: 20, magic: 30 }, lore: 'You shall not pass! A staff of white and grey.' },
        { id: 'w_orcrist', name: 'Orcrist', slot: 'weapon', rarity: 'rare', levelReq: 35, artKey: 'sword', source: 'Cave Drop', stats: { atk: 32, spd: 0.15, critRate: 0.04 }, lore: 'The Goblin-cleaver. It glows blue when orcs are near.' },

        // =====================================================================
        // EPIC WEAPONS — Powerful iconic weapons
        // =====================================================================
        { id: 'w_buster_sword', name: 'Buster Sword', slot: 'weapon', rarity: 'epic', levelReq: 50, artKey: 'sword', source: 'Titan Drop', stats: { atk: 80, critRate: 0.05, critDmg: 0.2 }, lore: 'A massive blade wielded by a SOLDIER, First Class.' },
        { id: 'w_leviathan_axe', name: 'Leviathan Axe', slot: 'weapon', rarity: 'epic', levelReq: 55, artKey: 'axe', source: 'Volcano Drop', stats: { atk: 90, magic: 25 }, lore: 'Forged by dwarven brothers. It always returns to the hand.' },
        { id: 'w_gungnir', name: 'Gungnir', slot: 'weapon', rarity: 'epic', levelReq: 60, artKey: 'spear', source: 'Sky Drop', stats: { atk: 75, spd: 0.25, critRate: 0.04 }, lore: 'The spear of the Allfather. It never misses its mark.' },
        { id: 'w_elder_wand', name: 'Elder Wand', slot: 'weapon', rarity: 'epic', levelReq: 65, artKey: 'staff', source: 'Divine Drop', stats: { atk: 40, magic: 70, critDmg: 0.3 }, lore: 'The Deathstick. Most powerful wand ever made.' },
        { id: 'w_dragonslayer', name: 'Dragonslayer', slot: 'weapon', rarity: 'epic', levelReq: 70, artKey: 'axe', source: 'Dragon Drop', stats: { atk: 120, critDmg: 0.25 }, lore: 'Too big, too thick, too heavy. It was more like a slab of iron.' },
        { id: 'w_elven_bow', name: 'Bow of Galadhrim', slot: 'weapon', rarity: 'epic', levelReq: 75, artKey: 'bow', source: 'Forest Drop', stats: { atk: 85, spd: 0.3, critRate: 0.06 }, lore: 'Gift of the Lady of Light. Deadly and graceful.' },

        // =====================================================================
        // LEGENDARY WEAPONS — Endgame iconic weapons
        // =====================================================================
        { id: 'w_excalibur', name: 'Excalibur', slot: 'weapon', rarity: 'legendary', levelReq: 100, artKey: 'sword', source: 'Divine Drop', stats: { atk: 200, critRate: 0.08, critDmg: 0.4, magic: 50 }, special: 'Holy damage', lore: 'The Sword in the Stone, blade of the Once and Future King.' },
        { id: 'w_masamune', name: 'Masamune', slot: 'weapon', rarity: 'legendary', levelReq: 110, artKey: 'sword', source: 'Chaos Drop', stats: { atk: 220, spd: 0.35, critRate: 0.10 }, special: 'Flash strike', lore: 'The impossibly long odachi of a silver-haired nemesis.' },
        { id: 'w_stormbreaker', name: 'Stormbreaker', slot: 'weapon', rarity: 'legendary', levelReq: 120, artKey: 'axe', source: 'Infinity Drop', stats: { atk: 280, critDmg: 0.6 }, special: 'Bifrost summon', lore: 'A king\'s weapon. Forged in the heart of a dying star.' },
        { id: 'w_ea_blade', name: 'Ea, Sword of Rupture', slot: 'weapon', rarity: 'legendary', levelReq: 130, artKey: 'sword', source: 'Celestial Drop', stats: { atk: 260, magic: 80, critDmg: 0.5 }, special: 'Enuma Elish', lore: 'The oldest Noble Phantasm. It sundered the world from heaven.' },

        // =====================================================================
        // MYTHICAL WEAPONS — Ultimate iconic weapons
        // =====================================================================
        { id: 'w_zangetsu', name: 'Tensa Zangetsu', slot: 'weapon', rarity: 'mythical', levelReq: 200, artKey: 'sword', source: 'Infinity Drop', stats: { atk: 500, critRate: 0.12, critDmg: 0.8, magic: 100, spd: 0.3 }, special: 'Getsuga Tensho', lore: 'The true form of the moon-slayer. Bankai.' },
        { id: 'w_infinity_gauntlet', name: 'Infinity Gauntlet', slot: 'weapon', rarity: 'mythical', levelReq: 220, artKey: 'mace', source: 'Celestial Drop', stats: { atk: 200, magic: 400, critDmg: 1.0, spd: 0.2 }, special: 'Snap', lore: 'With all six stones, a snap of the fingers could reshape reality.' },
        { id: 'w_keyblade', name: 'Kingdom Key', slot: 'weapon', rarity: 'mythical', levelReq: 240, artKey: 'sword', source: 'Divine Drop', stats: { atk: 400, magic: 200, critRate: 0.10, hp: 200 }, special: 'Unlock', lore: 'The weapon that locks and unlocks all worlds.' },

        // =====================================================================
        // COMMON SHIELDS
        // =====================================================================
        { id: 's_pot_lid', name: 'Pot Lid', slot: 'shield', rarity: 'common', levelReq: 1, artKey: 'shield', source: 'Forest Drop', stats: { def: 3 }, lore: 'A cooking pot lid. Surprisingly effective in a pinch.' },
        { id: 's_deku_shield', name: 'Deku Shield', slot: 'shield', rarity: 'common', levelReq: 5, artKey: 'shield', source: 'Forest Drop', stats: { def: 6 }, lore: 'Made of wood from the Great Deku Tree. Flammable.' },
        { id: 's_round_shield', name: 'Round Shield', slot: 'shield', rarity: 'common', levelReq: 10, artKey: 'shield', source: 'Skeleton Drop', stats: { def: 10, hp: 15 }, lore: 'Standard issue for Roman legionnaires and dungeon crawlers.' },

        // =====================================================================
        // RARE SHIELDS
        // =====================================================================
        { id: 's_hylian_shield', name: 'Hylian Shield', slot: 'shield', rarity: 'rare', levelReq: 20, artKey: 'shield', source: 'Divine Drop', stats: { def: 20, hp: 30 }, lore: 'The legendary shield of Hyrule. Nigh indestructible.' },
        { id: 's_vibranium', name: 'Vibranium Shield', slot: 'shield', rarity: 'rare', levelReq: 30, artKey: 'shield', source: 'Sky Drop', stats: { def: 25, hp: 20, atk: 10 }, lore: 'I can do this all day. It always comes back.' },

        // =====================================================================
        // EPIC SHIELDS
        // =====================================================================
        { id: 's_aegis_athena', name: 'Aegis of Athena', slot: 'shield', rarity: 'epic', levelReq: 50, artKey: 'shield', source: 'Divine Drop', stats: { def: 50, hp: 80 }, lore: 'The shield of the goddess of wisdom. Bearing the head of Medusa.' },
        { id: 's_mirror_shield', name: 'Mirror Shield', slot: 'shield', rarity: 'epic', levelReq: 65, artKey: 'shield', source: 'Celestial Drop', stats: { def: 60, hp: 60, magic: 20 }, lore: 'Reflects curses and beams of light back upon the caster.' },

        // =====================================================================
        // LEGENDARY SHIELDS
        // =====================================================================
        { id: 's_captain_shield', name: 'Captain\'s Shield', slot: 'shield', rarity: 'legendary', levelReq: 100, artKey: 'shield', source: 'Sky Drop', stats: { def: 120, hp: 200, atk: 40 }, special: 'Shield throw', lore: 'Vibranium alloy. The sentinel of liberty carries it into every battle.' },

        // =====================================================================
        // MYTHICAL SHIELDS
        // =====================================================================
        { id: 's_rho_aias', name: 'Rho Aias', slot: 'shield', rarity: 'mythical', levelReq: 200, artKey: 'shield', source: 'Infinity Drop', stats: { def: 300, hp: 500, magic: 80 }, special: 'Seven rings', lore: 'The Seven Rings that Cover the Fiery Heavens. An absolute barrier.' },

        // =====================================================================
        // COMMON ARMOR
        // =====================================================================
        { id: 'a_green_tunic', name: 'Green Tunic', slot: 'armor', rarity: 'common', levelReq: 1, artKey: 'armor', source: 'Forest Drop', stats: { def: 2, hp: 10 }, lore: 'The garb of the Hero of Time. Surprisingly breathable.' },
        { id: 'a_vault_suit', name: 'Vault Suit', slot: 'armor', rarity: 'common', levelReq: 5, artKey: 'armor', source: 'Cave Drop', stats: { def: 4, hp: 20 }, lore: 'Standard Vault-Tec issue. Number 111 stitched on the back.' },
        { id: 'a_leather_armor', name: 'Leather Armor', slot: 'armor', rarity: 'common', levelReq: 10, artKey: 'armor', source: 'Forest Drop', stats: { def: 8, hp: 30 }, lore: 'The breastplate is made of stiffened leather. AC 11.' },
        { id: 'a_iron_armor', name: 'Iron Armor', slot: 'armor', rarity: 'common', levelReq: 15, artKey: 'armor', source: 'Cave Drop', stats: { def: 12, hp: 40 }, lore: 'Solid iron plates. The bread and butter of Skyrim guards.' },

        // =====================================================================
        // RARE ARMOR
        // =====================================================================
        { id: 'a_mithril_coat', name: 'Mithril Coat', slot: 'armor', rarity: 'rare', levelReq: 20, artKey: 'armor', source: 'Cave Drop', stats: { def: 22, hp: 60, spd: 0.05 }, lore: 'A gift from Thorin. Light as a feather, hard as dragon scales.' },
        { id: 'a_dark_brotherhood', name: 'Dark Brotherhood Armor', slot: 'armor', rarity: 'rare', levelReq: 30, artKey: 'armor', source: 'Wraith Drop', stats: { def: 18, hp: 40, critRate: 0.03, spd: 0.1 }, lore: 'We know. The handprint marks you as family.' },
        { id: 'a_saiyan_armor', name: 'Saiyan Battle Armor', slot: 'armor', rarity: 'rare', levelReq: 35, artKey: 'armor', source: 'Volcano Drop', stats: { def: 28, hp: 70, atk: 10 }, lore: 'Standard Frieza Force armor. Stretches to fit any power level.' },

        // =====================================================================
        // EPIC ARMOR
        // =====================================================================
        { id: 'a_daedric_plate', name: 'Daedric Armor', slot: 'armor', rarity: 'epic', levelReq: 50, artKey: 'armor', source: 'Demon Drop', stats: { def: 55, hp: 120, atk: 15 }, lore: 'Forged with the hearts of Daedra. Fearsome to behold.' },
        { id: 'a_saint_cloth', name: 'Gold Cloth', slot: 'armor', rarity: 'epic', levelReq: 60, artKey: 'armor', source: 'Celestial Drop', stats: { def: 35, hp: 80, magic: 50 }, lore: 'Cloth of the Gold Saints, blessed by Athena herself.' },
        { id: 'a_power_armor', name: 'T-60 Power Armor', slot: 'armor', rarity: 'epic', levelReq: 70, artKey: 'armor', source: 'Titan Drop', stats: { def: 75, hp: 180 }, lore: 'Pre-war military hardware. Ad Victoriam, soldier.' },

        // =====================================================================
        // LEGENDARY ARMOR
        // =====================================================================
        { id: 'a_berserker_armor', name: 'Berserker Armor', slot: 'armor', rarity: 'legendary', levelReq: 100, artKey: 'armor', source: 'Demon Drop', stats: { def: 140, hp: 350, atk: 30, critDmg: 0.3 }, special: 'Pain suppression', lore: 'The cursed armor of the Black Swordsman. It devours its wearer.' },
        { id: 'a_adamantine', name: 'Adamantine Plate', slot: 'armor', rarity: 'legendary', levelReq: 120, artKey: 'armor', source: 'Divine Drop', stats: { def: 160, hp: 300, magic: 40 }, special: 'Crit immunity', lore: 'The hardest metal in the Realms. Critical hits simply bounce off.' },

        // =====================================================================
        // MYTHICAL ARMOR
        // =====================================================================
        { id: 'a_golden_fleece', name: 'Golden Fleece', slot: 'armor', rarity: 'mythical', levelReq: 200, artKey: 'armor', source: 'Infinity Drop', stats: { def: 350, hp: 800, atk: 60, magic: 60, spd: 0.15 }, special: 'Regeneration', lore: 'Sought by Jason and the Argonauts. Heals all wounds.' },

        // =====================================================================
        // COMMON HELMETS
        // =====================================================================
        { id: 'h_leather_cap', name: 'Leather Cap', slot: 'helmet', rarity: 'common', levelReq: 1, artKey: 'helmet', source: 'Forest Drop', stats: { def: 1, hp: 5 }, lore: 'Simple protection for simple folk.' },
        { id: 'h_iron_helm', name: 'Iron Helmet', slot: 'helmet', rarity: 'common', levelReq: 8, artKey: 'helmet', source: 'Cave Drop', stats: { def: 4, hp: 15 }, lore: 'I used to be an adventurer like you...' },
        { id: 'h_straw_hat', name: 'Straw Hat', slot: 'helmet', rarity: 'common', levelReq: 12, artKey: 'helmet', source: 'Forest Drop', stats: { def: 2, hp: 20, atk: 5 }, lore: 'A promise made to a red-haired pirate. Treasure it.' },

        // =====================================================================
        // RARE HELMETS
        // =====================================================================
        { id: 'h_winged_helm', name: 'Winged Helmet', slot: 'helmet', rarity: 'rare', levelReq: 20, artKey: 'helmet', source: 'Sky Drop', stats: { def: 8, magic: 20, hp: 25 }, lore: 'Helmet of the Valkyries. The wings are purely decorative.' },
        { id: 'h_helm_awe', name: 'Helm of Awe', slot: 'helmet', rarity: 'rare', levelReq: 30, artKey: 'helmet', source: 'Demon Drop', stats: { def: 15, hp: 40, atk: 8 }, lore: 'The Aegishjalmr. Viking rune magic strikes fear into enemies.' },

        // =====================================================================
        // EPIC HELMETS
        // =====================================================================
        { id: 'h_helm_darkness', name: 'Helm of Darkness', slot: 'helmet', rarity: 'epic', levelReq: 50, artKey: 'helmet', source: 'Void Drop', stats: { def: 30, hp: 80, critRate: 0.04 }, lore: 'Forged by Cyclopes for Hades. Renders the wearer invisible.' },
        { id: 'h_sauron_crown', name: 'Iron Crown', slot: 'helmet', rarity: 'epic', levelReq: 65, artKey: 'helmet', source: 'Chaos Drop', stats: { def: 35, hp: 60, magic: 30, critDmg: 0.15 }, lore: 'Three Silmarils once adorned it. A Dark Lord\'s regalia.' },

        // =====================================================================
        // LEGENDARY HELMETS
        // =====================================================================
        { id: 'h_crown_baratheon', name: 'Crown of the Stag', slot: 'helmet', rarity: 'legendary', levelReq: 100, artKey: 'helmet', source: 'Divine Drop', stats: { def: 70, hp: 150, atk: 25, magic: 25, critRate: 0.05 }, special: 'Royal decree', lore: 'The crown is heavy, the throne heavier. Ours is the Fury.' },

        // =====================================================================
        // MYTHICAL HELMETS
        // =====================================================================
        { id: 'h_mask_majora', name: 'Majora\'s Mask', slot: 'helmet', rarity: 'mythical', levelReq: 200, artKey: 'helmet', source: 'Infinity Drop', stats: { def: 150, hp: 300, atk: 40, magic: 80, critRate: 0.08, critDmg: 0.4 }, special: 'Moon call', lore: 'Dawn of the Final Day. 24 hours remain.' },

        // =====================================================================
        // COMMON ACCESSORIES
        // =====================================================================
        { id: 'ac_rupee_ring', name: 'Green Rupee Ring', slot: 'accessory', rarity: 'common', levelReq: 1, artKey: 'ring', source: 'Forest Drop', stats: { hp: 10 }, lore: 'A ring set with a green crystal. Worth about one rupee.' },
        { id: 'ac_pokeball', name: 'Amulet Coin', slot: 'accessory', rarity: 'common', levelReq: 5, artKey: 'amulet', source: 'Forest Drop', stats: { magic: 3 }, lore: 'An item to be held. It doubles prize money from battles.' },
        { id: 'ac_estus_charm', name: 'Undead Charm', slot: 'accessory', rarity: 'common', levelReq: 10, artKey: 'amulet', source: 'Skeleton Drop', stats: { atk: 3, critRate: 0.01 }, lore: 'A warm orange glow. Praise the Sun!' },

        // =====================================================================
        // RARE ACCESSORIES
        // =====================================================================
        { id: 'ac_ring_power', name: 'Ring of Power', slot: 'accessory', rarity: 'rare', levelReq: 20, artKey: 'ring', source: 'Cave Drop', stats: { atk: 12, critRate: 0.03 }, lore: 'One Ring to rule them all. You feel its pull.' },
        { id: 'ac_green_lantern', name: 'Power Ring', slot: 'accessory', rarity: 'rare', levelReq: 25, artKey: 'ring', source: 'Sky Drop', stats: { magic: 15, spd: 0.15, critRate: 0.02 }, lore: 'In brightest day, in blackest night. Will is the source of its power.' },
        { id: 'ac_triforce_shard', name: 'Triforce Shard', slot: 'accessory', rarity: 'rare', levelReq: 30, artKey: 'amulet', source: 'Divine Drop', stats: { hp: 60, def: 8 }, lore: 'A fragment of golden power left by the goddesses.' },

        // =====================================================================
        // EPIC ACCESSORIES
        // =====================================================================
        { id: 'ac_sharingan', name: 'Sharingan Eye', slot: 'accessory', rarity: 'epic', levelReq: 50, artKey: 'ring', source: 'Demon Drop', stats: { atk: 25, magic: 25, critRate: 0.05 }, lore: 'The Copy Wheel Eye. It sees through all jutsu.' },
        { id: 'ac_palantir', name: 'Palantir', slot: 'accessory', rarity: 'epic', levelReq: 55, artKey: 'amulet', source: 'Void Drop', stats: { magic: 40, spd: 0.25, critDmg: 0.2 }, lore: 'The Seeing Stone. Gaze into it, but know it gazes back.' },
        { id: 'ac_gravity_belt', name: 'Gravity Belt', slot: 'accessory', rarity: 'epic', levelReq: 70, artKey: 'ring', source: 'Titan Drop', stats: { hp: 120, def: 25, atk: 20 }, lore: 'Saiyan training gear. Increases gravity a hundredfold.' },

        // =====================================================================
        // LEGENDARY ACCESSORIES
        // =====================================================================
        { id: 'ac_one_ring', name: 'The One Ring', slot: 'accessory', rarity: 'legendary', levelReq: 100, artKey: 'ring', source: 'Infinity Drop', stats: { atk: 50, magic: 50, spd: 0.2, critRate: 0.08, critDmg: 0.3 }, special: 'Invisibility', lore: 'Ash nazg durbatuluk. It wants to be found.' },
        { id: 'ac_eye_agamotto', name: 'Eye of Agamotto', slot: 'accessory', rarity: 'legendary', levelReq: 120, artKey: 'amulet', source: 'Celestial Drop', stats: { hp: 200, def: 40, magic: 60 }, special: 'Time loop', lore: 'The Time Stone rests within. Dormammu, I\'ve come to bargain.' },

        // =====================================================================
        // MYTHICAL ACCESSORIES
        // =====================================================================
        { id: 'ac_super_dragonball', name: 'Super Dragon Ball', slot: 'accessory', rarity: 'mythical', levelReq: 200, artKey: 'ring', source: 'Infinity Drop', stats: { atk: 100, magic: 100, spd: 0.3, critRate: 0.10, critDmg: 0.5, hp: 200 }, special: 'Wish granted', lore: 'Planet-sized orbs scattered across universes. Any wish, no limits.' },

        // =====================================================================
        // COMMON SPECIALS
        // =====================================================================
        { id: 'sp_navi_fairy', name: 'Navi', slot: 'special', rarity: 'common', levelReq: 1, artKey: 'trinket', source: 'Forest Drop', stats: { critRate: 0.01 }, lore: 'Hey! Listen! ...Hey! Hey! Listen!' },
        { id: 'sp_senzu_bean', name: 'Senzu Bean', slot: 'special', rarity: 'common', levelReq: 8, artKey: 'trinket', source: 'Forest Drop', stats: { hp: 15, atk: 3 }, lore: 'Restores all vitality. Korin grows them on his tower.' },

        // =====================================================================
        // RARE SPECIALS
        // =====================================================================
        { id: 'sp_death_note', name: 'Death Note', slot: 'special', rarity: 'rare', levelReq: 25, artKey: 'trinket', source: 'Wraith Drop', stats: { atk: 15, critDmg: 0.1 }, lore: 'The human whose name is written in this note shall die.' },
        { id: 'sp_philosophers_stone', name: 'Philosopher\'s Stone', slot: 'special', rarity: 'rare', levelReq: 30, artKey: 'trinket', source: 'Cave Drop', stats: { magic: 20, spd: 0.1 }, lore: 'Equivalent exchange... except when it isn\'t.' },

        // =====================================================================
        // EPIC SPECIALS
        // =====================================================================
        { id: 'sp_tesseract', name: 'Tesseract', slot: 'special', rarity: 'epic', levelReq: 55, artKey: 'trinket', source: 'Void Drop', stats: { magic: 40, critDmg: 0.25 }, lore: 'The Space Stone encased in a cosmic cube. A doorway to anywhere.' },
        { id: 'sp_phoenix_down', name: 'Phoenix Down', slot: 'special', rarity: 'epic', levelReq: 60, artKey: 'trinket', source: 'Sky Drop', stats: { hp: 100, atk: 20, magic: 20 }, lore: 'A feather of the Phoenix. Revives the fallen.' },

        // =====================================================================
        // LEGENDARY SPECIALS
        // =====================================================================
        { id: 'sp_hogyoku', name: 'Hogyoku', slot: 'special', rarity: 'legendary', levelReq: 100, artKey: 'trinket', source: 'Celestial Drop', stats: { hp: 150, atk: 40, def: 30, magic: 40 }, special: 'Heart\'s desire', lore: 'The Crumbling Orb. It materializes the hearts of those around it.' },

        // =====================================================================
        // MYTHICAL SPECIALS
        // =====================================================================
        { id: 'sp_holy_grail', name: 'Holy Grail', slot: 'special', rarity: 'mythical', levelReq: 200, artKey: 'trinket', source: 'Infinity Drop', stats: { hp: 300, atk: 80, def: 50, magic: 80, spd: 0.2, critRate: 0.05, critDmg: 0.3 }, special: 'Wish upon the Grail', lore: 'The cup of Christ. Seven Servants fight to claim its miracle.' }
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
