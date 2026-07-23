// === IDLE UNIVERSE - Enemies Database (Anime Style) ===

function lightenColor(hex, percent) {
    const num = parseInt(hex.replace('#',''), 16);
    const r = Math.min(255, (num >> 16) + Math.floor(255 * percent / 100));
    const g = Math.min(255, ((num >> 8) & 0x00FF) + Math.floor(255 * percent / 100));
    const b = Math.min(255, (num & 0x0000FF) + Math.floor(255 * percent / 100));
    return '#' + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function darkenColor(hex, percent) {
    const num = parseInt(hex.replace('#',''), 16);
    const r = Math.max(0, (num >> 16) - Math.floor(255 * percent / 100));
    const g = Math.max(0, ((num >> 8) & 0x00FF) - Math.floor(255 * percent / 100));
    const b = Math.max(0, (num & 0x0000FF) - Math.floor(255 * percent / 100));
    return '#' + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

const ENEMY_SVGS = {
    slime: (color) => {
        const light = lightenColor(color, 40);
        const dark = darkenColor(color, 30);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="sG${uid}" cx="40%" cy="35%">
                <stop offset="0%" stop-color="${light}"/>
                <stop offset="70%" stop-color="${color}"/>
                <stop offset="100%" stop-color="${dark}"/>
            </radialGradient>
            <filter id="sF${uid}"><feGaussianBlur stdDeviation="2" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <ellipse cx="50" cy="98" rx="35" ry="8" fill="rgba(0,0,0,0.25)"/>
        <path d="M12 78 Q8 45 22 30 Q32 16 50 14 Q68 16 78 30 Q92 45 88 78 Q80 98 50 98 Q20 98 12 78Z" fill="url(#sG${uid})" filter="url(#sF${uid})"/>
        <path d="M50 14 Q48 6 44 10 Q46 14 50 14Z" fill="${color}" opacity="0.8"/>
        <path d="M55 14 Q58 4 62 9 Q58 14 55 14Z" fill="${color}" opacity="0.8"/>
        <ellipse cx="22" cy="50" rx="12" ry="18" fill="rgba(255,255,255,0.15)" transform="rotate(-15,22,50)"/>
        <ellipse cx="38" cy="50" rx="10" ry="13" fill="white" opacity="0.95"/>
        <ellipse cx="62" cy="50" rx="10" ry="13" fill="white" opacity="0.95"/>
        <ellipse cx="40" cy="52" rx="6" ry="7" fill="#1a1a2e"/>
        <ellipse cx="64" cy="52" rx="6" ry="7" fill="#1a1a2e"/>
        <ellipse cx="42" cy="49" rx="3" ry="3.5" fill="white"/>
        <ellipse cx="66" cy="49" rx="3" ry="3.5" fill="white"/>
        <ellipse cx="38" cy="55" rx="1.5" ry="1" fill="white" opacity="0.6"/>
        <ellipse cx="62" cy="55" rx="1.5" ry="1" fill="white" opacity="0.6"/>
        <path d="M44 70 Q50 76 56 70" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="32" cy="68" rx="6" ry="3" fill="${light}" opacity="0.4"/>
        <ellipse cx="68" cy="68" rx="6" ry="3" fill="${light}" opacity="0.4"/>
        </svg>`;
    },
    skeleton: (color) => {
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="skG${uid}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f0e6d3"/><stop offset="100%" stop-color="#c4b5a0"/>
            </linearGradient>
            <filter id="skF${uid}"><feGaussianBlur stdDeviation="3" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <ellipse cx="50" cy="112" rx="14" ry="4" fill="rgba(0,0,0,0.2)"/>
        <path d="M30 28 Q30 8 50 6 Q70 8 70 28 L72 38 Q72 46 64 46 L36 46 Q28 46 28 38Z" fill="url(#skG${uid})" stroke="#a09080" stroke-width="1"/>
        <rect x="36" y="22" width="12" height="10" rx="2" fill="#1a1a2e"/>
        <rect x="52" y="22" width="12" height="10" rx="2" fill="#1a1a2e"/>
        <circle cx="42" cy="27" r="4" fill="#ff3366" filter="url(#skF${uid})"/>
        <circle cx="58" cy="27" r="4" fill="#ff3366" filter="url(#skF${uid})"/>
        <circle cx="42" cy="27" r="1.5" fill="white"/>
        <circle cx="58" cy="27" r="1.5" fill="white"/>
        <ellipse cx="50" cy="36" rx="2" ry="1.5" fill="#1a1a2e"/>
        <path d="M42 40 L44 44 L47 40 L50 44 L53 40 L56 44 L58 40" fill="none" stroke="#a09080" stroke-width="1.5"/>
        <rect x="42" y="54" width="16" height="26" rx="2" fill="url(#skG${uid})" stroke="#a09080" stroke-width="1"/>
        <path d="M42 58 L28 52 L22 60 L18 72" stroke="#d4c5b0" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M58 58 L72 52 L78 60 L82 72" stroke="#d4c5b0" stroke-width="4" fill="none" stroke-linecap="round"/>
        <line x1="42" y1="82" x2="36" y2="110" stroke="#d4c5b0" stroke-width="5" stroke-linecap="round"/>
        <line x1="58" y1="82" x2="64" y2="110" stroke="#d4c5b0" stroke-width="5" stroke-linecap="round"/>
        <path d="M72 52 L82 42 L88 38" stroke="#666" stroke-width="2.5" fill="none"/>
        <polygon points="88,32 92,38 86,40" fill="#888"/>
        </svg>`;
    },
    goblin: (color) => {
        const light = lightenColor(color, 30);
        const dark = darkenColor(color, 20);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="gbG${uid}" cx="50%" cy="40%">
                <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
            </radialGradient>
        </defs>
        <ellipse cx="50" cy="112" rx="16" ry="4" fill="rgba(0,0,0,0.2)"/>
        <ellipse cx="50" cy="78" rx="18" ry="24" fill="url(#gbG${uid})" stroke="#333" stroke-width="1"/>
        <circle cx="50" cy="42" r="22" fill="url(#gbG${uid})" stroke="#333" stroke-width="1"/>
        <path d="M28 36 Q18 28 12 18" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
        <path d="M72 36 Q82 28 88 18" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
        <path d="M12 18 L10 14 L16 17Z" fill="${light}"/>
        <path d="M88 18 L90 14 L84 17Z" fill="${light}"/>
        <ellipse cx="40" cy="40" rx="8" ry="9" fill="white"/>
        <ellipse cx="60" cy="40" rx="8" ry="9" fill="white"/>
        <ellipse cx="42" cy="42" rx="5" ry="6" fill="#8B4513"/>
        <ellipse cx="62" cy="42" rx="5" ry="6" fill="#8B4513"/>
        <circle cx="44" cy="39" r="2.5" fill="white"/>
        <circle cx="64" cy="39" r="2.5" fill="white"/>
        <ellipse cx="50" cy="52" rx="5" ry="3" fill="${dark}"/>
        <path d="M38 58 Q50 66 62 58" fill="none" stroke="#333" stroke-width="1.5"/>
        <path d="M40 60 L42 64" stroke="white" stroke-width="1.5"/>
        <path d="M60 60 L58 64" stroke="white" stroke-width="1.5"/>
        <path d="M32 62 L18 78" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
        <path d="M68 62 L82 78" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="18" cy="78" r="4" fill="${light}"/>
        <circle cx="82" cy="78" r="4" fill="${light}"/>
        <line x1="40" y1="100" x2="36" y2="112" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
        <line x1="60" y1="100" x2="64" y2="112" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="36" cy="112" rx="5" ry="2.5" fill="${dark}"/>
        <ellipse cx="64" cy="112" rx="5" ry="2.5" fill="${dark}"/>
        </svg>`;
    },
    dragon: (color) => {
        const light = lightenColor(color, 30);
        const dark = darkenColor(color, 20);
        const belly = lightenColor(color, 50);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="drG${uid}" cx="50%" cy="40%">
                <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
            </radialGradient>
            <filter id="drF${uid}"><feGaussianBlur stdDeviation="2" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <ellipse cx="50" cy="112" rx="22" ry="5" fill="rgba(0,0,0,0.25)"/>
        <path d="M28 68 Q24 48 34 34 L50 24 L66 34 Q76 48 72 68 Q72 95 50 100 Q28 95 28 68Z" fill="url(#drG${uid})" stroke="#333" stroke-width="1"/>
        <ellipse cx="50" cy="78" rx="14" ry="20" fill="${belly}" opacity="0.4"/>
        <path d="M14 52 Q0 36 8 20 Q12 28 18 36 Q14 42 18 48Z" fill="${color}" stroke="#333" stroke-width="0.8" opacity="0.85"/>
        <path d="M86 52 Q100 36 92 20 Q88 28 82 36 Q86 42 82 48Z" fill="${color}" stroke="#333" stroke-width="0.8" opacity="0.85"/>
        <polygon points="40,24 32,4 46,18" fill="${color}" stroke="#333" stroke-width="0.8"/>
        <polygon points="60,24 68,4 54,18" fill="${color}" stroke="#333" stroke-width="0.8"/>
        <ellipse cx="40" cy="40" rx="8" ry="9" fill="#ffd700" opacity="0.9"/>
        <ellipse cx="60" cy="40" rx="8" ry="9" fill="#ffd700" opacity="0.9"/>
        <ellipse cx="42" cy="42" rx="4" ry="6" fill="#111"/>
        <ellipse cx="62" cy="42" rx="4" ry="6" fill="#111"/>
        <circle cx="40" cy="38" r="2" fill="white" opacity="0.8"/>
        <circle cx="60" cy="38" r="2" fill="white" opacity="0.8"/>
        <circle cx="44" cy="50" r="1" fill="${dark}"/>
        <circle cx="56" cy="50" r="1" fill="${dark}"/>
        <path d="M44 58 L46 64 L48 58 L50 64 L52 58 L54 64 L56 58" fill="none" stroke="#ff4444" stroke-width="1.5" filter="url(#drF${uid})"/>
        <path d="M34 92 Q28 105 20 110" stroke="${color}" stroke-width="3.5" fill="none"/>
        <path d="M66 92 Q72 105 80 110" stroke="${color}" stroke-width="3.5" fill="none"/>
        <path d="M48 100 Q50 108 46 114 Q50 110 54 114 Q50 108 52 100" fill="${color}"/>
        </svg>`;
    },
    demon: (color) => {
        const light = lightenColor(color, 25);
        const dark = darkenColor(color, 25);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="dmG${uid}" cx="50%" cy="35%">
                <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
            </radialGradient>
            <filter id="dmF${uid}"><feGaussianBlur stdDeviation="3" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <ellipse cx="50" cy="113" rx="18" ry="5" fill="rgba(0,0,0,0.25)"/>
        <path d="M28 62 Q26 42 36 30 L50 22 L64 30 Q74 42 72 62 Q70 92 50 98 Q30 92 28 62Z" fill="url(#dmG${uid})" stroke="#222" stroke-width="1.5"/>
        <path d="M36 28 Q30 18 24 4 Q28 12 36 16Z" fill="#222"/>
        <path d="M64 28 Q70 18 76 4 Q72 12 64 16Z" fill="#222"/>
        <path d="M18 48 Q4 38 8 26 Q12 34 22 42Z" fill="${dark}" opacity="0.7"/>
        <path d="M82 48 Q96 38 92 26 Q88 34 78 42Z" fill="${dark}" opacity="0.7"/>
        <ellipse cx="40" cy="44" rx="8" ry="9" fill="#1a0000"/>
        <ellipse cx="60" cy="44" rx="8" ry="9" fill="#1a0000"/>
        <circle cx="40" cy="44" r="5" fill="#ff0033" filter="url(#dmF${uid})"/>
        <circle cx="60" cy="44" r="5" fill="#ff0033" filter="url(#dmF${uid})"/>
        <ellipse cx="40" cy="44" rx="2.5" ry="4" fill="#ffd700"/>
        <ellipse cx="60" cy="44" rx="2.5" ry="4" fill="#ffd700"/>
        <circle cx="42" cy="41" r="1.5" fill="white" opacity="0.5"/>
        <circle cx="62" cy="41" r="1.5" fill="white" opacity="0.5"/>
        <path d="M42 62 Q50 70 58 62" fill="none" stroke="#ff3366" stroke-width="2"/>
        <line x1="44" y1="64" x2="42" y2="68" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="56" y1="64" x2="58" y2="68" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="50" y1="66" x2="50" y2="70" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="38" y1="98" x2="34" y2="112" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
        <line x1="62" y1="98" x2="66" y2="112" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
        </svg>`;
    },
    ghost: (color) => {
        const light = lightenColor(color, 40);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="ghG${uid}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${light}" stop-opacity="0.9"/>
                <stop offset="100%" stop-color="${color}" stop-opacity="0.5"/>
            </linearGradient>
            <filter id="ghF${uid}"><feGaussianBlur stdDeviation="4" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <path d="M22 52 Q22 14 50 12 Q78 14 78 52 L78 92 Q72 84 66 92 Q60 84 54 92 Q48 84 42 92 Q36 84 30 92 Q24 84 22 92Z" fill="url(#ghG${uid})" filter="url(#ghF${uid})"/>
        <path d="M50 12 Q46 4 50 2 Q54 4 50 12Z" fill="${light}" opacity="0.6"/>
        <ellipse cx="30" cy="38" rx="8" ry="14" fill="rgba(255,255,255,0.12)" transform="rotate(-8,30,38)"/>
        <ellipse cx="38" cy="46" rx="10" ry="12" fill="white" opacity="0.9"/>
        <ellipse cx="62" cy="46" rx="10" ry="12" fill="white" opacity="0.9"/>
        <ellipse cx="40" cy="48" rx="5" ry="7" fill="#2a1a4e"/>
        <ellipse cx="64" cy="48" rx="5" ry="7" fill="#2a1a4e"/>
        <circle cx="42" cy="44" r="3" fill="white"/>
        <circle cx="66" cy="44" r="3" fill="white"/>
        <ellipse cx="50" cy="68" rx="7" ry="9" fill="#2a1a4e" opacity="0.5"/>
        </svg>`;
    },
    golem: (color) => {
        const light = lightenColor(color, 20);
        const dark = darkenColor(color, 20);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="goG${uid}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
            </linearGradient>
            <filter id="goF${uid}"><feGaussianBlur stdDeviation="2" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <ellipse cx="50" cy="114" rx="20" ry="5" fill="rgba(0,0,0,0.2)"/>
        <rect x="28" y="52" width="44" height="48" rx="6" fill="url(#goG${uid})" stroke="#555" stroke-width="1.5"/>
        <path d="M32 24 Q32 8 50 6 Q68 8 68 24 L70 36 Q70 48 60 48 L40 48 Q30 48 30 36Z" fill="url(#goG${uid})" stroke="#555" stroke-width="1.5"/>
        <rect x="36" y="24" width="10" height="8" rx="2" fill="#111"/>
        <rect x="54" y="24" width="10" height="8" rx="2" fill="#111"/>
        <circle cx="41" cy="28" r="4" fill="#44ddff" filter="url(#goF${uid})"/>
        <circle cx="59" cy="28" r="4" fill="#44ddff" filter="url(#goF${uid})"/>
        <circle cx="41" cy="28" r="1.5" fill="white"/>
        <circle cx="59" cy="28" r="1.5" fill="white"/>
        <circle cx="50" cy="68" r="6" fill="${dark}" opacity="0.3" stroke="#555" stroke-width="0.5"/>
        <circle cx="50" cy="68" r="3" fill="#44ddff" filter="url(#goF${uid})" opacity="0.6"/>
        <rect x="10" y="56" width="18" height="36" rx="6" fill="url(#goG${uid})" stroke="#555" stroke-width="1.5"/>
        <rect x="72" y="56" width="18" height="36" rx="6" fill="url(#goG${uid})" stroke="#555" stroke-width="1.5"/>
        <rect x="32" y="100" width="14" height="14" rx="4" fill="url(#goG${uid})" stroke="#555" stroke-width="1.5"/>
        <rect x="54" y="100" width="14" height="14" rx="4" fill="url(#goG${uid})" stroke="#555" stroke-width="1.5"/>
        </svg>`;
    },
    wizard: (color) => {
        const light = lightenColor(color, 30);
        const dark = darkenColor(color, 20);
        const uid = color.replace('#','');
        return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="wzG${uid}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
            </linearGradient>
            <filter id="wzF${uid}"><feGaussianBlur stdDeviation="3" result="g"/>
                <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
        </defs>
        <ellipse cx="50" cy="114" rx="16" ry="4" fill="rgba(0,0,0,0.2)"/>
        <path d="M28 52 L50 2 L72 52Z" fill="url(#wzG${uid})" stroke="#333" stroke-width="1"/>
        <path d="M34 52 L50 14 L66 52Z" fill="${dark}" opacity="0.3"/>
        <circle cx="50" cy="8" r="5" fill="#ffd700" filter="url(#wzF${uid})"/>
        <circle cx="50" cy="8" r="2" fill="white"/>
        <circle cx="50" cy="58" r="16" fill="#fce4d6" stroke="#d4a76a" stroke-width="0.8"/>
        <ellipse cx="44" cy="56" rx="5" ry="6" fill="white"/>
        <ellipse cx="56" cy="56" rx="5" ry="6" fill="white"/>
        <ellipse cx="45" cy="57" rx="3" ry="4" fill="#6a0dad"/>
        <ellipse cx="57" cy="57" rx="3" ry="4" fill="#6a0dad"/>
        <circle cx="46" cy="55" r="1.5" fill="white"/>
        <circle cx="58" cy="55" r="1.5" fill="white"/>
        <path d="M47 66 Q50 69 53 66" fill="none" stroke="#c4956a" stroke-width="1" stroke-linecap="round"/>
        <ellipse cx="38" cy="62" rx="4" ry="2" fill="#ffb3b3" opacity="0.4"/>
        <ellipse cx="62" cy="62" rx="4" ry="2" fill="#ffb3b3" opacity="0.4"/>
        <path d="M28 74 L50 68 L72 74 L68 114 L32 114Z" fill="url(#wzG${uid})" stroke="#333" stroke-width="0.8"/>
        <path d="M72 74 L86 56 L90 42" stroke="#8B7355" stroke-width="3" stroke-linecap="round" fill="none"/>
        <circle cx="90" cy="38" r="6" fill="${color}" filter="url(#wzF${uid})" opacity="0.8"/>
        <circle cx="90" cy="38" r="3" fill="white" opacity="0.5"/>
        </svg>`;
    },
};

const HERO_SVG = `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="heroArmor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4a7fff"/><stop offset="100%" stop-color="#2a4faa"/>
        </linearGradient>
        <linearGradient id="heroCape" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stop-color="#e63946"/><stop offset="100%" stop-color="#8b1a1a"/>
        </linearGradient>
        <linearGradient id="heroSword" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#c0d0ff"/><stop offset="100%" stop-color="#8090cc"/>
        </linearGradient>
        <linearGradient id="heroHair" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#4a5568"/><stop offset="100%" stop-color="#1a202c"/>
        </linearGradient>
        <filter id="heroGlow"><feGaussianBlur stdDeviation="2" result="g"/>
            <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
    </defs>
    <ellipse cx="50" cy="115" rx="18" ry="4" fill="rgba(0,0,0,0.2)"/>
    <path d="M36 52 Q22 70 18 95 Q16 108 22 114 L34 114 Q30 95 34 78 Q36 65 40 56Z" fill="url(#heroCape)" opacity="0.9"/>
    <path d="M64 52 Q68 70 66 95 Q65 108 60 114 L68 114 Q72 100 70 82 Q68 65 66 56Z" fill="url(#heroCape)" opacity="0.7"/>
    <path d="M34 54 L50 48 L66 54 L68 88 Q68 96 60 96 L40 96 Q32 96 32 88Z" fill="url(#heroArmor)" stroke="#1a3380" stroke-width="1"/>
    <path d="M34 56 L50 50 L66 56" fill="none" stroke="#6699ff" stroke-width="1.5" opacity="0.6"/>
    <path d="M50 50 L50 88" stroke="#1a3380" stroke-width="0.8" opacity="0.4"/>
    <rect x="34" y="82" width="32" height="5" rx="1" fill="#5a3a1a"/>
    <rect x="46" y="80" width="8" height="9" rx="2" fill="#ffd700"/>
    <circle cx="50" cy="84.5" r="1.5" fill="#cc9900"/>
    <ellipse cx="30" cy="56" rx="8" ry="5" fill="url(#heroArmor)" stroke="#1a3380" stroke-width="0.8"/>
    <ellipse cx="70" cy="56" rx="8" ry="5" fill="url(#heroArmor)" stroke="#1a3380" stroke-width="0.8"/>
    <path d="M22 58 L18 72" stroke="url(#heroArmor)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M78 58 L82 68" stroke="url(#heroArmor)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="78" r="4" fill="#fce4d6"/>
    <circle cx="84" cy="56" r="4" fill="#fce4d6"/>
    <line x1="84" y1="52" x2="84" y2="20" stroke="url(#heroSword)" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="78" y="50" width="12" height="4" rx="1" fill="#6a5030"/>
    <polygon points="84,20 80,12 84,4 88,12" fill="url(#heroSword)" stroke="#8090cc" stroke-width="0.5"/>
    <path d="M8 72 L16 68 L24 72 L24 84 Q24 92 16 96 Q8 92 8 84Z" fill="url(#heroArmor)" stroke="#1a3380" stroke-width="1"/>
    <path d="M12 76 L16 74 L20 76 L20 82 Q20 88 16 90 Q12 88 12 82Z" fill="none" stroke="#ffd700" stroke-width="1"/>
    <circle cx="16" cy="82" r="2" fill="#ffd700"/>
    <circle cx="50" cy="36" r="16" fill="#fce4d6" stroke="#d4a76a" stroke-width="0.8"/>
    <path d="M34 32 Q34 18 50 14 Q66 18 66 32" fill="url(#heroHair)"/>
    <path d="M34 32 Q28 26 30 18 Q34 24 38 28Z" fill="url(#heroHair)"/>
    <path d="M66 32 Q72 26 70 18 Q66 24 62 28Z" fill="url(#heroHair)"/>
    <path d="M42 14 Q40 6 44 8 Q42 12 44 14Z" fill="url(#heroHair)"/>
    <path d="M50 14 Q50 4 54 6 Q52 10 52 14Z" fill="url(#heroHair)"/>
    <path d="M58 14 Q60 6 56 8 Q58 12 56 14Z" fill="url(#heroHair)"/>
    <path d="M34 32 Q30 36 28 44" stroke="#2d3748" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M66 32 Q70 36 72 44" stroke="#2d3748" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="44" cy="38" rx="5" ry="6" fill="white"/>
    <ellipse cx="56" cy="38" rx="5" ry="6" fill="white"/>
    <ellipse cx="45" cy="39" rx="3.5" ry="4.5" fill="#4a9eff"/>
    <ellipse cx="57" cy="39" rx="3.5" ry="4.5" fill="#4a9eff"/>
    <ellipse cx="45" cy="40" rx="2.5" ry="3" fill="#2a5fcc"/>
    <ellipse cx="57" cy="40" rx="2.5" ry="3" fill="#2a5fcc"/>
    <circle cx="46" cy="37" r="2" fill="white"/>
    <circle cx="58" cy="37" r="2" fill="white"/>
    <circle cx="44" cy="41" r="1" fill="white" opacity="0.5"/>
    <circle cx="56" cy="41" r="1" fill="white" opacity="0.5"/>
    <path d="M39 32 L48 33" stroke="#2d3748" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M52 33 L61 32" stroke="#2d3748" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="50" y1="42" x2="49" y2="44" stroke="#d4a76a" stroke-width="0.8" stroke-linecap="round"/>
    <path d="M46 47 Q50 50 54 47" fill="none" stroke="#c4956a" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="38" cy="43" rx="4" ry="2" fill="#ffb3b3" opacity="0.3"/>
    <ellipse cx="62" cy="43" rx="4" ry="2" fill="#ffb3b3" opacity="0.3"/>
    <rect x="36" y="96" width="12" height="16" rx="3" fill="#2a2a5a"/>
    <rect x="52" y="96" width="12" height="16" rx="3" fill="#2a2a5a"/>
    <path d="M34 108 L34 114 Q34 116 36 116 L50 116 Q52 116 52 114 L52 108Z" fill="#3a2010"/>
    <path d="M48 108 L48 114 Q48 116 50 116 L64 116 Q66 116 66 114 L66 108Z" fill="#3a2010"/>
</svg>`;

const ENEMY_TEMPLATES = [
    { name: 'Green Slime', type: 'slime', color: '#4ecdc4', baseHp: 30, baseAtk: 3, gold: 5, xp: 3, minStage: 1, maxStage: 5 },
    { name: 'Blue Slime', type: 'slime', color: '#3498db', baseHp: 40, baseAtk: 4, gold: 6, xp: 4, minStage: 1, maxStage: 8 },
    { name: 'Forest Goblin', type: 'goblin', color: '#27ae60', baseHp: 50, baseAtk: 5, gold: 8, xp: 5, minStage: 3, maxStage: 10 },
    { name: 'Bone Walker', type: 'skeleton', color: '#e8e8e8', baseHp: 80, baseAtk: 8, gold: 12, xp: 8, minStage: 5, maxStage: 15 },
    { name: 'Cave Goblin', type: 'goblin', color: '#7f8c8d', baseHp: 90, baseAtk: 10, gold: 14, xp: 10, minStage: 6, maxStage: 18 },
    { name: 'Wailing Ghost', type: 'ghost', color: '#a8d8ea', baseHp: 70, baseAtk: 12, gold: 15, xp: 12, minStage: 8, maxStage: 20 },
    { name: 'Red Slime', type: 'slime', color: '#e74c3c', baseHp: 100, baseAtk: 9, gold: 13, xp: 9, minStage: 8, maxStage: 15 },
    { name: 'Dark Wizard', type: 'wizard', color: '#8e44ad', baseHp: 150, baseAtk: 20, gold: 25, xp: 18, minStage: 15, maxStage: 30 },
    { name: 'Stone Golem', type: 'golem', color: '#95a5a6', baseHp: 300, baseAtk: 15, gold: 30, xp: 20, minStage: 18, maxStage: 35 },
    { name: 'Phantom Knight', type: 'skeleton', color: '#bdc3c7', baseHp: 200, baseAtk: 22, gold: 28, xp: 22, minStage: 20, maxStage: 35 },
    { name: 'Shadow Demon', type: 'demon', color: '#5b2c6f', baseHp: 400, baseAtk: 35, gold: 50, xp: 35, minStage: 30, maxStage: 50 },
    { name: 'Elder Dragon', type: 'dragon', color: '#c0392b', baseHp: 600, baseAtk: 40, gold: 65, xp: 45, minStage: 35, maxStage: 55 },
    { name: 'Archmage', type: 'wizard', color: '#2980b9', baseHp: 350, baseAtk: 45, gold: 55, xp: 40, minStage: 35, maxStage: 50 },
    { name: 'Iron Golem', type: 'golem', color: '#7f8c8d', baseHp: 800, baseAtk: 30, gold: 60, xp: 38, minStage: 38, maxStage: 55 },
    { name: 'Abyssal Demon', type: 'demon', color: '#e74c3c', baseHp: 1000, baseAtk: 60, gold: 100, xp: 60, minStage: 50, maxStage: 75 },
    { name: 'Ancient Dragon', type: 'dragon', color: '#2c3e50', baseHp: 1500, baseAtk: 70, gold: 120, xp: 75, minStage: 55, maxStage: 80 },
    { name: 'Death Knight', type: 'skeleton', color: '#1a1a2e', baseHp: 900, baseAtk: 65, gold: 110, xp: 65, minStage: 50, maxStage: 75 },
    { name: 'Spectral Lord', type: 'ghost', color: '#d5d5ff', baseHp: 700, baseAtk: 75, gold: 115, xp: 70, minStage: 55, maxStage: 75 },
    { name: 'Void Dragon', type: 'dragon', color: '#1a0033', baseHp: 3000, baseAtk: 100, gold: 200, xp: 100, minStage: 75, maxStage: 100 },
    { name: 'Demon King', type: 'demon', color: '#660000', baseHp: 5000, baseAtk: 120, gold: 250, xp: 130, minStage: 80, maxStage: 100 },
    { name: 'World Golem', type: 'golem', color: '#ffd700', baseHp: 8000, baseAtk: 80, gold: 300, xp: 150, minStage: 85, maxStage: 100 },
    { name: 'God Wizard', type: 'wizard', color: '#ffd700', baseHp: 4000, baseAtk: 130, gold: 280, xp: 140, minStage: 90, maxStage: 100 },
];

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
        const last = ENEMY_TEMPLATES[ENEMY_TEMPLATES.length - 1];
        const scaleFactor = Math.pow(1.15, stage - last.maxStage);
        return { name: last.name, type: last.type, color: last.color,
            hp: Math.floor(last.baseHp * scaleFactor * (1 + stage * 0.5)),
            atk: Math.floor(last.baseAtk * scaleFactor * (1 + stage * 0.3)),
            gold: Math.floor(last.gold * scaleFactor * (1 + stage * 0.2)),
            xp: Math.floor(last.xp * scaleFactor * (1 + stage * 0.2)) };
    }
    const template = available[Math.floor(Math.random() * available.length)];
    const scaleFactor = 1 + (stage - template.minStage) * 0.3;
    return { name: template.name, type: template.type, color: template.color,
        hp: Math.floor(template.baseHp * scaleFactor), atk: Math.floor(template.baseAtk * scaleFactor),
        gold: Math.floor(template.gold * scaleFactor), xp: Math.floor(template.xp * scaleFactor) };
}

function getBossForStage(stage) {
    const idx = Math.min(Math.floor(stage / 20), BOSS_TEMPLATES.length - 1);
    const boss = BOSS_TEMPLATES[idx];
    const baseEnemy = getEnemyForStage(stage);
    return { name: boss.name, type: boss.type, color: boss.color,
        hp: Math.floor(baseEnemy.hp * boss.hpMult), atk: Math.floor(baseEnemy.atk * boss.atkMult),
        gold: Math.floor(baseEnemy.gold * boss.goldMult), xp: Math.floor(baseEnemy.xp * boss.xpMult), isBoss: true };
}
