// ========== EXPANDED DUMMY DATA ==========
const tournamentsData = [
    {
        id: 1,
        name: "BGMI Pro League Season 5",
        game: "BGMI",
        organizer: "Squadlink Official",
        description: "The most prestigious BGMI tournament of the season. Elite squads battle it out in classic mode across multiple maps. Only the best will survive!",
        rules: "• No emulator allowed\n• Anti-cheat mandatory\n• Squad of 4 members\n• No stream sniping\n• Admin decisions are final",
        teamSize: 4,
        mode: "Squad - Classic",
        map: "Erangel + Miramar",
        prize: 50000,
        prizeDistribution: [
            { rank: "1st Place", amount: 30000 },
            { rank: "2nd Place", amount: 15000 },
            { rank: "3rd Place", amount: 5000 }
        ],
        entry: 500,
        slots: 100,
        joined: 98,
        status: "upcoming",
        startTime: Date.now() + 10 * 60 * 1000,
        isFeatured: true,
        hostName: "SL_Admin_Rohan"
    },
    {
        id: 2,
        name: "Valorant Radiant Clash",
        game: "Valorant",
        organizer: "Valorant Pro Arena",
        description: "Top Valorant teams collide in the ultimate tactical shooter showdown. Prove your coordination and mechanical skill.",
        rules: "• 5v5 Competitive format\n• Single elimination\n• No hacks or cheats\n• Discord mandatory for comms\n• Coaches not allowed in game",
        teamSize: 5,
        mode: "5v5 Competitive",
        map: "Ascent, Bind, Haven",
        prize: 25000,
        prizeDistribution: [
            { rank: "1st Place", amount: 15000 },
            { rank: "2nd Place", amount: 7000 },
            { rank: "3rd Place", amount: 3000 }
        ],
        entry: 0,
        slots: 32,
        joined: 32,
        status: "live",
        startTime: Date.now() - 10000,
        isFeatured: false,
        hostName: "SL_Admin_Priya",
        roomId: "VAL-48291",
        roomPassword: "radiant@99",
        matchStatus: "Quarter Finals Underway"
    },
    {
        id: 3,
        name: "Free Fire Survival Series",
        game: "Free Fire",
        organizer: "FireStorm Esports",
        description: "Battle Royale at its finest. 50 players, one island, survival is everything. Loot, strategize, and be the last team standing.",
        rules: "• Squad of 4\n• No pre-formed alliances allowed\n• Emulator players in separate lobby\n• Screenshot proof required for kills\n• Results submitted within 10 mins",
        teamSize: 4,
        mode: "Squad - BR",
        map: "Bermuda",
        prize: 15000,
        prizeDistribution: [
            { rank: "1st Place", amount: 8000 },
            { rank: "2nd Place", amount: 4000 },
            { rank: "3rd Place", amount: 3000 }
        ],
        entry: 100,
        slots: 50,
        joined: 20,
        status: "upcoming",
        startTime: Date.now() + 5 * 60 * 60 * 1000,
        isFeatured: false,
        hostName: "SL_Admin_Dev"
    },
    {
        id: 4,
        name: "CODM Championship Qualifiers",
        game: "Call of Duty Mobile",
        organizer: "CODM India League",
        description: "The legendary CODM championship qualifier. This was a showcase of the best mobile shooter talent in the country!",
        rules: "• 5v5 Hardpoint\n• No glitch spots\n• Packet loss screenshots required\n• Coach allowed as observer only\n• Double elimination bracket",
        teamSize: 5,
        mode: "5v5 Hardpoint",
        map: "Standoff, Raid",
        prize: 100000,
        prizeDistribution: [
            { rank: "1st Place", amount: 60000 },
            { rank: "2nd Place", amount: 25000 },
            { rank: "3rd Place", amount: 15000 }
        ],
        entry: 1000,
        slots: 64,
        joined: 64,
        status: "completed",
        startTime: Date.now() - 50 * 60 * 60 * 1000,
        isFeatured: false,
        hostName: "SL_Admin_Karan",
        winner: "TeamPhoenix",
        bracket: {
            quarterfinals: [
                { team1: "TeamPhoenix", team2: "NightOwls", winner: "TeamPhoenix" },
                { team1: "ShadowGang", team2: "StormRiders", winner: "ShadowGang" },
                { team1: "BladeX", team2: "CyberWolves", winner: "BladeX" },
                { team1: "IceStrike", team2: "RedFang", winner: "IceStrike" }
            ],
            semifinals: [
                { team1: "TeamPhoenix", team2: "ShadowGang", winner: "TeamPhoenix" },
                { team1: "BladeX", team2: "IceStrike", winner: "BladeX" }
            ],
            final: { team1: "TeamPhoenix", team2: "BladeX", winner: "TeamPhoenix" }
        }
    },
    {
        id: 5,
        name: "BGMI Weekend Showdown",
        game: "BGMI",
        organizer: "Weekend Warriors Club",
        description: "A chill but competitive weekend BGMI event. All skill levels welcome. Just bring your A-game and have fun!",
        rules: "• Open to all ranks\n• Squad of 4\n• Classic mode only\n• No emulators\n• Friendly sportsmanship enforced",
        teamSize: 4,
        mode: "Squad - Classic",
        map: "Sanhok",
        prize: 10000,
        prizeDistribution: [
            { rank: "1st Place", amount: 6000 },
            { rank: "2nd Place", amount: 3000 },
            { rank: "3rd Place", amount: 1000 }
        ],
        entry: 0,
        slots: 100,
        joined: 45,
        status: "upcoming",
        startTime: Date.now() + 24 * 60 * 60 * 1000,
        isFeatured: false,
        hostName: "SL_Admin_Mia"
    },
    {
        id: 6,
        name: "Valorant Swiftplay Tournament",
        game: "Valorant",
        organizer: "Swift Esports League",
        description: "Fast-paced Valorant swiftplay format — no rounds wasted, pure action from minute one. Show your instincts!",
        rules: "• Swiftplay format\n• Best of 3 maps\n• No pause requests after warmup\n• DM result to admin immediately\n• Sportsmanship required",
        teamSize: 5,
        mode: "5v5 Swiftplay",
        map: "Split, Lotus",
        prize: 5000,
        prizeDistribution: [
            { rank: "1st Place", amount: 3000 },
            { rank: "2nd Place", amount: 1500 },
            { rank: "3rd Place", amount: 500 }
        ],
        entry: 0,
        slots: 16,
        joined: 14,
        status: "live",
        startTime: Date.now() - 60 * 60 * 1000,
        isFeatured: false,
        hostName: "SL_Admin_Zara",
        roomId: "SWIFT-77302",
        roomPassword: "swift!422",
        matchStatus: "Semi Finals in Progress"
    },
    {
        id: 7,
        name: "CODM Sniper Only",
        game: "Call of Duty Mobile",
        organizer: "Sniper Brotherhood",
        description: "Pure sniper showdown — only sniper rifles allowed. Patience, precision, and patience again. A niche event for true marksmen.",
        rules: "• Snipers ONLY (no pistol sidearm)\n• 5v5 Team Deathmatch\n• Screenshot proof for weapon class\n• Default loadout skins only\n• 3 maps series",
        teamSize: 5,
        mode: "5v5 Sniper TDM",
        map: "Crossfire",
        prize: 2000,
        prizeDistribution: [
            { rank: "1st Place", amount: 1200 },
            { rank: "2nd Place", amount: 500 },
            { rank: "3rd Place", amount: 300 }
        ],
        entry: 50,
        slots: 20,
        joined: 20,
        status: "completed",
        startTime: Date.now() - 100 * 60 * 60 * 1000,
        isFeatured: false,
        hostName: "SL_Admin_Yash",
        winner: "ShadowSnipe",
        bracket: {
            quarterfinals: [
                { team1: "ShadowSnipe", team2: "OneShot", winner: "ShadowSnipe" },
                { team1: "Ghost_422", team2: "NightVision", winner: "Ghost_422" },
                { team1: "Crosshair_X", team2: "SilentKill", winner: "Crosshair_X" },
                { team1: "PrecisionCrew", team2: "TargetDown", winner: "PrecisionCrew" }
            ],
            semifinals: [
                { team1: "ShadowSnipe", team2: "Ghost_422", winner: "ShadowSnipe" },
                { team1: "Crosshair_X", team2: "PrecisionCrew", winner: "Crosshair_X" }
            ],
            final: { team1: "ShadowSnipe", team2: "Crosshair_X", winner: "ShadowSnipe" }
        }
    },
    {
        id: 8,
        name: "Free Fire Rush Hour",
        game: "Free Fire",
        organizer: "Inferno Cup Series",
        description: "Limited slots, max chaos. Rush Hour is the fastest-paced Free Fire tourney on the platform — 6 matches, full aggression.",
        rules: "• Squad of 4\n• Rush and aggressive play encouraged\n• Camp penalty: 50 point deduction\n• No cheats/mods\n• Results auto-verified via screenshot",
        teamSize: 4,
        mode: "Squad - Rush BR",
        map: "Kalahari",
        prize: 8000,
        prizeDistribution: [
            { rank: "1st Place", amount: 5000 },
            { rank: "2nd Place", amount: 2000 },
            { rank: "3rd Place", amount: 1000 }
        ],
        entry: 200,
        slots: 40,
        joined: 15,
        status: "upcoming",
        startTime: Date.now() + 48 * 60 * 60 * 1000,
        isFeatured: false,
        hostName: "SL_Admin_Neel"
    }
];

