
// ========== DATA STORE ==========
const STORE = {
  get teams() { return JSON.parse(localStorage.getItem('squadlink_teams') || '[]'); },
  set teams(v) { localStorage.setItem('squadlink_teams', JSON.stringify(v)); },
  get profile() { return JSON.parse(localStorage.getItem('squadlink_playerProfile') || 'null'); },
  set profile(v) { localStorage.setItem('squadlink_playerProfile', JSON.stringify(v)); },
  get requests() { return JSON.parse(localStorage.getItem('squadlink_joinRequests') || '[]'); },
  set requests(v) { localStorage.setItem('squadlink_joinRequests', JSON.stringify(v)); },
  get invites() { return JSON.parse(localStorage.getItem('squadlink_invites') || '[]'); },
  set invites(v) { localStorage.setItem('squadlink_invites', JSON.stringify(v)); },
  get activities() { return JSON.parse(localStorage.getItem('squadlink_activities') || '[]'); },
  set activities(v) { localStorage.setItem('squadlink_activities', JSON.stringify(v)); },
  get notifications() { return JSON.parse(localStorage.getItem('squadlink_notifications') || '[]'); },
  set notifications(v) { localStorage.setItem('squadlink_notifications', JSON.stringify(v)); },
};

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

function getLevel(xp) { return Math.floor(xp / 100) || 1; }

function addActivity(teamId, message) {
  const acts = STORE.activities;
  acts.unshift({ id: uid(), teamId, message, timestamp: new Date().toISOString() });
  if (acts.length > 200) acts.length = 200;
  STORE.activities = acts;
}

function addSquadXP(teamId, amount) {
  const teams = STORE.teams;
  const team = teams.find(t => t.id === teamId);
  if (!team) return;
  const oldLevel = team.level || 1;
  team.xp = (team.xp || 0) + amount;
  team.weeklyXp = (team.weeklyXp || 0) + amount;
  team.level = getLevel(team.xp);
  if (team.level > oldLevel) {
    addActivity(teamId, `⭐ Squad leveled up to Level ${team.level}!`);
    team.members.forEach(m => addNotification(m.userId, `Your squad ${team.name} reached Level ${team.level}!`));
  }
  STORE.teams = teams;
}

function addUserXP(amount) {
  const userStr = localStorage.getItem('squadlink_currentUser');
  if(!userStr) return;
  const user = JSON.parse(userStr);
  const oldLevel = user.level || 1;
  user.xp = (user.xp || 0) + amount;
  user.level = getLevel(user.xp);
  if (user.level > oldLevel) {
    addNotification(user.id, `Congratulations! You leveled up to Level ${user.level}!`);
  }
  localStorage.setItem('squadlink_currentUser', JSON.stringify(user));
  let users = JSON.parse(localStorage.getItem('squadlink_users')) || [];
  const uIndex = users.findIndex(u => u.email === user.email);
  if(uIndex !== -1) { users[uIndex].xp = user.xp; users[uIndex].level = user.level; localStorage.setItem('squadlink_users', JSON.stringify(users)); }
}

function addNotification(userId, message) {
  const notifs = STORE.notifications;
  notifs.unshift({ id: uid(), userId, message, read: false, timestamp: new Date().toISOString() });
  STORE.notifications = notifs;
  renderNotifications();
}

function renderNotifications() {
  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  if (!user) return;
  const notifs = STORE.notifications.filter(n => n.userId === user.id || n.userId === 'all');
  const unread = notifs.filter(n => !n.read).length;
  const badge = document.getElementById('nav-notif-badge');
  if (badge) {
    badge.textContent = unread;
    badge.classList.toggle('is-hidden', unread === 0);
  }
  const list = document.getElementById('nav-notif-list');
  if (list) {
    list.innerHTML = notifs.map(n => `
      <div class="nav-notif-item ${n.read ? 'read' : 'unread'}">
        <div class="nav-notif-msg">${escapeHtml(n.message)}</div>
        <div class="nav-notif-time">${escapeHtml(new Date(n.timestamp).toLocaleTimeString())}</div>
      </div>
    `).join('') || '<div class="nav-notif-empty">No notifications</div>';
  }
}

// ========== MOCK PLAYERS ==========
const MOCK_PLAYERS = [
  { id:'p1', username:'NeonSlayer', game:'Valorant', rank:'Diamond', role:'Entry', playstyle:'Aggressive', region:'India', language:'Hindi', playTime:'Evening', voiceChat:'yes', kd:2.1, winRate:67, online:true },
  { id:'p2', username:'ShadowIGL', game:'Valorant', rank:'Immortal', role:'IGL', playstyle:'Balanced', region:'India', language:'English', playTime:'Night', voiceChat:'yes', kd:1.4, winRate:72, online:false },
  { id:'p3', username:'AceSniper99', game:'BGMI', rank:'Ace', role:'Sniper', playstyle:'Defensive', region:'India', language:'Hindi', playTime:'Evening', voiceChat:'yes', kd:3.2, winRate:61, online:true },
  { id:'p4', username:'GhostLurker', game:'Valorant', rank:'Platinum', role:'Lurker', playstyle:'Defensive', region:'Asia', language:'English', playTime:'Night', voiceChat:'no', kd:1.8, winRate:55, online:false },
  { id:'p5', username:'FrostSupport', game:'CS2', rank:'Gold', role:'Support', playstyle:'Balanced', region:'India', language:'English', playTime:'Afternoon', voiceChat:'yes', kd:1.1, winRate:60, online:true },
  { id:'p6', username:'BlazeFlex', game:'Free Fire', rank:'Diamond', role:'Flex', playstyle:'Aggressive', region:'SEA', language:'English', playTime:'Evening', voiceChat:'yes', kd:2.5, winRate:64, online:true },
  { id:'p7', username:'CobraEntry', game:'COD Mobile', rank:'Gold', role:'Entry', playstyle:'Aggressive', region:'India', language:'Hindi', playTime:'Evening', voiceChat:'yes', kd:2.3, winRate:58, online:false },
  { id:'p8', username:'VortexIGL', game:'BGMI', rank:'Conqueror', role:'IGL', playstyle:'Balanced', region:'India', language:'Hindi', playTime:'Night', voiceChat:'yes', kd:1.6, winRate:78, online:true },
  { id:'p9', username:'PhantomAWP', game:'CS2', rank:'Platinum', role:'Sniper', playstyle:'Defensive', region:'EU', language:'English', playTime:'Morning', voiceChat:'no', kd:2.8, winRate:55, online:false },
  { id:'p10', username:'StormFlex', game:'Valorant', rank:'Gold', role:'Flex', playstyle:'Aggressive', region:'India', language:'Tamil', playTime:'Evening', voiceChat:'yes', kd:1.7, winRate:62, online:true },
  { id:'p11', username:'CyberSupport', game:'Free Fire', rank:'Silver', role:'Support', playstyle:'Defensive', region:'India', language:'Telugu', playTime:'Afternoon', voiceChat:'yes', kd:0.9, winRate:54, online:false },
  { id:'p12', username:'RapidEntry', game:'COD Mobile', rank:'Diamond', role:'Entry', playstyle:'Aggressive', region:'Asia', language:'English', playTime:'Night', voiceChat:'yes', kd:2.6, winRate:69, online:true },
];

// ========== SEED DEFAULT TEAMS ==========
function seedTeams() {
  if (STORE.teams.length > 0) return;
  STORE.teams = [
    { id:'t1', name:'Neon Predators', game:'Valorant', logo:'🦁', description:'Diamond+ Valorant squad looking for an IGL and Support. Compete in weekly tournaments.', requiredRoles:['IGL','Support'], rankRequirement:'Diamond+', region:'India', privacy:'public', leaderId:'demo', xp:250, weeklyXp:50, level:2, members:[{userId:'demo',username:'Founder',role:'Entry',joinedAt:new Date().toISOString()}], stats:{matchesPlayed:24,wins:17,tournamentsPlayed:3}, achievements:[{icon:'🏆',name:'First Blood',desc:'First tournament win'},{icon:'🔥',name:'Hot Streak',desc:'5 wins in a row'},{icon:'⚔️',name:'Veteran',desc:'25+ matches played'}], matchHistory:[{result:'win',map:'Bind',score:'13-8',date:'2025-03-25'},{result:'loss',map:'Ascent',score:'9-13',date:'2025-03-22'},{result:'win',map:'Icebox',score:'13-10',date:'2025-03-20'}], createdAt:new Date().toISOString() },
    { id:'t2', name:'Shadow Brotherhood', game:'BGMI', logo:'🐺', description:'Conqueror-level BGMI team for competitive ranked and tournaments. Looking for a sniper.', requiredRoles:['Sniper'], rankRequirement:'Conqueror', region:'India', privacy:'public', leaderId:'demo2', xp:1250, weeklyXp:120, level:12, members:[{userId:'demo2',username:'BattleKing',role:'IGL',joinedAt:new Date().toISOString()},{userId:'p8',username:'VortexIGL',role:'Flex',joinedAt:new Date().toISOString()}], stats:{matchesPlayed:40,wins:28,tournamentsPlayed:5}, achievements:[{icon:'👑',name:'Conquerors',desc:'All members reached Conqueror'},{icon:'🏆',name:'Champions',desc:'2x tournament champion'},{icon:'💎',name:'Diamond Run',desc:'10 wins in a season'}], matchHistory:[{result:'win',map:'Erangel',score:'#1 Chicken Dinner',date:'2025-03-26'},{result:'win',map:'Miramar',score:'#1 Chicken Dinner',date:'2025-03-24'}], createdAt:new Date().toISOString() },
    { id:'t3', name:'Ghost Protocol', game:'CS2', logo:'👻', description:'Competitive CS2 squad from EU. Looking for a dedicated support and flex player.', requiredRoles:['Support','Flex'], rankRequirement:'Gold+', region:'EU', privacy:'public', leaderId:'demo3', xp:80, weeklyXp:80, level:1, members:[{userId:'demo3',username:'EUGhost',role:'IGL',joinedAt:new Date().toISOString()},{userId:'p9',username:'PhantomAWP',role:'Sniper',joinedAt:new Date().toISOString()}], stats:{matchesPlayed:18,wins:11,tournamentsPlayed:2}, achievements:[{icon:'💀',name:'Headhunter',desc:'Highest avg HS rating'},{icon:'🎯',name:'Precise',desc:'90%+ HS rate in 5 matches'}], matchHistory:[{result:'win',map:'Mirage',score:'16-11',date:'2025-03-27'},{result:'loss',map:'Dust 2',score:'12-16',date:'2025-03-25'}], createdAt:new Date().toISOString() },
    { id:'t4', name:'Blaze Squad', game:'Free Fire', logo:'🔥', description:'Free Fire team competing in Asian servers. Recruiting skilled entry fraggers.', requiredRoles:['Entry','Lurker'], rankRequirement:'Diamond+', region:'SEA', privacy:'public', leaderId:'demo4', xp:420, weeklyXp:10, level:4, members:[{userId:'demo4',username:'BlazeMaster',role:'IGL',joinedAt:new Date().toISOString()}], stats:{matchesPlayed:32,wins:20,tournamentsPlayed:4}, achievements:[{icon:'🔥',name:'On Fire',desc:'3 Booyahs in a day'}], matchHistory:[{result:'win',map:'Bermuda',score:'Booyah!',date:'2025-03-26'}], createdAt:new Date().toISOString() },
    { id:'t5', name:'Phantom Force', game:'COD Mobile', logo:'⚡', description:'COD Mobile squad for Battle Royale and Multiplayer ranked. Any rank welcome.', requiredRoles:['Support','Sniper','Flex'], rankRequirement:'Any', region:'India', privacy:'public', leaderId:'demo5', xp:310, weeklyXp:30, level:3, members:[{userId:'demo5',username:'PhantomX',role:'Entry',joinedAt:new Date().toISOString()},{userId:'p7',username:'CobraEntry',role:'Lurker',joinedAt:new Date().toISOString()}], stats:{matchesPlayed:15,wins:8,tournamentsPlayed:1}, achievements:[], matchHistory:[{result:'loss',map:'Standoff',score:'45-60',date:'2025-03-27'}], createdAt:new Date().toISOString() },
  ];
}

