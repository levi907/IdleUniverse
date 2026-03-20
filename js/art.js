/* SVG Art System - IdleUniverse */
const Art = {
    // Color palettes per rarity
    rarityColors: {
        common: { primary: '#888899', glow: '#666677' },
        rare: { primary: '#4488ff', glow: '#2266dd' },
        epic: { primary: '#aa44ff', glow: '#8822dd' },
        legendary: { primary: '#ffaa00', glow: '#dd8800' },
        mythical: { primary: '#ff3355', glow: '#dd1133' }
    },

    // Zone color palettes for enemies
    zoneColors: {
        forest: { body: '#228833', accent: '#44cc55', eye: '#ffdd00' },
        cave: { body: '#556688', accent: '#7799bb', eye: '#aaddff' },
        volcano: { body: '#cc4422', accent: '#ff6644', eye: '#ffaa00' },
        ocean: { body: '#2255aa', accent: '#4488dd', eye: '#88eeff' },
        sky: { body: '#66aacc', accent: '#99ddff', eye: '#ffffff' },
        void: { body: '#553388', accent: '#8855cc', eye: '#dd88ff' },
        celestial: { body: '#ccaa44', accent: '#ffdd88', eye: '#ffffff' },
        chaos: { body: '#aa2255', accent: '#dd4488', eye: '#ff88aa' },
        divine: { body: '#ccccdd', accent: '#eeeeff', eye: '#ffdd44' },
        infinity: { body: '#882244', accent: '#cc4488', eye: '#ff4488' }
    },

    // Player sprite SVG
    player(equipment) {
        const hasWeapon = equipment && equipment.weapon;
        const hasShield = equipment && equipment.shield;
        const hasArmor = equipment && equipment.armor;
        const hasHelmet = equipment && equipment.helmet;

        const armorColor = hasArmor ? '#4466aa' : '#335588';
        const helmetColor = hasHelmet ? '#5577bb' : '#446699';

        return `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
            <!-- Shadow -->
            <ellipse cx="40" cy="95" rx="20" ry="5" fill="rgba(0,0,0,0.3)"/>
            <!-- Legs -->
            <rect x="30" y="70" width="8" height="22" rx="3" fill="#335566"/>
            <rect x="42" y="70" width="8" height="22" rx="3" fill="#335566"/>
            <!-- Boots -->
            <rect x="28" y="86" width="12" height="6" rx="2" fill="#443322"/>
            <rect x="40" y="86" width="12" height="6" rx="2" fill="#443322"/>
            <!-- Body/Armor -->
            <rect x="26" y="42" width="28" height="32" rx="4" fill="${armorColor}"/>
            <rect x="30" y="44" width="20" height="10" rx="2" fill="${hasArmor ? '#5577cc' : '#446699'}" opacity="0.6"/>
            ${hasArmor ? '<line x1="40" y1="44" x2="40" y2="72" stroke="#6688dd" stroke-width="1.5"/>' : ''}
            <!-- Arms -->
            <rect x="16" y="44" width="10" height="24" rx="4" fill="${armorColor}"/>
            <rect x="54" y="44" width="10" height="24" rx="4" fill="${armorColor}"/>
            <!-- Hands -->
            <circle cx="21" cy="70" r="4" fill="#dda577"/>
            <circle cx="59" cy="70" r="4" fill="#dda577"/>
            <!-- Head -->
            <circle cx="40" cy="32" r="14" fill="#dda577"/>
            <!-- Helmet -->
            ${hasHelmet ? `
                <path d="M26 32 Q26 18 40 16 Q54 18 54 32" fill="${helmetColor}" stroke="#6688cc" stroke-width="1"/>
                <rect x="26" y="30" width="28" height="4" rx="1" fill="#6688cc"/>
            ` : `
                <path d="M28 30 Q28 20 40 18 Q52 20 52 30" fill="#664422"/>
            `}
            <!-- Face -->
            <circle cx="34" cy="30" r="2" fill="#334"/>
            <circle cx="46" cy="30" r="2" fill="#334"/>
            <path d="M36 36 Q40 39 44 36" stroke="#334" fill="none" stroke-width="1.5"/>
            <!-- Weapon -->
            ${hasWeapon ? `
                <rect x="8" y="50" width="4" height="30" rx="1" fill="#887766" transform="rotate(-15 10 65)"/>
                <polygon points="6,46 14,46 10,36" fill="#aabbcc" transform="rotate(-15 10 46)"/>
            ` : ''}
            <!-- Shield -->
            ${hasShield ? `
                <ellipse cx="62" cy="58" rx="10" ry="13" fill="#5566aa" stroke="#7788cc" stroke-width="1.5"/>
                <line x1="62" y1="47" x2="62" y2="69" stroke="#7788cc" stroke-width="1"/>
                <line x1="53" y1="58" x2="71" y2="58" stroke="#7788cc" stroke-width="1"/>
            ` : ''}
        </svg>`;
    },

    // Enemy sprite SVGs
    enemy(type, isBoss, zone) {
        const zc = this.zoneColors[zone] || this.zoneColors.forest;
        const scale = isBoss ? 1.15 : 1;
        const bossGlow = isBoss ? `<filter id="bglow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` : '';
        const bossFilter = isBoss ? ' filter="url(#bglow)"' : '';

        const sprites = {
            slime: this._slime(zc, isBoss),
            skeleton: this._skeleton(zc, isBoss),
            goblin: this._goblin(zc, isBoss),
            orc: this._orc(zc, isBoss),
            dragon: this._dragon(zc, isBoss),
            demon: this._demon(zc, isBoss),
            elemental: this._elemental(zc, isBoss),
            golem: this._golem(zc, isBoss),
            wraith: this._wraith(zc, isBoss),
            titan: this._titan(zc, isBoss)
        };

        const body = sprites[type] || sprites.slime;
        return `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
            ${bossGlow}
            <g${bossFilter} transform="translate(${(1-scale)*40}, ${(1-scale)*50}) scale(${scale})">
                ${body}
            </g>
            ${isBoss ? '<text x="40" y="10" text-anchor="middle" fill="#ffaa00" font-size="8" font-weight="bold">BOSS</text>' : ''}
        </svg>`;
    },

    _slime(c, boss) {
        return `
            <ellipse cx="40" cy="88" rx="22" ry="6" fill="rgba(0,0,0,0.3)"/>
            <ellipse cx="40" cy="70" rx="24" ry="22" fill="${c.body}"/>
            <ellipse cx="40" cy="68" rx="20" ry="18" fill="${c.accent}" opacity="0.4"/>
            <ellipse cx="40" cy="58" rx="14" ry="8" fill="rgba(255,255,255,0.15)"/>
            <circle cx="33" cy="64" r="4" fill="white"/>
            <circle cx="47" cy="64" r="4" fill="white"/>
            <circle cx="34" cy="65" r="2" fill="#222"/>
            <circle cx="48" cy="65" r="2" fill="#222"/>
            <path d="M35 74 Q40 78 45 74" stroke="#222" fill="none" stroke-width="1.5"/>
            ${boss ? `<polygon points="40,38 44,48 36,48" fill="${c.accent}"/>` : ''}`;
    },

    _skeleton(c, boss) {
        return `
            <ellipse cx="40" cy="95" rx="14" ry="4" fill="rgba(0,0,0,0.3)"/>
            <rect x="36" y="70" width="3" height="22" fill="#ddd8cc"/>
            <rect x="41" y="70" width="3" height="22" fill="#ddd8cc"/>
            <rect x="32" y="48" width="16" height="24" rx="2" fill="#ddd8cc"/>
            <line x1="40" y1="50" x2="40" y2="70" stroke="#bbb8aa" stroke-width="1"/>
            <line x1="34" y1="56" x2="46" y2="56" stroke="#bbb8aa" stroke-width="1"/>
            <line x1="34" y1="62" x2="46" y2="62" stroke="#bbb8aa" stroke-width="1"/>
            <rect x="24" y="50" width="8" height="3" rx="1" fill="#ddd8cc"/>
            <rect x="48" y="50" width="8" height="3" rx="1" fill="#ddd8cc"/>
            <circle cx="40" cy="38" r="12" fill="#ddd8cc"/>
            <rect cx="40" cy="38" x="29" y="27" width="22" height="10" rx="4" fill="#ddd8cc"/>
            <rect x="33" y="32" width="5" height="6" rx="1" fill="#222"/>
            <rect x="42" y="32" width="5" height="6" rx="1" fill="#222"/>
            <circle cx="35" cy="35" r="2" fill="${c.eye}"/>
            <circle cx="45" cy="35" r="2" fill="${c.eye}"/>
            <rect x="36" y="42" width="2" height="3" fill="#222"/>
            <rect x="40" y="43" width="2" height="2" fill="#222"/>
            <rect x="42" y="42" width="2" height="3" fill="#222"/>
            ${boss ? `<rect x="12" y="30" width="4" height="40" rx="1" fill="#887766"/><polygon points="10,26 18,26 14,16" fill="#aaa"/>` : ''}`;
    },

    _goblin(c, boss) {
        return `
            <ellipse cx="40" cy="93" rx="14" ry="4" fill="rgba(0,0,0,0.3)"/>
            <rect x="32" y="72" width="6" height="18" rx="2" fill="${c.body}"/>
            <rect x="42" y="72" width="6" height="18" rx="2" fill="${c.body}"/>
            <rect x="28" y="48" width="24" height="28" rx="4" fill="${c.body}"/>
            <rect x="32" y="50" width="16" height="8" rx="2" fill="${c.accent}" opacity="0.4"/>
            <rect x="20" y="50" width="8" height="18" rx="3" fill="${c.body}"/>
            <rect x="52" y="50" width="8" height="18" rx="3" fill="${c.body}"/>
            <circle cx="40" cy="38" r="13" fill="${c.body}"/>
            <ellipse cx="25" cy="32" rx="6" ry="10" fill="${c.body}" transform="rotate(-20 25 32)"/>
            <ellipse cx="55" cy="32" rx="6" ry="10" fill="${c.body}" transform="rotate(20 55 32)"/>
            <circle cx="34" cy="36" r="4" fill="white"/>
            <circle cx="46" cy="36" r="4" fill="white"/>
            <circle cx="35" cy="37" r="2" fill="${c.eye}"/>
            <circle cx="47" cy="37" r="2" fill="${c.eye}"/>
            <ellipse cx="40" cy="44" rx="5" ry="3" fill="#443322"/>
            <rect x="37" y="42" width="2" height="3" fill="white"/>
            <rect x="41" y="42" width="2" height="3" fill="white"/>
            ${boss ? `<rect x="56" y="40" width="3" height="28" rx="1" fill="#887766"/><circle cx="57" cy="38" r="5" fill="${c.accent}"/>` : ''}`;
    },

    _orc(c, boss) {
        return `
            <ellipse cx="40" cy="95" rx="16" ry="5" fill="rgba(0,0,0,0.3)"/>
            <rect x="30" y="72" width="8" height="20" rx="3" fill="${c.body}"/>
            <rect x="42" y="72" width="8" height="20" rx="3" fill="${c.body}"/>
            <rect x="26" y="42" width="28" height="34" rx="5" fill="${c.body}"/>
            <rect x="30" y="44" width="20" height="12" rx="3" fill="${c.accent}" opacity="0.3"/>
            <rect x="16" y="44" width="10" height="22" rx="4" fill="${c.body}"/>
            <rect x="54" y="44" width="10" height="22" rx="4" fill="${c.body}"/>
            <circle cx="40" cy="32" r="14" fill="${c.body}"/>
            <circle cx="33" cy="30" r="3" fill="${c.eye}"/>
            <circle cx="47" cy="30" r="3" fill="${c.eye}"/>
            <circle cx="33" cy="30" r="1.5" fill="#222"/>
            <circle cx="47" cy="30" r="1.5" fill="#222"/>
            <rect x="36" y="36" width="3" height="4" rx="1" fill="white" transform="rotate(-5 37 38)"/>
            <rect x="41" y="36" width="3" height="4" rx="1" fill="white" transform="rotate(5 42 38)"/>
            <path d="M32 18 L36 26" stroke="${c.accent}" stroke-width="2"/>
            <path d="M48 18 L44 26" stroke="${c.accent}" stroke-width="2"/>
            ${boss ? `<rect x="58" y="30" width="5" height="40" rx="2" fill="#776655"/><rect x="55" y="24" width="11" height="8" rx="1" fill="#998877"/>` : ''}`;
    },

    _dragon(c, boss) {
        return `
            <ellipse cx="40" cy="93" rx="20" ry="5" fill="rgba(0,0,0,0.3)"/>
            <rect x="30" y="68" width="8" height="22" rx="3" fill="${c.body}"/>
            <rect x="42" y="68" width="8" height="22" rx="3" fill="${c.body}"/>
            <ellipse cx="40" cy="55" rx="20" ry="22" fill="${c.body}"/>
            <ellipse cx="40" cy="52" rx="14" ry="14" fill="${c.accent}" opacity="0.3"/>
            <!-- Wings -->
            <path d="M18 45 L5 25 L15 35 L8 15 L20 32 L18 45" fill="${c.body}" opacity="0.8"/>
            <path d="M62 45 L75 25 L65 35 L72 15 L60 32 L62 45" fill="${c.body}" opacity="0.8"/>
            <!-- Head -->
            <ellipse cx="40" cy="30" rx="12" ry="10" fill="${c.body}"/>
            <polygon points="34,22 36,14 38,22" fill="${c.accent}"/>
            <polygon points="42,22 44,14 46,22" fill="${c.accent}"/>
            <circle cx="35" cy="28" r="3" fill="${c.eye}"/>
            <circle cx="45" cy="28" r="3" fill="${c.eye}"/>
            <circle cx="35" cy="28" r="1.5" fill="#222"/>
            <circle cx="45" cy="28" r="1.5" fill="#222"/>
            <ellipse cx="38" cy="35" rx="1.5" ry="1" fill="#222"/>
            <ellipse cx="42" cy="35" rx="1.5" ry="1" fill="#222"/>
            <!-- Tail -->
            <path d="M40 75 Q55 85 65 78 L62 82 Q52 88 40 78" fill="${c.body}"/>
            ${boss ? `<circle cx="40" cy="50" r="4" fill="${c.eye}" opacity="0.5"/><circle cx="40" cy="50" r="2" fill="${c.eye}"/>` : ''}`;
    },

    _demon(c, boss) {
        return `
            <ellipse cx="40" cy="95" rx="16" ry="5" fill="rgba(0,0,0,0.3)"/>
            <rect x="30" y="72" width="8" height="20" rx="3" fill="${c.body}"/>
            <rect x="42" y="72" width="8" height="20" rx="3" fill="${c.body}"/>
            <rect x="26" y="42" width="28" height="34" rx="4" fill="${c.body}"/>
            <rect x="16" y="46" width="10" height="20" rx="4" fill="${c.body}"/>
            <rect x="54" y="46" width="10" height="20" rx="4" fill="${c.body}"/>
            <!-- Wings -->
            <path d="M22 44 L10 20 L18 30 L12 10 L24 28 L22 44" fill="${c.body}" opacity="0.7"/>
            <path d="M58 44 L70 20 L62 30 L68 10 L56 28 L58 44" fill="${c.body}" opacity="0.7"/>
            <!-- Head -->
            <circle cx="40" cy="32" r="13" fill="${c.body}"/>
            <!-- Horns -->
            <path d="M28 28 Q22 14 26 8" stroke="${c.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M52 28 Q58 14 54 8" stroke="${c.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
            <!-- Eyes -->
            <circle cx="34" cy="30" r="3.5" fill="${c.eye}"/>
            <circle cx="46" cy="30" r="3.5" fill="${c.eye}"/>
            <circle cx="34" cy="30" r="1.5" fill="#220000"/>
            <circle cx="46" cy="30" r="1.5" fill="#220000"/>
            <!-- Mouth -->
            <path d="M34 38 Q40 42 46 38" stroke="#222" fill="${c.accent}" stroke-width="1" opacity="0.7"/>
            ${boss ? `<circle cx="40" cy="52" r="5" fill="${c.eye}" opacity="0.4"/>` : ''}`;
    },

    _elemental(c, boss) {
        return `
            <ellipse cx="40" cy="92" rx="16" ry="5" fill="rgba(0,0,0,0.2)"/>
            <!-- Swirling body -->
            <ellipse cx="40" cy="60" rx="18" ry="28" fill="${c.body}" opacity="0.8"/>
            <ellipse cx="40" cy="55" rx="14" ry="20" fill="${c.accent}" opacity="0.4"/>
            <ellipse cx="40" cy="50" rx="10" ry="14" fill="${c.accent}" opacity="0.3"/>
            <!-- Floating particles -->
            <circle cx="22" cy="50" r="3" fill="${c.accent}" opacity="0.6"/>
            <circle cx="58" cy="45" r="2" fill="${c.accent}" opacity="0.5"/>
            <circle cx="25" cy="65" r="2" fill="${c.accent}" opacity="0.4"/>
            <circle cx="55" cy="70" r="3" fill="${c.accent}" opacity="0.5"/>
            <circle cx="30" cy="38" r="2" fill="${c.accent}" opacity="0.6"/>
            <circle cx="50" cy="35" r="2" fill="${c.accent}" opacity="0.4"/>
            <!-- Eyes -->
            <circle cx="34" cy="48" r="4" fill="${c.eye}"/>
            <circle cx="46" cy="48" r="4" fill="${c.eye}"/>
            <circle cx="34" cy="48" r="2" fill="white"/>
            <circle cx="46" cy="48" r="2" fill="white"/>
            ${boss ? `
                <circle cx="40" cy="36" r="5" fill="${c.eye}" opacity="0.5"/>
                <circle cx="40" cy="36" r="3" fill="${c.eye}"/>
            ` : ''}`;
    },

    _golem(c, boss) {
        return `
            <ellipse cx="40" cy="95" rx="18" ry="5" fill="rgba(0,0,0,0.3)"/>
            <!-- Legs -->
            <rect x="28" y="72" width="10" height="20" rx="3" fill="${c.body}"/>
            <rect x="42" y="72" width="10" height="20" rx="3" fill="${c.body}"/>
            <!-- Body -->
            <rect x="24" y="38" width="32" height="38" rx="6" fill="${c.body}"/>
            <rect x="28" y="42" width="24" height="30" rx="4" fill="${c.accent}" opacity="0.2"/>
            <!-- Cracks -->
            <line x1="32" y1="45" x2="38" y2="55" stroke="${c.accent}" stroke-width="1" opacity="0.5"/>
            <line x1="48" y1="48" x2="42" y2="60" stroke="${c.accent}" stroke-width="1" opacity="0.5"/>
            <!-- Arms -->
            <rect x="12" y="42" width="12" height="26" rx="5" fill="${c.body}"/>
            <rect x="56" y="42" width="12" height="26" rx="5" fill="${c.body}"/>
            <!-- Head -->
            <rect x="30" y="22" width="20" height="18" rx="4" fill="${c.body}"/>
            <rect x="34" y="26" width="4" height="5" rx="1" fill="${c.eye}"/>
            <rect x="42" y="26" width="4" height="5" rx="1" fill="${c.eye}"/>
            <rect x="36" y="34" width="8" height="3" rx="1" fill="#333"/>
            ${boss ? `
                <circle cx="40" cy="55" r="5" fill="${c.eye}" opacity="0.6"/>
                <line x1="40" y1="50" x2="40" y2="60" stroke="${c.eye}" stroke-width="1"/>
                <line x1="35" y1="55" x2="45" y2="55" stroke="${c.eye}" stroke-width="1"/>
            ` : ''}`;
    },

    _wraith(c, boss) {
        return `
            <ellipse cx="40" cy="92" rx="14" ry="4" fill="rgba(0,0,0,0.2)"/>
            <!-- Ethereal body -->
            <path d="M24 50 Q24 30 40 28 Q56 30 56 50 L58 85 Q52 78 46 85 Q40 78 34 85 Q28 78 22 85 Z" fill="${c.body}" opacity="0.7"/>
            <path d="M28 50 Q28 34 40 32 Q52 34 52 50 L54 80 Q48 74 42 80 Q36 74 30 80 Z" fill="${c.accent}" opacity="0.3"/>
            <!-- Hood -->
            <path d="M26 42 Q26 24 40 20 Q54 24 54 42 Z" fill="${c.body}"/>
            <!-- Eyes -->
            <circle cx="34" cy="36" r="4" fill="${c.eye}"/>
            <circle cx="46" cy="36" r="4" fill="${c.eye}"/>
            <circle cx="34" cy="36" r="2" fill="white"/>
            <circle cx="46" cy="36" r="2" fill="white"/>
            <!-- Arms -->
            <path d="M24 52 L12 60 L16 58 L10 68" stroke="${c.body}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>
            <path d="M56 52 L68 60 L64 58 L70 68" stroke="${c.body}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>
            ${boss ? `<circle cx="40" cy="55" r="6" fill="${c.eye}" opacity="0.3"/><circle cx="40" cy="55" r="3" fill="${c.eye}" opacity="0.6"/>` : ''}`;
    },

    _titan(c, boss) {
        return `
            <ellipse cx="40" cy="96" rx="20" ry="5" fill="rgba(0,0,0,0.3)"/>
            <!-- Legs -->
            <rect x="27" y="70" width="10" height="24" rx="4" fill="${c.body}"/>
            <rect x="43" y="70" width="10" height="24" rx="4" fill="${c.body}"/>
            <!-- Feet -->
            <rect x="25" y="88" width="14" height="6" rx="2" fill="${c.accent}"/>
            <rect x="41" y="88" width="14" height="6" rx="2" fill="${c.accent}"/>
            <!-- Body -->
            <rect x="22" y="34" width="36" height="40" rx="6" fill="${c.body}"/>
            <rect x="26" y="38" width="28" height="14" rx="4" fill="${c.accent}" opacity="0.3"/>
            <!-- Arms -->
            <rect x="8" y="36" width="14" height="28" rx="6" fill="${c.body}"/>
            <rect x="58" y="36" width="14" height="28" rx="6" fill="${c.body}"/>
            <circle cx="15" cy="66" r="5" fill="${c.accent}"/>
            <circle cx="65" cy="66" r="5" fill="${c.accent}"/>
            <!-- Head -->
            <circle cx="40" cy="24" r="14" fill="${c.body}"/>
            <circle cx="34" cy="22" r="3" fill="${c.eye}"/>
            <circle cx="46" cy="22" r="3" fill="${c.eye}"/>
            <circle cx="34" cy="22" r="1.5" fill="#111"/>
            <circle cx="46" cy="22" r="1.5" fill="#111"/>
            <rect x="34" y="29" width="12" height="4" rx="1" fill="#333"/>
            <!-- Crown/Crest -->
            <polygon points="30,14 33,6 36,14" fill="${c.accent}"/>
            <polygon points="37,12 40,4 43,12" fill="${c.accent}"/>
            <polygon points="44,14 47,6 50,14" fill="${c.accent}"/>
            ${boss ? `
                <circle cx="40" cy="48" r="6" fill="${c.eye}" opacity="0.4"/>
                <circle cx="40" cy="48" r="3" fill="${c.eye}" opacity="0.7"/>
            ` : ''}`;
    },

    // Item icon SVGs
    itemIcon(artKey, rarity) {
        const rc = this.rarityColors[rarity] || this.rarityColors.common;
        const icons = {
            sword: this._iconSword(rc),
            dagger: this._iconDagger(rc),
            axe: this._iconAxe(rc),
            mace: this._iconMace(rc),
            spear: this._iconSpear(rc),
            staff: this._iconStaff(rc),
            bow: this._iconBow(rc),
            shield: this._iconShield(rc),
            armor: this._iconArmor(rc),
            helmet: this._iconHelmet(rc),
            ring: this._iconRing(rc),
            amulet: this._iconAmulet(rc),
            trinket: this._iconTrinket(rc)
        };
        const body = icons[artKey] || icons.trinket;
        return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
    },

    _iconSword(c) {
        return `
            <rect x="18" y="4" width="4" height="24" rx="1" fill="${c.primary}"/>
            <polygon points="16,4 24,4 20,0" fill="${c.primary}"/>
            <rect x="12" y="28" width="16" height="3" rx="1" fill="${c.glow}"/>
            <rect x="17" y="31" width="6" height="6" rx="1" fill="#665544"/>
            <circle cx="20" cy="29" r="1" fill="${c.primary}"/>`;
    },

    _iconDagger(c) {
        return `
            <rect x="18" y="8" width="4" height="18" rx="1" fill="${c.primary}"/>
            <polygon points="17,8 23,8 20,3" fill="${c.primary}"/>
            <rect x="14" y="26" width="12" height="2" rx="1" fill="${c.glow}"/>
            <rect x="17" y="28" width="6" height="6" rx="1" fill="#665544"/>`;
    },

    _iconAxe(c) {
        return `
            <rect x="18" y="6" width="4" height="30" rx="1" fill="#887766"/>
            <path d="M8 6 Q6 14 10 20 L22 20 L22 6 Z" fill="${c.primary}"/>
            <path d="M10 8 Q8 14 12 18 L20 18 L20 8 Z" fill="${c.glow}" opacity="0.5"/>`;
    },

    _iconMace(c) {
        return `
            <rect x="18" y="16" width="4" height="20" rx="1" fill="#887766"/>
            <circle cx="20" cy="12" r="9" fill="${c.primary}"/>
            <circle cx="20" cy="12" r="6" fill="${c.glow}"/>
            <circle cx="20" cy="12" r="3" fill="${c.primary}"/>`;
    },

    _iconSpear(c) {
        return `
            <rect x="19" y="10" width="3" height="28" rx="1" fill="#887766"/>
            <polygon points="15,10 25,10 20,0" fill="${c.primary}"/>
            <polygon points="17,10 23,10 20,3" fill="${c.glow}" opacity="0.5"/>`;
    },

    _iconStaff(c) {
        return `
            <rect x="18" y="12" width="4" height="26" rx="1" fill="#887766"/>
            <circle cx="20" cy="10" r="7" fill="${c.primary}" opacity="0.7"/>
            <circle cx="20" cy="10" r="4" fill="${c.glow}"/>
            <circle cx="20" cy="10" r="2" fill="white" opacity="0.6"/>`;
    },

    _iconBow(c) {
        return `
            <path d="M12 6 Q4 20 12 34" stroke="${c.primary}" stroke-width="3" fill="none" stroke-linecap="round"/>
            <line x1="12" y1="6" x2="12" y2="34" stroke="${c.glow}" stroke-width="1"/>
            <line x1="12" y1="20" x2="30" y2="20" stroke="#887766" stroke-width="2"/>
            <polygon points="30,17 36,20 30,23" fill="${c.primary}"/>`;
    },

    _iconShield(c) {
        return `
            <path d="M8 8 L20 4 L32 8 L32 22 Q32 34 20 38 Q8 34 8 22 Z" fill="${c.primary}"/>
            <path d="M12 10 L20 7 L28 10 L28 21 Q28 31 20 34 Q12 31 12 21 Z" fill="${c.glow}" opacity="0.4"/>
            <line x1="20" y1="7" x2="20" y2="34" stroke="${c.glow}" stroke-width="1" opacity="0.6"/>
            <line x1="12" y1="18" x2="28" y2="18" stroke="${c.glow}" stroke-width="1" opacity="0.6"/>`;
    },

    _iconArmor(c) {
        return `
            <path d="M10 12 L14 8 L20 6 L26 8 L30 12 L30 30 L24 34 L16 34 L10 30 Z" fill="${c.primary}"/>
            <path d="M14 12 L20 10 L26 12 L26 26 L22 30 L18 30 L14 26 Z" fill="${c.glow}" opacity="0.4"/>
            <line x1="20" y1="10" x2="20" y2="30" stroke="${c.glow}" stroke-width="1" opacity="0.6"/>`;
    },

    _iconHelmet(c) {
        return `
            <path d="M10 24 Q10 8 20 6 Q30 8 30 24 Z" fill="${c.primary}"/>
            <rect x="8" y="22" width="24" height="4" rx="1" fill="${c.glow}"/>
            <rect x="14" y="26" width="12" height="6" rx="1" fill="${c.primary}" opacity="0.7"/>
            <rect x="16" y="27" width="3" height="4" rx="1" fill="#222"/>
            <rect x="22" y="27" width="3" height="4" rx="1" fill="#222"/>`;
    },

    _iconRing(c) {
        return `
            <circle cx="20" cy="22" r="10" fill="none" stroke="${c.primary}" stroke-width="4"/>
            <circle cx="20" cy="12" r="5" fill="${c.glow}"/>
            <circle cx="20" cy="12" r="3" fill="${c.primary}"/>
            <circle cx="20" cy="12" r="1.5" fill="white" opacity="0.5"/>`;
    },

    _iconAmulet(c) {
        return `
            <path d="M12 6 Q12 2 20 2 Q28 2 28 6" stroke="${c.glow}" stroke-width="2" fill="none"/>
            <circle cx="20" cy="22" r="10" fill="${c.primary}"/>
            <circle cx="20" cy="22" r="7" fill="${c.glow}" opacity="0.5"/>
            <circle cx="20" cy="22" r="4" fill="${c.primary}"/>
            <circle cx="20" cy="22" r="2" fill="white" opacity="0.4"/>`;
    },

    _iconTrinket(c) {
        return `
            <polygon points="20,4 26,16 38,18 30,26 32,38 20,32 8,38 10,26 2,18 14,16" fill="${c.primary}"/>
            <polygon points="20,8 24,16 34,18 28,24 30,34 20,28 10,34 12,24 6,18 16,16" fill="${c.glow}" opacity="0.4"/>
            <circle cx="20" cy="20" r="4" fill="${c.glow}"/>
            <circle cx="20" cy="20" r="2" fill="white" opacity="0.5"/>`;
    }
};
