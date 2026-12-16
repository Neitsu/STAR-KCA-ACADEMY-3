/**
 * STAR KCA ACADEMY — SEASON 3 : KÆOS PROJECT (V2.1 EDITORIAL TAROT REFONTE)
 * - Photos : cherche d'abord dans ./FC/Prénom.png (Face Claim), puis fallback automatique sur ./candidat/ & ./nomination/.
 * - Accueil : éventail 3 Cercles respirant + compteur d'initiés par Cercle + statut live + Daily Arcana en flip 3D.
 * - Celestial Alignment : Podium Top 3 (halo non coupé + glyphe dynamique du Cercle ✹/☾/✦), Biggest Climber, liste à tiroirs & Constellation (sans 1v1).
 * - Lineup : révélation chorégraphiée en 3D (#05 -> #04 -> #03 -> #02 -> #01 Center) + Debut Threshold animée + Challengers interactifs + bouton Replay.
 * - Lookbook Profil : portrait fondu, Timeline dorée, Vinyles + export Story Card 9:16 PNG.
 * - Grimoire : 4 chapitres aérés (Cycles, Oracles, Laws & Rubric, Prophecies) sans spoiler sur les rounds scellés.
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
    DEFAULT_VOTE_FORM_URL: 'https://forms.gle/63aiEEd9ioR8juBL9',
    INSTAGRAM_URL: 'https://www.instagram.com/star_kca_academy.svs/',
    REFRESH_MS: 45000,
    ASSET_BASE: '.',
  };

  const ROUNDS_META = [
    {
      id: 'PRERANK', short: 'PR', label: 'Pre-Rank', pool: 48, circlePool: 16, nextPool: 48,
      isScoredRank: false, quotas: null,
      formula: 'Audition /40 (4 Oracles × /10)',
      grimoireNote: 'Initial ranking & formation of the 3 Celestial Circles (16 Initiates per Circle).',
    },
    {
      id: 'ROUND_1', short: 'R1', label: 'Round 1', pool: 48, circlePool: 16, nextPool: 39,
      isScoredRank: true, quotas: { shadow: 8, oracle: 3, public: 2, elim: 3 },
      formula: 'Vocal /100 + 4×(49 − Rank) + Bonus',
      grimoireNote: 'Shared song pool across the 3 Circles (48 → 39). Top 8 Safe per Circle + 3 Oracle Saves + 2 Public Saves (3 Eliminated). Theme Song Bonus (+15 max).',
    },
    {
      id: 'ROUND_2', short: 'R2', label: 'Round 2', pool: 39, circlePool: 13, nextPool: 30,
      isScoredRank: true, quotas: { shadow: 7, oracle: 2, public: 2, elim: 3 },
      formula: 'Vocal /100 + 4×(40 − Rank)',
      grimoireNote: 'Concept Round (39 Initiates, 13 per Circle → 30 qualify). Each Circle Oracle hand-picked 4 songs by 4 distinct artists across 4 concepts. Top 6 Safe per Circle + 2 Oracle Saves + 2 Public Saves (3 Eliminated).',
    },
    {
      id: 'ROUND_3', short: 'R3', label: 'Round 3', pool: 30, circlePool: 10, nextPool: 21,
      isScoredRank: true, quotas: { shadow: 6, oracle: 2, public: 1, elim: 3 },
      formula: 'Vocal /100 + 4×(31 − Rank)',
      grimoireNote: 'Third Trial — Revealed when the Cycle opens.',
    },
    {
      id: 'ROUND_4', short: 'R4', label: 'Round 4', pool: 21, circlePool: 7, nextPool: 15,
      isScoredRank: true, quotas: { shadow: 6, oracle: 1, public: 1, elim: 2 },
      formula: 'Vocal /100 + 4×(22 − Rank)',
      grimoireNote: 'Fourth Trial — Revealed when the Cycle opens.',
    },
    {
      id: 'ROUND_5', short: 'R5', label: 'Round 5', pool: 15, circlePool: 15, nextPool: 10,
      isScoredRank: true, quotas: { shadow: 7, oracle: 0, public: 2, elim: 5, global: true },
      formula: 'Vocal /100 + 4×(16 − Rank)',
      grimoireNote: 'Semi-Final — Revealed when the Cycle opens.',
    },
    {
      id: 'FINAL', short: 'FIN', label: 'Round 6 • Final', pool: 10, circlePool: 10, nextPool: 5,
      isScoredRank: true, quotas: { shadow: 10, oracle: 0, public: 5, elim: 5, global: true },
      formula: 'Vocal /100 + 4×(11 − Rank) + Final Scale',
      grimoireNote: 'Grand Finale — Top 5 Winners join Neitsu, Kaina & Aya to form the 8-member group KÆOS.',
    },
  ];
  const ROUND_MAP = Object.fromEntries(ROUNDS_META.map((r) => [r.id, r]));

  const PROPHECIES = [
    { num: 'I',   title: 'The Grand Reading',     symbol: '✹', url: 'https://www.instagram.com/reel/DfMfxGDx4IC/?utm_source=ig_web_copy_link&obrf=NTc4MTIwNjQ2YQ==' },
    { num: 'II',  title: 'The Three Survivors',   symbol: '☾', url: 'https://www.instagram.com/reel/DfRuYh2sZMm/?utm_source=ig_web_copy_link&vrfl=NTc4MTIwNjQ2YQ==' },
    { num: 'III', title: 'The Celestial Circles', symbol: '✦', url: 'https://www.instagram.com/reel/DfWtj9jxs2V/?utm_source=ig_web_copy_link&dlrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'IV',  title: 'The Golden Scale',      symbol: '✹', url: 'https://www.instagram.com/reel/DfcIbbRM9Cy/?utm_source=ig_web_copy_link&cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'V',   title: 'The Eye of Judgment',   symbol: '☾', url: 'https://www.instagram.com/reel/DfhSDy5s2ZQ/?utm_source=ig_web_copy_link&dlrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'VI',  title: 'The 48th Card',         symbol: '✦', url: 'https://www.instagram.com/reel/DfmdzlhxsFP/?utm_source=ig_web_copy_link&cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'VII', title: 'We Are Destiny',        symbol: '☉', url: 'https://www.instagram.com/reel/Dfo5_oBxxeC/?utm_source=ig_web_copy_link&exln=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
  ];

  const CIRCLES = {
    Global: { key: 'Global', glyph: '☉', label: 'All',  title: 'The Grand Sanctuary', shortTitle: 'Sanctuary', leader: 'The 4 Oracles' },
    Soleil: { key: 'Soleil', glyph: '✹', label: 'Sun',  title: 'Sun Circle',          shortTitle: 'The Sun',   leader: 'Neitsu' },
    Lune:   { key: 'Lune',   glyph: '☾', label: 'Moon', title: 'Moon Circle',         shortTitle: 'The Moon',  leader: 'Kaina' },
    Etoile: { key: 'Etoile', glyph: '✦', label: 'Star', title: 'Star Circle',         shortTitle: 'The Star',  leader: 'Aya' },
  };

  // Manifeste exact sensible à la casse (FC/Prénom.png en priorité + fallback candidat/ & nomination/)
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

  const ROUND2_CONCEPT_TEAMS = [
    { circle: 'Soleil', song: 'POP/STARS - K/DA',            members: ['Noa', 'Niza', 'Annie'] },
    { circle: 'Soleil', song: 'Given-Taken - ENHYPEN',       members: ['Aylen', 'Kelsy', 'Arin', 'Mackenzie'] },
    { circle: 'Soleil', song: 'Looks Can Kill - IVE',        members: ['Mary', 'Sunny', 'Kokomi'] },
    { circle: 'Soleil', song: "You're Under Arrest - ILLIT", members: ['Moon', 'Lizy', 'MJ'] },
    { circle: 'Lune',   song: 'INCEPTION - ATEEZ',           members: ['Anne', 'Kals', 'Moony', 'Mari'] },
    { circle: 'Lune',   song: 'After School - Weeekly',      members: ['Gail', 'Mimi', 'Jaehan'] },
    { circle: 'Lune',   song: 'Illusion - aespa',            members: ['Johi', 'Lea', 'Aqua'] },
    { circle: 'Lune',   song: 'BOCA - Dreamcatcher',         members: ['Stella', 'Loci', 'Celeste'] },
    { circle: 'Etoile', song: 'The Eve - EXO',               members: ['Cassie', 'Soona', 'Sun'] },
    { circle: 'Etoile', song: 'Pretty Savage - BLACKPINK',   members: ['Yuka', 'Panida', 'Amy'] },
    { circle: 'Etoile', song: 'NEON - A2O LITE',             members: ['Seren', 'Ysh', 'JN', 'Jaein'] },
    { circle: 'Etoile', song: 'In the morning - ITZY',       members: ['Hope', 'JJ', 'Heaven'] },
  ];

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

  // ── Utilitaires ────────────────────────────────────────────────────────────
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
    if (low.includes('did not') || low === 'dnr' || low.includes('forfeit') || low.includes('absent') || low.includes('no record')) return 'did_not_record';
    if (low.includes('elim') || low.includes('ash') || low.includes('consum')) return 'eliminated';
    if (low.includes('hauras')) return 'saved_hauras';
    if (low.includes('oracle') || low.includes('judge') || low.includes('jury')) return 'saved_oracle';
    if (low.includes('public') || low.includes('scale') || low.includes('balance')) return 'saved_public';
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
  function statusLabel(st, compact = false) {
    if (compact) {
      switch (st) {
        case 'safe': return 'Safe';
        case 'saved_oracle': return "Oracle's Grace";
        case 'saved_hauras': return '☉ Hauras';
        case 'saved_public': return "Scale's Grace";
        case 'shadow': return 'Shadow Zone';
        case 'eliminated': return 'Consumed';
        case 'did_not_record': return 'No Record';
        case 'winner': return '★ Chosen';
        default: return 'Safe';
      }
    }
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

  // Priorité au nouveau dossier ./FC/Prénom.png (Face Claim), avec fallback transparent sur ./candidat/ & ./nomination/ !
  function getPortraitUrl(candId) {
    const entry = ASSET_MANIFEST[candId];
    const fname = entry ? entry.main : `${candId ? candId.charAt(0).toUpperCase() + candId.slice(1) : ''}.png`;
    return `${CONFIG.ASSET_BASE}/FC/${fname}`;
  }

  window.__kaeosImgFallback = function (img) {
    if (!img || img.dataset.fbDone === '1') return;
    const step = Number(img.dataset.fbStep || '0');
    const cid = img.dataset.cid || '';
    const isNom = img.dataset.nom === '1';

    if (!img._fbQueue) {
      const seen = new Set();
      const q = [];
      const add = (p) => { if (p && !seen.has(p)) { seen.add(p); q.push(p); } };
      const entry = ASSET_MANIFEST[cid];
      const low = cid.toLowerCase();
      const cap = cid ? cid.charAt(0).toUpperCase() + cid.slice(1).toLowerCase() : '';
      const up = cid.toUpperCase();

      const bases = ['.'];
      if (window.location.pathname.includes('/site/')) bases.push('..', '../CONTESTANTS');

      // 1) Dossier FC (toutes casses + extensions courantes)
      bases.forEach((b) => {
        if (b === '../CONTESTANTS') return;
        if (entry?.main) add(`${b}/FC/${entry.main}`);
        add(`${b}/FC/${low}.png`);
        add(`${b}/FC/${cap}.png`);
        add(`${b}/FC/${up}.png`);
        add(`${b}/FC/${low}.jpg`);
        add(`${b}/FC/${cap}.jpg`);
        add(`${b}/FC/${low}.webp`);
        if (entry?.main) add(`${b}/fc/${entry.main}`);
        add(`${b}/fc/${low}.png`);
      });

      // 2) Fallback transparent vers nomination/ & candidat/ (pour que tout marche déjà avant upload de FC/)
      bases.forEach((b) => {
        if (isNom) {
          if (entry?.nom) add(`${b}/nomination/${entry.nom}`);
          add(`${b}/nomination/${low}-nominee.png`);
          add(`${b}/nomination/${cap}-nominee.png`);
        }
        if (entry?.main) add(`${b}/candidat/${entry.main}`);
        add(`${b}/candidat/${low}.png`);
        add(`${b}/candidat/${cap}.png`);
        add(`${b}/candidat/${up}.png`);
      });

      img._fbQueue = q;
    }

    if (step < img._fbQueue.length) {
      const nextUrl = img._fbQueue[step];
      img.dataset.fbStep = String(step + 1);
      if (img.getAttribute('src') === nextUrl) {
        window.__kaeosImgFallback(img);
        return;
      }
      img.src = nextUrl;
    } else {
      img.dataset.fbDone = '1';
      img.style.opacity = '0';
    }
  };

  window.__kaeosLeaderFallback = function (img) {
    if (!img || img.dataset.lfbDone === '1') return;
    const step = Number(img.dataset.lfbStep || '0');
    const lid = String(img.dataset.leader || '').toLowerCase();
    const cap = lid ? lid.charAt(0).toUpperCase() + lid.slice(1) : '';
    const tries = [
      `./FC/${cap}.png`,
      `./FC/${lid}.png`,
      `./${lid}.png`,
      `./${cap}.png`,
      `./FC/${cap}.jpg`,
      `./FC/${lid}.jpg`,
      `./FC/${lid}.webp`,
      `./fc/${cap}.png`,
      `./fc/${lid}.png`,
      `./candidat/${cap}.png`,
      `./candidat/${lid}.png`,
      ...(window.location.pathname.includes('/site/') ? [`../FC/${cap}.png`, `../FC/${lid}.png`, `../${lid}.png`, `../CONTESTANTS/candidat/${cap}.png`] : []),
    ];
    if (step < tries.length) {
      const nextUrl = tries[step];
      img.dataset.lfbStep = String(step + 1);
      if (img.getAttribute('src') === nextUrl) {
        window.__kaeosLeaderFallback(img);
        return;
      }
      img.src = nextUrl;
    } else {
      img.dataset.lfbDone = '1';
      img.style.display = 'none';
      const mediaWrap = img.closest('.fc-media');
      if (mediaWrap) mediaWrap.classList.add('is-fallback');
    }
  };

  function initLeaderImages(scope = document) {
    scope.querySelectorAll('img[data-leader]').forEach((img) => {
      if (img.dataset.lfbBound !== '1') {
        img.dataset.lfbBound = '1';
        img.addEventListener('error', () => window.__kaeosLeaderFallback(img));
        img.addEventListener('load', () => {
          if (img.naturalWidth > 0) {
            img.style.display = '';
            const mediaWrap = img.closest('.fc-media');
            if (mediaWrap) mediaWrap.classList.remove('is-fallback');
          }
        });
      }
      if (img.complete && img.naturalWidth === 0) {
        window.__kaeosLeaderFallback(img);
      }
    });
  }

  function showToast(msg) {
    const el = document.getElementById('site-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ── Parseur CSV ────────────────────────────────────────────────────────────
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

  // ── État Global ────────────────────────────────────────────────────────────
  const state = {
    activeCircle: 'Global',
    route: 'landing',
    profileId: null,
    profileSelectedRound: null,
    initiatesMode: 'grid',
    deckIndex: 0,
    search: '',
    statusFilter: 'all',
    rankingsRound: 'ROUND_1',
    userPickedRankingsRound: false,
    rankingsView: 'official',
    openDrawerId: null,
    stagesRound: 'ROUND_2',
    userPickedStagesRound: false,
    votesRound: 'ROUND_2',
    userPickedVotesRound: false,
    grimoireTab: 'cycles',
    selectedChallengerId: null,
    lineupAnimatedOnce: false,
    lineupTimers: [],
    liveConfig: {
      active_round: 'ROUND_2',
      record_label: 'ROUND 2 SUBMISSION DEADLINE',
      record_deadline: '',
      vote_round: '',
      vote_deadline: '',
      vote_form_url: CONFIG.DEFAULT_VOTE_FORM_URL,
      show_live_votes: 'OUI',
    },
    contestants: {},
    roundsPopulated: [],
    votesByRound: {},
    charts: [],
  };

  function destroyCharts() {
    state.charts.forEach((ch) => { try { ch.destroy(); } catch {} });
    state.charts = [];
  }
  function clearLineupTimers() {
    state.lineupTimers.forEach((t) => clearTimeout(t));
    state.lineupTimers = [];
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

  function fillMissingCircleRanks(contestantsObj) {
    ROUNDS_META.forEach((rm) => {
      const byCircle = { Soleil: [], Lune: [], Etoile: [] };
      Object.values(contestantsObj).forEach((c) => {
        const rec = c.rounds[rm.id];
        if (rec && byCircle[rec.circle]) byCircle[rec.circle].push({ c, rec });
      });
      Object.values(byCircle).forEach((group) => {
        const hasAny = group.some((x) => x.rec.circleRank !== null || x.rec.overallRank !== null || x.rec.totalPower !== null);
        if (!hasAny) return;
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

  function getScopedRank(cand, roundId, circleScope = state.activeCircle) {
    const rec = cand?.rounds?.[roundId];
    if (!rec) return null;
    if (circleScope === 'Global' || roundId === 'ROUND_5' || roundId === 'FINAL') {
      return rec.overallRank ?? rec.circleRank ?? null;
    }
    return rec.circleRank ?? rec.overallRank ?? null;
  }

  function enrichRound2ConceptTeams(contestantsObj, populatedList) {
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
          roundId: 'ROUND_2', circle, vocal: null, bonus: 0,
          judges: { neitsu: null, kaina: null, aya: null, hauras: null },
          overallRank: null, circleRank: null, totalPower: null, status: 'safe',
          perf1: song, perf1Url: '', perf2: '', perf2Url: '',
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
            overallRank: overallRk, circleRank: circleRk, totalPower: null, status,
            perf1: '', perf1Url: '', perf2: '', perf2Url: '',
          },
        },
      };
    });
    state.roundsPopulated = ['ROUND_1'];
    enrichRound2ConceptTeams(state.contestants, state.roundsPopulated);
    state.rankingsRound = 'ROUND_1';
    state.stagesRound = 'ROUND_2';
    state.votesRound = 'ROUND_2';
  }

  async function syncAllSheets(isBg = false) {
    const [cfgRows, votesRows, ...roundMatrices] = await Promise.all([
      fetchSheetCsv(CONFIG.GIDS.CONFIG, CONFIG.TAB_NAMES.CONFIG),
      fetchSheetCsv(CONFIG.GIDS.VOTES_LIVE, CONFIG.TAB_NAMES.VOTES_LIVE),
      ...ROUNDS_META.map((rm) => fetchSheetCsv(CONFIG.GIDS[rm.id], CONFIG.TAB_NAMES[rm.id])),
    ]);

    const anyRoundLoaded = roundMatrices.some((m) => m.length >= 2);
    if (!anyRoundLoaded) {
      if (!Object.keys(state.contestants).length) ingestOfflineSeed();
      updateLandingLiveMeta();
      if (!isBg) renderActiveView();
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

    const votesByRound = {};
    if (votesRows.length >= 2) {
      const vh = votesRows[0].map((h) => normalizeHeader(h));
      const cRound = findCol(vh, ['round', 'cycle']);
      const cCand = findCol(vh, ['contestant', 'contestants', 'name', 'nom']);
      const cTotal = findCol(vh, ['votes total', 'total votes', 'votes_count', 'total']);
      const cForm = findCol(vh, ['votes form', 'form votes', 'votes', 'count']);
      const cAdj = findCol(vh, ['ajustement', 'adjustment', 'adj', 'bonus']);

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
        if (!votesByRound[rId][cId]) votesByRound[rId][cId] = { total: 0 };
        votesByRound[rId][cId].total += vTotal;
      }
    }

    state.contestants = nextContestants;
    state.roundsPopulated = populated.length ? populated : ['ROUND_1'];
    state.votesByRound = votesByRound;

    const latest = getLatestActiveRound();
    const latestScored = getLatestScoredRound();
    if (!state.userPickedRankingsRound || !state.roundsPopulated.includes(state.rankingsRound)) {
      state.rankingsRound = latestScored;
    }
    const stageRounds = getStagesAvailableRounds();
    if (!state.userPickedStagesRound || !stageRounds.includes(state.stagesRound)) {
      state.stagesRound = stageRounds[stageRounds.length - 1] || latest;
    }
    const voteRounds = getVoteAvailableRounds();
    if (!state.userPickedVotesRound || !voteRounds.includes(state.votesRound)) {
      state.votesRound = getDefaultVoteRound(voteRounds);
    }

    updateLandingLiveMeta();
    if (isBg && document.activeElement && document.activeElement.id === 'searchContestant') return;
    if (isBg && state.route === 'hall') return; // Ne relance pas la chorégraphie de la Lineup en plein refresh de fond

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

  function isVoteRoundFinalized(roundId) {
    return Object.values(state.contestants).some((c) => {
      const st = c.rounds[roundId]?.status;
      return st === 'saved_public' || st === 'eliminated';
    });
  }

  function getDefaultVoteRound(voteRounds) {
    if (!voteRounds.length) return 'ROUND_2';
    const orderIdx = (id) => ROUNDS_META.findIndex((r) => r.id === id);
    const cfgVote = state.liveConfig.vote_round;
    const latestActive = getLatestActiveRound();
    const latestAvailable = voteRounds[voteRounds.length - 1];

    // 1. Si un cycle possède déjà des nominés en Shadow Zone ou des votes non clôturés, ouvrir directement le plus récent
    for (let i = voteRounds.length - 1; i >= 0; i--) {
      const rId = voteRounds[i];
      if (isVoteRoundFinalized(rId)) continue;
      const hasShadowOrVotes =
        Object.values(state.contestants).some((c) => c.rounds[rId]?.status === 'shadow') ||
        (state.votesByRound[rId] && Object.keys(state.votesByRound[rId]).length > 0);
      if (hasShadowOrVotes) return rId;
    }

    // 2. Si CONFIG.vote_round est renseigné et PAS encore clôturé, le respecter
    if (cfgVote && cfgVote !== 'PRERANK' && voteRounds.includes(cfgVote) && !isVoteRoundFinalized(cfgVote)) {
      return cfgVote;
    }

    // 3. Sinon, toujours ouvrir sur le cycle le plus avancé disponible (ex. Round 2 au lieu d'un Round 1 déjà terminé)
    if (latestActive && latestActive !== 'PRERANK' && voteRounds.includes(latestActive) && orderIdx(latestActive) >= orderIdx(latestAvailable)) {
      return latestActive;
    }
    return latestAvailable;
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

  function computeCandidateHonors(cand) {
    const honors = [];
    const all = Object.values(state.contestants);
    const judgeNames = { neitsu: '✹ Neitsu', kaina: '☾ Kaina', aya: '✦ Aya', hauras: '☉ Hauras' };

    state.roundsPopulated.forEach((rId) => {
      const rm = ROUND_MAP[rId];
      const rec = cand.rounds[rId];
      if (!rm || !rec) return;

      if (rec.overallRank === 1) honors.push({ icon: '♛', label: `#1 Overall (${rm.short})` });
      else if (rec.circleRank === 1) {
        const cObj = CIRCLES[rec.circle] || CIRCLES.Soleil;
        honors.push({ icon: cObj.glyph, label: `#1 ${cObj.label} (${rm.short})` });
      }

      if (rm.isScoredRank) {
        let maxVocal = -1;
        all.forEach((o) => { const v = o.rounds[rId]?.vocal; if (v !== null && v !== undefined && v > maxVocal) maxVocal = v; });
        if (maxVocal > 0 && rec.vocal !== null && rec.vocal === maxVocal) {
          honors.push({ icon: '★', label: `Best Vocal ${rec.vocal} (${rm.short})` });
        }
        Object.keys(judgeNames).forEach((jk) => {
          if (rec.judges?.[jk] === 1) honors.push({ icon: '✦', label: `${judgeNames[jk]}'s #1 (${rm.short})` });
        });
      }
    });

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

  function parseParisTimestamp(str) {
    const s = String(str || '').trim();
    if (!s) return null;
    let y, mo, d, h = '23', mi = '59', sec = '00';
    let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[\sT](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) [, y, mo, d, h = '23', mi = '59', sec = '00'] = m;
    else {
      m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})(?:[\sT](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
      if (!m) return null;
      [, d, mo, y, h = '23', mi = '59', sec = '00'] = m;
    }
    const pad2 = (x) => String(x).padStart(2, '0');
    const offset = (parseInt(mo, 10) >= 4 && parseInt(mo, 10) <= 10) ? '+02:00' : '+01:00';
    const ts = Date.parse(`${y}-${pad2(mo)}-${pad2(d)}T${pad2(h)}:${pad2(mi)}:${pad2(sec)}${offset}`);
    return Number.isFinite(ts) ? ts : null;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return '00d 00h 00m 00s';
    const sec = Math.floor(ms / 1000);
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${d > 0 ? `${String(d).padStart(2, '0')}d ` : ''}${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }

  // Met à jour dynamiquement les compteurs sur les 3 cartes de l'accueil + barre statut live
  function updateLandingLiveMeta() {
    const activeRound = getLatestActiveRound();
    const all = Object.values(state.contestants);
    const alive = all.filter((c) => !['eliminated', 'did_not_record'].includes(getEffectiveStatus(c, activeRound)));

    ['Soleil', 'Lune', 'Etoile'].forEach((ck) => {
      const cnt = alive.filter((c) => getCircleForRound(c, activeRound) === ck).length;
      const el = document.querySelector(`[data-circle-count="${ck}"]`);
      if (el) el.textContent = cnt > 0 ? `• ${cnt}` : '';
    });

    const txtEl = document.getElementById('landingStatusText');
    const metaEl = document.getElementById('landingStatusMeta');
    const rmLabel = (ROUND_MAP[activeRound]?.label || activeRound).toUpperCase();
    const voteTs = parseParisTimestamp(state.liveConfig.vote_deadline);
    const recTs = parseParisTimestamp(state.liveConfig.record_deadline);

    if (txtEl) {
      if (voteTs && voteTs > Date.now()) txtEl.textContent = `${rmLabel} • VOTING LIVE`;
      else if (recTs && recTs > Date.now()) txtEl.textContent = `${rmLabel} • RECORDING OPEN`;
      else txtEl.textContent = `${rmLabel} • ACTIVE`;
    }
    if (metaEl) {
      metaEl.textContent = `${alive.length} / ${all.length} INITIATES`;
    }
  }

  // ── Navigation & Daily Arcana 3D Flip Modal ────────────────────────────────
  function updateNavUI() {
    document.body.dataset.circleTheme = state.activeCircle;
    const landing = document.getElementById('landing-menu');
    const dash = document.getElementById('app-dashboard');
    const isLanding = state.route === 'landing';
    landing.classList.toggle('active', isLanding);
    dash.classList.toggle('active', !isLanding);

    document.querySelectorAll('.dnav-link, .dock-item').forEach((a) => {
      const r = a.dataset.route;
      a.classList.toggle('active', state.route === r || (state.route === 'profile' && r === 'contestants'));
    });
    document.querySelectorAll('.circle-chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.circle === state.activeCircle);
    });
    const pill = document.getElementById('headerRoundPill');
    if (pill) {
      const ar = getLatestActiveRound();
      pill.textContent = `${(ROUND_MAP[ar]?.label || ar).toUpperCase()} • ACTIVE`;
    }
    const hasWinners = getWinnersList().length > 0;
    const dHall = document.getElementById('dnavHallLink');
    if (dHall) dHall.textContent = hasWinners ? 'KÆOS' : 'Lineup';
  }

  function openDailyArcanaModal() {
    const activeRound = getLatestActiveRound();
    const scoredRound = getLatestScoredRound();
    const pool = Object.values(state.contestants).filter((c) => !['eliminated', 'did_not_record'].includes(getEffectiveStatus(c, activeRound)));
    const source = pool.length ? pool : Object.values(state.contestants);
    if (!source.length) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    const ck = getCircleForRound(pick, activeRound);
    const ct = CIRCLES[ck] || CIRCLES.Soleil;
    const rk = getScopedRank(pick, scoredRound, 'Global');
    const imgUrl = getPortraitUrl(pick.id);

    const stage = document.getElementById('dailyCardStage');
    const link = document.getElementById('dailyOpenProfileBtn');
    const modal = document.getElementById('dailyModal');
    if (!stage || !modal) return;

    stage.innerHTML = `
      <div class="daily-flip-card" id="dailyFlipCard">
        <div class="daily-flip-face daily-flip-back">
          <div class="lfb-inner">
            <span class="lfb-glyph">✹ ☾ ✦</span>
            <span style="font-family:var(--font-display);font-size:0.74rem;letter-spacing:0.22em;color:var(--gold-bright);">KÆOS ARCANA</span>
          </div>
        </div>
        <div class="daily-flip-face">
          <div class="deck-active-card" style="width:100%;height:100%;cursor:default;box-shadow:none;">
            <div class="deck-card-inner">
              <span class="ed-corner tl"></span><span class="ed-corner tr"></span>
              <span class="ed-corner bl"></span><span class="ed-corner br"></span>
              <div class="deck-top-arcana">${rk ? `ARCANA ${String(rk).padStart(2, '0')} • ` : ''}${escHtml(ct.shortTitle.toUpperCase())}</div>
              <div class="deck-portrait-layer">
                <img src="${escHtml(imgUrl)}" data-cid="${escHtml(pick.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(pick.name)}" />
              </div>
              <div class="deck-bottom-info">
                <div class="deck-sub-meta">${ct.glyph} ${escHtml(ct.title)}</div>
                <div class="deck-name" style="font-size:1.75rem;">${escHtml(pick.name)}</div>
                ${pick.country ? `<div class="deck-score-line">${escHtml(pick.country)}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    if (link) {
      link.href = `#profile/${encodeURIComponent(pick.id)}`;
      link.onclick = () => closeDailyArcanaModal();
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    // Déclenche le retournement 3D juste après le montage
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById('dailyFlipCard')?.classList.add('is-flipped');
      }, 90);
    });
  }

  function closeDailyArcanaModal() {
    const modal = document.getElementById('dailyModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // Export Story Card 9:16 PNG (1080×1920) directement depuis le navigateur
  async function exportStoryCardPng(cand, circleObj, rankNum, statusStr, roundLabel, imgEl) {
    try {
      const W = 1080, H = 1920;
      const cvs = document.createElement('canvas');
      cvs.width = W;
      cvs.height = H;
      const ctx = cvs.getContext('2d');

      // Fond velours noir mat + halo champagne subtil
      ctx.fillStyle = '#070709';
      ctx.fillRect(0, 0, W, H);
      const rad = ctx.createRadialGradient(W / 2, H * 0.34, 40, W / 2, H * 0.34, 620);
      rad.addColorStop(0, 'rgba(223, 190, 122, 0.22)');
      rad.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, W, H);

      // Portrait fondu si chargé proprement
      if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
        ctx.save();
        const padX = 110, padY = 230, boxW = W - padX * 2, boxH = 1080;
        const scale = Math.max(boxW / imgEl.naturalWidth, boxH / imgEl.naturalHeight);
        const dw = imgEl.naturalWidth * scale;
        const dh = imgEl.naturalHeight * scale;
        ctx.beginPath();
        ctx.rect(padX, padY, boxW, boxH);
        ctx.clip();
        ctx.drawImage(imgEl, padX + (boxW - dw) / 2, padY + (boxH - dh) * 0.15, dw, dh);
        // Dégradé noir mat sur le bas du portrait
        const fade = ctx.createLinearGradient(0, padY + boxH * 0.48, 0, padY + boxH);
        fade.addColorStop(0, 'rgba(7, 7, 9, 0)');
        fade.addColorStop(0.75, 'rgba(7, 7, 9, 0.88)');
        fade.addColorStop(1, '#070709');
        ctx.fillStyle = fade;
        ctx.fillRect(padX, padY, boxW, boxH);
        ctx.restore();
      }

      // Double filet or champagne minimaliste
      ctx.strokeStyle = 'rgba(223, 190, 122, 0.52)';
      ctx.lineWidth = 2;
      ctx.strokeRect(64, 64, W - 128, H - 128);
      ctx.strokeStyle = 'rgba(223, 190, 122, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(86, 86, W - 172, H - 172);

      // En-tête
      ctx.textAlign = 'center';
      ctx.fillStyle = '#DFBE7A';
      ctx.font = '600 28px Cinzel, Georgia, serif';
      ctx.fillText('STAR KCA ACADEMY • SEASON 03', W / 2, 162);

      ctx.fillStyle = '#F7E8C3';
      ctx.font = '600 44px Cinzel, Georgia, serif';
      ctx.fillText(`${circleObj.glyph}  ${circleObj.title.toUpperCase()}`, W / 2, 1345);

      ctx.font = '600 116px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(cand.name.toUpperCase(), W / 2, 1475);

      ctx.fillStyle = '#DFBE7A';
      ctx.font = '600 38px Cinzel, Georgia, serif';
      const rkLine = rankNum ? `ARCANA #${String(rankNum).padStart(2, '0')}  •  ${roundLabel.toUpperCase()}` : roundLabel.toUpperCase();
      ctx.fillText(rkLine, W / 2, 1555);

      ctx.fillStyle = '#B9B2A5';
      ctx.font = '500 28px Outfit, sans-serif';
      ctx.fillText(statusStr.toUpperCase(), W / 2, 1620);

      ctx.fillStyle = 'rgba(223, 190, 122, 0.72)';
      ctx.font = '600 26px Cinzel, Georgia, serif';
      ctx.fillText('KÆOS PROJECT  •  @STAR_KCA_ACADEMY.SVS', W / 2, 1790);

      const url = cvs.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `kaeos-story-${cand.id}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`✦ Story Card saved for ${cand.name}`);
    } catch {
      showToast('Story Card export requires live web/localhost hosting.');
    }
  }

  function syncRouteFromHash() {
    clearLineupTimers();
    const h = window.location.hash.replace(/^#/, '');
    if (!h) { state.route = 'landing'; state.profileId = null; }
    else if (h.startsWith('profile/')) {
      state.route = 'profile';
      const nextId = normalizeKey(decodeURIComponent(h.slice(8)));
      if (nextId !== state.profileId) state.profileSelectedRound = null;
      state.profileId = nextId;
    } else if (['contestants', 'rankings', 'stages', 'votes', 'grimoire', 'hall'].includes(h)) {
      if (h === 'hall' && state.route !== 'hall') state.lineupAnimatedOnce = false;
      state.route = h;
      state.profileId = null;
    } else {
      state.route = 'contestants';
      state.profileId = null;
    }
    updateNavUI();
    renderActiveView();
    window.scrollTo(0, 0);
  }

  function renderActiveView() {
    destroyCharts();
    if (state.route === 'landing') {
      updateLandingLiveMeta();
      return;
    }
    const main = document.getElementById('app-main');
    if (!main) return;
    if (state.route === 'contestants') renderContestantsView(main);
    else if (state.route === 'profile') renderProfileView(main);
    else if (state.route === 'rankings') renderRankingsView(main);
    else if (state.route === 'stages') renderStagesView(main);
    else if (state.route === 'votes') renderVotesView(main);
    else if (state.route === 'grimoire') renderGrimoireView(main);
    else if (state.route === 'hall') renderHallView(main, !state.lineupAnimatedOnce);
  }

  // ==========================================================================
  // VUE 1 : INITIATES — DECK SWIPEABLE + GALERIE ÉDITORIALE
  // ==========================================================================
  function renderContestantsView(main) {
    const activeRound = getLatestActiveRound();
    const scoredRound = getLatestScoredRound();
    const all = Object.values(state.contestants);
    const alive = all.filter((c) => !['eliminated', 'did_not_record'].includes(getEffectiveStatus(c, activeRound)));
    const recTs = parseParisTimestamp(state.liveConfig.record_deadline);
    const showRecBanner = recTs && recTs > Date.now();

    let list = all.filter((c) => {
      const ck = getCircleForRound(c, activeRound);
      if (state.activeCircle !== 'Global' && ck !== state.activeCircle) return false;
      if (state.search && !c.name.toLowerCase().includes(state.search.toLowerCase())) return false;
      const st = getEffectiveStatus(c, activeRound);
      if (state.statusFilter === 'eliminated') return st === 'eliminated' || st === 'did_not_record';
      if (state.statusFilter !== 'all' && st !== state.statusFilter) return false;
      return true;
    });

    list.sort((a, b) => {
      const deadA = ['eliminated', 'did_not_record'].includes(getEffectiveStatus(a, activeRound)) ? 1 : 0;
      const deadB = ['eliminated', 'did_not_record'].includes(getEffectiveStatus(b, activeRound)) ? 1 : 0;
      if (deadA !== deadB) return deadA - deadB;
      const rkA = getScopedRank(a, scoredRound, state.activeCircle) ?? getScopedRank(a, activeRound, state.activeCircle) ?? 999;
      const rkB = getScopedRank(b, scoredRound, state.activeCircle) ?? getScopedRank(b, activeRound, state.activeCircle) ?? 999;
      return rkA !== rkB ? rkA - rkB : a.name.localeCompare(b.name);
    });

    if (state.deckIndex >= list.length) state.deckIndex = 0;
    if (state.deckIndex < 0) state.deckIndex = Math.max(0, list.length - 1);

    const ctScope = CIRCLES[state.activeCircle];

    let bodyHtml = '';
    if (!list.length) {
      bodyHtml = `<div class="ed-card" style="text-align:center;padding:48px 20px;color:var(--muted);">No initiate matches this filter.</div>`;
    } else if (state.initiatesMode === 'deck') {
      const cur = list[state.deckIndex];
      const prev = list[(state.deckIndex - 1 + list.length) % list.length];
      const next = list[(state.deckIndex + 1) % list.length];
      const ck = getCircleForRound(cur, activeRound);
      const ct = CIRCLES[ck] || CIRCLES.Soleil;
      const st = getEffectiveStatus(cur, activeRound);
      const rk = getScopedRank(cur, scoredRound, state.activeCircle) ?? getScopedRank(cur, activeRound, state.activeCircle);
      const recScored = cur.rounds[scoredRound];
      const cardStateCls = st === 'shadow' ? 'is-shadow' : (['eliminated', 'did_not_record'].includes(st) ? 'is-dead' : '');

      bodyHtml = `
        <div class="deck-stage">
          <div class="deck-arena" id="deckArena">
            ${list.length > 2 ? `
              <button class="deck-peek deck-peek-prev" id="deckPeekPrev" type="button" aria-label="Previous card">
                <img src="${escHtml(getPortraitUrl(prev.id))}" data-cid="${escHtml(prev.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="" />
                <span class="deck-peek-name">${escHtml(prev.name.toUpperCase())}</span>
              </button>
            ` : ''}

            <div class="deck-active-card ${cardStateCls}" id="deckActiveCard">
              <div class="deck-card-inner">
                <span class="ed-corner tl"></span><span class="ed-corner tr"></span>
                <span class="ed-corner bl"></span><span class="ed-corner br"></span>
                <div class="deck-top-arcana">${rk ? `ARCANA ${String(rk).padStart(2, '0')} • ` : ''}${escHtml(ct.shortTitle.toUpperCase())}</div>
                <div class="deck-portrait-layer">
                  <img src="${escHtml(getPortraitUrl(cur.id))}" data-cid="${escHtml(cur.id)}" data-nom="${st === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(cur.name)}" />
                </div>
                <div class="deck-bottom-info">
                  <div class="deck-sub-meta">${ct.glyph} ${escHtml(ct.title)}</div>
                  <div class="deck-name">${escHtml(cur.name)}</div>
                  <div class="deck-score-line">
                    ${recScored?.totalPower ? `<strong>${recScored.totalPower} PTS</strong> • ` : ''}
                    <span class="st-badge st-${st}">${escHtml(statusLabel(st, true))}</span>
                  </div>
                </div>
              </div>
            </div>

            ${list.length > 1 ? `
              <button class="deck-peek deck-peek-next" id="deckPeekNext" type="button" aria-label="Next card">
                <img src="${escHtml(getPortraitUrl(next.id))}" data-cid="${escHtml(next.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="" />
                <span class="deck-peek-name">${escHtml(next.name.toUpperCase())}</span>
              </button>
            ` : ''}
          </div>

          <div class="deck-controls">
            <button class="deck-arrow" id="deckPrevBtn" type="button" aria-label="Previous">←</button>
            <a class="ed-btn ed-btn-gold" href="#profile/${encodeURIComponent(cur.id)}">OPEN LOOKBOOK →</a>
            <button class="deck-arrow" id="deckNextBtn" type="button" aria-label="Next">→</button>
          </div>
          <div class="deck-swipe-hint">‹‹‹  SWIPE TO UNVEIL • ${state.deckIndex + 1} / ${list.length}  ›››</div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="editorial-grid">
          ${list.map((c) => {
            const ck = getCircleForRound(c, activeRound);
            const ct = CIRCLES[ck] || CIRCLES.Soleil;
            const st = getEffectiveStatus(c, activeRound);
            const rk = getScopedRank(c, scoredRound, state.activeCircle) ?? getScopedRank(c, activeRound, state.activeCircle);
            return `
              <button class="arcana-tile status-${st}" data-open-profile="${escHtml(c.id)}" type="button">
                <div class="arcana-tile-inner"></div>
                <div class="at-photo-box">
                  <img src="${escHtml(getPortraitUrl(c.id))}" data-cid="${escHtml(c.id)}" data-nom="${st === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(c.name)}" loading="lazy" />
                </div>
                <div class="at-top">
                  <span>${ct.glyph} ${escHtml(ct.label.toUpperCase())}</span>
                  <span>${rk ? `#${String(rk).padStart(2, '0')}` : '—'}</span>
                </div>
                <div class="at-bottom">
                  <div class="at-name">${escHtml(c.name)}</div>
                  <div class="at-circle">${escHtml(ct.title)}</div>
                  ${st !== 'safe' ? `<span class="st-badge st-${st}" style="margin-top:4px;">${escHtml(statusLabel(st, true))}</span>` : ''}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    main.innerHTML = `
      <div class="ed-head">
        <div>
          <div class="ed-kicker">${ctScope.glyph} ${escHtml(ctScope.title)} • ${escHtml(ROUND_MAP[activeRound]?.label || activeRound)}</div>
          <h1 class="ed-title">THE GRAND READING</h1>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="ed-btn ed-btn-ghost ed-btn-sm" id="btnDailyInline" type="button">✦ Daily Arcana</button>
          <a class="ed-btn ed-btn-gold ed-btn-sm" href="#hall">♛ ${getWinnersList().length ? 'Debut Lineup' : 'Top 5 Projection'}</a>
        </div>
      </div>

      ${showRecBanner ? `
        <div class="ed-banner">
          <div>
            <div style="font-family:var(--font-display);font-size:0.74rem;letter-spacing:0.16em;color:var(--gold-bright);">✦ ${escHtml(state.liveConfig.record_label || 'SUBMISSION DEADLINE')}</div>
            <div style="font-size:0.76rem;color:var(--text-soft);margin-top:2px;">Paris Time : ${escHtml(state.liveConfig.record_deadline)}</div>
          </div>
          <div class="ed-clock" data-countdown-ts="${recTs}">${formatCountdown(recTs - Date.now())}</div>
        </div>
      ` : ''}

      <div class="micro-stats">
        <span>Active <strong>${alive.length}</strong> / ${all.length}</span>
        <span>Showing <strong>${list.length}</strong> cards</span>
        <span>Consumed <strong>${all.length - alive.length}</strong></span>
      </div>

      <div class="initiates-toolbar">
        <div class="view-seg" role="tablist">
          <button class="view-seg-btn ${state.initiatesMode === 'grid' ? 'active' : ''}" data-imode="grid" type="button">❖ Gallery</button>
          <button class="view-seg-btn ${state.initiatesMode === 'deck' ? 'active' : ''}" data-imode="deck" type="button">✦ Tarot Deck</button>
        </div>
        <div class="toolbar-filters">
          <input type="text" class="ed-input" id="searchContestant" placeholder="Search initiate..." value="${escHtml(state.search)}" />
          <select class="ed-select" id="statusFilter">
            <option value="all" ${state.statusFilter === 'all' ? 'selected' : ''}>All Destinies</option>
            <option value="safe" ${state.statusFilter === 'safe' ? 'selected' : ''}>Safe</option>
            <option value="shadow" ${state.statusFilter === 'shadow' ? 'selected' : ''}>Shadow Zone</option>
            <option value="saved_oracle" ${state.statusFilter === 'saved_oracle' ? 'selected' : ''}>Oracle's Grace</option>
            <option value="saved_public" ${state.statusFilter === 'saved_public' ? 'selected' : ''}>Scale's Grace</option>
            <option value="eliminated" ${state.statusFilter === 'eliminated' ? 'selected' : ''}>Consumed / DNR</option>
          </select>
        </div>
      </div>

      ${bodyHtml}
    `;

    main.querySelector('#btnDailyInline')?.addEventListener('click', openDailyArcanaModal);
    main.querySelectorAll('[data-imode]').forEach((b) => b.addEventListener('click', () => {
      state.initiatesMode = b.dataset.imode;
      renderContestantsView(main);
    }));
    main.querySelector('#searchContestant')?.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.search = e.target.value;
      state.deckIndex = 0;
      renderContestantsView(main);
      const inp = main.querySelector('#searchContestant');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    main.querySelector('#statusFilter')?.addEventListener('change', (e) => {
      state.statusFilter = e.target.value;
      state.deckIndex = 0;
      renderContestantsView(main);
    });
    main.querySelectorAll('[data-open-profile]').forEach((b) => b.addEventListener('click', () => {
      window.location.hash = `#profile/${encodeURIComponent(b.dataset.openProfile)}`;
    }));

    if (state.initiatesMode === 'deck' && list.length) {
      const goDelta = (d) => {
        state.deckIndex = (state.deckIndex + d + list.length) % list.length;
        renderContestantsView(main);
      };
      main.querySelector('#deckPrevBtn')?.addEventListener('click', () => goDelta(-1));
      main.querySelector('#deckNextBtn')?.addEventListener('click', () => goDelta(1));
      main.querySelector('#deckPeekPrev')?.addEventListener('click', () => goDelta(-1));
      main.querySelector('#deckPeekNext')?.addEventListener('click', () => goDelta(1));

      const cardEl = main.querySelector('#deckActiveCard');
      if (cardEl) {
        let startX = null, dx = 0;
        const onStart = (x) => { startX = x; dx = 0; cardEl.style.transition = 'none'; };
        const onMove = (x) => {
          if (startX === null) return;
          dx = x - startX;
          cardEl.style.transform = `translateX(${dx * 0.65}px) rotate(${dx * 0.035}deg)`;
        };
        const onEnd = () => {
          if (startX === null) return;
          cardEl.style.transition = '';
          if (dx > 58) goDelta(-1);
          else if (dx < -58) goDelta(1);
          else if (Math.abs(dx) < 8) {
            const cur = list[state.deckIndex];
            if (cur) window.location.hash = `#profile/${encodeURIComponent(cur.id)}`;
          } else {
            cardEl.style.transform = '';
          }
          startX = null; dx = 0;
        };
        cardEl.addEventListener('touchstart', (e) => onStart(e.touches[0].clientX), { passive: true });
        cardEl.addEventListener('touchmove', (e) => onMove(e.touches[0].clientX), { passive: true });
        cardEl.addEventListener('touchend', onEnd);
        cardEl.addEventListener('mousedown', (e) => onStart(e.clientX));
        window.addEventListener('mousemove', (e) => { if (startX !== null) onMove(e.clientX); });
        window.addEventListener('mouseup', () => { if (startX !== null) onEnd(); });
      }
    }
  }

  // ==========================================================================
  // VUE 2 : CELESTIAL ALIGNMENT (PODIUM CORRIGÉ + SANS 1V1 + BIGGEST CLIMBER)
  // ==========================================================================
  function renderRankingsView(main) {
    const activeR = state.rankingsRound;
    const isPre = activeR === 'PRERANK';
    const isCircleScope = state.activeCircle !== 'Global';
    const visibleRounds = ROUNDS_META.filter((rm) => state.roundsPopulated.includes(rm.id));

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
      return getScopedRank(c, rId, state.activeCircle);
    };

    const higherIsBetter = state.rankingsView === 'total' || (isPre && ['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView));
    all.sort((a, b) => {
      const deadA = ['eliminated', 'did_not_record'].includes(a.rounds[activeR]?.status) ? 1 : 0;
      const deadB = ['eliminated', 'did_not_record'].includes(b.rounds[activeR]?.status) ? 1 : 0;
      if (deadA !== deadB) return deadA - deadB;
      const va = metricVal(a, activeR);
      const vb = metricVal(b, activeR);
      if (va === null && vb === null) return a.name.localeCompare(b.name);
      if (va === null) return 1;
      if (vb === null) return -1;
      return higherIsBetter ? (vb - va) : (va - vb);
    });

    const rIdx = visibleRounds.findIndex((r) => r.id === activeR);
    const prevRoundId = rIdx > 0 ? visibleRounds[rIdx - 1].id : null;

    const getDeltaInfo = (c) => {
      if (!prevRoundId) return { cls: 'eq', txt: '—', num: 0 };
      const skipPreJudge = prevRoundId === 'PRERANK' && ['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView);
      if (skipPreJudge) return { cls: 'eq', txt: '—', num: 0 };
      const cur = metricVal(c, activeR);
      const prv = metricVal(c, prevRoundId);
      if (cur === null || prv === null) return { cls: 'eq', txt: '—', num: 0 };
      const diff = state.rankingsView === 'total' ? (cur - prv) : (prv - cur);
      if (diff > 0) return { cls: 'up', txt: '↗', delta: `+${Math.round(diff)}`, num: Math.round(diff) };
      if (diff < 0) return { cls: 'dn', txt: '↘', delta: `${Math.round(diff)}`, num: Math.round(diff) };
      return { cls: 'eq', txt: '→', delta: '0', num: 0 };
    };

    // Biggest Climber du cycle courant (en mode classement officiel)
    let biggestClimber = null;
    if (prevRoundId && state.rankingsView === 'official') {
      all.forEach((c) => {
        const d = getDeltaInfo(c);
        if (d.num >= 2 && (!biggestClimber || d.num > biggestClimber.gain)) {
          biggestClimber = { cand: c, gain: d.num, prevShort: ROUND_MAP[prevRoundId]?.short || prevRoundId };
        }
      });
    }

    const top3 = all.slice(0, 3);
    const rest = all.length >= 4 ? all.slice(3) : all;

    const formatMetricRight = (c) => {
      const rec = c.rounds[activeR];
      const v = metricVal(c, activeR);
      if (v === null) return '—';
      if (state.rankingsView === 'total') return `${v} <small>PTS</small>`;
      if (isPre && ['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView)) return `${v}<small>/10</small>`;
      if (rec?.totalPower !== null && rec?.totalPower !== undefined && state.rankingsView === 'official') {
        return `${rec.totalPower} <small>PTS</small>`;
      }
      return `#${v}`;
    };

    const byVerdict = { shadow: [], saved_oracle: [], saved_hauras: [], saved_public: [], eliminated: [] };
    all.forEach((c) => {
      const st = c.rounds[activeR]?.status;
      if (st === 'did_not_record') byVerdict.eliminated.push(c);
      else if (byVerdict[st]) byVerdict[st].push(c);
    });
    const verdictGroups = [
      { k: 'shadow', lbl: 'Shadow Zone', list: byVerdict.shadow },
      { k: 'saved_oracle', lbl: "Oracle's Grace", list: byVerdict.saved_oracle },
      ...(byVerdict.saved_hauras.length ? [{ k: 'saved_hauras', lbl: '☉ Saved by Hauras', list: byVerdict.saved_hauras }] : []),
      { k: 'saved_public', lbl: "Scale's Grace", list: byVerdict.saved_public },
      { k: 'eliminated', lbl: 'Consumed / DNR', list: byVerdict.eliminated },
    ].filter((g) => g.list.length > 0);

    const podiumOrdered = top3.length === 3
      ? [{ c: top3[1], pos: 2, cls: 'is-second' }, { c: top3[0], pos: 1, cls: 'is-first' }, { c: top3[2], pos: 3, cls: 'is-third' }]
      : [];

    main.innerHTML = `
      <div class="ed-head">
        <div>
          <div class="ed-kicker">SEASON 03 // ${isCircleScope ? escHtml(CIRCLES[state.activeCircle].title.toUpperCase()) : 'GLOBAL SANCTUARY'}</div>
          <h1 class="ed-title">CELESTIAL ALIGNMENT</h1>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select class="ed-select" id="rankingsRoundSel">
            ${visibleRounds.map((rm) => `<option value="${rm.id}" ${rm.id === activeR ? 'selected' : ''}>${escHtml(rm.label)}</option>`).join('')}
          </select>
          <select class="ed-select" id="rankingsViewSel">
            <option value="official" ${state.rankingsView === 'official' ? 'selected' : ''}>${isCircleScope ? 'Circle Rank' : 'Global Rank'}</option>
            <option value="total" ${state.rankingsView === 'total' ? 'selected' : ''}>Total Power</option>
            <option value="neitsu" ${state.rankingsView === 'neitsu' ? 'selected' : ''}>✹ Neitsu</option>
            <option value="kaina" ${state.rankingsView === 'kaina' ? 'selected' : ''}>☾ Kaina</option>
            <option value="aya" ${state.rankingsView === 'aya' ? 'selected' : ''}>✦ Aya</option>
            <option value="hauras" ${state.rankingsView === 'hauras' ? 'selected' : ''}>☉ Hauras</option>
          </select>
        </div>
      </div>

      ${podiumOrdered.length ? `
        <div class="podium-stage">
          ${podiumOrdered.map(({ c, pos, cls }) => {
            const rec = c.rounds[activeR];
            const ct = CIRCLES[rec?.circle || c.circle] || CIRCLES.Soleil;
            const d = getDeltaInfo(c);
            // Glyphe dynamique du Cercle au-dessus de #01 : ✹ Soleil, ☾ Lune, ✦ Étoile !
            const crownGlyph = isCircleScope ? CIRCLES[state.activeCircle].glyph : ct.glyph;
            return `
              <a class="podium-col ${cls}" href="#profile/${encodeURIComponent(c.id)}">
                <div class="podium-avatar-wrap">
                  ${pos === 1 ? `<span class="podium-crown" aria-hidden="true">${crownGlyph}</span>` : ''}
                  <img src="${escHtml(getPortraitUrl(c.id))}" data-cid="${escHtml(c.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(c.name)}" />
                </div>
                <div class="podium-name">${escHtml(c.name.toUpperCase())}</div>
                <div class="podium-meta">
                  ${ct.glyph} ${escHtml(ct.label)}
                  ${rec?.totalPower ? ` • ${rec.totalPower} PTS` : ''}
                  ${d.delta && d.delta !== '0' ? ` <span class="rk-trend ${d.cls}">${d.delta}</span>` : ''}
                </div>
                <div class="podium-pedestal">0${pos}</div>
              </a>
            `;
          }).join('')}
        </div>
      ` : ''}

      ${biggestClimber ? `
        <div class="climber-strip">
          <div>
            <span style="color:var(--sage);margin-right:6px;">▲</span>
            BIGGEST CLIMBER : <strong>${escHtml(biggestClimber.cand.name.toUpperCase())}</strong>
            <span class="climber-gain">+${biggestClimber.gain} POSITIONS</span>
            <span style="color:var(--muted);margin-left:4px;">since ${escHtml(biggestClimber.prevShort)}</span>
          </div>
          <a class="ed-btn ed-btn-ghost ed-btn-sm" href="#profile/${encodeURIComponent(biggestClimber.cand.id)}">Inspect →</a>
        </div>
      ` : ''}

      <div class="alignment-split">
        <div>
          <div class="ed-section-label">
            <span>✦ ${podiumOrdered.length ? 'Full Sanctuary Order (#04+)' : 'Rankings'}</span>
            <span style="font-size:0.62rem;color:var(--muted);letter-spacing:0.12em;">TAP A ROW FOR ORACLE DETAILS</span>
          </div>

          <div class="editorial-list">
            ${rest.map((c, idx) => {
              const displayIdx = podiumOrdered.length ? idx + 4 : idx + 1;
              const rec = c.rounds[activeR];
              const st = rec?.status || 'safe';
              const isDead = st === 'eliminated' || st === 'did_not_record';
              const ct = CIRCLES[rec?.circle || c.circle] || CIRCLES.Soleil;
              const d = getDeltaInfo(c);
              const isOpen = state.openDrawerId === c.id;
              return `
                <div class="rank-item ${isDead ? 'is-dead' : ''} ${isOpen ? 'is-open' : ''}">
                  <button class="rank-row-btn" data-toggle-drawer="${escHtml(c.id)}" type="button">
                    <span class="rk-num">${String(displayIdx).padStart(2, '0')}</span>
                    <span class="rk-trend ${d.cls}">${d.txt}</span>
                    <img class="rk-avatar" src="${escHtml(getPortraitUrl(c.id))}" data-cid="${escHtml(c.id)}" data-nom="${st === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(c.name)}" loading="lazy" />
                    <div class="rk-identity">
                      <div class="rk-name">
                        <span>${escHtml(c.name.toUpperCase())}</span>
                        ${st !== 'safe' ? `<span class="st-badge st-${st}">${escHtml(statusLabel(st, true))}</span>` : ''}
                      </div>
                      <div class="rk-sub">${ct.glyph} ${escHtml(ct.title)}${d.delta && d.delta !== '0' ? ` • ${d.delta} pos` : ''}</div>
                    </div>
                    <div class="rk-score">${formatMetricRight(c)}</div>
                    <span class="rk-chevron">▾</span>
                  </button>

                  <div class="rank-drawer">
                    <div class="drawer-pills">
                      <span class="drawer-chip">Circle <strong>${rec?.circleRank ? '#' + rec.circleRank : '—'}</strong></span>
                      <span class="drawer-chip">Global <strong>${rec?.overallRank ? '#' + rec.overallRank : '—'}</strong></span>
                      <span class="drawer-chip">Vocal <strong>${rec?.vocal !== null && rec?.vocal !== undefined ? rec.vocal : '—'}</strong></span>
                      ${rec?.bonus ? `<span class="drawer-chip">Bonus <strong>+${rec.bonus}</strong></span>` : ''}
                      <span class="drawer-chip">✹ Neitsu <strong>${rec?.judges?.neitsu ?? '—'}</strong></span>
                      <span class="drawer-chip">☾ Kaina <strong>${rec?.judges?.kaina ?? '—'}</strong></span>
                      <span class="drawer-chip">✦ Aya <strong>${rec?.judges?.aya ?? '—'}</strong></span>
                      <span class="drawer-chip">☉ Hauras <strong>${rec?.judges?.hauras ?? '—'}</strong></span>
                    </div>
                    <a class="ed-btn ed-btn-gold ed-btn-sm" href="#profile/${encodeURIComponent(c.id)}">Open Lookbook →</a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- CARTE CONSTELLATION ÉPURÉE (SANS 1v1) -->
        <aside class="constellation-panel">
          <div class="ed-section-label" style="margin-bottom:8px;">
            <span>✦ Constellation Trajectory</span>
          </div>
          <p style="font-size:0.74rem;color:var(--muted);">Golden threads tracing top trajectories across ${visibleRounds.map((r) => r.short).join(' → ')}.</p>
          <div class="constellation-canvas-wrap">
            <canvas id="constellationCanvas"></canvas>
          </div>
        </aside>
      </div>

      ${verdictGroups.length ? `
        <div class="ed-card" style="margin-top:26px;">
          <div class="ed-section-label"><span>✦ The Oracles' Judgment — ${escHtml(ROUND_MAP[activeR]?.label || activeR)}</span></div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;">
            ${verdictGroups.map((g) => `
              <div>
                <div style="font-size:0.64rem;letter-spacing:0.16em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">${g.lbl} (${g.list.length})</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${g.list.map((c) => `<a class="st-badge st-${g.k}" href="#profile/${encodeURIComponent(c.id)}">${escHtml(c.name)}</a>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    main.querySelector('#rankingsRoundSel')?.addEventListener('change', (e) => { state.rankingsRound = e.target.value; state.userPickedRankingsRound = true; state.openDrawerId = null; renderRankingsView(main); });
    main.querySelector('#rankingsViewSel')?.addEventListener('change', (e) => { state.rankingsView = e.target.value; renderRankingsView(main); });
    main.querySelectorAll('[data-toggle-drawer]').forEach((b) => b.addEventListener('click', () => {
      state.openDrawerId = state.openDrawerId === b.dataset.toggleDrawer ? null : b.dataset.toggleDrawer;
      renderRankingsView(main);
    }));

    if (typeof Chart !== 'undefined') {
      const cvs = document.getElementById('constellationCanvas');
      if (cvs) {
        const plotRounds = visibleRounds.filter((rm) => rm.id !== 'PRERANK' || !['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView));
        const subset = all.slice(0, 6);
        const threadPalette = ['#F7E8C3', '#DFBE7A', '#C39C52', '#8AD1AE', '#D98E8E', '#9B89C4'];
        const maxY = isCircleScope
          ? Math.max(13, ...plotRounds.map((r) => ROUND_MAP[r.id]?.circlePool || 16))
          : 24;

        state.charts.push(new Chart(cvs, {
          type: 'line',
          data: {
            labels: plotRounds.map((r) => r.short),
            datasets: subset.map((c, i) => ({
              label: c.name,
              data: plotRounds.map((r) => metricVal(c, r.id)),
              borderColor: threadPalette[i % threadPalette.length],
              backgroundColor: threadPalette[i % threadPalette.length],
              borderWidth: 2,
              pointRadius: 4.5,
              pointHoverRadius: 6,
              tension: 0.36,
              spanGaps: false,
            })),
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: {
                reverse: state.rankingsView !== 'total',
                min: state.rankingsView === 'total' ? undefined : 1,
                max: state.rankingsView === 'total' ? undefined : maxY,
                grid: { color: 'rgba(223,190,122,0.08)' },
                ticks: { color: '#7A746A', font: { size: 10 }, stepSize: isCircleScope ? 2 : 4 },
              },
              x: {
                grid: { color: 'rgba(255,255,255,0.03)' },
                ticks: { color: '#DFBE7A', font: { family: 'Cinzel', size: 11 } },
              },
            },
            plugins: {
              legend: {
                display: true,
                position: 'bottom',
                labels: { color: '#F2EDE3', font: { size: 11 }, boxWidth: 8, usePointStyle: true, padding: 12 },
              },
            },
          },
        }));
      }
    }
  }

  // ==========================================================================
  // VUE 3 : PROFIL LOOKBOOK (+ STORY CARD 9:16 EXPORT)
  // ==========================================================================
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
    const isDead = curSt === 'eliminated' || curSt === 'did_not_record';
    const isCircleScope = state.activeCircle !== 'Global';

    const visibleCycles = ROUNDS_META.filter((rm) => cand.rounds[rm.id]);
    if (!state.profileSelectedRound || !cand.rounds[state.profileSelectedRound]) {
      state.profileSelectedRound = visibleCycles[visibleCycles.length - 1]?.id || 'ROUND_1';
    }
    const selRm = ROUND_MAP[state.profileSelectedRound] || visibleCycles[0];
    const selRec = cand.rounds[selRm?.id];

    let candLastScoredR = null;
    for (let i = ROUNDS_META.length - 1; i >= 1; i--) {
      const rId = ROUNDS_META[i].id;
      const rec = cand.rounds[rId];
      if (rec && (rec.vocal !== null || rec.judges.neitsu !== null || rec.totalPower !== null)) {
        candLastScoredR = rId;
        break;
      }
    }

    const honors = computeCandidateHonors(cand);
    const rituals = [];
    visibleCycles.forEach((rm) => {
      const r = cand.rounds[rm.id];
      if (r.perf1 || r.perf1Url) rituals.push({ round: rm.label, slot: 'STAGE 01', title: r.perf1 || 'Group Performance', url: r.perf1Url });
      if (r.perf2 || r.perf2Url) rituals.push({ round: rm.label, slot: 'BONUS', title: r.perf2 || 'Theme Song Ritual', url: r.perf2Url });
    });

    const latestRk = getScopedRank(cand, candLastScoredR || latestR, state.activeCircle);
    const instaHref = cand.instagram
      ? safeUrl(cand.instagram.startsWith('http') ? cand.instagram : `https://instagram.com/${cand.instagram.replace(/^@/, '')}`)
      : '';

    main.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <a class="ed-btn ed-btn-ghost ed-btn-sm" href="#contestants">← Sanctuary</a>
          <a class="ed-btn ed-btn-ghost ed-btn-sm" href="#profile/${encodeURIComponent(prevCand.id)}">← ${escHtml(prevCand.name)}</a>
          <a class="ed-btn ed-btn-ghost ed-btn-sm" href="#profile/${encodeURIComponent(nextCand.id)}">${escHtml(nextCand.name)} →</a>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="ed-btn ed-btn-ghost ed-btn-sm" id="storyCardBtn" type="button">↓ Story Card</button>
          <button class="ed-btn ed-btn-gold ed-btn-sm" id="shareProfileBtn" type="button">✦ Copy Link</button>
        </div>
      </div>

      <section class="lookbook-hero ${isDead ? 'is-dead' : ''}">
        <div class="lb-photo-col">
          <img id="lookbookPortraitImg" crossorigin="anonymous" src="${escHtml(getPortraitUrl(cand.id))}" data-cid="${escHtml(cand.id)}" data-nom="${curSt === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(cand.name)}" />
        </div>
        <div class="lb-info-col">
          <div class="ed-kicker">${latestRk ? `ARCANA ${String(latestRk).padStart(2, '0')} • ` : ''}${ct.glyph} ${escHtml(ct.title)}</div>
          <h1 class="lb-name">${escHtml(cand.name)}</h1>
          <div class="lb-subtitle">Oracle ${escHtml(ct.leader)} • Vocalist</div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;justify-content:inherit;">
            <span class="st-badge st-${curSt}">${escHtml(statusLabel(curSt))}</span>
          </div>

          ${honors.length ? `
            <div class="honors-strip">
              ${honors.map((h) => `<span class="honor-pill">${h.icon} ${escHtml(h.label)}</span>`).join('')}
            </div>
          ` : ''}

          <div class="lb-meta-row">
            ${cand.country ? `<span>Land <strong>${escHtml(cand.country)}</strong></span>` : ''}
            ${cand.pronouns ? `<span>Pronouns <strong>${escHtml(cand.pronouns)}</strong></span>` : ''}
            ${cand.instagram ? `<span>Instagram ${instaHref ? `<a href="${escHtml(instaHref)}" target="_blank" rel="noopener noreferrer"><strong>${escHtml(cand.instagram)}</strong></a>` : `<strong>${escHtml(cand.instagram)}</strong>`}</span>` : ''}
          </div>
        </div>
      </section>

      <div class="ed-card ed-card-gold">
        <div class="ed-section-label">
          <span>✦ Destiny Timeline</span>
          <span style="font-size:0.62rem;color:var(--muted);">TAP A CYCLE TO INSPECT SCORES</span>
        </div>

        <div class="gold-timeline">
          ${visibleCycles.map((rm) => {
            const rec = cand.rounds[rm.id];
            const rk = getScopedRank(cand, rm.id, state.activeCircle);
            const cObj = CIRCLES[rec.circle] || CIRCLES.Soleil;
            const isSel = rm.id === selRm?.id;
            return `
              <button class="tl-node ${isSel ? 'is-selected' : ''}" data-pick-round="${rm.id}" type="button">
                <span class="tl-dot"></span>
                <span class="tl-round">${escHtml(rm.short)}</span>
                <span class="tl-rank">${rk ? `#${String(rk).padStart(2, '0')}` : '—'}</span>
                <span class="tl-circle">${cObj.glyph} ${escHtml(cObj.label)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${selRec ? `
          <div class="cycle-insight">
            <div class="ci-metric"><span class="ci-lbl">${escHtml(selRm.label)} • Circle</span><span class="ci-val">${selRec.circleRank ? '#' + selRec.circleRank : '—'} <small style="font-size:0.65em;color:var(--muted);">/${selRm.circlePool}</small></span></div>
            <div class="ci-metric"><span class="ci-lbl">Global Rank</span><span class="ci-val">${selRec.overallRank ? '#' + selRec.overallRank : '—'} <small style="font-size:0.65em;color:var(--muted);">/${selRm.pool}</small></span></div>
            <div class="ci-metric"><span class="ci-lbl">Vocal${selRec.bonus ? ' + Bonus' : ''}</span><span class="ci-val">${selRec.vocal !== null ? selRec.vocal : '—'}${selRec.bonus ? ` <small style="font-size:0.62em;color:var(--gold);">+${selRec.bonus}</small>` : ''}</span></div>
            <div class="ci-metric"><span class="ci-lbl">Total Power</span><span class="ci-val">${selRec.totalPower !== null ? selRec.totalPower : '—'}</span></div>
            <div class="ci-metric"><span class="ci-lbl">✹ Neitsu</span><span class="ci-val">${selRec.judges.neitsu !== null ? (selRm.id === 'PRERANK' ? `${selRec.judges.neitsu}/10` : `#${selRec.judges.neitsu}`) : '—'}</span></div>
            <div class="ci-metric"><span class="ci-lbl">☾ Kaina</span><span class="ci-val">${selRec.judges.kaina !== null ? (selRm.id === 'PRERANK' ? `${selRec.judges.kaina}/10` : `#${selRec.judges.kaina}`) : '—'}</span></div>
            <div class="ci-metric"><span class="ci-lbl">✦ Aya</span><span class="ci-val">${selRec.judges.aya !== null ? (selRm.id === 'PRERANK' ? `${selRec.judges.aya}/10` : `#${selRec.judges.aya}`) : '—'}</span></div>
            <div class="ci-metric"><span class="ci-lbl">☉ Hauras</span><span class="ci-val">${selRec.judges.hauras !== null ? (selRm.id === 'PRERANK' ? `${selRec.judges.hauras}/10` : `#${selRec.judges.hauras}`) : '—'}</span></div>
          </div>
        ` : ''}
      </div>

      ${rituals.length ? `
        <div class="ed-card">
          <div class="ed-section-label"><span>♪ Performance Stages</span></div>
          <div class="vinyl-grid">
            ${rituals.map((rit) => `
              <div class="vinyl-card">
                <div class="vinyl-disc" aria-hidden="true"></div>
                <div class="vinyl-round">${escHtml(rit.round)} // ${escHtml(rit.slot)}</div>
                <div class="vinyl-song">${escHtml(rit.title)}</div>
                ${rit.url
                  ? `<a class="ed-btn ed-btn-gold ed-btn-sm" style="margin-top:auto;" href="${escHtml(rit.url)}" target="_blank" rel="noopener noreferrer">▶ Watch Stage</a>`
                  : `<span style="font-size:0.68rem;color:var(--muted);margin-top:auto;">Reel soon</span>`
                }
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="charts-split">
        <div class="ed-card">
          <div class="ed-section-label"><span>✦ Aura Pentagram ${candLastScoredR ? `(${ROUND_MAP[candLastScoredR].short})` : ''}</span></div>
          ${candLastScoredR
            ? `<div class="chart-box"><canvas id="profileRadarCanvas"></canvas></div>`
            : `<div style="height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:var(--muted);padding:16px;">
                 <div style="font-size:1.6rem;color:var(--gold);margin-bottom:8px;">✦</div>
                 <p style="font-size:0.82rem;max-width:260px;">Pentagram awakens once scored in Round 1+.</p>
               </div>`
          }
        </div>
        <div class="ed-card">
          <div class="ed-section-label"><span>✦ Constellation Curve (${isCircleScope ? 'Circle' : 'Global'})</span></div>
          <div class="chart-box"><canvas id="profileLineCanvas"></canvas></div>
        </div>
      </div>
    `;

    main.querySelector('#shareProfileBtn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(window.location.href); } catch {}
      showToast(`✦ Lookbook link copied for ${cand.name}`);
    });
    main.querySelector('#storyCardBtn')?.addEventListener('click', () => {
      const imgEl = document.getElementById('lookbookPortraitImg');
      exportStoryCardPng(cand, ct, latestRk, statusLabel(curSt), ROUND_MAP[latestR]?.label || latestR, imgEl);
    });
    main.querySelectorAll('[data-pick-round]').forEach((b) => b.addEventListener('click', () => {
      state.profileSelectedRound = b.dataset.pickRound;
      renderProfileView(main);
    }));

    if (typeof Chart !== 'undefined') {
      if (candLastScoredR) {
        const rec = cand.rounds[candLastScoredR];
        const pool = ROUND_MAP[candLastScoredR].pool;
        const normJ = (rk) => rk ? Math.round(Math.max(5, ((pool - rk + 1) / pool) * 100)) : 0;
        const rCtx = document.getElementById('profileRadarCanvas');
        if (rCtx) {
          state.charts.push(new Chart(rCtx, {
            type: 'radar',
            data: {
              labels: ['✹ Neitsu', '☾ Kaina', '✦ Aya', '☉ Hauras', 'Vocal'],
              datasets: [{
                data: [normJ(rec.judges.neitsu), normJ(rec.judges.kaina), normJ(rec.judges.aya), normJ(rec.judges.hauras), rec.vocal || 0],
                backgroundColor: 'rgba(223, 190, 122, 0.18)',
                borderColor: '#DFBE7A',
                pointBackgroundColor: '#F7E8C3',
                borderWidth: 2,
              }],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              scales: { r: { min: 0, max: 100, grid: { color: 'rgba(223,190,122,0.12)' }, angleLines: { color: 'rgba(223,190,122,0.12)' }, pointLabels: { color: '#F7E8C3', font: { family: 'Cinzel', size: 11 } }, ticks: { display: false } } },
              plugins: { legend: { display: false } },
            },
          }));
        }
      }

      const lCtx = document.getElementById('profileLineCanvas');
      if (lCtx) {
        const plotCycles = ROUNDS_META.filter((r) => state.roundsPopulated.includes(r.id));
        state.charts.push(new Chart(lCtx, {
          type: 'line',
          data: {
            labels: plotCycles.map((r) => r.short),
            datasets: [{
              data: plotCycles.map((r) => getScopedRank(cand, r.id, state.activeCircle)),
              borderColor: '#DFBE7A',
              backgroundColor: '#F7E8C3',
              borderWidth: 2.6,
              pointRadius: 5,
              tension: 0.3,
              spanGaps: false,
            }],
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
              y: { reverse: true, min: 1, max: isCircleScope ? 16 : 48, grid: { color: 'rgba(223,190,122,0.09)' }, ticks: { color: '#7A746A', stepSize: isCircleScope ? 2 : 6 } },
              x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#DFBE7A', font: { family: 'Cinzel' } } },
            },
            plugins: { legend: { display: false } },
          },
        }));
      }
    }
  }

  // ==========================================================================
  // VUE 4 : THE GOLDEN SCALE (RITUAL LIVE VOTING)
  // ==========================================================================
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
    const scopedAll = Object.values(state.contestants).filter((c) => {
      if (isEliminatedBeforeRound(c, rId)) return false;
      if (state.activeCircle !== 'Global' && getCircleForRound(c, rId) !== state.activeCircle) return false;
      return true;
    });

    const dnrInScope = scopedAll.filter((c) => c.rounds[rId]?.status === 'did_not_record').length;
    const eligible = scopedAll.filter((c) => {
      const st = c.rounds[rId]?.status;
      return st === 'shadow' || st === 'saved_public' || st === 'saved_oracle' || st === 'saved_hauras' || st === 'eliminated' || Boolean(roundVotesMap[c.id]);
    });

    const hasFinalizedVerdicts = eligible.some((c) => ['saved_public', 'eliminated'].includes(c.rounds[rId]?.status));
    const showLiveVal = String(state.liveConfig.show_live_votes || 'OUI').toLowerCase();
    const isVeiled = ['non', 'no', 'false', '0', 'off', 'cache', 'caché', 'hidden', 'masque', 'masqué'].includes(showLiveVal) && !hasFinalizedVerdicts;
    const hasShadowNominees = eligible.some((c) => c.rounds[rId]?.status === 'shadow');
    const votingOpen = Boolean(!deadlinePassed && !hasFinalizedVerdicts && eligible.length > 0 && (isCfgRound || hasShadowNominees));

    const rows = eligible.map((c) => ({
      cand: c,
      votes: roundVotesMap[c.id]?.total || 0,
      status: c.rounds[rId]?.status || 'shadow',
      circle: getCircleForRound(c, rId),
    }));
    const totalVotes = rows.reduce((a, x) => a + x.votes, 0);
    const maxVotes = Math.max(1, ...rows.map((x) => x.votes));
    rows.sort((a, b) => isVeiled ? a.cand.name.localeCompare(b.cand.name) : (b.votes - a.votes || a.cand.name.localeCompare(b.cand.name)));

    const mult = (state.activeCircle === 'Global' && !rm.quotas?.global) ? 3 : 1;
    const q = rm.quotas || { shadow: 0, oracle: 0, public: 0, elim: 0 };
    const effShadow = rows.length > 0 ? rows.length : Math.max(0, q.shadow * mult - dnrInScope);
    const effElim = Math.max(0, q.elim * mult - dnrInScope);
    const safeCutoff = q.public * mult;

    const safeRows = [];
    const dangerRows = [];
    rows.forEach((r, idx) => {
      const isDanger = hasFinalizedVerdicts
        ? (r.status === 'eliminated' || r.status === 'did_not_record')
        : (idx >= safeCutoff);
      if (isDanger) dangerRows.push({ r, rank: idx + 1 });
      else safeRows.push({ r, rank: idx + 1 });
    });

    const renderVoteCard = ({ r, rank }, isDanger) => {
      const absPct = totalVotes > 0 ? ((r.votes / totalVotes) * 100) : 0;
      const relWidth = r.votes > 0 ? Math.max(4, (r.votes / maxVotes) * 100) : 0;
      return `
        <div class="vote-card ${isDanger ? 'is-danger' : ''}">
          <span class="vote-card-rank">${String(rank).padStart(2, '0')}</span>
          <div>
            <div class="vote-card-top">
              <a class="vote-card-name" href="#profile/${encodeURIComponent(r.cand.id)}">${CIRCLES[r.circle].glyph} ${escHtml(r.cand.name.toUpperCase())}</a>
              <span class="vote-card-pct"><strong>${r.votes}</strong> votes • ${absPct.toFixed(1)}%</span>
            </div>
            <div class="vote-bar"><span style="width:${Math.min(100, relWidth).toFixed(1)}%;"></span></div>
          </div>
          ${votingOpen && formUrl
            ? `<a class="ed-btn ${isDanger ? 'ed-btn-crimson' : 'ed-btn-solid'} ed-btn-sm" href="${escHtml(formUrl)}" target="_blank" rel="noopener noreferrer">${isDanger ? 'Save' : 'Vote'}</a>`
            : `<span class="st-badge st-${r.status}">${escHtml(statusLabel(r.status, true))}</span>`
          }
        </div>
      `;
    };

    main.innerHTML = `
      <div class="ed-head">
        <div>
          <div class="ed-kicker">RITUAL LIVE VOTING • ${escHtml(rm.label.toUpperCase())}</div>
          <h1 class="ed-title">THE GOLDEN SCALE</h1>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <select class="ed-select" id="votesRoundSel">
            ${availRounds.map((id) => `<option value="${id}" ${id === rId ? 'selected' : ''}>${escHtml(ROUND_MAP[id]?.label || id)}</option>`).join('')}
          </select>
          ${votingOpen && formUrl
            ? `<a class="ed-btn ed-btn-solid ed-btn-sm" href="${escHtml(formUrl)}" target="_blank" rel="noopener noreferrer">✦ Cast Your Vote</a>`
            : `<button class="ed-btn ed-btn-ghost ed-btn-sm" disabled>${hasFinalizedVerdicts || deadlinePassed ? '✧ Scale Sealed' : '✧ Standby'}</button>`
          }
        </div>
      </div>

      <div class="ed-card ed-card-gold scale-hero">
        <svg class="scale-emblem-svg" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2 4" opacity="0.5"/>
          <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.32"/>
          <line x1="60" y1="24" x2="60" y2="92" stroke="currentColor" stroke-width="1.6"/>
          <path d="M44 92 L76 92 L70 86 L50 86 Z" fill="currentColor" opacity="0.85"/>
          <circle cx="60" cy="24" r="3" fill="currentColor"/>
          <g class="scale-beam">
            <line x1="26" y1="38" x2="94" y2="38" stroke="currentColor" stroke-width="1.6"/>
            <line x1="26" y1="38" x2="18" y2="62" stroke="currentColor" stroke-width="1"/>
            <line x1="26" y1="38" x2="34" y2="62" stroke="currentColor" stroke-width="1"/>
            <path d="M15 62 Q26 72 37 62 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="1.1"/>
            <line x1="94" y1="38" x2="86" y2="62" stroke="currentColor" stroke-width="1"/>
            <line x1="94" y1="38" x2="102" y2="62" stroke="currentColor" stroke-width="1"/>
            <path d="M83 62 Q94 72 105 62 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="1.1"/>
          </g>
        </svg>

        <div style="font-family:var(--font-display);font-size:0.78rem;letter-spacing:0.18em;color:var(--gold-bright);">
          ${votingOpen ? '✦ VOTING IS OPEN' : (hasFinalizedVerdicts || deadlinePassed ? '✧ PUBLIC VERDICT SEALED' : '✧ SCALE IN STANDBY')}
        </div>
        ${votingOpen && voteTs ? `<div class="ed-clock" data-countdown-ts="${voteTs}">${formatCountdown(voteTs - Date.now())}</div>` : ''}

        <div class="scale-quotas">
          <div class="sq-item is-crimson"><div class="sq-num">${effShadow}</div><div class="sq-lbl">Shadow Zone</div></div>
          <div class="sq-item"><div class="sq-num">${q.oracle * mult}</div><div class="sq-lbl">Oracle Saves</div></div>
          <div class="sq-item"><div class="sq-num">${q.public * mult}</div><div class="sq-lbl">Public Saves</div></div>
          <div class="sq-item is-crimson"><div class="sq-num">${effElim}</div><div class="sq-lbl">${dnrInScope > 0 ? `Consumed (+${dnrInScope} DNR)` : 'Consumed'}</div></div>
        </div>
      </div>

      <div class="ed-card">
        <div class="ed-section-label">
          <span>✦ ${isVeiled ? 'Veiled Scale — Counts Hidden' : `Live Tally (${totalVotes} Votes)`}</span>
        </div>
        ${!rows.length
          ? `<p style="text-align:center;color:var(--muted);padding:28px 0;">No nominees recorded for ${escHtml(rm.label)} yet.</p>`
          : (isVeiled
            ? `<div style="text-align:center;padding:10px 0;">
                 <p style="font-size:0.84rem;color:var(--text-soft);margin-bottom:14px;">Vote totals remain veiled until the reveal ceremony.</p>
                 <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
                   ${rows.map((r) => `<a class="st-badge st-shadow" style="padding:7px 14px;" href="#profile/${encodeURIComponent(r.cand.id)}">${CIRCLES[r.circle].glyph} ${escHtml(r.cand.name)}</a>`).join('')}
                 </div>
               </div>`
            : `<div class="vote-list">
                 ${safeRows.map((x) => renderVoteCard(x, false)).join('')}
                 ${dangerRows.length ? `<div class="vote-divider">The Shadow Zone // ${hasFinalizedVerdicts ? 'Consumed Cards' : 'Current Danger Zone'}</div>` : ''}
                 ${dangerRows.map((x) => renderVoteCard(x, true)).join('')}
               </div>`
          )
        }
      </div>
    `;

    main.querySelector('#votesRoundSel')?.addEventListener('change', (e) => {
      state.votesRound = e.target.value;
      state.userPickedVotesRound = true;
      renderVotesView(main);
    });
  }

  // ==========================================================================
  // VUE 5 : STAGES
  // ==========================================================================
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

    const stageMap = new Map();
    const bonusMap = new Map();
    all.forEach((c) => {
      const rec = c.rounds[rId];
      if (rec.perf1 || rec.perf1Url) {
        const title = rec.perf1 || 'Group Performance';
        const key = `${rec.circle}__${normalizeKey(title)}`;
        if (!stageMap.has(key)) stageMap.set(key, { circle: rec.circle, title, url: rec.perf1Url || '', members: [] });
        const e = stageMap.get(key);
        if (!e.url && rec.perf1Url) e.url = rec.perf1Url;
        e.members.push({ cand: c, rec });
      }
      if (rec.perf2 || rec.perf2Url) {
        const title = rec.perf2 || 'Theme Song Ritual';
        const key = `${rec.circle}__${normalizeKey(title)}`;
        if (!bonusMap.has(key)) bonusMap.set(key, { circle: rec.circle, title, url: rec.perf2Url || '', members: [] });
        const e = bonusMap.get(key);
        if (!e.url && rec.perf2Url) e.url = rec.perf2Url;
        e.members.push({ cand: c, rec });
      }
    });

    const ord = { Soleil: 1, Lune: 2, Etoile: 3 };
    const stages = Array.from(stageMap.values()).sort((a, b) => (ord[a.circle] || 9) - (ord[b.circle] || 9) || a.title.localeCompare(b.title));
    const bonuses = Array.from(bonusMap.values()).sort((a, b) => (ord[a.circle] || 9) - (ord[b.circle] || 9) || a.title.localeCompare(b.title));

    const renderSleeve = (st) => {
      const ct = CIRCLES[st.circle] || CIRCLES.Soleil;
      st.members.sort((a, b) => (a.rec.circleRank ?? 99) - (b.rec.circleRank ?? 99));
      return `
        <article class="stage-sleeve">
          <div class="ss-head">
            <div class="ss-vinyl" aria-hidden="true"></div>
            <div>
              <div class="ss-title">${escHtml(st.title)}</div>
              <div class="ss-circle">${ct.glyph} ${escHtml(ct.title)} • ${st.members.length} Vocalists</div>
            </div>
          </div>
          <div class="ss-members">
            ${st.members.map(({ cand, rec }) => `
              <a class="ss-pill" href="#profile/${encodeURIComponent(cand.id)}">
                <img src="${escHtml(getPortraitUrl(cand.id))}" data-cid="${escHtml(cand.id)}" data-nom="${rec.status === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(cand.name)}" loading="lazy" />
                <span>${escHtml(cand.name)}</span>
              </a>
            `).join('')}
          </div>
          <div style="margin-top:auto;padding-top:8px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;">
            ${st.url
              ? `<a class="ed-btn ed-btn-gold ed-btn-sm" href="${escHtml(st.url)}" target="_blank" rel="noopener noreferrer">▶ Watch Stage</a>`
              : `<span style="font-size:0.72rem;color:var(--muted);">Reel coming soon</span>`
            }
          </div>
        </article>
      `;
    };

    main.innerHTML = `
      <div class="ed-head">
        <div>
          <div class="ed-kicker">DISCOGRAPHY &amp; PERFORMANCES • ${escHtml(rm.label.toUpperCase())}</div>
          <h1 class="ed-title">RITUAL STAGES</h1>
        </div>
        ${availRounds.length ? `
          <select class="ed-select" id="stagesRoundSel">
            ${availRounds.map((id) => `<option value="${id}" ${id === rId ? 'selected' : ''}>${escHtml(ROUND_MAP[id]?.label || id)}</option>`).join('')}
          </select>
        ` : ''}
      </div>

      ${rId === 'ROUND_2' ? `
        <div class="ed-banner">
          <div>
            <div style="font-family:var(--font-display);font-size:0.74rem;letter-spacing:0.16em;color:var(--gold-bright);">✦ ROUND 2 — THE CONCEPT TRIAL</div>
            <div style="font-size:0.8rem;color:var(--text-soft);margin-top:3px;">12 exclusive tracks (4 concepts per Circle). 6 Safe + 2 Oracle Saves + 2 Public Saves advance per Circle.</div>
          </div>
          <span class="st-badge">39 → 30</span>
        </div>
      ` : ''}

      ${stages.length
        ? `<div class="stages-grid">${stages.map(renderSleeve).join('')}</div>`
        : `<div class="ed-card" style="text-align:center;color:var(--muted);padding:40px;">No stages published for ${escHtml(rm.label)} yet.</div>`
      }

      ${bonuses.length ? `
        <div style="margin-top:28px;">
          <div class="ed-section-label"><span>✦ Special Rituals &amp; Theme Songs</span></div>
          <div class="stages-grid">${bonuses.map(renderSleeve).join('')}</div>
        </div>
      ` : ''}
    `;

    main.querySelector('#stagesRoundSel')?.addEventListener('change', (e) => {
      state.stagesRound = e.target.value;
      state.userPickedStagesRound = true;
      renderStagesView(main);
    });
  }

  // ==========================================================================
  // VUE 6 : ANIMATED DEBUT LINEUP (CHORÉGRAPHIE 3D #05 -> #01 + DEBUT THRESHOLD)
  // ==========================================================================
  function triggerLineupReveal(main) {
    clearLineupTimers();
    const stage = main.querySelector('#lineupCeremonyStage');
    const threshold = main.querySelector('#debutThresholdLine');
    const slots = main.querySelectorAll('.lineup-slot');
    const medallions = main.querySelectorAll('.challenger-medallion');

    stage?.classList.remove('center-revealed');
    threshold?.classList.remove('is-drawn');
    slots.forEach((s) => s.classList.remove('is-revealed'));
    medallions.forEach((m) => m.classList.remove('is-shown'));

    // Ordre dramatique : #05 -> #04 -> #03 -> #02 -> pause -> #01 CENTER
    const revealSeq = [
      { rank: 5, delay: 140 },
      { rank: 4, delay: 360 },
      { rank: 3, delay: 580 },
      { rank: 2, delay: 800 },
      { rank: 1, delay: 1240 },
    ];

    revealSeq.forEach(({ rank, delay }) => {
      const t = setTimeout(() => {
        const el = main.querySelector(`.lineup-slot[data-reveal-rank="${rank}"]`);
        if (el) el.classList.add('is-revealed');
        if (rank === 1 && stage) stage.classList.add('center-revealed');
      }, delay);
      state.lineupTimers.push(t);
    });

    // Tracé de la ligne Debut Threshold
    state.lineupTimers.push(setTimeout(() => {
      threshold?.classList.add('is-drawn');
    }, 1520));

    // Apparition échelonnée des Challengers #06 -> #10
    medallions.forEach((m, idx) => {
      state.lineupTimers.push(setTimeout(() => {
        m.classList.add('is-shown');
      }, 1680 + idx * 85));
    });

    state.lineupAnimatedOnce = true;
  }

  function renderHallView(main, animate = true) {
    clearLineupTimers();
    const officialWinners = getWinnersList();
    const isOfficial = officialWinners.length > 0;
    const activeRound = getLatestActiveRound();
    const scoredRound = getLatestScoredRound();
    const scoredMeta = ROUND_MAP[scoredRound] || ROUND_MAP.ROUND_1;

    const visibleRounds = ROUNDS_META.filter((rm) => state.roundsPopulated.includes(rm.id));
    const scoredIdx = visibleRounds.findIndex((r) => r.id === scoredRound);
    const prevScoredId = scoredIdx > 0 ? visibleRounds[scoredIdx - 1].id : null;

    let topList = officialWinners;
    let challengers = [];
    if (!isOfficial) {
      const ranked = Object.values(state.contestants)
        .filter((c) => !['eliminated', 'did_not_record'].includes(getEffectiveStatus(c, activeRound)))
        .map((c) => ({ cand: c, rec: c.rounds[scoredRound] || c.rounds[activeRound] || { circle: c.circle, overallRank: 99, totalPower: null } }))
        .sort((a, b) => (a.rec.overallRank ?? 999) - (b.rec.overallRank ?? 999) || (b.rec.totalPower ?? -1) - (a.rec.totalPower ?? -1));
      topList = ranked.slice(0, 5);
      challengers = ranked.slice(5, 10);
    }

    const byRk = (n) => topList[n - 1];
    const podiumOrder = topList.length >= 5 ? [byRk(4), byRk(2), byRk(1), byRk(3), byRk(5)].filter(Boolean) : topList;
    const rank5Points = topList[4]?.rec?.totalPower ?? null;

    const getDeltaBadge = (cand) => {
      if (!prevScoredId) return '';
      const cur = cand.rounds[scoredRound]?.overallRank;
      const prv = cand.rounds[prevScoredId]?.overallRank;
      if (!cur || !prv) return '';
      const diff = prv - cur;
      if (diff > 0) return `<span style="color:var(--sage);">▲ +${diff}</span>`;
      if (diff < 0) return `<span style="color:var(--crimson-txt);">▼ ${diff}</span>`;
      return `<span style="color:var(--muted);">— STABLE</span>`;
    };

    const oracles = [
      { name: 'NEITSU', circle: 'Soleil', role: 'Oracle of the Sun',  img: './FC/Neitsu.png', lid: 'neitsu' },
      { name: 'KAINA',  circle: 'Lune',   role: 'Oracle of the Moon', img: './FC/Kaina.png',  lid: 'kaina' },
      { name: 'AYA',    circle: 'Etoile', role: 'Oracle of the Star', img: './FC/Aya.png',    lid: 'aya' },
    ];

    const selectedCh = challengers.find((x) => x.cand.id === state.selectedChallengerId) || null;
    const instantCls = animate ? '' : 'is-revealed';

    main.innerHTML = `
      <div class="ed-head">
        <div>
          <div class="ed-kicker">${isOfficial ? 'OFFICIAL FINAL LINEUP' : `PROVISIONAL DEBUT LINEUP • ${escHtml(scoredMeta.label.toUpperCase())}`}</div>
          <h1 class="ed-title">THE EIGHT ARCANA OF KÆOS</h1>
          <p class="ed-sub">5 Initiates rise at the Final Altar to join Neitsu, Kaina &amp; Aya.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="ed-btn ed-btn-gold ed-btn-sm" id="replayLineupBtn" type="button">↺ Replay Reveal</button>
          <a class="ed-btn ed-btn-ghost ed-btn-sm" href="#rankings">Alignment →</a>
        </div>
      </div>

      <div class="ed-card ed-card-gold" style="padding:26px 20px;">
        <div class="lineup-ceremony-stage ${animate ? '' : 'center-revealed'}" id="lineupCeremonyStage">
          <div class="lineup-grid">
            ${podiumOrder.map((w) => {
              const rNum = topList.indexOf(w) + 1;
              const ct = CIRCLES[w.rec.circle || w.cand.circle] || CIRCLES.Soleil;
              const slotCls = rNum === 1 ? 'is-center' : `is-r${rNum}`;
              const dHtml = getDeltaBadge(w.cand);
              return `
                <a class="lineup-slot ${slotCls} ${instantCls}" data-reveal-rank="${rNum}" href="#profile/${encodeURIComponent(w.cand.id)}">
                  <div class="lineup-flip-inner">
                    <div class="lineup-face lineup-face-back">
                      <div class="lfb-inner">
                        <span class="lfb-glyph">${ct.glyph}</span>
                        <span class="lfb-rank">0${rNum}</span>
                      </div>
                    </div>
                    <div class="lineup-face lineup-face-front">
                      <div class="lff-frame"></div>
                      <div class="lff-top">
                        <span class="lff-glyph">${ct.glyph}</span>
                        <span class="lff-num">0${rNum}</span>
                      </div>
                      <div class="lff-photo">
                        <img src="${escHtml(getPortraitUrl(w.cand.id))}" data-cid="${escHtml(w.cand.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(w.cand.name)}" />
                      </div>
                      <div class="lff-body">
                        <div class="lff-name">${escHtml(w.cand.name)}</div>
                        <div class="lff-meta">${ct.glyph} ${escHtml(ct.label)}${w.rec.totalPower ? ` • ${w.rec.totalPower} PTS` : ''}</div>
                        ${dHtml ? `<div class="lff-delta">${dHtml}</div>` : ''}
                      </div>
                    </div>
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        </div>

        ${!isOfficial && challengers.length ? `
          <div class="threshold-line ${animate ? '' : 'is-drawn'}" id="debutThresholdLine">
            <span class="tl-bar"></span>
            <span class="tl-label">✦ THE DEBUT THRESHOLD ✦</span>
            <span class="tl-bar right"></span>
          </div>

          <div class="challengers-row">
            ${challengers.map((ch, i) => {
              const rk = i + 6;
              const ct = CIRCLES[ch.rec.circle || ch.cand.circle] || CIRCLES.Soleil;
              const isSel = selectedCh && selectedCh.cand.id === ch.cand.id;
              return `
                <button class="challenger-medallion ${animate ? '' : 'is-shown'} ${isSel ? 'is-selected' : ''}" data-pick-ch="${escHtml(ch.cand.id)}" type="button">
                  <div class="cm-ring">
                    <img src="${escHtml(getPortraitUrl(ch.cand.id))}" data-cid="${escHtml(ch.cand.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(ch.cand.name)}" loading="lazy" />
                  </div>
                  <span class="cm-num">${String(rk).padStart(2, '0')}</span>
                  <span class="cm-name">${escHtml(ch.cand.name.toUpperCase())}</span>
                  <span class="cm-sub">${ct.glyph} ${ch.rec.totalPower ? `${ch.rec.totalPower} pts` : ct.label}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${selectedCh ? `
            <div class="challenger-gap-bar">
              <div>
                <strong style="font-family:var(--font-display);color:var(--gold-bright);letter-spacing:0.1em;">
                  #${String(challengers.indexOf(selectedCh) + 6).padStart(2, '0')} ${escHtml(selectedCh.cand.name.toUpperCase())}
                </strong>
                <span style="font-size:0.8rem;color:var(--text-soft);margin-left:10px;">
                  ${rank5Points !== null && selectedCh.rec.totalPower !== null
                    ? `Only <strong style="color:var(--gold);">${Math.max(0, Math.round((rank5Points - selectedCh.rec.totalPower) * 10) / 10)} pts</strong> away from Top 5`
                    : 'Challenging for a Top 5 Debut Seat'}
                </span>
              </div>
              <a class="ed-btn ed-btn-gold ed-btn-sm" href="#profile/${encodeURIComponent(selectedCh.cand.id)}">Open Lookbook →</a>
            </div>
          ` : ''}
        ` : ''}
      </div>

      <div class="ed-card">
        <div class="ed-section-label" style="justify-content:center;margin-bottom:10px;"><span>FOUNDING ORACLES • JOINING THE TOP 5</span></div>
        <div class="oracles-thread-wrap">
          ${oracles.map((o) => {
            const ct = CIRCLES[o.circle];
            return `
              <div class="oracle-node">
                <div class="on-ring">
                  <div class="on-ring-inner">
                    <img src="${escHtml(o.img)}" data-leader="${escHtml(o.lid)}" onerror="window.__kaeosLeaderFallback(this)" alt="${escHtml(o.name)}" />
                    <span aria-hidden="true">${ct.glyph}</span>
                  </div>
                </div>
                <span class="on-name">${escHtml(o.name)}</span>
                <span class="on-role">${ct.glyph} ${escHtml(o.role)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    main.querySelector('#replayLineupBtn')?.addEventListener('click', () => triggerLineupReveal(main));
    main.querySelectorAll('[data-pick-ch]').forEach((b) => b.addEventListener('click', () => {
      state.selectedChallengerId = state.selectedChallengerId === b.dataset.pickCh ? null : b.dataset.pickCh;
      renderHallView(main, false);
    }));

    initLeaderImages(main);
    if (animate) triggerLineupReveal(main);
  }

  // ==========================================================================
  // VUE 7 : GRIMOIRE — 4 CHAPITRES AÉRÉS + ZÉRO SPOILER SUR LES ROUNDS SCELLÉS
  // ==========================================================================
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
    const hasFuture = activeIdx < ROUNDS_META.length - 1;

    let tabHtml = '';
    if (state.grimoireTab === 'cycles') {
      tabHtml = `
        <div class="ed-card ed-card-gold">
          <div class="ed-section-label"><span>✦ Season 3 Path</span></div>
          <div class="journey-track">
            ${ROUNDS_META.map((rm, idx) => {
              const isSealed = idx > activeIdx;
              const cls = idx < activeIdx ? 'is-done' : (idx === activeIdx ? 'is-active' : 'is-sealed');
              const st = idx < activeIdx ? 'Done' : (idx === activeIdx ? 'Active' : 'Sealed');
              // Zéro spoiler sur les survivants des futurs rounds (notamment le twist R4 -> 15 !)
              let pLbl = 'Sealed';
              if (!isSealed) {
                pLbl = rm.id === 'PRERANK' ? '48' : (rm.id === 'FINAL' ? 'Top 5' : `${rm.pool} → ${rm.nextPool}`);
              } else if (rm.id === 'FINAL') {
                pLbl = 'Top 5';
              } else {
                pLbl = '???';
              }
              return `
                <div class="jt-step ${cls}">
                  <div class="jt-code">${escHtml(rm.short)}</div>
                  <div class="jt-pool">${escHtml(pLbl)}</div>
                  <div class="jt-state">${st}</div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="cycle-ed-list">
            ${revealedCycles.map((rm) => `
              <div class="cycle-ed-row">
                <strong style="font-family:var(--font-display);font-size:0.84rem;color:var(--gold-bright);">${escHtml(rm.label)}</strong>
                <span style="font-size:0.78rem;color:var(--gold);">${rm.id === 'PRERANK' ? '48 Initiates' : `${rm.pool} → ${rm.nextPool}`}</span>
                <span style="font-size:0.82rem;color:var(--text-soft);line-height:1.58;">${escHtml(rm.grimoireNote)} <em style="color:var(--muted);">(${escHtml(rm.formula)})</em></span>
              </div>
            `).join('')}
            ${hasFuture ? `
              <div class="cycle-ed-row">
                <strong style="font-family:var(--font-display);font-size:0.84rem;color:var(--gold);">Upcoming Cycles</strong>
                <span style="font-size:0.78rem;color:var(--muted);">Sealed</span>
                <span style="font-size:0.82rem;color:var(--muted);font-style:italic;">✦ Kept under seal by the Oracles — twists, survival quotas and themes unlock as the Season unfolds.</span>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    } else if (state.grimoireTab === 'oracles') {
      tabHtml = `
        <div class="ed-card ed-card-gold">
          <div class="ed-section-label"><span>✦ The Four Oracles of KÆOS</span></div>
          <p style="font-size:0.86rem;color:var(--text-soft);line-height:1.65;margin-bottom:20px;max-width:740px;">
            Created by <strong>Neitsu</strong>, joined by <strong>Kaina</strong> (Season 1) and <strong>Aya</strong> (Season 2), <strong>KÆOS</strong> (“Keep An Eye On Us”) returns for Season 3 to recruit <strong>5 new vocalists</strong> alongside its 3 founding Oracles.
          </p>
          <div class="oracles-4">
            <div class="oracle-tile"><div class="ot-glyph">✹</div><div class="ot-name">NEITSU</div><div class="ot-role">Sun • Founder</div><p class="ot-desc">Creator of Star KCA Academy and guardian of Circle I (The Sun).</p></div>
            <div class="oracle-tile"><div class="ot-glyph">☾</div><div class="ot-name">KAINA</div><div class="ot-role">Moon • S1 Winner</div><p class="ot-desc">Season 1 champion guiding Circle II (The Moon) with poise and vocal depth.</p></div>
            <div class="oracle-tile"><div class="ot-glyph">✦</div><div class="ot-name">AYA</div><div class="ot-role">Star • S2 Winner</div><p class="ot-desc">Season 2 champion leading Circle III (The Star) with artistry and presence.</p></div>
            <div class="oracle-tile"><div class="ot-glyph">☉</div><div class="ot-name">HAURAS</div><div class="ot-role">Fourth Oracle</div><p class="ot-desc">Independent sovereign judge standing above all three Circles with equal weight.</p></div>
          </div>
        </div>
      `;
    } else if (state.grimoireTab === 'laws') {
      tabHtml = `
        <div class="ed-card">
          <div class="ed-section-label"><span>✦ Special Sanctuary Laws</span></div>
          <div class="laws-2">
            <div class="law-card">
              <h4>✦ Circle Transfer Benefit</h4>
              <ul>
                <li><strong>Eligibility :</strong> Only direct <strong>Upright Safe</strong> Initiates unlock transfer requests (R1 Top 8 · R2 Top 6).</li>
                <li><strong>Balanced Swaps :</strong> Executed via 1-for-1 Swap or 3-Way Rotation so all Circles stay equal.</li>
                <li><strong>Priority &amp; Secrecy :</strong> Highest Circle Rank first; unmatched requests remain strictly confidential.</li>
              </ul>
            </div>
            <div class="law-card is-crimson">
              <h4 style="color:var(--crimson-txt);">✧ Did Not Record (DNR) Law</h4>
              <ul>
                <li><strong>Direct Elimination :</strong> Missing the submission deadline results in immediate elimination without Shadow Zone.</li>
                <li><strong>Quota Adjustment :</strong> Each forfeit counts toward that Circle's elimination quota.</li>
                <li><strong>All Safe :</strong> If 3+ Initiates forfeit in one Circle, all recording Initiates advance automatically.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="ed-card ed-card-gold">
          <div class="ed-section-label"><span>✦ 100-Point Vocal Rubric</span></div>
          <div class="rubric-list">
            ${rubric.map(([n, p]) => `<div class="rubric-pill"><span>${n}</span><strong>${p}</strong></div>`).join('')}
            <div class="rubric-pill is-bonus"><span>✦ Theme Song Bonus (R1)</span><strong>+15 MAX</strong></div>
          </div>
        </div>
      `;
    } else {
      tabHtml = `
        <div class="ed-card ed-card-gold">
          <div class="ed-section-label"><span>✦ The Seven Prophecies (Instagram Lore)</span></div>
          <div class="prophecies-grid">
            ${PROPHECIES.map((p) => `
              <a class="prophecy-tile" href="${escHtml(p.url)}" target="_blank" rel="noopener noreferrer">
                <span class="pt-num">PROPHECY ${p.num}</span>
                <div class="pt-sym">${p.symbol}</div>
                <div class="pt-title">${escHtml(p.title)}</div>
                <span class="pt-watch">Watch →</span>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }

    main.innerHTML = `
      <div class="ed-head">
        <div>
          <div class="ed-kicker">KEEP AN EYE ON US • LAWS OF THE SANCTUARY</div>
          <h1 class="ed-title">THE GRIMOIRE</h1>
        </div>
        <a class="ed-btn ed-btn-gold ed-btn-sm" href="${CONFIG.INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">✦ @star_kca_academy.svs</a>
      </div>

      <div class="grimoire-tabs" role="tablist">
        <button class="gtab-btn ${state.grimoireTab === 'cycles' ? 'active' : ''}" data-gtab="cycles" type="button">✦ Cycles</button>
        <button class="gtab-btn ${state.grimoireTab === 'oracles' ? 'active' : ''}" data-gtab="oracles" type="button">✹ Oracles</button>
        <button class="gtab-btn ${state.grimoireTab === 'laws' ? 'active' : ''}" data-gtab="laws" type="button">⚖ Laws &amp; Rubric</button>
        <button class="gtab-btn ${state.grimoireTab === 'prophecies' ? 'active' : ''}" data-gtab="prophecies" type="button">☽ Prophecies</button>
      </div>

      ${tabHtml}
    `;

    main.querySelectorAll('[data-gtab]').forEach((b) => b.addEventListener('click', () => {
      state.grimoireTab = b.dataset.gtab;
      renderGrimoireView(main);
    }));
  }

  // ── Poussière d'or subtile ─────────────────────────────────────────────────
  function initAmbientSparks() {
    const cvs = document.getElementById('celestial-sparks');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const resize = () => { cvs.width = window.innerWidth; cvs.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 768 ? 18 : 34;
    const sparks = Array.from({ length: count }, () => ({
      x: Math.random() * cvs.width, y: Math.random() * cvs.height,
      r: 0.7 + Math.random() * 1.4, vy: 0.16 + Math.random() * 0.42, ph: Math.random() * Math.PI * 2,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      sparks.forEach((s) => {
        s.y -= s.vy; s.ph += 0.012;
        if (s.y < -10) { s.y = cvs.height + 10; s.x = Math.random() * cvs.width; }
        ctx.globalAlpha = 0.14 + 0.26 * (0.5 + 0.5 * Math.sin(s.ph));
        ctx.fillStyle = s.r > 1.6 ? '#F7E8C3' : '#DFBE7A';
        ctx.beginPath();
        ctx.arc(s.x + Math.sin(s.ph) * 12, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // ── Listeners globaux ──────────────────────────────────────────────────────
  setInterval(() => {
    document.querySelectorAll('[data-countdown-ts]').forEach((el) => {
      const ts = Number(el.dataset.countdownTs);
      if (ts) el.textContent = formatCountdown(ts - Date.now());
    });
  }, 1000);

  document.querySelectorAll('[data-enter-circle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCircle = btn.dataset.enterCircle;
      state.deckIndex = 0;
      window.location.hash = '#contestants';
    });
  });

  document.getElementById('enterSanctumBtn')?.addEventListener('click', () => {
    state.activeCircle = 'Global';
    state.deckIndex = 0;
    window.location.hash = '#contestants';
  });

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => { window.location.hash = ''; });
  document.getElementById('landingDailyBtn')?.addEventListener('click', openDailyArcanaModal);
  document.getElementById('quickDailyBtn')?.addEventListener('click', openDailyArcanaModal);
  document.getElementById('dailyCloseBtn')?.addEventListener('click', closeDailyArcanaModal);
  document.getElementById('dailyBackdrop')?.addEventListener('click', closeDailyArcanaModal);
  document.getElementById('dailyRedrawBtn')?.addEventListener('click', openDailyArcanaModal);

  document.querySelectorAll('.circle-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCircle = btn.dataset.circle;
      state.deckIndex = 0;
      state.openDrawerId = null;
      updateNavUI();
      renderActiveView();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDailyArcanaModal();
    if (state.route === 'contestants' && state.initiatesMode === 'deck' && document.activeElement?.tagName !== 'INPUT') {
      if (e.key === 'ArrowLeft') { state.deckIndex--; renderActiveView(); }
      if (e.key === 'ArrowRight') { state.deckIndex++; renderActiveView(); }
    }
  });

  window.addEventListener('hashchange', syncRouteFromHash);

  initAmbientSparks();
  initLeaderImages(document);
  ingestOfflineSeed();
  updateLandingLiveMeta();
  syncRouteFromHash();
  syncAllSheets(false);
  setInterval(() => syncAllSheets(true), CONFIG.REFRESH_MS);
})();