// ========== TOAST ==========
function toast(msg, type='info') {
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  const icons = {
    success: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    error: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
    warn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#DAB9FF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    info: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
  };
  el.innerHTML = `<span style="display:inline-flex;flex-shrink:0">${icons[type] || icons.info}</span><span>${escapeHtml(msg)}</span>`;
  c.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

// ========== NAV AUTH ==========
function checkDailyLogin(user) {
  if (!user) return user;
  const today = new Date().toDateString();
  if (user.lastLogin !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (user.lastLogin === yesterday) user.streak = (user.streak || 0) + 1;
    else user.streak = 1;
    user.lastLogin = today;
    user.xp = (user.xp || 0) + 5;
    user.level = Math.floor(user.xp / 100) || 1;
    localStorage.setItem('squadlink_currentUser', JSON.stringify(user));
    let users = JSON.parse(localStorage.getItem('squadlink_users')) || [];
    const uIndex = users.findIndex(u => u.email === user.email);
    if(uIndex !== -1) { users[uIndex] = user; localStorage.setItem('squadlink_users', JSON.stringify(users)); }
    setTimeout(() => toast(`Daily Login: +5 XP! Streak: ${user.streak}`, 'success'), 1000);
  }
  return user;
}

function initNav() {
  let user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  user = checkDailyLogin(user);
  const btn = document.getElementById('nav-join-btn');
  if (!btn) return;

  if (!user) {
    btn.onclick = () => { window.location.href = 'login.html'; };
    return;
  }

  const userLvl = user.level || 1;
  const currentXp = user.xp || 0;
  const xpPercent = Math.min((currentXp % 100), 100);
  const photoHtml = user.profilePhoto && (user.profilePhoto.startsWith('data:') || user.profilePhoto.startsWith('http'))
    ? `<img src="${escapeHtml(user.profilePhoto)}" alt="" class="nav-user-avatar">`
    : '';

  btn.innerHTML = `
    <div class="nav-user-pill">
      <div class="nav-user-row">
        ${photoHtml}
        <span class="nav-user-name">${escapeHtml(user.username || 'Player')}</span>
        <span class="nav-user-lvl">Lvl ${userLvl}</span>
      </div>
      <div class="nav-user-xp-track">
        <div class="nav-user-xp-fill" style="width:${xpPercent}%"></div>
      </div>
    </div>
  `;
  btn.classList.add('is-authed');
  btn.setAttribute('aria-label', `${user.username || 'Player'} profile, level ${userLvl}`);
  btn.onclick = () => { window.location.href = 'profile.html'; };

  if (!document.getElementById('navLogoutBtn')) {
    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.id = 'navLogoutBtn';
    logoutBtn.className = 'cta-btn danger-outline-btn nav-logout-btn';
    logoutBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`;
    logoutBtn.title = 'Disconnect';
    logoutBtn.setAttribute('aria-label', 'Disconnect account');
    logoutBtn.onclick = () => {
      localStorage.removeItem('squadlink_currentUser');
      window.location.reload();
    };
    btn.parentNode.insertBefore(logoutBtn, btn.nextSibling);
  }
}

// ========== HERO COUNTER ==========
function animCounter(el, target) {
  if (!el) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = target.toLocaleString();
    return;
  }
  let start = 0;
  const step = () => {
    start += Math.ceil((target - start) / 12);
    el.textContent = start.toLocaleString();
    if (start < target) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}

// ========== TABS ==========
function activateTeamsTab(tab) {
  if (!tab) return;
  document.querySelectorAll('.teams-tab').forEach(t => {
    const active = t === tab;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
    t.setAttribute('tabindex', active ? '0' : '-1');
  });
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-content-' + tab.dataset.tab)?.classList.add('active');
  if (tab.dataset.tab === 'find') renderPlayers();
  if (tab.dataset.tab === 'invites') renderInvites();
  if (tab.dataset.tab === 'myteams') renderMyTeams();
  if (tab.dataset.tab === 'leaderboard') renderLeaderboard();
}

function initTabs() {
  const tabs = [...document.querySelectorAll('.teams-tab')];
  tabs.forEach((tab, idx) => {
    tab.setAttribute('tabindex', tab.classList.contains('active') ? '0' : '-1');
    tab.addEventListener('click', () => activateTeamsTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        tabs[nextIdx].focus();
        activateTeamsTab(tabs[nextIdx]);
      }
    });
  });
}

function renderTeamLogoHtml(team, altText) {
  const safeAlt = escapeHtml(altText || team?.name || 'Squad');
  if (team?.logoData && (team.logoData.startsWith('data:') || team.logoData.startsWith('http'))) {
    return `<img src="${team.logoData}" alt="${safeAlt}">`;
  }
  return `<span class="team-initials">${escapeHtml(getInitials(team?.name || altText || 'SL'))}</span>`;
}

function formatDateShort(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function renderLeaderboard() {
  const container = document.getElementById('leaderboard-list');
  if (!container) return;

  const gameFilter = document.getElementById('leaderboard-filter-game')?.value || '';
  let teams = [...STORE.teams];
  if (gameFilter) {
    teams = teams.filter(t => t.game === gameFilter);
  }

  const sorted = teams.sort((a, b) => (b.weeklyXp || 0) - (a.weeklyXp || 0)).slice(0, 50);
  const countLabel = document.getElementById('leaderboard-count-label');
  if (countLabel) {
    countLabel.textContent = `${sorted.length} squad${sorted.length !== 1 ? 's' : ''} ranked`;
  }

  if (!sorted.length) {
    container.innerHTML = `
      <div class="leaderboard-empty">
        <p>${gameFilter ? `No squads ranked in ${escapeHtml(gameFilter)} yet.` : 'No squads on the leaderboard yet.'}</p>
        ${gameFilter ? '<button type="button" class="cta-btn secondary-btn lb-reset-btn" id="lb-reset-filter-btn">Show All Games</button>' : ''}
      </div>
    `;
    document.getElementById('lb-reset-filter-btn')?.addEventListener('click', () => {
      const sel = document.getElementById('leaderboard-filter-game');
      if (sel) sel.value = '';
      renderLeaderboard();
    });
    return;
  }

  const rowsHtml = sorted.map((t, idx) => {
    const rankNum = idx + 1;
    const matches = t.stats?.matchesPlayed || 0;
    const wins = t.stats?.wins || 0;
    const wr = matches ? Math.round((wins / matches) * 100) : 0;
    const membersCount = t.members ? t.members.length : 1;
    const achs = Array.isArray(t.achievements) ? t.achievements : [];
    const achHtml = achs.length
      ? achs.slice(0, 2).map(a => `<span class="lb-ach-pill">${escapeHtml(a.name)}</span>`).join('') +
        (achs.length > 2 ? `<span class="lb-ach-pill">+${achs.length - 2}</span>` : '')
      : `<span class="lb-ach-none">None</span>`;

    const rowTopClass = rankNum <= 3 ? `lb-row-top-${rankNum}` : '';
    const rankTopClass = rankNum <= 3 ? `top-${rankNum}` : '';

    return `
      <tr class="${rowTopClass}">
        <td data-col="rank" data-label="Rank">
          <span class="lb-rank-num ${rankTopClass}">#${rankNum}</span>
        </td>
        <td data-col="squad" data-label="Squad">
          <div class="lb-squad-cell">
            <div class="lb-logo">${renderTeamLogoHtml(t, t.name)}</div>
            <div class="lb-squad-info">
              <button type="button" class="lb-squad-btn" data-tid="${escapeHtml(t.id)}">${escapeHtml(t.name)}</button>
              <div class="lb-squad-meta">${escapeHtml(t.region || 'Global')} · Lvl ${t.level || 1} · ${membersCount} player${membersCount !== 1 ? 's' : ''}</div>
            </div>
          </div>
        </td>
        <td data-col="game" data-label="Game">
          <span class="lb-game-pill">${escapeHtml(t.game || 'Esports')}</span>
        </td>
        <td data-col="record" data-label="Record" class="lb-col-num">
          <span class="lb-stat-main">${wins}W / ${matches}M</span>
          <span class="lb-stat-sub">${t.stats?.tournamentsPlayed || 0} tourneys</span>
        </td>
        <td data-col="winrate" data-label="Win Rate" class="lb-col-num">
          <span class="lb-stat-main">${wr}%</span>
          <span class="lb-stat-sub">${t.rankRequirement || 'Any'}</span>
        </td>
        <td data-col="achievements" data-label="Achievements">
          <div class="lb-achievements-list">${achHtml}</div>
        </td>
        <td data-col="xp" data-label="Weekly XP" class="lb-col-num">
          <span class="lb-xp-val">${(t.weeklyXp || 0).toLocaleString()} XP</span>
          <span class="lb-xp-lbl">Lvl ${t.level || 1}</span>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <table class="leaderboard-table" aria-label="Weekly Squad Leaderboard">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Squad</th>
          <th>Game</th>
          <th class="lb-col-num">Record</th>
          <th class="lb-col-num">Win %</th>
          <th>Achievements</th>
          <th class="lb-col-num">Weekly XP</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  `;

  container.querySelectorAll('.lb-squad-btn').forEach(btn => {
    btn.addEventListener('click', () => openTeamProfile(btn.dataset.tid));
  });
}

function getInitials(name) {
  if (!name) return 'SL';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

// ========== RENDER TEAMS ==========
function renderTeams(filter = {}) {
  const grid = document.getElementById('teams-grid');
  const empty = document.getElementById('browse-empty');
  if (!grid) return;

  let teams = STORE.teams;

  // Search filter
  if (filter.search) {
    const q = filter.search.toLowerCase();
    teams = teams.filter(t =>
      (t.name + ' ' + t.game + ' ' + (t.region || '') + ' ' + (t.description || '') + ' ' + (t.requiredRoles || []).join(' ')).toLowerCase().includes(q)
    );
  }

  // Game filter
  if (filter.game) {
    teams = teams.filter(t => t.game === filter.game);
  }

  // Region filter
  if (filter.region) {
    teams = teams.filter(t => t.region === filter.region);
  }

  // Rank filter
  if (filter.rank) {
    if (filter.rank === 'Any') {
      teams = teams.filter(t => !t.rankRequirement || t.rankRequirement === 'Any' || t.rankRequirement === 'Any Rank');
    } else {
      teams = teams.filter(t => t.rankRequirement === filter.rank);
    }
  }

  // Recruitment status filter
  if (filter.status === 'recruiting') {
    teams = teams.filter(t => t.requiredRoles && t.requiredRoles.length > 0);
  } else if (filter.status === 'full') {
    teams = teams.filter(t => !t.requiredRoles || t.requiredRoles.length === 0);
  }

  // Visibility filter
  if (filter.visibility) {
    teams = teams.filter(t => (t.privacy || 'public') === filter.visibility);
  }

  // Update badge count
  const badge = document.getElementById('tab-browse-badge');
  if (badge) badge.textContent = STORE.teams.length;

  // Update match count label
  const countLabel = document.getElementById('browse-count-label');
  if (countLabel) {
    countLabel.textContent = `${teams.length} squad${teams.length !== 1 ? 's' : ''} found`;
  }

  grid.innerHTML = '';
  if (!teams.length) {
    empty?.classList.remove('hidden');
    return;
  }
  empty?.classList.add('hidden');

  teams.forEach(team => {
    const hasStats = Boolean(team.stats && typeof team.stats.matchesPlayed === 'number');
    const matchesVal = hasStats ? team.stats.matchesPlayed : '—';
    const winsVal = hasStats && typeof team.stats.wins === 'number' ? team.stats.wins : '—';
    const wrVal = hasStats && team.stats.matchesPlayed > 0 && typeof team.stats.wins === 'number'
      ? `${Math.round((team.stats.wins / team.stats.matchesPlayed) * 100)}%`
      : '—';

    const roles = Array.isArray(team.requiredRoles) ? team.requiredRoles : [];
    const isRecruiting = roles.length > 0;
    const isPrivate = team.privacy === 'private';
    const memberCount = Array.isArray(team.members) && team.members.length > 0 ? team.members.length : null;
    const memberText = memberCount !== null ? `${memberCount} player${memberCount !== 1 ? 's' : ''}` : 'Roster info unavailable';
    const regionText = team.region ? escapeHtml(team.region) : 'Unspecified';
    const rankText = team.rankRequirement
      ? (team.rankRequirement === 'Any' ? 'Any Rank' : escapeHtml(team.rankRequirement))
      : 'Any Rank';
    const descText = team.description ? team.description.trim() : '';
    const joinBtnText = isPrivate ? 'Request to Join' : 'Join Team';

    const visibleRoles = roles.slice(0, 4);
    const extraRolesCount = roles.length - visibleRoles.length;
    const rolesHtml = isRecruiting
      ? visibleRoles.map(r => `<span class="role-pill">${escapeHtml(r)}</span>`).join('') +
        (extraRolesCount > 0 ? `<span class="role-pill role-pill-extra" title="${escapeHtml(roles.slice(4).join(', '))}">+${extraRolesCount}</span>` : '')
      : `<span class="role-none-text">No open roles listed</span>`;

    const card = document.createElement('div');
    card.className = 'team-card';

    card.innerHTML = `
      <div class="team-card-body">
        <div class="team-card-header">
          <div class="team-card-logo">${renderTeamLogoHtml(team, team.name)}</div>
          <div class="team-card-info">
            <h3 class="team-card-name" title="${escapeHtml(team.name)}">${escapeHtml(team.name || 'Unnamed Squad')}</h3>
            <div class="team-card-sub">
              <span class="team-card-game">${escapeHtml(team.game || 'Esports')}</span>
              <span class="team-card-bullet" aria-hidden="true">·</span>
              <span class="team-card-members">${escapeHtml(memberText)}</span>
            </div>
          </div>
          <div class="team-card-badge-wrap">
            <span class="recruitment-badge ${isRecruiting ? 'recruiting' : 'full'}">
              ${isRecruiting ? 'Recruiting' : 'Roster Full'}
            </span>
          </div>
        </div>

        <div class="team-card-meta">
          <div class="team-meta-pill" title="Region: ${regionText}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
            <span>${regionText}</span>
          </div>
          <div class="team-meta-pill rank-pill" title="Competitive Rank: ${rankText}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>${rankText}</span>
          </div>
          <div class="team-meta-pill access-pill ${isPrivate ? 'private' : 'public'}" title="Visibility: ${isPrivate ? 'Private' : 'Public'}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${isPrivate ? 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' : 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z'}"/></svg>
            <span>${isPrivate ? 'Private' : 'Public'}</span>
          </div>
        </div>

        <div class="team-card-stats">
          <div class="tc-stat">
            <span class="tc-stat-val">${matchesVal}</span>
            <span class="tc-stat-label">Matches</span>
          </div>
          <div class="tc-stat-divider" aria-hidden="true"></div>
          <div class="tc-stat">
            <span class="tc-stat-val">${winsVal}</span>
            <span class="tc-stat-label">Wins</span>
          </div>
          <div class="tc-stat-divider" aria-hidden="true"></div>
          <div class="tc-stat">
            <span class="tc-stat-val">${wrVal}</span>
            <span class="tc-stat-label">Win Rate</span>
          </div>
        </div>

        ${descText ? `<p class="team-card-desc">${escapeHtml(descText)}</p>` : ''}

        <div class="team-card-roles-section">
          <span class="roles-label">Preferred Roles</span>
          <div class="team-card-roles">${rolesHtml}</div>
        </div>

        <div class="team-card-footer">
          <button type="button" class="cta-btn secondary-btn view-team-btn" data-id="${escapeHtml(team.id)}">View</button>
          <button type="button" class="cta-btn primary-btn join-team-btn" data-id="${escapeHtml(team.id)}">${joinBtnText}</button>
        </div>
      </div>`;

    card.querySelector('.view-team-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openTeamProfile(team.id);
    });
    card.querySelector('.join-team-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      sendJoinRequest(team.id);
    });
    grid.appendChild(card);
  });
}

function gameColor(g) {
  const c = { Valorant:'#ff4655', BGMI:'#f5a623', 'Free Fire':'#ff6600', 'COD Mobile':'#7fba00', CS2:'#de9b35' };
  return c[g] || 'var(--color-primary)';
}

// ========== RENDER MY TEAMS ==========
function leaveTeam(teamId) {
  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  const userId = user?.id || 'current_user';
  const teams = STORE.teams;
  const team = teams.find(t => t.id === teamId);
  if (!team) return;

  // Preserve permissions: leaders manage or edit via leader controls rather than leaving an orphaned squad
  if (team.leaderId === userId) {
    toast('Team leaders cannot leave their own squad without transferring leadership', 'warn');
    return;
  }

  team.members = (team.members || []).filter(m => m.userId !== userId);
  STORE.teams = teams;
  addActivity(teamId, `${user?.username || 'A member'} left the squad`);
  toast(`Left ${team.name}`, 'info');
  renderMyTeams();
  triggerCurrentFilters();
  renderLeaderboard();
}

function renderMyTeams() {
  const grid = document.getElementById('myteams-grid');
  const empty = document.getElementById('myteams-empty');
  const countLabel = document.getElementById('myteams-count-label');
  if (!grid) return;

  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  const userId = user?.id || 'current_user';
  const mine = STORE.teams.filter(t => t.leaderId === userId || (t.members || []).some(m => m.userId === userId));

  const badge = document.getElementById('tab-myteams-badge');
  if (badge) badge.textContent = mine.length;
  if (countLabel) countLabel.textContent = `${mine.length} squad${mine.length !== 1 ? 's' : ''}`;

  grid.innerHTML = '';
  if (!mine.length) {
    empty?.classList.remove('hidden');
    return;
  }
  empty?.classList.add('hidden');

  mine.forEach(team => {
    const isLeader = team.leaderId === userId;
    const memberObj = (team.members || []).find(m => m.userId === userId);
    const memberRole = memberObj?.role;
    const roleLabel = isLeader
      ? (memberRole ? `Leader · ${memberRole}` : 'Leader')
      : (memberRole ? `Member · ${memberRole}` : 'Member');

    const hasStats = Boolean(team.stats && typeof team.stats.matchesPlayed === 'number');
    const matches = hasStats ? team.stats.matchesPlayed : '—';
    const wins = team.stats && typeof team.stats.wins === 'number' ? team.stats.wins : '—';
    const wr = hasStats && matches > 0 && typeof wins === 'number'
      ? `${Math.round((wins / matches) * 100)}%`
      : '—';
    const memberCount = team.members ? team.members.length : 1;
    const isRecruiting = Boolean(team.requiredRoles && team.requiredRoles.length > 0);

    const card = document.createElement('div');
    card.className = 'myteam-card';
    card.dataset.tid = team.id;

    card.innerHTML = `
      <div class="myteam-card-header">
        <div class="myteam-logo">${renderTeamLogoHtml(team, team.name)}</div>
        <div class="myteam-identity">
          <h3 class="myteam-name" title="${escapeHtml(team.name)}">${escapeHtml(team.name)}</h3>
          <div class="myteam-sub">
            <span class="team-card-game">${escapeHtml(team.game || 'Unspecified')}</span>
            <span class="team-card-bullet">&middot;</span>
            <span class="team-card-members">${memberCount} player${memberCount !== 1 ? 's' : ''}</span>
          </div>
        </div>
        <div class="myteam-badges-col">
          <span class="recruitment-badge ${isRecruiting ? 'recruiting' : 'full'}">
            ${isRecruiting ? 'Recruiting' : 'Roster Full'}
          </span>
          <span class="myteam-role-badge ${isLeader ? 'badge-leader' : 'badge-member'}">${escapeHtml(roleLabel)}</span>
        </div>
      </div>

      <div class="myteam-meta-row">
        <span class="team-meta-pill" title="Team Rank Requirement">${escapeHtml(team.rankRequirement || 'Any Rank')}</span>
        <span class="team-meta-pill" title="Region">${escapeHtml(team.region || 'Unspecified')}</span>
        <span class="team-meta-pill" title="Squad Level">Lvl ${team.level || 1}</span>
      </div>

      <div class="myteam-stats">
        <div class="tc-stat">
          <span class="tc-stat-val">${matches}</span>
          <span class="tc-stat-label">Matches</span>
        </div>
        <div class="tc-stat-divider"></div>
        <div class="tc-stat">
          <span class="tc-stat-val">${wins}</span>
          <span class="tc-stat-label">Wins</span>
        </div>
        <div class="tc-stat-divider"></div>
        <div class="tc-stat">
          <span class="tc-stat-val">${wr}</span>
          <span class="tc-stat-label">Win Rate</span>
        </div>
      </div>

      <div class="myteam-actions">
        <button type="button" class="cta-btn secondary-btn view-team-btn" data-id="${escapeHtml(team.id)}">View Team</button>
        ${isLeader
          ? `<button type="button" class="cta-btn primary-btn manage-team-btn" data-id="${escapeHtml(team.id)}">Manage Team</button>`
          : `<button type="button" class="cta-btn danger-outline-btn leave-team-btn" data-id="${escapeHtml(team.id)}">Leave Team</button>`}
      </div>
    `;

    card.querySelector('.view-team-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openTeamProfile(team.id);
    });
    card.querySelector('.manage-team-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openTeamProfile(team.id);
      clickTPTab('manage');
    });
    card.querySelector('.leave-team-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      leaveTeam(team.id);
    });

    grid.appendChild(card);
  });
}

// ========== TEAM PROFILE MODAL ==========
let currentTeamId = null;
function openTeamProfile(id) {
  const team = STORE.teams.find(t => t.id === id);
  if (!team) return;
  currentTeamId = id;
  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  const userId = user?.id || 'current_user';
  const isLeader = team.leaderId === userId;
  const members = Array.isArray(team.members) ? team.members : [];
  const isMember = members.some(m => m.userId === userId);
  const stats = team.stats || { matchesPlayed: 0, wins: 0, tournamentsPlayed: 0 };
  const wr = stats.matchesPlayed ? Math.round((stats.wins / stats.matchesPlayed) * 100) : 0;
  const requiredRoles = Array.isArray(team.requiredRoles) ? team.requiredRoles : [];
  const isRecruiting = requiredRoles.length > 0;

  document.getElementById('tp-name').textContent = team.name || 'Squad';
  document.getElementById('tp-game').textContent = team.game || '—';
  document.getElementById('tp-region').textContent = team.region || '—';
  const memberCountEl = document.getElementById('tp-member-count');
  if (memberCountEl) memberCountEl.textContent = `${members.length} player${members.length !== 1 ? 's' : ''}`;

  const recruitBadge = document.getElementById('tp-recruit-badge');
  if (recruitBadge) {
    recruitBadge.textContent = isRecruiting ? 'Recruiting' : 'Roster Full';
    recruitBadge.className = `recruitment-badge ${isRecruiting ? 'recruiting' : 'full'}`;
  }

  document.getElementById('tp-rank-badge').textContent = team.rankRequirement || 'Any Rank';
  document.getElementById('tp-privacy-badge').textContent = (team.privacy || 'public').toUpperCase();
  document.getElementById('tp-level-badge').textContent = `LVL ${team.level || 1}`;
  const currXp = (team.xp || 0) % 100;
  document.getElementById('tp-xp-text').textContent = `${currXp} / 100`;
  document.getElementById('tp-xp-fill').style.width = `${currXp}%`;
  document.getElementById('tp-logo').innerHTML = renderTeamLogoHtml(team, team.name);
  document.getElementById('tps-matches').textContent = stats.matchesPlayed || 0;
  document.getElementById('tps-wins').textContent = stats.wins || 0;
  document.getElementById('tps-winrate').textContent = wr + '%';
  document.getElementById('tps-tournaments').textContent = stats.tournamentsPlayed || 0;
  document.getElementById('tp-description').textContent = team.description || 'No description provided.';

  const overviewGrid = document.getElementById('tp-overview-grid');
  if (overviewGrid) {
    const ovItems = [
      { label: 'Region', val: team.region || 'Global' },
      { label: 'Rank Req.', val: team.rankRequirement || 'Any Rank' },
      { label: 'Visibility', val: (team.privacy || 'public') === 'private' ? 'Private' : 'Public' },
      { label: 'Recruitment', val: isRecruiting ? `Open (${requiredRoles.length} roles)` : 'Roster Full' }
    ];
    overviewGrid.innerHTML = ovItems.map(item => `
      <div class="tp-overview-cell">
        <span class="tp-ov-label">${escapeHtml(item.label)}</span>
        <span class="tp-ov-val">${escapeHtml(item.val)}</span>
      </div>
    `).join('');
  }

  document.getElementById('tp-leader-actions')?.classList.toggle('is-hidden', !isLeader);
  document.getElementById('tp-manage-tab')?.classList.toggle('is-hidden', !isLeader);

  // Roster
  const roster = document.getElementById('tp-roster');
  roster.innerHTML = members.map(m => `
    <div class="roster-member">
      <div class="roster-avatar">${escapeHtml(getInitials(m.username || 'Player'))}</div>
      <div>
        <div class="roster-name">${escapeHtml(m.username || 'Player')} ${m.userId === team.leaderId ? '<span class="roster-leader-tag">Leader</span>':''}</div>
        <div class="roster-role">${escapeHtml(m.role || 'Player')}</div>
      </div>
    </div>`).join('');

  // Required roles (Recruitment info)
  const roleSection = document.getElementById('tp-required-roles-section');
  const roleList = document.getElementById('tp-roles-list');
  if (roleSection && roleList) {
    roleSection.classList.remove('is-hidden');
    if (requiredRoles.length) {
      roleList.innerHTML = requiredRoles.map(r => `<span class="open-role-pill">${escapeHtml(r)}</span>`).join('');
    } else {
      roleList.innerHTML = `<span class="role-none-text">Roster full — no open role requirements right now.</span>`;
    }
  }

  // Achievements
  const achGrid = document.getElementById('tp-achievements-grid');
  const achEmpty = document.getElementById('tp-achievements-empty');
  const achievements = Array.isArray(team.achievements) ? team.achievements : [];
  if (achievements.length) {
    achEmpty.classList.add('hidden');
    achGrid.innerHTML = achievements.map(a => `<div class="achievement-badge"><div class="ach-name">${escapeHtml(a.name)}</div><div class="ach-desc">${escapeHtml(a.desc || '')}</div></div>`).join('');
  } else { achEmpty.classList.remove('hidden'); achGrid.innerHTML = ''; }

  // Match History
  const histList = document.getElementById('tp-match-history');
  const histEmpty = document.getElementById('tp-history-empty');
  const matchHistory = Array.isArray(team.matchHistory) ? team.matchHistory : [];
  if (matchHistory.length) {
    histEmpty.classList.add('hidden');
    histList.innerHTML = matchHistory.map(m => `<div class="match-history-item"><span class="mh-result ${m.result==='win'?'mh-win':'mh-loss'}">${escapeHtml((m.result || 'match').toUpperCase())}</span><span class="mh-map">${escapeHtml(m.map || '—')}</span><span class="mh-score">${escapeHtml(m.score || '—')}</span><span class="mh-date">${escapeHtml(m.date || '')}</span></div>`).join('');
  } else { histEmpty.classList.remove('hidden'); histList.innerHTML = ''; }

  // Activity Feed
  const actList = document.getElementById('tp-activity-feed');
  const actEmpty = document.getElementById('tp-activity-empty');
  const acts = STORE.activities.filter(a => a.teamId === id).slice(0, 20);
  if (acts.length) {
    actEmpty.classList.add('hidden');
    actList.innerHTML = acts.map(a => `<div class="activity-item"><div class="activity-item-msg">${escapeHtml(a.message)}</div><div class="activity-item-time">${escapeHtml(new Date(a.timestamp).toLocaleString())}</div></div>`).join('');
  } else { actEmpty.classList.remove('hidden'); actList.innerHTML = ''; }

  // Footer actions (Join / Leave / Close)
  const joinBtn = document.getElementById('tp-join-btn');
  const leaveBtn = document.getElementById('tp-leave-footer-btn');
  if (isLeader) {
    joinBtn?.classList.add('is-hidden');
    leaveBtn?.classList.add('is-hidden');
  } else if (isMember) {
    joinBtn?.classList.add('is-hidden');
    leaveBtn?.classList.remove('is-hidden');
    if (leaveBtn) {
      leaveBtn.onclick = () => {
        leaveTeam(id);
        closeModal('team-profile-modal');
      };
    }
  } else {
    leaveBtn?.classList.add('is-hidden');
    joinBtn?.classList.remove('is-hidden');
    if (joinBtn) {
      joinBtn.textContent = (team.privacy || 'public') === 'private' ? 'Request to Join' : 'Join Team';
      joinBtn.onclick = () => {
        sendJoinRequest(id);
        closeModal('team-profile-modal');
      };
    }
  }

  // Simulate buttons (leader)
  const simMatch = document.getElementById('tp-sim-match-btn');
  const simTour = document.getElementById('tp-sim-tournament-btn');
  const manualMatch = document.getElementById('tp-manual-match-btn');
  const manualWin = document.getElementById('tp-manual-win-btn');
  if (simMatch) simMatch.onclick = () => simulateMatch(id);
  if (simTour) simTour.onclick = () => simulateTournament(id);
  if (manualMatch) manualMatch.onclick = () => logManualMatch(id, false);
  if (manualWin) manualWin.onclick = () => logManualMatch(id, true);

  // Reset to roster tab & scroll body top
  clickTPTab('roster');
  const scrollBody = document.querySelector('#team-profile-modal .tp-scroll-body');
  if (scrollBody) scrollBody.scrollTop = 0;
  openModal('team-profile-modal');
}

function clickTPTab(name) {
  document.querySelectorAll('.tp-tab').forEach(t => {
    const isSelected = t.dataset.tptab === name;
    t.classList.toggle('active', isSelected);
    t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
  });
  document.querySelectorAll('.tp-tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tptab-' + name)?.classList.add('active');
}

document.querySelectorAll('.tp-tab').forEach(t => t.addEventListener('click', () => clickTPTab(t.dataset.tptab)));

// ========== JOIN REQUEST ==========
function sendJoinRequest(teamId) {
  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  const userId = user?.id || 'current_user';
  const username = user?.username || 'You';
  const team = STORE.teams.find(t => t.id === teamId);
  const existing = STORE.requests.find(r => r.teamId === teamId && r.userId === userId);
  if (existing) { toast('Already sent a request to this team', 'warn'); return; }
  if (team.members.some(m => m.userId === userId)) { toast('You are already a member!', 'warn'); return; }
  const reqs = STORE.requests;
  reqs.push({ id: uid(), teamId, teamName: team.name, teamLogo: team.logo, userId, username, status: 'pending', createdAt: new Date().toISOString() });
  STORE.requests = reqs;
  updateInviteBadge();
  toast(`Join request sent to ${team.name}!`, 'success');
}

// ========== INVITE SYSTEM ==========
function sendInvite(playerId, teamId) {
  const player = MOCK_PLAYERS.find(p => p.id === playerId);
  const team = STORE.teams.find(t => t.id === teamId);
  if (!player || !team) return false;
  const invites = STORE.invites;
  if (invites.find(i => i.playerId === playerId && i.teamId === teamId)) {
    toast('Already invited this player', 'warn');
    return false;
  }
  const leaderMember = (team.members || []).find(m => m.userId === team.leaderId);
  const inviterName = leaderMember?.username || JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null')?.username || 'Team Leader';
  invites.push({
    id: uid(),
    teamId,
    teamName: team.name,
    teamLogo: team.logo,
    game: team.game,
    inviterName,
    playerId,
    playerName: player.username,
    status: 'pending',
    createdAt: new Date().toISOString()
  });
  STORE.invites = invites;
  addNotification(playerId, `You have a new invite to join ${team.name}!`);
  toast(`Invited ${player.username} to ${team.name}`, 'success');
  updateInviteBadge();
  const inviteSearchInput = document.getElementById('invite-search-input');
  if (inviteSearchInput) renderInviteSearch(inviteSearchInput.value, teamId);
  return true;
}

// ========== INVITE SEARCH ==========
function renderInviteSearch(query, teamId) {
  const container = document.getElementById('invite-search-results');
  if (!query.trim()) { container.innerHTML = ''; return; }
  const results = MOCK_PLAYERS.filter(p => p.username.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
  if (!results.length) { container.innerHTML = '<div class="invite-empty-msg">No players found</div>'; return; }
  container.innerHTML = results.map(p => {
    const invited = STORE.invites.find(i => i.playerId === p.id && i.teamId === teamId);
    return `<div class="invite-result-row">
      <div class="invite-result-avatar">${escapeHtml(getInitials(p.username))}</div>
      <span class="invite-result-name">${escapeHtml(p.username)} <span class="invite-result-meta">${escapeHtml(p.role)} · ${escapeHtml(p.rank)}</span></span>
      <button type="button" class="cta-btn ${invited?'secondary-btn':'primary-btn'} invite-result-btn" data-pid="${escapeHtml(p.id)}" ${invited?'disabled':''}>
        ${invited ? 'Invited' : 'Invite'}
      </button>
    </div>`;
  }).join('');
  container.querySelectorAll('.invite-result-btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => sendInvite(btn.dataset.pid, teamId));
  });
}

document.getElementById('invite-search-btn').addEventListener('click', () => {
  const q = document.getElementById('invite-search-input').value;
  if (currentTeamId) renderInviteSearch(q, currentTeamId);
});
document.getElementById('invite-search-input').addEventListener('input', e => {
  if (currentTeamId) renderInviteSearch(e.target.value, currentTeamId);
});

// ========== RENDER INVITES TAB ==========
let currentInviteStatusFilter = 'all';

function renderInvites() {
  const teamsList = STORE.teams;

  // 1. Outgoing join requests sent
  const reqList = document.getElementById('requests-list');
  const reqs = STORE.requests;
  if (reqList) {
    reqList.innerHTML = reqs.length ? reqs.map(r => {
      const team = teamsList.find(t => t.id === r.teamId);
      const gameName = r.game || team?.game || '';
      const dateStr = formatDateShort(r.createdAt);
      const statusText = r.status === 'rejected' ? 'Declined' : (r.status ? r.status.charAt(0).toUpperCase() + r.status.slice(1) : 'Pending');
      return `
        <div class="request-card">
          <div class="invite-logo">${renderTeamLogoHtml(team || { name: r.teamName }, r.teamName)}</div>
          <div class="invite-info">
            <div class="invite-title-row">
              <span class="invite-team-name">${escapeHtml(r.teamName)}</span>
              ${gameName ? `<span class="invite-game-tag">${escapeHtml(gameName)}</span>` : ''}
            </div>
            <div class="invite-meta">
              <span>Join request submitted</span>
              ${dateStr ? `<span class="invite-meta-sep">•</span><span>${escapeHtml(dateStr)}</span>` : ''}
            </div>
          </div>
          <span class="status-badge status-${escapeHtml(r.status || 'pending')}">${escapeHtml(statusText)}</span>
        </div>`;
    }).join('') : `
      <div class="empty-invites">
        <svg class="empty-invites-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"></path><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>
        <span>No join requests sent yet</span>
      </div>`;
  }

  // 2. Team Invitations (Pending, Accepted, Declined states)
  const invList = document.getElementById('invites-list');
  const allInvites = STORE.invites;
  const counts = {
    all: allInvites.length,
    pending: allInvites.filter(i => i.status === 'pending').length,
    accepted: allInvites.filter(i => i.status === 'accepted').length,
    declined: allInvites.filter(i => i.status === 'declined' || i.status === 'rejected').length
  };

  Object.entries(counts).forEach(([key, val]) => {
    const countEl = document.getElementById(`inv-count-${key}`);
    if (countEl) countEl.textContent = val;
  });

  document.querySelectorAll('.inv-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.invStatus === currentInviteStatusFilter);
  });

  let filteredInvites = allInvites.slice();
  if (currentInviteStatusFilter === 'pending') {
    filteredInvites = filteredInvites.filter(i => i.status === 'pending');
  } else if (currentInviteStatusFilter === 'accepted') {
    filteredInvites = filteredInvites.filter(i => i.status === 'accepted');
  } else if (currentInviteStatusFilter === 'declined') {
    filteredInvites = filteredInvites.filter(i => i.status === 'declined' || i.status === 'rejected');
  }

  // Sort pending first, then by newest createdAt
  const statusPriority = { pending: 0, accepted: 1, declined: 2, rejected: 2 };
  filteredInvites.sort((a, b) => {
    const pDiff = (statusPriority[a.status] ?? 3) - (statusPriority[b.status] ?? 3);
    if (pDiff !== 0) return pDiff;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

  if (invList) {
    if (filteredInvites.length) {
      invList.innerHTML = filteredInvites.map(inv => {
        const team = teamsList.find(t => t.id === inv.teamId);
        const gameName = inv.game || team?.game || 'Esports';
        const leaderFromTeam = team?.members?.find(m => m.userId === team.leaderId)?.username;
        const inviterLabel = inv.inviterName || leaderFromTeam || 'Team Captain';
        const dateStr = formatDateShort(inv.createdAt);
        const normStatus = inv.status === 'rejected' ? 'declined' : (inv.status || 'pending');

        const rightControls = normStatus === 'pending'
          ? `
            <div class="invite-actions">
              <button type="button" class="cta-btn primary-btn accept-invite" data-id="${escapeHtml(inv.id)}">Accept</button>
              <button type="button" class="cta-btn danger-outline-btn reject-invite" data-id="${escapeHtml(inv.id)}">Decline</button>
            </div>`
          : `<span class="status-badge status-${escapeHtml(normStatus)}">${normStatus === 'accepted' ? 'Accepted' : 'Declined'}</span>`;

        return `
          <div class="invite-card" id="invite-${escapeHtml(inv.id)}" data-status="${escapeHtml(normStatus)}">
            <div class="invite-logo">${renderTeamLogoHtml(team || { name: inv.teamName }, inv.teamName)}</div>
            <div class="invite-info">
              <div class="invite-title-row">
                <span class="invite-team-name">${escapeHtml(inv.teamName || team?.name || 'Squad')}</span>
                <span class="invite-game-tag">${escapeHtml(gameName)}</span>
              </div>
              <div class="invite-meta">
                <span class="invite-meta-item">Invited by ${escapeHtml(inviterLabel)}</span>
                ${inv.playerName ? `<span class="invite-meta-item">Player: ${escapeHtml(inv.playerName)}</span>` : ''}
                ${dateStr ? `<span class="invite-meta-item">${escapeHtml(dateStr)}</span>` : ''}
              </div>
            </div>
            ${rightControls}
          </div>`;
      }).join('');
    } else {
      const emptyLabels = {
        all: 'No invitations yet',
        pending: 'No pending invitations',
        accepted: 'No accepted invitations',
        declined: 'No declined invitations'
      };
      invList.innerHTML = `
        <div class="empty-invites">
          <svg class="empty-invites-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          <span>${emptyLabels[currentInviteStatusFilter] || 'No invitations'}</span>
        </div>`;
    }
  }

  // 3. Incoming join requests (strictly for teams led by current user)
  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  const userId = user?.id || 'current_user';
  const myLeadTeams = teamsList.filter(t => t.leaderId === userId).map(t => t.id);
  const incoming = STORE.requests.filter(r => myLeadTeams.includes(r.teamId) && r.status === 'pending');
  const inList = document.getElementById('incoming-requests-list');
  if (inList) {
    inList.innerHTML = incoming.length ? incoming.map(r => {
      const team = teamsList.find(t => t.id === r.teamId);
      const dateStr = formatDateShort(r.createdAt);
      return `
        <div class="invite-card" id="req-${escapeHtml(r.id)}">
          <div class="invite-logo"><span class="team-initials">${escapeHtml(getInitials(r.username || 'Player'))}</span></div>
          <div class="invite-info">
            <div class="invite-title-row">
              <span class="invite-team-name">${escapeHtml(r.username)}</span>
              ${team?.game ? `<span class="invite-game-tag">${escapeHtml(team.game)}</span>` : ''}
            </div>
            <div class="invite-meta">
              <span>Wants to join ${escapeHtml(r.teamName)}</span>
              ${dateStr ? `<span class="invite-meta-sep">•</span><span>${escapeHtml(dateStr)}</span>` : ''}
            </div>
          </div>
          <div class="invite-actions">
            <button type="button" class="cta-btn primary-btn accept-req" data-id="${escapeHtml(r.id)}">Accept</button>
            <button type="button" class="cta-btn danger-outline-btn reject-req" data-id="${escapeHtml(r.id)}">Decline</button>
          </div>
        </div>`;
    }).join('') : `
      <div class="empty-invites">
        <svg class="empty-invites-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
        <span>No incoming join requests</span>
      </div>`;
  }

  // Accept/Decline invite listeners
  document.querySelectorAll('.accept-invite').forEach(btn => btn.addEventListener('click', () => {
    const invs = STORE.invites;
    const inv = invs.find(i => i.id === btn.dataset.id);
    if (inv) {
      inv.status = 'accepted';
      STORE.invites = invs;
      toast(`Accepted invitation to ${inv.teamName}`, 'success');
      renderInvites();
    }
  }));

  document.querySelectorAll('.reject-invite').forEach(btn => btn.addEventListener('click', () => {
    const invs = STORE.invites;
    const inv = invs.find(i => i.id === btn.dataset.id);
    if (inv) {
      inv.status = 'declined';
      STORE.invites = invs;
      toast(`Declined invitation from ${inv.teamName}`, 'info');
      renderInvites();
    }
  }));

  // Accept/Decline join request (team leader)
  document.querySelectorAll('.accept-req').forEach(btn => btn.addEventListener('click', () => {
    const reqs = STORE.requests;
    const req = reqs.find(r => r.id === btn.dataset.id);
    if (req) {
      req.status = 'accepted';
      const teams = STORE.teams;
      const team = teams.find(t => t.id === req.teamId);
      if (team && !team.members.some(m => m.userId === req.userId)) {
        team.members.push({ userId: req.userId, username: req.username, role: 'Player', joinedAt: new Date().toISOString() });
        STORE.teams = teams;
      }
      STORE.requests = reqs;
      toast(`${req.username} added to ${req.teamName}`, 'success');
      renderInvites();
      renderMyTeams();
      triggerCurrentFilters();
    }
  }));

  document.querySelectorAll('.reject-req').forEach(btn => btn.addEventListener('click', () => {
    const reqs = STORE.requests;
    const req = reqs.find(r => r.id === btn.dataset.id);
    if (req) {
      req.status = 'rejected';
      STORE.requests = reqs;
      toast('Request declined', 'info');
      renderInvites();
    }
  }));

  updateInviteBadge();
}

function initInvitesAndLeaderboard() {
  document.querySelectorAll('.inv-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentInviteStatusFilter = btn.dataset.invStatus || 'all';
      renderInvites();
    });
  });

  document.getElementById('leaderboard-filter-game')?.addEventListener('change', renderLeaderboard);
}

function updateInviteBadge() {
  const badge = document.getElementById('tab-invites-badge');
  if (!badge) return;
  const count = STORE.invites.filter(i => i.status === 'pending').length + STORE.requests.filter(r => r.status === 'pending').length;
  badge.textContent = count;
  badge.classList.toggle('is-hidden', count === 0);
}

// ========== SMART MATCHING & FIND TEAMMATES ==========
function matchScore(player, profile) {
  let score = 0;
  if (!profile) return Math.floor(Math.random() * 40 + 30);
  if (player.game === profile.game) score += 40;
  if (player.region === profile.region) score += 20;
  const ranks = ['Bronze','Silver','Gold','Platinum','Diamond','Immortal','Radiant','Ace','Conqueror'];
  const pR = ranks.indexOf(profile.rank), plR = ranks.indexOf(player.rank);
  if (Math.abs(pR - plR) <= 1) score += 30;
  else if (Math.abs(pR - plR) <= 2) score += 15;
  if (player.voiceChat === profile.voiceChat) score += 5;
  if (player.playstyle === profile.playstyle) score += 5;
  return Math.min(score, 100);
}

function getMyLedTeams() {
  const userId = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null')?.id || 'current_user';
  return STORE.teams.filter(t => t.leaderId === userId);
}

function isPlayerInvited(playerId, ledTeams) {
  if (!ledTeams || !ledTeams.length) return false;
  const teamIds = ledTeams.map(t => t.id);
  return STORE.invites.some(inv => inv.playerId === playerId && teamIds.includes(inv.teamId));
}

function getCurrentMatchFilters() {
  return {
    search: document.getElementById('find-player-search')?.value.trim() || '',
    game: document.getElementById('match-filter-game')?.value || '',
    region: document.getElementById('match-filter-region')?.value || '',
    rank: document.getElementById('match-filter-rank')?.value || '',
    role: document.getElementById('match-filter-role')?.value || '',
    playstyle: document.getElementById('match-filter-playstyle')?.value || '',
    voice: document.getElementById('match-filter-voice')?.value || '',
    sort: document.getElementById('match-sort')?.value || 'score'
  };
}

function updateMatchFilterVisuals(filters) {
  const sidebarSelects = [
    'match-filter-game',
    'match-filter-region',
    'match-filter-rank',
    'match-filter-role',
    'match-filter-playstyle',
    'match-filter-voice'
  ];

  let activeSidebarCount = 0;
  sidebarSelects.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const active = Boolean(el.value);
    el.classList.toggle('filter-active', active);
    if (active) activeSidebarCount++;
  });

  const mobileCountBadge = document.getElementById('find-mobile-filter-count');
  if (mobileCountBadge) {
    mobileCountBadge.textContent = activeSidebarCount;
    mobileCountBadge.classList.toggle('is-hidden', activeSidebarCount === 0);
  }

  const searchClear = document.getElementById('find-search-clear');
  if (searchClear) {
    searchClear.classList.toggle('is-hidden', !filters.search);
  }

  const chipsContainer = document.getElementById('find-active-chips');
  const clearAllLink = document.getElementById('find-clear-all-link');
  if (!chipsContainer) return;

  const filterLabels = {
    search: 'Search',
    game: 'Game',
    region: 'Region',
    rank: 'Rank',
    role: 'Role',
    playstyle: 'Playstyle',
    voice: 'Voice'
  };

  const filterKeys = ['search', 'game', 'region', 'rank', 'role', 'playstyle', 'voice'];
  const chips = [];
  filterKeys.forEach(key => {
    const val = filters[key];
    if (val) {
      let displayVal = val;
      if (key === 'voice') displayVal = val === 'yes' ? 'Voice On' : 'No Voice';
      chips.push({ key, label: filterLabels[key], val: displayVal });
    }
  });

  if (clearAllLink) {
    clearAllLink.classList.toggle('is-hidden', chips.length === 0);
  }

  if (!chips.length) {
    chipsContainer.innerHTML = '';
    return;
  }

  chipsContainer.innerHTML = chips.map(c => `
    <span class="active-filter-chip" data-filter-key="${c.key}">
      <span class="active-filter-chip-label">${c.label}:</span> ${escapeHtml(c.val)}
      <button type="button" class="active-filter-remove" data-filter-key="${c.key}" aria-label="Remove ${c.label} filter">&times;</button>
    </span>
  `).join('');

  chipsContainer.querySelectorAll('.active-filter-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.filterKey;
      if (key === 'search') {
        const searchEl = document.getElementById('find-player-search');
        if (searchEl) searchEl.value = '';
      } else {
        const selectEl = document.getElementById(`match-filter-${key}`);
        if (selectEl) selectEl.value = '';
      }
      renderPlayers();
    });
  });
}

function showPlayersLoading() {
  const grid = document.getElementById('players-grid');
  if (!grid) return;
  grid.setAttribute('aria-busy', 'true');
  const skeletonMarkup = `
    <div class="player-skeleton-card" aria-hidden="true">
      <div class="psk-row">
        <div class="psk-box psk-avatar"></div>
        <div class="psk-lines">
          <div class="psk-box psk-line-lg"></div>
          <div class="psk-box psk-line-sm"></div>
        </div>
      </div>
      <div class="psk-box psk-stats"></div>
      <div class="psk-pills">
        <div class="psk-box psk-pill"></div>
        <div class="psk-box psk-pill"></div>
      </div>
      <div class="psk-btns">
        <div class="psk-box psk-btn"></div>
        <div class="psk-box psk-btn"></div>
      </div>
    </div>
  `;
  grid.innerHTML = skeletonMarkup.repeat(6);
}

function renderPlayersError(err) {
  const grid = document.getElementById('players-grid');
  if (!grid) return;
  grid.setAttribute('aria-busy', 'false');
  const countLabel = document.getElementById('match-count-label');
  if (countLabel) countLabel.textContent = 'Error loading players';
  grid.innerHTML = `
    <div class="error-players-state" role="alert">
      <div class="empty-players-icon">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h4 class="empty-players-title">Unable to load teammates</h4>
      <p class="empty-players-sub">${escapeHtml(err?.message || 'An unexpected issue occurred while loading player records.')}</p>
      <button type="button" class="cta-btn secondary-btn" id="players-retry-btn">Try Again</button>
    </div>
  `;
  document.getElementById('players-retry-btn')?.addEventListener('click', renderPlayers);
}

function openPlayerDetailModal(playerId) {
  const player = MOCK_PLAYERS.find(item => item.id === playerId);
  if (!player) return;

  const modal = document.getElementById('view-player-modal');
  if (!modal) return;

  const profile = STORE.profile;
  const safeName = player.username || 'Unknown Player';
  const hasOnline = typeof player.online === 'boolean';
  const hasKd = typeof player.kd === 'number' && Number.isFinite(player.kd);
  const hasWr = typeof player.winRate === 'number' && Number.isFinite(player.winRate);
  const score = matchScore(player, profile);

  document.getElementById('vp-avatar').textContent = getInitials(safeName);
  document.getElementById('vp-username').textContent = safeName;

  const statusBadge = document.getElementById('vp-status-badge');
  if (hasOnline) {
    statusBadge.className = `vp-status-badge ${player.online ? 'online' : 'offline'}`;
    statusBadge.textContent = player.online ? 'Online' : 'Offline';
  } else {
    statusBadge.className = 'vp-status-badge is-hidden';
  }

  document.getElementById('vp-sub').textContent = `${player.game || 'Unspecified'} · ${player.role || 'Flex'}`;
  document.getElementById('vp-kd').textContent = hasKd ? player.kd.toFixed(1) : '—';
  document.getElementById('vp-wr').textContent = hasWr ? `${player.winRate}%` : '—';
  document.getElementById('vp-rank').textContent = player.rank || 'Unranked';

  const voiceLabel = player.voiceChat === 'yes' ? 'Available' : (player.voiceChat === 'no' ? 'No Voice Chat' : 'Not specified');
  const compatText = (profile && profile.game) ? `${score}%` : 'Profile incomplete';

  const details = [
    { label: 'Region', val: player.region || 'Not specified' },
    { label: 'Playstyle', val: player.playstyle || 'Not specified' },
    { label: 'Voice Chat', val: voiceLabel },
    { label: 'Language', val: player.language || 'Not specified' },
    { label: 'Preferred Time', val: player.playTime || 'Not specified' },
    { label: 'Match Compatibility', val: compatText }
  ];

  document.getElementById('vp-details-list').innerHTML = details.map(d => `
    <div class="vp-detail-item">
      <span class="vp-detail-label">${escapeHtml(d.label)}</span>
      <span class="vp-detail-val">${escapeHtml(d.val)}</span>
    </div>
  `).join('');

  const myTeams = getMyLedTeams();
  const teamSelectWrap = document.getElementById('vp-team-select-wrap');
  const teamSelect = document.getElementById('vp-team-select');
  const inviteBtn = document.getElementById('vp-invite-btn');

  if (myTeams.length > 1) {
    teamSelect.innerHTML = myTeams.map(t => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (${escapeHtml(t.game)})</option>`).join('');
    teamSelectWrap.classList.remove('is-hidden');
  } else {
    teamSelectWrap.classList.add('is-hidden');
  }

  const updateModalInviteBtn = () => {
    const selectedTeamId = myTeams.length > 1 ? teamSelect.value : myTeams[0]?.id;
    const invitedForTeam = selectedTeamId ? STORE.invites.some(i => i.playerId === player.id && i.teamId === selectedTeamId) : false;
    inviteBtn.textContent = invitedForTeam ? 'Invited' : 'Send Invite';
    inviteBtn.disabled = invitedForTeam;
  };

  if (myTeams.length > 1) {
    teamSelect.onchange = updateModalInviteBtn;
  }
  updateModalInviteBtn();

  inviteBtn.onclick = () => {
    const currentTeams = getMyLedTeams();
    if (!currentTeams.length) {
      toast('Create or lead a team first to invite teammates', 'warn');
      return;
    }
    const targetTeamId = currentTeams.length > 1 ? teamSelect.value : currentTeams[0].id;
    if (sendInvite(player.id, targetTeamId)) {
      updateModalInviteBtn();
      renderPlayers();
    }
  };

  openModal('view-player-modal');
}