// ========== USER TOURNAMENT HISTORY ==========
const userHistory = [
    {
        id: 101,
        name: "BGMI Pro League Season 4",
        game: "BGMI",
        placement: 1,
        earnings: 30000,
        result: "won",
        date: "2026-03-10"
    },
    {
        id: 102,
        name: "Valorant Iron Cup",
        game: "Valorant",
        placement: 3,
        earnings: 3000,
        result: "top3",
        date: "2026-03-05"
    },
    {
        id: 103,
        name: "CODM Elimination Round",
        game: "Call of Duty Mobile",
        placement: 12,
        earnings: 0,
        result: "lost",
        date: "2026-02-20"
    },
    {
        id: 104,
        name: "Free Fire Blitz Cup",
        game: "Free Fire",
        placement: 2,
        earnings: 2000,
        result: "top3",
        date: "2026-02-14"
    }
];

// Track join state
const userJoinedTournaments = new Set();

// ========== DOM ELEMENTS ==========
const featuredContainer = document.getElementById('featured-container');
const tourneyGrid = document.getElementById('tourney-grid');
const searchInput = document.getElementById('search-input');
const gameFilter = document.getElementById('game-filter');
const statusFilter = document.getElementById('status-filter');
const entryFilter = document.getElementById('entry-filter');
const tabBtns = document.querySelectorAll('.tab-btn');

let currentTab = 'all';
let countdownIntervals = [];
let modalCountdownInterval = null;

// ========== ICONS ==========
const icons = {
    'BGMI': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round">
                <path d="M10.5 15.5 C11 16.5 11.2 17.5 11.2 19 C11.2 20 10 21 10 22.5 C10 24 14 24 14 22.5 C14 21 12.8 20 12.8 19 C12.8 17.5 13 16.5 13.5 15.5 A 6.5 6.5 0 0 0 18.5 9.5 L 20.5 9 L 18.5 8.5 A 6.5 6.5 0 0 0 13.5 2.7 L 13.5 1.5 Q 12 0.2 10.5 1.5 L 10.5 2.7 A 6.5 6.5 0 0 0 5.5 8.5 L 3.5 9 L 5.5 9.5 A 6.5 6.5 0 0 0 10.5 15.5 Z" />
                <circle cx="12" cy="9" r="5.2" fill="currentColor" fill-opacity="0.2" />
                <ellipse cx="12" cy="22" rx="0.6" ry="1.2" />
                <path d="M11 2 H13" stroke-linecap="round" />
            </svg>`,
    'Free Fire': `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="0.5" stroke-linejoin="round">
                    <g transform="translate(12, 12) scale(0.85) skewX(-20) translate(-12, -12)">
                        <path d="M 8 2 L 2 2 L 2 8 L 5 8 L 5 14 L 7 14 L 7 19 L 8 19 Z" />
                        <path d="M 9 20 L 13 20 L 13 14 L 20 14 L 20 10 L 15 10 Q 13 10 13 8 L 13 6 L 22 6 L 22 2 L 9 2 Z" />
                    </g>
                </svg>`,
    'Call of Duty Mobile': `<svg viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="2,7 7,4 7,20 2,17" />
                                <polygon points="8.5,5 12,7 15.5,5 15.5,15 12,17 8.5,15" />
                                <polygon points="17,4 22,7 22,17 17,20" />
                            </svg>`,
    'Valorant': `<svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.792 2.152a.252.252 0 0 0-.098.083c-3.384 4.23-6.769 8.46-10.15 12.69-.107.093-.025.288.119.265 2.439.003 4.877 0 7.316.001a.66.66 0 0 0 .552-.25c.774-.967 1.55-1.934 2.324-2.903a.72.72 0 0 0 .144-.49c-.002-3.077 0-6.153-.003-9.23.016-.11-.1-.206-.204-.167zM.077 2.166c-.077.038-.074.132-.076.205.002 3.074.001 6.15.001 9.225a.679.679 0 0 0 .158.463l7.64 9.55c.12.152.308.25.505.247 2.455 0 4.91.003 7.365 0 .142.02.222-.174.116-.265C10.661 15.176 5.526 8.766.4 2.35c-.08-.094-.174-.272-.322-.184z"/>
                </svg>`
};

// ========== UTILITIES ==========
function formatTime(ms) {
    if (ms <= 0) return "00:00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function formatMinutes(ms) {
    if (ms <= 0) return null;
    const minutes = Math.floor(ms / 60000);
    if (minutes < 60) return `${minutes} min${minutes !== 1 ? 's' : ''}`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hr${hours !== 1 ? 's' : ''}`;
}

function getStatusBadge(status) {
    if (status === 'live') return `<span class="status-badge status-live"><span class="live-dot"></span> LIVE</span>`;
    if (status === 'upcoming') return `<span class="status-badge status-upcoming"><svg class="status-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg> UPCOMING</span>`;
    return `<span class="status-badge status-completed"><svg class="status-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9 12l2 2 4-4"></path></svg> COMPLETED</span>`;
}

// ========== ACTION BUTTON HELPERS ==========
function getContactHostButtonHtml(tourney, isFeatured = false) {
    const extraCls = isFeatured ? ' feat-contact-btn' : '';
    return `
        <button type="button" class="contact-host-btn${extraCls}" onclick="event.stopPropagation(); openContactModal(${tourney.id})" title="Contact tournament host (${tourney.hostName})">
            <span class="contact-btn-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
            </span>
            <span>Contact Host</span>
        </button>
    `;
}

function getJoinButtonHtml(tourney, large = false) {
    const cls = large ? 'btn-large' : '';
    if (tourney.status === 'completed') {
        return `<button type="button" class="cta-btn primary-btn ${cls} btn-disabled" disabled>Ended</button>`;
    }
    if (userJoinedTournaments.has(tourney.id)) {
        return `<button type="button" class="cta-btn primary-btn ${cls} btn-joined" disabled>✔ Joined</button>`;
    }
    if (tourney.joined >= tourney.slots) {
        return `<button type="button" class="cta-btn primary-btn ${cls} btn-disabled" disabled>Full</button>`;
    }
    return `<button type="button" class="cta-btn primary-btn ${cls}" onclick="openModal(${tourney.id})">Join Now</button>`;
}

function startCountdown(elementId, targetTime) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const update = () => {
        const remaining = targetTime - Date.now();
        if (remaining <= 0) {
            el.innerHTML = "Starting soon...";
        } else {
            el.innerHTML = "Starts in: " + formatTime(remaining);
        }
    };
    update();
    const interval = setInterval(update, 1000);
    countdownIntervals.push(interval);
}

