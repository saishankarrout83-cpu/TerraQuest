// TerraQuest Serverless Live Feed Endpoint (Vercel / Node 18+)
// Aggregates 6 public no-key-needed global & engineering feeds (cybersecurity excluded).

const CYBER_BLOCK_RE = /\b(cyber\w*|cve-\d{4}|vulnerabilit\w*|exploit\w*|ransomware|malware|phishing|botnet|zero[- ]day|ddos|breach\w*|pentest\w*|infosec|appsec|devsecops|trojan|spyware|sql injection|xss|csrf|ssrf|rce|auth bypass|credential|backdoor|cisa|owasp)\b/i;
const USER_AGENT = "TerraQuest/1.0 (Global Problem Tracker)";

function isCybersecurityTopic(...parts) {
  return CYBER_BLOCK_RE.test(parts.filter(Boolean).join(" "));
}

function decodeXmlEntities(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(str) {
  return decodeXmlEntities(str)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1]).trim() : "";
}

function makeId(prefix, seed) {
  let h = 2166136261;
  const s = String(seed || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `live_${prefix}_${(h >>> 0).toString(36)}`;
}

function inferRegion(lat, lon) {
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

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchNasaEonet() {
  const text = await fetchWithTimeout("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=10");
  const data = JSON.parse(text);
  const catMap = {
    wildfires: ["climate", "high", ["wildfire", "climate", "nasa-eonet"]],
    severeStorms: ["crisis", "critical", ["storm", "disaster", "early-warning"]],
    floods: ["water", "critical", ["flood", "water", "early-warning"]],
    drought: ["climate", "high", ["drought", "agriculture", "water"]],
    volcanoes: ["crisis", "high", ["volcano", "geohazard", "safety"]],
    seaLakeIce: ["climate", "moderate", ["ice", "oceans", "climate"]]
  };

  return (data.events || [])
    .map((ev) => {
      const title = String(ev.title || "").trim();
      if (!title) return null;
      const geoms = ev.geometry || [];
      const last = geoms[geoms.length - 1] || {};
      const coords = last.coordinates;
      let lat = 15, lon = 0;
      if (Array.isArray(coords) && coords.length >= 2 && typeof coords[0] === "number") {
        lon = coords[0];
        lat = coords[1];
      }
      const evCat = (ev.categories || [])[0] || {};
      const [category, urgency, tags] = catMap[evCat.id] || ["climate", "moderate", ["environment", "nasa-eonet"]];
      const catTitle = evCat.title || "Environmental Event";
      return {
        id: makeId("eonet", ev.id || title),
        title,
        summary: `Active NASA EONET natural event (${catTitle}). Explore how hyperlocal alerts, mapping, or resilience tools could reduce harm for nearby communities.`,
        category,
        region: inferRegion(lat, lon),
        locationName: catTitle,
        lat,
        lon,
        urgency,
        difficulty: urgency === "critical" ? "week" : "weekend",
        xp: urgency === "critical" ? 410 : 340,
        affectedScale: "Active live event",
        affectedCount: urgency === "critical" ? 500000 : 150000,
        rootCauses: [`Ongoing ${catTitle.toLowerCase()} tracked via satellite earth observation.`],
        currentGaps: ["Turning raw satellite detections into fast, localized citizen guidance."],
        projectAngles: [
          { type: "Software", idea: "SMS/PWA preparedness alert showing nearest shelters & safe routes." },
          { type: "Data/AI", idea: "Automated impact summary combining live satellite pins with local population." }
        ],
        tags,
        sourceName: "NASA EONET",
        sourceUrl: ((ev.sources || [])[0] || {}).url || ev.link || "https://eonet.gsfc.nasa.gov/",
        origin: "live",
        updatedAt: last.date || new Date().toISOString()
      };
    })
    .filter(Boolean);
}

async function fetchGdacsRss() {
  const xml = await fetchWithTimeout("https://www.gdacs.org/xml/rss.xml");
  const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  return blocks.slice(0, 10).map((block) => {
    const title = stripHtml(extractTag(block, "title"));
    const desc = stripHtml(extractTag(block, "description"));
    const link = stripHtml(extractTag(block, "link")) || "https://www.gdacs.org/";
    if (!title) return null;
    const lat = parseFloat(extractTag(block, "geo:lat"));
    const lon = parseFloat(extractTag(block, "geo:long"));
    const alert = (extractTag(block, "gdacs:alertlevel") || "Green").toLowerCase();
    const country = stripHtml(extractTag(block, "gdacs:country"));
    const urgency = alert === "red" ? "critical" : alert === "orange" ? "high" : "moderate";
    const lowerT = title.toLowerCase();
    const category = lowerT.includes("flood") || lowerT.includes("drought") ? "water" : "crisis";
    const validLat = isFinite(lat) ? lat : 12;
    const validLon = isFinite(lon) ? lon : 10;
    return {
      id: makeId("gdacs", link || title),
      title,
      summary: desc ? desc.slice(0, 320) : "Live disaster alert tracked by GDACS.",
      category,
      region: inferRegion(validLat, validLon),
      locationName: country || inferRegion(validLat, validLon),
      lat: validLat,
      lon: validLon,
      urgency,
      difficulty: urgency === "critical" ? "week" : "weekend",
      xp: urgency === "critical" ? 450 : 360,
      affectedScale: `GDACS ${alert.charAt(0).toUpperCase() + alert.slice(1)} Alert`,
      affectedCount: urgency === "critical" ? 800000 : 250000,
      rootCauses: ["Rapid-onset natural hazard requiring timely coordination and shelter logistics."],
      currentGaps: ["Low-bandwidth status updates and supply matching in affected zones."],
      projectAngles: [
        { type: "Software", idea: "Offline-friendly community check-in & supply-needs pinboard." },
        { type: "Data/AI", idea: "Damage-triage briefing digest turning alert feeds into volunteer checklists." }
      ],
      tags: ["gdacs", "disaster", alert],
      sourceName: "GDACS Alert",
      sourceUrl: link,
      origin: "live",
      updatedAt: new Date().toISOString()
    };
  }).filter(Boolean);
}

async function fetchRssFeed(url, baseCat, sourceLabel, defaultCoords, limit = 5) {
  const xml = await fetchWithTimeout(url);
  const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  const out = [];
  for (let i = 0; i < blocks.length && out.length < limit; i++) {
    const title = stripHtml(extractTag(blocks[i], "title"));
    const desc = stripHtml(extractTag(blocks[i], "description"));
    const link = stripHtml(extractTag(blocks[i], "link")) || url;
    if (!title || isCybersecurityTopic(title, desc)) continue;
    const lower = `${title} ${desc}`.toLowerCase();
    let cat = baseCat;
    if (/(water|flood|drought|rain|sanitation)/.test(lower)) cat = "water";
    else if (/(health|disease|vaccine|hospital|virus|outbreak|malaria)/.test(lower)) cat = "health";
    else if (/(food|crop|farm|hunger|famine)/.test(lower)) cat = "food";
    else if (/(energy|solar|power|battery|grid)/.test(lower)) cat = "energy";
    else if (/(plastic|ocean|waste|recycling)/.test(lower)) cat = "waste";
    else if (/(climate|heat|wildfire|carbon|emission|storm)/.test(lower)) cat = "climate";

    out.push({
      id: makeId(sourceLabel.toLowerCase().replace(/\s+/g, "_"), link || title),
      title,
      summary: desc ? desc.slice(0, 320) : `Live global update from ${sourceLabel}.`,
      category: cat,
      region: "Global",
      locationName: sourceLabel,
      lat: defaultCoords[0] + (out.length - 2) * 4.5,
      lon: defaultCoords[1] + (out.length - 2) * 11,
      urgency: ["health", "water", "crisis"].includes(cat) ? "high" : "moderate",
      difficulty: "week",
      xp: 340,
      affectedScale: "Global issue",
      affectedCount: 300000,
      rootCauses: [`Reported in live ${sourceLabel} global monitoring.`],
      currentGaps: ["Turning emerging news signals into practical software, hardware, or community tools."],
      projectAngles: [
        { type: "Software", idea: "Focused public tracker or alert tool translating this issue into local action." },
        { type: "Community", idea: "Open dataset or plain-language guide helping affected groups respond faster." }
      ],
      tags: ["live-news", cat, "global"],
      sourceName: sourceLabel,
      sourceUrl: link,
      origin: "live",
      updatedAt: new Date().toISOString()
    });
  }
  return out;
}

async function fetchDevTo() {
  const text = await fetchWithTimeout("https://dev.to/api/articles?tag=webdev&top=7&per_page=14");
  const articles = JSON.parse(text);
  const out = [];
  for (let i = 0; i < articles.length && out.length < 6; i++) {
    const a = articles[i];
    const title = stripHtml(a.title);
    const desc = stripHtml(a.description);
    const tags = Array.isArray(a.tag_list) ? a.tag_list : String(a.tag_list || "").split(",").map((t) => t.trim()).filter(Boolean);
    if (!title || isCybersecurityTopic(title, desc, tags.join(" "))) continue;
    out.push({
      id: makeId("devto", a.id || title),
      title,
      summary: desc ? desc.slice(0, 320) : "Trending software engineering & developer workflow topic from DEV Community.",
      category: "tech",
      region: "Global",
      locationName: "DEV Community",
      lat: 32 + (out.length % 3) * 8,
      lon: -105 + out.length * 24,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 320,
      affectedScale: `${a.public_reactions_count || 0} reactions · ${a.comments_count || 0} comments`,
      affectedCount: 120000,
      rootCauses: ["Active developer workflow, architecture, or tooling topic trending this week."],
      currentGaps: ["Opportunity to build a focused companion tool, template, or interactive demo."],
      projectAngles: [
        { type: "Software", idea: "Build a clean, practical web tool applying or simplifying this concept." },
        { type: "DevTools", idea: "Create a minimal starter template or CLI utility solving the core friction." }
      ],
      tags: ["devto", "engineering", "webdev", ...tags.slice(0, 2)],
      sourceName: "DEV Community",
      sourceUrl: a.url || "https://dev.to/",
      origin: "live",
      updatedAt: a.published_at || new Date().toISOString()
    });
  }
  return out;
}

async function fetchHnTech() {
  const text = await fetchWithTimeout("https://hn.algolia.com/api/v1/search_by_date?tags=ask_hn&hitsPerPage=24");
  const data = JSON.parse(text);
  const out = [];
  for (const h of data.hits || []) {
    if (out.length >= 6) break;
    const title = stripHtml(h.title);
    const story = stripHtml(h.story_text);
    if (!title || isCybersecurityTopic(title, story)) continue;
    out.push({
      id: makeId("hn", h.objectID || title),
      title,
      summary: story ? story.slice(0, 320) : "Live technical question/pain point shared by builders on Hacker News (Ask HN).",
      category: "tech",
      region: "Global",
      locationName: "Hacker News (Ask HN)",
      lat: 24 + (out.length % 4) * 7,
      lon: -40 + out.length * 14,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 310,
      affectedScale: `${h.num_comments || 0} comments · ${h.points || 0} pts`,
      affectedCount: 100000,
      rootCauses: ["Community-reported engineering, tooling, or product friction point."],
      currentGaps: ["Opportunity to prototype a clean open-source tool or focused SaaS fix."],
      projectAngles: [
        { type: "Software", idea: "Build a minimal working prototype solving the exact friction described." },
        { type: "DevTools", idea: "Ship a CLI/browser extension addressing the most upvoted pain point in thread." }
      ],
      tags: ["hacker-news", "engineering", "devtools", "idea-mining"],
      sourceName: "Hacker News",
      sourceUrl: `https://news.ycombinator.com/item?id=${h.objectID}`,
      origin: "live",
      updatedAt: h.created_at || new Date().toISOString()
    });
  }
  return out;
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=300");

  const jobs = [
    ["nasa_eonet", fetchNasaEonet],
    ["gdacs", fetchGdacsRss],
    ["who_news", () => fetchRssFeed("https://www.who.int/rss-feeds/news-english.xml", "health", "WHO News", [14, 22], 5)],
    ["bbc_science", () => fetchRssFeed("https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", "climate", "BBC Science", [44, -8], 5)],
    ["devto_eng", fetchDevTo],
    ["hn_tech", fetchHnTech]
  ];

  const results = await Promise.allSettled(jobs.map(([, fn]) => fn()));
  const sources = {};
  const seen = new Set();
  const items = [];

  results.forEach((result, i) => {
    const name = jobs[i][0];
    if (result.status === "fulfilled") {
      const chunk = result.value || [];
      sources[name] = { ok: true, count: chunk.length };
      for (const item of chunk) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          items.push(item);
        }
      }
    } else {
      sources[name] = { ok: false, count: 0, error: String(result.reason?.message || result.reason).slice(0, 140) };
    }
  });

  res.status(200).json({
    fetchedAt: new Date().toISOString(),
    items,
    sources,
    cached: false
  });
};