function renderPlayers() {
  const grid = document.getElementById('players-grid');
  if (!grid) return;

  try {
    if (typeof MOCK_PLAYERS === 'undefined' || !Array.isArray(MOCK_PLAYERS)) {
      throw new Error('Player dataset could not be loaded.');
    }

    const profile = STORE.profile;
    const filters = getCurrentMatchFilters();
    updateMatchFilterVisuals(filters);

    let players = MOCK_PLAYERS.slice();

    if (filters.search) {
      const q = filters.search.toLowerCase();
      players = players.filter(p =>
        [p.username, p.game, p.role, p.region, p.rank, p.playstyle, p.language]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }

    if (filters.game) players = players.filter(p => p.game === filters.game);
    if (filters.region) players = players.filter(p => p.region === filters.region);
    if (filters.rank) players = players.filter(p => p.rank === filters.rank);
    if (filters.role) players = players.filter(p => p.role === filters.role);
    if (filters.playstyle) players = players.filter(p => p.playstyle === filters.playstyle);
    if (filters.voice) players = players.filter(p => p.voiceChat === filters.voice);

    const ranksOrder = ['Bronze','Silver','Gold','Platinum','Diamond','Immortal','Radiant','Ace','Conqueror'];
    players = players.map(p => ({ ...p, score: matchScore(p, profile) }));

    players.sort((a, b) => {
      switch (filters.sort) {
        case 'online':
          return ((b.online === true ? 1 : 0) - (a.online === true ? 1 : 0)) || (b.score - a.score);
        case 'kd':
          return (typeof b.kd === 'number' ? b.kd : -1) - (typeof a.kd === 'number' ? a.kd : -1);
        case 'winRate':
          return (typeof b.winRate === 'number' ? b.winRate : -1) - (typeof a.winRate === 'number' ? a.winRate : -1);
        case 'rank':
          return ranksOrder.indexOf(b.rank || '') - ranksOrder.indexOf(a.rank || '');
        case 'name':
          return (a.username || '').localeCompare(b.username || '');
        case 'score':
        default:
          return b.score - a.score;
      }
    });

    const countLabel = document.getElementById('match-count-label');
    if (countLabel) {
      countLabel.textContent = `${players.length} player${players.length !== 1 ? 's' : ''} found`;
    }

    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = '';

    if (!players.length) {
      const hasAnyFilter = Boolean(filters.search || filters.game || filters.region || filters.rank || filters.role || filters.playstyle || filters.voice);
      grid.innerHTML = `
        <div class="empty-players-state">
          <div class="empty-players-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <line x1="17" y1="8" x2="23" y2="14"></line>
              <line x1="23" y1="8" x2="17" y2="14"></line>
            </svg>
          </div>
          <h4 class="empty-players-title">No matching teammates found</h4>
          <p class="empty-players-sub">${hasAnyFilter ? 'Try broadening or resetting your search and match filters.' : 'No players are currently available in the directory.'}</p>
          ${hasAnyFilter ? '<button type="button" class="cta-btn secondary-btn" id="empty-players-reset-btn">Reset Filters</button>' : ''}
        </div>
      `;
      document.getElementById('empty-players-reset-btn')?.addEventListener('click', window.resetMatchFilters);
      updateProfileCard();
      return;
    }

    const myTeams = getMyLedTeams();
    const hasProfile = Boolean(profile && profile.game);

    players.forEach(p => {
      const safeName = p.username || 'Player';
      const initials = getInitials(safeName);
      const hasOnline = typeof p.online === 'boolean';
      const hasKd = typeof p.kd === 'number' && Number.isFinite(p.kd);
      const hasWr = typeof p.winRate === 'number' && Number.isFinite(p.winRate);
      const gameText = p.game || 'Unspecified';
      const roleText = p.role || 'Flex';
      const rankText = p.rank || 'Unranked';
      const regionText = p.region || 'Unspecified';
      const voiceText = p.voiceChat === 'yes' ? 'Voice On' : (p.voiceChat === 'no' ? 'No Voice' : null);
      const alreadyInvited = isPlayerInvited(p.id, myTeams);

      const card = document.createElement('div');
      card.className = 'player-card';
      card.dataset.pid = p.id;

      card.innerHTML = `
        <div class="player-card-header">
          <div class="player-avatar-wrap">
            <div class="player-avatar">${escapeHtml(initials)}</div>
            ${hasOnline ? `<span class="player-status-dot ${p.online ? 'online' : 'offline'}" title="${p.online ? 'Online' : 'Offline'}"></span>` : ''}
          </div>
          <div class="player-info-meta">
            <h4 class="player-name" title="${escapeHtml(safeName)}">${escapeHtml(safeName)}</h4>
            <div class="player-game-row">
              <span class="player-primary-game">${escapeHtml(gameText)}</span>
              <span class="player-meta-bullet">•</span>
              <span class="player-meta-role">${escapeHtml(roleText)}</span>
            </div>
          </div>
          ${hasOnline ? `
            <div class="player-card-badge-wrap">
              <span class="player-presence-badge ${p.online ? 'online' : 'offline'}">${p.online ? 'Online' : 'Offline'}</span>
            </div>
          ` : ''}
        </div>

        <div class="player-stats-compact">
          <div class="player-stat-col">
            <span class="player-stat-val">${hasKd ? p.kd.toFixed(1) : '—'}</span>
            <span class="player-stat-label">K/D</span>
          </div>
          <div class="player-stat-divider"></div>
          <div class="player-stat-col">
            <span class="player-stat-val">${hasWr ? `${p.winRate}%` : '—'}</span>
            <span class="player-stat-label">Win %</span>
          </div>
          <div class="player-stat-divider"></div>
          <div class="player-stat-col">
            <span class="player-stat-val" title="${escapeHtml(rankText)}">${escapeHtml(rankText)}</span>
            <span class="player-stat-label">Rank</span>
          </div>
        </div>

        <div class="player-card-meta">
          <span class="player-meta-pill" title="Region">${escapeHtml(regionText)}</span>
          ${p.playstyle ? `<span class="player-meta-pill" title="Playstyle">${escapeHtml(p.playstyle)}</span>` : ''}
          ${voiceText ? `<span class="player-meta-pill ${p.voiceChat === 'yes' ? 'pref-vc-yes' : 'pref-vc-no'}" title="Voice Chat Preference">${escapeHtml(voiceText)}</span>` : ''}
        </div>

        <div class="player-compat-subtle">
          <span>Compatibility</span>
          <span class="compat-subtle-val">${hasProfile ? `${p.score}%` : 'Set profile'}</span>
        </div>

        <div class="player-card-actions">
          <button type="button" class="cta-btn secondary-btn view-player-btn" data-pid="${escapeHtml(p.id)}">View Profile</button>
          <button type="button" class="cta-btn primary-btn send-invite-player-btn ${alreadyInvited ? 'is-invited' : ''}" data-pid="${escapeHtml(p.id)}" ${alreadyInvited ? 'disabled' : ''}>
            ${alreadyInvited ? 'Invited' : 'Send Invite'}
          </button>
        </div>
      `;

      card.querySelector('.view-player-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openPlayerDetailModal(p.id);
      });

      card.querySelector('.send-invite-player-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const currentLedTeams = getMyLedTeams();
        if (!currentLedTeams.length) {
          toast('Create or lead a team first to invite teammates', 'warn');
          return;
        }
        if (sendInvite(p.id, currentLedTeams[0].id)) {
          renderPlayers();
        }
      });

      grid.appendChild(card);
    });

    updateProfileCard();
  } catch (err) {
    renderPlayersError(err);
  }
}