function clearCountdowns() {
    countdownIntervals.forEach(clearInterval);
    countdownIntervals = [];
}

// ========== URGENCY HELPERS ==========
function getUrgencyInfo(tourney) {
    const slotsLeft = tourney.slots - tourney.joined;
    const fillPct = (tourney.joined / tourney.slots) * 100;
    const msLeft = tourney.startTime - Date.now();
    const minutesLeft = Math.floor(msLeft / 60000);

    let urgencyTag = '';
    let pulseGlow = false;

    if (tourney.status === 'upcoming') {
        if (slotsLeft <= 3 && slotsLeft > 0) {
            urgencyTag = `<span class="urgency-tag urgency-slots"><svg class="urgency-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg> Only ${slotsLeft} slot${slotsLeft > 1 ? 's' : ''} left!</span>`;
            pulseGlow = true;
        } else if (minutesLeft > 0 && minutesLeft <= 30) {
            urgencyTag = `<span class="urgency-tag urgency-time"><svg class="filter-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg> Starting in ${minutesLeft} min${minutesLeft > 1 ? 's' : ''}!</span>`;
            pulseGlow = minutesLeft <= 10;
        }
    }
    return { urgencyTag, pulseGlow, fillPct };
}

// ========== FEATURED RENDER ==========
function renderFeatured(tourney) {
    if (!tourney) { featuredContainer.innerHTML = ''; return; }
    const { urgencyTag, pulseGlow, fillPct } = getUrgencyInfo(tourney);
    let timerHtml = '';
    if (tourney.status === 'upcoming') {
        timerHtml = `<div class="timer-container" id="timer-feat"></div>`;
    }
    featuredContainer.innerHTML = `
        <div class="featured-card${pulseGlow ? ' pulse-glow' : ''}" onclick="openModal(${tourney.id})" >
            <div class="feat-info">
                <span class="feat-game">${tourney.game}</span>
                <h2 class="feat-title">${tourney.name}</h2>
                ${urgencyTag}
                <div class="feat-details">
                    <div class="detail-item">
                        <span class="detail-label">Prize Pool</span>
                        <span class="detail-value" style="color: var(--color-secondary);">₹${tourney.prize.toLocaleString()}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Entry Fee</span>
                        <span class="detail-value">${tourney.entry === 0 ? 'Free' : '₹' + tourney.entry}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Team Size</span>
                        <span class="detail-value">${tourney.teamSize}v${tourney.teamSize}</span>
                    </div>
                </div>
            </div>
            <div class="feat-action">
                <div class="progress-container">
                    <div class="progress-header">
                        <span>Slots Filled</span>
                        <span><span id="feat-joined">${tourney.joined}</span>/${tourney.slots}</span>
                    </div>
                    <div class="progress-track">
                        <div class="progress-fill${fillPct >= 90 ? ' progress-danger' : ''}" id="feat-fill" style="width: ${fillPct}%"></div>
                    </div>
                </div>
                ${timerHtml}
                <div id="feat-btn-wrapper" style="width: 100%;">
                    <div class="feat-actions-row">
                        ${getJoinButtonHtml(tourney, true)}
                        ${getContactHostButtonHtml(tourney, true)}
                    </div>
                </div>
            </div>
        </div>
    `;
    if (tourney.status === 'upcoming') startCountdown('timer-feat', tourney.startTime);
}

// ========== GRID RENDER ==========
function renderGrid(tournaments) {
    tourneyGrid.innerHTML = '';
    if (tournaments.length === 0) {
        tourneyGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="48" height="48" stroke-width="1.5">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M16 16s-1.5-2-4-2-4 2-4 2"></path>
                        <line x1="9" y1="9" x2="9.01" y2="9"></line>
                        <line x1="15" y1="9" x2="15.01" y2="9"></line>
                    </svg>
                </div>
                <div class="no-results-text">No tournaments available</div>
                <div class="no-results-subtext">Try adjusting your filters or check back later for new events.</div>
            </div>`;
        return;
    }
    tournaments.forEach(t => {
        const { urgencyTag, pulseGlow, fillPct } = getUrgencyInfo(t);
        const card = document.createElement('div');
        card.className = `tourney-card${pulseGlow ? ' pulse-glow' : ''}`;
        

        let extraBottom = '';
        if (t.status === 'completed' && t.bracket) {
            extraBottom = `<button type="button" class="mini-bracket-btn" onclick="event.stopPropagation(); openBracket(${t.id})"><svg class="action-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10M5 4h14v4a7 7 0 0 1-14 0V4z"></path></svg> View Bracket</button>`;
        }
        if (t.status === 'live') {
            extraBottom = `<div class="room-teaser">LIVE — <button type="button" class="room-teaser-link" onclick="event.stopPropagation(); openModal(${t.id})">View Room Info</button></div>`;
        }

        card.innerHTML = `
            <div class="card-header">
                <div class="game-icon">${icons[t.game] || ''}</div>
                ${getStatusBadge(t.status)}
            </div>
            <h3 class="card-title">${t.name}</h3>
            <p class="card-game">${t.game} • ${t.teamSize}v${t.teamSize} • ${t.mode}</p>
            ${urgencyTag}
            <div class="card-details">
                <div class="card-detail-item">
                    <span class="cd-label">Prize Pool</span>
                    <span class="cd-value">₹${t.prize.toLocaleString()}</span>
                </div>
                <div class="card-detail-item">
                    <span class="cd-label">Entry Fee</span>
                    <span class="cd-value" style="color: var(--text-primary);">${t.entry === 0 ? 'Free' : '₹' + t.entry}</span>
                </div>
            </div>
            <div class="progress-container">
                <div class="progress-header">
                    <span>Slots</span>
                    <span><span id="grid-joined-${t.id}">${t.joined}</span>/${t.slots}</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill${fillPct >= 90 ? ' progress-danger' : ''}" id="grid-fill-${t.id}" style="width: ${fillPct}%"></div>
                </div>
            </div>
            <div class="card-footer">
                <div class="card-timer" id="timer-grid-${t.id}">
                    ${t.status === 'live' ? 'Match is LIVE!' : (t.status === 'completed' ? 'Match Ended' : '')}
                </div>
                ${extraBottom}
                <div id="grid-btn-wrapper-${t.id}">
                    <div class="card-actions-row">
                        ${getJoinButtonHtml(t)}
                        ${getContactHostButtonHtml(t, false)}
                    </div>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openModal(t.id));
        tourneyGrid.appendChild(card);
        if (t.status === 'upcoming') startCountdown(`timer-grid-${t.id}`, t.startTime);
    });
}

// ========== HISTORY SECTION ==========
function renderHistory() {
    const section = document.getElementById('history-section');
    if (!section) return;

    const badgeMap = {
        won: { label: 'Winner', cls: 'badge-won' },
        top3: { label: 'Top 3', cls: 'badge-top3' },
        lost: { label: 'Eliminated', cls: 'badge-lost' }
    };

    const rows = userHistory.map(h => {
        const badge = badgeMap[h.result] || { label: h.result, cls: '' };
        return `
        <div class="history-row">
            <div class="history-cell history-name">
                <span>${icons[h.game] ? `<span class="history-icon">${icons[h.game]}</span>` : ''}</span>
                <div>
                    <div class="history-tourney-name">${h.name}</div>
                    <div class="history-game">${h.game}</div>
                </div>
            </div>
            <div class="history-cell history-placement">#${h.placement}</div>
            <div class="history-cell history-earnings">${h.earnings > 0 ? '₹' + h.earnings.toLocaleString() : '—'}</div>
            <div class="history-cell"><span class="result-badge ${badge.cls}">${badge.label}</span></div>
            <div class="history-cell history-date">${h.date}</div>
        </div>
        `;
    }).join('');

    section.innerHTML = `
        <div class="history-header-bar">
            <h2 class="history-title">📋 My Tournament History</h2>
        </div>
        <div class="history-table">
            <div class="history-row history-row-header">
                <div class="history-cell">Tournament</div>
                <div class="history-cell">Place</div>
                <div class="history-cell">Earnings</div>
                <div class="history-cell">Result</div>
                <div class="history-cell">Date</div>
            </div>
            ${rows}
        </div>
    `;
}

