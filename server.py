#!/usr/bin/env python3
"""
TerraQuest Local Server & Live Global Problem Feed Aggregator.
Zero external packages required (uses Python 3 standard library only).

Run:
    python server.py
Then open:
    http://127.0.0.1:8080
"""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import time
import urllib.error
import urllib.request
import webbrowser
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent
CACHE_FILE = ROOT_DIR / ".live_cache.json"
CACHE_TTL_SECONDS = 600  # 10 minutes
USER_AGENT = "TerraQuest/1.0 (Local Real-World Problem Tracker)"

_mem_cache: dict[str, Any] = {"ts": 0, "payload": None}


def strip_html(text: str) -> str:
    if not text:
        return ""
    cleaned = re.sub(r"<[^>]+>", " ", text)
    cleaned = html.unescape(cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def fetch_url(url: str, timeout: int = 8) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def infer_region(lat: float | None, lon: float | None) -> str:
    if lat is None or lon is None:
        return "Global"
    if lon < -30:
        return "North America" if lat >= 14 else "Latin America"
    if -30 <= lon < 60:
        if lat >= 35:
            return "Europe"
        if lat >= 14:
            return "Middle East & North Africa"
        return "Sub-Saharan Africa"
    if 60 <= lon < 95:
        return "South Asia" if lat >= 5 else "Oceania"
    if lon >= 95:
        return "Oceania" if lat < -10 else "East & Southeast Asia"
    return "Global"


def make_id(prefix: str, seed: str) -> str:
    digest = hashlib.sha1(seed.encode("utf-8", errors="ignore")).hexdigest()[:10]
    return f"live_{prefix}_{digest}"


def fetch_nasa_eonet() -> list[dict[str, Any]]:
    raw = fetch_url("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=10")
    data = json.loads(raw.decode("utf-8"))
    events = data.get("events", [])
    items: list[dict[str, Any]] = []

    cat_map = {
        "wildfires": ("climate", "high", ["wildfire", "climate", "nasa-eonet"]),
        "severeStorms": ("crisis", "critical", ["storm", "disaster", "early-warning"]),
        "floods": ("water", "critical", ["flood", "water", "early-warning"]),
        "drought": ("climate", "high", ["drought", "agriculture", "water"]),
        "volcanoes": ("crisis", "high", ["volcano", "geohazard", "safety"]),
        "seaLakeIce": ("climate", "moderate", ["ice", "oceans", "climate"]),
    }

    for ev in events:
        title = str(ev.get("title") or "").strip()
        if not title:
            continue
        geoms = ev.get("geometry") or []
        last_geom = geoms[-1] if geoms else {}
        coords = last_geom.get("coordinates")
        lat = lon = None
        if isinstance(coords, list) and len(coords) >= 2 and isinstance(coords[0], (int, float)):
            lon, lat = float(coords[0]), float(coords[1])

        ev_cats = ev.get("categories") or []
        ev_cat_id = ev_cats[0].get("id", "") if ev_cats else ""
        ev_cat_title = ev_cats[0].get("title", "Environmental Event") if ev_cats else "Environmental Event"
        domain, urgency, tags = cat_map.get(ev_cat_id, ("climate", "moderate", ["environment", "nasa-eonet"]))
        updated = last_geom.get("date") or datetime.now(timezone.utc).isoformat()
        src_url = (ev.get("sources") or [{}])[0].get("url") or ev.get("link") or "https://eonet.gsfc.nasa.gov/"

        items.append({
            "id": make_id("eonet", str(ev.get("id") or title)),
            "title": title,
            "summary": f"Active NASA EONET natural event ({ev_cat_title}). Explore how hyperlocal alerts, mapping, or resilience tools could reduce harm for nearby communities.",
            "category": domain,
            "region": infer_region(lat, lon),
            "locationName": ev_cat_title,
            "lat": lat if lat is not None else 15.0,
            "lon": lon if lon is not None else 0.0,
            "urgency": urgency,
            "difficulty": "weekend" if urgency != "critical" else "week",
            "xp": 410 if urgency == "critical" else 340,
            "affectedScale": "Active live event",
            "affectedCount": 500000 if urgency == "critical" else 150000,
            "rootCauses": [f"Ongoing {ev_cat_title.lower()} tracked via satellite earth observation."],
            "currentGaps": ["Turning raw satellite detections into fast, localized citizen guidance."],
            "projectAngles": [
                {"type": "Software", "idea": "SMS/PWA preparedness alert showing nearest shelters & safe routes."},
                {"type": "Data/AI", "idea": "Automated impact summary combining live satellite pins with local population."}
            ],
            "tags": tags,
            "sourceName": "NASA EONET",
            "sourceUrl": src_url,
            "origin": "live",
            "updatedAt": updated,
        })
    return items


def fetch_gdacs_rss() -> list[dict[str, Any]]:
    raw = fetch_url("https://www.gdacs.org/xml/rss.xml")
    root = ET.fromstring(raw)
    items: list[dict[str, Any]] = []
    ns = {"geo": "http://www.w3.org/2003/01/geo/wgs84_pos#", "gdacs": "http://www.gdacs.org"}

    for node in root.findall("./channel/item")[:10]:
        title = strip_html(node.findtext("title") or "")
        desc = strip_html(node.findtext("description") or "")
        link = (node.findtext("link") or "https://www.gdacs.org/").strip()
        if not title:
            continue

        lat_txt = node.findtext("geo:lat", namespaces=ns)
        lon_txt = node.findtext("geo:long", namespaces=ns)
        lat = float(lat_txt) if lat_txt else None
        lon = float(lon_txt) if lon_txt else None
        alert = (node.findtext("gdacs:alertlevel", namespaces=ns) or "Green").lower()
        country = strip_html(node.findtext("gdacs:country", namespaces=ns) or "")

        urgency = "critical" if alert == "red" else "high" if alert == "orange" else "moderate"
        lower_t = title.lower()
        category = "water" if "flood" in lower_t or "drought" in lower_t else "crisis"

        items.append({
            "id": make_id("gdacs", link or title),
            "title": title,
            "summary": desc[:320] if desc else "Live disaster alert tracked by the Global Disaster Alert and Coordination System.",
            "category": category,
            "region": infer_region(lat, lon),
            "locationName": country or infer_region(lat, lon),
            "lat": lat if lat is not None else 12.0,
            "lon": lon if lon is not None else 10.0,
            "urgency": urgency,
            "difficulty": "week" if urgency == "critical" else "weekend",
            "xp": 450 if urgency == "critical" else 360,
            "affectedScale": f"GDACS {alert.title()} Alert",
            "affectedCount": 800000 if urgency == "critical" else 250000,
            "rootCauses": ["Rapid-onset natural hazard requiring timely coordination and shelter logistics."],
            "currentGaps": ["Low-bandwidth status updates and missing-person / supply matching in affected zones."],
            "projectAngles": [
                {"type": "Software", "idea": "Offline-friendly community check-in & supply-needs pinboard."},
                {"type": "Data/AI", "idea": "Damage-triage briefing digest turning alert feeds into volunteer checklists."}
            ],
            "tags": ["gdacs", "disaster", alert],
            "sourceName": "GDACS Alert",
            "sourceUrl": link,
            "origin": "live",
            "updatedAt": datetime.now(timezone.utc).isoformat(),
        })
    return items


def fetch_rss_feed(url: str, category: str, source_label: str, default_coords: tuple[float, float], limit: int = 5) -> list[dict[str, Any]]:
    raw = fetch_url(url)
    root = ET.fromstring(raw)
    items: list[dict[str, Any]] = []
    for idx, node in enumerate(root.findall("./channel/item")[:limit]):
        title = strip_html(node.findtext("title") or "")
        desc = strip_html(node.findtext("description") or "")
        link = (node.findtext("link") or url).strip()
        if not title:
            continue
        lower = f"{title} {desc}".lower()
        inferred_cat = category
        if any(k in lower for k in ["water", "flood", "drought", "rain", "sanitation"]):
            inferred_cat = "water"
        elif any(k in lower for k in ["health", "disease", "vaccine", "hospital", "virus", "outbreak", "malaria"]):
            inferred_cat = "health"
        elif any(k in lower for k in ["food", "crop", "farm", "hunger", "famine"]):
            inferred_cat = "food"
        elif any(k in lower for k in ["energy", "solar", "power", "battery", "grid"]):
            inferred_cat = "energy"
        elif any(k in lower for k in ["plastic", "ocean", "waste", "recycling"]):
            inferred_cat = "waste"
        elif any(k in lower for k in ["climate", "heat", "wildfire", "carbon", "emission", "storm"]):
            inferred_cat = "climate"

        items.append({
            "id": make_id(source_label.lower().replace(" ", "_"), link or title),
            "title": title,
            "summary": desc[:320] if desc else f"Live global update from {source_label}.",
            "category": inferred_cat,
            "region": "Global",
            "locationName": source_label,
            "lat": default_coords[0] + (idx - 2) * 4.5,
            "lon": default_coords[1] + (idx - 2) * 11.0,
            "urgency": "high" if inferred_cat in ("health", "water", "crisis") else "moderate",
            "difficulty": "week",
            "xp": 340,
            "affectedScale": "Global issue",
            "affectedCount": 300000,
            "rootCauses": [f"Reported in live {source_label} global monitoring."],
            "currentGaps": ["Turning emerging news signals into practical software, hardware, or community tools."],
            "projectAngles": [
                {"type": "Software", "idea": "Focused public tracker or alert tool translating this issue into local action."},
                {"type": "Community", "idea": "Open dataset or plain-language guide helping affected groups respond faster."}
            ],
            "tags": ["live-news", inferred_cat, "global"],
            "sourceName": source_label,
            "sourceUrl": link,
            "origin": "live",
            "updatedAt": datetime.now(timezone.utc).isoformat(),
        })
    return items


CYBER_BLOCK_RE = re.compile(
    r"\b(cyber\w*|cve-\d{4}|vulnerabilit\w*|exploit\w*|ransomware|malware|phishing|botnet|zero[- ]day|ddos|breach\w*|pentest\w*|infosec|appsec|devsecops|trojan|spyware|sql injection|xss|csrf|ssrf|rce|auth bypass|credential|backdoor|hacker\s*news\s*hack|cisa|owasp)\b",
    re.IGNORECASE,
)


def is_cybersecurity_topic(*parts: str) -> bool:
    combined = " ".join(str(p or "") for p in parts)
    return bool(CYBER_BLOCK_RE.search(combined))


def fetch_devto_engineering() -> list[dict[str, Any]]:
    raw = fetch_url("https://dev.to/api/articles?tag=webdev&top=7&per_page=14")
    articles = json.loads(raw.decode("utf-8"))
    items: list[dict[str, Any]] = []
    for idx, a in enumerate(articles):
        title = strip_html(str(a.get("title") or ""))
        desc = strip_html(str(a.get("description") or ""))
        tags = a.get("tag_list") or []
        if isinstance(tags, str):
            tags = [t.strip() for t in tags.split(",") if t.strip()]
        if not title or is_cybersecurity_topic(title, desc, " ".join(tags)):
            continue
        url = str(a.get("url") or "https://dev.to/").strip()
        aid = str(a.get("id") or title)
        items.append({
            "id": make_id("devto", aid),
            "title": title,
            "summary": desc[:320] if desc else "Trending software engineering & developer workflow topic from DEV Community.",
            "category": "tech",
            "region": "Global",
            "locationName": "DEV Community",
            "lat": 32.0 + (idx % 3) * 8.0,
            "lon": -105.0 + idx * 24.0,
            "urgency": "moderate",
            "difficulty": "weekend",
            "xp": 320,
            "affectedScale": f"{a.get('public_reactions_count', 0)} reactions · {a.get('comments_count', 0)} comments",
            "affectedCount": 120000,
            "rootCauses": ["Active developer workflow, architecture, or tooling topic trending this week."],
            "currentGaps": ["Opportunity to build a focused companion tool, template, or interactive demo."],
            "projectAngles": [
                {"type": "Software", "idea": "Build a clean, practical web tool applying or simplifying this concept."},
                {"type": "DevTools", "idea": "Create a minimal starter template or CLI utility solving the core friction."}
            ],
            "tags": ["devto", "engineering", "webdev"] + [str(t) for t in tags[:2]],
            "sourceName": "DEV Community",
            "sourceUrl": url,
            "origin": "live",
            "updatedAt": a.get("published_at") or datetime.now(timezone.utc).isoformat(),
        })
        if len(items) >= 6:
            break
    return items


def fetch_hn_tech_problems() -> list[dict[str, Any]]:
    raw = fetch_url("https://hn.algolia.com/api/v1/search_by_date?tags=ask_hn&hitsPerPage=24")
    data = json.loads(raw.decode("utf-8"))
    hits = data.get("hits", [])
    items: list[dict[str, Any]] = []
    for idx, h in enumerate(hits):
        title = strip_html(str(h.get("title") or ""))
        story_text = strip_html(str(h.get("story_text") or ""))
        if not title or is_cybersecurity_topic(title, story_text):
            continue
        oid = str(h.get("objectID") or title)
        url = f"https://news.ycombinator.com/item?id={oid}"
        items.append({
            "id": make_id("hn", oid),
            "title": title,
            "summary": story_text[:320] if story_text else "Live technical question/pain point shared by builders on Hacker News (Ask HN).",
            "category": "tech",
            "region": "Global",
            "locationName": "Hacker News (Ask HN)",
            "lat": 24.0 + (idx % 4) * 7.0,
            "lon": -40.0 + idx * 14.0,
            "urgency": "moderate",
            "difficulty": "weekend",
            "xp": 310,
            "affectedScale": f"{h.get('num_comments', 0)} comments · {h.get('points', 0)} pts",
            "affectedCount": 100000,
            "rootCauses": ["Community-reported engineering, tooling, or product friction point."],
            "currentGaps": ["Opportunity to prototype a clean open-source tool or focused SaaS fix."],
            "projectAngles": [
                {"type": "Software", "idea": "Build a minimal working prototype solving the exact friction described."},
                {"type": "DevTools", "idea": "Ship a CLI/browser extension addressing the most upvoted pain point in thread."}
            ],
            "tags": ["hacker-news", "engineering", "devtools", "idea-mining"],
            "sourceName": "Hacker News",
            "sourceUrl": url,
            "origin": "live",
            "updatedAt": h.get("created_at") or datetime.now(timezone.utc).isoformat(),
        })
        if len(items) >= 6:
            break
    return items


def get_live_payload() -> dict[str, Any]:
    now = time.time()
    if _mem_cache["payload"] and (now - _mem_cache["ts"]) < CACHE_TTL_SECONDS:
        return {**_mem_cache["payload"], "cached": True}

    if CACHE_FILE.exists():
        try:
            disk = json.loads(CACHE_FILE.read_text(encoding="utf-8"))
            if now - disk.get("_ts", 0) < CACHE_TTL_SECONDS:
                payload = {k: v for k, v in disk.items() if k != "_ts"}
                _mem_cache["ts"] = disk["_ts"]
                _mem_cache["payload"] = payload
                return {**payload, "cached": True}
        except Exception:
            pass

    all_items: list[dict[str, Any]] = []
    sources: dict[str, dict[str, Any]] = {}

    fetchers = [
        ("nasa_eonet", fetch_nasa_eonet),
        ("gdacs", fetch_gdacs_rss),
        (
            "who_news",
            lambda: fetch_rss_feed(
                "https://www.who.int/rss-feeds/news-english.xml",
                "health",
                "WHO News",
                (14.0, 22.0),
                limit=5,
            ),
        ),
        (
            "bbc_science",
            lambda: fetch_rss_feed(
                "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
                "climate",
                "BBC Science",
                (44.0, -8.0),
                limit=5,
            ),
        ),
        ("devto_eng", fetch_devto_engineering),
        ("hn_tech", fetch_hn_tech_problems),
    ]

    for name, fn in fetchers:
        try:
            chunk = fn()
            all_items.extend(chunk)
            sources[name] = {"ok": True, "count": len(chunk)}
        except Exception as exc:
            sources[name] = {"ok": False, "count": 0, "error": str(exc)[:140]}

    # Deduplicate by id
    seen: set[str] = set()
    deduped: list[dict[str, Any]] = []
    for item in all_items:
        if item["id"] in seen:
            continue
        seen.add(item["id"])
        deduped.append(item)

    payload = {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "items": deduped,
        "sources": sources,
        "cached": False,
    }

    if deduped:
        _mem_cache["ts"] = now
        _mem_cache["payload"] = payload
        try:
            CACHE_FILE.write_text(json.dumps({**payload, "_ts": now}, indent=2), encoding="utf-8")
        except Exception:
            pass

    return payload


class TerraQuestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def do_GET(self):
        if self.path.split("?")[0] == "/api/live":
            payload = get_live_payload()
            body = json.dumps(payload).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if self.path.split("?")[0] == "/api/health":
            body = json.dumps({"ok": True, "app": "TerraQuest"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        super().do_GET()

    def log_message(self, format: str, *args):
        print(f"[TerraQuest] {format % args}")


def main():
    port = int(os.environ.get("PORT", "8080"))
    host = os.environ.get("HOST", "127.0.0.1")
    url = f"http://{host}:{port}"
    server = ThreadingHTTPServer((host, port), TerraQuestHandler)
    print(f"TerraQuest is running at {url}")
    print("Press Ctrl+C to stop.")
    if os.environ.get("NO_OPEN") != "1":
        try:
            webbrowser.open(url)
        except Exception:
            pass
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down TerraQuest server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
