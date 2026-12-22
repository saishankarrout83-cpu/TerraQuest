// TerraQuest — Real-World Problem Tracker & Builder Challenge Arena
// Curated dataset of global challenges, domains, badges, levels, and map geometry.

window.TQ_DATA = {
  categories: [
    { id: "climate", name: "Climate & Weather", color: "#f59e0b", icon: "sun", desc: "Heatwaves, droughts, storms, and decarbonization" },
    { id: "water", name: "Water & Sanitation", color: "#06b6d4", icon: "droplet", desc: "Clean drinking water, leaks, flood defense" },
    { id: "health", name: "Health & Care", color: "#ec4899", icon: "heart", desc: "Medical access, diagnostics, mental wellness" },
    { id: "food", name: "Food & Agriculture", color: "#10b981", icon: "sprout", desc: "Crop resilience, hunger, cold-chain waste" },
    { id: "energy", name: "Energy & Grid", color: "#eab308", icon: "zap", desc: "Clean electricity, storage, microgrids" },
    { id: "education", name: "Education & Skills", color: "#8b5cf6", icon: "book", desc: "Literacy, offline learning, vocational access" },
    { id: "urban", name: "Urban & Mobility", color: "#3b82f6", icon: "building", desc: "Transit, air quality, housing, safety" },
    { id: "crisis", name: "Crisis & Relief", color: "#ef4444", icon: "alert", desc: "Disaster response, displacement, rapid aid" },
    { id: "waste", name: "Waste & Oceans", color: "#14b8a6", icon: "recycle", desc: "Plastic recovery, e-waste, circular goods" },
    { id: "digital", name: "Digital & Civic", color: "#6366f1", icon: "globe", desc: "Connectivity, accessibility, misinformation" },
    { id: "tech", name: "Tech & Engineering", color: "#38bdf8", icon: "cpu", desc: "AI reliability, performance, dev tools, cloud, data & open source" }
  ],

  regions: [
    "North America",
    "Latin America",
    "Europe",
    "Sub-Saharan Africa",
    "Middle East & North Africa",
    "South Asia",
    "East & Southeast Asia",
    "Oceania",
    "Global"
  ],

  urgencies: {
    critical: { label: "Critical", color: "#ef4444", rank: 4, xpBonus: 1.25 },
    high: { label: "High", color: "#f97316", rank: 3, xpBonus: 1.1 },
    moderate: { label: "Moderate", color: "#eab308", rank: 2, xpBonus: 1.0 },
    emerging: { label: "Emerging", color: "#06b6d4", rank: 1, xpBonus: 0.95 }
  },

  difficulties: {
    weekend: { label: "Weekend Hack", short: "48h", color: "#10b981", hours: 48, sprintLabel: "48h Jam", mult: 1.0 },
    week: { label: "1-Week MVP", short: "7d", color: "#06b6d4", hours: 168, sprintLabel: "7-Day Build", mult: 1.3 },
    month: { label: "Month Build", short: "30d", color: "#8b5cf6", hours: 720, sprintLabel: "30-Day Launch", mult: 1.7 },
    moonshot: { label: "Moonshot", short: "90d", color: "#f59e0b", hours: 2160, sprintLabel: "90-Day Initiative", mult: 2.2 }
  },

  levels: [
    { level: 1, title: "Field Scout", minXp: 0 },
    { level: 2, title: "Problem Spotter", minXp: 250 },
    { level: 3, title: "Idea Tinkerer", minXp: 600 },
    { level: 4, title: "Civic Builder", minXp: 1100 },
    { level: 5, title: "Sprint Engineer", minXp: 1750 },
    { level: 6, title: "Impact Maker", minXp: 2600 },
    { level: 7, title: "Systems Solver", minXp: 3700 },
    { level: 8, title: "Global Strategist", minXp: 5100 },
    { level: 9, title: "Vanguard Architect", minXp: 6800 },
    { level: 10, title: "World Shaper", minXp: 9000 }
  ],

  defaultMilestones: [
    { id: "m1", title: "Research & validate the root problem", detail: "Gather 3 real facts, affected user stories, or existing attempts.", xp: 40 },
    { id: "m2", title: "Define solution scope & core user flow", detail: "Sketch architecture, key feature, and one measurable impact metric.", xp: 50 },
    { id: "m3", title: "Build working prototype / MVP", detail: "Create a runnable demo, script, mockup, hardware test, or dataset.", xp: 90 },
    { id: "m4", title: "Test against a real-world constraint", detail: "Stress-test offline mode, cost, accessibility, or get 1 person's feedback.", xp: 60 },
    { id: "m5", title: "Package & ship impact brief", detail: "Write a clear summary, repo/demo link, and next steps.", xp: 60 }
  ],

  badges: [
    { id: "first_spark", name: "First Spark", icon: "sparkles", desc: "Capture your first project idea in the Idea Vault.", target: 1, metric: "ideas" },
    { id: "first_quest", name: "Challenger", icon: "flag", desc: "Accept your first real-world problem challenge.", target: 1, metric: "accepted" },
    { id: "first_ship", name: "MVP Shipper", icon: "rocket", desc: "Complete and ship your first challenge quest.", target: 1, metric: "shipped" },
    { id: "milestone_5", name: "Momentum", icon: "check", desc: "Complete 5 challenge milestones.", target: 5, metric: "milestones" },
    { id: "observer_3", name: "Field Observer", icon: "eye", desc: "Log 3 custom real-world problems you spotted.", target: 3, metric: "customProblems" },
    { id: "vault_5", name: "Idea Architect", icon: "layers", desc: "Build a vault of 5+ structured project ideas.", target: 5, metric: "ideas" },
    { id: "streak_3", name: "On a Roll", icon: "flame", desc: "Maintain a 3-day builder activity streak.", target: 3, metric: "streak" },
    { id: "streak_7", name: "Relentless", icon: "flame", desc: "Maintain a 7-day builder activity streak.", target: 7, metric: "streak" },
    { id: "multi_domain", name: "Polymath", icon: "compass", desc: "Accept or ship quests across 3 different categories.", target: 3, metric: "uniqueCategories" },
    { id: "live_sync", name: "Signal Hunter", icon: "radio", desc: "Sync live global events from the World Radar.", target: 1, metric: "liveSyncs" },
    { id: "boss_slayer", name: "Boss Slayer", icon: "crown", desc: "Complete a high-urgency or Boss challenge.", target: 1, metric: "bossShipped" },
    { id: "speed_runner", name: "Speed Runner", icon: "bolt", desc: "Ship a quest before its sprint deadline.", target: 1, metric: "onTimeShipped" }
  ],

  sparkPools: {
    mediums: [
      "Offline-first Progressive Web App",
      "WhatsApp / SMS micro-bot",
      "Low-cost ESP32 sensor kit",
      "Open-data interactive map",
      "Chrome / browser extension",
      "Voice-first mobile interface",
      "Community coordination dashboard",
      "Lightweight CLI / automation script",
      "Printable field kit + QR web guide",
      "Computer vision edge model",
      "Two-sided local matching tool",
      "Micro-learning game / simulator"
    ],
    constraints: [
      "Must work on a $40 Android phone & 2G connection",
      "Zero recurring cloud costs (static + local)",
      "Usable with zero reading literacy (icons & audio)",
      "Buildable as a working demo in 48 hours",
      "Costs under $10 per household/unit to deploy",
      "Privacy-first: zero personal accounts required",
      "Designed for one-handed use in stressful conditions",
      "Powered by community volunteers, not paid staff",
      "Runs on solar / battery for 72+ hours",
      "Multi-language ready from day one"
    ],
    twists: [
      "Add a playful streak or neighborhood challenge",
      "Turn passive data into a 1-sentence morning alert",
      "Pair an expert mentor with 5 local novices",
      "Incentivize micro-contributions with visible impact proof",
      "Make the invisible cost immediately visible in real money",
      "Design for grandparents and kids simultaneously",
      "Automate the single most boring manual report"
    ]
  },

  bossChallenges: [
    {
      id: "boss-monsoon-shield",
      title: "Boss Quest: Hyperlocal Flood Early-Warning Network",
      subtitle: "Design a neighborhood-level flood alert & safe-route tool usable even when cellular networks drop.",
      problemId: "p-south-asia-floods",
      category: "water",
      urgency: "critical",
      difficulty: "week",
      xp: 650,
      badgeTag: "SEASON BOSS",
      objectives: [
        "Combine rainfall/elevation/report signals into 3 clear risk states",
        "Include an offline-cached safe shelter & route lookup",
        "Design a 10-second citizen flood reporting flow (photo/pin optional)"
      ]
    },
    {
      id: "boss-food-rescue",
      title: "Boss Quest: Zero-Waste Last-Mile Food Rescue",
      subtitle: "Build a frictionless way to route surplus bakery, market, or campus meals to shelters within 90 minutes.",
      problemId: "p-food-waste-coldchain",
      category: "food",
      urgency: "high",
      difficulty: "weekend",
      xp: 520,
      badgeTag: "WEEKEND BLITZ",
      objectives: [
        "Reduce donor listing time to under 20 seconds",
        "Auto-match pickups by distance, spoilage window & vehicle capacity",
        "Track meals saved and estimated CO2 avoided per handoff"
      ]
    },
    {
      id: "boss-heat-guardian",
      title: "Boss Quest: Urban Heat-Stress Companion",
      subtitle: "Protect outdoor workers and elderly residents during lethal heatwaves with shade routing & hydration cues.",
      problemId: "p-urban-heat-islands",
      category: "climate",
      urgency: "critical",
      difficulty: "week",
      xp: 600,
      badgeTag: "CLIMATE BOSS",
      objectives: [
        "Model wet-bulb/heat-index danger thresholds cleanly",
        "Map cooling centers, water points, and shaded walking paths",
        "Include an SMS/check-in safety alert for vulnerable contacts"
      ]
    },
    {
      id: "boss-ci-log-distiller",
      title: "Boss Quest: Instant CI Log & Root-Cause Distiller",
      subtitle: "Build a fast developer tool that turns 20,000-line crash or build logs into a crisp 3-line root cause summary and actionable fix checklist.",
      problemId: "p-tech-flaky-ci",
      category: "tech",
      urgency: "high",
      difficulty: "weekend",
      xp: 600,
      badgeTag: "DEVTOOLS BOSS",
      objectives: [
        "Parse noisy raw build/test logs and collapse duplicate stack frames",
        "Extract the single first real failure, file path, and likely cause",
        "Export a clean shareable summary with suggested next debugging steps"
      ]
    },
    {
      id: "boss-ai-verifier",
      title: "Boss Quest: Local-First AI Citation & Fact Verifier",
      subtitle: "Create a lightweight tool that checks AI-generated answers, flags hallucinated URLs/claims, and attaches verifiable sources.",
      problemId: "p-tech-ai-hallucinations",
      category: "tech",
      urgency: "high",
      difficulty: "week",
      xp: 580,
      badgeTag: "AI BOSS",
      objectives: [
        "Extract atomic factual claims and URLs from pasted AI text",
        "Verify broken/fabricated citations and score confidence per sentence",
        "Generate a clean side-by-side verified report users can trust"
      ]
    }
  ],

  problems: [
    {
      id: "p-urban-heat-islands",
      title: "Deadly Urban Heat Islands & Outdoor Worker Exposure",
      summary: "Rapidly warming cities trap heat 5–10°C above surrounding areas, putting outdoor workers, elderly residents, and low-income neighborhoods without cooling at acute medical risk.",
      category: "climate",
      region: "Global",
      locationName: "Delhi, Phoenix, Madrid & Cairo",
      lat: 28.61,
      lon: 77.21,
      urgency: "critical",
      difficulty: "week",
      xp: 420,
      affectedScale: "1.7B urban residents",
      affectedCount: 1700000000,
      rootCauses: [
        "Dense asphalt/concrete replacing tree canopy and permeable soil",
        "Air conditioning waste heat raising street-level night temperatures",
        "Lack of real-time wet-bulb heat alerts tuned to street-level work"
      ],
      currentGaps: [
        "City weather averages hide 6°C+ block-by-block temperature spikes",
        "Most cooling centers aren't discoverable offline or in local languages",
        "Small employers lack lightweight rest/hydration scheduling tools"
      ],
      projectAngles: [
        { type: "Software", idea: "Shaded-route pedestrian & cyclist navigator using building shadows + tree cover." },
        { type: "Data/AI", idea: "Satellite LST + crowdsourced thermometer heatmap flagging high-risk bus stops." },
        { type: "Hardware", idea: "$12 clip-on heat-index badge that buzzes outdoor workers for water/shade breaks." },
        { type: "Community", idea: "Open registry of free AC cooling spots, drinking fountains & volunteer check-ins." }
      ],
      tags: ["heatwave", "cities", "health", "climate-adaptation"],
      sourceName: "WMO / UN Habitat",
      sourceUrl: "https://wmo.int/topics/heatwaves",
      origin: "curated",
      updatedAt: "2026-12-17T08:00:00Z"
    },
    {
      id: "p-south-asia-floods",
      title: "Flash Flood Blind Spots in Informal Coastal & River Settlements",
      summary: "Intense monsoon downpours trigger rapid urban flash floods where official river gauges miss localized drainage blockages, giving families less than 20 minutes to react.",
      category: "water",
      region: "South Asia",
      locationName: "Dhaka, Mumbai & Sylhet Basin",
      lat: 23.81,
      lon: 90.41,
      urgency: "critical",
      difficulty: "week",
      xp: 440,
      affectedScale: "250M+ annually exposed",
      affectedCount: 250000000,
      rootCauses: [
        "Extreme short-burst rainfall overwhelming aging storm drains",
        "Wetland loss removing natural flood absorption zones",
        "Sparse hyperlocal water-level sensors and delayed SMS warnings"
      ],
      currentGaps: [
        "National advisories rarely tell you whether *your* street is passable",
        "Warnings break down when power/data towers go offline mid-storm",
        "Blocked-drain hotspots are reported too late for preventive clearing"
      ],
      projectAngles: [
        { type: "Software", idea: "Offline-first flood route & shelter map with 1-tap blocked-drain pins." },
        { type: "Hardware", idea: "Solar ultrasonic drain-level node triggering LoRa siren before overflow." },
        { type: "Data/AI", idea: "Rainfall nowcast + elevation model outputting ward-level flood minutes." },
        { type: "Community", idea: "Neighborhood SMS relay tree connecting elders to local rescue boats." }
      ],
      tags: ["floods", "early-warning", "resilience", "offline-first"],
      sourceName: "ReliefWeb / GDACS",
      sourceUrl: "https://www.gdacs.org/",
      origin: "curated",
      updatedAt: "2026-12-18T10:30:00Z"
    },
    {
      id: "p-food-waste-coldchain",
      title: "Post-Harvest Crop Spoilage & Broken Rural Cold Chains",
      summary: "Smallholder farmers lose 20–40% of perishable produce between harvest and market because reliable refrigeration and rapid buyer-matching don't exist near the farm gate.",
      category: "food",
      region: "Sub-Saharan Africa",
      locationName: "Kenya, Nigeria & Tanzania",
      lat: -1.29,
      lon: 36.82,
      urgency: "high",
      difficulty: "weekend",
      xp: 360,
      affectedScale: "500M smallholder farmers",
      affectedCount: 500000000,
      rootCauses: [
        "Unreliable grid power makes conventional cold rooms prohibitively costly",
        "Poor price transparency pushes farmers to hold crops too long",
        "Fragmented pickup logistics cause wasted half-empty truck trips"
      ],
      currentGaps: [
        "Simple freshness countdown tools for non-smartphone farmers are rare",
        "Surplus harvests lack instant SMS routing to local processors/schools",
        "Shared solar cold-storage hubs struggle with fair slot scheduling"
      ],
      projectAngles: [
        { type: "Software", idea: "USSD/SMS harvest-expiry bulletin matching urgent lots with local buyers." },
        { type: "Hardware", idea: "Low-cost temperature/humidity beacon alerting co-ops to cooling failures." },
        { type: "Data/AI", idea: "Smartphone leaf/fruit ripeness photo scanner estimating days to spoil." },
        { type: "Community", idea: "Pooling calendar for shared village solar cooling crates & e-cargo bikes." }
      ],
      tags: ["agriculture", "cold-chain", "food-waste", "sms"],
      sourceName: "FAO Food Loss Report",
      sourceUrl: "https://www.fao.org/platform-food-loss-waste/en/",
      origin: "curated",
      updatedAt: "2026-12-16T14:20:00Z"
    },
    {
      id: "p-water-leakage",
      title: "Invisible Municipal Water Pipe Leaks Wasting Billions of Liters",
      summary: "Aging urban water networks silently lose 30–50% of treated drinking water through underground leaks, worsening droughts and raising utility bills for households.",
      category: "water",
      region: "Latin America",
      locationName: "Mexico City, São Paulo & Lima",
      lat: 19.43,
      lon: -99.13,
      urgency: "high",
      difficulty: "month",
      xp: 480,
      affectedScale: "126B m³ lost yearly",
      affectedCount: 180000000,
      rootCauses: [
        "Decades-old brittle pipes under seismic and traffic stress",
        "Deferred maintenance and sparse pressure metering",
        "Slow citizen-to-utility dispatch workflows for street bursts"
      ],
      currentGaps: [
        "Utilities detect leaks weeks late via billing drops instead of live acoustics",
        "Residents reporting street leaks rarely see status or repair priority",
        "Small towns can't afford enterprise SCADA sensor deployments"
      ],
      projectAngles: [
        { type: "Software", idea: "Household water-meter photo tracker that spots hidden toilet/pipe leaks." },
        { type: "Data/AI", idea: "Open acoustic classifier using phone mic clips near valves to flag hiss patterns." },
        { type: "Hardware", idea: "Clamp-on non-invasive flow/vibration sensor for community water tanks." },
        { type: "Community", idea: "Public leak-repair leaderboard estimating liters saved per patched report." }
      ],
      tags: ["water-loss", "infrastructure", "iot", "cities"],
      sourceName: "World Bank Water",
      sourceUrl: "https://www.worldbank.org/en/topic/water",
      origin: "curated",
      updatedAt: "2026-12-15T12:00:00Z"
    },
    {
      id: "p-rural-diagnostics",
      title: "Delayed Primary Health Triage in Underserved Rural Clinics",
      summary: "Remote clinics serving tens of thousands operate with limited doctors, paper records, and scarce diagnostic tools—leading to avoidable late detection of malaria, anemia, and maternal risk.",
      category: "health",
      region: "Sub-Saharan Africa",
      locationName: "Rural Uganda, Ghana & Malawi",
      lat: 0.35,
      lon: 32.58,
      urgency: "critical",
      difficulty: "month",
      xp: 510,
      affectedScale: "400M+ lacking timely care",
      affectedCount: 400000000,
      rootCauses: [
        "Severe shortage of trained clinicians outside major cities",
        "Unreliable internet blocks cloud-based medical software",
        "Fragmented paper logs prevent follow-up for maternal & chronic care"
      ],
      currentGaps: [
        "Community health workers need ultra-fast, offline symptom-triage checklists",
        "Supply stockouts of basic medicine go unnoticed until shelves are empty",
        "Local-language voice guidance for caregivers after clinic visits is rare"
      ],
      projectAngles: [
        { type: "Software", idea: "Offline-first PWA triage & immunization reminder tool for health workers." },
        { type: "Data/AI", idea: "Lightweight on-device rapid-test strip reader preventing misread lines." },
        { type: "Hardware", idea: "Battery-backed vaccine fridge logger with SMS temperature breach alert." },
        { type: "Community", idea: "Low-bandwidth clinic stock-exchange dashboard to balance regional meds." }
      ],
      tags: ["healthcare", "offline-ai", "maternal-health", "rural"],
      sourceName: "WHO Primary Health",
      sourceUrl: "https://www.who.int/health-topics/primary-health-care",
      origin: "curated",
      updatedAt: "2026-12-14T09:15:00Z"
    },
    {
      id: "p-ewaste-recovery",
      title: "Exploding E-Waste & Lost Repairability of Everyday Electronics",
      summary: "Over 62 million metric tons of e-waste are generated annually, leaking toxic lead and mercury while throwing away billions in salvageable lithium, copper, and working boards.",
      category: "waste",
      region: "East & Southeast Asia",
      locationName: "Global South & Urban Hubs",
      lat: 14.60,
      lon: 120.98,
      urgency: "high",
      difficulty: "weekend",
      xp: 340,
      affectedScale: "62M tonnes e-waste/yr",
      affectedCount: 120000000,
      rootCauses: [
        "Glued assemblies and unavailable spare parts shorten device life",
        "Confusing local drop-off rules keep broken tech stuffed in drawers",
        "Informal dismantlers face toxic fumes without safe sorting tools"
      ],
      currentGaps: [
        "Everyday owners can't easily tell whether a gadget is fixable, donatable, or recyclable",
        "Local repair cafés lack a shared inventory of salvaged spare components",
        "Small batteries are routinely tossed into household trash, sparking fires"
      ],
      projectAngles: [
        { type: "Software", idea: "Snap-a-device repair vs. donate vs. recycle router with local drop-off pins." },
        { type: "Data/AI", idea: "Open spare-parts compatibility graph built from repair manuals & teardowns." },
        { type: "Community", idea: "Campus/neighborhood 'Broken Tech Swap' board pairing tinkerers with donors." },
        { type: "Hardware", idea: "Simple open-source Li-ion cell tester & capacity labeler for safe reuse." }
      ],
      tags: ["circular-economy", "repair", "e-waste", "sustainability"],
      sourceName: "UN Global E-Waste Monitor",
      sourceUrl: "https://ewastemonitor.info/",
      origin: "curated",
      updatedAt: "2026-12-13T18:00:00Z"
    },
    {
      id: "p-offline-learning",
      title: "The Homework & Digital Literacy Gap in Low-Bandwidth Schools",
      summary: "Hundreds of millions of students attend schools with unstable electricity and no broadband—meaning modern AI tutors, interactive STEM labs, and coding tools completely bypass them.",
      category: "education",
      region: "South Asia",
      locationName: "Rural India, Nepal & Andes",
      lat: 25.59,
      lon: 85.13,
      urgency: "high",
      difficulty: "weekend",
      xp: 350,
      affectedScale: "760M youth offline",
      affectedCount: 760000000,
      rootCauses: [
        "Heavy video-based edtech assumes unlimited high-speed data",
        "Most quality STEM content exists only in English",
        "Shared family phones limit quiet, focused study sessions"
      ],
      currentGaps: [
        "Ultra-tiny (<2MB) interactive STEM simulations that run offline are scarce",
        "Teachers lack 5-minute printable quiz generators aligned to local syllabi",
        "Micro-skill pathways for real local jobs need bite-sized audio formats"
      ],
      projectAngles: [
        { type: "Software", idea: "Single-file offline HTML STEM lab bundle shareable via Bluetooth/USB." },
        { type: "Data/AI", idea: "Local-language flashcard & reading-story generator exporting printable sheets." },
        { type: "Hardware", idea: "Pocket Raspberry Pi Wi-Fi library box running solar lessons for 30 tablets." },
        { type: "Community", idea: "Peer micro-tutoring board matching 15-min volunteer Q&A via SMS/voice." }
      ],
      tags: ["edtech", "offline", "multilingual", "stem"],
      sourceName: "UNESCO Connectivity",
      sourceUrl: "https://www.unesco.org/en/digital-education",
      origin: "curated",
      updatedAt: "2026-12-12T07:45:00Z"
    },
    {
      id: "p-air-quality-exposure",
      title: "Invisible Neighborhood Air Pollution & Asthma Flare-Ups",
      summary: "Nine in ten people breathe air exceeding WHO limits, yet block-level PM2.5 exposure near schools, highways, and construction sites remains invisible to families making daily commute choices.",
      category: "urban",
      region: "East & Southeast Asia",
      locationName: "Jakarta, Hanoi, Lahore & Warsaw",
      lat: -6.21,
      lon: 106.85,
      urgency: "critical",
      difficulty: "week",
      xp: 410,
      affectedScale: "90% of global population",
      affectedCount: 900000000,
      rootCauses: [
        "Traffic congestion, crop burning, coal power, and unregulated dust",
        "Official monitors sit miles apart on rooftops instead of street breathing height",
        "No low-friction nudge connecting air quality to school recess or commute timing"
      ],
      currentGaps: [
        "Clean-air walking/biking routes rarely factor in live pollution plumes",
        "Low-cost DIY purifier build guides need clear localized filter sourcing",
        "Parents lack simple weekly 'lung budget' reports for their neighborhood"
      ],
      projectAngles: [
        { type: "Software", idea: "Commute time-shifter that picks the lowest-PM2.5 departure window." },
        { type: "Hardware", idea: "Open-source $25 window PM2.5 logger + traffic-light LED desk indicator." },
        { type: "Data/AI", idea: "Wind + satellite aerosol forecast pinpointing smoke drift 24h early." },
        { type: "Community", idea: "School-gate idling tracker & DIY Corsi-Rosenthal air purifier build kit." }
      ],
      tags: ["air-quality", "health", "sensors", "commute"],
      sourceName: "WHO Air Quality",
      sourceUrl: "https://www.who.int/health-topics/air-pollution",
      origin: "curated",
      updatedAt: "2026-12-17T16:10:00Z"
    },
    {
      id: "p-wildfire-smoke-prep",
      title: "Accelerating Wildfires & Last-Mile Evacuation Confusion",
      summary: "Longer, drier fire seasons push intense blazes straight into suburban edges where residents struggle with conflicting social-media rumors, jammed roads, and unready go-bags.",
      category: "crisis",
      region: "North America",
      locationName: "California, BC, Greece & Australia",
      lat: 38.58,
      lon: -121.49,
      urgency: "high",
      difficulty: "week",
      xp: 400,
      affectedScale: "340M hectares burned/yr",
      affectedCount: 85000000,
      rootCauses: [
        "Hotter droughts drying forests and brush earlier each year",
        "Expanding wildland-urban housing interfaces with single exit roads",
        "Fragmented county alert portals using inconsistent zone names"
      ],
      currentGaps: [
        "Residents often don't know their backup evacuation route if Hwy 1 closes",
        "Elderly, disabled, and pet-owning households lack pre-arranged buddy plans",
        "Smoke-safe shelter capacity updates lag hours behind rapid wind shifts"
      ],
      projectAngles: [
        { type: "Software", idea: "5-minute household wildfire readiness checklist & offline route card." },
        { type: "Data/AI", idea: "Unified NASA FIRMS + wind overlay showing smoke arrival & ember risk." },
        { type: "Community", idea: "Neighborhood 'evac buddy' matcher pairing drivers with car-free elders." },
        { type: "Hardware", idea: "Solar perimeter smoke-camera edge alert node for rural trailheads." }
      ],
      tags: ["wildfire", "evacuation", "nasa-data", "safety"],
      sourceName: "NASA EONET / FIRMS",
      sourceUrl: "https://firms.modaps.eosdis.nasa.gov/",
      origin: "curated",
      updatedAt: "2026-12-18T05:00:00Z"
    },
    {
      id: "p-energy-microgrid",
      title: "Energy Poverty & Unreliable Mini-Grids for Small Businesses",
      summary: "Hundreds of millions still lack dependable daytime electricity—forcing clinics, tailors, and welders to rely on pricey, polluting diesel generators that stall local livelihoods.",
      category: "energy",
      region: "Sub-Saharan Africa",
      locationName: "Ethiopia, Zambia & Rural Pakistan",
      lat: 9.03,
      lon: 38.74,
      urgency: "high",
      difficulty: "month",
      xp: 470,
      affectedScale: "675M without electricity",
      affectedCount: 675000000,
      rootCauses: [
        "High cost of extending centralized grid poles to sparse rural communities",
        "Unbalanced peak loads trip fragile solar microgrids during evenings",
        "Opaque pay-as-you-go financing keeps productive equipment out of reach"
      ],
      currentGaps: [
        "Simple load-scheduling UIs for village mini-grid operators are uncommon",
        "Small shopkeepers can't compare real diesel cost vs. solar battery payback",
        "Open maintenance diagnostics for common inverter faults are buried in PDFs"
      ],
      projectAngles: [
        { type: "Software", idea: "Diesel-vs-Solar payback calculator built for small shops & clinics." },
        { type: "Data/AI", idea: "Cloud-cover forecast scheduler advising battery charging & milling hours." },
        { type: "Hardware", idea: "Low-cost smart breaker deferring non-critical loads during battery dips." },
        { type: "Community", idea: "Visual step-by-step inverter fault troubleshooting guide for local techs." }
      ],
      tags: ["solar", "microgrid", "energy-access", "hardware"],
      sourceName: "IEA SDG7 Tracker",
      sourceUrl: "https://www.iea.org/reports/tracking-sdg7-the-energy-progress-report-2023",
      origin: "curated",
      updatedAt: "2026-12-11T11:30:00Z"
    },
    {
      id: "p-ocean-ghost-gear",
      title: "Ghost Fishing Gear & Coastal Microplastic Accumulation",
      summary: "Abandoned fishing nets and coastal plastic runoff kill marine life for decades, tangle coral reefs, and pollute local fisheries—yet cleanup crews lack reliable tide-aware hotspot maps.",
      category: "waste",
      region: "Oceania",
      locationName: "Coral Triangle, Pacific & Mediterranean",
      lat: -8.65,
      lon: 115.22,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 310,
      affectedScale: "11M tonnes plastic/yr",
      affectedCount: 95000000,
      rootCauses: [
        "Lost or discarded synthetic fishing gear with no recovery incentive",
        "River mouths funneling uncollected single-use packaging into coastal eddies",
        "Scattered volunteer cleanups lacking shared drift/hotspot data"
      ],
      currentGaps: [
        "Boaters and divers lack a 2-tap ghost-net pin synced with drift prediction",
        "Collected ocean plastic lacks transparent batch tracking to local recyclers",
        "Small island towns need low-cost coastal trash-boom placement plans"
      ],
      projectAngles: [
        { type: "Software", idea: "Marine debris & ghost-net pinboard with tide-corrected pickup alerts." },
        { type: "Data/AI", idea: "Drift simulator combining currents + wind to predict beaching zones." },
        { type: "Community", idea: "Verified 'net-to-value' bounty ledger rewarding fishers who return gear." },
        { type: "Hardware", idea: "DIY river-mouth trash boom sensor alerting when collection net is full." }
      ],
      tags: ["oceans", "plastic", "conservation", "mapping"],
      sourceName: "UNEP Marine Litter",
      sourceUrl: "https://www.unep.org/topics/ocean-seas-and-coasts/ecosystem-degradation-pollution/plastic-pollution",
      origin: "curated",
      updatedAt: "2026-12-10T15:00:00Z"
    },
    {
      id: "p-senior-isolation",
      title: "Urban Loneliness & Silent Emergency Risks Among Solo Seniors",
      summary: "Aging populations across Europe, Japan, and North America increasingly live alone—driving severe mental health decline, cognitive isolation, and delayed help after falls.",
      category: "health",
      region: "Europe",
      locationName: "Tokyo, London, Berlin & Toronto",
      lat: 51.51,
      lon: -0.13,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 320,
      affectedScale: "1 in 4 older adults",
      affectedCount: 280000000,
      rootCauses: [
        "Shrinking multi-generational households and dispersed families",
        "Digital interfaces built for young eyes, hands, and habits",
        "Stigma and friction around asking neighbors for small everyday favors"
      ],
      currentGaps: [
        "Non-intrusive daily check-in tools that feel warm—not like medical surveillance",
        "Hyperlocal intergenerational skill-swaps (stories, tutoring, gardening)",
        "Accessible call-verification helpers supporting seniors during confusing phone calls"
      ],
      projectAngles: [
        { type: "Software", idea: "One-button 'Morning Coffee Check-In' that pings family only when missed." },
        { type: "Community", idea: "Neighborhood audio-story swap pairing teens with elders to archive history." },
        { type: "Data/AI", idea: "Simple voice/SMS scam-check helper where seniors verify suspicious calls." },
        { type: "Hardware", idea: "Ambient glowing lamp that softly pulses when a loved one taps theirs." }
      ],
      tags: ["mental-health", "aging", "accessibility", "community"],
      sourceName: "WHO Social Connection",
      sourceUrl: "https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/social-isolation-and-loneliness",
      origin: "curated",
      updatedAt: "2026-12-09T09:00:00Z"
    },
    {
      id: "p-misinfo-verification",
      title: "Deepfake Scams & Disaster Rumors Eroding Public Trust",
      summary: "During elections, health alerts, and extreme weather, AI-generated rumors and voice scams spread faster than fact-checks—causing panic, financial loss, and ignored safety orders.",
      category: "digital",
      region: "Global",
      locationName: "Global Messaging Networks",
      lat: 48.86,
      lon: 2.35,
      urgency: "high",
      difficulty: "week",
      xp: 390,
      affectedScale: "2B+ messaging users",
      affectedCount: 2000000000,
      rootCauses: [
        "Zero-cost synthetic audio/images outpacing human verification speed",
        "Closed encrypted chat apps hide viral rumor clusters from journalists",
        "Fact-checks are long essays nobody reads before hitting 'Forward'"
      ],
      currentGaps: [
        "Instant 3-second 'verify before you forward' UX inside everyday chats",
        "Provenance checks explained in calm, plain, non-partisan language",
        "Quick crisis-rumor debunk cards built for local radio & community groups"
      ],
      projectAngles: [
        { type: "Software", idea: "Forward-to-verify chat bot returning source lineage & 2-line evidence card." },
        { type: "Data/AI", idea: "Browser extension highlighting altered metadata, recycled photos & urgency bait." },
        { type: "Education", idea: "5-minute interactive 'Spot the Scam / Deepfake' challenge game for families." },
        { type: "Community", idea: "Verified emergency-broadcast ledger with signed municipal checksum links." }
      ],
      tags: ["trust", "media-literacy", "ai-safety", "scams"],
      sourceName: "WEF Global Risks",
      sourceUrl: "https://www.weforum.org/publications/global-risks-report-2024/",
      origin: "curated",
      updatedAt: "2026-12-16T20:00:00Z"
    },
    {
      id: "p-drought-soil",
      title: "Small-Farm Drought Stress & Unpredictable Irrigation Timing",
      summary: "Erratic rainfall and receding groundwater force farmers to guess when to irrigate—either wasting scarce aquifer water or watching drought-stressed yields collapse mid-season.",
      category: "food",
      region: "Middle East & North Africa",
      locationName: "Morocco, Jordan & Tunisia",
      lat: 31.79,
      lon: -7.09,
      urgency: "high",
      difficulty: "month",
      xp: 450,
      affectedScale: "3.2B in water-stressed ag",
      affectedCount: 320000000,
      rootCauses: [
        "Multi-year rainfall deficits depleting shallow wells and reservoirs",
        "Flood irrigation losing up to half of water to evaporation",
        "Commercial precision-ag sensors are far too expensive for small plots"
      ],
      currentGaps: [
        "Zero-hardware soil moisture advice blending satellite + weather data",
        "Simple drip-irrigation scheduling cards usable in offline field conditions",
        "Peer knowledge sharing on drought-tolerant native cover crops"
      ],
      projectAngles: [
        { type: "Software", idea: "Plot-boundary irrigation advisor pulling free Sentinel moisture + forecast." },
        { type: "Hardware", idea: "$8 DIY capacitive soil probe with solar e-ink moisture bar." },
        { type: "Data/AI", idea: "Crop-stress anomaly detector alerting before yellowing becomes irreversible." },
        { type: "Community", idea: "Local water-sharing schedule & rainwater-harvesting build calculator." }
      ],
      tags: ["drought", "agriculture", "water-saving", "satellite"],
      sourceName: "FAO Water Scarcity",
      sourceUrl: "https://www.fao.org/land-water/water/water-scarcity/en/",
      origin: "curated",
      updatedAt: "2026-12-12T13:15:00Z"
    },
    {
      id: "p-transit-accessibility",
      title: "Hidden Barriers in Daily Navigation for Wheelchair & Low-Vision Users",
      summary: "A broken station elevator, missing curb ramp, or blocked sidewalk turns a 15-minute trip into an impossible detour—yet mainstream maps rarely show real-time accessibility status.",
      category: "urban",
      region: "North America",
      locationName: "NYC, London, Tokyo & São Paulo",
      lat: 40.71,
      lon: -74.01,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 330,
      affectedScale: "1.3B people w/ disabilities",
      affectedCount: 1300000000,
      rootCauses: [
        "Mapping platforms optimize for cars first and smooth pavements last",
        "Elevator outage feeds are buried, outdated, or missing APIs",
        "Temporary construction detours rarely deploy tactile or step-free signs"
      ],
      currentGaps: [
        "Crowdsourced photo-verified curb-ramp & slope quality maps",
        "Instant audio hazard alerts for broken tactile paving or blocked ramps",
        "Unified city elevator uptime tracker holding transit agencies accountable"
      ],
      projectAngles: [
        { type: "Software", idea: "Step-free micro-router factoring slope grade, curb cuts & live elevator status." },
        { type: "Data/AI", idea: "Street-view + phone accelerometer detector mapping cracked/steep sidewalks." },
        { type: "Community", idea: "1-tap 'Blocked Ramp' civic reporting tool generating city 311 emails." },
        { type: "Education", idea: "Accessibility audit game rewarding students for mapping campus doors/ramps." }
      ],
      tags: ["accessibility", "transit", "mapping", "civic-tech"],
      sourceName: "WHO Disability Report",
      sourceUrl: "https://www.who.int/health-topics/disability",
      origin: "curated",
      updatedAt: "2026-12-14T17:40:00Z"
    },
    {
      id: "p-displacement-aid",
      title: "Chaotic Information Access for Displaced Families & Relief Workers",
      summary: "People fleeing conflict or disasters face dozens of changing WhatsApp rumors about shelters, clinic hours, legal documents, and safe borders—wasting precious energy and risking harm.",
      category: "crisis",
      region: "Middle East & North Africa",
      locationName: "Sudan, Gaza, Levant & Horn",
      lat: 15.50,
      lon: 32.56,
      urgency: "critical",
      difficulty: "week",
      xp: 460,
      affectedScale: "120M+ forcibly displaced",
      affectedCount: 120000000,
      rootCauses: [
        "Rapidly shifting service locations across fragmented NGO agencies",
        "Language barriers, dead batteries, and intermittent connectivity",
        "Outdated PDF directories impossible to skim on small phones"
      ],
      currentGaps: [
        "Tiny (<50KB) timestamped service cards showing 'verified open today'",
        "Offline encrypted pocket vault for critical family IDs & prescriptions",
        "Simple multilingual voice lookup for legal aid & medical clinic directions"
      ],
      projectAngles: [
        { type: "Software", idea: "Ultra-lightweight offline service directory updated via tiny diff payloads." },
        { type: "Software", idea: "Zero-knowledge offline document/medicine locker with QR emergency recovery." },
        { type: "Data/AI", idea: "Deduplicator turning messy NGO Telegram posts into structured open hours." },
        { type: "Community", idea: "Solar charging kiosk map + verified safe-transit checkpoint status board." }
      ],
      tags: ["humanitarian", "offline", "crisis-info", "multilingual"],
      sourceName: "UNHCR Global Trends",
      sourceUrl: "https://www.unhcr.org/global-trends",
      origin: "curated",
      updatedAt: "2026-12-18T02:00:00Z"
    },
    {
      id: "p-deforestation-monitoring",
      title: "Illegal Logging & Slow Detection in Tropical Rainforest Buffers",
      summary: "Small unauthorized clearings quietly eat into biodiversity corridors weeks before periodic satellite reviews spot them—making rapid local ranger verification nearly impossible.",
      category: "climate",
      region: "Latin America",
      locationName: "Amazon, Congo & Borneo Basins",
      lat: -3.47,
      lon: -62.21,
      urgency: "high",
      difficulty: "month",
      xp: 490,
      affectedScale: "10M hectares forest/yr",
      affectedCount: 110000000,
      rootCauses: [
        "Dense cloud cover hides illegal roads from optical satellite imagery",
        "Underfunded local ranger teams cover massive territories",
        "Weak traceability linking cleared timber/cattle back to buyers"
      ],
      currentGaps: [
        "Accessible radar-based alert viewers for non-GIS community guardians",
        "Offline GPS field-verification kits capturing tamper-evident evidence",
        "Consumer supply-chain lookups flagging deforestation-free sourcing"
      ],
      projectAngles: [
        { type: "Data/AI", idea: "Radar change-detection alert digest simplifying weekly canopy loss polygons." },
        { type: "Hardware", idea: "Weatherproof canopy sound recorder detecting chainsaws/engines via tinyML." },
        { type: "Software", idea: "Offline patrol route app capturing timestamped, hashed field photos." },
        { type: "Community", idea: "Adopt-a-hectare live biodiversity monitor funding local indigenous rangers." }
      ],
      tags: ["rainforest", "biodiversity", "tinyml", "satellite"],
      sourceName: "Global Forest Watch",
      sourceUrl: "https://www.globalforestwatch.org/",
      origin: "curated",
      updatedAt: "2026-12-08T10:00:00Z"
    },
    {
      id: "p-clean-cooking",
      title: "Indoor Smoke Poisoning From Biomass Cooking Stoves",
      summary: "Over 2.3 billion people still cook over open wood, dung, or charcoal fires—exposing families (especially women and children) to daily indoor smoke equal to hundreds of cigarettes.",
      category: "energy",
      region: "South Asia",
      locationName: "Rural South Asia & Africa",
      lat: 27.71,
      lon: 85.32,
      urgency: "moderate",
      difficulty: "month",
      xp: 380,
      affectedScale: "2.3B people exposed",
      affectedCount: 230000000,
      rootCauses: [
        "Upfront cost of induction/LPG/improved stoves exceeds monthly cashflow",
        "Fuelwood appears 'free' despite massive health and time burdens",
        "Poorly designed stoves fail to match local cookware and recipes"
      ],
      currentGaps: [
        "Household-friendly payback & health-risk visualizers for switching fuels",
        "Micro-financing group trackers connecting clean-cookstove co-ops",
        "Open maintenance/repair guides extending improved stove lifespan"
      ],
      projectAngles: [
        { type: "Software", idea: "Fuel-spend vs. clean-stove savings calculator with local recipe estimates." },
        { type: "Hardware", idea: "Low-cost chimney draft/smoke indicator prompting safer kitchen ventilation." },
        { type: "Community", idea: "Village micro-savings tracker unlocking bulk clean-stove discounts." },
        { type: "Data/AI", idea: "Carbon-credit transparency ledger proving real household cookstove use." }
      ],
      tags: ["clean-cooking", "health", "energy", "fintech"],
      sourceName: "IEA Clean Cooking",
      sourceUrl: "https://www.iea.org/reports/a-vision-for-clean-cooking-access-for-all",
      origin: "curated",
      updatedAt: "2026-12-07T12:30:00Z"
    },
    {
      id: "p-tech-web-perf",
      title: "Bloated Web Apps, Slow Mobile Loads & Heavy Battery Drain",
      summary: "Modern web apps routinely ship megabytes of unused JavaScript, blocking scripts, and unoptimized images—making everyday sites painfully slow on budget phones and weak mobile networks.",
      category: "tech",
      region: "Global",
      locationName: "Web, Mobile & Emerging Markets",
      lat: 37.77,
      lon: -122.42,
      urgency: "high",
      difficulty: "weekend",
      xp: 370,
      affectedScale: "3B+ budget-phone users",
      affectedCount: 300000000,
      rootCauses: [
        "Teams import massive libraries for tiny helper functions without auditing bundle impact",
        "Uncompressed images, auto-play media, and layout shifts stall mobile rendering",
        "Developers test on flagship laptops over fiber instead of throttled 3G hardware"
      ],
      currentGaps: [
        "Visual 'bundle weight vs. feature value' inspectors for solo builders and students",
        "Dead-simple image/font optimization checklists with instant before/after metrics",
        "Lightweight performance budget monitors catching slowdowns before deployment"
      ],
      projectAngles: [
        { type: "DevTools", idea: "Bundle-size & Core Web Vitals budget checker explaining every KB in plain English." },
        { type: "Software", idea: "Browser extension simulating slow 3G + showing which scripts eat CPU/battery." },
        { type: "Data/AI", idea: "Automated page-weight report turning Lighthouse JSON into a ranked 5-step fix list." },
        { type: "Systems", idea: "Zero-config image & asset compression CLI targeting sub-200KB landing pages." }
      ],
      tags: ["performance", "webdev", "accessibility", "devtools"],
      sourceName: "Web Almanac / HTTP Archive",
      sourceUrl: "https://almanac.httparchive.org/",
      origin: "curated",
      updatedAt: "2026-12-19T06:00:00Z"
    },
    {
      id: "p-tech-ai-hallucinations",
      title: "AI Hallucinations, Fake Citations & Silent Logic Bugs in Production",
      summary: "Teams increasingly ship LLM-generated code, research summaries, and support replies without reliable automated verification—causing broken URLs, subtle logic mistakes, and eroded trust.",
      category: "tech",
      region: "Global",
      locationName: "Enterprise, Dev & Research Stacks",
      lat: 47.61,
      lon: -122.33,
      urgency: "high",
      difficulty: "week",
      xp: 410,
      affectedScale: "Hundreds of millions of users",
      affectedCount: 300000000,
      rootCauses: [
        "Probabilistic text generation prioritizes fluent phrasing over factual grounding",
        "No standard lightweight check verifies citations, API signatures, or numbers",
        "Review fatigue makes humans skim confident-sounding mistakes"
      ],
      currentGaps: [
        "Fast browser/IDE checkers validating every URL, citation, or package name mentioned",
        "Domain-specific eval suites solo builders can run locally in under 60 seconds",
        "Clear uncertainty highlighting showing *which sentence* lacks grounding"
      ],
      projectAngles: [
        { type: "Software", idea: "Citation verifier highlighting fabricated links, fake DOIs, and dead docs." },
        { type: "DevTools", idea: "IDE linter verifying AI-suggested packages and API methods actually exist." },
        { type: "Data/AI", idea: "Claim-by-claim grounding scorer outputting pass/warn/fail badges." },
        { type: "Community", idea: "Open benchmark suite of real-world coding/fact traps for local models." }
      ],
      tags: ["ai-reliability", "llm", "verification", "devtools"],
      sourceName: "Stanford HAI / AI Reliability",
      sourceUrl: "https://hai.stanford.edu/",
      origin: "curated",
      updatedAt: "2026-12-19T04:00:00Z"
    },
    {
      id: "p-tech-cloud-waste",
      title: "Runaway Cloud Costs & Invisible Compute Carbon Waste",
      summary: "Startups and enterprises routinely waste 25–40% of their cloud spend on forgotten staging servers, idle GPUs, oversized databases, and unoptimized CI pipelines—burning money and grid energy.",
      category: "tech",
      region: "North America",
      locationName: "AWS, GCP, Azure & Self-Hosted",
      lat: 39.04,
      lon: -77.49,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 330,
      affectedScale: "$100B+ wasted compute/yr",
      affectedCount: 20000000,
      rootCauses: [
        "Complex multi-service cloud billing hides cost spikes until month-end",
        "Preview environments & test clusters stay alive 24/7 after PR merges",
        "Small teams lack a FinOps engineer to right-size containers or queries"
      ],
      currentGaps: [
        "Plain-English bill explainers mapping cost spikes straight to commits/endpoints",
        "Zero-setup idle-resource detectors with safe auto-sleep schedules",
        "Carbon-aware batch job schedulers shifting heavy builds to greener grid hours"
      ],
      projectAngles: [
        { type: "Software", idea: "Cloud bill CSV analyzer uncovering idle waste & suggesting quick savings." },
        { type: "DevTools", idea: "PR comment bot estimating database query or Docker image size bloat." },
        { type: "Data/AI", idea: "Carbon-aware CI runner delaying non-urgent jobs for low-emission hours." },
        { type: "Systems", idea: "Lightweight auto-hibernation proxy for staging & hobby containers." }
      ],
      tags: ["cloud", "finops", "green-tech", "devops"],
      sourceName: "FinOps Foundation",
      sourceUrl: "https://www.finops.org/",
      origin: "curated",
      updatedAt: "2026-12-18T11:00:00Z"
    },
    {
      id: "p-tech-oss-burnout",
      title: "Open-Source Maintainer Burnout & Critical Infrastructure Bus Factor",
      summary: "Billions of dollars of global software depend on tiny libraries maintained by 1–2 unpaid volunteers drowning in spam PRs, urgent bug reports, and missing documentation.",
      category: "tech",
      region: "Europe",
      locationName: "Global GitHub & GitLab",
      lat: 52.52,
      lon: 13.40,
      urgency: "high",
      difficulty: "week",
      xp: 380,
      affectedScale: "96% of commercial codebases",
      affectedCount: 40000000,
      rootCauses: [
        "Floods of duplicate issues, low-effort AI PRs, and impatient user demands",
        "No easy way to match first-time contributors to well-scoped maintenance tasks",
        "Companies extract massive value without spotting single-maintainer risk"
      ],
      currentGaps: [
        "Smart issue triage helpers that deduplicate & request missing repro steps kindly",
        "Bus-factor health dashboards surfacing critical dependencies needing co-maintainers",
        "Guided 'good first issue' sandboxes that verify fixes automatically"
      ],
      projectAngles: [
        { type: "Software", idea: "Repo 'Bus Factor' & maintainer-health scorecard for any GitHub URL." },
        { type: "Data/AI", idea: "Duplicate-issue matcher & polite minimal-repro checklist generator." },
        { type: "DevTools", idea: "Browser extension surfacing unmaintained critical packages on GitHub." },
        { type: "Community", idea: "Micro-bounty matcher pairing learners with tiny docs/test tasks." }
      ],
      tags: ["open-source", "github", "devtools", "community"],
      sourceName: "OpenSSF Scorecard",
      sourceUrl: "https://scorecard.dev/",
      origin: "curated",
      updatedAt: "2026-12-17T19:00:00Z"
    },
    {
      id: "p-tech-data-interop",
      title: "Broken Data Portability & Messy Cross-Tool Spreadsheets/APIs",
      summary: "Small teams, students, and researchers burn hours manually cleaning inconsistent CSVs, fixing date/encoding mismatches, and re-typing records between incompatible apps.",
      category: "tech",
      region: "East & Southeast Asia",
      locationName: "SaaS, Research & Ops Teams",
      lat: 35.68,
      lon: 139.69,
      urgency: "high",
      difficulty: "weekend",
      xp: 360,
      affectedScale: "100M+ spreadsheet & API users",
      affectedCount: 100000000,
      rootCauses: [
        "Every tool exports slightly different column names, date formats, and nested JSON shapes",
        "Non-technical users have no safe visual preview before running bulk imports",
        "Broken migrations fail silently on row 4,812 with cryptic error codes"
      ],
      currentGaps: [
        "Zero-install browser CSV/JSON cleaners detecting duplicates, date drift & bad types",
        "Interactive schema mappers letting users drag columns once and save a reusable recipe",
        "Human-friendly diff views comparing 'before vs. after' cleanup transformations"
      ],
      projectAngles: [
        { type: "Software", idea: "Local-only CSV/JSON Doctor that normalizes dates, trims duplicates & previews diffs." },
        { type: "DevTools", idea: "Visual JSON-to-schema converter generating TypeScript types, SQL & test mocks." },
        { type: "Data/AI", idea: "Plain-English column matcher auto-mapping messy imports to a target template." },
        { type: "Workflow", idea: "Reusable import-recipe builder turning one-off cleanups into 1-click scripts." }
      ],
      tags: ["data-tools", "productivity", "automation", "devtools"],
      sourceName: "Frictionless Data",
      sourceUrl: "https://frictionlessdata.io/",
      origin: "curated",
      updatedAt: "2026-12-15T09:00:00Z"
    },
    {
      id: "p-tech-flaky-ci",
      title: "Slow, Flaky CI/CD Pipelines & Debugging Context Overload",
      summary: "Engineering teams lose hours every day re-running nondeterministic tests, digging through 20,000-line crash logs, and waiting on uncached monorepo builds.",
      category: "tech",
      region: "Global",
      locationName: "Modern Engineering Teams",
      lat: 43.65,
      lon: -79.38,
      urgency: "moderate",
      difficulty: "weekend",
      xp: 320,
      affectedScale: "28M+ developers worldwide",
      affectedCount: 28000000,
      rootCauses: [
        "Timing race conditions, shared test state, and brittle external mocks",
        "Raw CI logs bury 1 real error inside thousands of warning lines",
        "Lack of automatic flake-quarantine metrics hides repeat offenders"
      ],
      currentGaps: [
        "Zero-config log distillers surfacing the root stack trace in 3 lines",
        "Lightweight flaky-test scoreboards tracking pass-rate drift over time",
        "Local reproduction scripts that isolate a failing CI step cleanly"
      ],
      projectAngles: [
        { type: "DevTools", idea: "Drag-and-drop CI log parser distilling 10k lines into root cause + fix hint." },
        { type: "Software", idea: "Flaky-test heatmap dashboard parsing JUnit XML across recent builds." },
        { type: "Systems", idea: "Smart test-impact selector running only specs touched by a git diff." },
        { type: "Data/AI", idea: "Build-time regression watcher alerting when a PR slows CI by >20%." }
      ],
      tags: ["devops", "testing", "productivity", "devtools"],
      sourceName: "DORA State of DevOps",
      sourceUrl: "https://dora.dev/",
      origin: "curated",
      updatedAt: "2026-12-14T15:00:00Z"
    },
    {
      id: "p-tech-offline-local-ai",
      title: "Heavy Cloud Dependency & Lack of Fast Local-First Productivity Apps",
      summary: "Students, writers, doctors, and small teams rely on slow cloud subscriptions that stall offline, lose formatting, and lock personal documents inside proprietary silos.",
      category: "tech",
      region: "Europe",
      locationName: "Research, Education & SMBs",
      lat: 47.37,
      lon: 8.54,
      urgency: "high",
      difficulty: "week",
      xp: 390,
      affectedScale: "1B+ knowledge workers",
      affectedCount: 150000000,
      rootCauses: [
        "Web apps assume permanent fast internet and paid cloud APIs",
        "Local-first and offline tools often require clunky CLI installs",
        "Vendor lock-in traps notes and research inside non-portable formats"
      ],
      currentGaps: [
        "Instant offline-ready study, note, and PDF Q&A tools running right in the browser",
        "One-click export/sync bridges keeping data in clean Markdown, JSON, or SQLite",
        "Lightweight local search across thousands of personal files with zero setup"
      ],
      projectAngles: [
        { type: "Software", idea: "Offline Markdown + PDF study hub with instant full-text search & flashcards." },
        { type: "Data/AI", idea: "Local document summarizer running directly in browser/desktop with zero cloud." },
        { type: "DevTools", idea: "Portable workspace backup/migration tool exporting clean open formats." },
        { type: "Workflow", idea: "Offline-first kanban + scratchpad syncing cleanly whenever Wi-Fi returns." }
      ],
      tags: ["local-first", "offline", "productivity", "open-formats"],
      sourceName: "Local-First Software",
      sourceUrl: "https://www.inkandswitch.com/local-first/",
      origin: "curated",
      updatedAt: "2026-12-16T10:00:00Z"
    },
    {
      id: "p-tech-legacy-debt",
      title: "Fragile Legacy Codebases & Missing System Documentation",
      summary: "Banks, hospitals, transit agencies, and SMEs still run critical operations on undocumented decade-old code where one small edit breaks five invisible workflows.",
      category: "tech",
      region: "South Asia",
      locationName: "Enterprise, FinTech & GovTech",
      lat: 12.97,
      lon: 77.59,
      urgency: "moderate",
      difficulty: "month",
      xp: 440,
      affectedScale: "$1.5T+ annual tech debt cost",
      affectedCount: 60000000,
      rootCauses: [
        "Rapid feature shipping leaves architecture diagrams outdated within weeks",
        "High developer turnover drains tribal knowledge about edge cases",
        "Lack of characterization tests makes safe refactoring feel terrifying"
      ],
      currentGaps: [
        "Auto-generated live architecture & call-flow maps directly from repo ASTs",
        "Onboarding 'codebase tour' generators highlighting the 5 hottest files",
        "Simple API contract drift detectors catching silent breaking changes"
      ],
      projectAngles: [
        { type: "DevTools", idea: "Repo-to-Mermaid architecture map highlighting coupling hotspots." },
        { type: "Software", idea: "Git history explorer showing which files change together & who knows them." },
        { type: "Data/AI", idea: "Interactive 'First-Day Dev Tour' generator explaining core request flows." },
        { type: "Systems", idea: "Shadow-traffic diff checker verifying refactored APIs match legacy outputs." }
      ],
      tags: ["architecture", "documentation", "refactoring", "devtools"],
      sourceName: "CISQ Software Quality",
      sourceUrl: "https://www.it-cisq.org/",
      origin: "curated",
      updatedAt: "2026-12-13T12:00:00Z"
    }
  ],

  // Simplified realistic continent & major landmass polygons in [lon, lat]
  // Projected onto the SVG using the same equirectangular formula as real problem pins!
  worldPolygons: [
    // North America
    [[-168,66],[-162,70],[-140,70],[-124,69],[-110,68],[-95,70],[-82,66],[-78,60],[-66,58],[-55,52],[-60,46],[-66,44],[-70,42],[-75,38],[-81,31],[-80,25],[-83,26],[-85,30],[-94,29],[-97,26],[-96,20],[-90,21],[-87,18],[-84,12],[-79,9],[-82,8],[-88,13],[-93,15],[-102,18],[-106,22],[-112,28],[-114,32],[-117,32],[-121,35],[-124,41],[-125,49],[-132,54],[-140,60],[-150,60],[-160,56],[-166,61]],
    // Greenland
    [[-52,60],[-42,61],[-35,66],[-20,71],[-18,78],[-24,82],[-42,83],[-60,81],[-70,76],[-60,70],[-53,65]],
    // Cuba / Caribbean hint
    [[-85,22],[-79,23],[-74,20],[-78,20],[-84,21]],
    // South America
    [[-79,9],[-74,11],[-68,11],[-61,10],[-51,3],[-45,-3],[-35,-6],[-35,-10],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-60,-39],[-65,-43],[-67,-50],[-68,-55],[-74,-52],[-75,-45],[-72,-35],[-70,-22],[-77,-12],[-81,-5],[-79,2]],
    // Europe
    [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[6,53],[9,55],[10,58],[5,61],[12,67],[20,70],[30,70],[40,67],[42,60],[36,54],[30,48],[38,45],[36,41],[28,41],[26,38],[22,37],[19,40],[14,45],[12,41],[16,38],[10,43],[5,43],[0,39],[-5,36]],
    // UK & Ireland
    [[-6,50],[1,51],[2,53],[-1,55],[-3,58],[-6,57],[-5,53]],
    [[-10,52],[-6,52],[-6,55],[-10,54]],
    // Iceland
    [[-24,64],[-18,63.5],[-14,65],[-16,66.5],[-23,66]],
    // Africa
    [[-17,15],[-16,22],[-12,28],[-6,35],[3,37],[10,37],[15,32],[25,31],[32,31],[35,25],[40,18],[43,12],[51,12],[49,6],[41,-1],[40,-10],[35,-20],[32,-26],[28,-33],[19,-34],[15,-27],[12,-17],[11,-6],[9,4],[2,6],[-4,5],[-10,5],[-15,10]],
    // Madagascar
    [[44,-25],[47,-25],[50,-15],[49,-12],[45,-16],[44,-21]],
    // Eurasia / Asia
    [[36,41],[42,41],[44,45],[40,52],[42,60],[40,67],[55,70],[72,72],[90,74],[110,73],[130,72],[152,70],[175,66],[168,60],[160,55],[155,51],[142,54],[136,46],[130,42],[127,36],[122,39],[119,35],[122,30],[118,24],[110,20],[108,15],[109,11],[104,10],[101,13],[103,6],[104,2],[100,4],[98,11],[96,17],[90,22],[85,19],[80,10],[77,8],[73,16],[69,22],[62,25],[56,26],[50,29],[48,25],[54,24],[59,22],[52,16],[44,13],[40,20],[35,29],[36,36]],
    // Japan
    [[130,31],[134,34],[140,36],[142,40],[144,44],[140,43],[138,37],[132,33]],
    // Philippines
    [[120,14],[122,18],[124,14],[126,7],[122,7],[120,10]],
    // Indonesia (Sumatra, Java, Borneo, Sulawesi/Papua hint)
    [[95,5],[100,1],[105,-5],[103,-6],[97,-1]],
    [[106,-6],[114,-8],[113,-9],[106,-7]],
    [[109,1],[116,6],[119,1],[116,-3],[110,-3]],
    [[132,-2],[141,-2],[148,-7],[150,-10],[142,-9],[134,-5]],
    // Sri Lanka
    [[80,9],[82,7],[80.5,5.9],[79.7,7.5]],
    // Australia
    [[114,-22],[122,-17],[130,-12],[136,-12],[141,-17],[145,-15],[150,-22],[153,-28],[151,-34],[147,-38],[141,-38],[136,-35],[130,-32],[122,-34],[115,-34],[113,-26]],
    // Tasmania
    [[145,-41],[148,-41],[147,-43.5],[145,-43]],
    // New Zealand
    [[173,-35],[178,-38],[175,-41],[172,-40]],
    [[167,-46],[170,-46],[173,-41],[169,-42]]
  ],

  regionCenters: {
    "North America": { lat: 42, lon: -100 },
    "Latin America": { lat: -14, lon: -60 },
    "Europe": { lat: 51, lon: 14 },
    "Sub-Saharan Africa": { lat: 2, lon: 22 },
    "Middle East & North Africa": { lat: 26, lon: 28 },
    "South Asia": { lat: 22, lon: 80 },
    "East & Southeast Asia": { lat: 18, lon: 112 },
    "Oceania": { lat: -24, lon: 136 },
    "Global": { lat: 15, lon: 0 }
  }
};