// ========== MODAL LOGIC ==========
function escapeTourneyHtml(str) {
    if (!str && str !== 0) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function parseRuleItems(rulesText) {
    if (!rulesText) return [];
    return String(rulesText)
        .split(/\r?\n/)
        .map(line => line.replace(/^[\s•\-*\p{Extended_Pictographic}\uFE0F\u200D]+/gu, '').trim())
        .filter(Boolean);
}

let _lastFocusedBeforeTourneyModal = null;

window.openModal = function (id) {
    const t = tournamentsData.find(x => x.id === id);
    if (!t) return;

    const modal = document.getElementById('tourney-modal');
    const header = document.getElementById('td-modal-header');
    const body = document.getElementById('modal-body');
    if (!modal || !header || !body) return;

    if (!modal.classList.contains('active') && document.activeElement instanceof HTMLElement) {
        _lastFocusedBeforeTourneyModal = document.activeElement;
    }

    // A. Fixed Modal Header
    header.innerHTML = `
        <div class="td-header-top">
            <div class="td-game-pill">
                ${icons[t.game] ? `<span class="td-game-icon" aria-hidden="true">${icons[t.game]}</span>` : ''}
                <span class="td-game-name">${escapeTourneyHtml(t.game)}</span>
            </div>
            <div class="td-header-right">
                <div class="td-status-wrap">${getStatusBadge(t.status)}</div>
                <button type="button" class="td-close-btn" id="td-close-btn" onclick="closeModal()" aria-label="Close tournament details">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>
        <h2 class="td-title" id="td-tourney-title" tabindex="-1">${escapeTourneyHtml(t.name)}</h2>
        <p class="td-organizer">
            <span class="td-organizer-part">Organized by <strong>${escapeTourneyHtml(t.organizer)}</strong></span>
        </p>
    `;

    // B. Overview Helpers
    let countdownHtml = '';
    if (t.status === 'upcoming') {
        countdownHtml = `
            <div class="td-countdown" id="modal-countdown">
                <span class="td-countdown-label-wrap">
                    <svg class="td-inline-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span id="modal-countdown-label">Starts in</span>
                </span>
                <span class="td-countdown-val" id="modal-countdown-val">Loading...</span>
            </div>
        `;
    }

    let roomHtml = '';
    if (t.status === 'live' && t.roomId) {
        roomHtml = `
        <div class="room-card">
            <div class="room-card-title">LIVE ROOM DETAILS</div>
            <div class="room-fields">
                <div class="room-field">
                    <span class="room-label">Room ID</span>
                    <span class="room-val" id="room-id-val">${escapeTourneyHtml(t.roomId)}</span>
                    <button class="copy-btn" onclick="copyText('${escapeTourneyHtml(t.roomId)}', 'room-id-val')">Copy</button>
                </div>
                <div class="room-field">
                    <span class="room-label">Password</span>
                    <span class="room-val" id="room-pwd-val">${escapeTourneyHtml(t.roomPassword)}</span>
                    <button class="copy-btn" onclick="copyText('${escapeTourneyHtml(t.roomPassword)}', 'room-pwd-val')">Copy</button>
                </div>
                <div class="room-field">
                    <span class="room-label">Host</span>
                    <span class="room-val">${escapeTourneyHtml(t.hostName)}</span>
                </div>
                <div class="room-field">
                    <span class="room-label">Status</span>
                    <span class="room-val" style="color:var(--color-error);">${escapeTourneyHtml(t.matchStatus)}</span>
                </div>
            </div>
        </div>`;
    }

    const slotsLeft = Math.max(0, t.slots - t.joined);
    const scheduleLabel = t.startTime
        ? new Date(t.startTime).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
        : 'To be announced';
    const overviewHtml = `
        <section class="td-section td-overview-section" aria-label="Tournament Overview">
            <div class="td-section-head">
                <h3 class="td-section-title">Tournament Overview</h3>
            </div>
            ${countdownHtml}
            ${roomHtml}
            <p class="td-desc">${escapeTourneyHtml(t.description).replace(/\n/g, '<br>')}</p>
            <div class="td-specs-grid">
                <div class="td-spec-cell">
                    <span class="td-spec-label">Team Size</span>
                    <span class="td-spec-val">${t.teamSize}v${t.teamSize}</span>
                </div>
                <div class="td-spec-cell">
                    <span class="td-spec-label">Game Mode</span>
                    <span class="td-spec-val">${escapeTourneyHtml(t.mode)}</span>
                </div>
                <div class="td-spec-cell">
                    <span class="td-spec-label">Map</span>
                    <span class="td-spec-val">${escapeTourneyHtml(t.map)}</span>
                </div>
                <div class="td-spec-cell">
                    <span class="td-spec-label">Entry Fee</span>
                    <span class="td-spec-val">${t.entry === 0 ? 'Free' : '₹' + t.entry}</span>
                </div>
                <div class="td-spec-cell">
                    <span class="td-spec-label">Available Slots</span>
                    <span class="td-spec-val ${slotsLeft <= 3 ? 'is-low' : 'is-accent'}">${slotsLeft} / ${t.slots}</span>
                </div>
                <div class="td-spec-cell">
                    <span class="td-spec-label">Schedule</span>
                    <span class="td-spec-val">${escapeTourneyHtml(scheduleLabel)}</span>
                </div>
            </div>
        </section>
    `;

    // C. Tournament Rules (Part 1: Clean Scannable Layout)
    const ruleItems = parseRuleItems(t.rules);
    const rulesListHtml = ruleItems.length
        ? `<ol class="td-rules-list${ruleItems.length === 1 ? ' is-single' : ''}">${ruleItems.map(r => `<li>${escapeTourneyHtml(r)}</li>`).join('')}</ol>`
        : `<p class="td-rules-empty">Standard Squadlink fair-play rules apply.</p>`;

    const rulesHtml = `
        <section class="td-section td-rules-section" aria-label="Tournament Rules">
            <div class="td-section-head">
                <h3 class="td-section-title">Tournament Rules</h3>
                <span class="td-section-meta">${ruleItems.length} rule${ruleItems.length === 1 ? '' : 's'}</span>
            </div>
            ${rulesListHtml}
        </section>
    `;

    // D. Prize Distribution (Part 2: Prominent Total Pool + Aligned Placement Ledger)
    const prizeList = Array.isArray(t.prizeDistribution) ? t.prizeDistribution : [];
    const prizeRowsHtml = prizeList.length
        ? `<div class="td-prize-list">${prizeList.map((p, idx) => `
            <div class="td-prize-row ${idx === 0 ? 'is-first' : ''}">
                <span class="td-prize-pos">#${idx + 1}</span>
                <span class="td-prize-rank">${escapeTourneyHtml(p.rank)}</span>
                <span class="td-prize-amount">₹${Number(p.amount || 0).toLocaleString()}</span>
            </div>
        `).join('')}</div>`
        : `<p class="td-prize-empty">Prize breakdown will be announced by the organizer.</p>`;

    const prizeHtml = `
        <section class="td-section td-prize-section" aria-label="Prize Distribution">
            <div class="td-section-head">
                <h3 class="td-section-title">Prize Distribution</h3>
            </div>
            <div class="td-prize-board">
                <div class="td-prize-pool-bar">
                    <div class="td-total-pool-copy">
                        <span class="td-total-pool-label">Total Prize Pool</span>
                        <span class="td-total-pool-sub">${prizeList.length ? `${prizeList.length} paid placement${prizeList.length === 1 ? '' : 's'}` : 'Guaranteed tournament pool'}</span>
                    </div>
                    <span class="td-total-pool-val">₹${Number(t.prize || 0).toLocaleString()}</span>
                </div>
                ${prizeRowsHtml}
            </div>
        </section>
    `;

    // E. Registration and Support (Phase 2 Structured Selection & Confirmation)
    const soloTabIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
    const teamTabIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`;
    const shareIcon = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;
    const joinedCheckIcon = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9 12l2 2 4-4"></path></svg>`;
    const entryFeeLabel = t.entry === 0 ? 'Free' : `₹${t.entry.toLocaleString()}`;
    const entryConfirmLabel = t.entry === 0 ? 'Free entry' : `₹${t.entry.toLocaleString()} entry`;

    let joinHtml = '';
    if (t.status !== 'completed') {
        if (userJoinedTournaments.has(t.id)) {
            joinHtml = `
            <div class="td-reg-block">
                <div class="join-success-msg">
                    ${joinedCheckIcon}
                    <div class="td-reg-closed-copy">
                        <span class="td-reg-closed-title">Registration Confirmed</span>
                        <span class="td-reg-closed-sub">You are registered for this tournament (${escapeTourneyHtml(t.mode)}).</span>
                    </div>
                </div>
            </div>`;
        } else if (t.joined >= t.slots) {
            joinHtml = `
            <div class="td-reg-block">
                <div class="td-reg-closed">
                    <div class="td-reg-closed-copy">
                        <span class="td-reg-closed-title">Registration Closed</span>
                        <span class="td-reg-closed-sub">All ${t.slots} tournament slots are currently filled.</span>
                    </div>
                    <button type="button" class="cta-btn primary-btn btn-disabled" disabled>Tournament Full</button>
                </div>
            </div>`;
        } else {
            joinHtml = `
            <div class="td-reg-block join-system">
                <div class="td-reg-selector join-tabs" role="group" aria-label="Registration Method">
                    <button type="button" class="td-reg-option join-tab-btn active" id="solo-tab" aria-pressed="true" onclick="switchJoinTab('solo')">
                        <span class="td-reg-option-icon">${soloTabIcon}</span>
                        <span class="td-reg-option-text">
                            <span class="td-reg-option-title">Join Solo</span>
                            <span class="td-reg-option-sub">Individual player entry</span>
                        </span>
                        <span class="td-reg-radio" aria-hidden="true"></span>
                    </button>
                    <button type="button" class="td-reg-option join-tab-btn" id="team-tab" aria-pressed="false" onclick="switchJoinTab('team')">
                        <span class="td-reg-option-icon">${teamTabIcon}</span>
                        <span class="td-reg-option-text">
                            <span class="td-reg-option-title">Join as Team</span>
                            <span class="td-reg-option-sub">${t.teamSize}v${t.teamSize} squad roster</span>
                        </span>
                        <span class="td-reg-radio" aria-hidden="true"></span>
                    </button>
                </div>

                <div class="td-reg-workspace">
                    <div id="solo-panel" class="join-panel">
                        <div class="td-reg-summary-grid">
                            <div class="td-reg-summary-item">
                                <span class="td-reg-summary-label">Entry Mode</span>
                                <span class="td-reg-summary-val">Individual · ${escapeTourneyHtml(t.mode)}</span>
                            </div>
                            <div class="td-reg-summary-item">
                                <span class="td-reg-summary-label">Entry Fee</span>
                                <span class="td-reg-summary-val is-gold">${entryFeeLabel}</span>
                            </div>
                            <div class="td-reg-summary-item">
                                <span class="td-reg-summary-label">Availability</span>
                                <span class="td-reg-summary-val">${slotsLeft} of ${t.slots} slots left</span>
                            </div>
                        </div>
                        <div class="td-confirm-bar">
                            <div class="td-confirm-meta">
                                <span class="td-confirm-method-label">Selected Registration</span>
                                <span class="td-confirm-method-val">Solo Player · ${entryConfirmLabel}</span>
                            </div>
                            <button type="button" class="cta-btn primary-btn td-confirm-btn" onclick="confirmJoin(${t.id})">Confirm Solo Join</button>
                        </div>
                    </div>

                    <div id="team-panel" class="join-panel" style="display:none;">
                        <div class="td-team-field">
                            <label for="team-name-input" class="td-field-label">
                                <span>Team Name <span class="td-req" aria-hidden="true">*</span></span>
                                <span class="td-field-hint">${t.teamSize}v${t.teamSize} · ${slotsLeft} slot${slotsLeft === 1 ? '' : 's'} open</span>
                            </label>
                            <input type="text" class="team-name-input" id="team-name-input" aria-label="Team name" aria-describedby="td-team-error" placeholder="Enter your team name..." />
                            <span class="td-field-error" id="td-team-error" role="alert"></span>
                        </div>

                        <div class="invite-section">
                            <div class="td-invite-header">
                                <div class="td-invite-copy">
                                    <span class="td-invite-title">Squad Invite Link</span>
                                    <span class="td-invite-desc">Optional code for your roster teammates.</span>
                                </div>
                                <button type="button" class="invite-gen-btn" id="gen-invite-btn" onclick="generateInviteCode(${t.id})">Generate Invite Code</button>
                            </div>
                            <div class="invite-code-display" id="invite-code-display" style="display:none;">
                                <span class="invite-label">Invite Code:</span>
                                <span class="invite-code" id="invite-code-val">—</span>
                                <button type="button" class="copy-btn" onclick="copyInviteCode()">Copy Link</button>
                            </div>
                        </div>

                        <div class="td-confirm-bar">
                            <div class="td-confirm-meta">
                                <span class="td-confirm-method-label">Selected Registration</span>
                                <span class="td-confirm-method-val" id="td-team-confirm-summary" data-base="Team (${t.teamSize}v${t.teamSize}) · ${entryConfirmLabel}">Team (${t.teamSize}v${t.teamSize}) · ${entryConfirmLabel}</span>
                            </div>
                            <button type="button" class="cta-btn primary-btn td-confirm-btn" onclick="joinAsTeam(${t.id})">Confirm Team Join</button>
                        </div>
                    </div>
                </div>
            </div>`;
        }
    } else {
        joinHtml = `
        <div class="td-reg-block">
            <div class="td-reg-closed">
                <div class="td-reg-closed-copy">
                    <span class="td-reg-closed-title">Tournament Completed</span>
                    <span class="td-reg-closed-sub">Registration for this event has closed.</span>
                </div>
                <button type="button" class="cta-btn primary-btn btn-disabled" disabled>Tournament Ended</button>
            </div>
        </div>`;
    }

    const shareHtml = `<button type="button" class="share-btn" id="tourney-share-btn" onclick="shareTournament(${t.id})">${shareIcon}<span>Share Tournament</span></button>`;

    const actionHtml = `
        <section class="td-section td-action-section" aria-label="Tournament Registration">
            <div class="td-section-head">
                <h3 class="td-section-title">Registration</h3>
                ${shareHtml}
            </div>
            ${joinHtml}
        </section>
        <section class="td-section td-support-section" aria-label="Organizer and Support">
            <div class="td-section-head">
                <h3 class="td-section-title">Organizer &amp; Support</h3>
            </div>
            <div class="modal-help-section">
                <div class="td-support-grid">
                    <div class="td-support-cell">
                        <span class="td-support-label">Tournament Organizer</span>
                        <span class="td-support-val">${escapeTourneyHtml(t.organizer)}</span>
                    </div>
                    <div class="td-support-cell">
                        <span class="td-support-label">Assigned Host</span>
                        <span class="td-support-val is-host">${escapeTourneyHtml(t.hostName)}</span>
                    </div>
                </div>
                <div class="td-support-footer">
                    <p class="td-support-note">Questions about rules, match timings, or disputes? Contact the assigned host.</p>
                    <button type="button" class="modal-contact-admin-btn" onclick="openContactModal(${t.id})">
                        <span class="contact-btn-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                            </svg>
                        </span>
                        <span>Contact Tournament Admin</span>
                    </button>
                </div>
            </div>
        </section>
    `;

    body.innerHTML = overviewHtml + rulesHtml + prizeHtml + actionHtml;
    body.scrollTop = 0;

    const teamNameField = document.getElementById('team-name-input');
    if (teamNameField) {
        teamNameField.addEventListener('input', () => {
            teamNameField.classList.remove('is-invalid');
            const errEl = document.getElementById('td-team-error');
            if (errEl) {
                errEl.textContent = '';
                errEl.classList.remove('is-visible');
            }
            const summaryEl = document.getElementById('td-team-confirm-summary');
            if (summaryEl) {
                const typed = teamNameField.value.trim();
                const base = summaryEl.dataset.base || '';
                summaryEl.textContent = typed ? `${typed} · ${base}` : base;
            }
        });
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
        const titleEl = document.getElementById('td-tourney-title');
        const closeBtn = document.getElementById('td-close-btn');
        if (titleEl) {
            titleEl.focus({ preventScroll: true });
        } else if (closeBtn) {
            closeBtn.focus({ preventScroll: true });
        }
    });

    // Start modal countdown
    if (t.status === 'upcoming') {
        if (modalCountdownInterval) clearInterval(modalCountdownInterval);
        const cdBox = document.getElementById('modal-countdown');
        const cdLabel = document.getElementById('modal-countdown-label');
        const cdVal = document.getElementById('modal-countdown-val');
        const update = () => {
            const rem = t.startTime - Date.now();
            if (!cdVal) return;
            if (rem <= 0) {
                if (cdLabel) cdLabel.textContent = 'Status';
                cdVal.textContent = 'Starting soon';
                cdBox?.classList.add('is-starting');
            } else {
                if (cdLabel) cdLabel.textContent = 'Starts in';
                cdVal.textContent = formatTime(rem);
                cdBox?.classList.remove('is-starting');
            }
        };
        update();
        modalCountdownInterval = setInterval(update, 1000);
    }
};

