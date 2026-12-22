// TerraQuest — Interactive SVG World Problem Map
// Renders simplified real-coordinate landmasses and plots curated + live problem pins.

(function () {
  const WIDTH = 1000;
  const HEIGHT = 470;
  const LAT_MAX = 84;
  const LAT_MIN = -58;

  function project(lon, lat) {
    const clampedLon = Math.max(-180, Math.min(180, Number(lon) || 0));
    const clampedLat = Math.max(LAT_MIN, Math.min(LAT_MAX, Number(lat) || 0));
    const x = ((clampedLon + 180) / 360) * WIDTH;
    const y = ((LAT_MAX - clampedLat) / (LAT_MAX - LAT_MIN)) * HEIGHT;
    return [x, y];
  }

  function polyToPath(coords) {
    if (!coords || !coords.length) return "";
    return coords
      .map((pt, i) => {
        const [x, y] = project(pt[0], pt[1]);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ") + " Z";
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderGraticule() {
    let lines = "";
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x1, y1] = project(lon, LAT_MAX);
      const [x2, y2] = project(lon, LAT_MIN);
      lines += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="map-grid-line" />`;
    }
    for (let lat = -40; lat <= 60; lat += 20) {
      const [x1, y1] = project(-180, lat);
      const [x2, y2] = project(180, lat);
      const isEq = lat === 0 ? " map-equator" : "";
      lines += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="map-grid-line${isEq}" />`;
    }
    return lines;
  }

  function renderWorldMap(container, options) {
    if (!container) return;
    const {
      problems = [],
      activeQuestProblemIds = new Set(),
      selectedCategory = "all",
      selectedRegion = "all",
      onPinClick = null,
      onRegionClick = null
    } = options || {};

    const landPaths = (window.TQ_DATA.worldPolygons || [])
      .map((poly) => `<path d="${polyToPath(poly)}" class="map-land" />`)
      .join("");

    // Slight jitter for overlapping pins at the exact same coordinates
    const seenCoords = {};
    const pinsHtml = problems
      .filter((p) => {
        if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
        if (selectedRegion !== "all" && p.region !== selectedRegion) return false;
        return typeof p.lat === "number" && typeof p.lon === "number";
      })
      .map((p) => {
        const key = `${Math.round(p.lon / 2)}:${Math.round(p.lat / 2)}`;
        const count = seenCoords[key] || 0;
        seenCoords[key] = count + 1;
        const angle = count * 2.1;
        const radiusOffset = count > 0 ? 1.8 + Math.min(count, 4) * 0.6 : 0;
        const [rawX, rawY] = project(p.lon, p.lat);
        const x = rawX + Math.cos(angle) * radiusOffset * 6;
        const y = rawY + Math.sin(angle) * radiusOffset * 5;
        const urg = window.TQ_DATA.urgencies[p.urgency] || window.TQ_DATA.urgencies.moderate;
        const isQuest = activeQuestProblemIds.has(p.id);
        const isLive = p.origin === "live";
        const r = p.urgency === "critical" ? 7 : p.urgency === "high" ? 6 : 5;

        return `
          <g class="map-pin ${p.urgency === "critical" ? "is-critical" : ""} ${isQuest ? "is-quest" : ""} ${isLive ? "is-live" : ""}"
             data-problem-id="${escapeAttr(p.id)}"
             transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})"
             tabindex="0"
             role="button"
             aria-label="${escapeAttr(p.title)} (${escapeAttr(urg.label)})">
            <circle class="map-pin-pulse" r="${r + 4}" fill="none" stroke="${urg.color}" stroke-width="1.6" />
            ${isQuest ? `<circle class="map-pin-quest-ring" r="${r + 7}" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3 2.5" />` : ""}
            <circle class="map-pin-core" r="${r}" fill="${urg.color}" stroke="var(--map-pin-stroke)" stroke-width="1.8" />
            <circle r="2" fill="#fff" opacity="0.9" />
          </g>
        `;
      })
      .join("");

    // Subtle clickable region labels
    const regionCounts = {};
    problems.forEach((p) => {
      regionCounts[p.region] = (regionCounts[p.region] || 0) + 1;
    });

    const labelCoords = [
      { region: "North America", lon: -102, lat: 46 },
      { region: "Latin America", lon: -61, lat: -15 },
      { region: "Europe", lon: 14, lat: 53 },
      { region: "Sub-Saharan Africa", lon: 22, lat: 0 },
      { region: "Middle East & North Africa", lon: 24, lat: 24 },
      { region: "South Asia", lon: 78, lat: 21 },
      { region: "East & Southeast Asia", lon: 112, lat: 28 },
      { region: "Oceania", lon: 135, lat: -25 }
    ];

    const labelsHtml = labelCoords
      .map((item) => {
        const [x, y] = project(item.lon, item.lat);
        const cnt = regionCounts[item.region] || 0;
        const active = selectedRegion === item.region ? "is-selected" : "";
        const shortName = item.region
          .replace("Middle East & North Africa", "MENA")
          .replace("Sub-Saharan Africa", "Africa")
          .replace("East & Southeast Asia", "E & SE Asia");
        return `
          <g class="map-region-label ${active}" data-region="${escapeAttr(item.region)}" transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
            <text text-anchor="middle" dy="0">${escapeAttr(shortName)}${cnt ? ` · ${cnt}` : ""}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="world-map-wrap">
        <svg viewBox="0 0 ${WIDTH} ${HEIGHT}" class="world-map-svg" preserveAspectRatio="xMidYMid meet" aria-label="Interactive global problem map">
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stop-color="var(--accent-soft)" stop-opacity="0.65" />
              <stop offset="100%" stop-color="transparent" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#mapGlow)" rx="12" />
          <g class="map-graticule">${renderGraticule()}</g>
          <g class="map-continents">${landPaths}</g>
          <g class="map-labels">${labelsHtml}</g>
          <g class="map-pins">${pinsHtml}</g>
        </svg>
        <div class="map-tooltip" hidden></div>
      </div>
    `;

    const wrap = container.querySelector(".world-map-wrap");
    const tooltip = container.querySelector(".map-tooltip");
    const byId = new Map(problems.map((p) => [p.id, p]));

    function showTooltip(pinEl, problem) {
      const urg = window.TQ_DATA.urgencies[problem.urgency] || window.TQ_DATA.urgencies.moderate;
      const cat = window.TQ_DATA.categories.find((c) => c.id === problem.category);
      const isQuest = activeQuestProblemIds.has(problem.id);
      tooltip.innerHTML = `
        <div class="tt-top">
          <span class="tt-dot" style="background:${urg.color}"></span>
          <span class="tt-urg" style="color:${urg.color}">${urg.label}</span>
          ${problem.origin === "live" ? `<span class="tt-live">LIVE</span>` : ""}
          ${isQuest ? `<span class="tt-quest">ACTIVE QUEST</span>` : ""}
        </div>
        <div class="tt-title">${escapeAttr(problem.title)}</div>
        <div class="tt-meta">${escapeAttr(problem.locationName || problem.region)} · ${escapeAttr(cat ? cat.name : problem.category)} · +${problem.xp} XP</div>
      `;
      tooltip.hidden = false;

      const wrapRect = wrap.getBoundingClientRect();
      const pinRect = pinEl.getBoundingClientRect();
      const tipRect = tooltip.getBoundingClientRect();
      let left = pinRect.left - wrapRect.left + pinRect.width / 2 - tipRect.width / 2;
      let top = pinRect.top - wrapRect.top - tipRect.height - 12;
      left = Math.max(8, Math.min(wrapRect.width - tipRect.width - 8, left));
      if (top < 8) {
        top = pinRect.bottom - wrapRect.top + 12;
      }
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    }

    container.querySelectorAll(".map-pin").forEach((pinEl) => {
      const pid = pinEl.getAttribute("data-problem-id");
      const problem = byId.get(pid);
      if (!problem) return;

      pinEl.addEventListener("mouseenter", () => showTooltip(pinEl, problem));
      pinEl.addEventListener("focus", () => showTooltip(pinEl, problem));
      pinEl.addEventListener("mouseleave", () => { tooltip.hidden = true; });
      pinEl.addEventListener("blur", () => { tooltip.hidden = true; });
      pinEl.addEventListener("click", () => {
        if (onPinClick) onPinClick(problem);
      });
      pinEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (onPinClick) onPinClick(problem);
        }
      });
    });

    container.querySelectorAll(".map-region-label").forEach((labelEl) => {
      labelEl.addEventListener("click", () => {
        const reg = labelEl.getAttribute("data-region");
        if (onRegionClick) onRegionClick(reg);
      });
    });
  }

  window.TQ_MAP = { renderWorldMap, project };
})();