window.resetMatchFilters = function() {
  const searchEl = document.getElementById('find-player-search');
  if (searchEl) searchEl.value = '';
  [
    'match-filter-game',
    'match-filter-region',
    'match-filter-rank',
    'match-filter-role',
    'match-filter-playstyle',
    'match-filter-voice'
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  renderPlayers();
};

function updateProfileCard() {
  const p = STORE.profile;
  const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
  const usernameDisplay = document.getElementById('profile-username-display');
  const avatarDisplay = document.getElementById('profile-avatar-display');
  const gameTagDisplay = document.getElementById('profile-game-tag-display');
  const completionVal = document.getElementById('profile-completion-val');
  const completionFill = document.getElementById('profile-completion-fill');
  const kdEl = document.getElementById('ps-kd');
  const wrEl = document.getElementById('ps-wr');
  const rankEl = document.getElementById('ps-rank');

  const safeName = (p?.displayName && p.displayName.trim()) || user?.username || 'Guest Player';
  if (usernameDisplay) usernameDisplay.textContent = safeName;
  if (avatarDisplay) {
    if (p?.avatarData) {
      avatarDisplay.innerHTML = `<img src="${escapeHtml(p.avatarData)}" alt="${escapeHtml(safeName)} avatar">`;
    } else {
      avatarDisplay.textContent = getInitials(safeName);
    }
  }

  if (p && p.game) {
    if (gameTagDisplay) gameTagDisplay.textContent = `${p.game} · ${p.role || 'Flex'}`;
    if (kdEl) kdEl.textContent = p.kd ? Number(p.kd).toFixed(1) : '—';
    if (wrEl) wrEl.textContent = p.winRate ? `${p.winRate}%` : '—';
    if (rankEl) rankEl.textContent = p.rank || '—';

    let filled = 0;
    const fields = [p.game, p.rank, p.role, p.playstyle, p.region, p.kd, p.winRate];
    fields.forEach(f => { if (f) filled++; });
    const pct = Math.round((filled / fields.length) * 100);

    if (completionVal) {
      completionVal.textContent = pct === 100 ? 'Complete' : `${pct}% Setup`;
      completionVal.classList.toggle('is-complete', pct === 100);
      completionVal.classList.toggle('is-incomplete', pct < 100);
    }
    if (completionFill) {
      completionFill.style.width = `${pct}%`;
      completionFill.classList.toggle('is-complete', pct === 100);
      completionFill.classList.toggle('is-incomplete', pct < 100);
    }

    const tags = document.getElementById('profile-tags-display');
    if (tags) {
      const vcLabel = p.voiceChat === 'yes' ? 'Voice On' : (p.voiceChat === 'no' ? 'No Voice' : '');
      const items = [p.region, p.playstyle, p.language, p.playtime, vcLabel].filter(Boolean);
      tags.innerHTML = items.map(t => `<span class="profile-tag">${escapeHtml(t)}</span>`).join('');
    }
  } else {
    if (gameTagDisplay) gameTagDisplay.textContent = 'Profile Incomplete';
    if (kdEl) kdEl.textContent = '—';
    if (wrEl) wrEl.textContent = '—';
    if (rankEl) rankEl.textContent = '—';
    if (completionVal) {
      completionVal.textContent = 'Needs Setup';
      completionVal.classList.remove('is-complete');
      completionVal.classList.add('is-incomplete');
    }
    if (completionFill) {
      completionFill.style.width = '20%';
      completionFill.classList.remove('is-complete');
      completionFill.classList.add('is-incomplete');
    }
    const tags = document.getElementById('profile-tags-display');
    if (tags) {
      tags.innerHTML = `<span class="profile-tag-hint">Set your game, rank, and comms preferences to calibrate matches.</span>`;
    }
  }
}

function initFindTeammates() {
  let searchDebounce;
  const searchInput = document.getElementById('find-player-search');
  const searchClear = document.getElementById('find-search-clear');
  const sortSelect = document.getElementById('match-sort');
  const resetBtn = document.getElementById('match-reset-btn');
  const clearAllLink = document.getElementById('find-clear-all-link');
  const refreshBtn = document.getElementById('refresh-matches-btn');
  const mobileToggle = document.getElementById('find-mobile-filter-toggle');
  const filterPanel = document.getElementById('match-controls-panel');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(renderPlayers, 200);
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      renderPlayers();
      searchInput?.focus();
    });
  }

  [
    'match-filter-game',
    'match-filter-region',
    'match-filter-rank',
    'match-filter-role',
    'match-filter-playstyle',
    'match-filter-voice',
    'match-sort'
  ].forEach(id => {
    document.getElementById(id)?.addEventListener('change', renderPlayers);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      window.resetMatchFilters();
      toast('Match filters reset', 'info');
    });
  }

  if (clearAllLink) {
    clearAllLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.resetMatchFilters();
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      if (window.innerWidth <= 980 && filterPanel?.classList.contains('is-open')) {
        filterPanel.classList.remove('is-open');
        mobileToggle?.setAttribute('aria-expanded', 'false');
      }
      showPlayersLoading();
      setTimeout(renderPlayers, 180);
    });
  }

  if (mobileToggle && filterPanel) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = filterPanel.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

}