window.closeModal = function () {
    const modal = document.getElementById('tourney-modal');
    if (!modal || !modal.classList.contains('active')) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');

    const contactModal = document.getElementById('contact-modal');
    const bracketModal = document.getElementById('bracket-modal');
    const otherOpen = (contactModal && contactModal.classList.contains('active')) ||
                      (bracketModal && bracketModal.classList.contains('active'));
    if (!otherOpen) {
        document.body.style.overflow = '';
    }
    if (modalCountdownInterval) { clearInterval(modalCountdownInterval); modalCountdownInterval = null; }

    const toRestore = _lastFocusedBeforeTourneyModal;
    _lastFocusedBeforeTourneyModal = null;
    if (!otherOpen && toRestore && document.contains(toRestore) && typeof toRestore.focus === 'function') {
        requestAnimationFrame(() => toRestore.focus({ preventScroll: true }));
    }
};

window.switchJoinTab = function (tab) {
    const soloPanel = document.getElementById('solo-panel');
    const teamPanel = document.getElementById('team-panel');
    const soloBtn = document.getElementById('solo-tab');
    const teamBtn = document.getElementById('team-tab');
    if (!soloPanel || !teamPanel || !soloBtn || !teamBtn) return;

    if (tab === 'solo') {
        soloPanel.style.display = '';
        teamPanel.style.display = 'none';
        soloBtn.classList.add('active');
        teamBtn.classList.remove('active');
        soloBtn.setAttribute('aria-pressed', 'true');
        teamBtn.setAttribute('aria-pressed', 'false');
    } else {
        soloPanel.style.display = 'none';
        teamPanel.style.display = '';
        teamBtn.classList.add('active');
        soloBtn.classList.remove('active');
        teamBtn.setAttribute('aria-pressed', 'true');
        soloBtn.setAttribute('aria-pressed', 'false');
    }
};

