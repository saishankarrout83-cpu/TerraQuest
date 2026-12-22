# TerraQuest — Global Problem Tracker & Builder Challenge Arena

Track real-world problems around the globe, collect structured project ideas, and turn urgent challenges into gamified builder sprints.

## Deploy Online (Pure Client-Side — Zero Backend Needed!)

TerraQuest runs **100% in the browser** and fetches **6 live CORS-enabled feeds** directly (**NASA EONET**, **USGS Earthquakes**, **BBC Science**, **DEV Community**, **Hacker News Ask HN**, and **GitHub `help-wanted` Issues** — cybersecurity excluded!).

### GitHub Pages (Recommended — Free Forever)
Includes `.nojekyll` and `.github/workflows/pages.yml` ready to go:
1. Push `d:\Websites\terraquest` to a GitHub repository (`main` branch).
2. Go to **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Your site automatically deploys to `https://<your-username>.github.io/<repo-name>/` with live auto-sync on load!

### Alternative: Netlify / Cloudflare Pages / Vercel
Drop the folder onto Netlify Drop, Cloudflare Pages, or Vercel — zero build command required, output directory `.`.

*(Optional: `server.py` and `api/live.js` remain included only if you ever want a server proxy later.)*

## What's Inside

- **Mission Control**: Daily spotlight challenge with +20% bonus XP, live builder rank/streak card, and an interactive **Global Problem Hotspot Map** where pins plot by real latitude/longitude.
- **World Radar**: Searchable, filterable catalog of **26 curated global & technical problem briefs** (AI Reliability, Web Performance, Data Interoperability, Cloud Waste, DevOps, Open-Source, Local-First Tools & Legacy Codebases — cybersecurity excluded) + your custom logged problems + **Live Signal Sync** pulling active events from **NASA EONET**, **GDACS**, **WHO News**, **BBC Science & Environment**, **DEV Community**, and **Hacker News (Ask HN)**.
- **Problem Dossier Drawer**: Deep context, root causes, unmet builder gaps, 1-click **Copy AI Prompt** (to paste straight into chat and solve together), and 1-click **Project Idea Starters** you can save directly to your vault.
- **Challenge Arena**: Turn any problem or featured **Boss Mission** into a timed sprint (`48h Jam`, `7-Day Build`, or `30-Day Launch`) with ticking countdown timers, customizable milestones, build logs, confetti celebrations, speed bonuses, and a copyable Markdown **Project Case Study** generator.
- **Idea Vault**: Pipeline Kanban board (`Spark → Researching → Prototyping → Shipped`), **Impact vs. Feasibility Quadrant Matrix**, and an interactive **Idea Spark Generator** to beat blank-page syndrome.
- **Rank & Badges**: XP progression across 10 levels, 12 unlockable achievement badges, domain mastery bars, a 30-day activity heatmap, and JSON backup export/import.

All progress is automatically saved in your browser's `localStorage`.