// ========== AUTO FILL ==========
function initAutoFill() {
  const triggerBtn = document.getElementById('autofill-trigger-btn');
  const drawer = document.getElementById('autofill-drawer');
  const results = document.getElementById('autofill-results');
  const closeBtn = document.getElementById('autofill-drawer-close');
  if (!triggerBtn || !drawer || !results) return;

  triggerBtn.addEventListener('click', () => {
    const profile = STORE.profile;
    drawer.classList.remove('hidden');
    triggerBtn.setAttribute('aria-expanded', 'true');
    drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    const matchingTeams = STORE.teams.filter(t => t.recruiting !== false && t.requiredRoles && t.requiredRoles.length > 0);
    if (!matchingTeams.length) {
      results.innerHTML = '<div class="autofill-empty-msg">No teams actively recruiting right now.</div>';
      return;
    }

    results.innerHTML = matchingTeams.slice(0, 4).map(team => {
      const score = profile
        ? (team.game === profile.game ? 50 : 20) + (team.region === profile.region ? 30 : 0) + (team.requiredRoles.includes(profile.role) ? 20 : 0)
        : 65;
      return `
        <div class="team-card">
          <div class="team-card-body">
            <div class="autofill-card-head">
              <div class="team-card-logo autofill-card-logo">${renderTeamLogoHtml(team, team.name)}</div>
              <div class="autofill-card-title-wrap">
                <div class="team-card-name autofill-card-name">${escapeHtml(team.name)}</div>
                <div class="team-card-game">${escapeHtml(team.game || 'Esports')}</div>
              </div>
            </div>
            <div class="match-score-bar">
              <div class="match-score-bar-label"><span>Compatibility</span><span>${score}%</span></div>
              <div class="match-score-track"><div class="match-score-fill" style="width:${score}%"></div></div>
            </div>
            <div class="autofill-card-roles">${team.requiredRoles.slice(0, 3).map(r => `<span class="role-pill">${escapeHtml(r)}</span>`).join('')}</div>
            <button type="button" class="cta-btn primary-btn btn-full-sm autofill-join-btn" data-team-id="${escapeHtml(team.id)}">Request to Join</button>
          </div>
        </div>
      `;
    }).join('');

    results.querySelectorAll('.autofill-join-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sendJoinRequest(btn.dataset.teamId);
        drawer.classList.add('hidden');
        triggerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.add('hidden');
      triggerBtn.setAttribute('aria-expanded', 'false');
      triggerBtn.focus({ preventScroll: true });
    });
  }
}

