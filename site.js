/**
 * STAR KCA ACADEMY — SEASON 3 : KÆOS PROJECT (SITE INTERNET OFFICIEL)
 * - Accueil : 4 cartes Tarot 3D (photos leaders avec fallback gracieux zéro 404).
 * - Classement par Cercle dans THE SUN, THE MOON & THE STAR (ARCANA #, Alignment & Web of Destiny).
 * - Fiche profil : Book of Cycles, Rituals (Performance 1 & Performance 2), Pentagram & Fluctuation.
 * - The Scale : barres proportionnelles au #1 (vrai % conservé en texte) et isolation stricte par cycle.
 * - Grimoire : cycles synchronisés sur `active_round` depuis Google Sheets CONFIG.
 */

(() => {
  'use strict';

  const CONFIG = {
    SHEET_ID: '1h64VnOm1s63QJUbn0GEXyvX2MqiwCPYeedHBq1QhDaI',
    GIDS: {
      CONFIG:     '1282196301',
      VOTES_LIVE: '1729537298',
      PRERANK:    '104687807',
      ROUND_1:    '1106919605',
      ROUND_2:    '1528885185',
      ROUND_3:    '1691484337',
      ROUND_4:    '1938080468',
      ROUND_5:    '1550037837',
      FINAL:      '273979330',
    },
    TAB_NAMES: {
      CONFIG: 'CONFIG', VOTES_LIVE: 'votes_live', PRERANK: 'PRERANK',
      ROUND_1: 'R1', ROUND_2: 'R2', ROUND_3: 'R3', ROUND_4: 'R4', ROUND_5: 'R5', FINAL: 'FINAL',
    },
    AUDITION_FORM_URL: 'https://forms.gle/q3V1uG6XnYNNQKXf8',
    DEFAULT_VOTE_FORM_URL: 'https://forms.gle/63aiEEd9ioR8juBL9',
    INSTAGRAM_URL: 'https://www.instagram.com/star_kca_academy.svs/',
    REFRESH_MS: 45000,
    ASSET_BASE: './CONTESTANTS',
  };

  const ROUNDS_META = [
    { id: 'PRERANK', short: 'PR',  label: 'Pre-Rank',    pool: 48, circlePool: 16, nextPool: 48, isScoredRank: false, quotas: null, formula: 'Audition /40 (4 × /10)', grimoireNote: 'Initial ranking & formation of the 3 Celestial Circles (16 Initiates per Circle).' },
    { id: 'ROUND_1', short: 'R1',  label: 'Round 1',     pool: 48, circlePool: 16, nextPool: 39, isScoredRank: true,  quotas: { shadow: 8, oracle: 3, public: 2, elim: 3 }, formula: 'Vocal /100 + 4×(49 − Rank) + Bonus', grimoireNote: 'Shared song pool across the 3 Circles. Top 8 Safe per Circle + 3 Oracle Saves + 2 Public Saves. Theme Song Bonus (+15).' },
    { id: 'ROUND_2', short: 'R2',  label: 'Round 2',     pool: 39, circlePool: 13, nextPool: 30, isScoredRank: true,  quotas: { shadow: 7, oracle: 3, public: 1, elim: 3 }, formula: 'Vocal /100 + 4×(40 − Rank)',         grimoireNote: 'Concept Round (39 Initiates, 13 per Circle → 30 qualify). Each Circle Oracle hand-picked 4 songs by 4 distinct artists across 4 different concepts. Top 6 Safe per Circle + 3 Oracle Saves + 1 Public Save.' },
    { id: 'ROUND_3', short: 'R3',  label: 'Round 3',     pool: 30, circlePool: 10, nextPool: 21, isScoredRank: true,  quotas: { shadow: 6, oracle: 2, public: 1, elim: 3 }, formula: 'Vocal /100 + 4×(31 − Rank)',         grimoireNote: 'Revealed when the Cycle opens.' },
    { id: 'ROUND_4', short: 'R4',  label: 'Round 4',     pool: 21, circlePool: 7,  nextPool: null, isScoredRank: true, quotas: null, formula: 'Vocal /100 + 4×(22 − Rank)',         grimoireNote: 'Revealed when the Cycle opens.' },
    { id: 'ROUND_5', short: 'R5',  label: 'Round 5',     pool: 15, circlePool: 15, nextPool: null, isScoredRank: true, quotas: null, formula: 'Vocal /100 + 4×(16 − Rank)',         grimoireNote: 'Revealed when the Cycle opens.' },
    { id: 'FINAL',   short: 'FIN', label: 'Final',       pool: 10, circlePool: 10, nextPool: 5,  isScoredRank: true,  quotas: null, formula: 'Vocal /100 + 4×(11 − Rank)',         grimoireNote: 'Final Altar — Top 5 join Neitsu, Kaina & Aya to form KÆOS.' },
  ];
  const ROUND_MAP = Object.fromEntries(ROUNDS_META.map((r) => [r.id, r]));

  const CIRCLES = {
    Global: { key: 'Global', glyph: '☉', label: 'Global', title: 'The Grand Sanctuary', leader: 'The 4 Oracles' },
    Soleil: { key: 'Soleil', glyph: '✹', label: 'Sun',    title: 'Circle of the Sun',   leader: 'Neitsu' },
    Lune:   { key: 'Lune',   glyph: '☾', label: 'Moon',   title: 'Circle of the Moon',  leader: 'Kaina' },
    Etoile: { key: 'Etoile', glyph: '✦', label: 'Star',   title: 'Circle of the Star',  leader: 'Aya' },
  };

  // Manifeste statique exact sensible à la casse (zéro 404 sur GitHub Pages Linux !)
  const ASSET_MANIFEST = {
    '502':      { main: '502.png',       nom: '502-nominee.png' },
    allec:      { main: 'Allec.png',     nom: 'Allec-nominee.png' },
    amy:        { main: 'Amy.png',       nom: 'Amy-nominee.png' },
    anne:       { main: 'Anne.png',      nom: 'Anne-nominee.png' },
    annie:      { main: 'Annie.png',     nom: 'Annie-nominee.png' },
    aqua:       { main: 'Aqua.png',      nom: 'Aqua-nominee.png' },
    arin:       { main: 'Arin.png',      nom: 'Arin-nominee.png' },
    aylen:      { main: 'Aylen.png',     nom: 'Aylen-nominee.png' },
    cassie:     { main: 'Cassie.png',    nom: 'Cassie-nominee.png' },
    celeste:    { main: 'Celeste.png',   nom: 'Celeste-nominee.png' },
    ellie:      { main: 'Ellie.png',     nom: 'Ellie-nominee.png' },
    gail:       { main: 'Gail.png',      nom: 'Gail-nominee.png' },
    heaven:     { main: 'Heaven.png',    nom: 'Heaven-nominee.png' },
    hope:       { main: 'Hope.png',      nom: 'Hope-nominee.png' },
    jaehan:     { main: 'Jaehan.png',    nom: 'Jaehan-nominee.png' },
    jaein:      { main: 'Jaein.png',     nom: 'Jaein-nominee.png' },
    jj:         { main: 'JJ.png',        nom: 'JJ-nominee.png' },
    jn:         { main: 'JN.png',        nom: 'Jn-nominee.png' },
    johi:       { main: 'Johi.png',      nom: 'Johi-nominee.png' },
    kals:       { main: 'Kals.png',      nom: 'Kals-nominee.png' },
    kelsy:      { main: 'Kelsy.png',     nom: 'Kelsy-nominee.png' },
    kokomi:     { main: 'Kokomi.png',    nom: 'Kokomi-nominee.png' },
    lea:        { main: 'Lea.png',       nom: 'Lea-nominee.png' },
    lizy:       { main: 'Lizy.png',      nom: 'Lizy-nominee.png' },
    loci:       { main: 'Loci.png',      nom: 'Loci-nominee.png' },
    mackenzie:  { main: 'Mackenzie.png', nom: 'Mackenzie-nominee.png' },
    mari:       { main: 'Mari.png',      nom: 'Mari-nominee.png' },
    mary:       { main: 'Mary.png',      nom: 'Mary-nominee.png' },
    mimi:       { main: 'Mimi.png',      nom: 'Mimi-nominee.png' },
    miya:       { main: 'Mi-ya.png',     nom: 'Mi-ya-nominee.png' },
    mj:         { main: 'MJ.png',        nom: 'Mj-nominee.png' },
    moon:       { main: 'Moon.png',      nom: 'Moon-nominee.png' },
    moony:      { main: 'Moony.png',     nom: 'Moony-nominee.png' },
    nari:       { main: 'Nari.png',      nom: 'Nari-nominee.png' },
    nery:       { main: 'Nery.png',      nom: 'Nery-nominee.png' },
    niza:       { main: 'Niza.png',      nom: 'Niza-nominee.png' },
    noa:        { main: 'Noa.png',       nom: 'Noa-nominee.png' },
    panida:     { main: 'Panida.png',    nom: 'Panida-nominee.png' },
    rilla:      { main: 'Rilla.png',     nom: 'Rilla-nominee.png' },
    s3ren:      { main: 'S3ren.png',     nom: 'S3ren-nominee.png' },
    samia:      { main: 'Samia.png',     nom: 'Samia-nominee.png' },
    sebas:      { main: 'Sebas.png',     nom: 'Sebas-nominee.png' },
    seren:      { main: 'Seren.png',     nom: 'Seren-nominee.png' },
    sol:        { main: 'Sol.png',       nom: 'Sol-nominee.png' },
    soona:      { main: 'Soona.png',     nom: 'Soona-nominee.png' },
    stella:     { main: 'Stella.png',    nom: 'Stella-nominee.png' },
    sun:        { main: 'Sun.png',       nom: 'Sun-nominee.png' },
    sunny:      { main: 'Sunny.png',     nom: 'Sunny-nominee.png' },
    ysh:        { main: 'Ysh.png',       nom: 'Ysh-nominee.png' },
    yuka:       { main: 'Yuka.png',      nom: 'Yuka-nominee.png' },
  };

  const CANONICAL_NAMES = {
    niza: 'Niza', noa: 'Noa', aylen: 'Aylen', mary: 'Mary', annie: 'Annie', sebas: 'Sebas',
    kelsy: 'Kelsy', moon: 'Moon', sunny: 'Sunny', arin: 'Arin', mackenzie: 'Mackenzie',
    '502': '502', nery: 'Nery', lizy: 'Lizy', mj: 'MJ', kokomi: 'Kokomi',
    anne: 'Anne', gail: 'Gail', johi: 'Johi', hope: 'Hope', kals: 'Kals', allec: 'Allec',
    mimi: 'Mimi', stella: 'Stella', loci: 'Loci', lea: 'Lea', moony: 'Moony', mari: 'Mari',
    jaehan: 'Jaehan', s3ren: 'S3ren', rilla: 'Rilla', aqua: 'Aqua',
    cassie: 'Cassie', yuka: 'Yuka', celeste: 'Celeste', seren: 'Seren', ellie: 'Ellie',
    ysh: 'Ysh', panida: 'Panida', amy: 'Amy', jj: 'JJ', jn: 'JN', soona: 'Soona',
    heaven: 'Heaven', sun: 'Sun', jaein: 'Jaein', miya: 'Mi-ya', nari: 'Nari',
  };

  // Équipes & chansons officielles du Round 2 (Concept Round — actif) en fallback tant que R2 n'a pas encore publié ses Reels
  const ROUND2_CONCEPT_TEAMS = [
    // Circle of the Sun (Neitsu)
    { circle: 'Soleil', song: 'POP/STARS - K/DA',           members: ['Noa', 'Niza', 'Annie'] },
    { circle: 'Soleil', song: 'Given-Taken - ENHYPEN',      members: ['Aylen', 'Kelsy', 'Arin', 'Mackenzie'] },
    { circle: 'Soleil', song: 'Looks Can Kill - IVE',       members: ['Mary', 'Sunny', 'Kokomi'] },
    { circle: 'Soleil', song: "You're Under Arrest - ILLIT", members: ['Moon', 'Lizy', 'MJ'] },
    // Circle of the Moon (Kaina)
    { circle: 'Lune',   song: 'INCEPTION - ATEEZ',          members: ['Anne', 'Kals', 'Moony', 'Mari'] },
    { circle: 'Lune',   song: 'After School - Weeekly',     members: ['Gail', 'Mimi', 'Jaehan'] },
    { circle: 'Lune',   song: 'Illusion - aespa',           members: ['Johi', 'Lea', 'Aqua'] },
    { circle: 'Lune',   song: 'BOCA - Dreamcatcher',        members: ['Stella', 'Loci', 'Celeste'] },
    // Circle of the Star (Aya)
    { circle: 'Etoile', song: 'The Eve - EXO',              members: ['Cassie', 'Soona', 'Sun'] },
    { circle: 'Etoile', song: 'Pretty Savage - BLACKPINK',  members: ['Yuka', 'Panida', 'Amy'] },
    { circle: 'Etoile', song: 'NEON - A2O LITE',            members: ['Seren', 'Ysh', 'JN', 'Jaein'] },
    { circle: 'Etoile', song: 'In the morning - ITZY',      members: ['Hope', 'JJ', 'Heaven'] },
  ];

  // Fallback local public [name, circle, overallRank, circleRank, status]
  const OFFLINE_SEED_CAST = [
    ['Noa', 'Soleil', 1, 1, 'safe'], ['Mary', 'Soleil', 3, 2, 'safe'], ['Niza', 'Soleil', 8, 3, 'safe'], ['Moon', 'Soleil', 10, 4, 'safe'],
    ['Annie', 'Soleil', 13, 5, 'safe'], ['Kelsy', 'Soleil', 19, 6, 'safe'], ['Aylen', 'Soleil', 21, 7, 'safe'], ['Kokomi', 'Soleil', 30, 8, 'safe'],
    ['Sunny', 'Soleil', 31, 9, 'saved_oracle'], ['Mackenzie', 'Soleil', 32, 10, 'saved_public'], ['Arin', 'Soleil', 33, 11, 'saved_oracle'],
    ['Sebas', 'Soleil', 36, 12, 'eliminated'], ['Lizy', 'Soleil', 37, 13, 'saved_oracle'], ['Nery', 'Soleil', 40, 14, 'eliminated'],
    ['502', 'Soleil', 43, 15, 'eliminated'], ['MJ', 'Soleil', 45, 16, 'saved_public'],
    ['Anne', 'Lune', 2, 1, 'safe'], ['Kals', 'Lune', 5, 2, 'safe'], ['Gail', 'Lune', 7, 3, 'safe'], ['Stella', 'Lune', 12, 4, 'safe'],
    ['Lea', 'Lune', 14, 5, 'safe'], ['Loci', 'Lune', 15, 6, 'safe'], ['Johi', 'Lune', 23, 7, 'safe'], ['Hope', 'Lune', 24, 8, 'safe'],
    ['Mimi', 'Lune', 27, 9, 'saved_oracle'], ['Jaehan', 'Lune', 28, 10, 'saved_oracle'], ['Mari', 'Lune', 34, 11, 'saved_oracle'],
    ['Aqua', 'Lune', 39, 12, 'saved_public'], ['Moony', 'Lune', 41, 13, 'saved_public'], ['Rilla', 'Lune', 44, 14, 'eliminated'],
    ['S3ren', 'Lune', 47, 15, 'did_not_record'], ['Allec', 'Lune', 48, 16, 'did_not_record'],
    ['Yuka', 'Etoile', 4, 1, 'safe'], ['Celeste', 'Etoile', 6, 2, 'safe'], ['Cassie', 'Etoile', 9, 3, 'safe'], ['Seren', 'Etoile', 11, 4, 'safe'],
    ['Jaein', 'Etoile', 16, 5, 'safe'], ['Panida', 'Etoile', 17, 6, 'safe'], ['JN', 'Etoile', 18, 7, 'safe'], ['Amy', 'Etoile', 20, 8, 'safe'],
    ['Soona', 'Etoile', 22, 9, 'saved_oracle'], ['JJ', 'Etoile', 25, 10, 'saved_public'], ['Sun', 'Etoile', 26, 11, 'saved_oracle'],
    ['Heaven', 'Etoile', 29, 12, 'saved_public'], ['Nari', 'Etoile', 35, 13, 'eliminated'], ['Ysh', 'Etoile', 38, 14, 'saved_oracle'],
    ['Mi-ya', 'Etoile', 42, 15, 'eliminated'], ['Ellie', 'Etoile', 46, 16, 'did_not_record'],
  ];

  // ── Utilitaires Sécurité & Normalisation ───────────────────────────────────
  function escHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    try { const u = new URL(s); if (u.protocol === 'https:' || u.protocol === 'http:') return u.href; } catch {}
    return '';
  }
  function normalizeKey(str) {
    return String(str ?? '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  function normalizeHeader(str) {
    return String(str ?? '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function canonicalName(raw) {
    const s = String(raw || '').trim();
    return s ? (CANONICAL_NAMES[normalizeKey(s)] || s) : '';
  }
  function normalizeCircle(raw, fallback = 'Soleil') {
    const s = String(raw || '').trim();
    if (!s) return fallback;
    if (s.includes('✹') || s.includes('☀')) return 'Soleil';
    if (s.includes('☾') || s.includes('☽') || s.includes('🌙')) return 'Lune';
    if (s.includes('✦') || s.includes('⭐') || s.includes('★')) return 'Etoile';
    const low = normalizeHeader(s);
    if (low.includes('lune') || low.includes('moon') || low.includes('kaina')) return 'Lune';
    if (low.includes('etoile') || low.includes('star') || low.includes('aya')) return 'Etoile';
    if (low.includes('soleil') || low.includes('sun') || low.includes('neitsu')) return 'Soleil';
    return fallback;
  }
  function normalizeStatus(raw) {
    const low = normalizeHeader(raw);
    if (!low) return 'safe';
    if (low.includes('did not') || low === 'dnr' || low.includes('forfeit') || low.includes('absent')) return 'did_not_record';
    if (low.includes('elim') || low.includes('ash') || low.includes('consum')) return 'eliminated';
    if (low.includes('hauras')) return 'saved_hauras';
    if (low.includes('oracle') || low.includes('judge')) return 'saved_oracle';
    if (low.includes('public') || low.includes('scale')) return 'saved_public';
    if (low.includes('winner') || low.includes('chosen') || low.includes('debut')) return 'winner';
    if (low.includes('shadow') || low.includes('nomin') || low.includes('danger')) return 'shadow';
    return 'safe';
  }
  function normalizeRoundId(raw) {
    const k = normalizeKey(raw);
    if (k.includes('prerank') || k.includes('audition')) return 'PRERANK';
    if (k === 'r1' || k === 'round1') return 'ROUND_1';
    if (k === 'r2' || k === 'round2') return 'ROUND_2';
    if (k === 'r3' || k === 'round3') return 'ROUND_3';
    if (k === 'r4' || k === 'round4') return 'ROUND_4';
    if (k === 'r5' || k === 'round5' || k.includes('semi')) return 'ROUND_5';
    if (k === 'r6' || k === 'round6' || k.includes('final')) return 'FINAL';
    return String(raw || '').trim().toUpperCase();
  }
  function parseNum(v) {
    if (v === null || v === undefined || v === '') return null;
    const s = String(v).trim().replace(',', '.').replace(/[^\d.-]/g, '');
    if (!s || s === '-' || s === '.') return null;
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : null;
  }
  function statusLabel(st) {
    switch (st) {
      case 'safe': return 'Upright • Safe';
      case 'saved_oracle': return "Oracle's Grace";
      case 'saved_hauras': return '☉ Saved by Hauras';
      case 'saved_public': return "Scale's Grace";
      case 'shadow': return 'Shadow Zone';
      case 'eliminated': return 'Consumed to Ash';
      case 'did_not_record': return 'Did Not Record';
      case 'winner': return '★ Chosen Arcana';
      default: return 'Upright • Safe';
    }
  }
  function getPortraitUrl(candId, isNominee = false) {
    const entry = ASSET_MANIFEST[candId];
    if (!entry) return '';
    return `${CONFIG.ASSET_BASE}/${isNominee ? 'nomination' : 'candidat'}/${isNominee ? entry.nom : entry.main}`;
  }
  function showToast(msg) {
    const el = document.getElementById('site-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ── Parseur CSV par nom d'en-tête ─────────────────────────────────────────
  function parseCsvMatrix(text) {
    const rows = [];
    let row = [], cell = '', inQ = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQ) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') inQ = false;
        else cell += ch;
      } else {
        if (ch === '"') inQ = true;
        else if (ch === ',') { row.push(cell); cell = ''; }
        else if (ch === '\r') continue;
        else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
        else cell += ch;
      }
    }
    if (cell.length > 0 || row.length > 0) { row.push(cell); rows.push(row); }
    return rows;
  }
  function findCol(headers, aliases) {
    for (const a of aliases) {
      const t = normalizeHeader(a);
      const exact = headers.findIndex((h) => h === t);
      if (exact >= 0) return exact;
    }
    for (const a of aliases) {
      const t = normalizeHeader(a);
      const part = headers.findIndex((h) => h && h.includes(t));
      if (part >= 0) return part;
    }
    return -1;
  }
  async function fetchSheetCsv(gid, tabName) {
    const ts = Date.now();
    const urls = [
      `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/export?format=csv&gid=${gid}&_=${ts}`,
      `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:csv&gid=${gid}&headers=1&_=${ts}`,
      `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}&_=${ts}`,
    ];
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) continue;
        const txt = await res.text();
        if (!txt || txt.trim().startsWith('<!DOCTYPE') || txt.trim().startsWith('<html')) continue;
        const matrix = parseCsvMatrix(txt);
        if (matrix.length >= 2) return matrix;
      } catch {}
    }
    return [];
  }

  // ── État Global ───────────────────────────────────────────────────────────
  const state = {
    activeCircle: 'Global',
    route: 'landing',
    profileId: null,
    search: '',
    statusFilter: 'all',
    rankingsRound: 'ROUND_1',
    rankingsView: 'official',
    stagesRound: 'ROUND_1',
    webFocus: 'top12',
    votesRound: 'ROUND_1',
    liveConfig: {
      active_round: 'ROUND_2',
      record_label: 'ROUND 2 SUBMISSION DEADLINE',
      record_deadline: '2026-12-14 20:00', // 14 décembre 20h00 heure de Paris
      vote_round: 'ROUND_1',
      vote_deadline: '',
      vote_form_url: CONFIG.DEFAULT_VOTE_FORM_URL,
      show_live_votes: 'OUI',
    },
    contestants: {},
    roundsPopulated: [],
    votesByRound: {},
    loadedLive: false,
    charts: [],
  };

  function destroyCharts() {
    state.charts.forEach((ch) => { try { ch.destroy(); } catch {} });
    state.charts = [];
  }

  function computeTotalPower(roundRec, roundId) {
    if (!roundRec) return null;
    if (roundId === 'PRERANK') {
      if (roundRec.vocal !== null) return roundRec.vocal;
      const sum = ['neitsu', 'kaina', 'aya', 'hauras'].reduce((a, k) => a + (roundRec.judges[k] || 0), 0);
      return sum > 0 ? Math.round(sum * 10) / 10 : null;
    }
    const pool = ROUND_MAP[roundId]?.pool || 48;
    const pts = (rk) => (rk !== null && rk >= 1 && rk <= pool) ? Math.max(1, pool + 1 - Math.round(rk)) : 0;
    const jSum = pts(roundRec.judges.neitsu) + pts(roundRec.judges.kaina) + pts(roundRec.judges.aya) + pts(roundRec.judges.hauras);
    const hasAny = roundRec.vocal !== null || jSum > 0 || (roundRec.bonus && roundRec.bonus !== 0);
    return hasAny ? Math.round(((roundRec.vocal || 0) + jSum + (roundRec.bonus || 0)) * 10) / 10 : null;
  }

  /**
   * Calcule automatiquement les rangs par Cercle (`circleRank`) pour chaque round où ils ne sont pas renseignés,
   * garantissant que dans THE SUN / THE MOON / THE STAR, Niza = #03, etc.
   */
  function fillMissingCircleRanks(contestantsObj) {
    ROUNDS_META.forEach((rm) => {
      const byCircle = { Soleil: [], Lune: [], Etoile: [] };
      Object.values(contestantsObj).forEach((c) => {
        const rec = c.rounds[rm.id];
        if (rec && byCircle[rec.circle]) byCircle[rec.circle].push({ c, rec });
      });
      Object.values(byCircle).forEach((group) => {
        const hasAnyScoreOrRank = group.some((x) => x.rec.circleRank !== null || x.rec.overallRank !== null || x.rec.totalPower !== null);
        if (!hasAnyScoreOrRank) return;
        const sorted = [...group].sort((a, b) => {
          if (a.rec.circleRank !== null && b.rec.circleRank !== null) return a.rec.circleRank - b.rec.circleRank;
          if (a.rec.overallRank !== null && b.rec.overallRank !== null) return a.rec.overallRank - b.rec.overallRank;
          if (a.rec.totalPower !== null && b.rec.totalPower !== null) return b.rec.totalPower - a.rec.totalPower;
          return a.c.name.localeCompare(b.c.name);
        });
        sorted.forEach((item, idx) => {
          if (item.rec.circleRank === null) item.rec.circleRank = idx + 1;
        });
      });
    });
  }

  /**
   * Retourne le rang pertinent selon le contexte :
   * - Global -> `overallRank` (/48)
   * - Dans un Cercle (Soleil / Lune / Etoile) -> `circleRank` (/16, /13, etc.)
   */
  function getScopedRank(cand, roundId, circleScope = state.activeCircle) {
    const rec = cand?.rounds?.[roundId];
    if (!rec) return null;
    if (circleScope === 'Global') return rec.overallRank ?? rec.circleRank ?? null;
    return rec.circleRank ?? rec.overallRank ?? null;
  }

  function enrichRound2ConceptTeams(contestantsObj, populatedList) {
    // Complète automatiquement les équipes/chansons officielles du Round 2 (Concept Round actif)
    // sans jamais écraser les scores, statuts ou liens Reels dès qu'ils sont publiés dans Google Sheets.
    const r2ByCand = new Map();
    ROUND2_CONCEPT_TEAMS.forEach((team) => {
      team.members.forEach((mName) => {
        r2ByCand.set(normalizeKey(mName), { circle: team.circle, song: team.song });
      });
    });

    let touched = false;
    r2ByCand.forEach(({ circle, song }, cid) => {
      const cand = contestantsObj[cid];
      if (!cand) return;
      if (!cand.rounds.ROUND_2) {
        cand.rounds.ROUND_2 = {
          roundId: 'ROUND_2',
          circle,
          vocal: null,
          bonus: 0,
          judges: { neitsu: null, kaina: null, aya: null, hauras: null },
          overallRank: null,
          circleRank: null,
          totalPower: null,
          status: 'safe',
          perf1: song,
          perf1Url: '',
          perf2: '',
          perf2Url: '',
        };
        cand.circle = circle;
        touched = true;
      } else {
        if (!cand.rounds.ROUND_2.perf1) cand.rounds.ROUND_2.perf1 = song;
        if (!cand.rounds.ROUND_2.circle) cand.rounds.ROUND_2.circle = circle;
      }
    });
    if (touched && !populatedList.includes('ROUND_2')) populatedList.push('ROUND_2');
  }

  function ingestOfflineSeed() {
    state.contestants = {};
    OFFLINE_SEED_CAST.forEach(([name, circle, overallRk, circleRk, status]) => {
      const id = normalizeKey(name);
      state.contestants[id] = {
        id, name, circle, pronouns: '', country: '', instagram: '',
        rounds: {
          ROUND_1: {
            roundId: 'ROUND_1', circle, vocal: null, bonus: 0,
            judges: { neitsu: null, kaina: null, aya: null, hauras: null },
            overallRank: overallRk, circleRank: circleRk, status,
            perf1: '', perf1Url: '', perf2: '', perf2Url: '',
          },
        },
      };
    });
    state.roundsPopulated = ['ROUND_1'];
    enrichRound2ConceptTeams(state.contestants, state.roundsPopulated);
    state.rankingsRound = 'ROUND_1';
    state.stagesRound = 'ROUND_2';
    state.votesRound = 'ROUND_1';
  }

  async function syncAllSheets() {
    const [cfgRows, votesRows, ...roundMatrices] = await Promise.all([
      fetchSheetCsv(CONFIG.GIDS.CONFIG, CONFIG.TAB_NAMES.CONFIG),
      fetchSheetCsv(CONFIG.GIDS.VOTES_LIVE, CONFIG.TAB_NAMES.VOTES_LIVE),
      ...ROUNDS_META.map((rm) => fetchSheetCsv(CONFIG.GIDS[rm.id], CONFIG.TAB_NAMES[rm.id])),
    ]);

    const anyRoundLoaded = roundMatrices.some((m) => m.length >= 2);
    if (!anyRoundLoaded) {
      if (!Object.keys(state.contestants).length) ingestOfflineSeed();
      renderActiveView();
      return;
    }

    if (cfgRows.length >= 2) {
      for (let i = 1; i < cfgRows.length; i++) {
        const k = String(cfgRows[i][0] || '').trim().toLowerCase();
        const v = String(cfgRows[i][1] || '').trim();
        if (k) state.liveConfig[k] = v;
      }
      if (state.liveConfig.active_round) state.liveConfig.active_round = normalizeRoundId(state.liveConfig.active_round);
      if (state.liveConfig.vote_round) state.liveConfig.vote_round = normalizeRoundId(state.liveConfig.vote_round);
    }

    const nextContestants = {};
    const populated = [];

    ROUNDS_META.forEach((rm, rIdx) => {
      const matrix = roundMatrices[rIdx];
      if (!matrix || matrix.length < 2) return;
      const headers = matrix[0].map((h) => normalizeHeader(h));

      const cName = findCol(headers, ['contestants', 'contestant', 'name', 'nom', 'initiate']);
      if (cName < 0) return;
      const cCircle = findCol(headers, ['cercle', 'circle', 'team']);
      const cPron = findCol(headers, ['pronouns', 'pronoms']);
      const cCountry = findCol(headers, ['country', 'pays', 'land']);
      const cInsta = findCol(headers, ['instagram', 'insta']);
      const cScore = findCol(headers, ['vocal total', 'vocal', 'score']);
      const cNeitsu = findCol(headers, ['rank neitsu', 'neitsu']);
      const cKaina = findCol(headers, ['rank kaina', 'kaina']);
      const cAya = findCol(headers, ['rank aya', 'aya']);
      const cHauras = findCol(headers, ['rank hauras', 'hauras']);
      const cBonus = findCol(headers, ['bonus', 'theme bonus']);
      const cOverall = findCol(headers, ['overall rank', 'rank overall', 'global rank']);
      const cOfficial = findCol(headers, ['official rank', 'circle rank', 'rank circle', 'classement']);
      const cStatus = findCol(headers, ['statut', 'status', 'verdict', 'destiny']);
      const cPerf1 = findCol(headers, ['performance 1', 'perf 1', 'song 1', 'song', 'chanson']);
      const cPerf1Url = findCol(headers, ['link to the performance 1', 'link 1', 'perf 1 link']);
      const cPerf2 = findCol(headers, ['performance 2', 'perf 2', 'song 2', 'bonus performance', 'theme song']);
      const cPerf2Url = findCol(headers, ['link to the performance 2', 'link 2', 'perf 2 link']);

      let rowCount = 0;
      for (let i = 1; i < matrix.length; i++) {
        const row = matrix[i];
        const rawName = String(row[cName] || '').trim();
        if (!rawName) continue;
        const name = canonicalName(rawName);
        const id = normalizeKey(name);
        if (!id || ['name', 'contestant', 'contestants', 'total', 'average'].includes(id)) continue;

        const circle = cCircle >= 0 ? normalizeCircle(row[cCircle], nextContestants[id]?.circle || 'Soleil') : (nextContestants[id]?.circle || 'Soleil');
        if (!nextContestants[id]) {
          nextContestants[id] = { id, name, circle, pronouns: '', country: '', instagram: '', rounds: {} };
        }
        const cand = nextContestants[id];
        if (cPron >= 0 && row[cPron]) cand.pronouns = String(row[cPron]).trim();
        if (cCountry >= 0 && row[cCountry]) cand.country = String(row[cCountry]).trim();
        if (cInsta >= 0 && row[cInsta]) cand.instagram = String(row[cInsta]).trim();

        const rec = {
          roundId: rm.id,
          circle,
          vocal: cScore >= 0 ? parseNum(row[cScore]) : null,
          bonus: cBonus >= 0 ? (parseNum(row[cBonus]) ?? 0) : 0,
          judges: {
            neitsu: cNeitsu >= 0 ? parseNum(row[cNeitsu]) : null,
            kaina: cKaina >= 0 ? parseNum(row[cKaina]) : null,
            aya: cAya >= 0 ? parseNum(row[cAya]) : null,
            hauras: cHauras >= 0 ? parseNum(row[cHauras]) : null,
          },
          overallRank: cOverall >= 0 ? parseNum(row[cOverall]) : null,
          circleRank: cOfficial >= 0 ? parseNum(row[cOfficial]) : null,
          status: cStatus >= 0 && String(row[cStatus] || '').trim() ? normalizeStatus(row[cStatus]) : 'safe',
          perf1: cPerf1 >= 0 ? String(row[cPerf1] || '').trim() : '',
          perf1Url: cPerf1Url >= 0 ? safeUrl(row[cPerf1Url]) : '',
          perf2: cPerf2 >= 0 ? String(row[cPerf2] || '').trim() : '',
          perf2Url: cPerf2Url >= 0 ? safeUrl(row[cPerf2Url]) : '',
        };
        rec.totalPower = computeTotalPower(rec, rm.id);
        cand.rounds[rm.id] = rec;
        cand.circle = circle;
        rowCount++;
      }

      if (rowCount > 0) populated.push(rm.id);
    });

    enrichRound2ConceptTeams(nextContestants, populated);
    fillMissingCircleRanks(nextContestants);

    // Parse `votes_live` par nom d'en-tête (`Votes Total` > `Votes Form + Ajustement`)
    const votesByRound = {};
    if (votesRows.length >= 2) {
      const vh = votesRows[0].map((h) => normalizeHeader(h));
      const cRound = findCol(vh, ['round', 'cycle']);
      const cCand = findCol(vh, ['contestant', 'contestants', 'name', 'nom']);
      const cTotal = findCol(vh, ['votes total', 'total votes', 'votes_count', 'total']);
      const cForm = findCol(vh, ['votes form', 'form votes', 'votes', 'count']);
      const cAdj = findCol(vh, ['ajustement', 'adjustment', 'adj', 'bonus']);
      const cUpd = findCol(vh, ['derniere maj', 'updated', 'last update']);

      for (let i = 1; i < votesRows.length; i++) {
        const r = votesRows[i];
        const rId = normalizeRoundId(cRound >= 0 ? r[cRound] : state.liveConfig.vote_round || 'ROUND_1');
        const cId = normalizeKey(canonicalName(cCand >= 0 ? r[cCand] : r[1]));
        if (!cId || !rId) continue;
        const vForm = cForm >= 0 ? (parseNum(r[cForm]) ?? 0) : 0;
        const vAdj = cAdj >= 0 ? (parseNum(r[cAdj]) ?? 0) : 0;
        const vTotalExplicit = cTotal >= 0 ? parseNum(r[cTotal]) : null;
        const vTotal = vTotalExplicit !== null ? vTotalExplicit : (vForm + vAdj);

        if (!votesByRound[rId]) votesByRound[rId] = {};
        if (!votesByRound[rId][cId]) votesByRound[rId][cId] = { total: 0, form: 0, adj: 0, updated: '' };
        votesByRound[rId][cId].total += vTotal;
        votesByRound[rId][cId].form += vForm;
        votesByRound[rId][cId].adj += vAdj;
        if (cUpd >= 0 && r[cUpd]) votesByRound[rId][cId].updated = String(r[cUpd]).trim();
      }
    }

    state.contestants = nextContestants;
    state.roundsPopulated = populated.length ? populated : ['ROUND_1'];
    state.votesByRound = votesByRound;
    state.loadedLive = true;

    const latest = getLatestActiveRound();
    if (!state.roundsPopulated.includes(state.rankingsRound)) state.rankingsRound = latest;
    const stageRounds = getStagesAvailableRounds();
    if (!stageRounds.includes(state.stagesRound)) state.stagesRound = stageRounds[stageRounds.length - 1] || latest;
    const voteRounds = getVoteAvailableRounds();
    if (!voteRounds.includes(state.votesRound)) {
      state.votesRound = voteRounds.includes(state.liveConfig.vote_round) ? state.liveConfig.vote_round : (voteRounds[voteRounds.length - 1] || 'ROUND_1');
    }

    updateNavUI();
    renderActiveView();
  }

  function getLatestActiveRound() {
    const cfgR = state.liveConfig.active_round;
    if (cfgR && state.roundsPopulated.includes(cfgR)) return cfgR;
    return state.roundsPopulated[state.roundsPopulated.length - 1] || 'ROUND_1';
  }

  function getLatestScoredRound() {
    for (let i = ROUNDS_META.length - 1; i >= 0; i--) {
      const rId = ROUNDS_META[i].id;
      const any = Object.values(state.contestants).some((c) => {
        const rec = c.rounds[rId];
        return rec && (rec.overallRank !== null || rec.circleRank !== null || rec.totalPower !== null);
      });
      if (any) return rId;
    }
    return getLatestActiveRound();
  }

  function getVoteAvailableRounds() {
    const set = new Set([...state.roundsPopulated, ...Object.keys(state.votesByRound)]);
    return ROUNDS_META.map((r) => r.id).filter((id) => id !== 'PRERANK' && set.has(id));
  }

  function getStagesAvailableRounds() {
    const withPerfs = ROUNDS_META.map((r) => r.id).filter((rId) =>
      Object.values(state.contestants).some((c) => {
        const rec = c.rounds[rId];
        return rec && (rec.perf1 || rec.perf1Url || rec.perf2 || rec.perf2Url);
      })
    );
    return withPerfs.length ? withPerfs : state.roundsPopulated.filter((id) => id !== 'PRERANK');
  }

  function getWinnersList() {
    const winners = [];
    Object.values(state.contestants).forEach((c) => {
      for (let i = ROUNDS_META.length - 1; i >= 0; i--) {
        const rec = c.rounds[ROUNDS_META[i].id];
        if (rec && rec.status === 'winner') {
          winners.push({ cand: c, rec, roundId: ROUNDS_META[i].id });
          break;
        }
      }
    });
    winners.sort((a, b) => (a.rec.overallRank ?? 99) - (b.rec.overallRank ?? 99) || a.cand.name.localeCompare(b.cand.name));
    return winners;
  }

  /**
   * Calcule automatiquement les distinctions d'un initié à partir des cycles publiés.
   */
  function computeCandidateHonors(cand) {
    const honors = [];
    const all = Object.values(state.contestants);
    const judgeNames = { neitsu: '✹ Neitsu', kaina: '☾ Kaina', aya: '✦ Aya', hauras: '☉ Hauras' };

    state.roundsPopulated.forEach((rId) => {
      const rm = ROUND_MAP[rId];
      const rec = cand.rounds[rId];
      if (!rm || !rec) return;

      if (rec.overallRank === 1) {
        honors.push({ icon: '♛', label: `#1 Overall (${rm.short})` });
      } else if (rec.circleRank === 1) {
        const cObj = CIRCLES[rec.circle] || CIRCLES.Soleil;
        honors.push({ icon: cObj.glyph, label: `#1 ${cObj.label} (${rm.short})` });
      }

      if (rm.isScoredRank) {
        // Meilleure note vocale du cycle
        let maxVocal = -1;
        all.forEach((o) => {
          const v = o.rounds[rId]?.vocal;
          if (v !== null && v !== undefined && v > maxVocal) maxVocal = v;
        });
        if (maxVocal > 0 && rec.vocal !== null && rec.vocal === maxVocal) {
          honors.push({ icon: '★', label: `Best Vocal ${rec.vocal} (${rm.short})` });
        }

        // #1 d'un Oracle
        Object.keys(judgeNames).forEach((jk) => {
          if (rec.judges?.[jk] === 1) {
            honors.push({ icon: '✦', label: `${judgeNames[jk]}'s #1 (${rm.short})` });
          }
        });
      }
    });

    // Biggest Climber entre 2 cycles scorés consécutifs publiés
    for (let i = 1; i < state.roundsPopulated.length; i++) {
      const prevId = state.roundsPopulated[i - 1];
      const curId = state.roundsPopulated[i];
      let bestGain = 0;
      all.forEach((o) => {
        const rPrev = o.rounds[prevId]?.overallRank;
        const rCur = o.rounds[curId]?.overallRank;
        if (rPrev && rCur && (rPrev - rCur) > bestGain) bestGain = rPrev - rCur;
      });
      const myPrev = cand.rounds[prevId]?.overallRank;
      const myCur = cand.rounds[curId]?.overallRank;
      if (bestGain >= 4 && myPrev && myCur && (myPrev - myCur) === bestGain) {
        honors.push({ icon: '▲', label: `Biggest Climber +${bestGain} (${ROUND_MAP[curId]?.short || curId})` });
      }
    }

    return honors;
  }

  function hasAnyHaurasPubliclyRevealed() {
    return Object.values(state.contestants).some((c) =>
      Object.values(c.rounds).some((rec) => rec.status === 'saved_hauras')
    );
  }

  function isEliminatedBeforeRound(cand, targetRoundId) {
    const tIdx = ROUNDS_META.findIndex((r) => r.id === targetRoundId);
    for (let i = 0; i < tIdx; i++) {
      const rec = cand.rounds[ROUNDS_META[i].id];
      if (rec && (rec.status === 'eliminated' || rec.status === 'did_not_record')) return true;
    }
    return false;
  }

  function getEffectiveStatus(cand, roundId) {
    if (isEliminatedBeforeRound(cand, roundId)) return 'eliminated';
    const rec = cand.rounds[roundId];
    if (rec?.status) return rec.status;
    for (let i = ROUNDS_META.length - 1; i >= 0; i--) {
      const r = cand.rounds[ROUNDS_META[i].id];
      if (r?.status) return r.status;
    }
    return 'safe';
  }

  function getCircleForRound(cand, roundId) {
    return cand.rounds[roundId]?.circle || cand.circle || 'Soleil';
  }

  function parseParisTimestamp(str) {
    const s = String(str || '').trim();
    let y, mo, d, h = '23', mi = '59', sec = '00';
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[\sT](\d{2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      [, y, mo, d, h = '23', mi = '59', sec = '00'] = m;
    } else {
      m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:[\sT](\d{2}):(\d{2})(?::(\d{2}))?)?/);
      if (!m) return null;
      [, d, mo, y, h = '23', mi = '59', sec = '00'] = m;
    }
    const month = parseInt(mo, 10);
    const offset = (month >= 4 && month <= 10) ? '+02:00' : '+01:00';
    const ts = Date.parse(`${y}-${mo}-${d}T${h}:${mi}:${sec}${offset}`);
    return Number.isFinite(ts) ? ts : null;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return '00d 00h 00m 00s';
    const sec = Math.floor(ms / 1000);
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(d).padStart(2, '0')}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  function updateNavUI() {
    const landing = document.getElementById('landing-menu');
    const dash = document.getElementById('app-dashboard');
    const isLanding = state.route === 'landing';
    landing.classList.toggle('active', isLanding);
    dash.classList.toggle('active', !isLanding);

    document.querySelectorAll('.nav-link').forEach((a) => {
      const r = a.dataset.route;
      a.classList.toggle('active', state.route === r || (state.route === 'profile' && r === 'contestants'));
    });
    document.querySelectorAll('.circle-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.circle === state.activeCircle);
    });
    const hallNav = document.getElementById('navHallLink');
    if (hallNav) {
      const hasOfficialWinners = getWinnersList().length > 0;
      hallNav.style.display = '';
      hallNav.innerHTML = hasOfficialWinners ? '<span>♛</span> KÆOS' : '<span>♛</span> Lineup';
    }
  }

  function syncRouteFromHash() {
    const h = window.location.hash.replace(/^#/, '');
    if (!h) { state.route = 'landing'; state.profileId = null; }
    else if (h.startsWith('profile/')) { state.route = 'profile'; state.profileId = normalizeKey(decodeURIComponent(h.slice(8))); }
    else if (['contestants', 'rankings', 'stages', 'votes', 'grimoire', 'hall'].includes(h)) { state.route = h; state.profileId = null; }
    else { state.route = 'contestants'; state.profileId = null; }
    updateNavUI();
    renderActiveView();
  }

  function renderActiveView() {
    destroyCharts();
    if (state.route === 'landing') return;
    const main = document.getElementById('app-main');
    if (!main) return;
    if (state.route === 'contestants') renderContestantsView(main);
    else if (state.route === 'profile') renderProfileView(main);
    else if (state.route === 'rankings') renderRankingsView(main);
    else if (state.route === 'stages') renderStagesView(main);
    else if (state.route === 'votes') renderVotesView(main);
    else if (state.route === 'grimoire') renderGrimoireView(main);
    else if (state.route === 'hall') renderHallView(main);
  }

  // ── VUE 1 : INITIATES ─────────────────────────────────────────────────────
  function renderContestantsView(main) {
    const activeRound = getLatestActiveRound();
    const scoredRound = getLatestScoredRound();
    const all = Object.values(state.contestants);
    const alive = all.filter((c) => !['eliminated', 'did_not_record'].includes(getEffectiveStatus(c, activeRound)));
    const consumed = all.length - alive.length;
    const cntByCircle = (ck) => alive.filter((c) => getCircleForRound(c, activeRound) === ck).length;
    const showHaurasOption = hasAnyHaurasPubliclyRevealed();

    const recTs = parseParisTimestamp(state.liveConfig.record_deadline);
    const showRecBanner = recTs && recTs > Date.now();

    let list = all.filter((c) => {
      const ck = getCircleForRound(c, activeRound);
      if (state.activeCircle !== 'Global' && ck !== state.activeCircle) return false;
      if (state.search && !c.name.toLowerCase().includes(state.search.toLowerCase())) return false;
      const st = getEffectiveStatus(c, activeRound);
      if (state.statusFilter !== 'all' && st !== state.statusFilter) return false;
      return true;
    });

    list.sort((a, b) => {
      const stA = getEffectiveStatus(a, activeRound);
      const stB = getEffectiveStatus(b, activeRound);
      const deadA = stA === 'eliminated' || stA === 'did_not_record' ? 1 : 0;
      const deadB = stB === 'eliminated' || stB === 'did_not_record' ? 1 : 0;
      if (deadA !== deadB) return deadA - deadB;
      const rkA = getScopedRank(a, scoredRound, state.activeCircle) ?? getScopedRank(a, activeRound, state.activeCircle) ?? 999;
      const rkB = getScopedRank(b, scoredRound, state.activeCircle) ?? getScopedRank(b, activeRound, state.activeCircle) ?? 999;
      return rkA !== rkB ? rkA - rkB : a.name.localeCompare(b.name);
    });

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">${CIRCLES[state.activeCircle].glyph} THE GRAND READING — ${escHtml(CIRCLES[state.activeCircle].title.toUpperCase())}</h1>
          <p class="page-sub">Active Cycle : <strong>${escHtml(ROUND_MAP[activeRound]?.label || activeRound)}</strong> • ${state.activeCircle === 'Global' ? 'Global Ranking' : `Circle Ranking (${CIRCLES[state.activeCircle].title})`}</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <a class="btn btn-gold" href="#hall" style="padding:6px 13px;font-size:0.72rem;">♛ ${getWinnersList().length > 0 ? 'Official Debut Lineup' : 'Provisional Top 5 Lineup'}</a>
          <span class="status-pill" style="margin:0;">${alive.length} / ${all.length} Active Initiates</span>
        </div>
      </div>

      ${showRecBanner ? `
        <div class="countdown-banner">
          <div>
            <div style="font-family:var(--font-display);font-size:0.78rem;color:var(--gold);letter-spacing:0.12em;">✦ ${escHtml(state.liveConfig.record_label || 'SUBMISSION DEADLINE')}</div>
            <div style="font-size:0.76rem;color:var(--text-soft);">Paris Time : ${escHtml(state.liveConfig.record_deadline)}</div>
          </div>
          <div class="countdown-clock" data-countdown-ts="${recTs}">${formatCountdown(recTs - Date.now())}</div>
        </div>
      ` : ''}

      <div class="kpi-strip">
        <button class="kpi-card" data-kpi-circle="Global"><div class="kpi-label">☉ ACTIVE</div><div class="kpi-val">${alive.length} / ${all.length}</div></button>
        <button class="kpi-card" data-kpi-circle="Soleil"><div class="kpi-label">✹ SUN</div><div class="kpi-val">${cntByCircle('Soleil')}</div></button>
        <button class="kpi-card" data-kpi-circle="Lune"><div class="kpi-label">☾ MOON</div><div class="kpi-val">${cntByCircle('Lune')}</div></button>
        <button class="kpi-card" data-kpi-circle="Etoile"><div class="kpi-label">✦ STAR</div><div class="kpi-val">${cntByCircle('Etoile')}</div></button>
        <div class="kpi-card is-static"><div class="kpi-label">CONSUMED</div><div class="kpi-val" style="color:var(--ash-light);">${consumed}</div></div>
      </div>

      <div class="filters-bar">
        <input type="text" class="input" id="searchContestant" placeholder="Search an initiate by name..." value="${escHtml(state.search)}" />
        <select class="select" id="statusFilter">
          <option value="all" ${state.statusFilter === 'all' ? 'selected' : ''}>All Destinies</option>
          <option value="safe" ${state.statusFilter === 'safe' ? 'selected' : ''}>Upright • Safe</option>
          <option value="shadow" ${state.statusFilter === 'shadow' ? 'selected' : ''}>Shadow Zone</option>
          <option value="saved_oracle" ${state.statusFilter === 'saved_oracle' ? 'selected' : ''}>Saved by Oracle</option>
          ${showHaurasOption ? `<option value="saved_hauras" ${state.statusFilter === 'saved_hauras' ? 'selected' : ''}>☉ Saved by Hauras</option>` : ''}
          <option value="saved_public" ${state.statusFilter === 'saved_public' ? 'selected' : ''}>Saved by Public</option>
          <option value="eliminated" ${state.statusFilter === 'eliminated' ? 'selected' : ''}>Consumed to Ash</option>
          <option value="did_not_record" ${state.statusFilter === 'did_not_record' ? 'selected' : ''}>Did Not Record</option>
        </select>
      </div>

      <div class="contestants-grid">
        ${list.map((c) => {
          const ck = getCircleForRound(c, activeRound);
          const ct = CIRCLES[ck] || CIRCLES.Soleil;
          const st = getEffectiveStatus(c, activeRound);
          const rk = getScopedRank(c, scoredRound, state.activeCircle) ?? getScopedRank(c, activeRound, state.activeCircle);
          const imgUrl = getPortraitUrl(c.id, st === 'shadow');
          return `
            <button class="initiate-card status-${st}" data-open-profile="${escHtml(c.id)}" type="button">
              <div class="init-top-row">
                <span>${ct.glyph} ${ct.label.toUpperCase()}</span>
                <span>${rk ? `ARCANA #${String(rk).padStart(2, '0')}` : 'ARCANA'}</span>
              </div>
              <div class="init-portrait-wrap">
                ${imgUrl ? `<img class="init-portrait" src="${escHtml(imgUrl)}" alt="${escHtml(c.name)}" loading="lazy" />` : `<span style="font-size:2rem;color:var(--gold);">${ct.glyph}</span>`}
              </div>
              <div class="init-name">${escHtml(c.name.toUpperCase())}</div>
              <div class="init-circle">${escHtml(ct.title)}</div>
              <span class="status-pill st-${st}">${escHtml(statusLabel(st))}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    main.querySelectorAll('[data-kpi-circle]').forEach((b) => b.addEventListener('click', () => {
      state.activeCircle = b.dataset.kpiCircle;
      updateNavUI();
      renderActiveView();
    }));
    main.querySelector('#searchContestant')?.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.search = e.target.value;
      renderContestantsView(main);
      const inp = main.querySelector('#searchContestant');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    main.querySelector('#statusFilter')?.addEventListener('change', (e) => {
      state.statusFilter = e.target.value;
      renderContestantsView(main);
    });
    main.querySelectorAll('[data-open-profile]').forEach((b) => b.addEventListener('click', () => {
      window.location.hash = `#profile/${encodeURIComponent(b.dataset.openProfile)}`;
    }));
  }

  // ── VUE 2 : PROFIL INITIÉ (Titre explicite Performance 2 + Rangs adaptés) ──
  function renderProfileView(main) {
    const all = Object.values(state.contestants).sort((a, b) => a.name.localeCompare(b.name));
    const cand = state.contestants[state.profileId] || all[0];
    if (!cand) { window.location.hash = '#contestants'; return; }

    const idx = all.findIndex((c) => c.id === cand.id);
    const prevCand = all[(idx - 1 + all.length) % all.length];
    const nextCand = all[(idx + 1) % all.length];

    const latestR = getLatestActiveRound();
    const curCircle = getCircleForRound(cand, latestR);
    const ct = CIRCLES[curCircle] || CIRCLES.Soleil;
    const curSt = getEffectiveStatus(cand, latestR);
    const imgUrl = getPortraitUrl(cand.id, curSt === 'shadow');
    const isCircleScope = state.activeCircle !== 'Global';

    let candLastScoredR = null;
    for (let i = ROUNDS_META.length - 1; i >= 1; i--) {
      const rId = ROUNDS_META[i].id;
      const rec = cand.rounds[rId];
      if (rec && (rec.vocal !== null || rec.judges.neitsu !== null || rec.totalPower !== null)) {
        candLastScoredR = rId;
        break;
      }
    }

    const transfers = [];
    let prevC = null;
    ROUNDS_META.forEach((rm) => {
      const rec = cand.rounds[rm.id];
      if (!rec) return;
      if (prevC && prevC !== rec.circle) {
        transfers.push(`${rm.label} : ${CIRCLES[prevC].glyph} ${CIRCLES[prevC].label} ➔ ${CIRCLES[rec.circle].glyph} ${CIRCLES[rec.circle].label}`);
      }
      prevC = rec.circle;
    });

    const visibleCycles = ROUNDS_META.filter((rm) => cand.rounds[rm.id]);
    const rituals = visibleCycles.filter((rm) => {
      const r = cand.rounds[rm.id];
      return r.perf1 || r.perf1Url || r.perf2 || r.perf2Url;
    });
    const honors = computeCandidateHonors(cand);

    main.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
        <div style="display:flex;gap:8px;">
          <a class="btn" href="#contestants">← All Initiates</a>
          <a class="btn" href="#profile/${encodeURIComponent(prevCand.id)}">← ${escHtml(prevCand.name)}</a>
          <a class="btn" href="#profile/${encodeURIComponent(nextCand.id)}">${escHtml(nextCand.name)} →</a>
        </div>
        <button class="btn btn-gold" id="shareProfileBtn" type="button">✦ Share Card Link</button>
      </div>

      <div class="panel panel-gold">
        <div class="profile-hero">
          <div class="profile-portrait-card">
            ${imgUrl ? `<img src="${escHtml(imgUrl)}" alt="${escHtml(cand.name)}" />` : `<div style="height:220px;display:flex;align-items:center;justify-content:center;font-size:3rem;color:var(--gold);">${ct.glyph}</div>`}
          </div>
          <div>
            <div style="font-family:var(--font-display);font-size:0.8rem;color:var(--gold);letter-spacing:0.16em;">${ct.glyph} ${escHtml(ct.title.toUpperCase())} — ORACLE ${escHtml(ct.leader.toUpperCase())}</div>
            <h1 class="page-title" style="margin-top:6px;">${escHtml(cand.name.toUpperCase())}</h1>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <span class="status-pill st-${curSt}">${escHtml(statusLabel(curSt))}</span>
              ${transfers.map((tr) => `<span class="status-pill">⇄ ${escHtml(tr)}</span>`).join('')}
            </div>
            ${honors.length ? `
              <div class="honors-strip">
                ${honors.map((h) => `<span class="honor-badge"><span>${h.icon}</span> ${escHtml(h.label)}</span>`).join('')}
              </div>
            ` : ''}
            <div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:14px;font-size:0.86rem;color:var(--text-soft);">
              ${cand.country ? `<span><strong>Land :</strong> ${escHtml(cand.country)}</span>` : ''}
              ${cand.pronouns ? `<span><strong>Identity :</strong> ${escHtml(cand.pronouns)}</span>` : ''}
              ${cand.instagram ? `<span><strong>Instagram :</strong> ${escHtml(cand.instagram)}</span>` : ''}
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>✦ Book of Cycles</span></div>
        <div class="table-scroll">
          <table class="kaeos-table">
            <thead>
              <tr>
                <th class="align-left">Cycle</th>
                <th>Circle</th>
                <th>Circle Rank</th>
                <th>Global Rank</th>
                <th>Vocal &amp; Bonus</th>
                <th>✹ Neitsu</th>
                <th>☾ Kaina</th>
                <th>✦ Aya</th>
                <th>☉ Hauras</th>
                <th>Total Power</th>
                <th>Destiny</th>
              </tr>
            </thead>
            <tbody>
              ${visibleCycles.map((rm) => {
                const rec = cand.rounds[rm.id];
                const isPre = rm.id === 'PRERANK';
                const cObj = CIRCLES[rec.circle] || CIRCLES.Soleil;
                return `
                  <tr>
                    <td class="align-left"><strong>${escHtml(rm.label)}</strong></td>
                    <td>${cObj.glyph} ${escHtml(cObj.label)}</td>
                    <td><strong style="color:var(--gold-bright);">${rec.circleRank ? '#' + rec.circleRank : '—'}</strong> <small style="color:var(--muted);">/${rm.circlePool}</small></td>
                    <td><strong>${rec.overallRank ? '#' + rec.overallRank : '—'}</strong> <small style="color:var(--muted);">/${rm.pool}</small></td>
                    <td>
                      ${rec.vocal !== null ? `${rec.vocal}${isPre ? '/40' : '/100'}` : '—'}
                      ${rec.bonus ? `<span class="xfer-tag">${rec.bonus > 0 ? '+' : ''}${rec.bonus}</span>` : ''}
                    </td>
                    <td>${rec.judges.neitsu !== null ? (isPre ? `${rec.judges.neitsu}/10` : `${rec.judges.neitsu === 1 ? '★ ' : ''}#${rec.judges.neitsu}`) : '—'}</td>
                    <td>${rec.judges.kaina !== null ? (isPre ? `${rec.judges.kaina}/10` : `${rec.judges.kaina === 1 ? '★ ' : ''}#${rec.judges.kaina}`) : '—'}</td>
                    <td>${rec.judges.aya !== null ? (isPre ? `${rec.judges.aya}/10` : `${rec.judges.aya === 1 ? '★ ' : ''}#${rec.judges.aya}`) : '—'}</td>
                    <td>${rec.judges.hauras !== null ? (isPre ? `${rec.judges.hauras}/10` : `${rec.judges.hauras === 1 ? '★ ' : ''}#${rec.judges.hauras}`) : '—'}</td>
                    <td><strong style="color:var(--gold-bright);">${rec.totalPower !== null ? rec.totalPower : '—'}</strong></td>
                    <td><span class="status-pill st-${rec.status}" style="margin:0;">${escHtml(statusLabel(rec.status))}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${rituals.length ? `
        <div class="panel">
          <div class="panel-title"><span>✦ Rituals (Performances)</span></div>
          <div class="ritual-grid">
            ${rituals.map((rm) => {
              const rec = cand.rounds[rm.id];
              const hasPerf2 = Boolean(rec.perf2 || rec.perf2Url);
              return `
                <div class="ritual-card">
                  <div style="font-family:var(--font-display);font-size:0.72rem;color:var(--gold);letter-spacing:0.1em;">${escHtml(rm.label)}</div>

                  <!-- RITUAL 1 -->
                  <div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;">
                    <div style="font-weight:700;font-size:0.92rem;color:var(--gold-bright);">${escHtml(rec.perf1 || 'Group Performance')}</div>
                    ${rec.perf1Url ? `<a class="btn btn-gold" style="padding:5px 11px;font-size:0.68rem;width:fit-content;" href="${escHtml(rec.perf1Url)}" target="_blank" rel="noopener noreferrer">✦ Observe Ritual 1</a>` : ''}
                  </div>

                  <!-- RITUAL 2 (Titre explicite affiché au-dessus du bouton !) -->
                  ${hasPerf2 ? `
                    <div style="display:flex;flex-direction:column;gap:5px;margin-top:8px;padding-top:8px;border-top:1px solid var(--line);">
                      <div style="font-size:0.68rem;color:var(--gold);letter-spacing:0.08em;text-transform:uppercase;">Ritual 2</div>
                      <div style="font-weight:700;font-size:0.9rem;color:var(--text);">${escHtml(rec.perf2 || 'Bonus / Theme Song Performance')}</div>
                      ${rec.perf2Url ? `<a class="btn" style="padding:5px 11px;font-size:0.68rem;width:fit-content;" href="${escHtml(rec.perf2Url)}" target="_blank" rel="noopener noreferrer">✦ Observe Ritual 2</a>` : ''}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div class="charts-split">
        <div class="panel">
          <div class="panel-title"><span>✦ Aura Pentagram ${candLastScoredR ? `(${ROUND_MAP[candLastScoredR].label})` : ''}</span></div>
          ${candLastScoredR ? `<div class="chart-box"><canvas id="profileRadarCanvas"></canvas></div>` : `<p style="color:var(--muted);padding:40px 10px;text-align:center;">Pentagram unlocks once scored in Round 1+.</p>`}
        </div>
        <div class="panel">
          <div class="panel-title"><span>✦ Aura Fluctuation (${isCircleScope ? 'Circle Rank' : 'Global Rank'})</span></div>
          <div class="chart-box"><canvas id="profileLineCanvas"></canvas></div>
        </div>
      </div>
    `;

    main.querySelector('#shareProfileBtn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(window.location.href); } catch {}
      showToast(`Card link copied for ${cand.name}!`);
    });

    if (typeof Chart !== 'undefined') {
      if (candLastScoredR) {
        const rec = cand.rounds[candLastScoredR];
        const pool = ROUND_MAP[candLastScoredR].pool;
        const normJudge = (rk) => rk ? Math.round(Math.max(5, ((pool - rk + 1) / pool) * 100)) : 0;
        const rCtx = document.getElementById('profileRadarCanvas');
        if (rCtx) {
          state.charts.push(new Chart(rCtx, {
            type: 'radar',
            data: {
              labels: ['✹ Neitsu', '☾ Kaina', '✦ Aya', '☉ Hauras', 'Vocal /100'],
              datasets: [{
                label: cand.name,
                data: [normJudge(rec.judges.neitsu), normJudge(rec.judges.kaina), normJudge(rec.judges.aya), normJudge(rec.judges.hauras), rec.vocal || 0],
                backgroundColor: 'rgba(226, 185, 97, 0.22)',
                borderColor: '#E2B961', pointBackgroundColor: '#FFF5CC', borderWidth: 2,
              }],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              scales: { r: { min: 0, max: 100, grid: { color: 'rgba(226,185,97,0.16)' }, angleLines: { color: 'rgba(226,185,97,0.16)' }, pointLabels: { color: '#FFF5CC', font: { family: 'Cinzel', size: 11 } }, ticks: { display: false } } },
              plugins: { legend: { display: false } },
            },
          }));
        }
      }

      const lCtx = document.getElementById('profileLineCanvas');
      if (lCtx) {
        const plotCycles = ROUNDS_META.filter((r) => state.roundsPopulated.includes(r.id));
        const maxAxis = isCircleScope ? 16 : 48;
        state.charts.push(new Chart(lCtx, {
          type: 'line',
          data: {
            labels: plotCycles.map((r) => r.short),
            datasets: [{
              label: cand.name,
              data: plotCycles.map((r) => getScopedRank(cand, r.id, state.activeCircle)),
              borderColor: '#E2B961', backgroundColor: '#FFF5CC', borderWidth: 3, pointRadius: 5, tension: 0.22, spanGaps: false,
            }],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
              y: { reverse: true, min: 1, max: maxAxis, grid: { color: 'rgba(226,185,97,0.12)' }, ticks: { color: '#C8C1B4' } },
              x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#E2B961', font: { family: 'Cinzel' } } },
            },
            plugins: { legend: { display: false } },
          },
        }));
      }
    }
  }

  // ── VUE 3 : ALIGNMENT ─────────────────────────────────────────────────────
  function renderRankingsView(main) {
    const activeR = state.rankingsRound;
    const isPre = activeR === 'PRERANK';
    const isCircleScope = state.activeCircle !== 'Global';

    const all = Object.values(state.contestants).filter((c) => {
      if (!c.rounds[activeR]) return false;
      if (isCircleScope && getCircleForRound(c, activeR) !== state.activeCircle) return false;
      return true;
    });

    const metricVal = (c, rId) => {
      const rec = c.rounds[rId];
      if (!rec) return null;
      if (state.rankingsView === 'total') return rec.totalPower;
      if (['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView)) return rec.judges[state.rankingsView];
      // En mode officiel : Circle Rank si dans un Cercle, Overall Rank si Global !
      return getScopedRank(c, rId, state.activeCircle);
    };

    const higherIsBetter = state.rankingsView === 'total' || (isPre && ['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView));
    all.sort((a, b) => {
      const va = metricVal(a, activeR);
      const vb = metricVal(b, activeR);
      if (va === null && vb === null) return a.name.localeCompare(b.name);
      if (va === null) return 1;
      if (vb === null) return -1;
      return higherIsBetter ? (vb - va) : (va - vb);
    });

    const visibleRounds = ROUNDS_META.filter((rm) => state.roundsPopulated.includes(rm.id));

    const byVerdict = { shadow: [], saved_oracle: [], saved_hauras: [], saved_public: [], eliminated: [] };
    all.forEach((c) => {
      const st = c.rounds[activeR]?.status;
      if (st === 'did_not_record') byVerdict.eliminated.push(c);
      else if (byVerdict[st]) byVerdict[st].push(c);
    });

    const verdictCards = [
      { k: 'shadow', lbl: 'Shadow Zone', list: byVerdict.shadow },
      { k: 'saved_oracle', lbl: "Oracle's Grace", list: byVerdict.saved_oracle },
      ...(byVerdict.saved_hauras.length > 0 ? [{ k: 'saved_hauras', lbl: '☉ Saved by Hauras', list: byVerdict.saved_hauras }] : []),
      { k: 'saved_public', lbl: "Scale's Grace", list: byVerdict.saved_public },
      { k: 'eliminated', lbl: 'Consumed / DNR', list: byVerdict.eliminated },
    ];

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">❖ CELESTIAL ALIGNMENT — ${escHtml(ROUND_MAP[activeR]?.label.toUpperCase() || activeR)}</h1>
          <p class="page-sub">${isCircleScope ? `${CIRCLES[state.activeCircle].title} Ranking` : 'Global Sanctuary Ranking'} • Official Progression</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select class="select" id="rankingsRoundSel">
            ${visibleRounds.map((rm) => `<option value="${rm.id}" ${rm.id === activeR ? 'selected' : ''}>${escHtml(rm.label)} (/${isCircleScope ? rm.circlePool : rm.pool})</option>`).join('')}
          </select>
          <select class="select" id="rankingsViewSel">
            <option value="official" ${state.rankingsView === 'official' ? 'selected' : ''}>${isCircleScope ? 'Circle Rank' : 'Global Rank'}</option>
            <option value="total" ${state.rankingsView === 'total' ? 'selected' : ''}>Total Power</option>
            <option value="neitsu" ${state.rankingsView === 'neitsu' ? 'selected' : ''}>✹ Neitsu</option>
            <option value="kaina" ${state.rankingsView === 'kaina' ? 'selected' : ''}>☾ Kaina</option>
            <option value="aya" ${state.rankingsView === 'aya' ? 'selected' : ''}>✦ Aya</option>
            <option value="hauras" ${state.rankingsView === 'hauras' ? 'selected' : ''}>☉ Hauras</option>
          </select>
        </div>
      </div>

      <div class="panel">
        <div class="table-scroll">
          <table class="kaeos-table">
            <thead>
              <tr>
                <th>#</th>
                <th class="align-left">Initiate</th>
                ${visibleRounds.map((rm) => `<th>${escHtml(rm.short)} <small style="opacity:0.65;">/${isCircleScope ? rm.circlePool : rm.pool}</small></th>`).join('')}
                <th>Status (${escHtml(ROUND_MAP[activeR]?.short || '')})</th>
              </tr>
            </thead>
            <tbody>
              ${all.map((c, idx) => {
                const st = c.rounds[activeR]?.status || 'safe';
                return `
                  <tr class="row-clickable" data-row-profile="${escHtml(c.id)}">
                    <td><strong style="color:var(--gold);">${idx + 1}</strong></td>
                    <td class="align-left"><strong>${escHtml(c.name)}</strong></td>
                    ${visibleRounds.map((rm, rIdx) => {
                      const rec = c.rounds[rm.id];
                      if (!rec) return `<td style="color:var(--muted);">—</td>`;
                      const v = metricVal(c, rm.id);
                      let deltaHtml = '';
                      if (rIdx > 0 && v !== null) {
                        const prevRm = visibleRounds[rIdx - 1];
                        const skipPreJudge = prevRm.id === 'PRERANK' && ['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView);
                        const pv = skipPreJudge ? null : metricVal(c, prevRm.id);
                        if (pv !== null) {
                          const d = state.rankingsView === 'total' ? (v - pv) : (pv - v);
                          deltaHtml = d > 0 ? `<span class="delta-up">▲${Math.round(d)}</span>` : (d < 0 ? `<span class="delta-dn">▼${Math.abs(Math.round(d))}</span>` : `<span class="delta-eq">=</span>`);
                        }
                      }
                      const prevC = rIdx > 0 ? c.rounds[visibleRounds[rIdx - 1].id]?.circle : null;
                      const xfer = prevC && prevC !== rec.circle ? `<span class="xfer-tag">⇄${CIRCLES[rec.circle].glyph}</span>` : '';
                      const disp = v === null ? '—' : (state.rankingsView === 'total' ? v : (rm.id === 'PRERANK' && ['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView) ? `${v}/10` : `#${v}`));
                      return `<td><strong>${disp}</strong>${deltaHtml}${xfer}</td>`;
                    }).join('')}
                    <td><span class="status-pill st-${st}" style="margin:0;">${escHtml(statusLabel(st))}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>✦ The Oracles' Judgment — ${escHtml(ROUND_MAP[activeR]?.label || activeR)}</span></div>
        <div class="quota-grid">
          ${verdictCards.map((g) => `
            <div class="quota-box" style="text-align:left;">
              <div class="quota-lbl">${g.lbl} (${g.list.length})</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
                ${g.list.map((c) => `<a class="status-pill st-${g.k}" style="margin:0;" href="#profile/${encodeURIComponent(c.id)}">${escHtml(c.name)}</a>`).join('') || `<span style="font-size:0.78rem;color:var(--muted);">None</span>`}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <span>✦ Web of Destiny (${isCircleScope ? `${CIRCLES[state.activeCircle].title} Rank` : 'Global Rank'})</span>
          <select class="select" id="webFocusSel" style="padding:5px 10px;font-size:0.78rem;">
            ${!isCircleScope ? `<option value="top12" ${state.webFocus === 'top12' ? 'selected' : ''}>Top 12 (Readable)</option>` : ''}
            <option value="all" ${isCircleScope || state.webFocus === 'all' ? 'selected' : ''}>Show All (${all.length})</option>
            ${all.map((c) => `<option value="${escHtml(c.id)}" ${state.webFocus === c.id ? 'selected' : ''}>Focus : ${escHtml(c.name)}</option>`).join('')}
          </select>
        </div>
        <div class="chart-box" style="height:390px;"><canvas id="webDestinyCanvas"></canvas></div>
      </div>
    `;

    main.querySelector('#rankingsRoundSel')?.addEventListener('change', (e) => { state.rankingsRound = e.target.value; renderRankingsView(main); });
    main.querySelector('#rankingsViewSel')?.addEventListener('change', (e) => { state.rankingsView = e.target.value; renderRankingsView(main); });
    main.querySelector('#webFocusSel')?.addEventListener('change', (e) => { state.webFocus = e.target.value; renderRankingsView(main); });
    main.querySelectorAll('[data-row-profile]').forEach((tr) => tr.addEventListener('click', () => {
      window.location.hash = `#profile/${encodeURIComponent(tr.dataset.rowProfile)}`;
    }));

    if (typeof Chart !== 'undefined') {
      const ctx = document.getElementById('webDestinyCanvas');
      if (ctx) {
        const subset = (state.webFocus === 'top12' && !isCircleScope)
          ? all.slice(0, 12)
          : (state.webFocus === 'all' || (state.webFocus === 'top12' && isCircleScope) ? all : all.filter((c) => c.id === state.webFocus));
        const palette = ['#FFF5CC', '#E2B961', '#D4A548', '#C69238', '#F6D98B', '#B88928', '#E9C573', '#DFB256'];
        const plotRounds = visibleRounds.filter((rm) => rm.id !== 'PRERANK' || !['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView));
        const maxRankY = isCircleScope
          ? Math.max(13, ...plotRounds.map((r) => ROUND_MAP[r.id]?.circlePool || 16))
          : (state.webFocus === 'top12' ? 24 : 48);

        state.charts.push(new Chart(ctx, {
          type: 'line',
          data: {
            labels: plotRounds.map((r) => r.short),
            datasets: subset.map((c, i) => ({
              label: c.name,
              data: plotRounds.map((r) => metricVal(c, r.id)),
              borderColor: palette[i % palette.length],
              borderWidth: subset.length === 1 ? 3.5 : 2,
              pointRadius: subset.length <= 16 ? 4 : 2,
              tension: 0.22,
              spanGaps: false,
            })),
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
              y: {
                reverse: state.rankingsView !== 'total',
                min: state.rankingsView === 'total' ? undefined : 1,
                max: state.rankingsView === 'total' ? undefined : maxRankY,
                grid: { color: 'rgba(226,185,97,0.12)' },
                ticks: { color: '#C8C1B4', stepSize: isCircleScope ? 1 : undefined },
              },
              x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#E2B961', font: { family: 'Cinzel' } } },
            },
            plugins: { legend: { display: subset.length <= 16, labels: { color: '#F4F0E8', font: { size: 11 } } } },
          },
        }));
      }
    }
  }

  // ── VUE 4 : THE SCALE (Barres proportionnelles au #1 + Isolation R1/R2) ──
  function renderVotesView(main) {
    const availRounds = getVoteAvailableRounds();
    const rId = availRounds.includes(state.votesRound) ? state.votesRound : (availRounds[availRounds.length - 1] || 'ROUND_1');
    state.votesRound = rId;
    const rm = ROUND_MAP[rId] || ROUND_MAP.ROUND_1;

    const isCfgRound = normalizeRoundId(state.liveConfig.vote_round) === rId;
    const voteTs = isCfgRound ? parseParisTimestamp(state.liveConfig.vote_deadline) : null;
    const deadlinePassed = Boolean(isCfgRound && voteTs && voteTs <= Date.now());
    const roundKeySuffix = rId === 'FINAL' ? 'final' : rId.replace('ROUND_', 'r').toLowerCase();
    const formUrl = safeUrl(state.liveConfig[`vote_form_url_${roundKeySuffix}`] || (isCfgRound ? state.liveConfig.vote_form_url : '') || CONFIG.DEFAULT_VOTE_FORM_URL);

    const roundVotesMap = state.votesByRound[rId] || {};
    const eligible = Object.values(state.contestants).filter((c) => {
      if (isEliminatedBeforeRound(c, rId)) return false;
      if (state.activeCircle !== 'Global' && getCircleForRound(c, rId) !== state.activeCircle) return false;
      const st = c.rounds[rId]?.status;
      return st === 'shadow' || st === 'saved_public' || st === 'saved_oracle' || st === 'saved_hauras' || st === 'eliminated' || Boolean(roundVotesMap[c.id]);
    });

    const hasFinalizedVerdicts = eligible.some((c) => {
      const st = c.rounds[rId]?.status;
      return st === 'saved_public' || st === 'eliminated';
    });

    const showLiveVal = String(state.liveConfig.show_live_votes || 'OUI').toLowerCase();
    const isVeiled = ['non', 'no', 'false', '0', 'off', 'cache', 'caché', 'hidden', 'masque', 'masqué'].includes(showLiveVal) && !hasFinalizedVerdicts;
    const votingOpen = Boolean(isCfgRound && !deadlinePassed && !hasFinalizedVerdicts && eligible.length > 0);

    const rows = eligible.map((c) => ({
      cand: c,
      votes: roundVotesMap[c.id]?.total || 0,
      status: c.rounds[rId]?.status || 'shadow',
      circle: getCircleForRound(c, rId),
    }));
    const totalVotes = rows.reduce((a, x) => a + x.votes, 0);
    const maxVotes = Math.max(1, ...rows.map((x) => x.votes)); // Référence #1 = 100 % de la largeur de barre !
    rows.sort((a, b) => isVeiled ? a.cand.name.localeCompare(b.cand.name) : (b.votes - a.votes || a.cand.name.localeCompare(b.cand.name)));

    const mult = (state.activeCircle === 'Global' && !rm.quotas?.global) ? 3 : 1;
    const q = rm.quotas || { shadow: 0, oracle: 0, public: 0, elim: 0 };
    const haurasSavedCount = rows.filter((x) => x.status === 'saved_hauras').length;

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">⚖ THE GOLDEN SCALE — ${escHtml(rm.label.toUpperCase())}</h1>
          <p class="page-sub">Public Salvation Verdict • Strictly Scoped per Cycle</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <select class="select" id="votesRoundSel">
            ${availRounds.map((id) => `<option value="${id}" ${id === rId ? 'selected' : ''}>${escHtml(ROUND_MAP[id]?.label || id)}</option>`).join('')}
          </select>
          ${votingOpen && formUrl
            ? `<a class="btn btn-gold" href="${escHtml(formUrl)}" target="_blank" rel="noopener noreferrer">✦ Tip the Scale (Vote)</a>`
            : `<button class="btn" disabled>${hasFinalizedVerdicts || deadlinePassed ? '✧ Voting Closed' : '✧ Scale in Standby'}</button>`
          }
        </div>
      </div>

      <div class="countdown-banner ${votingOpen ? '' : 'is-closed'}">
        <div>
          <div style="font-family:var(--font-display);font-size:0.8rem;color:var(--gold-bright);letter-spacing:0.12em;">
            ${votingOpen ? `✦ ${escHtml(rm.label.toUpperCase())} VOTING IS LIVE` : (hasFinalizedVerdicts || deadlinePassed ? `✧ ${escHtml(rm.label.toUpperCase())} VERDICT SEALED` : `✧ ${escHtml(rm.label.toUpperCase())} — STANDBY`)}
          </div>
          <div style="font-size:0.76rem;color:var(--text-soft);">
            ${votingOpen && voteTs ? `Closes Paris Time : ${escHtml(state.liveConfig.vote_deadline)}` : (hasFinalizedVerdicts ? 'Final public verdicts have been inscribed in the Sanctuary.' : 'The countdown activates as soon as this cycle opens its Shadow Zone.')}
          </div>
        </div>
        ${votingOpen && voteTs ? `<div class="countdown-clock" data-countdown-ts="${voteTs}">${formatCountdown(voteTs - Date.now())}</div>` : ''}
      </div>

      <div class="panel">
        <div class="panel-title"><span>✦ Quotas for ${escHtml(rm.label)} (${state.activeCircle === 'Global' ? 'All Sanctuary' : CIRCLES[state.activeCircle].title})</span></div>
        <div class="quota-grid">
          <div class="quota-box"><div class="quota-num">${q.shadow * mult}</div><div class="quota-lbl">Shadow Zone</div></div>
          <div class="quota-box"><div class="quota-num">${q.oracle * mult}</div><div class="quota-lbl">Oracle Saves</div></div>
          ${haurasSavedCount > 0 ? `<div class="quota-box" style="border-color:var(--gold);"><div class="quota-num">${haurasSavedCount}</div><div class="quota-lbl">☉ Hauras Saves</div></div>` : ''}
          <div class="quota-box"><div class="quota-num">${q.public * mult}</div><div class="quota-lbl">Public Scale Saves</div></div>
          <div class="quota-box"><div class="quota-num" style="color:var(--danger-light);">${q.elim * mult}</div><div class="quota-lbl">Consumed Cards</div></div>
        </div>
      </div>

      <div class="panel panel-gold">
        <div class="panel-title"><span>✦ ${isVeiled ? 'Veiled Scale — Live Totals Hidden' : `Live Tally (${totalVotes} Votes Recorded)`}</span></div>
        ${!rows.length
          ? `<p style="color:var(--muted);text-align:center;padding:28px;">No nominees or votes recorded for ${escHtml(rm.label)} yet.</p>`
          : (isVeiled
            ? `<div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${rows.map((r) => `<a class="status-pill st-shadow" style="margin:0;padding:7px 14px;font-size:0.76rem;" href="#profile/${encodeURIComponent(r.cand.id)}">${CIRCLES[r.circle].glyph} ${escHtml(r.cand.name)}</a>`).join('')}
               </div>`
            : rows.map((r, i) => {
                const absPct = totalVotes > 0 ? ((r.votes / totalVotes) * 100) : 0;
                // Largeur de barre proportionnelle au #1 (#1 = 100 %) !
                const relWidth = r.votes > 0 ? Math.max(3, (r.votes / maxVotes) * 100) : 0;
                const isConsumedRow = r.status === 'eliminated' || r.status === 'did_not_record';
                const rowClass = isConsumedRow ? 'is-consumed' : (r.status === 'saved_public' ? 'is-saved-public' : '');
                return `
                  <div class="vote-row ${rowClass}">
                    <strong class="vote-rank-num" style="font-family:var(--font-display);color:var(--gold);">#${i + 1}</strong>
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                        <a class="vote-cand-link" href="#profile/${encodeURIComponent(r.cand.id)}" style="font-weight:700;color:var(--gold-bright);">${CIRCLES[r.circle].glyph} ${escHtml(r.cand.name)}</a>
                        <span style="font-size:0.8rem;color:${isConsumedRow ? '#FFB0B0' : 'var(--text-soft)'};"><strong>${r.votes}</strong> votes (${absPct.toFixed(1)}%)</span>
                      </div>
                      <div class="vote-bar-track"><div class="vote-bar-fill" style="width:${Math.min(100, relWidth).toFixed(1)}%;"></div></div>
                    </div>
                    <span class="status-pill st-${r.status}" style="margin:0;">${escHtml(statusLabel(r.status))}</span>
                  </div>
                `;
              }).join('')
          )
        }
      </div>
    `;

    main.querySelector('#votesRoundSel')?.addEventListener('change', (e) => {
      state.votesRound = e.target.value;
      renderVotesView(main);
    });
  }

  // ── VUE 5 : GRIMOIRE ──────────────────────────────────────────────────────
  function renderGrimoireView(main) {
    const rubric = [
      ['Pitch & Intonation', '/ 20'], ['Vocal Quality & Tone', '/ 10'], ['Vocal Technique', '/ 10'],
      ['Vocal Identity', '/ 10'], ['Interpretation & Emotion', '/ 10'], ['Audio & Mixing', '/ 10'],
      ['Attitude & Commitment', '/ 10'], ['Rhythm & Timing', '/ 5'], ['Pronunciation', '/ 5'],
      ['Vocal Presence', '/ 5'], ['Harmonies & Ad-libs', '/ 5'],
    ];

    const activeR = getLatestActiveRound();
    const activeIdx = Math.max(0, ROUNDS_META.findIndex((r) => r.id === activeR));
    const revealedCycles = ROUNDS_META.slice(0, activeIdx + 1);
    const hasFutureCycles = activeIdx < ROUNDS_META.length - 1;

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">☽ THE GRIMOIRE — LAWS OF KÆOS PROJECT</h1>
          <p class="page-sub">KEEP AN EYE ON US • Rules of the Sanctuary &amp; Vocal Rubric</p>
        </div>
        <a class="btn btn-gold" href="${CONFIG.INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">✦ Follow @star_kca_academy.svs</a>
      </div>

      <div class="panel panel-gold">
        <div class="panel-title"><span>✦ The Four Oracles &amp; Celestial Circles</span></div>
        <div class="oracles-grid">
          <div class="oracle-card">
            <div class="oracle-glyph">✹</div>
            <div class="oracle-name">NEITSU</div>
            <div class="oracle-role">ORACLE OF THE SUN • FOUNDER</div>
            <p class="oracle-desc">Guardian of Circle I (The Sun) and co-founder of Star KCA Academy. Guides the initiates of the solar flame.</p>
          </div>
          <div class="oracle-card">
            <div class="oracle-glyph">☾</div>
            <div class="oracle-name">KAINA</div>
            <div class="oracle-role">ORACLE OF THE MOON • S1 WINNER</div>
            <p class="oracle-desc">Guardian of Circle II (The Moon) and Season 1 champion. Evaluates poise, nuance and vocal depth.</p>
          </div>
          <div class="oracle-card">
            <div class="oracle-glyph">✦</div>
            <div class="oracle-name">AYA</div>
            <div class="oracle-role">ORACLE OF THE STAR • S2 WINNER</div>
            <p class="oracle-desc">Guardian of Circle III (The Star) and Season 2 champion. Champions artistry, color and presence.</p>
          </div>
          <div class="oracle-card">
            <div class="oracle-glyph">☉</div>
            <div class="oracle-name">HAURAS</div>
            <div class="oracle-role">THE FOURTH ORACLE • SOVEREIGN JUDGE</div>
            <p class="oracle-desc">Sovereign fourth judge standing above all three Circles. Observes every performance with impartial precision alongside the Circle Leaders.</p>
          </div>
        </div>
      </div>

      <!-- BOOK OF CYCLES -->
      <div class="panel">
        <div class="panel-title"><span>✦ The Book of Cycles</span></div>
        <div class="table-scroll">
          <table class="kaeos-table">
            <thead>
              <tr>
                <th class="align-left">Cycle</th>
                <th>Initiates</th>
                <th>Qualifying</th>
                <th>Scoring Formula</th>
                <th class="align-left">Sanctuary Rules</th>
              </tr>
            </thead>
            <tbody>
              ${revealedCycles.map((rm) => `
                <tr>
                  <td class="align-left"><strong>${escHtml(rm.label)}</strong></td>
                  <td>${rm.pool}</td>
                  <td><strong>${rm.nextPool ?? '—'}</strong></td>
                  <td>${escHtml(rm.formula)}</td>
                  <td class="align-left">${escHtml(rm.grimoireNote)}</td>
                </tr>
              `).join('')}
              ${hasFutureCycles ? `
                <tr>
                  <td class="align-left" style="color:var(--gold);"><strong>Next Cycles</strong></td>
                  <td style="color:var(--muted);">—</td>
                  <td style="color:var(--muted);">—</td>
                  <td style="color:var(--muted);">Sealed</td>
                  <td class="align-left" style="font-style:italic;color:var(--text-soft);">✦ Sealed by the Oracles — To be revealed as the Season unfolds...</td>
                </tr>
              ` : ''}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>✦ 100-Point Vocal Rubric (11 Criteria)</span></div>
        <div class="rubric-grid">
          ${rubric.map(([name, pts]) => `<div class="rubric-item"><span>${name}</span><strong>${pts}</strong></div>`).join('')}
        </div>
      </div>
    `;
  }

  // ── VUE 6 : STAGES (PERFORMANCES REGROUPÉES PAR CHANSON & CERCLE) ─────────
  function renderStagesView(main) {
    const availRounds = getStagesAvailableRounds();
    const rId = availRounds.includes(state.stagesRound) ? state.stagesRound : (availRounds[availRounds.length - 1] || 'ROUND_1');
    state.stagesRound = rId;
    const rm = ROUND_MAP[rId] || ROUND_MAP.ROUND_1;

    const all = Object.values(state.contestants).filter((c) => {
      const rec = c.rounds[rId];
      if (!rec) return false;
      if (state.activeCircle !== 'Global' && rec.circle !== state.activeCircle) return false;
      return Boolean(rec.perf1 || rec.perf1Url || rec.perf2 || rec.perf2Url);
    });

    // Regroupement par (Cercle + Chanson 1)
    const stageMap = new Map();
    const bonusMap = new Map();
    all.forEach((c) => {
      const rec = c.rounds[rId];
      if (rec.perf1 || rec.perf1Url) {
        const songTitle = rec.perf1 || 'Group Performance';
        const key = `${rec.circle}__${normalizeKey(songTitle)}`;
        if (!stageMap.has(key)) {
          stageMap.set(key, { circle: rec.circle, title: songTitle, url: rec.perf1Url || '', members: [] });
        }
        const entry = stageMap.get(key);
        if (!entry.url && rec.perf1Url) entry.url = rec.perf1Url;
        entry.members.push({ cand: c, rec });
      }
      if (rec.perf2 || rec.perf2Url) {
        const bTitle = rec.perf2 || 'Theme Song / Bonus Ritual';
        const bKey = `${rec.circle}__${normalizeKey(bTitle)}`;
        if (!bonusMap.has(bKey)) {
          bonusMap.set(bKey, { circle: rec.circle, title: bTitle, url: rec.perf2Url || '', members: [] });
        }
        const bEntry = bonusMap.get(bKey);
        if (!bEntry.url && rec.perf2Url) bEntry.url = rec.perf2Url;
        bEntry.members.push({ cand: c, rec });
      }
    });

    const circleOrder = { Soleil: 1, Lune: 2, Etoile: 3 };
    const stages = Array.from(stageMap.values()).sort((a, b) =>
      (circleOrder[a.circle] || 9) - (circleOrder[b.circle] || 9) || a.title.localeCompare(b.title)
    );
    const bonuses = Array.from(bonusMap.values()).sort((a, b) =>
      (circleOrder[a.circle] || 9) - (circleOrder[b.circle] || 9) || a.title.localeCompare(b.title)
    );

    const renderCard = (st, isBonus = false) => {
      const ct = CIRCLES[st.circle] || CIRCLES.Soleil;
      st.members.sort((a, b) => (a.rec.circleRank ?? 99) - (b.rec.circleRank ?? 99) || a.cand.name.localeCompare(b.cand.name));
      return `
        <div class="stage-card">
          <div class="stage-card-head">
            <div>
              <div style="font-size:0.68rem;color:var(--gold);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:3px;">${isBonus ? '✦ Special Ritual' : `${escHtml(rm.label)} Performance`}</div>
              <div class="stage-song-title">${escHtml(st.title)}</div>
            </div>
            <span class="stage-circle-tag">${ct.glyph} ${ct.label.toUpperCase()}</span>
          </div>
          <div class="stage-members">
            ${st.members.map(({ cand, rec }) => {
              const pUrl = getPortraitUrl(cand.id, rec.status === 'shadow');
              return `
                <a class="stage-member-pill" href="#profile/${encodeURIComponent(cand.id)}">
                  ${pUrl ? `<img src="${escHtml(pUrl)}" alt="${escHtml(cand.name)}" loading="lazy" />` : `<span>${ct.glyph}</span>`}
                  <span>${escHtml(cand.name)}</span>
                </a>
              `;
            }).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;border-top:1px solid var(--line);">
            <span style="font-size:0.74rem;color:var(--muted);">${st.members.length} initiate${st.members.length > 1 ? 's' : ''}</span>
            ${st.url
              ? `<a class="btn btn-gold" style="padding:5px 12px;font-size:0.7rem;" href="${escHtml(st.url)}" target="_blank" rel="noopener noreferrer">✦ Watch Performance</a>`
              : `<span style="font-size:0.74rem;color:var(--muted);">Reel coming soon</span>`
            }
          </div>
        </div>
      `;
    };

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">♪ RITUAL STAGES — ${escHtml(rm.label.toUpperCase())}</h1>
          <p class="page-sub">${state.activeCircle === 'Global' ? 'All Three Circles' : CIRCLES[state.activeCircle].title} • Group Performances &amp; Reels</p>
        </div>
        ${availRounds.length ? `
          <select class="select" id="stagesRoundSel">
            ${availRounds.map((id) => `<option value="${id}" ${id === rId ? 'selected' : ''}>${escHtml(ROUND_MAP[id]?.label || id)}</option>`).join('')}
          </select>
        ` : ''}
      </div>

      ${rId === 'ROUND_2' ? `
        <div class="lineup-banner">
          <div>
            <div style="font-family:var(--font-display);font-size:0.78rem;color:var(--gold-bright);letter-spacing:0.12em;">✦ ROUND 2 — THE CONCEPT TRIAL (12 OFFICIAL STAGES)</div>
            <div style="font-size:0.8rem;color:var(--text-soft);margin-top:3px;">
              Each Circle Oracle hand-picked 4 songs by 4 distinct artists across 4 different concepts. 39 Initiates compete for 30 seats.
            </div>
          </div>
          <span class="concept-badge">4 CONCEPTS / CIRCLE</span>
        </div>
      ` : ''}

      ${stages.length ? `
        <div class="panel panel-gold">
          <div class="panel-title"><span>✦ Group Performances (${stages.length})</span></div>
          <div class="stages-grid">${stages.map((st) => renderCard(st, false)).join('')}</div>
        </div>
      ` : `<div class="panel"><p style="color:var(--muted);text-align:center;padding:32px;">No performances published for ${escHtml(rm.label)} yet. Check back as soon as the Reels drop!</p></div>`}

      ${bonuses.length ? `
        <div class="panel">
          <div class="panel-title"><span>✦ Special Rituals &amp; Theme Songs (${bonuses.length})</span></div>
          <div class="stages-grid">${bonuses.map((st) => renderCard(st, true)).join('')}</div>
        </div>
      ` : ''}
    `;

    main.querySelector('#stagesRoundSel')?.addEventListener('change', (e) => {
      state.stagesRound = e.target.value;
      renderStagesView(main);
    });
  }

  function getOracleBackSvg(circleKey) {
    if (circleKey === 'Lune') {
      return `<svg viewBox="0 0 120 120" class="back-emblem-svg"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/><path d="M 77 27.1 A 38 38 0 1 0 77 92.9 A 33.3 33.3 0 0 1 77 27.1 Z" fill="currentColor"/><polygon points="78,51 80.5,57.5 87,60 80.5,62.5 78,69 75.5,62.5 69,60 75.5,57.5" fill="currentColor"/><polygon points="92,35 93.6,39.4 98,41 93.6,42.6 92,47 90.4,42.6 86,41 90.4,39.4" fill="currentColor"/></svg>`;
    }
    if (circleKey === 'Etoile') {
      return `<svg viewBox="0 0 120 120" class="back-emblem-svg"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/><polygon points="60,12 68.5,49 108,60 68.5,71 60,108 51.5,71 12,60 51.5,49" fill="currentColor"/><polygon points="60,28 66.5,52.5 92,60 66.5,67.5 60,92 53.5,67.5 28,60 53.5,52.5" fill="currentColor" opacity="0.82" transform="rotate(45 60 60)"/><circle cx="60" cy="60" r="12" fill="#13100C" stroke="currentColor" stroke-width="2"/></svg>`;
    }
    return `<svg viewBox="0 0 120 120" class="back-emblem-svg"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/><g fill="currentColor"><polygon points="60,10 63.5,31 56.5,31"/><polygon points="60,110 63.5,89 56.5,89"/><polygon points="10,60 31,56.5 31,63.5"/><polygon points="110,60 89,56.5 89,63.5"/><polygon points="24,24 41,37 37,41"/><polygon points="96,96 79,83 83,79"/><polygon points="96,24 83,41 79,37"/><polygon points="24,96 37,79 41,83"/></g><circle cx="60" cy="60" r="22" fill="currentColor"/><circle cx="60" cy="60" r="16" fill="#13100C"/><polygon points="60,51 62.5,57.5 69,60 62.5,62.5 60,69 57.5,62.5 51,60 57.5,57.5" fill="currentColor"/></svg>`;
  }

  // ── VUE 7 : DEBUT LINEUP (PROVISOIRE EN COURS DE SAISON → OFFICIEL À LA FINALE) ──
  function renderHallView(main) {
    const officialWinners = getWinnersList();
    const isOfficial = officialWinners.length > 0;
    const activeRound = getLatestActiveRound();
    const scoredRound = getLatestScoredRound();
    const scoredMeta = ROUND_MAP[scoredRound] || ROUND_MAP.ROUND_1;

    // En cours de saison : projette automatiquement le Top 5 Global des initiés encore en lice !
    let topList = officialWinners;
    let challengers = [];
    if (!isOfficial) {
      const aliveRanked = Object.values(state.contestants)
        .filter((c) => !['eliminated', 'did_not_record'].includes(getEffectiveStatus(c, activeRound)))
        .map((c) => ({
          cand: c,
          rec: c.rounds[scoredRound] || c.rounds[activeRound] || { circle: c.circle, overallRank: 99, totalPower: null },
        }))
        .sort((a, b) => (a.rec.overallRank ?? 999) - (b.rec.overallRank ?? 999) || (b.rec.totalPower ?? -1) - (a.rec.totalPower ?? -1));

      topList = aliveRanked.slice(0, 5);
      challengers = aliveRanked.slice(5, 10);
    }

    const byRk = (rk) => topList[rk - 1];
    const podiumOrder = topList.length >= 5
      ? [byRk(4), byRk(2), byRk(1), byRk(3), byRk(5)].filter(Boolean)
      : topList;

    const oracles = [
      { name: 'NEITSU', circle: 'Soleil', role: 'Oracle of the Sun', img: 'neitsu.png' },
      { name: 'KAINA',  circle: 'Lune',   role: 'Oracle of the Moon', img: 'kaina.png' },
      { name: 'AYA',    circle: 'Etoile', role: 'Oracle of the Star', img: 'aya.png' },
    ];

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">${isOfficial ? '♛ HALL OF KÆOS — OFFICIAL DEBUT LINEUP' : '♛ KÆOS — PROVISIONAL DEBUT LINEUP'}</h1>
          <p class="page-sub">
            ${isOfficial
              ? 'Star KCA Academy • Season 3 • The Eight Arcana of KÆOS'
              : `Live Top 5 Projection as of <strong>${escHtml(scoredMeta.label)}</strong> • Joining Neitsu, Kaina &amp; Aya to form KÆOS (8 Members)`}
          </p>
        </div>
        <span class="status-pill">${isOfficial ? '★ Official Final Lineup' : `✦ Provisional • As of ${escHtml(scoredMeta.label)}`}</span>
      </div>

      ${!isOfficial ? `
        <div class="lineup-banner">
          <div>
            <div style="font-family:var(--font-display);font-size:0.8rem;color:var(--gold-bright);letter-spacing:0.12em;">✦ THE DEBUT ZONE — IF THE FINAL ALTAR OPENED TODAY</div>
            <p style="font-size:0.82rem;color:var(--text-soft);margin-top:4px;max-width:760px;">
              Only <strong>5 Initiates</strong> will rise at the end of Season 3 to join the 3 Founding Oracles. This provisional lineup shifts after every Cycle — nothing is sealed until the Grand Finale.
            </p>
          </div>
          <a class="btn btn-gold" href="#rankings">❖ View Full Alignment</a>
        </div>
      ` : ''}

      <div class="panel panel-gold">
        <div class="panel-title">
          <span>${isOfficial ? `★ The Chosen Arcana (Top ${topList.length})` : `★ Current Debut Zone — Top 5 Global (${escHtml(scoredMeta.label)})`}</span>
        </div>
        <div class="hall-podium-grid">
          ${podiumOrder.map((w) => {
            const rankNum = topList.indexOf(w) + 1;
            const ct = CIRCLES[w.rec.circle || w.cand.circle] || CIRCLES.Soleil;
            const imgUrl = getPortraitUrl(w.cand.id, false);
            return `
              <a class="hall-card ${rankNum === 1 ? 'is-rank1' : ''}" href="#profile/${encodeURIComponent(w.cand.id)}">
                <div style="font-family:var(--font-display);font-size:0.78rem;color:var(--gold-bright);margin-bottom:8px;">
                  ${rankNum === 1 ? '★ CENTER • #01' : `${ct.glyph} RANK #0${rankNum}`}
                </div>
                <div class="init-portrait-wrap">
                  ${imgUrl ? `<img class="init-portrait" src="${escHtml(imgUrl)}" alt="${escHtml(w.cand.name)}" />` : `<span style="font-size:2rem;color:var(--gold);">${ct.glyph}</span>`}
                </div>
                <div class="init-name">${escHtml(w.cand.name.toUpperCase())}</div>
                <div class="init-circle">${ct.glyph} ${escHtml(ct.title)}</div>
                ${w.rec.totalPower !== null && w.rec.totalPower !== undefined
                  ? `<span class="status-pill" style="margin-top:8px;">${w.rec.totalPower} PTS</span>`
                  : `<span class="status-pill" style="margin-top:8px;">${isOfficial ? '★ Chosen Arcana' : 'In Debut Zone'}</span>`
                }
              </a>
            `;
          }).join('')}
        </div>
      </div>

      ${!isOfficial && challengers.length ? `
        <div class="panel">
          <div class="panel-title">
            <span>✦ On the Cusp — Challengers (#06 – #10)</span>
            <span style="font-size:0.74rem;color:var(--muted);font-family:var(--font-ui);text-transform:none;letter-spacing:0;">Just outside the Top 5 Debut Zone</span>
          </div>
          <div class="cusp-grid">
            ${challengers.map((ch, i) => {
              const rk = i + 6;
              const ct = CIRCLES[ch.rec.circle || ch.cand.circle] || CIRCLES.Soleil;
              const imgUrl = getPortraitUrl(ch.cand.id, false);
              return `
                <a class="cusp-card" href="#profile/${encodeURIComponent(ch.cand.id)}">
                  ${imgUrl ? `<img src="${escHtml(imgUrl)}" alt="${escHtml(ch.cand.name)}" loading="lazy" />` : `<span style="color:var(--gold);font-size:1.2rem;">${ct.glyph}</span>`}
                  <div style="min-width:0;">
                    <div style="font-family:var(--font-display);font-size:0.68rem;color:var(--gold);">#${String(rk).padStart(2, '0')} • ${ct.glyph} ${escHtml(ct.label)}</div>
                    <div style="font-weight:700;font-size:0.88rem;color:var(--gold-bright);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(ch.cand.name)}</div>
                    ${ch.rec.totalPower ? `<div style="font-size:0.7rem;color:var(--muted);">${ch.rec.totalPower} pts</div>` : ''}
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}

      <div class="panel">
        <div class="panel-title"><span>✹ ☾ ✦ Joining the Three Founding Oracles (8-Member Group)</span></div>
        <div class="hall-oracles-grid">
          ${oracles.map((o) => {
            const ct = CIRCLES[o.circle];
            return `
              <div class="hall-card">
                <div style="font-family:var(--font-display);font-size:0.76rem;color:var(--gold);margin-bottom:8px;">${ct.glyph} ${escHtml(o.role.toUpperCase())}</div>
                <div class="tarot-hero-media" style="aspect-ratio:3/4;width:100%;max-height:220px;margin:0 auto 10px;">
                  <img class="leader-photo" src="${escHtml(o.img)}" alt="${escHtml(o.name)}" />
                  <div class="leader-fallback-emblem">${getOracleBackSvg(o.circle)}</div>
                </div>
                <div class="init-name">${escHtml(o.name)}</div>
                <div class="init-circle">${escHtml(ct.title)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    initLandingLeaderPhotos();
  }

  // ── Particules d'or d'ambiance ────────────────────────────────────────────
  function initAmbientSparks() {
    const cvs = document.getElementById('celestial-sparks');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const resize = () => { cvs.width = window.innerWidth; cvs.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 768 ? 26 : 48;
    const sparks = Array.from({ length: count }, () => ({
      x: Math.random() * cvs.width, y: Math.random() * cvs.height,
      r: 1 + Math.random() * 2.1, vy: 0.25 + Math.random() * 0.65, ph: Math.random() * Math.PI * 2,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      sparks.forEach((s) => {
        s.y -= s.vy; s.ph += 0.015;
        if (s.y < -10) { s.y = cvs.height + 10; s.x = Math.random() * cvs.width; }
        ctx.globalAlpha = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(s.ph));
        ctx.fillStyle = s.r > 2.2 ? '#FFF5CC' : '#E2B961';
        ctx.beginPath();
        ctx.arc(s.x + Math.sin(s.ph) * 14, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // Fallback propre des 4 photos leaders sur l'accueil si absent en local (ne casse rien sur GitHub Pages !)
  function initLandingLeaderPhotos() {
    document.querySelectorAll('.leader-photo').forEach((img) => {
      const wrap = img.closest('.tarot-hero-media');
      const onErr = () => { if (wrap) wrap.classList.add('is-fallback'); };
      img.addEventListener('error', onErr);
      if (img.complete && img.naturalWidth === 0) onErr();
    });
  }

  setInterval(() => {
    document.querySelectorAll('[data-countdown-ts]').forEach((el) => {
      const ts = Number(el.dataset.countdownTs);
      if (ts) el.textContent = formatCountdown(ts - Date.now());
    });
  }, 1000);

  document.querySelectorAll('[data-enter-circle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCircle = btn.dataset.enterCircle;
      btn.classList.add('flipped');
      setTimeout(() => {
        btn.classList.remove('flipped');
        window.location.hash = '#contestants';
      }, 360);
    });
  });

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => { window.location.hash = ''; });

  document.querySelectorAll('.circle-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCircle = btn.dataset.circle;
      updateNavUI();
      renderActiveView();
    });
  });

  window.addEventListener('hashchange', syncRouteFromHash);

  initAmbientSparks();
  initLandingLeaderPhotos();
  ingestOfflineSeed();
  syncRouteFromHash();
  syncAllSheets();
  setInterval(syncAllSheets, CONFIG.REFRESH_MS);
})();
