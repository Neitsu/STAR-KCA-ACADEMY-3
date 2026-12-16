/**
 * STAR KCA ACADEMY — SEASON 3 : KÆOS PROJECT (SITE INTERNET OFFICIEL)
 * - Compatible GitHub Pages à la racine (./candidat/ & ./nomination/ directs, sans dossier CONTESTANTS/ requis)
 *   + fallback automatique si prévisualisé localement dans /site/.
 * - Accueil : 4 cartes Tarot 3D (auto-flip au scroll mobile + 2-tap tactile + fallback SVG Oracles).
 * - Initiates : vraies cartes Tarot gravées (double bordure or, 4 coins, reflet foil, pulsation Shadow Zone).
 * - Alignment : classement par Cercle / Global / Juges / Total Power + deltas + Web of Destiny interactif.
 * - Stages : performances groupées par chanson & Cercle (avec fallback Concept Round 2).
 * - The Scale : Balance d'Or animée + quotas ajustés DNR (Round 2 : 2 Jury + 2 Public) + barres proportionnelles au #1.
 * - Lineup : Top 5 provisoire + Challengers #06–#10 + 3 Oracles Fondateurs (bascule en officiel à la Finale).
 * - Grimoire : parcours complet 6 Rounds + Pre-Rank, Lois Spéciales, Barème 100 pts et Les 7 Prophéties.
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
    // Chemins directs racine GitHub Pages (./candidat & ./nomination, zéro dossier CONTESTANTS requis !)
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
      grimoireNote: 'Concept Round (39 Initiates, 13 per Circle → 30 qualify). Each Circle Oracle hand-picked 4 songs by 4 distinct artists across 4 different concepts. Top 6 Safe per Circle + 2 Oracle Saves + 2 Public Saves (3 Eliminated).',
    },
    {
      id: 'ROUND_3', short: 'R3', label: 'Round 3', pool: 30, circlePool: 10, nextPool: 21,
      isScoredRank: true, quotas: { shadow: 6, oracle: 2, public: 1, elim: 3 },
      formula: 'Vocal /100 + 4×(31 − Rank)',
      grimoireNote: 'Survival Show English Covers & Circle Reshuffle (30 → 21). Top 4 Safe per Circle + 2 Oracle Saves + 1 Public Save (3 Eliminated).',
    },
    {
      id: 'ROUND_4', short: 'R4', label: 'Round 4', pool: 21, circlePool: 7, nextPool: 15,
      isScoredRank: true, quotas: { shadow: 6, oracle: 1, public: 1, elim: 2 },
      formula: 'Vocal /100 + 4×(22 − Rank)',
      grimoireNote: 'Roles Trial — Main Vocal, Rap & All-Rounder (21 → 15 Semi-Finalists).',
    },
    {
      id: 'ROUND_5', short: 'R5', label: 'Round 5', pool: 15, circlePool: 15, nextPool: 10,
      isScoredRank: true, quotas: { shadow: 7, oracle: 0, public: 2, elim: 5, global: true },
      formula: 'Vocal /100 + 4×(16 − Rank)',
      grimoireNote: 'Semi-Final — Original Songs crafted by the 3 Circle Oracles (15 → 10 Finalists).',
    },
    {
      id: 'FINAL', short: 'FIN', label: 'Round 6 • Final', pool: 10, circlePool: 10, nextPool: 5,
      isScoredRank: true, quotas: { shadow: 10, oracle: 0, public: 5, elim: 5, global: true },
      formula: 'Vocal /100 + 4×(11 − Rank) + Final Scale',
      grimoireNote: 'Grand Finale — 10 Finalists split across 2 Original Concept Debut Songs. Top 5 Winners join Neitsu, Kaina & Aya to form the 8-member group KÆOS.',
    },
  ];
  const ROUND_MAP = Object.fromEntries(ROUNDS_META.map((r) => [r.id, r]));

  const PROPHECIES = [
    { num: 'PROPHECY I',   title: 'The Grand Reading',     symbol: '✹', url: 'https://www.instagram.com/reel/DfMfxGDx4IC/?utm_source=ig_web_copy_link&obrf=NTc4MTIwNjQ2YQ==' },
    { num: 'PROPHECY II',  title: 'The Three Survivors',   symbol: '☾', url: 'https://www.instagram.com/reel/DfRuYh2sZMm/?utm_source=ig_web_copy_link&vrfl=NTc4MTIwNjQ2YQ==' },
    { num: 'PROPHECY III', title: 'The Celestial Circles', symbol: '✦', url: 'https://www.instagram.com/reel/DfWtj9jxs2V/?utm_source=ig_web_copy_link&dlrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'PROPHECY IV',  title: 'The Golden Scale',      symbol: '✹', url: 'https://www.instagram.com/reel/DfcIbbRM9Cy/?utm_source=ig_web_copy_link&cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'PROPHECY V',   title: 'The Eye of Judgment',   symbol: '☾', url: 'https://www.instagram.com/reel/DfhSDy5s2ZQ/?utm_source=ig_web_copy_link&dlrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'PROPHECY VI',  title: 'The 48th Card',         symbol: '✦', url: 'https://www.instagram.com/reel/DfmdzlhxsFP/?utm_source=ig_web_copy_link&cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
    { num: 'PROPHECY VII', title: 'We Are Destiny',        symbol: '☉', url: 'https://www.instagram.com/reel/Dfo5_oBxxeC/?utm_source=ig_web_copy_link&exln=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
  ];

  const CIRCLES = {
    Global: { key: 'Global', glyph: '☉', leftG: '☉', rightG: '☉', label: 'Global', title: 'The Grand Sanctuary', leader: 'The 4 Oracles' },
    Soleil: { key: 'Soleil', glyph: '✹', leftG: '✹', rightG: '✹', label: 'Sun',    title: 'Circle of the Sun',   leader: 'Neitsu' },
    Lune:   { key: 'Lune',   glyph: '☾', leftG: '☽', rightG: '☾', label: 'Moon',   title: 'Circle of the Moon',  leader: 'Kaina' },
    Etoile: { key: 'Etoile', glyph: '✦', leftG: '✦', rightG: '✦', label: 'Star',   title: 'Circle of the Star',  leader: 'Aya' },
  };

  // Manifeste exact sensible à la casse (zéro 404 sur GitHub Pages Linux)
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

  // Équipes & chansons officielles du Round 2 (Concept Round) en fallback avant publication des Reels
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

  // Charge directement depuis ./candidat/ et ./nomination/ (structure exacte GitHub Pages !)
  function getPortraitUrl(candId, isNominee = false) {
    const entry = ASSET_MANIFEST[candId];
    const folder = isNominee ? 'nomination' : 'candidat';
    if (entry) return `${CONFIG.ASSET_BASE}/${folder}/${isNominee ? entry.nom : entry.main}`;
    const title = candId ? candId.charAt(0).toUpperCase() + candId.slice(1) : '';
    return `${CONFIG.ASSET_BASE}/${folder}/${title}${isNominee ? '-nominee' : ''}.png`;
  }

  // Fallback intelligent multi-niveaux (variantes de casse + fallback ../CONTESTANTS/ uniquement si preview locale dans /site/)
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
      if (window.location.pathname.includes('/site/')) bases.push('../CONTESTANTS');

      bases.forEach((b) => {
        if (isNom) {
          if (entry?.nom) add(`${b}/nomination/${entry.nom}`);
          add(`${b}/nomination/${low}-nominee.png`);
          add(`${b}/nomination/${cap}-nominee.png`);
          add(`${b}/nomination/${up}-nominee.png`);
          if (entry?.main) add(`${b}/candidat/${entry.main}`);
          add(`${b}/candidat/${low}.png`);
          add(`${b}/candidat/${cap}.png`);
        } else {
          if (entry?.main) add(`${b}/candidat/${entry.main}`);
          add(`${b}/candidat/${low}.png`);
          add(`${b}/candidat/${cap}.png`);
          add(`${b}/candidat/${up}.png`);
          add(`${b}/candidat/${low}.jpg`);
        }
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
      img.style.display = 'none';
    }
  };

  window.__kaeosLeaderFallback = function (img) {
    if (!img || img.dataset.lfbDone === '1') return;
    const step = Number(img.dataset.lfbStep || '0');
    const lid = String(img.dataset.leader || '').toLowerCase();
    const cap = lid ? lid.charAt(0).toUpperCase() + lid.slice(1) : '';
    const tries = [
      `./candidat/${lid}.png`,
      `./candidat/${cap}.png`,
      `./${cap}.png`,
      ...(window.location.pathname.includes('/site/') ? [`../CONTESTANTS/candidat/${cap}.png`, `../${lid}.png`] : []),
    ];
    if (step < tries.length) {
      img.dataset.lfbStep = String(step + 1);
      img.src = tries[step];
    } else {
      img.dataset.lfbDone = '1';
      const wrap = img.closest('.tarot-hero-media');
      if (wrap) wrap.classList.add('is-fallback');
    }
  };

  function showToast(msg) {
    const el = document.getElementById('site-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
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
    stagesRound: 'ROUND_2',
    webFocus: 'auto',
    votesRound: 'ROUND_1',
    liveConfig: {
      active_round: 'ROUND_2',
      record_label: 'ROUND 2 SUBMISSION DEADLINE',
      record_deadline: '',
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

  async function syncAllSheets(isBg = false) {
    const [cfgRows, votesRows, ...roundMatrices] = await Promise.all([
      fetchSheetCsv(CONFIG.GIDS.CONFIG, CONFIG.TAB_NAMES.CONFIG),
      fetchSheetCsv(CONFIG.GIDS.VOTES_LIVE, CONFIG.TAB_NAMES.VOTES_LIVE),
      ...ROUNDS_META.map((rm) => fetchSheetCsv(CONFIG.GIDS[rm.id], CONFIG.TAB_NAMES[rm.id])),
    ]);

    const anyRoundLoaded = roundMatrices.some((m) => m.length >= 2);
    if (!anyRoundLoaded) {
      if (!Object.keys(state.contestants).length) ingestOfflineSeed();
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

    // Ne coupe pas la saisie si l'utilisateur tape dans la barre de recherche lors d'un refresh de fond
    if (isBg && document.activeElement && document.activeElement.id === 'searchContestant') return;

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
        let maxVocal = -1;
        all.forEach((o) => {
          const v = o.rounds[rId]?.vocal;
          if (v !== null && v !== undefined && v > maxVocal) maxVocal = v;
        });
        if (maxVocal > 0 && rec.vocal !== null && rec.vocal === maxVocal) {
          honors.push({ icon: '★', label: `Best Vocal ${rec.vocal} (${rm.short})` });
        }

        Object.keys(judgeNames).forEach((jk) => {
          if (rec.judges?.[jk] === 1) {
            honors.push({ icon: '✦', label: `${judgeNames[jk]}'s #1 (${rm.short})` });
          }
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
    if (!s) return null;
    let y, mo, d, h = '23', mi = '59', sec = '00';
    let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[\sT](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      [, y, mo, d, h = '23', mi = '59', sec = '00'] = m;
    } else {
      m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})(?:[\sT](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
      if (!m) return null;
      [, d, mo, y, h = '23', mi = '59', sec = '00'] = m;
    }
    const pad2 = (x) => String(x).padStart(2, '0');
    const month = parseInt(mo, 10);
    const offset = (month >= 4 && month <= 10) ? '+02:00' : '+01:00';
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
      const hasWinners = getWinnersList().length > 0;
      const lbl = hallNav.querySelector('.nav-lbl');
      if (lbl) lbl.textContent = hasWinners ? 'KÆOS' : 'Lineup';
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
    window.scrollTo(0, 0);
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

  // ==========================================================================
  // VUE 1 : INITIATES — VRAIES CARTES TAROT GRAVÉES
  // ==========================================================================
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
      if (state.statusFilter === 'eliminated') return st === 'eliminated' || st === 'did_not_record';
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
          <p class="page-sub">Active Cycle : <strong>${escHtml(ROUND_MAP[activeRound]?.label || activeRound)}</strong> • ${state.activeCircle === 'Global' ? 'Global Ranking' : `${CIRCLES[state.activeCircle].title} Ranking`}</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <a class="btn btn-gold" href="#hall">♛ ${getWinnersList().length > 0 ? 'Official Debut Lineup' : 'Provisional Top 5'}</a>
          <span class="status-pill">${alive.length} / ${all.length} Active</span>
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
        <button class="kpi-card ${state.activeCircle === 'Global' ? 'active-kpi' : ''}" data-kpi-circle="Global" type="button"><div class="kpi-label">☉ ACTIVE</div><div class="kpi-val">${alive.length}<small style="font-size:0.65em;color:var(--muted);">/${all.length}</small></div></button>
        <button class="kpi-card ${state.activeCircle === 'Soleil' ? 'active-kpi' : ''}" data-kpi-circle="Soleil" type="button"><div class="kpi-label">✹ SUN</div><div class="kpi-val">${cntByCircle('Soleil')}</div></button>
        <button class="kpi-card ${state.activeCircle === 'Lune' ? 'active-kpi' : ''}" data-kpi-circle="Lune" type="button"><div class="kpi-label">☾ MOON</div><div class="kpi-val">${cntByCircle('Lune')}</div></button>
        <button class="kpi-card ${state.activeCircle === 'Etoile' ? 'active-kpi' : ''}" data-kpi-circle="Etoile" type="button"><div class="kpi-label">✦ STAR</div><div class="kpi-val">${cntByCircle('Etoile')}</div></button>
        <div class="kpi-card is-static"><div class="kpi-label">CONSUMED</div><div class="kpi-val" style="color:var(--ash-light);">${consumed}</div></div>
      </div>

      <div class="filters-bar">
        <input type="text" class="input" id="searchContestant" placeholder="Search initiate..." value="${escHtml(state.search)}" />
        <select class="select" id="statusFilter">
          <option value="all" ${state.statusFilter === 'all' ? 'selected' : ''}>All Destinies</option>
          <option value="safe" ${state.statusFilter === 'safe' ? 'selected' : ''}>Upright • Safe</option>
          <option value="shadow" ${state.statusFilter === 'shadow' ? 'selected' : ''}>Shadow Zone</option>
          <option value="saved_oracle" ${state.statusFilter === 'saved_oracle' ? 'selected' : ''}>Oracle's Grace</option>
          ${showHaurasOption ? `<option value="saved_hauras" ${state.statusFilter === 'saved_hauras' ? 'selected' : ''}>☉ Saved by Hauras</option>` : ''}
          <option value="saved_public" ${state.statusFilter === 'saved_public' ? 'selected' : ''}>Scale's Grace</option>
          <option value="eliminated" ${state.statusFilter === 'eliminated' ? 'selected' : ''}>Consumed / DNR</option>
        </select>
      </div>

      <div class="contestants-grid">
        ${list.length ? list.map((c) => {
          const ck = getCircleForRound(c, activeRound);
          const ct = CIRCLES[ck] || CIRCLES.Soleil;
          const st = getEffectiveStatus(c, activeRound);
          const rk = getScopedRank(c, scoredRound, state.activeCircle) ?? getScopedRank(c, activeRound, state.activeCircle);
          const imgUrl = getPortraitUrl(c.id, st === 'shadow');
          const showBadge = st !== 'safe';
          return `
            <button class="tarot-card status-${st}" data-open-profile="${escHtml(c.id)}" type="button">
              <div class="tc-inner">
                <span class="t-corner tl"></span><span class="t-corner tr"></span>
                <span class="t-corner bl"></span><span class="t-corner br"></span>
                <span class="tc-top-icon">${ct.glyph}</span>
                <div class="tc-name">${escHtml(c.name.toUpperCase())}</div>
                <div class="tc-img-wrap">
                  ${imgUrl ? `<img class="tc-portrait" src="${escHtml(imgUrl)}" data-cid="${escHtml(c.id)}" data-nom="${st === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(c.name)}" loading="lazy" />` : `<span style="font-size:2.4rem;color:var(--gold);">${ct.glyph}</span>`}
                </div>
                <div class="tc-badge-slot">
                  ${showBadge ? `<span class="status-pill st-${st}">${escHtml(statusLabel(st, true))}</span>` : ''}
                </div>
                <div class="tc-rank">
                  <span>${ct.leftG}</span>
                  <span>${rk ? `ARCANA ${String(rk).padStart(2, '0')}` : 'ARCANA'}</span>
                  <span>${ct.rightG}</span>
                </div>
              </div>
            </button>
          `;
        }).join('') : `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:32px;">No Tarot card matches this filter.</p>`}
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

  // ==========================================================================
  // VUE 2 : PROFIL INITIÉ (HONORS + BOOK OF CYCLES + RITUALS + PENTAGRAM)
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
    const portraitCls = curSt === 'shadow' ? 'is-shadow' : ((curSt === 'eliminated' || curSt === 'did_not_record') ? 'is-elim' : '');
    const instaHref = cand.instagram
      ? safeUrl(cand.instagram.startsWith('http') ? cand.instagram : `https://instagram.com/${cand.instagram.replace(/^@/, '')}`)
      : '';

    main.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <a class="btn" href="#contestants">← Cards</a>
          <a class="btn" href="#profile/${encodeURIComponent(prevCand.id)}">← ${escHtml(prevCand.name)}</a>
          <a class="btn" href="#profile/${encodeURIComponent(nextCand.id)}">${escHtml(nextCand.name)} →</a>
        </div>
        <button class="btn btn-gold" id="shareProfileBtn" type="button">✦ Share Card Link</button>
      </div>

      <div class="panel panel-gold">
        <div class="profile-hero">
          <div class="profile-portrait-card ${portraitCls}">
            ${imgUrl ? `<img src="${escHtml(imgUrl)}" data-cid="${escHtml(cand.id)}" data-nom="${curSt === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(cand.name)}" />` : `<div style="height:220px;display:flex;align-items:center;justify-content:center;font-size:3rem;color:var(--gold);">${ct.glyph}</div>`}
          </div>
          <div>
            <div style="font-family:var(--font-display);font-size:0.78rem;color:var(--gold);letter-spacing:0.16em;">${ct.glyph} ${escHtml(ct.title.toUpperCase())} — ORACLE ${escHtml(ct.leader.toUpperCase())}</div>
            <h1 class="page-title" style="margin-top:6px;">${escHtml(cand.name.toUpperCase())}</h1>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;justify-content:inherit;">
              <span class="status-pill st-${curSt}">${escHtml(statusLabel(curSt))}</span>
              ${transfers.map((tr) => `<span class="status-pill">⇄ ${escHtml(tr)}</span>`).join('')}
            </div>
            ${honors.length ? `
              <div class="honors-strip">
                ${honors.map((h) => `<span class="honor-badge"><span>${h.icon}</span> ${escHtml(h.label)}</span>`).join('')}
              </div>
            ` : ''}
            <div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:14px;font-size:0.86rem;color:var(--text-soft);justify-content:inherit;">
              ${cand.country ? `<span><strong>Land :</strong> ${escHtml(cand.country)}</span>` : ''}
              ${cand.pronouns ? `<span><strong>Identity :</strong> ${escHtml(cand.pronouns)}</span>` : ''}
              ${cand.instagram ? `<span><strong>Instagram :</strong> ${instaHref ? `<a href="${escHtml(instaHref)}" target="_blank" rel="noopener noreferrer">${escHtml(cand.instagram)}</a>` : escHtml(cand.instagram)}</span>` : ''}
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>✦ Book of Cycles</span></div>
        <div class="table-scroll">
          <table class="kaeos-table is-sticky-1">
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
                    <td><span class="status-pill st-${rec.status}">${escHtml(statusLabel(rec.status, true))}</span></td>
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
                  <div style="font-family:var(--font-display);font-size:0.72rem;color:var(--gold);letter-spacing:0.12em;">✦ ${escHtml(rm.label.toUpperCase())}</div>
                  <div style="display:flex;flex-direction:column;gap:6px;padding-top:2px;">
                    <div style="font-weight:700;font-size:0.94rem;color:var(--gold-bright);line-height:1.35;">${escHtml(rec.perf1 || 'Group Performance')}</div>
                    ${rec.perf1Url ? `<a class="btn btn-gold" style="padding:6px 12px;font-size:0.68rem;" href="${escHtml(rec.perf1Url)}" target="_blank" rel="noopener noreferrer">✦ Observe Ritual 1</a>` : ''}
                  </div>
                  ${hasPerf2 ? `
                    <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;padding-top:8px;border-top:1px solid var(--line);">
                      <div style="font-size:0.66rem;color:var(--gold);letter-spacing:0.1em;text-transform:uppercase;">Ritual 2</div>
                      <div style="font-weight:700;font-size:0.9rem;color:var(--text);line-height:1.35;">${escHtml(rec.perf2 || 'Bonus / Theme Song Performance')}</div>
                      ${rec.perf2Url ? `<a class="btn" style="padding:6px 12px;font-size:0.68rem;" href="${escHtml(rec.perf2Url)}" target="_blank" rel="noopener noreferrer">✦ Observe Ritual 2</a>` : ''}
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
          ${candLastScoredR
            ? `<div class="chart-box"><canvas id="profileRadarCanvas"></canvas></div>`
            : `<div class="sealed-pentagram-box">
                 <div class="sealed-pentagram-glyph">✦</div>
                 <h4 style="font-family:var(--font-display);color:var(--gold-bright);margin-bottom:6px;font-size:0.92rem;">Pentagram Sealed during Pre-Rank</h4>
                 <p style="font-size:0.82rem;color:var(--text-soft);max-width:320px;line-height:1.55;">Pre-Rank auditions are scored on a <strong>/40 scale</strong>. The 5-Point Aura Pentagram awakens once scored in <strong>Round 1+</strong>.</p>
               </div>`
          }
        </div>
        <div class="panel">
          <div class="panel-title"><span>✦ Aura Fluctuation (${isCircleScope ? 'Circle Rank' : 'Global Rank'})</span></div>
          <div class="chart-box"><canvas id="profileLineCanvas"></canvas></div>
        </div>
      </div>
    `;

    main.querySelector('#shareProfileBtn')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(window.location.href); } catch {}
      showToast(`✦ Card link copied for ${cand.name}!`);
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
              y: { reverse: true, min: 1, max: maxAxis, grid: { color: 'rgba(226,185,97,0.12)' }, ticks: { color: '#C8C1B4', stepSize: isCircleScope ? 1 : 4 } },
              x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#E2B961', font: { family: 'Cinzel' } } },
            },
            plugins: { legend: { display: false } },
          },
        }));
      }
    }
  }

  // ==========================================================================
  // VUE 3 : ALIGNMENT (TABLEAU STICKY + WEB OF DESTINY INTERACTIF)
  // ==========================================================================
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

    const visibleRounds = ROUNDS_META.filter((rm) => state.roundsPopulated.includes(rm.id));
    const effectiveFocus = state.webFocus === 'auto' ? (isCircleScope ? 'all' : 'top12') : state.webFocus;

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
        <div style="display:flex;gap:8px;flex-wrap:wrap;width:100%;max-width:420px;">
          <select class="select" id="rankingsRoundSel" style="flex:1;">
            ${visibleRounds.map((rm) => `<option value="${rm.id}" ${rm.id === activeR ? 'selected' : ''}>${escHtml(rm.label)} (/${isCircleScope ? rm.circlePool : rm.pool})</option>`).join('')}
          </select>
          <select class="select" id="rankingsViewSel" style="flex:1;">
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
          <table class="kaeos-table is-sticky-2">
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
                    <td><span class="status-pill st-${st}">${escHtml(statusLabel(st, true))}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-title"><span>✦ The Oracles' Judgment — ${escHtml(ROUND_MAP[activeR]?.label || activeR)}</span></div>
        <div class="quota-grid" style="max-width:none;">
          ${verdictCards.map((g) => `
            <div class="quota-box" style="text-align:left;">
              <div class="quota-lbl">${g.lbl} (${g.list.length})</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
                ${g.list.map((c) => `<a class="status-pill st-${g.k}" href="#profile/${encodeURIComponent(c.id)}">${escHtml(c.name)}</a>`).join('') || `<span style="font-size:0.78rem;color:var(--muted);">None</span>`}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="panel">
        <div class="panel-title">
          <span>✦ Web of Destiny (${isCircleScope ? `${CIRCLES[state.activeCircle].title} Rank` : 'Global Rank'})</span>
          <select class="select" id="webFocusSel" style="padding:5px 10px;font-size:0.8rem;">
            ${!isCircleScope ? `<option value="top12" ${effectiveFocus === 'top12' ? 'selected' : ''}>Top 12 (Readable)</option>` : ''}
            <option value="all" ${effectiveFocus === 'all' ? 'selected' : ''}>Show All (${all.length})</option>
            ${all.map((c) => `<option value="${escHtml(c.id)}" ${effectiveFocus === c.id ? 'selected' : ''}>Focus : ${escHtml(c.name)}</option>`).join('')}
          </select>
        </div>
        <div class="chart-box" style="height:${window.innerWidth <= 768 ? 340 : 410}px;"><canvas id="webDestinyCanvas"></canvas></div>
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
        const isMobile = window.innerWidth <= 768;
        const chartList = effectiveFocus === 'top12' ? all.slice(0, 12) : all;
        const hasSingleFocus = effectiveFocus !== 'all' && effectiveFocus !== 'top12';
        const plotRounds = visibleRounds.filter((rm) => rm.id !== 'PRERANK' || !['neitsu', 'kaina', 'aya', 'hauras'].includes(state.rankingsView));
        const maxRankY = isCircleScope
          ? Math.max(13, ...plotRounds.map((r) => ROUND_MAP[r.id]?.circlePool || 16))
          : (effectiveFocus === 'top12' ? 24 : 48);

        state.charts.push(new Chart(ctx, {
          type: 'line',
          data: {
            labels: plotRounds.map((r) => r.short),
            datasets: chartList.map((c, i) => {
              const isElim = ['eliminated', 'did_not_record'].includes(c.rounds[activeR]?.status);
              const isFocused = !hasSingleFocus || effectiveFocus === c.id;
              const hue = (i * 47) % 360;
              const alpha = hasSingleFocus && !isFocused ? 0.12 : (isElim ? 0.28 : 1);
              const col = `hsla(${hue}, 68%, 64%, ${alpha})`;
              return {
                contestantId: c.id,
                label: c.name,
                data: plotRounds.map((r) => metricVal(c, r.id)),
                borderColor: col,
                backgroundColor: col,
                borderWidth: (hasSingleFocus && isFocused) ? 4 : (!isFocused || isElim ? 1.2 : 2.5),
                borderDash: isElim ? [5, 5] : [],
                pointRadius: (hasSingleFocus && isFocused) ? 6 : (!isFocused || isElim ? 2 : 4),
                tension: 0.24,
                spanGaps: false,
              };
            }),
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            scales: {
              y: {
                reverse: state.rankingsView !== 'total',
                min: state.rankingsView === 'total' ? undefined : 1,
                max: state.rankingsView === 'total' ? undefined : maxRankY,
                grid: { color: 'rgba(226,185,97,0.12)' },
                ticks: { color: '#C8C1B4', stepSize: isCircleScope ? 1 : (maxRankY > 20 ? 4 : 2) },
              },
              x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#E2B961', font: { family: 'Cinzel', weight: '700' } } },
            },
            plugins: {
              legend: {
                display: !isMobile && chartList.length <= 16,
                position: 'bottom',
                labels: { color: '#F4F0E8', font: { size: 11 }, boxWidth: 11, usePointStyle: true },
                onClick: (_e, legendItem, legend) => {
                  const ds = legend.chart.data.datasets[legendItem.datasetIndex];
                  if (ds?.contestantId) {
                    state.webFocus = (effectiveFocus === ds.contestantId) ? 'auto' : ds.contestantId;
                    renderRankingsView(main);
                  }
                },
              },
            },
          },
        }));
      }
    }
  }

  // ==========================================================================
  // VUE 4 : THE SCALE (BALANCE D'OR ANIMÉE + QUOTAS AJUSTÉS DNR + VOTES LIVE)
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
    const maxVotes = Math.max(1, ...rows.map((x) => x.votes));
    rows.sort((a, b) => isVeiled ? a.cand.name.localeCompare(b.cand.name) : (b.votes - a.votes || a.cand.name.localeCompare(b.cand.name)));

    const mult = (state.activeCircle === 'Global' && !rm.quotas?.global) ? 3 : 1;
    const q = rm.quotas || { shadow: 0, oracle: 0, public: 0, elim: 0 };
    const haurasSavedCount = rows.filter((x) => x.status === 'saved_hauras').length;
    const effShadow = rows.length > 0 ? rows.length : Math.max(0, q.shadow * mult - dnrInScope);
    const effElim = Math.max(0, q.elim * mult - dnrInScope);

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">⚖ THE GOLDEN SCALE — ${escHtml(rm.label.toUpperCase())}</h1>
          <p class="page-sub">Public Salvation Verdict • ${state.activeCircle === 'Global' ? 'All 3 Circles' : CIRCLES[state.activeCircle].title}</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;width:100%;max-width:420px;">
          <select class="select" id="votesRoundSel" style="flex:1;">
            ${availRounds.map((id) => `<option value="${id}" ${id === rId ? 'selected' : ''}>${escHtml(ROUND_MAP[id]?.label || id)}</option>`).join('')}
          </select>
          ${votingOpen && formUrl
            ? `<a class="btn btn-gold" style="flex:1;" href="${escHtml(formUrl)}" target="_blank" rel="noopener noreferrer">✦ Tip the Scale</a>`
            : `<button class="btn" style="flex:1;" disabled>${hasFinalizedVerdicts || deadlinePassed ? '✧ Voting Closed' : '✧ Standby'}</button>`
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

      <!-- BALANCE D'OR ANIMÉE + QUOTAS -->
      <div class="scale-showcase">
        <svg class="scale-svg" viewBox="0 0 220 130" aria-hidden="true">
          <line x1="110" y1="20" x2="110" y2="115" stroke="#E2B961" stroke-width="3"/>
          <polygon points="85,115 135,115 125,105 95,105" fill="#E2B961"/>
          <circle cx="110" cy="20" r="6" fill="#FFF5CC"/>
          <g class="scale-beam-group">
            <line x1="35" y1="35" x2="185" y2="35" stroke="#E2B961" stroke-width="3"/>
            <line x1="35" y1="35" x2="20" y2="75" stroke="#E2B961" stroke-width="1.5"/>
            <line x1="35" y1="35" x2="50" y2="75" stroke="#E2B961" stroke-width="1.5"/>
            <path d="M12 75 Q35 90 58 75 Z" fill="rgba(226,185,97,0.32)" stroke="#E2B961" stroke-width="1.5"/>
            <line x1="185" y1="35" x2="170" y2="75" stroke="#E2B961" stroke-width="1.5"/>
            <line x1="185" y1="35" x2="200" y2="75" stroke="#E2B961" stroke-width="1.5"/>
            <path d="M162 75 Q185 90 208 75 Z" fill="rgba(217,56,56,0.36)" stroke="#E2B961" stroke-width="1.5"/>
          </g>
        </svg>

        <div class="quota-grid">
          <div class="quota-box is-shadow-box"><div class="quota-num" style="color:var(--danger-light);">${effShadow}</div><div class="quota-lbl">Shadow Zone</div></div>
          <div class="quota-box"><div class="quota-num">${q.oracle * mult}</div><div class="quota-lbl">Oracle Saves</div></div>
          ${haurasSavedCount > 0 ? `<div class="quota-box" style="border-color:var(--gold);"><div class="quota-num">${haurasSavedCount}</div><div class="quota-lbl">☉ Hauras Saves</div></div>` : ''}
          <div class="quota-box"><div class="quota-num">${q.public * mult}</div><div class="quota-lbl">Public Saves</div></div>
          <div class="quota-box"><div class="quota-num" style="color:var(--danger-light);">${effElim}</div><div class="quota-lbl">${dnrInScope > 0 ? `Consumed (+${dnrInScope} DNR)` : 'Consumed Cards'}</div></div>
        </div>
      </div>

      <div class="panel panel-gold">
        <div class="panel-title"><span>✦ ${isVeiled ? 'Veiled Scale — Live Totals Hidden' : `Live Tally (${totalVotes} Votes Recorded)`}</span></div>
        ${!rows.length
          ? `<p style="color:var(--muted);text-align:center;padding:28px;">No nominees or votes recorded for ${escHtml(rm.label)} yet.</p>`
          : (isVeiled
            ? `<div style="text-align:center;padding:12px 4px;">
                 <p style="font-size:0.84rem;color:var(--text-soft);margin-bottom:14px;">Live vote counts are veiled to preserve suspense until the official reveal. Every vote submitted is counted in real time.</p>
                 <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
                   ${rows.map((r) => `<a class="status-pill st-shadow" style="padding:7px 14px;font-size:0.74rem;" href="#profile/${encodeURIComponent(r.cand.id)}">${CIRCLES[r.circle].glyph} ${escHtml(r.cand.name)}</a>`).join('')}
                 </div>
               </div>`
            : rows.map((r, i) => {
                const absPct = totalVotes > 0 ? ((r.votes / totalVotes) * 100) : 0;
                const relWidth = r.votes > 0 ? Math.max(3, (r.votes / maxVotes) * 100) : 0;
                const isConsumedRow = r.status === 'eliminated' || r.status === 'did_not_record';
                const rowClass = isConsumedRow ? 'is-consumed' : (r.status === 'saved_public' ? 'is-saved-public' : '');
                return `
                  <div class="vote-row ${rowClass}">
                    <strong class="vote-rank-num" style="font-family:var(--font-display);color:var(--gold);">#${i + 1}</strong>
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                        <a class="vote-cand-link" href="#profile/${encodeURIComponent(r.cand.id)}" style="font-family:var(--font-display);font-weight:700;color:var(--gold-bright);">${CIRCLES[r.circle].glyph} ${escHtml(r.cand.name)}</a>
                        <span style="font-size:0.8rem;color:${isConsumedRow ? '#FFB0B0' : 'var(--text-soft)'};"><strong>${r.votes}</strong> votes (${absPct.toFixed(1)}%)</span>
                      </div>
                      <div class="vote-bar-track"><div class="vote-bar-fill" style="width:${Math.min(100, relWidth).toFixed(1)}%;"></div></div>
                    </div>
                    <span class="status-pill st-${r.status}">${escHtml(statusLabel(r.status, true))}</span>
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

  // ==========================================================================
  // VUE 5 : STAGES (PERFORMANCES GROUPÉES PAR CHANSON & CERCLE)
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
        const songTitle = rec.perf1 || 'Group Performance';
        const key = `${rec.circle}__${normalizeKey(songTitle)}`;
        if (!stageMap.has(key)) stageMap.set(key, { circle: rec.circle, title: songTitle, url: rec.perf1Url || '', members: [] });
        const entry = stageMap.get(key);
        if (!entry.url && rec.perf1Url) entry.url = rec.perf1Url;
        entry.members.push({ cand: c, rec });
      }
      if (rec.perf2 || rec.perf2Url) {
        const bTitle = rec.perf2 || 'Theme Song / Bonus Ritual';
        const bKey = `${rec.circle}__${normalizeKey(bTitle)}`;
        if (!bonusMap.has(bKey)) bonusMap.set(bKey, { circle: rec.circle, title: bTitle, url: rec.perf2Url || '', members: [] });
        const bEntry = bonusMap.get(bKey);
        if (!bEntry.url && rec.perf2Url) bEntry.url = rec.perf2Url;
        bEntry.members.push({ cand: c, rec });
      }
    });

    const circleOrder = { Soleil: 1, Lune: 2, Etoile: 3 };
    const stages = Array.from(stageMap.values()).sort((a, b) => (circleOrder[a.circle] || 9) - (circleOrder[b.circle] || 9) || a.title.localeCompare(b.title));
    const bonuses = Array.from(bonusMap.values()).sort((a, b) => (circleOrder[a.circle] || 9) - (circleOrder[b.circle] || 9) || a.title.localeCompare(b.title));

    const renderCard = (st, isBonus = false) => {
      const ct = CIRCLES[st.circle] || CIRCLES.Soleil;
      st.members.sort((a, b) => (a.rec.circleRank ?? 99) - (b.rec.circleRank ?? 99) || a.cand.name.localeCompare(b.cand.name));
      return `
        <div class="stage-card">
          <div class="stage-card-head">
            <div>
              <div style="font-size:0.66rem;color:var(--gold);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:3px;">${isBonus ? '✦ Special Ritual' : `${escHtml(rm.label)} Performance`}</div>
              <div class="stage-song-title">${escHtml(st.title)}</div>
            </div>
            <span class="stage-circle-tag">${ct.glyph} ${ct.label.toUpperCase()}</span>
          </div>
          <div class="stage-members">
            ${st.members.map(({ cand, rec }) => {
              const pUrl = getPortraitUrl(cand.id, rec.status === 'shadow');
              return `
                <a class="stage-member-pill" href="#profile/${encodeURIComponent(cand.id)}">
                  ${pUrl ? `<img src="${escHtml(pUrl)}" data-cid="${escHtml(cand.id)}" data-nom="${rec.status === 'shadow' ? '1' : '0'}" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(cand.name)}" loading="lazy" />` : `<span>${ct.glyph}</span>`}
                  <span>${escHtml(cand.name)}</span>
                </a>
              `;
            }).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;border-top:1px solid var(--line);">
            <span style="font-size:0.74rem;color:var(--muted);">${st.members.length} initiate${st.members.length > 1 ? 's' : ''}</span>
            ${st.url
              ? `<a class="btn btn-gold" style="padding:5px 12px;font-size:0.68rem;" href="${escHtml(st.url)}" target="_blank" rel="noopener noreferrer">✦ Watch Performance</a>`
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
              Each Circle Oracle hand-picked 4 songs by 4 distinct artists across 4 different concepts. 39 Initiates compete for 30 seats (6 Safe + 2 Oracle Saves + 2 Public Saves per Circle).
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
      ` : `<div class="panel"><p style="color:var(--muted);text-align:center;padding:32px;">No performances published for ${escHtml(rm.label)} yet.</p></div>`}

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

  // ==========================================================================
  // VUE 6 : DEBUT LINEUP / HALL OF KÆOS
  // ==========================================================================
  function getOracleBackSvg(circleKey) {
    if (circleKey === 'Lune') {
      return `<svg viewBox="0 0 120 120" class="back-emblem-svg"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/><path d="M 77 27.1 A 38 38 0 1 0 77 92.9 A 33.3 33.3 0 0 1 77 27.1 Z" fill="currentColor"/><polygon points="78,51 80.5,57.5 87,60 80.5,62.5 78,69 75.5,62.5 69,60 75.5,57.5" fill="currentColor"/><polygon points="92,35 93.6,39.4 98,41 93.6,42.6 92,47 90.4,42.6 86,41 90.4,39.4" fill="currentColor"/></svg>`;
    }
    if (circleKey === 'Etoile') {
      return `<svg viewBox="0 0 120 120" class="back-emblem-svg"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/><polygon points="60,12 68.5,49 108,60 68.5,71 60,108 51.5,71 12,60 51.5,49" fill="currentColor"/><polygon points="60,28 66.5,52.5 92,60 66.5,67.5 60,92 53.5,67.5 28,60 53.5,52.5" fill="currentColor" opacity="0.82" transform="rotate(45 60 60)"/><circle cx="60" cy="60" r="12" fill="#141210" stroke="currentColor" stroke-width="2"/></svg>`;
    }
    return `<svg viewBox="0 0 120 120" class="back-emblem-svg"><circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.55"/><g fill="currentColor"><polygon points="60,10 63.5,31 56.5,31"/><polygon points="60,110 63.5,89 56.5,89"/><polygon points="10,60 31,56.5 31,63.5"/><polygon points="110,60 89,56.5 89,63.5"/><polygon points="24,24 41,37 37,41"/><polygon points="96,96 79,83 83,79"/><polygon points="96,24 83,41 79,37"/><polygon points="24,96 37,79 41,83"/></g><circle cx="60" cy="60" r="22" fill="currentColor"/><circle cx="60" cy="60" r="16" fill="#141210"/><polygon points="60,51 62.5,57.5 69,60 62.5,62.5 60,69 57.5,62.5 51,60 57.5,57.5" fill="currentColor"/></svg>`;
  }

  function renderHallView(main) {
    const officialWinners = getWinnersList();
    const isOfficial = officialWinners.length > 0;
    const activeRound = getLatestActiveRound();
    const scoredRound = getLatestScoredRound();
    const scoredMeta = ROUND_MAP[scoredRound] || ROUND_MAP.ROUND_1;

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
      { name: 'NEITSU', circle: 'Soleil', role: 'Oracle of the Sun',  img: './neitsu.png', lid: 'neitsu' },
      { name: 'KAINA',  circle: 'Lune',   role: 'Oracle of the Moon', img: './kaina.png',  lid: 'kaina' },
      { name: 'AYA',    circle: 'Etoile', role: 'Oracle of the Star', img: './aya.png',    lid: 'aya' },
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
        <span class="status-pill">${isOfficial ? '★ Official Final Lineup' : `✦ Provisional • ${escHtml(scoredMeta.label)}`}</span>
      </div>

      ${!isOfficial ? `
        <div class="lineup-banner">
          <div>
            <div style="font-family:var(--font-display);font-size:0.78rem;color:var(--gold-bright);letter-spacing:0.12em;">✦ THE DEBUT ZONE — IF THE FINAL ALTAR OPENED TODAY</div>
            <p style="font-size:0.82rem;color:var(--text-soft);margin-top:4px;max-width:740px;">
              After <strong>6 Rounds</strong>, only <strong>5 Initiates</strong> will rise to join the 3 Founding Oracles. This provisional lineup shifts after every Cycle — nothing is sealed until Round 6.
            </p>
          </div>
          <a class="btn btn-gold" href="#rankings">❖ View Alignment</a>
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
              <a class="hall-card ${rankNum === 1 ? 'is-rank1' : `is-rank${rankNum}`}" href="#profile/${encodeURIComponent(w.cand.id)}">
                <div style="font-family:var(--font-display);font-size:0.74rem;color:var(--gold-bright);margin-bottom:8px;">
                  ${rankNum === 1 ? '★ CENTER • #01' : `${ct.glyph} RANK #0${rankNum}`}
                </div>
                <div class="hall-portrait-wrap">
                  ${imgUrl ? `<img src="${escHtml(imgUrl)}" data-cid="${escHtml(w.cand.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(w.cand.name)}" />` : `<span style="font-size:2rem;color:var(--gold);">${ct.glyph}</span>`}
                </div>
                <div style="font-family:var(--font-display);font-size:0.98rem;font-weight:800;color:var(--gold-bright);letter-spacing:0.08em;">${escHtml(w.cand.name.toUpperCase())}</div>
                <div style="font-size:0.7rem;color:var(--text-soft);margin-top:2px;">${ct.glyph} ${escHtml(ct.title)}</div>
                ${w.rec.totalPower !== null && w.rec.totalPower !== undefined
                  ? `<span class="status-pill" style="margin-top:8px;">${w.rec.totalPower} PTS</span>`
                  : `<span class="status-pill" style="margin-top:8px;">${isOfficial ? '★ Chosen' : 'Debut Zone'}</span>`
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
            <span style="font-size:0.72rem;color:var(--muted);font-family:var(--font-ui);text-transform:none;letter-spacing:0;">Just outside the Top 5 Debut Zone</span>
          </div>
          <div class="cusp-grid">
            ${challengers.map((ch, i) => {
              const rk = i + 6;
              const ct = CIRCLES[ch.rec.circle || ch.cand.circle] || CIRCLES.Soleil;
              const imgUrl = getPortraitUrl(ch.cand.id, false);
              return `
                <a class="cusp-card" href="#profile/${encodeURIComponent(ch.cand.id)}">
                  ${imgUrl ? `<img src="${escHtml(imgUrl)}" data-cid="${escHtml(ch.cand.id)}" data-nom="0" onerror="window.__kaeosImgFallback(this)" alt="${escHtml(ch.cand.name)}" loading="lazy" />` : `<span style="color:var(--gold);font-size:1.2rem;">${ct.glyph}</span>`}
                  <div style="min-width:0;">
                    <div style="font-family:var(--font-display);font-size:0.66rem;color:var(--gold);">#${String(rk).padStart(2, '0')} • ${ct.glyph} ${escHtml(ct.label)}</div>
                    <div style="font-weight:700;font-size:0.86rem;color:var(--gold-bright);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(ch.cand.name)}</div>
                    ${ch.rec.totalPower ? `<div style="font-size:0.68rem;color:var(--muted);">${ch.rec.totalPower} pts</div>` : ''}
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
                <div style="font-family:var(--font-display);font-size:0.7rem;color:var(--gold);margin-bottom:6px;">${ct.glyph} ${escHtml(o.role.toUpperCase())}</div>
                <div class="tarot-hero-media" style="aspect-ratio:3/4;width:100%;max-height:210px;margin:0 auto 8px;">
                  <img class="leader-photo" src="${escHtml(o.img)}" data-leader="${escHtml(o.lid)}" alt="${escHtml(o.name)}" onerror="window.__kaeosLeaderFallback(this)" />
                  <div class="leader-fallback-emblem">${getOracleBackSvg(o.circle)}</div>
                </div>
                <div style="font-family:var(--font-display);font-size:0.94rem;font-weight:800;color:var(--gold-bright);">${escHtml(o.name)}</div>
                <div style="font-size:0.68rem;color:var(--text-soft);">${escHtml(ct.title)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // VUE 7 : GRIMOIRE (6 ROUNDS + LOIS SPÉCIALES + BARÈME + 7 PROPHÉTIES)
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
    const hasFutureCycles = activeIdx < ROUNDS_META.length - 1;

    main.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">☽ THE GRIMOIRE — LAWS OF KÆOS PROJECT</h1>
          <p class="page-sub">KEEP AN EYE ON US • 6 Rounds of Destiny, Special Laws &amp; The Seven Prophecies</p>
        </div>
        <a class="btn btn-gold" href="${CONFIG.INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">✦ Follow @star_kca_academy.svs</a>
      </div>

      <div class="grimoire-intro">
        <span class="grimoire-motto">KÆOS • KEEP AN EYE ON US</span>
        <p style="font-size:0.9rem;line-height:1.68;color:var(--text);">
          Created by <strong>Neitsu</strong>, joined by <strong>Kaina</strong> in Season 1 and <strong>Aya</strong> in Season 2, <strong>KÆOS</strong> rises again. Across <strong>6 Rounds</strong> of Season 3, 48 Initiates compete across 3 Celestial Circles for the <strong>5 final seats</strong> alongside the 3 founding Oracles to form the 8-member group <strong>KÆOS</strong>.
        </p>
      </div>

      <!-- PARCOURS VISUEL DES 6 ROUNDS + PRE-RANK -->
      <div class="panel">
        <div class="panel-title"><span>✦ Season 3 Path — Pre-Rank &amp; 6 Rounds</span></div>
        <div class="journey-stepper">
          ${ROUNDS_META.map((rm, idx) => {
            const cls = idx < activeIdx ? 'is-done' : (idx === activeIdx ? 'is-active' : 'is-sealed');
            const stTxt = idx < activeIdx ? 'Completed' : (idx === activeIdx ? 'Active' : 'Sealed');
            const poolLbl = rm.id === 'FINAL' ? '10 → Top 5' : `${rm.pool} → ${rm.nextPool}`;
            return `
              <div class="journey-step ${cls}">
                <div class="js-tag">${escHtml(rm.short)}</div>
                <div class="js-pool">${escHtml(poolLbl)}</div>
                <div class="js-state">${stTxt}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="table-scroll">
          <table class="kaeos-table is-sticky-1">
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
                  <td><strong style="color:var(--gold-bright);">${rm.nextPool ?? '—'}</strong></td>
                  <td>${escHtml(rm.formula)}</td>
                  <td class="align-left wrap-cell">${escHtml(rm.grimoireNote)}</td>
                </tr>
              `).join('')}
              ${hasFutureCycles ? `
                <tr>
                  <td class="align-left" style="color:var(--gold);"><strong>Rounds ${activeIdx + 1}–6</strong></td>
                  <td style="color:var(--muted);">30 → 5</td>
                  <td style="color:var(--muted);">Top 5</td>
                  <td style="color:var(--muted);">Sealed</td>
                  <td class="align-left wrap-cell" style="font-style:italic;color:var(--text-soft);">✦ Sealed by the Oracles — Upcoming Cycles (Round 3, Round 4, Round 5 Semi-Final &amp; Round 6 Grand Finale) unlock as the Season unfolds...</td>
                </tr>
              ` : ''}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel panel-gold">
        <div class="panel-title"><span>✦ The Four Oracles &amp; Celestial Circles</span></div>
        <div class="oracles-grid">
          <div class="oracle-card">
            <div class="oracle-glyph">✹</div>
            <div class="oracle-name">NEITSU</div>
            <div class="oracle-role">ORACLE OF THE SUN • FOUNDER</div>
            <p class="oracle-desc">Creator of Star KCA Academy and guardian of Circle I (The Sun). Guides the initiates of the solar flame.</p>
          </div>
          <div class="oracle-card">
            <div class="oracle-glyph">☾</div>
            <div class="oracle-name">KAINA</div>
            <div class="oracle-role">ORACLE OF THE MOON • S1 WINNER</div>
            <p class="oracle-desc">Season 1 champion and guardian of Circle II (The Moon). Evaluates poise, nuance and vocal depth.</p>
          </div>
          <div class="oracle-card">
            <div class="oracle-glyph">✦</div>
            <div class="oracle-name">AYA</div>
            <div class="oracle-role">ORACLE OF THE STAR • S2 WINNER</div>
            <p class="oracle-desc">Season 2 champion and guardian of Circle III (The Star). Champions artistry, color and vocal presence.</p>
          </div>
          <div class="oracle-card">
            <div class="oracle-glyph">☉</div>
            <div class="oracle-name">HAURAS</div>
            <div class="oracle-role">THE FOURTH ORACLE • SOVEREIGN JUDGE</div>
            <p class="oracle-desc">Independent fourth judge standing above all three Circles with equal weight in every cycle's evaluation.</p>
          </div>
        </div>
      </div>

      <!-- LOIS SPÉCIALES DU SANCTUAIRE -->
      <div class="panel">
        <div class="panel-title"><span>✦ Special Laws of the Sanctuary</span></div>
        <div class="rules-grid-2">
          <div class="rule-lore-box">
            <h4>✦ The Circle Transfer Benefit</h4>
            <ul>
              <li><strong>Eligibility :</strong> Only direct <strong>Upright Safe</strong> Initiates unlock the right to request a Circle Transfer (<strong>R1 : Top 8</strong> · <strong>R2 : Top 6</strong>). Shadow Zone nominees remain in their Circle.</li>
              <li><strong>Balanced Swaps :</strong> Transfers happen through a matching <strong>1-for-1 Swap</strong> or a <strong>3-Way Rotation</strong> (Sun ➔ Star ➔ Moon ➔ Sun) so every Circle remains balanced.</li>
              <li><strong>Priority &amp; Secrecy :</strong> Processed by highest Circle Rank first. Requests are optional, never guaranteed, and strictly confidential if unmatched.</li>
            </ul>
          </div>
          <div class="rule-lore-box forfeit-box">
            <h4 style="color:var(--danger-light);">✧ No Record &amp; Direct Elimination Law</h4>
            <ul>
              <li><strong>Direct Elimination :</strong> Any Initiate who fails to submit a recording before the deadline (<strong>Did Not Record / Forfeit</strong>) is immediately consumed to ash without entering the Shadow Zone.</li>
              <li><strong>Quota Adjustment :</strong> Each forfeit counts toward the Circle's elimination quota for that cycle (e.g., 1 DNR leaves 2 eliminations in the Shadow Zone).</li>
              <li><strong>No Nomination :</strong> If <strong>3 or more Initiates</strong> in a Circle do not record, the elimination quota is already fulfilled and all recording Initiates advance as Safe.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- BARÈME VOCAL 100 PTS -->
      <div class="panel">
        <div class="panel-title"><span>✦ 100-Point Vocal Rubric (11 Criteria)</span></div>
        <div class="rubric-grid">
          ${rubric.map(([name, pts]) => `<div class="rubric-item"><span>${name}</span><strong>${pts}</strong></div>`).join('')}
          <div class="rubric-item is-bonus"><span>✦ Theme Song Bonus (Round 1)</span><strong>+15 MAX</strong></div>
        </div>
      </div>

      <!-- LES 7 PROPHÉTIES -->
      <div class="panel panel-gold">
        <div class="panel-title"><span>✦ The Seven Prophecies (Instagram Lore)</span></div>
        <div class="prophecies-grid">
          ${PROPHECIES.map((p) => `
            <a class="prophecy-card" href="${escHtml(p.url)}" target="_blank" rel="noopener noreferrer">
              <span class="prophecy-num">${escHtml(p.num)}</span>
              <div class="prophecy-glyph">${p.symbol}</div>
              <div class="prophecy-title">${escHtml(p.title)}</div>
              <span class="prophecy-status">✦ Watch</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ── Particules d'or d'ambiance ────────────────────────────────────────────
  function initAmbientSparks() {
    const cvs = document.getElementById('celestial-sparks');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const resize = () => { cvs.width = window.innerWidth; cvs.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 768 ? 24 : 46;
    const sparks = Array.from({ length: count }, () => ({
      x: Math.random() * cvs.width, y: Math.random() * cvs.height,
      r: 0.9 + Math.random() * 2.0, vy: 0.22 + Math.random() * 0.58, ph: Math.random() * Math.PI * 2,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      sparks.forEach((s) => {
        s.y -= s.vy; s.ph += 0.014;
        if (s.y < -10) { s.y = cvs.height + 10; s.x = Math.random() * cvs.width; }
        ctx.globalAlpha = 0.20 + 0.36 * (0.5 + 0.5 * Math.sin(s.ph));
        ctx.fillStyle = s.r > 2.1 ? '#FFF5CC' : '#E2B961';
        ctx.beginPath();
        ctx.arc(s.x + Math.sin(s.ph) * 14, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // Auto-flip tactile au scroll + 2-tap fluide sur mobile pour les 4 cartes d'accueil
  function initLandingInteractions() {
    const isTouch = window.matchMedia('(hover: none)').matches;
    const cards = Array.from(document.querySelectorAll('[data-enter-circle]'));
    let tapTimer = null;

    if (isTouch && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('flipped');
        });
      }, { threshold: 0.55 });
      cards.forEach((c) => obs.observe(c));
    }

    cards.forEach((btn) => {
      btn.addEventListener('click', () => {
        clearTimeout(tapTimer);
        state.activeCircle = btn.dataset.enterCircle;
        if (isTouch && !btn.classList.contains('flipped')) {
          cards.forEach((c) => { if (c !== btn) c.classList.remove('flipped'); });
          btn.classList.add('flipped');
          tapTimer = setTimeout(() => { window.location.hash = '#contestants'; }, 520);
          return;
        }
        btn.classList.add('flipped');
        tapTimer = setTimeout(() => {
          btn.classList.remove('flipped');
          window.location.hash = '#contestants';
        }, 280);
      });
    });
  }

  setInterval(() => {
    document.querySelectorAll('[data-countdown-ts]').forEach((el) => {
      const ts = Number(el.dataset.countdownTs);
      if (ts) el.textContent = formatCountdown(ts - Date.now());
    });
  }, 1000);

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => { window.location.hash = ''; });

  document.querySelectorAll('.circle-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCircle = btn.dataset.circle;
      state.webFocus = 'auto';
      updateNavUI();
      renderActiveView();
    });
  });

  window.addEventListener('hashchange', syncRouteFromHash);

  initAmbientSparks();
  initLandingInteractions();
  ingestOfflineSeed();
  syncRouteFromHash();
  syncAllSheets(false);
  setInterval(() => syncAllSheets(true), CONFIG.REFRESH_MS);
})();