// ========== SIMULATE MATCH / TOURNAMENT ==========
function simulateMatch(teamId) {
  const teams = STORE.teams;
  const team = teams.find(t => t.id === teamId);
  if (!team) return;
  const win = Math.random() > 0.4;
  team.stats.matchesPlayed++;
  if (win) team.stats.wins++;
  const maps = { Valorant:['Bind','Ascent','Haven','Icebox','Pearl'], BGMI:['Erangel','Miramar','Sanhok','Vikendi'], CS2:['Mirage','Dust 2','Inferno','Overpass'], 'Free Fire':['Bermuda','Purgatory','Alpine'], 'COD Mobile':['Standoff','Raid','Crossfire'] };
  const mapList = maps[team.game] || ['Map'];
  const map = mapList[Math.floor(Math.random() * mapList.length)];
  const score = team.game === 'BGMI' || team.game === 'Free Fire' ? (win ? '#1 Finish' : `#${Math.floor(Math.random() * 10 + 2)} Place`) : `${win ? 13 : Math.floor(Math.random() * 12 + 1)}-${win ? Math.floor(Math.random() * 12 + 1) : 13}`;
  if (!team.matchHistory) team.matchHistory = [];
  team.matchHistory.unshift({ result: win ? 'win' : 'loss', map, score, date: new Date().toISOString().split('T')[0] });
  checkAchievements(team);
  STORE.teams = teams;
  triggerCurrentFilters();
  renderMyTeams();
  renderLeaderboard();
  toast(win ? `Match won on ${map}` : `Match lost on ${map}`, win ? 'success' : 'warn');
  openTeamProfile(teamId);
}

function simulateTournament(teamId) {
  const teams = STORE.teams;
  const team = teams.find(t => t.id === teamId);
  if (!team) return;
  team.stats.tournamentsPlayed++;
  const won = Math.random() > 0.5;
  if (won && !team.achievements.find(a => a.name === 'Tournament Victor')) {
    team.achievements.push({ icon: '', name: 'Tournament Victor', desc: 'Won a tournament' });
  }
  STORE.teams = teams;
  triggerCurrentFilters();
  renderMyTeams();
  renderLeaderboard();
  toast(won ? 'Tournament victory logged — achievement unlocked' : 'Tournament run completed', won ? 'success' : 'info');
  openTeamProfile(teamId);
}

function logManualMatch(teamId, win) {
  const xpObj = win ? 30 : 15;
  addSquadXP(teamId, xpObj);
  addUserXP(xpObj);
  addActivity(teamId, win ? 'Team logged a ranked match victory.' : 'Team logged a competitive match.');
  renderLeaderboard();
  renderMyTeams();
  toast(`Match logged: +${xpObj} XP`, 'success');
  openTeamProfile(teamId);
}

function checkAchievements(team) {
  const achs = team.achievements || [];
  if (team.stats.wins >= 1 && !achs.find(a => a.name === 'First Blood')) achs.push({ icon: '', name: 'First Blood', desc: 'First match win' });
  if (team.stats.matchesPlayed >= 10 && !achs.find(a => a.name === 'Veteran')) achs.push({ icon: '', name: 'Veteran', desc: '10+ matches played' });
  if (team.stats.matchesPlayed >= 25 && !achs.find(a => a.name === 'Elite')) achs.push({ icon: '', name: 'Elite', desc: '25+ matches played' });
  const wr = team.stats.matchesPlayed ? (team.stats.wins / team.stats.matchesPlayed) * 100 : 0;
  if (wr >= 70 && team.stats.matchesPlayed >= 5 && !achs.find(a => a.name === 'Dominant')) achs.push({ icon: '', name: 'Dominant', desc: '70%+ win rate' });
  team.achievements = achs;
}

