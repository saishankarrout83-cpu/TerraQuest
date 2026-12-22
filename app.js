// TerraQuest — Main Application Logic (SPA, Gamification, World Radar, Quests, Idea Vault)

(function () {
  const DATA = window.TQ_DATA;
  const STORAGE_KEY = "terraquest_state_v1";

  const ICONS = {
    layout: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
    globe: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    flag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
    lightbulb: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
    trophy: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    sparkles: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    radio: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    volume: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    mute: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    x: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    flame: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.5 4.2-2.2 6.6-2.2 9.4 0 1.4.9 2.6 2.2 2.6s2.2-1.2 2.2-2.6c0-.8-.2-1.7-.7-2.6 2.3 1.5 3.5 3.7 3.5 6.2 0 3.6-2.7 6.5-6 6.5S5 18.6 5 15c0-4.1 3.3-7.6 7-13Z"/></svg>`,
    clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    bookmark: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
    mapPin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    users: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
    ext: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    rocket: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>`,
    crown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
    bolt: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    layers: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    compass: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    upload: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    shuffle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    cpu: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`
  };

  function icon(name) {
    return ICONS[name] || ICONS.globe;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getCategory(id) {
    return DATA.categories.find((c) => c.id === id) || DATA.categories[0];
  }

  function getUrgency(id) {
    return DATA.urgencies[id] || DATA.urgencies.moderate;
  }

  function getDifficulty(id) {
    return DATA.difficulties[id] || DATA.difficulties.week;
  }

  function formatDuration(ms) {
    if (ms <= 0) return "Overdue";
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (days > 0) return `${days}d ${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatTimeAgo(iso) {
    if (!iso) return "recently";
    const diff = Date.now() - new Date(iso).getTime();
    if (!isFinite(diff) || diff < 0) return "just now";
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${Math.max(1, mins)}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 48) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  }

  function createDefaultState() {
    return {
      theme: "dark",
      muted: false,
      xp: 0,
      streak: 1,
      lastActiveDate: todayKey(),
      activityLog: { [todayKey()]: 1 },
      customProblems: [],
      liveProblems: [],
      bookmarkedIds: ["p-urban-heat-islands"],
      quests: [],
      ideas: [
        {
          id: "idea_seed_1",
          title: "ShadeRoute — Coolest Walk Navigator",
          problemId: "p-urban-heat-islands",
          pitch: "A lightweight web map highlighting tree-shaded footpaths, water fountains & free cooling spots during heat alerts.",
          targetUsers: "Delivery riders, pedestrians, elderly commuters",
          stack: "Vanilla JS / Leaflet / OpenStreetMap shadows",
          status: "spark",
          impact: 5,
          feasibility: 4,
          notes: "Start with 1 neighborhood block prototype using SunCalc azimuth + building footprints.",
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: "idea_seed_2",
          title: "FixOrDrop — E-Waste Repair Router",
          problemId: "p-ewaste-recovery",
          pitch: "Quick decision tree telling owners if a broken gadget is worth repairing, donating for parts, or recycling locally.",
          targetUsers: "Students, households, campus repair clubs",
          stack: "PWA + local JSON guide",
          status: "researching",
          impact: 4,
          feasibility: 5,
          notes: "Great weekend build! Could ship with top 15 common electronics items first.",
          createdAt: new Date(Date.now() - 86400000).toISOString()
        }
      ],
      unlockedBadges: {},
      stats: {
        accepted: 0,
        shipped: 0,
        milestones: 0,
        liveSyncs: 0,
        bossShipped: 0,
        onTimeShipped: 0
      },
      lastSyncAt: null,
      lastSyncMeta: null
    };
  }

  const CYBER_BLOCK_RE = /\b(cyber\w*|cve-\d{4}|vulnerabilit\w*|exploit\w*|ransomware|malware|phishing|botnet|zero[- ]day|ddos|breach\w*|pentest\w*|infosec|appsec|devsecops|cisa|owasp)\b/i;

  function isBlockedProblem(p) {
    if (!p) return false;
    if (String(p.id || "").startsWith("live_kev_")) return true;
    if (p.origin === "curated" || p.origin === "custom") return false;
    const text = `${p.title || ""} ${p.summary || ""} ${(p.tags || []).join(" ")} ${p.sourceName || ""}`;
    return CYBER_BLOCK_RE.test(text);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        ...parsed,
        stats: { ...createDefaultState().stats, ...(parsed.stats || {}) },
        activityLog: parsed.activityLog || {},
        unlockedBadges: parsed.unlockedBadges || {},
        customProblems: Array.isArray(parsed.customProblems) ? parsed.customProblems : [],
        liveProblems: Array.isArray(parsed.liveProblems) ? parsed.liveProblems.filter((p) => !isBlockedProblem(p)) : [],
        bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
        quests: Array.isArray(parsed.quests) ? parsed.quests : [],
        ideas: Array.isArray(parsed.ideas) ? parsed.ideas : []
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  let ui = {
    view: "dashboard",
    questTab: "active",
    vaultTab: "board",
    mapCategory: "all",
    mapRegion: "all",
    radarSearch: "",
    radarCategory: "all",
    radarRegion: "all",
    radarUrgency: "all",
    radarDifficulty: "all",
    radarOrigin: "all",
    radarSort: "urgency",
    syncing: false,
    syncStatus: "idle", // idle | ok | err
    syncMessage: "",
    openDossierId: null
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not save state", e);
    }
  }

  function getAllProblems() {
    return [...state.customProblems, ...state.liveProblems, ...DATA.problems];
  }

  function getProblemById(id) {
    return getAllProblems().find((p) => p.id === id) || null;
  }

  function getLevelInfo(xp = state.xp) {
    let current = DATA.levels[0];
    let next = DATA.levels[1] || null;
    for (let i = 0; i < DATA.levels.length; i++) {
      if (xp >= DATA.levels[i].minXp) {
        current = DATA.levels[i];
        next = DATA.levels[i + 1] || null;
      }
    }
    const span = next ? next.minXp - current.minXp : 1000;
    const progress = next ? Math.min(100, Math.round(((xp - current.minXp) / span) * 100)) : 100;
    return { ...current, next, progress, xpToNext: next ? Math.max(0, next.minXp - xp) : 0 };
  }

  function getDailyProblem() {
    const curated = DATA.problems;
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    return curated[seed % curated.length];
  }

  function bumpActivity(amount = 1) {
    const today = todayKey();
    const prevDate = state.lastActiveDate;
    if (prevDate !== today) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      if (prevDate === todayKey(y)) {
        state.streak = (state.streak || 0) + 1;
      } else {
        state.streak = 1;
      }
      state.lastActiveDate = today;
    }
    state.activityLog[today] = (state.activityLog[today] || 0) + amount;
  }

  function awardXp(points, label) {
    const before = getLevelInfo(state.xp).level;
    state.xp = Math.max(0, state.xp + points);
    bumpActivity(1);
    const after = getLevelInfo(state.xp);
    if (label) toast(`+${points} XP — ${label}`, "success");
    if (after.level > before) {
      toast(`Level Up! Lv.${after.level} ${after.title}`, "info");
      fireConfetti(110);
      window.TQ_AUDIO.ship();
    }
    checkBadges();
    saveState();
    updateChrome();
  }

  function getBadgeMetric(metric) {
    const uniqueCats = new Set(state.quests.map((q) => q.category).filter(Boolean)).size;
    switch (metric) {
      case "ideas": return state.ideas.length;
      case "accepted": return state.stats.accepted;
      case "shipped": return state.stats.shipped;
      case "milestones": return state.stats.milestones;
      case "customProblems": return state.customProblems.length;
      case "streak": return state.streak;
      case "uniqueCategories": return uniqueCats;
      case "liveSyncs": return state.stats.liveSyncs;
      case "bossShipped": return state.stats.bossShipped;
      case "onTimeShipped": return state.stats.onTimeShipped;
      default: return 0;
    }
  }

  function checkBadges() {
    let newlyUnlocked = 0;
    DATA.badges.forEach((b) => {
      if (state.unlockedBadges[b.id]) return;
      if (getBadgeMetric(b.metric) >= b.target) {
        state.unlockedBadges[b.id] = new Date().toISOString();
        newlyUnlocked++;
        toast(`Badge Unlocked: ${b.name}!`, "info");
      }
    });
    if (newlyUnlocked > 0) {
      window.TQ_AUDIO.badge();
      fireConfetti(60);
    }
  }

  function toast(message, kind = "default") {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = `toast ${kind}`;
    el.innerHTML = `<span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s";
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  // Subtle Canvas Confetti Celebration
  let confettiParticles = [];
  let confettiRaf = null;
  function fireConfetti(count = 75) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#f59e0b", "#10b981", "#06b6d4", "#ec4899", "#8b5cf6", "#fbbf24"];
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.2 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 11,
        vy: -4 - Math.random() * 7,
        size: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        life: 90 + Math.random() * 40
      });
    }
    if (!confettiRaf) stepConfetti();
  }

  function stepConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles = confettiParticles.filter((p) => p.life > 0);
    confettiParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.rot += p.vr;
      p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 40));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      ctx.restore();
    });
    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(stepConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiRaf = null;
    }
  }

  // Hydrate static icons in shell
  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      el.innerHTML = icon(name);
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const ico = state.theme === "dark" ? icon("sun") : icon("moon");
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) btn.innerHTML = ico;
    const lbtn = document.getElementById("btn-landing-theme");
    if (lbtn) lbtn.innerHTML = ico;
  }

  function applyAudio() {
    window.TQ_AUDIO.setMuted(state.muted);
    const btn = document.getElementById("btn-audio-toggle");
    if (btn) {
      btn.innerHTML = state.muted ? icon("mute") : icon("volume");
      btn.title = state.muted ? "Unmute sound effects" : "Mute sound effects";
    }
  }

  function updateChrome() {
    const activeQuests = state.quests.filter((q) => q.status === "active");
    const pCount = document.getElementById("nav-problems-count");
    const qCount = document.getElementById("nav-quests-count");
    const iCount = document.getElementById("nav-ideas-count");
    if (pCount) pCount.textContent = getAllProblems().length;
    if (qCount) qCount.textContent = activeQuests.length;
    if (iCount) iCount.textContent = state.ideas.length;

    const lv = getLevelInfo();
    const card = document.getElementById("sidebar-rank-card");
    if (card) {
      card.innerHTML = `
        <div class="rank-mini-top">
          <span class="rank-badge-lv">LV.${lv.level}</span>
          <span class="streak-chip">${icon("flame")} ${state.streak}d</span>
        </div>
        <div class="rank-mini-title">${esc(lv.title)}</div>
        <div class="xp-bar"><div class="xp-bar-fill" style="width:${lv.progress}%"></div></div>
        <div class="rank-mini-meta">
          <span>${state.xp} XP</span>
          <span>${lv.next ? `${lv.xpToNext} to Lv.${lv.next.level}` : "MAX RANK"}</span>
        </div>
      `;
    }

    const syncDot = document.getElementById("sync-dot");
    const syncLabel = document.getElementById("sync-label");
    if (syncDot) {
      syncDot.className = "sync-dot" + (ui.syncing ? " syncing" : ui.syncStatus === "ok" ? " ok" : ui.syncStatus === "err" ? " err" : "");
    }
    if (syncLabel) {
      syncLabel.textContent = ui.syncing ? "Syncing..." : state.liveProblems.length ? `Live (${state.liveProblems.length})` : "Sync Live";
    }

    const titles = {
      dashboard: ["Mission Control", "Spot real problems. Spark sharp ideas. Ship meaningful builds."],
      radar: ["World Radar", "Browse curated briefs, custom logs, and live global signals."],
      quests: ["Challenge Arena", "Turn real-world problems into timed sprints with milestones & XP."],
      vault: ["Idea Vault", "Capture concepts, score Impact vs. Feasibility, and promote winners."],
      progress: ["Rank & Badges", "Track your builder streak, domain mastery, and shipped impact."]
    };
    const [h, sub] = titles[ui.view] || titles.dashboard;
    document.getElementById("page-title").textContent = h;
    document.getElementById("page-subtitle").textContent = sub;

    document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === ui.view);
    });
  }

  function navigate(view) {
    ui.view = view;
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
  }

  // =========================================================================
  // LIVE WORLD SIGNAL SYNC (calls local server.py /api/live)
  // =========================================================================
  // Pure client-side live sync: fetches 6 CORS-friendly public feeds directly from the browser!
  // Zero backend or local server required (works on GitHub Pages, static hosts, and even file://).
  function inferRegionClient(lat, lon) {
    if (lat == null || lon == null || !isFinite(lat) || !isFinite(lon)) return "Global";
    if (lon < -30) return lat >= 14 ? "North America" : "Latin America";
    if (lon < 60) {
      if (lat >= 35) return "Europe";
      if (lat >= 14) return "Middle East & North Africa";
      return "Sub-Saharan Africa";
    }
    if (lon < 95) return lat >= 5 ? "South Asia" : "Oceania";
    return lat < -10 ? "Oceania" : "East & Southeast Asia";
  }

  async function fetchJsonWithTimeout(url, timeoutMs = 9000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const r = await fetch(url, { signal: controller.signal });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function syncDirectFromBrowser() {
    const items = [];
    const sources = {};

    const tasks = [
      ["nasa_eonet", async () => {
        const d = await fetchJsonWithTimeout("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=10");
        return (d.events || []).map((ev) => {
          const last = (ev.geometry || []).slice(-1)[0] || {};
          const coords = last.coordinates;
          const lon = Array.isArray(coords) && typeof coords[0] === "number" ? coords[0] : 0;
          const lat = Array.isArray(coords) && typeof coords[1] === "number" ? coords[1] : 15;
          const catTitle = ((ev.categories || [])[0] || {}).title || "Environmental Event";
          return {
            id: `live_eonet_${String(ev.id || ev.title).replace(/[^a-z0-9]/gi, "").slice(0, 12)}`,
            title: String(ev.title || "").trim(),
            summary: `Active NASA EONET natural event (${catTitle}). Explore how hyperlocal alerts, mapping, or resilience tools could reduce harm for nearby communities.`,
            category: /flood/i.test(catTitle) ? "water" : /storm|volcan/i.test(catTitle) ? "crisis" : "climate",
            region: inferRegionClient(lat, lon),
            locationName: catTitle,
            lat, lon,
            urgency: /storm|flood/i.test(catTitle) ? "critical" : "high",
            difficulty: "weekend",
            xp: /storm|flood/i.test(catTitle) ? 410 : 350,
            affectedScale: "Active live event",
            affectedCount: 300000,
            rootCauses: [`Ongoing ${catTitle.toLowerCase()} tracked via satellite earth observation.`],
            currentGaps: ["Turning satellite detections into fast, localized citizen guidance."],
            projectAngles: [
              { type: "Software", idea: "Offline-ready alert map showing nearest shelters & safe routes." },
              { type: "Data/AI", idea: "Automated impact summary combining satellite pins with local population." }
            ],
            tags: ["nasa-eonet", "live", "climate"],
            sourceName: "NASA EONET",
            sourceUrl: ((ev.sources || [])[0] || {}).url || "https://eonet.gsfc.nasa.gov/",
            origin: "live",
            updatedAt: last.date || new Date().toISOString()
          };
        }).filter((x) => x.title);
      }],
      ["usgs_quakes", async () => {
        const d = await fetchJsonWithTimeout("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson");
        return (d.features || []).slice(0, 6).map((f) => {
          const props = f.properties || {};
          const coords = (f.geometry || {}).coordinates || [];
          const lon = typeof coords[0] === "number" ? coords[0] : 0;
          const lat = typeof coords[1] === "number" ? coords[1] : 10;
          const mag = Number(props.mag || 0).toFixed(1);
          const place = props.place || "Global Seismic Zone";
          return {
            id: `live_usgs_${f.id || Math.round(lat * 100)}`,
            title: `M${mag} Earthquake — ${place}`,
            summary: `Recent seismic event recorded by USGS (${place}). Consider how rapid post-quake check-ins, shelter maps, or offline damage reporting could help.`,
            category: "crisis",
            region: inferRegionClient(lat, lon),
            locationName: place,
            lat, lon,
            urgency: Number(mag) >= 6 ? "critical" : Number(mag) >= 5 ? "high" : "moderate",
            difficulty: "week",
            xp: Number(mag) >= 6 ? 460 : 370,
            affectedScale: `Magnitude ${mag}${props.tsunami ? " · Tsunami watch" : ""}`,
            affectedCount: Number(mag) >= 6 ? 750000 : 200000,
            rootCauses: ["Tectonic activity monitored by the USGS Earthquake Hazards Program."],
            currentGaps: ["Fast, low-bandwidth family safety check-ins and infrastructure status pins."],
            projectAngles: [
              { type: "Software", idea: "One-tap offline 'I am safe' status card shareable via SMS or QR." },
              { type: "Data/AI", idea: "Post-quake triage map grouping crowdsourced road-blockage reports." }
            ],
            tags: ["usgs", "earthquake", "resilience"],
            sourceName: "USGS Earthquakes",
            sourceUrl: props.url || "https://earthquake.usgs.gov/",
            origin: "live",
            updatedAt: props.time ? new Date(props.time).toISOString() : new Date().toISOString()
          };
        });
      }],
      ["bbc_science", async () => {
        const d = await fetchJsonWithTimeout("https://api.rss2json.com/v1/api.json?rss_url=https://feeds.bbci.co.uk/news/science_and_environment/rss.xml");
        return (d.items || []).filter((it) => !CYBER_BLOCK_RE.test(`${it.title || ""} ${it.description || ""}`)).slice(0, 5).map((it, idx) => {
          const desc = String(it.description || "").replace(/<[^>]+>/g, " ").trim().slice(0, 320);
          return {
            id: `live_bbc_${String(it.guid || it.link || it.title).replace(/[^a-z0-9]/gi, "").slice(-12)}`,
            title: String(it.title || "").trim(),
            summary: desc || "Recent global science & environment story from BBC News.",
            category: /water|flood|drought|ocean/i.test(it.title) ? "water" : /health|disease|vaccine/i.test(it.title) ? "health" : "climate",
            region: "Global",
            locationName: "BBC Science",
            lat: 44 + (idx - 2) * 4.5,
            lon: -8 + (idx - 2) * 11,
            urgency: "moderate",
            difficulty: "week",
            xp: 330,
            affectedScale: "Global issue",
            affectedCount: 300000,
            rootCauses: ["Highlighted in current global science & environmental reporting."],
            currentGaps: ["Turning global science news into practical local trackers or explainers."],
            projectAngles: [
              { type: "Software", idea: "Interactive data visualizer or plain-language tracker for this topic." },
              { type: "Community", idea: "Shareable local action checklist connected to this trend." }
            ],
            tags: ["bbc-science", "environment", "live"],
            sourceName: "BBC Science",
            sourceUrl: it.link || "https://www.bbc.com/news/science_and_environment",
            origin: "live",
            updatedAt: it.pubDate ? new Date(it.pubDate).toISOString() : new Date().toISOString()
          };
        });
      }],
      ["devto_eng", async () => {
        const arr = await fetchJsonWithTimeout("https://dev.to/api/articles?tag=webdev&top=7&per_page=14");
        return (arr || []).filter((a) => !CYBER_BLOCK_RE.test(`${a.title || ""} ${a.description || ""}`)).slice(0, 6).map((a, idx) => ({
          id: `live_devto_${a.id}`,
          title: String(a.title || "").trim(),
          summary: String(a.description || "Trending software engineering topic from DEV Community.").slice(0, 320),
          category: "tech",
          region: "Global",
          locationName: "DEV Community",
          lat: 32 + (idx % 3) * 8,
          lon: -105 + idx * 24,
          urgency: "moderate",
          difficulty: "weekend",
          xp: 320,
          affectedScale: `${a.public_reactions_count || 0} reactions · ${a.comments_count || 0} comments`,
          affectedCount: 120000,
          rootCauses: ["Active developer workflow, architecture, or tooling topic trending this week."],
          currentGaps: ["Opportunity to build a focused companion tool, template, or interactive demo."],
          projectAngles: [
            { type: "DevTools", idea: "Create a minimal starter template or CLI utility solving the core friction." },
            { type: "Software", idea: "Ship a clean interactive web app demonstrating a better workflow." }
          ],
          tags: ["devto", "engineering", "webdev"],
          sourceName: "DEV Community",
          sourceUrl: a.url || "https://dev.to/",
          origin: "live",
          updatedAt: a.published_at || new Date().toISOString()
        }));
      }],
      ["hn_tech", async () => {
        const d = await fetchJsonWithTimeout("https://hn.algolia.com/api/v1/search_by_date?tags=ask_hn&hitsPerPage=24");
        return (d.hits || []).filter((h) => !CYBER_BLOCK_RE.test(`${h.title || ""} ${h.story_text || ""}`)).slice(0, 6).map((h, idx) => ({
          id: `live_hn_${h.objectID}`,
          title: String(h.title || "").trim(),
          summary: String(h.story_text || "Live engineering question shared on Hacker News (Ask HN).").replace(/<[^>]+>/g, " ").slice(0, 320),
          category: "tech",
          region: "Global",
          locationName: "Hacker News (Ask HN)",
          lat: 24 + (idx % 4) * 7,
          lon: -40 + idx * 14,
          urgency: "moderate",
          difficulty: "weekend",
          xp: 310,
          affectedScale: `${h.num_comments || 0} comments · ${h.points || 0} pts`,
          affectedCount: 100000,
          rootCauses: ["Community-reported engineering, tooling, or product friction point."],
          currentGaps: ["Opportunity to prototype a clean open-source tool or focused SaaS fix."],
          projectAngles: [
            { type: "Software", idea: "Build a minimal prototype solving the exact friction described." },
            { type: "DevTools", idea: "Ship a CLI or browser extension targeting the top pain point in the thread." }
          ],
          tags: ["hacker-news", "engineering", "idea-mining"],
          sourceName: "Hacker News",
          sourceUrl: `https://news.ycombinator.com/item?id=${h.objectID}`,
          origin: "live",
          updatedAt: h.created_at || new Date().toISOString()
        }));
      }],
      ["github_oss", async () => {
        const d = await fetchJsonWithTimeout("https://api.github.com/search/issues?q=label:%22help+wanted%22+state:open+is:issue&sort=updated&per_page=12");
        return (d.items || []).filter((it) => !CYBER_BLOCK_RE.test(`${it.title || ""} ${it.body || ""}`)).slice(0, 5).map((it, idx) => {
          const repo = String(it.repository_url || "").split("/").slice(-2).join("/") || "Open Source";
          return {
            id: `live_gh_${it.id}`,
            title: `[OSS] ${String(it.title || "").trim().slice(0, 90)}`,
            summary: String(it.body || `Open-source issue asking for contributors in ${repo}.`).replace(/[#*`<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 300),
            category: "tech",
            region: "Global",
            locationName: repo,
            lat: 48 + (idx % 3) * 6,
            lon: -15 + idx * 28,
            urgency: "moderate",
            difficulty: "weekend",
            xp: 340,
            affectedScale: `${it.comments || 0} comments · help wanted`,
            affectedCount: 80000,
            rootCauses: [`Real open-source engineering task awaiting help in ${repo}.`],
            currentGaps: ["A focused PR, repro test, or documentation fix can directly help real users."],
            projectAngles: [
              { type: "Open Source", idea: "Reproduce the issue locally and propose a minimal, well-tested pull request." },
              { type: "DevTools", idea: "Build a tiny helper script or test fixture isolating the bug." }
            ],
            tags: ["open-source", "github", "help-wanted"],
            sourceName: "GitHub Issues",
            sourceUrl: it.html_url || "https://github.com/",
            origin: "live",
            updatedAt: it.updated_at || new Date().toISOString()
          };
        });
      }]
    ];

    const settled = await Promise.allSettled(tasks.map(([, fn]) => fn()));
    settled.forEach((res, idx) => {
      const name = tasks[idx][0];
      if (res.status === "fulfilled") {
        sources[name] = { ok: true, count: res.value.length };
        items.push(...res.value);
      } else {
        sources[name] = { ok: false, count: 0, error: String(res.reason?.message || res.reason) };
      }
    });
    return { fetchedAt: new Date().toISOString(), items, sources, cached: false, mode: "direct" };
  }

  async function syncLiveFeeds(opts = {}) {
    const silent = Boolean(opts.silent);
    if (ui.syncing) return;
    ui.syncing = true;
    if (!silent) ui.syncMessage = "";
    updateChrome();
    try {
      const payload = await syncDirectFromBrowser();
      const incoming = (Array.isArray(payload.items) ? payload.items : []).filter((p) => !isBlockedProblem(p));

      if (incoming.length === 0) {
        ui.syncStatus = "err";
        ui.syncMessage = "Could not fetch live feeds right now (check internet connection). Curated briefs remain active offline!";
        if (!silent) toast("Offline mode: using curated global briefs", "info");
      } else {
        // Replace previous live problems with fresh ones (keep ones referenced by active quests)
        const activeQuestPids = new Set(state.quests.map((q) => q.problemId));
        const keptOld = state.liveProblems.filter((p) => activeQuestPids.has(p.id) && !incoming.some((n) => n.id === p.id));
        state.liveProblems = [...incoming, ...keptOld];
        state.lastSyncAt = payload.fetchedAt || new Date().toISOString();
        state.lastSyncMeta = payload.sources || {};
        state.stats.liveSyncs = (state.stats.liveSyncs || 0) + 1;
        ui.syncStatus = "ok";
        const okCount = Object.values(payload.sources || {}).filter((s) => s.ok).length;
        ui.syncMessage = `Synced ${incoming.length} live problems directly from ${okCount} public feeds (zero backend needed).`;
        if (!silent) {
          awardXp(25, `Synced ${incoming.length} live global signals`);
          window.TQ_AUDIO.check();
        }
      }
    } catch (err) {
      ui.syncStatus = "err";
      ui.syncMessage = `Could not reach live feeds (${err.message}). Curated problems & local workspace continue working offline.`;
      if (!silent) toast("Offline mode: using curated global briefs", "info");
    } finally {
      ui.syncing = false;
      saveState();
      updateChrome();
      if (ui.view === "dashboard" || ui.view === "radar") render();
    }
  }

  // =========================================================================
  // VIEWS
  // =========================================================================
  function render() {
    updateChrome();
    const container = document.getElementById("view-container");
    if (!container) return;
    if (ui.view === "dashboard") renderDashboard(container);
    else if (ui.view === "radar") renderRadar(container);
    else if (ui.view === "quests") renderQuests(container);
    else if (ui.view === "vault") renderVault(container);
    else if (ui.view === "progress") renderProgress(container);
  }

  // ---- 1. Dashboard / Mission Control ----
  function renderDashboard(el) {
    const all = getAllProblems();
    const activeQuests = state.quests.filter((q) => q.status === "active");
    const shippedQuests = state.quests.filter((q) => q.status === "shipped");
    const daily = getDailyProblem();
    const dailyCat = getCategory(daily.category);
    const dailyUrg = getUrgency(daily.urgency);
    const dailyDiff = getDifficulty(daily.difficulty);
    const activeIds = new Set(activeQuests.map((q) => q.problemId));
    const isDailyAccepted = activeIds.has(daily.id);

    const catPills = [
      `<button class="cat-pill ${ui.mapCategory === "all" ? "active" : ""}" data-map-cat="all">All (${all.length})</button>`,
      ...DATA.categories.map((c) => {
        const cnt = all.filter((p) => p.category === c.id).length;
        if (!cnt) return "";
        return `<button class="cat-pill ${ui.mapCategory === c.id ? "active" : ""}" data-map-cat="${c.id}">
          <span class="cat-dot" style="background:${c.color}"></span>${esc(c.name.split(" ")[0])} (${cnt})
        </button>`;
      })
    ].join("");

    const activePreviewHtml = activeQuests.length
      ? activeQuests.slice(0, 3).map((q) => {
          const done = q.milestones.filter((m) => m.done).length;
          const pct = Math.round((done / Math.max(1, q.milestones.length)) * 100);
          return `
            <div class="card" style="padding:13px; background:var(--bg-input); cursor:pointer;" data-goto-quests="1">
              <div class="row-between">
                <span class="badge quest">${q.isBoss ? "BOSS QUEST" : "ACTIVE"}</span>
                <span class="mono muted" style="font-size:11.5px;" data-timer-id="${q.id}">${formatDuration(new Date(q.deadline).getTime() - Date.now())}</span>
              </div>
              <div style="font-weight:700; font-size:13.5px; margin-top:7px;">${esc(q.title)}</div>
              <div class="row-between mt-sm" style="font-size:11px; color:var(--text-dim);">
                <span>${done}/${q.milestones.length} milestones</span>
                <span class="mono">+${q.totalXp} XP</span>
              </div>
              <div class="xp-bar mt-xs"><div class="xp-bar-fill green" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join("")
      : `<div class="empty-state" style="padding:26px 16px;">
          <p>No active sprints right now. Pick a world problem or Boss Quest to start your next challenge!</p>
          <button class="btn btn-primary compact" data-goto-quests-board="1">Browse Challenge Board</button>
        </div>`;

    const recentHighlights = [...all]
      .sort((a, b) => (b.origin === "live" ? 1 : 0) - (a.origin === "live" ? 1 : 0) || new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
      .slice(0, 4)
      .map((p) => {
        const u = getUrgency(p.urgency);
        return `
          <button class="angle-card" style="width:100%; text-align:left; background:var(--bg-input);" data-open-problem="${esc(p.id)}">
            <div>
              <div class="row gap-xs wrap" style="margin-bottom:3px;">
                <span class="cat-dot" style="background:${u.color}"></span>
                <span class="mono" style="font-size:10px; color:${u.color}; font-weight:700;">${u.label.toUpperCase()}</span>
                ${p.origin === "live" ? `<span class="badge live" style="padding:0 5px; font-size:9px;">LIVE</span>` : ""}
              </div>
              <div style="font-weight:600; font-size:12.5px; line-height:1.3;">${esc(p.title)}</div>
              <div class="dim" style="font-size:11px; margin-top:2px;">${esc(p.locationName || p.region)}</div>
            </div>
            <span class="mono" style="font-size:11px; color:var(--accent); flex-shrink:0;">+${p.xp}</span>
          </button>
        `;
      }).join("");

    el.innerHTML = `
      ${ui.syncMessage ? `<div class="notice-bar ${ui.syncStatus === "err" ? "warn" : ""}">
        <span>${esc(ui.syncMessage)}</span>
        <button class="btn btn-ghost compact" id="btn-dismiss-sync-msg">Dismiss</button>
      </div>` : ""}

      <section class="hero-banner">
        <div>
          <div class="hero-eyebrow">
            ${icon("sparkles")}
            <span>Daily Spotlight Challenge</span>
            <span class="mono" id="daily-countdown" style="color:var(--text-muted); font-weight:500;"></span>
          </div>
          <h2 class="hero-title">${esc(daily.title)}</h2>
          <p class="hero-desc">${esc(daily.summary)}</p>
          <div class="hero-meta">
            <span class="badge" style="color:${dailyUrg.color}; border-color:${dailyUrg.color}44;">${dailyUrg.label} Urgency</span>
            <span class="badge">${esc(dailyCat.name)}</span>
            <span class="badge">${esc(dailyDiff.label)}</span>
            <span class="badge">${icon("mapPin")} ${esc(daily.locationName || daily.region)}</span>
            <span class="badge">${icon("users")} ${esc(daily.affectedScale || "Global impact")}</span>
          </div>
        </div>
        <div class="hero-right">
          <div class="hero-xp-box">
            <div class="hero-xp-val">+${Math.round(daily.xp * 1.2)} XP</div>
            <div class="hero-xp-sub">Includes +20% Daily Bonus</div>
          </div>
          <div class="row gap-sm" style="width:100%;">
            <button class="btn btn-ghost" style="flex:1;" data-open-problem="${esc(daily.id)}">Dossier</button>
            <button class="btn ${isDailyAccepted ? "btn-success" : "btn-primary"}" style="flex:1.4;" id="btn-daily-accept">
              ${isDailyAccepted ? `${icon("flag")} View Quest` : `${icon("rocket")} Accept Quest`}
            </button>
          </div>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Tracked Problems</div>
            <div class="kpi-val">${all.length}</div>
            <div class="kpi-hint">${state.liveProblems.length} live · ${state.customProblems.length} custom</div>
          </div>
          <div class="kpi-icon" style="background:var(--info-soft); color:var(--info);">${icon("globe")}</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Active Quests</div>
            <div class="kpi-val">${activeQuests.length}</div>
            <div class="kpi-hint">${shippedQuests.length} shipped total</div>
          </div>
          <div class="kpi-icon" style="background:var(--success-soft); color:var(--success);">${icon("flag")}</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Ideas in Vault</div>
            <div class="kpi-val">${state.ideas.length}</div>
            <div class="kpi-hint">${state.ideas.filter((i) => i.impact >= 4 && i.feasibility >= 4).length} quick-win gems</div>
          </div>
          <div class="kpi-icon" style="background:var(--purple-soft); color:var(--purple);">${icon("lightbulb")}</div>
        </div>
        <div class="kpi-card">
          <div>
            <div class="kpi-label">Builder XP &amp; Streak</div>
            <div class="kpi-val">${state.xp}</div>
            <div class="kpi-hint">${state.streak}-day active streak</div>
          </div>
          <div class="kpi-icon" style="background:var(--accent-soft); color:var(--accent);">${icon("flame")}</div>
        </div>
      </section>

      <section class="dash-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Global Problem Hotspots</h3>
              <p class="card-sub">Click a pulsing pin for the full dossier &amp; project angles, or click a region label to filter.</p>
            </div>
            <div class="row gap-sm">
              ${ui.mapRegion !== "all" ? `<button class="btn btn-ghost compact" id="btn-clear-map-region">Clear: ${esc(ui.mapRegion)} ×</button>` : ""}
              <button class="btn btn-ghost compact" data-goto-radar="1">Open Radar ${icon("arrowRight")}</button>
            </div>
          </div>
          <div class="cat-pills" style="margin-bottom:12px;">${catPills}</div>
          <div id="dashboard-map-slot"></div>
          <div class="map-legend">
            <span class="legend-item"><span class="legend-dot" style="background:#ef4444"></span> Critical</span>
            <span class="legend-item"><span class="legend-dot" style="background:#f97316"></span> High</span>
            <span class="legend-item"><span class="legend-dot" style="background:#eab308"></span> Moderate</span>
            <span class="legend-item"><span class="legend-dot" style="background:#06b6d4"></span> Emerging</span>
            <span class="legend-item"><span class="legend-dot" style="border:1.5px dashed #10b981; background:transparent"></span> Active Quest</span>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Active Sprints</h3>
                <p class="card-sub">Your real-world challenges in motion</p>
              </div>
              <button class="btn btn-ghost compact" data-goto-quests="1">Arena</button>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px;">${activePreviewHtml}</div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Priority Signals</h3>
                <p class="card-sub">Fresh &amp; high-impact briefs to explore</p>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">${recentHighlights}</div>
          </div>
        </div>
      </section>
    `;

    // Render interactive map
    window.TQ_MAP.renderWorldMap(document.getElementById("dashboard-map-slot"), {
      problems: all,
      activeQuestProblemIds: activeIds,
      selectedCategory: ui.mapCategory,
      selectedRegion: ui.mapRegion,
      onPinClick: (p) => openDossier(p.id),
      onRegionClick: (region) => {
        ui.mapRegion = ui.mapRegion === region ? "all" : region;
        renderDashboard(el);
      }
    });

    el.querySelectorAll("[data-map-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.mapCategory = btn.getAttribute("data-map-cat");
        renderDashboard(el);
      });
    });

    const clearReg = el.querySelector("#btn-clear-map-region");
    if (clearReg) clearReg.addEventListener("click", () => { ui.mapRegion = "all"; renderDashboard(el); });

    const dailyBtn = el.querySelector("#btn-daily-accept");
    if (dailyBtn) {
      dailyBtn.addEventListener("click", () => {
        if (isDailyAccepted) {
          ui.questTab = "active";
          navigate("quests");
        } else {
          openAcceptChallengeModal(daily, { isDaily: true, xpBonusMult: 1.2 });
        }
      });
    }

    const dismissMsg = el.querySelector("#btn-dismiss-sync-msg");
    if (dismissMsg) dismissMsg.addEventListener("click", () => { ui.syncMessage = ""; renderDashboard(el); });

    el.querySelectorAll("[data-open-problem]").forEach((b) =>
      b.addEventListener("click", () => openDossier(b.getAttribute("data-open-problem")))
    );
    el.querySelectorAll("[data-goto-radar]").forEach((b) => b.addEventListener("click", () => navigate("radar")));
    el.querySelectorAll("[data-goto-quests]").forEach((b) => b.addEventListener("click", () => { ui.questTab = "active"; navigate("quests"); }));
    el.querySelectorAll("[data-goto-quests-board]").forEach((b) => b.addEventListener("click", () => { ui.questTab = "board"; navigate("quests"); }));

    tickTimers();
  }

  // ---- 2. World Radar ----
  function getFilteredProblems() {
    const q = ui.radarSearch.trim().toLowerCase();
    let list = getAllProblems().filter((p) => {
      if (ui.radarCategory !== "all" && p.category !== ui.radarCategory) return false;
      if (ui.radarRegion !== "all" && p.region !== ui.radarRegion) return false;
      if (ui.radarUrgency !== "all" && p.urgency !== ui.radarUrgency) return false;
      if (ui.radarDifficulty !== "all" && p.difficulty !== ui.radarDifficulty) return false;
      if (ui.radarOrigin === "saved" && !state.bookmarkedIds.includes(p.id)) return false;
      else if (ui.radarOrigin !== "all" && ui.radarOrigin !== "saved" && p.origin !== ui.radarOrigin) return false;
      if (q) {
        const hay = `${p.title} ${p.summary} ${p.locationName} ${p.region} ${(p.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (ui.radarSort === "xp") return (b.xp || 0) - (a.xp || 0);
      if (ui.radarSort === "scale") return (b.affectedCount || 0) - (a.affectedCount || 0);
      if (ui.radarSort === "newest") return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
      return getUrgency(b.urgency).rank - getUrgency(a.urgency).rank || (b.xp || 0) - (a.xp || 0);
    });
    return list;
  }

  function renderRadar(el) {
    const list = getFilteredProblems();
    const activeIds = new Set(state.quests.filter((q) => q.status === "active").map((q) => q.problemId));

    const cardsHtml = list.length
      ? list.map((p) => {
          const cat = getCategory(p.category);
          const urg = getUrgency(p.urgency);
          const diff = getDifficulty(p.difficulty);
          const saved = state.bookmarkedIds.includes(p.id);
          const isQuest = activeIds.has(p.id);

          return `
            <article class="problem-card ${p.origin === "live" ? "is-live" : ""}" data-card-id="${esc(p.id)}">
              <div class="problem-card-top">
                <div class="row gap-xs wrap">
                  <span class="badge" style="color:${urg.color}; border-color:${urg.color}44;">
                    <span class="cat-dot" style="background:${urg.color}"></span>${urg.label}
                  </span>
                  <span class="badge" style="color:${cat.color};">${esc(cat.name)}</span>
                  ${p.origin === "live" ? `<span class="badge live">LIVE</span>` : ""}
                  ${p.origin === "custom" ? `<span class="badge custom">CUSTOM</span>` : ""}
                  ${isQuest ? `<span class="badge quest">QUEST</span>` : ""}
                </div>
                <button class="icon-btn" style="width:30px; height:30px; ${saved ? "color:var(--accent); border-color:var(--accent-border);" : ""}" data-toggle-bookmark="${esc(p.id)}" title="${saved ? "Remove bookmark" : "Bookmark problem"}">
                  ${icon("bookmark")}
                </button>
              </div>
              <h3 class="problem-title">${esc(p.title)}</h3>
              <p class="problem-summary">${esc(p.summary)}</p>
              <div class="problem-meta">
                <span>${icon("mapPin")} ${esc(p.locationName || p.region)}</span>
                ${p.affectedScale ? `<span>${icon("users")} ${esc(p.affectedScale)}</span>` : ""}
                <span>${icon("clock")} ${esc(diff.short)}</span>
              </div>
              <div class="problem-card-foot">
                <span class="badge xp">+${p.xp} XP</span>
                <div class="row gap-xs">
                  <button class="btn btn-ghost compact" data-quick-idea="${esc(p.id)}">+ Idea</button>
                  <button class="btn btn-primary compact" data-open-dossier="${esc(p.id)}">Inspect</button>
                </div>
              </div>
            </article>
          `;
        }).join("")
      : `<div class="empty-state" style="grid-column:1/-1;">
          <h3>No matching problems found</h3>
          <p>Try clearing a filter, syncing live global feeds, or logging a real-world problem you noticed yourself.</p>
          <button class="btn btn-ghost" id="btn-reset-filters">Reset Filters</button>
        </div>`;

    el.innerHTML = `
      ${ui.syncMessage ? `<div class="notice-bar ${ui.syncStatus === "err" ? "warn" : ""}">
        <span>${esc(ui.syncMessage)}</span>
        <span class="mono dim" style="font-size:11px;">${state.lastSyncAt ? `Last sync ${formatTimeAgo(state.lastSyncAt)}` : ""}</span>
      </div>` : ""}

      <div class="filters-bar">
        <div class="search-wrap">
          <span class="search-ico">${icon("search")}</span>
          <input class="input" id="radar-search" type="search" placeholder="Search problems, cities, tags..." value="${esc(ui.radarSearch)}" />
        </div>
        <select class="select" id="radar-cat">
          <option value="all">All Domains</option>
          ${DATA.categories.map((c) => `<option value="${c.id}" ${ui.radarCategory === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
        </select>
        <select class="select" id="radar-reg">
          <option value="all">All Regions</option>
          ${DATA.regions.map((r) => `<option value="${r}" ${ui.radarRegion === r ? "selected" : ""}>${esc(r)}</option>`).join("")}
        </select>
        <select class="select" id="radar-urg">
          <option value="all">Any Urgency</option>
          ${Object.entries(DATA.urgencies).map(([k, v]) => `<option value="${k}" ${ui.radarUrgency === k ? "selected" : ""}>${v.label}</option>`).join("")}
        </select>
        <select class="select" id="radar-origin">
          <option value="all" ${ui.radarOrigin === "all" ? "selected" : ""}>All Sources</option>
          <option value="live" ${ui.radarOrigin === "live" ? "selected" : ""}>Live Feeds (${state.liveProblems.length})</option>
          <option value="curated" ${ui.radarOrigin === "curated" ? "selected" : ""}>Curated (${DATA.problems.length})</option>
          <option value="custom" ${ui.radarOrigin === "custom" ? "selected" : ""}>My Logs (${state.customProblems.length})</option>
          <option value="saved" ${ui.radarOrigin === "saved" ? "selected" : ""}>Bookmarked (${state.bookmarkedIds.length})</option>
        </select>
        <select class="select" id="radar-sort">
          <option value="urgency" ${ui.radarSort === "urgency" ? "selected" : ""}>Sort: Urgency</option>
          <option value="xp" ${ui.radarSort === "xp" ? "selected" : ""}>Sort: XP Reward</option>
          <option value="scale" ${ui.radarSort === "scale" ? "selected" : ""}>Sort: Scale</option>
          <option value="newest" ${ui.radarSort === "newest" ? "selected" : ""}>Sort: Newest</option>
        </select>
      </div>

      <div class="row-between">
        <div class="muted" style="font-size:12.5px;">Showing <strong>${list.length}</strong> real-world problem${list.length === 1 ? "" : "s"}</div>
        <button class="btn btn-spark compact" id="btn-radar-spark">${icon("sparkles")} Spin Idea Spark</button>
      </div>

      <section class="problems-grid">${cardsHtml}</section>
    `;

    const sInput = el.querySelector("#radar-search");
    sInput.addEventListener("input", (e) => {
      ui.radarSearch = e.target.value;
      renderRadar(el);
      const next = el.querySelector("#radar-search");
      if (next) { next.focus(); next.setSelectionRange(ui.radarSearch.length, ui.radarSearch.length); }
    });
    el.querySelector("#radar-cat").addEventListener("change", (e) => { ui.radarCategory = e.target.value; renderRadar(el); });
    el.querySelector("#radar-reg").addEventListener("change", (e) => { ui.radarRegion = e.target.value; renderRadar(el); });
    el.querySelector("#radar-urg").addEventListener("change", (e) => { ui.radarUrgency = e.target.value; renderRadar(el); });
    el.querySelector("#radar-origin").addEventListener("change", (e) => { ui.radarOrigin = e.target.value; renderRadar(el); });
    el.querySelector("#radar-sort").addEventListener("change", (e) => { ui.radarSort = e.target.value; renderRadar(el); });

    const resetBtn = el.querySelector("#btn-reset-filters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        ui.radarSearch = ""; ui.radarCategory = "all"; ui.radarRegion = "all";
        ui.radarUrgency = "all"; ui.radarDifficulty = "all"; ui.radarOrigin = "all";
        renderRadar(el);
      });
    }
    const sparkBtn = el.querySelector("#btn-radar-spark");
    if (sparkBtn) sparkBtn.addEventListener("click", () => openSparkModal());

    el.querySelectorAll("[data-card-id]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        openDossier(card.getAttribute("data-card-id"));
      });
    });
    el.querySelectorAll("[data-open-dossier]").forEach((b) =>
      b.addEventListener("click", () => openDossier(b.getAttribute("data-open-dossier")))
    );
    el.querySelectorAll("[data-toggle-bookmark]").forEach((b) =>
      b.addEventListener("click", () => {
        toggleBookmark(b.getAttribute("data-toggle-bookmark"));
        renderRadar(el);
      })
    );
    el.querySelectorAll("[data-quick-idea]").forEach((b) =>
      b.addEventListener("click", () => openIdeaModal({ problemId: b.getAttribute("data-quick-idea") }))
    );
  }

  function toggleBookmark(id) {
    const idx = state.bookmarkedIds.indexOf(id);
    if (idx >= 0) {
      state.bookmarkedIds.splice(idx, 1);
      toast("Removed from bookmarks");
    } else {
      state.bookmarkedIds.push(id);
      toast("Saved to bookmarks", "info");
      window.TQ_AUDIO.click();
    }
    saveState();
  }

  // ---- 3. Challenge Arena (Quests) ----
  function renderQuests(el) {
    const active = state.quests.filter((q) => q.status === "active");
    const shipped = state.quests.filter((q) => q.status === "shipped");

    let bodyHtml = "";
    if (ui.questTab === "active") {
      bodyHtml = active.length
        ? `<div class="quest-list">${active.map(renderActiveQuestCard).join("")}</div>`
        : `<div class="empty-state">
            <h3>Your Arena is ready for a mission</h3>
            <p>Accept any real-world problem from the World Radar or take on a high-XP Boss Mission to kick off a timed sprint.</p>
            <div class="row gap-sm wrap" style="justify-content:center;">
              <button class="btn btn-primary" data-switch-tab="board">${icon("crown")} View Boss Missions</button>
              <button class="btn btn-ghost" data-goto-radar="1">Explore World Radar</button>
            </div>
          </div>`;
    } else if (ui.questTab === "board") {
      const bossHtml = DATA.bossChallenges.map((boss) => {
        const alreadyActive = active.some((q) => q.bossId === boss.id);
        const cat = getCategory(boss.category);
        const diff = getDifficulty(boss.difficulty);
        return `
          <div class="boss-card">
            <div class="row-between">
              <span class="badge" style="background:var(--danger-soft); color:var(--danger); border-color:rgba(239,68,68,0.35); font-family:var(--font-mono);">${esc(boss.badgeTag)}</span>
              <span class="badge xp">+${boss.xp} XP</span>
            </div>
            <h3 style="margin:0; font-size:16px; line-height:1.3;">${esc(boss.title)}</h3>
            <p class="muted" style="margin:0; font-size:12.5px;">${esc(boss.subtitle)}</p>
            <ul class="boss-objectives">
              ${boss.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}
            </ul>
            <div class="row-between" style="padding-top:10px; border-top:1px solid var(--border);">
              <span class="dim" style="font-size:11.5px;">${esc(cat.name)} · ${esc(diff.sprintLabel)}</span>
              <button class="btn ${alreadyActive ? "btn-success" : "btn-primary"} compact" data-accept-boss="${esc(boss.id)}" ${alreadyActive ? "disabled" : ""}>
                ${alreadyActive ? "In Progress" : `${icon("rocket")} Accept`}
              </button>
            </div>
          </div>
        `;
      }).join("");

      const quickPicks = DATA.problems
        .filter((p) => !active.some((q) => q.problemId === p.id))
        .slice(0, 6)
        .map((p) => `
          <div class="angle-card" style="background:var(--bg-card);">
            <div>
              <div class="row gap-xs wrap" style="margin-bottom:4px;">
                <span class="badge" style="color:${getUrgency(p.urgency).color}">${getUrgency(p.urgency).label}</span>
                <span class="badge">${getDifficulty(p.difficulty).short}</span>
                <span class="badge xp">+${p.xp} XP</span>
              </div>
              <div style="font-weight:700; font-size:13.5px;">${esc(p.title)}</div>
              <div class="dim" style="font-size:11.5px; margin-top:2px;">${esc(p.locationName || p.region)}</div>
            </div>
            <button class="btn btn-primary compact" data-start-problem="${esc(p.id)}">Start</button>
          </div>
        `).join("");

      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">${icon("crown")} Featured Boss Missions</h3>
              <p class="card-sub">Curated multi-objective challenges with elevated XP &amp; Boss Slayer badge credit</p>
            </div>
          </div>
          <div class="boss-grid">${bossHtml}</div>
        </div>
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Ready-to-Sprint Problems</h3>
              <p class="card-sub">Jump straight into a 48h, 7-day, or 30-day build</p>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:12px;">${quickPicks}</div>
        </div>
      `;
    } else {
      bodyHtml = shipped.length
        ? `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:14px;">
            ${shipped.map((q) => `
              <div class="card" style="border-color:rgba(16,185,129,0.38);">
                <div class="row-between">
                  <span class="badge quest">SHIPPED ${q.onTime ? "· ON TIME" : ""}</span>
                  <span class="badge xp">+${q.earnedXp || q.totalXp} XP</span>
                </div>
                <h3 style="margin:10px 0 6px; font-size:15.5px;">${esc(q.title)}</h3>
                <p class="muted" style="margin:0 0 10px; font-size:12.5px;">${esc(q.reflection || "Completed real-world builder sprint!")}</p>
                <div class="row gap-sm wrap">
                  ${q.demoUrl ? `<a class="btn btn-ghost compact" href="${esc(q.demoUrl)}" target="_blank" rel="noopener">Live Demo ${icon("ext")}</a>` : ""}
                  <button class="btn btn-ghost compact" data-view-casestudy="${esc(q.id)}">${icon("copy")} Case Study</button>
                </div>
                <div class="dim mono" style="font-size:10.5px; margin-top:10px;">Shipped ${formatTimeAgo(q.shippedAt)}</div>
              </div>
            `).join("")}
          </div>`
        : `<div class="empty-state">
            <h3>No shipped trophies yet</h3>
            <p>Complete all milestones in an active quest and hit "Ship It!" to claim your trophy and generate a portfolio Case Study.</p>
          </div>`;
    }

    el.innerHTML = `
      <div class="row-between wrap gap-sm">
        <div class="tabs">
          <button class="tab-btn ${ui.questTab === "active" ? "active" : ""}" data-switch-tab="active">Active Quests (${active.length})</button>
          <button class="tab-btn ${ui.questTab === "board" ? "active" : ""}" data-switch-tab="board">Challenge Board</button>
          <button class="tab-btn ${ui.questTab === "trophy" ? "active" : ""}" data-switch-tab="trophy">Trophy Case (${shipped.length})</button>
        </div>
        <button class="btn btn-spark compact" id="btn-quest-spark">${icon("sparkles")} Random Challenge</button>
      </div>
      ${bodyHtml}
    `;

    el.querySelectorAll("[data-switch-tab]").forEach((b) =>
      b.addEventListener("click", () => { ui.questTab = b.getAttribute("data-switch-tab"); renderQuests(el); })
    );
    el.querySelectorAll("[data-goto-radar]").forEach((b) => b.addEventListener("click", () => navigate("radar")));
    const sparkBtn = el.querySelector("#btn-quest-spark");
    if (sparkBtn) sparkBtn.addEventListener("click", () => openSparkModal());

    el.querySelectorAll("[data-accept-boss]").forEach((b) =>
      b.addEventListener("click", () => {
        const boss = DATA.bossChallenges.find((x) => x.id === b.getAttribute("data-accept-boss"));
        if (!boss) return;
        const prob = getProblemById(boss.problemId) || DATA.problems[0];
        openAcceptChallengeModal(prob, { boss });
      })
    );
    el.querySelectorAll("[data-start-problem]").forEach((b) =>
      b.addEventListener("click", () => {
        const prob = getProblemById(b.getAttribute("data-start-problem"));
        if (prob) openAcceptChallengeModal(prob);
      })
    );

    // Active quest interactive bindings
    el.querySelectorAll("[data-toggle-milestone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [qid, mid] = btn.getAttribute("data-toggle-milestone").split("::");
        toggleMilestone(qid, mid);
        renderQuests(el);
      });
    });

    el.querySelectorAll("[data-add-milestone-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const qid = form.getAttribute("data-add-milestone-form");
        const input = form.querySelector("input");
        const text = input.value.trim();
        if (!text) return;
        const quest = state.quests.find((q) => q.id === qid);
        if (!quest) return;
        quest.milestones.push({ id: uid("m"), title: text, detail: "Custom milestone", xp: 30, done: false });
        saveState();
        toast("Added custom milestone", "info");
        renderQuests(el);
      });
    });

    el.querySelectorAll("[data-add-log-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const qid = form.getAttribute("data-add-log-form");
        const input = form.querySelector("input");
        const note = input.value.trim();
        if (!note) return;
        const quest = state.quests.find((q) => q.id === qid);
        if (!quest) return;
        quest.logs = quest.logs || [];
        quest.logs.unshift({ text: note, at: new Date().toISOString() });
        bumpActivity(1);
        saveState();
        toast("Progress note logged", "info");
        renderQuests(el);
      });
    });

    el.querySelectorAll("[data-ship-quest]").forEach((b) =>
      b.addEventListener("click", () => {
        const quest = state.quests.find((q) => q.id === b.getAttribute("data-ship-quest"));
        if (quest) openShipQuestModal(quest);
      })
    );

    el.querySelectorAll("[data-copy-quest-prompt]").forEach((b) =>
      b.addEventListener("click", () => {
        const quest = state.quests.find((q) => q.id === b.getAttribute("data-copy-quest-prompt"));
        if (quest) copyAiPrompt(quest.problemId ? getProblemById(quest.problemId) : null, quest);
      })
    );

    el.querySelectorAll("[data-extend-quest]").forEach((b) =>
      b.addEventListener("click", () => {
        const quest = state.quests.find((q) => q.id === b.getAttribute("data-extend-quest"));
        if (!quest) return;
        quest.deadline = new Date(Math.max(Date.now(), new Date(quest.deadline).getTime()) + 48 * 3600000).toISOString();
        saveState();
        toast("Extended sprint deadline by +48h");
        renderQuests(el);
      })
    );

    el.querySelectorAll("[data-abandon-quest]").forEach((b) =>
      b.addEventListener("click", () => {
        const qid = b.getAttribute("data-abandon-quest");
        state.quests = state.quests.filter((q) => q.id !== qid);
        saveState();
        updateChrome();
        toast("Quest removed from arena");
        renderQuests(el);
      })
    );

    el.querySelectorAll("[data-open-dossier]").forEach((b) =>
      b.addEventListener("click", () => openDossier(b.getAttribute("data-open-dossier")))
    );

    el.querySelectorAll("[data-view-casestudy]").forEach((b) =>
      b.addEventListener("click", () => {
        const quest = state.quests.find((q) => q.id === b.getAttribute("data-view-casestudy"));
        if (quest) openCaseStudyModal(quest);
      })
    );

    tickTimers();
  }

  function renderActiveQuestCard(q) {
    const done = q.milestones.filter((m) => m.done).length;
    const pct = Math.round((done / Math.max(1, q.milestones.length)) * 100);
    const msLeft = new Date(q.deadline).getTime() - Date.now();
    const isUrgent = msLeft < 12 * 3600000;
    const cat = getCategory(q.category);

    return `
      <article class="quest-card ${q.isBoss ? "boss" : ""}">
        <div class="quest-head">
          <div style="flex:1; min-width:220px;">
            <div class="row gap-xs wrap" style="margin-bottom:6px;">
              ${q.isBoss ? `<span class="badge" style="background:var(--danger-soft); color:var(--danger); border-color:rgba(239,68,68,0.35);">BOSS QUEST</span>` : ""}
              ${q.isDaily ? `<span class="badge xp">DAILY +20%</span>` : ""}
              <span class="badge" style="color:${cat.color};">${esc(cat.name)}</span>
              <span class="badge">${esc(q.sprintLabel)}</span>
              <span class="badge xp">+${q.totalXp} XP</span>
            </div>
            <h3 style="margin:0; font-size:18px;">${esc(q.title)}</h3>
            <div class="row gap-sm mt-xs wrap">
              <span class="dim" style="font-size:12px;">${done}/${q.milestones.length} milestones completed (${pct}%)</span>
              ${q.problemId ? `<button class="btn btn-ghost compact" style="padding:3px 9px; font-size:11px;" data-open-dossier="${esc(q.problemId)}">Open Dossier</button>` : ""}
            </div>
          </div>
          <div class="row gap-sm wrap">
            <div class="quest-timer ${isUrgent ? "urgent" : ""}">
              ${icon("clock")}
              <span data-timer-id="${q.id}">${formatDuration(msLeft)}</span>
            </div>
            <button class="btn btn-success" data-ship-quest="${esc(q.id)}">${icon("rocket")} Ship It!</button>
          </div>
        </div>

        <div class="xp-bar lg"><div class="xp-bar-fill green" style="width:${pct}%"></div></div>

        <div class="milestones-list">
          ${q.milestones.map((m) => `
            <div class="milestone-row ${m.done ? "done" : ""}">
              <button class="milestone-check" data-toggle-milestone="${esc(q.id)}::${esc(m.id)}" aria-label="Toggle milestone">
                ${m.done ? icon("check") : ""}
              </button>
              <div class="milestone-body">
                <div class="milestone-title">${esc(m.title)}</div>
                ${m.detail ? `<div class="milestone-detail">${esc(m.detail)}</div>` : ""}
              </div>
              <span class="milestone-xp">+${m.xp} XP</span>
            </div>
          `).join("")}
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <form class="row gap-xs" data-add-milestone-form="${esc(q.id)}">
            <input class="input" style="flex:1;" placeholder="Add custom milestone..." />
            <button class="btn btn-ghost compact" type="submit">+ Add</button>
          </form>
          <form class="row gap-xs" data-add-log-form="${esc(q.id)}">
            <input class="input" style="flex:1;" placeholder="Log build progress or link..." />
            <button class="btn btn-ghost compact" type="submit">Log Note</button>
          </form>
        </div>

        ${(q.logs || []).length ? `
          <div class="quest-log-list">
            ${q.logs.slice(0, 5).map((l) => `
              <div class="quest-log-item">
                <span>${esc(l.text)}</span>
                <span class="quest-log-time">${formatTimeAgo(l.at)}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}

        <div class="row-between" style="padding-top:10px; border-top:1px solid var(--border); flex-wrap:wrap; gap:8px;">
          <div class="row gap-sm wrap">
            <button class="btn btn-spark compact" data-copy-quest-prompt="${esc(q.id)}">${icon("copy")} Copy AI Solve Prompt</button>
            <button class="btn btn-ghost compact" data-extend-quest="${esc(q.id)}">+48h Extend</button>
          </div>
          <button class="btn btn-danger compact" data-abandon-quest="${esc(q.id)}">${icon("trash")} Abandon Quest</button>
        </div>
      </article>
    `;
  }

  function toggleMilestone(qid, mid) {
    const quest = state.quests.find((q) => q.id === qid);
    if (!quest) return;
    const ms = quest.milestones.find((m) => m.id === mid);
    if (!ms) return;
    ms.done = !ms.done;
    if (ms.done) {
      state.stats.milestones = (state.stats.milestones || 0) + 1;
      window.TQ_AUDIO.check();
      awardXp(ms.xp, `Milestone: ${ms.title}`);
    } else {
      state.xp = Math.max(0, state.xp - ms.xp);
      state.stats.milestones = Math.max(0, (state.stats.milestones || 0) - 1);
      saveState();
      updateChrome();
    }
  }

  // ---- 4. Idea Vault ----
  const STAGES = [
    { id: "spark", label: "Spark", color: "#f59e0b" },
    { id: "researching", label: "Researching", color: "#06b6d4" },
    { id: "prototyping", label: "Prototyping", color: "#8b5cf6" },
    { id: "shipped", label: "Shipped", color: "#10b981" }
  ];

  function renderVault(el) {
    let bodyHtml = "";
    if (ui.vaultTab === "board") {
      bodyHtml = `<div class="kanban-grid">
        ${STAGES.map((st, sIdx) => {
          const items = state.ideas.filter((i) => i.status === st.id);
          return `
            <div class="kanban-col">
              <div class="kanban-head">
                <span class="kanban-title"><span class="cat-dot" style="background:${st.color}"></span>${st.label}</span>
                <span class="nav-pill">${items.length}</span>
              </div>
              ${items.length
                ? items.map((idea) => {
                    const prob = idea.problemId ? getProblemById(idea.problemId) : null;
                    return `
                      <div class="idea-card">
                        <div class="row-between" style="align-items:flex-start;">
                          <h4 class="idea-title">${esc(idea.title)}</h4>
                          <div class="row gap-xs">
                            <button class="icon-btn" style="width:26px; height:26px;" data-edit-idea="${esc(idea.id)}" title="Edit">${icon("edit")}</button>
                            <button class="icon-btn" style="width:26px; height:26px;" data-del-idea="${esc(idea.id)}" title="Delete">${icon("trash")}</button>
                          </div>
                        </div>
                        <p class="idea-pitch">${esc(idea.pitch)}</p>
                        ${prob ? `<button class="badge" style="width:fit-content; max-width:100%; overflow:hidden; text-overflow:ellipsis;" data-open-dossier="${esc(prob.id)}">${icon("globe")} ${esc(prob.title.slice(0, 28))}…</button>` : ""}
                        <div class="score-row">
                          <span>Impact: <strong>${idea.impact || 3}/5</strong></span>
                          <span>Feas.: <strong>${idea.feasibility || 3}/5</strong></span>
                        </div>
                        <div class="row-between" style="padding-top:8px; border-top:1px solid var(--border);">
                          <div class="row gap-xs">
                            ${sIdx > 0 ? `<button class="icon-btn" style="width:26px; height:26px;" data-move-idea="${esc(idea.id)}::${STAGES[sIdx - 1].id}" title="Move back">${icon("arrowLeft")}</button>` : ""}
                            ${sIdx < STAGES.length - 1 ? `<button class="icon-btn" style="width:26px; height:26px;" data-move-idea="${esc(idea.id)}::${STAGES[sIdx + 1].id}" title="Advance stage">${icon("arrowRight")}</button>` : ""}
                          </div>
                          ${idea.status !== "shipped" ? `<button class="btn btn-primary compact" style="padding:4px 9px; font-size:11px;" data-launch-idea="${esc(idea.id)}">Launch Quest</button>` : `<span class="badge quest">Done</span>`}
                        </div>
                      </div>
                    `;
                  }).join("")
                : `<div class="dim" style="font-size:12px; text-align:center; padding:18px 8px;">No ideas in ${st.label}</div>`}
            </div>
          `;
        }).join("")}
      </div>`;
    } else {
      // Impact vs Feasibility Quadrant Matrix
      const dots = state.ideas.map((idea, idx) => {
        const x = 12 + ((Number(idea.feasibility || 3) - 1) / 4) * 76 + ((idx % 3) - 1) * 2.5;
        const y = 12 + ((Number(idea.impact || 3) - 1) / 4) * 76 + ((idx % 2) ? 2 : -2);
        return `<button class="matrix-dot" style="left:${x}%; bottom:${y}%;" data-edit-idea="${esc(idea.id)}" title="${esc(idea.title)} (Impact ${idea.impact}/5, Feasibility ${idea.feasibility}/5)">${esc(idea.title)}</button>`;
      }).join("");

      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Impact vs. Feasibility Matrix</h3>
              <p class="card-sub">Spot your highest-leverage "Quick Wins" in the top-right quadrant. Click any pill to edit.</p>
            </div>
          </div>
          <div class="matrix-wrap">
            <div class="matrix-grid">
              <div class="matrix-quad">Big Bets (High Impact · Harder)</div>
              <div class="matrix-quad win">Quick Wins (Build Next!)</div>
              <div class="matrix-quad" style="display:flex; align-items:flex-end;">Low Priority</div>
              <div class="matrix-quad" style="display:flex; align-items:flex-end; justify-content:flex-end;">Fill-In / Practice</div>
            </div>
            ${dots}
          </div>
          <div class="row-between mt-sm dim mono" style="font-size:11px;">
            <span>← Harder to Build</span>
            <span>Feasibility →</span>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <div class="row-between wrap gap-sm">
        <div class="tabs">
          <button class="tab-btn ${ui.vaultTab === "board" ? "active" : ""}" data-vault-tab="board">Pipeline Board</button>
          <button class="tab-btn ${ui.vaultTab === "matrix" ? "active" : ""}" data-vault-tab="matrix">Impact Matrix</button>
        </div>
        <div class="row gap-sm">
          <button class="btn btn-spark compact" id="btn-vault-spark">${icon("sparkles")} Idea Spark</button>
          <button class="btn btn-primary compact" id="btn-new-idea">${icon("plus")} New Idea</button>
        </div>
      </div>
      ${bodyHtml}
    `;

    el.querySelectorAll("[data-vault-tab]").forEach((b) =>
      b.addEventListener("click", () => { ui.vaultTab = b.getAttribute("data-vault-tab"); renderVault(el); })
    );
    el.querySelector("#btn-vault-spark").addEventListener("click", () => openSparkModal());
    el.querySelector("#btn-new-idea").addEventListener("click", () => openIdeaModal());

    el.querySelectorAll("[data-edit-idea]").forEach((b) =>
      b.addEventListener("click", () => {
        const idea = state.ideas.find((i) => i.id === b.getAttribute("data-edit-idea"));
        if (idea) openIdeaModal(idea);
      })
    );
    el.querySelectorAll("[data-del-idea]").forEach((b) =>
      b.addEventListener("click", () => {
        state.ideas = state.ideas.filter((i) => i.id !== b.getAttribute("data-del-idea"));
        saveState();
        updateChrome();
        toast("Idea deleted");
        renderVault(el);
      })
    );
    el.querySelectorAll("[data-move-idea]").forEach((b) =>
      b.addEventListener("click", () => {
        const [iid, stage] = b.getAttribute("data-move-idea").split("::");
        const idea = state.ideas.find((i) => i.id === iid);
        if (!idea) return;
        idea.status = stage;
        window.TQ_AUDIO.click();
        if (stage === "shipped") awardXp(100, `Marked "${idea.title}" shipped!`);
        else { bumpActivity(1); saveState(); }
        renderVault(el);
      })
    );
    el.querySelectorAll("[data-launch-idea]").forEach((b) =>
      b.addEventListener("click", () => {
        const idea = state.ideas.find((i) => i.id === b.getAttribute("data-launch-idea"));
        if (!idea) return;
        const prob = (idea.problemId && getProblemById(idea.problemId)) || {
          id: null,
          title: idea.title,
          category: "digital",
          urgency: "high",
          difficulty: "week",
          xp: 350,
          region: "Global",
          summary: idea.pitch
        };
        openAcceptChallengeModal(prob, { customTitle: idea.title });
      })
    );
    el.querySelectorAll("[data-open-dossier]").forEach((b) =>
      b.addEventListener("click", () => openDossier(b.getAttribute("data-open-dossier")))
    );
  }

  // ---- 5. Progress / Badges ----
  function renderProgress(el) {
    const lv = getLevelInfo();
    const unlockedCount = Object.keys(state.unlockedBadges).length;

    // 30-day heatmap
    const cells = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = todayKey(d);
      const val = state.activityLog[key] || 0;
      const cls = val >= 6 ? "l4" : val >= 4 ? "l3" : val >= 2 ? "l2" : val >= 1 ? "l1" : "";
      cells.push(`<div class="hm-cell ${cls}" title="${key}: ${val} action${val === 1 ? "" : "s"}"></div>`);
    }

    // Category mastery counts
    const allProblems = getAllProblems();
    const masteryRows = DATA.categories.map((c) => {
      const touched =
        state.quests.filter((q) => q.category === c.id).length * 2 +
        state.ideas.filter((i) => (getProblemById(i.problemId) || {}).category === c.id).length +
        state.customProblems.filter((p) => p.category === c.id).length;
      const maxRef = Math.max(4, allProblems.filter((p) => p.category === c.id).length);
      const pct = Math.min(100, Math.round((touched / maxRef) * 100));
      return `
        <div class="domain-bar-row">
          <div class="row gap-xs"><span class="cat-dot" style="background:${c.color}"></span><span>${esc(c.name)}</span></div>
          <div class="xp-bar"><div class="xp-bar-fill" style="width:${pct}%; background:${c.color};"></div></div>
          <span class="mono dim" style="text-align:right;">${pct}%</span>
        </div>
      `;
    }).join("");

    const badgesHtml = DATA.badges.map((b) => {
      const unlockedAt = state.unlockedBadges[b.id];
      const cur = getBadgeMetric(b.metric);
      const pct = Math.min(100, Math.round((cur / b.target) * 100));
      return `
        <div class="badge-card ${unlockedAt ? "unlocked" : ""}">
          <div class="row-between">
            <div class="badge-icon-box">${icon(b.icon)}</div>
            <span class="mono" style="font-size:11px; color:${unlockedAt ? "var(--success)" : "var(--text-dim)"};">
              ${unlockedAt ? "UNLOCKED" : `${Math.min(cur, b.target)}/${b.target}`}
            </span>
          </div>
          <div style="font-weight:700; font-size:14px;">${esc(b.name)}</div>
          <div class="muted" style="font-size:12px; flex:1;">${esc(b.desc)}</div>
          <div class="xp-bar"><div class="xp-bar-fill ${unlockedAt ? "green" : ""}" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    el.innerHTML = `
      <div class="card" style="background:radial-gradient(circle at 90% 10%, rgba(245,158,11,0.16), transparent 45%), var(--bg-card); border-color:var(--accent-border);">
        <div class="row-between wrap gap-md">
          <div>
            <span class="rank-badge-lv">LEVEL ${lv.level}</span>
            <h2 style="margin:8px 0 4px; font-size:26px;">${esc(lv.title)}</h2>
            <p class="muted" style="margin:0;">${state.xp} Total XP · ${state.streak}-day streak · ${unlockedCount}/${DATA.badges.length} Badges Unlocked</p>
          </div>
          <div class="row gap-sm wrap">
            <button class="btn btn-ghost compact" id="btn-export-json">${icon("download")} Export Backup</button>
            <label class="btn btn-ghost compact" style="cursor:pointer;">
              ${icon("upload")} Import Backup
              <input type="file" accept="application/json" id="input-import-json" hidden />
            </label>
            <button class="btn btn-danger compact" id="btn-reset-data">Reset</button>
          </div>
        </div>
        <div class="xp-bar lg mt-md"><div class="xp-bar-fill" style="width:${lv.progress}%"></div></div>
        <div class="row-between mt-xs mono dim" style="font-size:11.5px;">
          <span>${lv.progress}% through Lv.${lv.level}</span>
          <span>${lv.next ? `${lv.xpToNext} XP to Lv.${lv.next.level} ${esc(lv.next.title)}` : "Maximum Rank Reached!"}</span>
        </div>
      </div>

      <div class="dash-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">30-Day Builder Activity</h3>
              <p class="card-sub">Every logged problem, idea, milestone, note, and shipped quest lights up a day.</p>
            </div>
            <span class="streak-chip">${icon("flame")} ${state.streak}-day streak</span>
          </div>
          <div class="heatmap">${cells.join("")}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Domain Mastery</h3>
              <p class="card-sub">Explore diverse real-world problem areas</p>
            </div>
          </div>
          <div class="domain-bars">${masteryRows}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Achievement Badges (${unlockedCount}/${DATA.badges.length})</h3>
            <p class="card-sub">Milestones earned by tracking issues, ideating, and shipping solutions</p>
          </div>
        </div>
        <div class="badges-grid">${badgesHtml}</div>
      </div>
    `;

    el.querySelector("#btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `terraquest-backup-${todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast("Workspace backup downloaded", "success");
    });

    el.querySelector("#input-import-json").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...createDefaultState(), ...parsed };
          saveState();
          applyTheme();
          applyAudio();
          render();
          toast("Backup imported successfully!", "success");
        } catch {
          toast("Invalid backup JSON file", "danger");
        }
      };
      reader.readAsText(file);
    });

    el.querySelector("#btn-reset-data").addEventListener("click", () => {
      if (confirm("Reset all XP, quests, ideas, and custom problems to starter defaults?")) {
        state = createDefaultState();
        saveState();
        applyTheme();
        applyAudio();
        render();
        toast("Workspace reset to starter state");
      }
    });
  }

  // =========================================================================
  // PROBLEM DOSSIER DRAWER
  // =========================================================================
  function openDossier(problemId) {
    const p = getProblemById(problemId);
    if (!p) return;
    ui.openDossierId = p.id;
    const cat = getCategory(p.category);
    const urg = getUrgency(p.urgency);
    const diff = getDifficulty(p.difficulty);
    const saved = state.bookmarkedIds.includes(p.id);
    const isActiveQuest = state.quests.some((q) => q.status === "active" && q.problemId === p.id);

    document.getElementById("dossier-badges").innerHTML = `
      <span class="badge" style="color:${urg.color}; border-color:${urg.color}44;">${urg.label}</span>
      <span class="badge" style="color:${cat.color};">${esc(cat.name)}</span>
      <span class="badge xp">+${p.xp} XP</span>
      ${p.origin === "live" ? `<span class="badge live">LIVE SIGNAL</span>` : ""}
      ${p.origin === "custom" ? `<span class="badge custom">MY LOG</span>` : ""}
    `;

    const angles = (p.projectAngles || []).length
      ? p.projectAngles.map((a, idx) => `
          <div class="angle-card">
            <div>
              <div class="angle-type">${esc(a.type)}</div>
              <div style="font-size:13px;">${esc(a.idea)}</div>
            </div>
            <button class="btn btn-ghost compact" data-save-angle="${idx}">+ Vault</button>
          </div>
        `).join("")
      : `<div class="muted" style="font-size:12.5px;">No preset angles yet — spin the Idea Spark Generator or add your own!</div>`;

    document.getElementById("dossier-body").innerHTML = `
      <div>
        <h2 style="margin:0 0 8px; font-size:21px; line-height:1.25;">${esc(p.title)}</h2>
        <div class="row gap-sm wrap muted" style="font-size:12px;">
          <span>${icon("mapPin")} ${esc(p.locationName || p.region)}</span>
          ${p.affectedScale ? `<span>${icon("users")} ${esc(p.affectedScale)}</span>` : ""}
          <span>${icon("clock")} Scope: ${esc(diff.label)}</span>
        </div>
      </div>

      <div class="dossier-section">
        <h3>The Problem Brief</h3>
        <p style="margin:0; font-size:13.5px; color:var(--text); line-height:1.6;">${esc(p.summary)}</p>
      </div>

      ${(p.rootCauses || []).length ? `
      <div class="dossier-section">
        <h3>Root Causes</h3>
        <ul class="dossier-list">${p.rootCauses.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </div>` : ""}

      ${(p.currentGaps || []).length ? `
      <div class="dossier-section">
        <h3>Unmet Gaps (Builder Opportunity)</h3>
        <ul class="dossier-list">${p.currentGaps.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
      </div>` : ""}

      <div class="dossier-section">
        <h3>Project Idea Starters</h3>
        <div style="display:flex; flex-direction:column; gap:8px;">${angles}</div>
      </div>

      ${p.sourceUrl ? `
      <div class="dossier-section">
        <h3>Source Reference</h3>
        <a class="btn btn-ghost compact" href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">
          ${esc(p.sourceName || "Open External Source")} ${icon("ext")}
        </a>
      </div>` : ""}
    `;

    document.getElementById("dossier-footer").innerHTML = `
      <button class="btn btn-ghost compact" id="btn-dossier-bookmark" style="${saved ? "color:var(--accent); border-color:var(--accent-border);" : ""}">
        ${icon("bookmark")} ${saved ? "Saved" : "Bookmark"}
      </button>
      <button class="btn btn-ghost compact" id="btn-dossier-ai">${icon("copy")} Copy AI Prompt</button>
      <button class="btn btn-spark compact" id="btn-dossier-spark">${icon("sparkles")} Spark</button>
      <button class="btn ${isActiveQuest ? "btn-success" : "btn-primary"}" style="flex:1;" id="btn-dossier-accept">
        ${isActiveQuest ? `${icon("flag")} Active Quest` : `${icon("rocket")} Accept Challenge`}
      </button>
    `;

    document.getElementById("dossier-body").querySelectorAll("[data-save-angle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = p.projectAngles[Number(btn.getAttribute("data-save-angle"))];
        if (!a) return;
        state.ideas.unshift({
          id: uid("idea"),
          title: `${a.type}: ${a.idea.slice(0, 48)}${a.idea.length > 48 ? "…" : ""}`,
          problemId: p.id,
          pitch: a.idea,
          targetUsers: p.locationName || p.region,
          stack: a.type,
          status: "spark",
          impact: p.urgency === "critical" ? 5 : 4,
          feasibility: p.difficulty === "weekend" ? 5 : 3,
          notes: `Saved from problem dossier: ${p.title}`,
          createdAt: new Date().toISOString()
        });
        window.TQ_AUDIO.spark();
        awardXp(20, "Saved project angle to Idea Vault");
        btn.textContent = "Saved ✓";
        btn.disabled = true;
      });
    });

    document.getElementById("btn-dossier-bookmark").addEventListener("click", () => {
      toggleBookmark(p.id);
      openDossier(p.id);
    });
    document.getElementById("btn-dossier-ai").addEventListener("click", () => copyAiPrompt(p, null));
    document.getElementById("btn-dossier-spark").addEventListener("click", () => openSparkModal(p));
    document.getElementById("btn-dossier-accept").addEventListener("click", () => {
      closeDossier();
      if (isActiveQuest) {
        ui.questTab = "active";
        navigate("quests");
      } else {
        openAcceptChallengeModal(p);
      }
    });

    document.getElementById("dossier-backdrop").hidden = false;
    document.getElementById("dossier-drawer").hidden = false;
  }

  async function copyAiPrompt(problem, quest = null) {
    const title = quest ? quest.title : (problem ? problem.title : "TerraQuest Problem");
    const lines = [
      `Help me solve this TerraQuest challenge step by step:`,
      ``,
      `**Challenge:** ${title}`,
      problem ? `**Domain:** ${getCategory(problem.category).name} | **Scope:** ${getDifficulty(problem.difficulty).label}` : null,
      quest ? `**Sprint Mode:** ${quest.sprintLabel}` : null,
      problem ? `\n**Problem Summary:**\n${problem.summary}` : null,
      problem && (problem.rootCauses || []).length ? `\n**Root Causes:**\n${problem.rootCauses.map((r) => `- ${r}`).join("\n")}` : null,
      problem && (problem.currentGaps || []).length ? `\n**Unmet Gaps / Opportunity:**\n${problem.currentGaps.map((g) => `- ${g}`).join("\n")}` : null,
      quest ? `\n**Current Milestones:**\n${quest.milestones.map((m) => `- [${m.done ? "x" : " "}] ${m.title}`).join("\n")}` : null,
      ``,
      `Please propose the sharpest MVP architecture, tech stack, and first concrete coding step so we can build it together! (Keep it non-cybersecurity.)`
    ].filter((x) => x !== null).join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      toast("AI Solve Prompt copied — paste it into chat!", "success");
      window.TQ_AUDIO.check();
    } catch {
      openModal(
        "AI Solve Prompt",
        `<p class="muted" style="margin:0; font-size:12.5px;">Copy and paste this brief into chat so we can solve it together:</p>
         <div class="code-box">${esc(lines)}</div>`,
        `<button class="btn btn-primary" id="m-ok">Done</button>`
      );
      document.getElementById("m-ok").addEventListener("click", closeModal);
    }
  }

  function closeDossier() {
    ui.openDossierId = null;
    document.getElementById("dossier-backdrop").hidden = true;
    document.getElementById("dossier-drawer").hidden = true;
  }

  // =========================================================================
  // MODALS
  // =========================================================================
  function openModal(title, bodyHtml, footerHtml) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    document.getElementById("modal-footer").innerHTML = footerHtml || "";
    document.getElementById("modal-backdrop").hidden = false;
  }

  function closeModal() {
    document.getElementById("modal-backdrop").hidden = true;
  }

  // Log Custom Real-World Problem
  function openLogProblemModal() {
    openModal(
      "Log a Real-World Problem",
      `
        <form id="form-log-problem" class="form-grid">
          <div class="field span-2">
            <label>Problem Title *</label>
            <input class="input" name="title" required placeholder="e.g., Unlit pedestrian crossings near evening markets" />
          </div>
          <div class="field span-2">
            <label>Brief Description *</label>
            <textarea class="textarea" name="summary" required placeholder="Who is affected, what breaks down, and why does it matter?"></textarea>
          </div>
          <div class="field">
            <label>Domain</label>
            <select class="select" name="category">
              ${DATA.categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>Region</label>
            <select class="select" name="region">
              ${DATA.regions.map((r) => `<option value="${r}">${esc(r)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>City / Area</label>
            <input class="input" name="locationName" placeholder="e.g., Pune, India" />
          </div>
          <div class="field">
            <label>Urgency</label>
            <select class="select" name="urgency">
              <option value="critical">Critical</option>
              <option value="high" selected>High</option>
              <option value="moderate">Moderate</option>
              <option value="emerging">Emerging</option>
            </select>
          </div>
          <div class="field">
            <label>Build Scope</label>
            <select class="select" name="difficulty">
              <option value="weekend">Weekend Hack (48h)</option>
              <option value="week" selected>1-Week MVP</option>
              <option value="month">Month Build</option>
              <option value="moonshot">Moonshot</option>
            </select>
          </div>
          <div class="field">
            <label>Estimated Scale</label>
            <input class="input" name="affectedScale" placeholder="e.g., 50k commuters" />
          </div>
          <div class="field span-2">
            <label>Source Link (Optional)</label>
            <input class="input" name="sourceUrl" type="url" placeholder="https://..." />
          </div>
        </form>
      `,
      `
        <button class="btn btn-ghost" id="m-cancel">Cancel</button>
        <button class="btn btn-primary" id="m-save">${icon("plus")} Log Problem (+45 XP)</button>
      `
    );

    document.getElementById("m-cancel").addEventListener("click", closeModal);
    document.getElementById("m-save").addEventListener("click", () => {
      const form = document.getElementById("form-log-problem");
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const region = fd.get("region");
      const center = DATA.regionCenters[region] || { lat: 20, lon: 0 };
      const urgency = fd.get("urgency");
      const difficulty = fd.get("difficulty");
      const baseXp = Math.round(280 * getUrgency(urgency).xpBonus * getDifficulty(difficulty).mult);
      const newProblem = {
        id: uid("custom"),
        title: fd.get("title").trim(),
        summary: fd.get("summary").trim(),
        category: fd.get("category"),
        region,
        locationName: fd.get("locationName").trim() || region,
        lat: center.lat + (Math.random() - 0.5) * 8,
        lon: center.lon + (Math.random() - 0.5) * 10,
        urgency,
        difficulty,
        xp: baseXp,
        affectedScale: fd.get("affectedScale").trim() || "Local / community",
        affectedCount: 100000,
        rootCauses: [],
        currentGaps: [],
        projectAngles: [],
        tags: ["custom"],
        sourceName: "Field Observation",
        sourceUrl: fd.get("sourceUrl").trim(),
        origin: "custom",
        updatedAt: new Date().toISOString()
      };
      state.customProblems.unshift(newProblem);
      closeModal();
      awardXp(45, "Logged a real-world problem!");
      render();
    });
  }

  // Accept Challenge Modal (Sprint Mode Picker)
  function openAcceptChallengeModal(problem, opts = {}) {
    const boss = opts.boss || null;
    const isDaily = Boolean(opts.isDaily);
    const title = opts.customTitle || (boss ? boss.title : problem.title);
    const baseXp = boss ? boss.xp : Math.round((problem.xp || 350) * (opts.xpBonusMult || 1));

    let chosenKey = boss ? boss.difficulty : (problem.difficulty === "weekend" ? "weekend" : "week");
    if (!["weekend", "week", "month"].includes(chosenKey)) chosenKey = "week";

    const sprintChoices = [
      { key: "weekend", label: "48h Jam", desc: "Rapid prototype sprint", hours: 48, mult: 1.2 },
      { key: "week", label: "7-Day Build", desc: "Solid working MVP", hours: 168, mult: 1.0 },
      { key: "month", label: "30-Day Launch", desc: "Polish & real-user test", hours: 720, mult: 1.1 }
    ];

    function draw() {
      const choice = sprintChoices.find((c) => c.key === chosenKey);
      const totalXp = Math.round(baseXp * choice.mult);
      openModal(
        boss ? "Accept Boss Mission" : "Start Builder Challenge",
        `
          <div>
            <div class="row gap-xs wrap" style="margin-bottom:6px;">
              ${boss ? `<span class="badge" style="background:var(--danger-soft); color:var(--danger);">BOSS QUEST</span>` : ""}
              ${isDaily ? `<span class="badge xp">DAILY BONUS +20%</span>` : ""}
              <span class="badge">${esc(getCategory(problem.category).name)}</span>
            </div>
            <h3 style="margin:0 0 6px; font-size:17px;">${esc(title)}</h3>
            <p class="muted" style="margin:0; font-size:12.5px;">Choose your sprint pace. Finishing before the timer hits zero awards a <strong>+100 XP Speed Bonus</strong>!</p>
          </div>

          <div class="sprint-grid">
            ${sprintChoices.map((c) => `
              <button type="button" class="sprint-option ${c.key === chosenKey ? "active" : ""}" data-pick-sprint="${c.key}">
                <strong style="font-size:14px;">${c.label}</strong>
                <span class="dim" style="font-size:11.5px;">${c.desc}</span>
                <span class="mono" style="font-size:11px; color:var(--accent); margin-top:4px;">${Math.round(baseXp * c.mult)} XP</span>
              </button>
            `).join("")}
          </div>

          <div class="notice-bar">
            <span>Includes 5 structured milestones (research → MVP → test → ship) you can customize anytime.</span>
            <strong class="mono" style="color:var(--accent);">${totalXp} XP</strong>
          </div>
        `,
        `
          <button class="btn btn-ghost" id="m-cancel">Cancel</button>
          <button class="btn btn-primary" id="m-start">${icon("rocket")} Begin Sprint</button>
        `
      );

      document.querySelectorAll("[data-pick-sprint]").forEach((btn) =>
        btn.addEventListener("click", () => { chosenKey = btn.getAttribute("data-pick-sprint"); draw(); })
      );
      document.getElementById("m-cancel").addEventListener("click", closeModal);
      document.getElementById("m-start").addEventListener("click", () => {
        const milestones = boss
          ? boss.objectives.map((obj, idx) => ({ id: `bm${idx}`, title: obj, detail: "Boss objective", xp: 75, done: false }))
          : DATA.defaultMilestones.map((m) => ({ ...m, done: false }));
        const quest = {
          id: uid("quest"),
          problemId: problem.id || null,
          bossId: boss ? boss.id : null,
          isBoss: Boolean(boss),
          isDaily,
          title,
          category: problem.category || "digital",
          urgency: boss ? boss.urgency : (problem.urgency || "moderate"),
          sprintLabel: choice.label,
          totalXp,
          startedAt: new Date().toISOString(),
          deadline: new Date(Date.now() + choice.hours * 3600000).toISOString(),
          status: "active",
          milestones,
          logs: [{ text: `Sprint launched (${choice.label}). Target locked!`, at: new Date().toISOString() }]
        };
        state.quests.unshift(quest);
        state.stats.accepted = (state.stats.accepted || 0) + 1;
        window.TQ_AUDIO.accept();
        closeModal();
        awardXp(30, `Accepted challenge: ${title.slice(0, 32)}`);
        ui.questTab = "active";
        navigate("quests");
      });
    }
    draw();
  }

  // Idea Editor Modal
  function openIdeaModal(existing = {}) {
    const isEdit = Boolean(existing.id);
    const problems = getAllProblems();
    openModal(
      isEdit ? "Edit Project Idea" : "Capture Project Idea",
      `
        <form id="form-idea" class="form-grid">
          <div class="field span-2">
            <label>Idea Title *</label>
            <input class="input" name="title" required value="${esc(existing.title || "")}" placeholder="e.g., FloodPing — Offline Ward Alert PWA" />
          </div>
          <div class="field span-2">
            <label>One-Line Pitch *</label>
            <textarea class="textarea" name="pitch" required placeholder="What does it do and how does it help solve the real-world problem?">${esc(existing.pitch || "")}</textarea>
          </div>
          <div class="field span-2">
            <label>Linked Real-World Problem</label>
            <select class="select" name="problemId">
              <option value="">Standalone idea</option>
              ${problems.map((p) => `<option value="${esc(p.id)}" ${existing.problemId === p.id ? "selected" : ""}>${esc(p.title)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>Target Users</label>
            <input class="input" name="targetUsers" value="${esc(existing.targetUsers || "")}" placeholder="e.g., Commuters, clinics" />
          </div>
          <div class="field">
            <label>Suggested Stack / Medium</label>
            <input class="input" name="stack" value="${esc(existing.stack || "")}" placeholder="e.g., PWA, ESP32, Python" />
          </div>
          <div class="field">
            <label>Impact Score (1–5)</label>
            <select class="select" name="impact">
              ${[5, 4, 3, 2, 1].map((n) => `<option value="${n}" ${(existing.impact || 4) == n ? "selected" : ""}>${n} / 5</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>Feasibility Score (1–5)</label>
            <select class="select" name="feasibility">
              ${[5, 4, 3, 2, 1].map((n) => `<option value="${n}" ${(existing.feasibility || 3) == n ? "selected" : ""}>${n} / 5</option>`).join("")}
            </select>
          </div>
          <div class="field span-2">
            <label>Notes / Next Step</label>
            <textarea class="textarea" name="notes" placeholder="Key links, risks, first weekend test...">${esc(existing.notes || "")}</textarea>
          </div>
        </form>
      `,
      `
        <button class="btn btn-ghost" id="m-cancel">Cancel</button>
        <button class="btn btn-primary" id="m-save">${isEdit ? "Save Changes" : `${icon("plus")} Save to Vault (+25 XP)`}</button>
      `
    );

    document.getElementById("m-cancel").addEventListener("click", closeModal);
    document.getElementById("m-save").addEventListener("click", () => {
      const form = document.getElementById("form-idea");
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const data = {
        title: fd.get("title").trim(),
        pitch: fd.get("pitch").trim(),
        problemId: fd.get("problemId") || "",
        targetUsers: fd.get("targetUsers").trim(),
        stack: fd.get("stack").trim(),
        impact: Number(fd.get("impact")),
        feasibility: Number(fd.get("feasibility")),
        notes: fd.get("notes").trim()
      };
      if (isEdit) {
        const target = state.ideas.find((i) => i.id === existing.id);
        if (target) Object.assign(target, data);
        saveState();
        toast("Idea updated", "success");
      } else {
        state.ideas.unshift({ id: uid("idea"), ...data, status: "spark", createdAt: new Date().toISOString() });
        window.TQ_AUDIO.spark();
        awardXp(25, "Captured new project idea!");
      }
      closeModal();
      render();
    });
  }

  // Idea Spark Generator Modal
  function openSparkModal(lockedProblem = null) {
    const pools = DATA.sparkPools;
    const problems = getAllProblems();
    let current = null;

    function roll() {
      const prob = lockedProblem || problems[Math.floor(Math.random() * problems.length)];
      const medium = pools.mediums[Math.floor(Math.random() * pools.mediums.length)];
      const constraint = pools.constraints[Math.floor(Math.random() * pools.constraints.length)];
      const twist = pools.twists[Math.floor(Math.random() * pools.twists.length)];
      current = { prob, medium, constraint, twist };
      window.TQ_AUDIO.spark();
      draw();
    }

    function draw() {
      openModal(
        "Idea Spark Generator",
        `
          <p class="muted" style="margin:0; font-size:13px;">Break blank-page syndrome! Combine a real global problem with a bold build constraint and spark your next weekend project.</p>
          <div class="spark-stage">
            <div class="spark-slot">
              <div class="spark-slot-label">Real-World Problem</div>
              <div class="spark-slot-val">${esc(current.prob.title)}</div>
              <div class="dim" style="font-size:11.5px; margin-top:2px;">${esc(current.prob.locationName || current.prob.region)} · ${esc(getCategory(current.prob.category).name)}</div>
            </div>
            <div class="spark-slot">
              <div class="spark-slot-label">Build Medium</div>
              <div class="spark-slot-val">${esc(current.medium)}</div>
            </div>
            <div class="spark-slot">
              <div class="spark-slot-label">Hard Constraint</div>
              <div class="spark-slot-val">${esc(current.constraint)}</div>
            </div>
            <div class="spark-slot">
              <div class="spark-slot-label">Creative Twist</div>
              <div class="spark-slot-val">${esc(current.twist)}</div>
            </div>
          </div>
        `,
        `
          <button class="btn btn-ghost" id="m-roll">${icon("shuffle")} Re-roll</button>
          <button class="btn btn-spark" id="m-save-idea">${icon("lightbulb")} Save to Vault</button>
          <button class="btn btn-primary" id="m-accept">${icon("rocket")} Accept Challenge</button>
        `
      );
      document.getElementById("m-roll").addEventListener("click", roll);
      document.getElementById("m-save-idea").addEventListener("click", () => {
        state.ideas.unshift({
          id: uid("idea"),
          title: `${current.medium} for ${current.prob.title.split(" ").slice(0, 4).join(" ")}`,
          problemId: current.prob.id,
          pitch: `Build a ${current.medium.toLowerCase()} to tackle "${current.prob.title}". Constraint: ${current.constraint}. Twist: ${current.twist}.`,
          targetUsers: current.prob.locationName || current.prob.region,
          stack: current.medium,
          status: "spark",
          impact: 4,
          feasibility: 4,
          notes: "Generated with TerraQuest Idea Spark.",
          createdAt: new Date().toISOString()
        });
        closeModal();
        awardXp(25, "Saved sparked idea to Vault!");
        navigate("vault");
      });
      document.getElementById("m-accept").addEventListener("click", () => {
        closeModal();
        openAcceptChallengeModal(current.prob, { customTitle: `${current.medium}: ${current.prob.title.slice(0, 42)}` });
      });
    }
    roll();
  }

  // Ship Quest Celebration Modal
  function openShipQuestModal(quest) {
    const onTime = Date.now() <= new Date(quest.deadline).getTime();
    const speedBonus = onTime ? 100 : 0;
    const finalXp = quest.totalXp + speedBonus;

    openModal(
      "Ship Your Real-World Build!",
      `
        <div class="notice-bar" style="background:var(--success-soft); border-color:rgba(16,185,129,0.4);">
          <span><strong>${esc(quest.title)}</strong></span>
          <span class="mono" style="color:var(--success); font-weight:700;">+${finalXp} XP${speedBonus ? " (incl. +100 Speed Bonus!)" : ""}</span>
        </div>
        <form id="form-ship" class="form-grid">
          <div class="field span-2">
            <label>What did you build &amp; learn? *</label>
            <textarea class="textarea" name="reflection" required placeholder="Share your prototype, key insight, or next real-world test..."></textarea>
          </div>
          <div class="field span-2">
            <label>Demo / GitHub Repo URL (Optional)</label>
            <input class="input" name="demoUrl" type="url" placeholder="https://github.com/..." />
          </div>
        </form>
      `,
      `
        <button class="btn btn-ghost" id="m-cancel">Keep Building</button>
        <button class="btn btn-success" id="m-ship">${icon("rocket")} Complete &amp; Ship Quest</button>
      `
    );

    document.getElementById("m-cancel").addEventListener("click", closeModal);
    document.getElementById("m-ship").addEventListener("click", () => {
      const form = document.getElementById("form-ship");
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      quest.status = "shipped";
      quest.shippedAt = new Date().toISOString();
      quest.onTime = onTime;
      quest.earnedXp = finalXp;
      quest.reflection = fd.get("reflection").trim();
      quest.demoUrl = fd.get("demoUrl").trim();
      quest.milestones.forEach((m) => { m.done = true; });

      state.stats.shipped = (state.stats.shipped || 0) + 1;
      if (onTime) state.stats.onTimeShipped = (state.stats.onTimeShipped || 0) + 1;
      if (quest.isBoss || quest.urgency === "critical") state.stats.bossShipped = (state.stats.bossShipped || 0) + 1;

      window.TQ_AUDIO.ship();
      fireConfetti(140);
      closeModal();
      awardXp(finalXp, `Shipped "${quest.title.slice(0, 28)}"!`);
      ui.questTab = "trophy";
      render();
      openCaseStudyModal(quest);
    });
  }

  function openCaseStudyModal(quest) {
    const prob = quest.problemId ? getProblemById(quest.problemId) : null;
    const md = [
      `# ${quest.title}`,
      ``,
      `- **Status:** Shipped ${quest.onTime ? "(Before Deadline)" : ""}`,
      `- **Sprint Mode:** ${quest.sprintLabel}`,
      `- **Domain:** ${getCategory(quest.category).name}`,
      `- **XP Earned:** +${quest.earnedXp || quest.totalXp} XP`,
      quest.demoUrl ? `- **Demo / Repo:** ${quest.demoUrl}` : null,
      ``,
      prob ? `## Problem Context\n${prob.summary}\n` : "",
      `## What I Built & Learned`,
      quest.reflection || "Completed all milestones and shipped a prototype.",
      ``,
      `## Milestones Completed`,
      ...quest.milestones.map((m) => `- [x] ${m.title}`),
      ``,
      `_Tracked and shipped with TerraQuest_`
    ].filter((x) => x !== null).join("\n");

    openModal(
      "Generated Project Case Study",
      `
        <p class="muted" style="margin:0; font-size:12.5px;">Copy this clean Markdown summary for your GitHub README, portfolio, or dev log.</p>
        <div class="code-box" id="casestudy-md">${esc(md)}</div>
      `,
      `
        <button class="btn btn-ghost" id="m-close">Done</button>
        <button class="btn btn-primary" id="m-copy">${icon("copy")} Copy Markdown</button>
      `
    );
    document.getElementById("m-close").addEventListener("click", closeModal);
    document.getElementById("m-copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(md);
        toast("Case study copied to clipboard!", "success");
      } catch {
        toast("Select and copy the text box manually", "info");
      }
    });
  }

  // Live 1-second timer ticker (updates DOM nodes in place, zero flicker)
  function tickTimers() {
    document.querySelectorAll("[data-timer-id]").forEach((el) => {
      const q = state.quests.find((x) => x.id === el.getAttribute("data-timer-id"));
      if (q) {
        const ms = new Date(q.deadline).getTime() - Date.now();
        el.textContent = formatDuration(ms);
        const box = el.closest(".quest-timer");
        if (box) box.classList.toggle("urgent", ms < 12 * 3600000);
      }
    });
    const dc = document.getElementById("daily-countdown");
    if (dc) {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      dc.textContent = `· refreshes in ${formatDuration(end - now)}`;
    }
  }

  // =========================================================================
  // ANIMATED FRONT PAGE (LANDING SHOWCASE)
  // =========================================================================
  let landingTypeTimer = null;
  let landingCountersAnimated = false;

  function initLandingEffects() {
    // Generate subtle ambient drifting particles
    const field = document.getElementById("landing-particles");
    if (field && !field.children.length) {
      const colors = ["#f59e0b", "#06b6d4", "#8b5cf6", "#10b981"];
      for (let i = 0; i < 22; i++) {
        const dot = document.createElement("span");
        dot.className = "landing-particle";
        const size = 2 + Math.random() * 3.5;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${15 + Math.random() * 82}%`;
        dot.style.background = colors[i % colors.length];
        dot.style.animationDuration = `${7 + Math.random() * 10}s`;
        dot.style.animationDelay = `${-Math.random() * 12}s`;
        field.appendChild(dot);
      }
    }

    // Smooth typewriter rotator
    const phrases = [
      "Track real-world problems.",
      "Turn friction into bold builds.",
      "Sync 6 live public feeds.",
      "Ship meaningful solutions."
    ];
    const twEl = document.getElementById("landing-typewriter");
    if (twEl && !landingTypeTimer) {
      let pIdx = 0;
      let cIdx = phrases[0].length;
      let deleting = true;
      function stepType() {
        const target = phrases[pIdx];
        if (!deleting) {
          cIdx++;
          twEl.textContent = target.slice(0, cIdx);
          if (cIdx === target.length) {
            deleting = true;
            landingTypeTimer = setTimeout(stepType, 1850);
            return;
          }
          landingTypeTimer = setTimeout(stepType, 46);
        } else {
          cIdx--;
          twEl.textContent = target.slice(0, Math.max(0, cIdx));
          if (cIdx <= 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            landingTypeTimer = setTimeout(stepType, 260);
            return;
          }
          landingTypeTimer = setTimeout(stepType, 24);
        }
      }
      landingTypeTimer = setTimeout(stepType, 1800);
    }

    // Scroll reveal + count-up numbers
    const revealEls = document.querySelectorAll("#landing-screen .scroll-reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            if (entry.target.classList.contains("landing-stats") && !landingCountersAnimated) {
              landingCountersAnimated = true;
              animateLandingCounters();
            }
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.16 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      animateLandingCounters();
    }
  }

  function animateLandingCounters() {
    document.querySelectorAll("#landing-screen .stat-num").forEach((el) => {
      const target = Number(el.getAttribute("data-count") || 0);
      const suffix = el.getAttribute("data-suffix") || "";
      const start = performance.now();
      const duration = 1200;
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function showLanding() {
    const landing = document.getElementById("landing-screen");
    if (!landing) return;
    landing.hidden = false;
    landing.classList.remove("is-leaving");
    document.body.classList.add("landing-open");
    window.scrollTo({ top: 0, behavior: "instant" });
    initLandingEffects();
  }

  function enterApp() {
    const landing = document.getElementById("landing-screen");
    if (!landing) return;
    window.TQ_AUDIO.accept();
    landing.classList.add("is-leaving");
    setTimeout(() => {
      landing.hidden = true;
      landing.classList.remove("is-leaving");
      document.body.classList.remove("landing-open");
      window.scrollTo({ top: 0, behavior: "instant" });
      render();
    }, 380);
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function init() {
    hydrateIcons();
    applyTheme();
    applyAudio();

    // Animated landing page bindings
    document.querySelectorAll("[data-enter-app]").forEach((btn) => {
      btn.addEventListener("click", enterApp);
    });
    const showLandingBtn = document.getElementById("btn-show-landing");
    if (showLandingBtn) showLandingBtn.addEventListener("click", showLanding);
    const landingThemeBtn = document.getElementById("btn-landing-theme");
    if (landingThemeBtn) {
      landingThemeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        applyTheme();
        saveState();
      });
    }

    // Navigation bindings
    document.querySelectorAll(".nav-item, .mobile-nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.TQ_AUDIO.click();
        navigate(btn.getAttribute("data-view"));
      });
    });

    document.getElementById("btn-theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    document.getElementById("btn-audio-toggle").addEventListener("click", () => {
      state.muted = !state.muted;
      applyAudio();
      saveState();
      if (!state.muted) window.TQ_AUDIO.click();
    });

    document.getElementById("btn-sync-live").addEventListener("click", () => syncLiveFeeds());
    document.getElementById("btn-log-problem").addEventListener("click", openLogProblemModal);
    document.getElementById("btn-open-spark").addEventListener("click", () => openSparkModal());

    document.getElementById("btn-close-dossier").addEventListener("click", closeDossier);
    document.getElementById("dossier-backdrop").addEventListener("click", closeDossier);
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeDossier();
      }
    });

    render();
    showLanding();
    setInterval(tickTimers, 1000);

    // Auto-sync live feeds on load if never synced or older than 10 minutes
    const lastTs = state.lastSyncAt ? new Date(state.lastSyncAt).getTime() : 0;
    if (!lastTs || Date.now() - lastTs > 10 * 60 * 1000) {
      syncLiveFeeds({ silent: true });
    }
  }

  init();
})();