window.confirmJoin = function (id) {
    const t = tournamentsData.find(x => x.id === id);
    if (!t || t.status === 'completed' || t.joined >= t.slots) return;
    t.joined++;
    userJoinedTournaments.add(id);
    filterAndRender();
    closeModal();
    showToast(`You joined "${t.name}" solo.`);
};

window.joinAsTeam = function (id) {
    const t = tournamentsData.find(x => x.id === id);
    if (!t || t.status === 'completed' || t.joined >= t.slots) return;
    const nameInput = document.getElementById('team-name-input');
    const errEl = document.getElementById('td-team-error');
    const teamName = nameInput ? nameInput.value.trim() : 'My Team';
    if (!teamName) {
        if (nameInput) {
            nameInput.classList.add('is-invalid');
            nameInput.focus();
        }
        if (errEl) {
            errEl.textContent = 'Please enter a team name before confirming.';
            errEl.classList.add('is-visible');
        }
        showToast('Please enter a team name.');
        return;
    }
    t.joined++;
    userJoinedTournaments.add(id);
    filterAndRender();
    closeModal();
    showToast(`Team "${teamName}" joined "${t.name}".`);
};

window.generateInviteCode = function (id) {
    const code = `SL-${id}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const display = document.getElementById('invite-code-display');
    const val = document.getElementById('invite-code-val');
    const btn = document.getElementById('gen-invite-btn');
    if (display) display.style.display = 'flex';
    if (val) val.textContent = code;
    if (btn) btn.textContent = 'Regenerate Code';
    window._lastInviteCode = code;
};

function copyToClipboardSafely(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('Clipboard unavailable'));
}

window.copyInviteCode = function () {
    const code = window._lastInviteCode || '';
    const link = `https://squadlink.gg/join?code=${code}`;
    copyToClipboardSafely(link).then(() => showToast('Invite link copied.')).catch(() => {
        showToast(`Link: ${link}`);
    });
};

window.copyText = function (text, elId) {
    copyToClipboardSafely(text).then(() => {
        showToast('Copied: ' + text);
        const el = document.getElementById(elId);
        if (el) { el.style.color = 'var(--color-primary)'; setTimeout(() => { el.style.color = ''; }, 1500); }
    }).catch(() => showToast('Copied: ' + text));
};

window.shareTournament = function (id) {
    const t = tournamentsData.find(x => x.id === id);
    if (!t) return;
    const url = `https://squadlink.gg/tournaments/${id}`;
    const btn = document.getElementById('tourney-share-btn');
    const markCopied = () => {
        if (!btn) return;
        const originalHtml = btn.dataset.origHtml || btn.innerHTML;
        btn.dataset.origHtml = originalHtml;
        btn.classList.add('is-copied');
        btn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9 12l2 2 4-4"></path></svg><span>Link Copied</span>`;
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
            btn.classList.remove('is-copied');
            btn.innerHTML = originalHtml;
        }, 1800);
    };
    copyToClipboardSafely(url).then(() => {
        markCopied();
        showToast(`Link copied: ${t.name}`);
    }).catch(() => {
        markCopied();
        showToast('Share: ' + url);
    });
};

// ========== BRACKET MODAL ==========
let _lastFocusedBeforeBracketModal = null;

window.openBracket = function (id) {
    const t = tournamentsData.find(x => x.id === id);
    if (!t || !t.bracket) return;
    const b = t.bracket;

    const qfHtml = b.quarterfinals.map(m => `
        <div class="bracket-match">
            <div class="bracket-team ${m.winner === m.team1 ? 'bracket-winner' : 'bracket-loser'}">${m.team1}</div>
            <div class="bracket-vs">vs</div>
            <div class="bracket-team ${m.winner === m.team2 ? 'bracket-winner' : 'bracket-loser'}">${m.team2}</div>
        </div>
    `).join('');

    const sfHtml = b.semifinals.map(m => `
        <div class="bracket-match">
            <div class="bracket-team ${m.winner === m.team1 ? 'bracket-winner' : 'bracket-loser'}">${m.team1}</div>
            <div class="bracket-vs">vs</div>
            <div class="bracket-team ${m.winner === m.team2 ? 'bracket-winner' : 'bracket-loser'}">${m.team2}</div>
        </div>
    `).join('');

    const f = b.final;

    const modal = document.getElementById('bracket-modal');
    if (modal && !modal.classList.contains('active') && document.activeElement instanceof HTMLElement) {
        _lastFocusedBeforeBracketModal = document.activeElement;
    }
    document.getElementById('bracket-modal-body').innerHTML = `
        <h2 class="bracket-title" id="bracket-modal-title">${escapeTourneyHtml(t.name)}</h2>
        <p class="bracket-subtitle">Tournament Bracket</p>
        <div class="bracket-flow">
            <div class="bracket-round">
                <div class="bracket-round-label">Quarter Finals</div>
                ${qfHtml}
            </div>
            <div class="bracket-arrow">→</div>
            <div class="bracket-round">
                <div class="bracket-round-label">Semi Finals</div>
                ${sfHtml}
            </div>
            <div class="bracket-arrow">→</div>
            <div class="bracket-round">
                <div class="bracket-round-label">Final</div>
                <div class="bracket-match">
                    <div class="bracket-team ${f.winner === f.team1 ? 'bracket-winner' : 'bracket-loser'}">${f.team1}</div>
                    <div class="bracket-vs">vs</div>
                    <div class="bracket-team ${f.winner === f.team2 ? 'bracket-winner' : 'bracket-loser'}">${f.team2}</div>
                </div>
            </div>
            <div class="bracket-arrow">→</div>
            <div class="bracket-winner-section">
                <div class="bracket-round-label">Winner</div>
                <div class="bracket-champion">${b.final.winner}</div>
            </div>
        </div>
    `;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => document.getElementById('bracket-close-btn')?.focus({ preventScroll: true }));
};