// ========== CREATE TEAM MODAL ==========
function initCreateTeam() {
  const form = document.getElementById('create-team-form');
  const nameInput = document.getElementById('ct-name');
  const nameCount = document.getElementById('ct-name-count');
  const nameError = document.getElementById('ct-name-error');
  const gameSelect = document.getElementById('ct-game');
  const gameError = document.getElementById('ct-game-error');
  const descInput = document.getElementById('ct-desc');
  const descCount = document.getElementById('ct-desc-count');
  const logoArea = document.getElementById('logo-upload-area');
  const logoPreview = document.getElementById('logo-preview');
  const logoInput = document.getElementById('ct-logo');
  const logoControls = document.getElementById('ct-logo-controls');
  const logoChangeBtn = document.getElementById('ct-logo-change-btn');
  const logoRemoveBtn = document.getElementById('ct-logo-remove-btn');
  const logoError = document.getElementById('ct-logo-error');
  const recruitOpenBtn = document.getElementById('ct-recruit-open');
  const recruitClosedBtn = document.getElementById('ct-recruit-closed');
  const roleChipsWrap = document.getElementById('role-chips');
  const roleChips = document.querySelectorAll('.role-chip');
  const cancelBtn = document.getElementById('ct-cancel-btn');
  const submitBtn = document.getElementById('ct-submit-btn');

  if (!form || !nameInput || !gameSelect) return;

  let selectedPrivacy = 'public';
  let isRecruiting = true;
  let logoData = null;
  let isSubmitting = false;
  const selectedRoles = new Set();

  const DEFAULT_LOGO_SVG = `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg><span>Click or drag image to upload (PNG, JPG, WebP up to 2MB)</span>`;

  function setFieldError(controlEl, errorEl, msg) {
    if (errorEl) errorEl.textContent = msg || '';
    const group = controlEl?.closest('.form-group');
    if (group) group.classList.toggle('has-error', Boolean(msg));
    if (controlEl) controlEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function updateCounters() {
    if (nameCount) nameCount.textContent = `${nameInput.value.length} / 32`;
    if (descCount && descInput) descCount.textContent = `${descInput.value.length} / 240`;
  }

  function setRecruitingState(open) {
    isRecruiting = Boolean(open);
    recruitOpenBtn?.classList.toggle('active', isRecruiting);
    recruitClosedBtn?.classList.toggle('active', !isRecruiting);
    roleChipsWrap?.classList.toggle('is-disabled', !isRecruiting);
    roleChipsWrap?.setAttribute('aria-disabled', String(!isRecruiting));
    roleChips.forEach(chip => {
      chip.disabled = !isRecruiting;
      if (!isRecruiting) {
        chip.classList.remove('selected');
      }
    });
    if (!isRecruiting) selectedRoles.clear();
  }

  function clearLogo() {
    logoData = null;
    if (logoInput) logoInput.value = '';
    if (logoPreview) logoPreview.innerHTML = DEFAULT_LOGO_SVG;
    logoControls?.classList.add('is-hidden');
    if (logoError) logoError.textContent = '';
  }

  function handleLogoFile(file) {
    if (!file) return;
    if (logoError) logoError.textContent = '';
    const isImage = file.type ? file.type.startsWith('image/') : /\.(png|jpe?g|webp|gif|svg)$/i.test(file.name);
    if (!isImage) {
      if (logoError) logoError.textContent = 'Please select an image file (PNG, JPG, WebP, or GIF).';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      if (logoError) logoError.textContent = 'Logo image must be 2MB or smaller.';
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      logoData = ev.target?.result || null;
      if (logoPreview && logoData) {
        logoPreview.innerHTML = '';
        const img = document.createElement('img');
        img.src = logoData;
        img.alt = 'Team Logo Preview';
        const caption = document.createElement('span');
        caption.textContent = file.name || 'Team logo ready';
        logoPreview.appendChild(img);
        logoPreview.appendChild(caption);
      }
      logoControls?.classList.remove('is-hidden');
      if (logoInput) logoInput.value = '';
    };
    reader.readAsDataURL(file);
  }

  function resetCreateTeamForm() {
    form.reset();
    selectedPrivacy = 'public';
    document.querySelectorAll('[data-privacy]').forEach(b => {
      b.classList.toggle('active', b.dataset.privacy === 'public');
    });
    setRecruitingState(true);
    clearLogo();
    setFieldError(nameInput, nameError, '');
    setFieldError(gameSelect, gameError, '');
    updateCounters();
    isSubmitting = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Team';
    }
    if (cancelBtn) cancelBtn.disabled = false;
  }

  window._prepareCreateTeamModal = () => {
    setFieldError(nameInput, nameError, '');
    setFieldError(gameSelect, gameError, '');
    if (logoError) logoError.textContent = '';
    updateCounters();
    setRecruitingState(isRecruiting);
  };

  nameInput.addEventListener('input', () => {
    updateCounters();
    if (nameInput.value.trim().length >= 2) {
      setFieldError(nameInput, nameError, '');
    }
  });

  gameSelect.addEventListener('change', () => {
    if (gameSelect.value) {
      setFieldError(gameSelect, gameError, '');
    }
  });

  if (descInput) {
    descInput.addEventListener('input', updateCounters);
  }

  document.querySelectorAll('[data-privacy]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-privacy]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPrivacy = btn.dataset.privacy;
    });
  });

  recruitOpenBtn?.addEventListener('click', () => setRecruitingState(true));
  recruitClosedBtn?.addEventListener('click', () => setRecruitingState(false));

  roleChips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (!isRecruiting) return;
      chip.classList.toggle('selected');
      if (chip.classList.contains('selected')) selectedRoles.add(chip.dataset.role);
      else selectedRoles.delete(chip.dataset.role);
    });
  });

  if (logoArea && logoInput) {
    logoArea.addEventListener('click', () => logoInput.click());
    logoArea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        logoInput.click();
      }
    });
    ['dragenter', 'dragover'].forEach(evt => {
      logoArea.addEventListener(evt, (e) => {
        e.preventDefault();
        logoArea.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      logoArea.addEventListener(evt, (e) => {
        e.preventDefault();
        logoArea.classList.remove('is-dragover');
      });
    });
    logoArea.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleLogoFile(file);
    });
    logoInput.addEventListener('change', () => {
      const file = logoInput.files?.[0];
      if (file) handleLogoFile(file);
    });
  }

  logoChangeBtn?.addEventListener('click', () => logoInput?.click());
  logoRemoveBtn?.addEventListener('click', clearLogo);

  cancelBtn?.addEventListener('click', () => {
    resetCreateTeamForm();
    closeModal('create-team-modal');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = nameInput.value.trim();
    const game = gameSelect.value;
    let firstInvalid = null;

    if (!name) {
      setFieldError(nameInput, nameError, 'Team name is required.');
      firstInvalid = firstInvalid || nameInput;
    } else if (name.length < 2) {
      setFieldError(nameInput, nameError, 'Team name must be at least 2 characters.');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    if (!game) {
      setFieldError(gameSelect, gameError, 'Please select a primary game.');
      firstInvalid = firstInvalid || gameSelect;
    } else {
      setFieldError(gameSelect, gameError, '');
    }

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: true });
      return;
    }

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating Team…';
    }
    if (cancelBtn) cancelBtn.disabled = true;

    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
      const leaderId = user?.id || 'current_user';
      const leaderName = STORE.profile?.displayName || user?.username || 'You';
      const team = {
        id: uid(),
        name,
        game,
        logo: '',
        logoData,
        description: descInput ? descInput.value.trim() : '',
        recruiting: isRecruiting,
        requiredRoles: isRecruiting ? [...selectedRoles] : [],
        rankRequirement: document.getElementById('ct-rank')?.value || 'Any Rank',
        region: document.getElementById('ct-region')?.value || 'Global',
        privacy: selectedPrivacy,
        leaderId,
        members: [{ userId: leaderId, username: leaderName, role: 'IGL', joinedAt: new Date().toISOString() }],
        stats: { matchesPlayed: 0, wins: 0, tournamentsPlayed: 0 },
        achievements: [{ icon: '', name: 'New Squad', desc: 'Team created' }],
        matchHistory: [],
        createdAt: new Date().toISOString()
      };
      const teams = STORE.teams;
      teams.unshift(team);
      STORE.teams = teams;
      resetCreateTeamForm();
      closeModal('create-team-modal');
      triggerCurrentFilters();
      renderMyTeams();
      renderLeaderboard();
      toast(`Team "${name}" created locally in this browser.`, 'success');
    }, 180);
  });

  updateCounters();
}

// ========== PLAYER PROFILE MODAL ==========
function initPlayerProfile() {
  const form = document.getElementById('player-profile-form');
  const avatarPreview = document.getElementById('pp-avatar-preview');
  const avatarUploadBtn = document.getElementById('pp-avatar-upload-btn');
  const avatarRemoveBtn = document.getElementById('pp-avatar-remove-btn');
  const avatarInput = document.getElementById('pp-avatar-input');
  const avatarError = document.getElementById('pp-avatar-error');
  const displayNameInput = document.getElementById('pp-displayname');
  const nameCount = document.getElementById('pp-name-count');
  const accountNotice = document.getElementById('pp-account-notice');
  const gameSelect = document.getElementById('pp-game');
  const gameError = document.getElementById('pp-game-error');
  const kdInput = document.getElementById('pp-kd');
  const kdError = document.getElementById('pp-kd-error');
  const winrateInput = document.getElementById('pp-winrate');
  const winrateError = document.getElementById('pp-winrate-error');
  const cancelBtn = document.getElementById('pp-cancel-btn');
  const submitBtn = document.getElementById('pp-submit-btn');

  if (!form || !gameSelect) return;

  let selectedVC = 'yes';
  let avatarData = null;
  let isSubmitting = false;

  function setFieldError(controlEl, errorEl, msg) {
    if (errorEl) errorEl.textContent = msg || '';
    const group = controlEl?.closest('.form-group');
    if (group) group.classList.toggle('has-error', Boolean(msg));
    if (controlEl) controlEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function renderAvatarPreview() {
    if (!avatarPreview) return;
    const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
    const nameVal = displayNameInput?.value.trim() || user?.username || 'Guest Player';
    if (avatarData) {
      avatarPreview.innerHTML = '';
      const img = document.createElement('img');
      img.src = avatarData;
      img.alt = `${nameVal} avatar preview`;
      avatarPreview.appendChild(img);
    } else {
      avatarPreview.innerHTML = `<span class="team-initials">${escapeHtml(getInitials(nameVal))}</span>`;
    }
    avatarRemoveBtn?.classList.toggle('is-hidden', !avatarData);
  }

  function updateNameCounter() {
    if (nameCount && displayNameInput) {
      nameCount.textContent = `${displayNameInput.value.length} / 24`;
    }
  }

  function syncPlayerProfileForm() {
    const p = STORE.profile || {};
    const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');

    if (accountNotice) {
      accountNotice.textContent = user?.username
        ? `Signed in as ${user.username}. Profile edits save locally in this browser.`
        : 'Guest session — profile edits and avatar save locally in this browser only.';
    }

    if (displayNameInput) {
      displayNameInput.value = p.displayName || user?.username || '';
    }
    avatarData = p.avatarData || null;
    if (avatarInput) avatarInput.value = '';
    if (avatarError) avatarError.textContent = '';

    ['game', 'rank', 'role', 'playstyle', 'region', 'language', 'playtime'].forEach(k => {
      const el = document.getElementById(`pp-${k}`);
      if (el) el.value = p[k] || '';
    });

    if (kdInput) kdInput.value = p.kd ? p.kd : '';
    if (winrateInput) winrateInput.value = p.winRate ? p.winRate : '';

    selectedVC = p.voiceChat || 'yes';
    document.querySelectorAll('[data-vc]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.vc === selectedVC);
    });

    setFieldError(gameSelect, gameError, '');
    setFieldError(kdInput, kdError, '');
    setFieldError(winrateInput, winrateError, '');
    updateNameCounter();
    renderAvatarPreview();

    isSubmitting = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Save Profile';
    }
    if (cancelBtn) cancelBtn.disabled = false;
  }

  window._syncPlayerProfileForm = syncPlayerProfileForm;

  document.querySelectorAll('[data-vc]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-vc]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedVC = btn.dataset.vc;
    });
  });

  displayNameInput?.addEventListener('input', () => {
    updateNameCounter();
    if (!avatarData) renderAvatarPreview();
  });

  avatarUploadBtn?.addEventListener('click', () => avatarInput?.click());
  avatarRemoveBtn?.addEventListener('click', () => {
    avatarData = null;
    if (avatarInput) avatarInput.value = '';
    if (avatarError) avatarError.textContent = '';
    renderAvatarPreview();
  });

  avatarInput?.addEventListener('change', () => {
    const file = avatarInput.files?.[0];
    if (!file) return;
    if (avatarError) avatarError.textContent = '';
    const isImage = file.type ? file.type.startsWith('image/') : /\.(png|jpe?g|webp|gif)$/i.test(file.name);
    if (!isImage) {
      if (avatarError) avatarError.textContent = 'Please select an image file (PNG, JPG, WebP, or GIF).';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      if (avatarError) avatarError.textContent = 'Avatar image must be 2MB or smaller.';
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      avatarData = ev.target?.result || null;
      renderAvatarPreview();
      if (avatarInput) avatarInput.value = '';
    };
    reader.readAsDataURL(file);
  });

  gameSelect.addEventListener('change', () => {
    if (gameSelect.value) setFieldError(gameSelect, gameError, '');
  });

  kdInput?.addEventListener('input', () => setFieldError(kdInput, kdError, ''));
  winrateInput?.addEventListener('input', () => setFieldError(winrateInput, winrateError, ''));

  cancelBtn?.addEventListener('click', () => closeModal('player-profile-modal'));

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (isSubmitting) return;

    let firstInvalid = null;

    if (!gameSelect.value) {
      setFieldError(gameSelect, gameError, 'Please select your primary game.');
      firstInvalid = firstInvalid || gameSelect;
    } else {
      setFieldError(gameSelect, gameError, '');
    }

    const rawKd = kdInput?.value.trim() || '';
    let parsedKd = 0;
    if (rawKd !== '') {
      parsedKd = parseFloat(rawKd);
      if (!Number.isFinite(parsedKd) || parsedKd < 0 || parsedKd > 20) {
        setFieldError(kdInput, kdError, 'Enter a K/D ratio between 0.0 and 20.0.');
        firstInvalid = firstInvalid || kdInput;
      } else {
        setFieldError(kdInput, kdError, '');
      }
    } else {
      setFieldError(kdInput, kdError, '');
    }

    const rawWr = winrateInput?.value.trim() || '';
    let parsedWr = 0;
    if (rawWr !== '') {
      parsedWr = Math.round(Number(rawWr));
      if (!Number.isFinite(Number(rawWr)) || Number(rawWr) < 0 || Number(rawWr) > 100) {
        setFieldError(winrateInput, winrateError, 'Enter a win rate between 0 and 100%.');
        firstInvalid = firstInvalid || winrateInput;
      } else {
        setFieldError(winrateInput, winrateError, '');
      }
    } else {
      setFieldError(winrateInput, winrateError, '');
    }

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: true });
      return;
    }

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving Profile…';
    }
    if (cancelBtn) cancelBtn.disabled = true;

    setTimeout(() => {
      const profile = {
        displayName: displayNameInput ? displayNameInput.value.trim() : '',
        avatarData,
        game: gameSelect.value,
        rank: document.getElementById('pp-rank')?.value || '',
        role: document.getElementById('pp-role')?.value || '',
        playstyle: document.getElementById('pp-playstyle')?.value || '',
        region: document.getElementById('pp-region')?.value || '',
        language: document.getElementById('pp-language')?.value || '',
        playtime: document.getElementById('pp-playtime')?.value || '',
        voiceChat: selectedVC,
        kd: parsedKd,
        winRate: parsedWr,
      };
      STORE.profile = profile;
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Save Profile';
      }
      if (cancelBtn) cancelBtn.disabled = false;
      closeModal('player-profile-modal');
      updateProfileCard();
      renderPlayers();
      toast('Profile saved locally. Teammate matches refreshed.', 'success');
    }, 180);
  });

  syncPlayerProfileForm();
}

// ========== MODAL CONTROLS & ACCESSIBILITY ==========
let _lastFocusedBeforeModal = null;
const MODAL_IDS = ['team-profile-modal', 'create-team-modal', 'player-profile-modal', 'view-player-modal'];

function getOpenModal() {
  for (const id of MODAL_IDS) {
    const el = document.getElementById(id);
    if (el && el.classList.contains('active')) return el;
  }
  return null;
}

function getModalFocusableElements(modal) {
  if (!modal) return [];
  const selector = [
    'a[href]',
    'button:not([disabled]):not(.is-hidden)',
    'input:not([disabled]):not([type="hidden"]):not(.sr-only-input)',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ');
  return Array.from(modal.querySelectorAll(selector)).filter(el => {
    if (el.closest('.is-hidden, .hidden')) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return el.offsetParent !== null || style.position === 'fixed';
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  const notifDropdown = document.getElementById('nav-notif-dropdown');
  const notifBtn = document.getElementById('nav-notif-btn');
  if (notifDropdown) notifDropdown.classList.remove('is-open');
  if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');

  const currentOpen = getOpenModal();
  if (!currentOpen && document.activeElement instanceof HTMLElement) {
    _lastFocusedBeforeModal = document.activeElement;
  }

  MODAL_IDS.forEach(otherId => {
    if (otherId !== id) {
      document.getElementById(otherId)?.classList.remove('active');
    }
  });

  if (id === 'player-profile-modal' && typeof window._syncPlayerProfileForm === 'function') {
    window._syncPlayerProfileForm();
  } else if (id === 'create-team-modal' && typeof window._prepareCreateTeamModal === 'function') {
    window._prepareCreateTeamModal();
  }

  modal.classList.add('active');
  document.body.classList.add('modal-open');

  const bodyEl = modal.querySelector('.modal-body');
  if (bodyEl) bodyEl.scrollTop = 0;

  requestAnimationFrame(() => {
    const focusables = getModalFocusableElements(modal);
    const target = focusables.find(el => !el.classList.contains('close-modal-btn')) || focusables[0] || modal;
    if (target && typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    }
  });
}

function closeModal(id) {
  const targetId = id || getOpenModal()?.id;
  if (!targetId) return;
  const modal = document.getElementById(targetId);
  if (!modal) return;
  if (document.activeElement instanceof HTMLElement && modal.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  modal.classList.remove('active');

  if (!getOpenModal()) {
    document.body.classList.remove('modal-open');
    const toRestore = _lastFocusedBeforeModal;
    _lastFocusedBeforeModal = null;
    if (toRestore && document.contains(toRestore) && typeof toRestore.focus === 'function') {
      requestAnimationFrame(() => toRestore.focus({ preventScroll: true }));
    }
  }
}

function initModalAccessibility() {
  document.addEventListener('keydown', (e) => {
    const activeModal = getOpenModal();

    if (e.key === 'Escape') {
      if (activeModal) {
        e.preventDefault();
        closeModal(activeModal.id);
        return;
      }
      const notifDropdown = document.getElementById('nav-notif-dropdown');
      const notifBtn = document.getElementById('nav-notif-btn');
      if (notifDropdown?.classList.contains('is-open')) {
        notifDropdown.classList.remove('is-open');
        if (notifBtn) {
          notifBtn.setAttribute('aria-expanded', 'false');
          notifBtn.focus({ preventScroll: true });
        }
        return;
      }
      const mobileNav = document.querySelector('.nav-links');
      if (mobileNav?.classList.contains('is-mobile-open')) {
        mobileNav.classList.remove('is-mobile-open');
        document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'false');
        return;
      }
      const drawer = document.getElementById('autofill-drawer');
      const triggerBtn = document.getElementById('autofill-trigger-btn');
      if (drawer && !drawer.classList.contains('hidden')) {
        drawer.classList.add('hidden');
        if (triggerBtn) {
          triggerBtn.setAttribute('aria-expanded', 'false');
          triggerBtn.focus({ preventScroll: true });
        }
      }
      return;
    }

    if (e.key === 'Tab' && activeModal) {
      const focusables = getModalFocusableElements(activeModal);
      if (!focusables.length) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !activeModal.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !activeModal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });
}

function initModals() {
  initModalAccessibility();

  document.getElementById('hero-create-team-btn')?.addEventListener('click', () => openModal('create-team-modal'));
  document.getElementById('hero-edit-profile-btn')?.addEventListener('click', () => openModal('player-profile-modal'));
  document.getElementById('myteams-create-btn')?.addEventListener('click', () => openModal('create-team-modal'));
  document.getElementById('browse-create-btn')?.addEventListener('click', () => openModal('create-team-modal'));
  document.getElementById('find-edit-profile-btn')?.addEventListener('click', () => openModal('player-profile-modal'));
  document.getElementById('myteams-empty-create')?.addEventListener('click', () => openModal('create-team-modal'));
  document.getElementById('myteams-empty-browse')?.addEventListener('click', () => { document.querySelector('[data-tab="browse"]')?.click(); });
  document.getElementById('tp-manage-btn')?.addEventListener('click', () => clickTPTab('manage'));

  document.getElementById('close-team-profile')?.addEventListener('click', () => closeModal('team-profile-modal'));
  document.getElementById('tp-close-footer-btn')?.addEventListener('click', () => closeModal('team-profile-modal'));
  document.getElementById('close-create-team')?.addEventListener('click', () => closeModal('create-team-modal'));
  document.getElementById('close-player-profile')?.addEventListener('click', () => closeModal('player-profile-modal'));
  document.getElementById('close-view-player')?.addEventListener('click', () => closeModal('view-player-modal'));
  document.getElementById('vp-close-footer-btn')?.addEventListener('click', () => closeModal('view-player-modal'));

  MODAL_IDS.forEach(id => {
    const overlay = document.getElementById(id);
    overlay?.addEventListener('click', e => {
      if (e.target === overlay) closeModal(id);
    });
  });

  const notifBtn = document.getElementById('nav-notif-btn');
  const notifDropdown = document.getElementById('nav-notif-dropdown');
  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!notifDropdown) return;
    const isOpen = notifDropdown.classList.contains('is-open');
    notifDropdown.classList.toggle('is-open', !isOpen);
    notifBtn.setAttribute('aria-expanded', String(!isOpen));
    if (!isOpen) {
      const user = JSON.parse(localStorage.getItem('squadlink_currentUser') || 'null');
      if (user) {
        const notifs = STORE.notifications;
        notifs.forEach(n => { if (n.userId === user.id) n.read = true; });
        STORE.notifications = notifs;
        renderNotifications();
      }
    }
  });
  document.addEventListener('click', (e) => {
    if (notifDropdown && !e.target.closest('.notifications-wrapper')) {
      notifDropdown.classList.remove('is-open');
      notifBtn?.setAttribute('aria-expanded', 'false');
    }
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ========== SEARCH & FILTERS ==========
function getCurrentBrowseFilters() {
  return {
    search: document.getElementById('browse-search')?.value.trim() || '',
    game: document.getElementById('filter-game')?.value || '',
    region: document.getElementById('filter-region')?.value || '',
    rank: document.getElementById('filter-rank')?.value || '',
    status: document.getElementById('filter-status')?.value || '',
    visibility: document.getElementById('filter-visibility')?.value || ''
  };
}

function updateActiveFilterBadges(filters) {
  const container = document.getElementById('browse-active-chips');
  const clearAllLink = document.getElementById('browse-clear-all-link');
  if (!container) return;

  const labels = {
    search: 'Keyword',
    game: 'Game',
    region: 'Region',
    rank: 'Rank',
    status: 'Status',
    visibility: 'Access'
  };

  const chips = [];
  Object.entries(filters).forEach(([key, val]) => {
    if (val) {
      let displayVal = val;
      if (key === 'status') displayVal = val === 'recruiting' ? 'Recruiting' : 'Roster Full';
      if (key === 'visibility') displayVal = val === 'public' ? 'Public' : 'Private';
      chips.push({ key, label: labels[key] || key, val: displayVal });
    }
  });

  if (clearAllLink) {
    clearAllLink.classList.toggle('is-hidden', chips.length === 0);
  }

  if (chips.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = chips.map(c => `
    <span class="active-filter-chip" data-key="${c.key}">
      <span class="active-filter-chip-label">${c.label}:</span> ${escapeHtml(c.val)}
      <button type="button" class="active-filter-remove" data-key="${c.key}" aria-label="Remove ${c.label} filter">&times;</button>
    </span>
  `).join('');

  container.querySelectorAll('.active-filter-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.key;
      if (key === 'search') {
        const input = document.getElementById('browse-search');
        if (input) input.value = '';
      } else {
        const select = document.getElementById(`filter-${key}`);
        if (select) select.value = '';
      }
      triggerCurrentFilters();
    });
  });
}

function triggerCurrentFilters() {
  const filters = getCurrentBrowseFilters();
  const searchClear = document.getElementById('browse-search-clear');
  if (searchClear) {
    searchClear.classList.toggle('is-hidden', !filters.search);
  }
  ['filter-game', 'filter-region', 'filter-rank', 'filter-status', 'filter-visibility'].forEach(id => {
    const sel = document.getElementById(id);
    if (sel) sel.classList.toggle('is-filtered', Boolean(sel.value));
  });
  updateActiveFilterBadges(filters);
  renderTeams(filters);
}

function resetBrowseFilters() {
  const sInput = document.getElementById('browse-search');
  if (sInput) sInput.value = '';
  ['filter-game', 'filter-region', 'filter-rank', 'filter-status', 'filter-visibility'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  triggerCurrentFilters();
}

function initFilters() {
  let debounce;
  const searchInput = document.getElementById('browse-search');
  const searchClear = document.getElementById('browse-search-clear');
  const resetBtn = document.getElementById('browse-reset-filters');
  const clearAllLink = document.getElementById('browse-clear-all-link');
  const emptyResetBtn = document.getElementById('browse-empty-reset');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(triggerCurrentFilters, 250);
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      triggerCurrentFilters();
      if (searchInput) searchInput.focus();
    });
  }

  ['filter-game', 'filter-region', 'filter-rank', 'filter-status', 'filter-visibility'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', triggerCurrentFilters);
  });

  if (resetBtn) resetBtn.addEventListener('click', resetBrowseFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetBrowseFilters);
  if (clearAllLink) clearAllLink.addEventListener('click', (e) => {
    e.preventDefault();
    resetBrowseFilters();
  });
}

// ========== MOBILE NAV ==========
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
mobileMenuBtn?.addEventListener('click', () => {
  const nav = document.querySelector('.nav-links');
  if (!nav) return;
  const open = nav.classList.toggle('is-mobile-open');
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
});

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  seedTeams();
  initNav();
  initTabs();
  initModals();
  initCreateTeam();
  initPlayerProfile();
  initFilters();
  initFindTeammates();
  initInvitesAndLeaderboard();
  initAutoFill();
  triggerCurrentFilters();
  renderMyTeams();
  renderLeaderboard();
  renderPlayers();
  updateInviteBadge();
  renderNotifications();

  // Hero counters
  document.querySelectorAll('.th-stat-num').forEach(el => animCounter(el, parseInt(el.dataset.val)));

  console.log('Squadlink Teams Platform initialized');
});