window.closeBracket = function () {
    const modal = document.getElementById('bracket-modal');
    if (!modal || !modal.classList.contains('active')) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    const tourneyOpen = document.getElementById('tourney-modal')?.classList.contains('active');
    const contactOpen = document.getElementById('contact-modal')?.classList.contains('active');
    if (!tourneyOpen && !contactOpen) {
        document.body.style.overflow = '';
    }
    const toRestore = _lastFocusedBeforeBracketModal;
    _lastFocusedBeforeBracketModal = null;
    if (toRestore && document.contains(toRestore) && typeof toRestore.focus === 'function') {
        requestAnimationFrame(() => toRestore.focus({ preventScroll: true }));
    }
};

// ========== TOAST ==========
function showToast(message) {
    const existing = document.getElementById('sl-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'sl-toast';
    toast.className = 'sl-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('sl-toast-show'));
    setTimeout(() => {
        toast.classList.remove('sl-toast-show');
        setTimeout(() => toast.remove(), 400);
    }, 2800);
}

// ========== JOIN LOGIC (OLD) ==========
window.joinTournament = function (id, event) {
    if (event) event.preventDefault();
    openModal(id);
};

// ========== FILTER LOGIC ==========
function filterAndRender() {
    clearCountdowns();
    const searchTerm = searchInput.value.toLowerCase();
    const gameVal = gameFilter.value;
    const statusVal = statusFilter.value;
    const entryVal = entryFilter.value;

    let filtered = tournamentsData.filter(t => {
        if (searchTerm && !t.name.toLowerCase().includes(searchTerm)) return false;
        if (gameVal !== 'all' && t.game !== gameVal) return false;
        if (statusVal !== 'all' && t.status !== statusVal) return false;
        if (currentTab !== 'all' && t.status !== currentTab) return false;
        if (entryVal === 'free' && t.entry > 0) return false;
        if (entryVal === 'paid' && t.entry === 0) return false;
        return true;
    });

    let featured = filtered.find(t => t.isFeatured);
    if (!featured && filtered.length > 0) {
        featured = [...filtered].sort((a, b) => b.prize - a.prize)[0];
    }

    renderFeatured(featured);
    renderGrid(filtered);
    renderHistory();
}

// ========== EVENT LISTENERS ==========
searchInput.addEventListener('input', filterAndRender);
gameFilter.addEventListener('change', filterAndRender);
statusFilter.addEventListener('change', filterAndRender);
entryFilter.addEventListener('change', filterAndRender);

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTab = btn.getAttribute('data-tab');
        filterAndRender();
    });
});

// Close modals on backdrop click
document.getElementById('tourney-modal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});
document.getElementById('bracket-modal').addEventListener('click', function (e) {
    if (e.target === this) closeBracket();
});
const contactModalOverlay = document.getElementById('contact-modal');
if (contactModalOverlay) {
    contactModalOverlay.addEventListener('click', function (e) {
        if (e.target === this) closeContactModal();
    });
}

// ESC key closes topmost active modal; Tab stays trapped inside active tournament modal
document.addEventListener('keydown', e => {
    const contactModal = document.getElementById('contact-modal');
    const bracketModal = document.getElementById('bracket-modal');
    const tourneyModal = document.getElementById('tourney-modal');
    const contactActive = contactModal && contactModal.classList.contains('active');
    const bracketActive = bracketModal && bracketModal.classList.contains('active');

    if (e.key === 'Escape') {
        if (contactActive) {
            closeContactModal();
        } else if (bracketActive) {
            closeBracket();
        } else {
            closeModal();
        }
        return;
    }

    const activeModal = contactActive ? contactModal : (bracketActive ? bracketModal : (tourneyModal && tourneyModal.classList.contains('active') ? tourneyModal : null));

    if (e.key === 'Tab' && activeModal) {
        const focusables = [...activeModal.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )].filter(el => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === first || !activeModal.contains(document.activeElement) || document.activeElement.getAttribute('tabindex') === '-1') {
                e.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last || !activeModal.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
        }
    }
});

// ========== CONTACT HOST & ADMIN SYSTEM ==========
const CONTACT_QUERIES_KEY = 'squadlink_tournament_queries';

function getStoredQueries() {
    try {
        return JSON.parse(localStorage.getItem(CONTACT_QUERIES_KEY)) || [];
    } catch {
        return [];
    }
}

function saveStoredQuery(record) {
    const queries = getStoredQueries();
    queries.push(record);
    try {
        localStorage.setItem(CONTACT_QUERIES_KEY, JSON.stringify(queries));
    } catch (e) {
        console.warn('Could not persist query to localStorage', e);
    }
}

function getCurrentPlayerProfile() {
    try {
        const user = JSON.parse(localStorage.getItem('squadlink_currentUser'));
        if (user && (user.username || user.email)) {
            return {
                name: user.username || user.name || '',
                email: user.email || '',
                isLoggedIn: true
            };
        }
    } catch (e) {}

    try {
        const profile = JSON.parse(localStorage.getItem('squadlink_playerProfile'));
        if (profile && (profile.name || profile.email)) {
            return {
                name: profile.name || '',
                email: profile.email || '',
                isLoggedIn: false
            };
        }
    } catch (e) {}

    return { name: '', email: '', isLoggedIn: false };
}

let _lastFocusedBeforeContactModal = null;

window.openContactModal = function (tourneyId) {
    const t = tournamentsData.find(x => x.id === tourneyId);
    if (!t) return;

    const modal = document.getElementById('contact-modal');
    const body = document.getElementById('contact-modal-body');
    if (!modal || !body) return;

    if (!modal.classList.contains('active') && document.activeElement instanceof HTMLElement) {
        _lastFocusedBeforeContactModal = document.activeElement;
    }

    const player = getCurrentPlayerProfile();

    // Check if tournament has verified direct channels
    let directChannelsHtml = '';
    if (t.contactChannels && Object.keys(t.contactChannels).length > 0) {
        const channels = [];
        if (t.contactChannels.discord) {
            channels.push(`<a class="direct-channel-btn" href="${t.contactChannels.discord}" target="_blank" rel="noopener noreferrer">Discord Server</a>`);
        }
        if (t.contactChannels.whatsapp) {
            channels.push(`<a class="direct-channel-btn" href="${t.contactChannels.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp Helpdesk</a>`);
        }
        if (t.contactChannels.email) {
            channels.push(`<a class="direct-channel-btn" href="mailto:${t.contactChannels.email}">Email (${t.contactChannels.email})</a>`);
        }
        if (channels.length > 0) {
            directChannelsHtml = `
                <div style="margin-bottom: 16px;">
                    <div style="font-size: 0.76rem; text-transform: uppercase; color: var(--color-primary); letter-spacing: 0.06em; margin-bottom: 6px; font-weight: 600;">Official Support Channels</div>
                    <div class="contact-direct-channels">
                        ${channels.join('')}
                    </div>
                </div>
            `;
        }
    }

    body.innerHTML = `
        <div class="contact-dialog-header">
            <p class="contact-dialog-eyebrow">Tournament Support Desk</p>
            <h3 class="contact-dialog-title" id="contact-modal-title">Contact Host & Admin</h3>
            <p class="contact-dialog-subtitle">Send a direct inquiry to the verified organizer and assigned host for this tournament.</p>
        </div>

        <div class="contact-meta-cards">
            <div class="contact-meta-card">
                <span class="contact-meta-card-label">Tournament</span>
                <span class="contact-meta-card-value" title="${escapeTourneyHtml(t.name)}">${escapeTourneyHtml(t.name)}</span>
            </div>
            <div class="contact-meta-card">
                <span class="contact-meta-card-label">Assigned Host</span>
                <span class="contact-meta-card-value highlight">${escapeTourneyHtml(t.hostName)}</span>
            </div>
        </div>

        ${directChannelsHtml}

        <form class="contact-form" id="contact-host-form" onsubmit="handleContactSubmit(event, ${t.id})" novalidate>
            <div class="contact-form-row">
                <div class="contact-form-group">
                    <label class="contact-label" for="contact-name">
                        Player Name <span class="contact-label-subtext">${player.isLoggedIn ? '(from profile)' : '*'}</span>
                    </label>
                    <input 
                        type="text" 
                        id="contact-name" 
                        class="contact-input" 
                        placeholder="e.g. ShadowViper" 
                        value="${player.name || ''}" 
                        required 
                        autocomplete="name"
                    />
                    <span class="contact-field-error" id="contact-name-error"></span>
                </div>
                <div class="contact-form-group">
                    <label class="contact-label" for="contact-email">
                        Email Address <span class="contact-label-subtext">${player.isLoggedIn ? '(from profile)' : '*'}</span>
                    </label>
                    <input 
                        type="email" 
                        id="contact-email" 
                        class="contact-input" 
                        placeholder="yourname@gmail.com" 
                        value="${player.email || ''}" 
                        required 
                        autocomplete="email"
                    />
                    <span class="contact-field-error" id="contact-email-error"></span>
                </div>
            </div>

            <div class="contact-form-group">
                <label class="contact-label" for="contact-category">
                    Query Category <span class="contact-label-subtext">*</span>
                </label>
                <select id="contact-category" class="contact-select" required>
                    <option value="" disabled selected>Select category...</option>
                    <option value="Registration">Registration & Slot Confirmation</option>
                    <option value="Payment">Payment & Entry Fee</option>
                    <option value="Rules and Eligibility">Rules and Eligibility</option>
                    <option value="Match Schedule">Match Schedule & Timings</option>
                    <option value="Technical Issues">Technical & Room ID/Password Issues</option>
                    <option value="Other">Other Inquiry</option>
                </select>
                <span class="contact-field-error" id="contact-category-error"></span>
            </div>

            <div class="contact-form-group">
                <label class="contact-label" for="contact-message">
                    Message <span class="contact-label-subtext">*</span>
                </label>
                <textarea 
                    id="contact-message" 
                    class="contact-textarea" 
                    rows="4" 
                    placeholder="Provide details about your question, team name (if applicable), or the issue you are experiencing..." 
                    required
                ></textarea>
                <span class="contact-field-error" id="contact-message-error"></span>
            </div>

            <div class="contact-notice-box">
                <svg class="contact-notice-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <span>
                    Queries are dispatched to <strong>${escapeTourneyHtml(t.hostName)}</strong> (${escapeTourneyHtml(t.organizer)}). You will receive updates at your provided email. Squadlink preserves administrative privacy and does not expose direct private phone lines.
                </span>
            </div>

            <button type="submit" class="contact-submit-btn" id="contact-submit-btn">
                <span>Submit Query</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
            </button>
        </form>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => document.getElementById('contact-name')?.focus({ preventScroll: true }));
};

window.closeContactModal = function () {
    const modal = document.getElementById('contact-modal');
    if (modal && modal.classList.contains('active')) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        const tourneyModal = document.getElementById('tourney-modal');
        const bracketModal = document.getElementById('bracket-modal');
        const otherOpen = (tourneyModal && tourneyModal.classList.contains('active')) ||
                          (bracketModal && bracketModal.classList.contains('active'));
        if (!otherOpen) {
            document.body.style.overflow = '';
        }
        const toRestore = _lastFocusedBeforeContactModal;
        _lastFocusedBeforeContactModal = null;
        if (toRestore && document.contains(toRestore) && typeof toRestore.focus === 'function') {
            requestAnimationFrame(() => toRestore.focus({ preventScroll: true }));
        }
    }
};

window.handleContactSubmit = function (event, tourneyId) {
    event.preventDefault();

    const t = tournamentsData.find(x => x.id === tourneyId);
    if (!t) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const categorySelect = document.getElementById('contact-category');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit-btn');

    const nameError = document.getElementById('contact-name-error');
    const emailError = document.getElementById('contact-email-error');
    const categoryError = document.getElementById('contact-category-error');
    const messageError = document.getElementById('contact-message-error');

    // Reset errors
    [nameInput, emailInput, categorySelect, messageInput].forEach(el => el && el.classList.remove('is-error'));
    [nameError, emailError, categoryError, messageError].forEach(el => { if (el) el.textContent = ''; });

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const category = categorySelect ? categorySelect.value : '';
    const message = messageInput ? messageInput.value.trim() : '';

    let isValid = true;

    if (!name || name.length < 2) {
        nameInput.classList.add('is-error');
        nameError.textContent = 'Please enter your name or gamer tag (at least 2 characters).';
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        emailInput.classList.add('is-error');
        emailError.textContent = 'Please provide a valid email address.';
        isValid = false;
    }

    if (!category) {
        categorySelect.classList.add('is-error');
        categoryError.textContent = 'Please choose a query category.';
        isValid = false;
    }

    if (!message || message.length < 10) {
        messageInput.classList.add('is-error');
        messageError.textContent = 'Please describe your query in at least 10 characters.';
        isValid = false;
    }

    if (!isValid) return;

    // Prevent accidental duplicate submissions
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Transmitting Query...</span>`;

    const ticketId = 'SLQ-' + Math.floor(100000 + Math.random() * 900000);
    const queryRecord = {
        ticketId,
        tournamentId: t.id,
        tournamentName: t.name,
        hostName: t.hostName,
        organizer: t.organizer,
        playerName: name,
        playerEmail: email,
        category,
        message,
        createdAt: new Date().toISOString()
    };

    // Save record to client storage
    saveStoredQuery(queryRecord);

    setTimeout(() => {
        const body = document.getElementById('contact-modal-body');
        if (!body) return;

        body.innerHTML = `
            <div class="contact-success-panel">
                <div class="contact-success-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <h3 class="contact-success-title">Query Submitted Successfully</h3>
                <p class="contact-success-desc">
                    Your inquiry has been routed to <strong>${escapeTourneyHtml(t.hostName)}</strong> (${escapeTourneyHtml(t.organizer)}). A notification has been logged for this tournament's administrative queue.
                </p>
                <div class="contact-success-meta">
                    <div><strong>Reference Ticket:</strong> ${escapeTourneyHtml(ticketId)}</div>
                    <div><strong>Tournament:</strong> ${escapeTourneyHtml(t.name)}</div>
                    <div><strong>Assigned Host:</strong> ${escapeTourneyHtml(t.hostName)}</div>
                    <div><strong>Category:</strong> ${escapeTourneyHtml(category)}</div>
                    <div><strong>Response Channel:</strong> ${escapeTourneyHtml(email)}</div>
                </div>
                <button type="button" class="contact-success-done-btn" onclick="closeContactModal()">
                    Done
                </button>
            </div>
        `;

        showToast(`✔ Support ticket ${ticketId} created for ${t.hostName}`);
    }, 500);
};

// INITIAL RENDER
document.addEventListener('DOMContentLoaded', () => {
    filterAndRender();
});
