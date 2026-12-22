(() => {
  // Daftarkan semua novel kamu di sini
  const NOVEL_LIBRARY = [
    { id: "kafka", label: "Kafka on the Shore", src: "data/kafka.js" },
    { id: "mockingbird", label: "To Kill a Mockingbird", src: "data/mockingbird.js" },
    { id: "prophet-song", label: "Prophet Song", src: "data/prophet-song.js" },
    { id: "moby-dick", label: "Moby Dick", src: "data/moby-dick.js" },
    { id: "kairos", label: "Kairos", src: "data/kairos.js" },
    { id: "iron_council", label: "Iron Council", src: "data/iron_council.js" }
  ];

  const fallbackColor = "#94a3b8";

  const svg = d3.select("#networkSvg");
  const novelSelect = document.getElementById("novelSelect");
  const filterBar = document.getElementById("factionFilters");
  const searchInput = document.getElementById("searchInput");
  const resetViewBtn = document.getElementById("resetViewBtn");

  const tabDetail = document.getElementById("tabDetail");
  const tabTimeline = document.getElementById("tabTimeline");
  const detailContent = document.getElementById("detailContent");
  const timelineContent = document.getElementById("timelineContent");
  const timelineList = document.getElementById("timelineList");

  const tooltipEl = document.createElement("div");
  tooltipEl.className = "node-tooltip";
  tooltipEl.setAttribute("role", "tooltip");
  document.body.appendChild(tooltipEl);

  const viewport = svg.append("g");
  const zoom = d3.zoom()
    .scaleExtent([0.4, 2.8])
    .on("zoom", (event) => viewport.attr("transform", event.transform));
  svg.call(zoom);

  let currentSimulation = null;
  let activeScript = null;

  function switchTab(tab) {
    const isDetail = tab === "detail";
    tabDetail.classList.toggle("active", isDetail);
    tabDetail.setAttribute("aria-selected", String(isDetail));
    tabTimeline.classList.toggle("active", !isDetail);
    tabTimeline.setAttribute("aria-selected", String(!isDetail));

    detailContent.hidden = !isDetail;
    timelineContent.hidden = isDetail;
    detailContent.classList.toggle("active", isDetail);
    timelineContent.classList.toggle("active", !isDetail);
  }

  tabDetail.addEventListener("click", () => switchTab("detail"));
  tabTimeline.addEventListener("click", () => switchTab("timeline"));

  function hideTooltip() {
    tooltipEl.classList.remove("visible");
  }

  function positionTooltip(clientX, clientY) {
    const offset = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let left = clientX + offset;
    let top = clientY + offset;

    if (left + rect.width > window.innerWidth - 12) left = clientX - rect.width - offset;
    if (top + rect.height > window.innerHeight - 12) top = clientY - rect.height - offset;

    tooltipEl.style.left = `${Math.max(12, left)}px`;
    tooltipEl.style.top = `${Math.max(12, top)}px`;
  }

  function renderNovelSelect() {
    novelSelect.innerHTML = "";
    NOVEL_LIBRARY.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.label;
      novelSelect.appendChild(opt);
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (activeScript) activeScript.remove();
      window.NOVEL_DATA = null;

      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(window.NOVEL_DATA || {});
      script.onerror = () => reject(new Error(`Gagal memuat ${src}`));
      document.body.appendChild(script);
      activeScript = script;
    });
  }

  function initGraph(rawData) {
    hideTooltip();
    if (currentSimulation) {
      currentSimulation.stop();
      currentSimulation = null;
    }
    viewport.selectAll("*").remove();
    svg.call(zoom.transform, d3.zoomIdentity);

    const safeData = rawData && typeof rawData === "object" ? rawData : {};
    const meta = safeData.meta && typeof safeData.meta === "object" ? safeData.meta : {};
    const factions = Array.isArray(safeData.factions) ? safeData.factions : [];
    const rawNodes = Array.isArray(safeData.nodes) ? safeData.nodes : [];
    const rawLinks = Array.isArray(safeData.links) ? safeData.links : [];
    const timeline = Array.isArray(safeData.timeline) ? safeData.timeline : [];

    if (!window.d3 || rawNodes.length === 0) {
      filterBar.innerHTML = "";
      detailContent.innerHTML = `<div class="empty-state"><h2>Data tidak ditemukan</h2><p>Pastikan file data novel memiliki daftar tokoh (nodes) yang valid.</p></div>`;
      timelineList.innerHTML = "";
      return;
    }

    const nodes = rawNodes.map((n) => ({ ...n }));
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));
    const factionMap = new Map(factions.map((f) => [f.id, f]));

    // Saring link agar hanya menghubungkan node yang benar-benar ada
    const links = rawLinks
      .map((l) => ({ ...l }))
      .filter((l) => {
        const sId = typeof l.source === "object" && l.source !== null ? l.source.id : l.source;
        const tId = typeof l.target === "object" && l.target !== null ? l.target.id : l.target;
        return nodeMap.has(sId) && nodeMap.has(tId);
      });

    // Update metadata halaman
    const titleText = meta.title || "Novel";
    const authorText = meta.author ? ` karya ${meta.author}` : "";
    const yearText = meta.year ? ` (${meta.year})` : "";
    document.title = `Jaringan Karakter & Timeline — ${titleText}`;
    document.getElementById("novelTitle").textContent = `${titleText} — Peta Jaringan & Timeline`;

    const subtitleTpl = meta.subtitle || `Visualisasi relasi {count} tokoh dalam novel${authorText}${yearText}`;
    document.getElementById("novelSubtitle").textContent = subtitleTpl.replace("{count}", nodes.length);
    document.getElementById("timelineIntro").textContent =
      meta.timelineIntro ||
      "Urutan peristiwa utama dalam novel. Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat di peta jaringan.";

    if (meta.accentColor) {
      document.documentElement.style.setProperty("--accent", meta.accentColor);
    } else {
      document.documentElement.style.setProperty("--accent", "#38bdf8");
    }

    const activeFactions = new Set(factions.map((f) => f.id));
    const coreFactionId = factionMap.has(meta.coreFactionId) ? meta.coreFactionId : factions[0]?.id;

    let selectedId = nodeMap.has(meta.defaultNodeId) ? meta.defaultNodeId : nodes[0].id;
    let activeTimelineId = null;
    let timelineHighlightSet = new Set();
    let query = searchInput.value.trim().toLowerCase();

    function getSize() {
      const rect = svg.node()?.getBoundingClientRect();
      return { width: rect?.width || 900, height: rect?.height || 620 };
    }

    function getFactionInfo(factionId) {
      return factionMap.get(factionId) || { label: factionId || "Lainnya", color: fallbackColor };
    }

    function endpointId(ep) {
      return typeof ep === "object" && ep !== null ? ep.id : ep;
    }

    function countRelations(nodeId) {
      return links.filter((l) => endpointId(l.source) === nodeId || endpointId(l.target) === nodeId).length;
    }

    function buildClusterCenters(w, h) {
      const centers = new Map();
      const cx = w / 2;
      const cy = h / 2;
      const rx = Math.min(w * 0.31, 300);
      const ry = Math.min(h * 0.31, 220);

      const nonCore = factions.filter((f) => f.id !== coreFactionId);
      if (coreFactionId) centers.set(coreFactionId, { x: cx, y: cy });

      nonCore.forEach((f, idx) => {
        const angle = (idx / Math.max(nonCore.length, 1)) * Math.PI * 2 - Math.PI / 2;
        centers.set(f.id, { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry });
      });
      return centers;
    }

    let sizeState = getSize();
    let clusterCenters = buildClusterCenters(sizeState.width, sizeState.height);

    function getClusterCenter(factionId) {
      return clusterCenters.get(factionId) || { x: sizeState.width / 2, y: sizeState.height / 2 };
    }

    function isSameFactionLink(l) {
      const s = nodeMap.get(endpointId(l.source));
      const t = nodeMap.get(endpointId(l.target));
      return s && t && s.faction === t.faction;
    }

    function isNodeVisible(node) {
      if (!node) return false;
      if (factions.length > 0 && !activeFactions.has(node.faction)) return false;
      if (!query) return true;
      return `${node.name || ""} ${node.role || ""} ${node.status || ""} ${node.summary || ""}`
        .toLowerCase()
        .includes(query);
    }

    function showTooltip(event, node) {
      if (!node || !isNodeVisible(node)) return;
      const faction = getFactionInfo(node.faction);
      tooltipEl.innerHTML = "";

      const top = document.createElement("div");
      top.className = "tooltip-top";
      const dot = document.createElement("span");
      dot.className = "tooltip-dot";
      dot.style.background = faction.color || fallbackColor;
      const fl = document.createElement("span");
      fl.className = "tooltip-faction";
      fl.textContent = faction.label;
      top.append(dot, fl);

      const name = document.createElement("h3");
      name.className = "tooltip-name";
      name.textContent = node.name || node.id;

      const role = document.createElement("p");
      role.className = "tooltip-role";
      role.textContent = node.role || "";

      const status = document.createElement("p");
      status.className = "tooltip-status";
      status.textContent = `Status: ${node.status || "-"}`;

      const summary = document.createElement("p");
      summary.className = "tooltip-summary";
      summary.textContent = node.summary || "";

      const footer = document.createElement("div");
      footer.className = "tooltip-footer";
      footer.textContent = `${countRelations(node.id)} relasi langsung · Klik untuk detail lengkap`;

      tooltipEl.append(top, name, role, status, summary, footer);
      tooltipEl.classList.add("visible");
      positionTooltip(event.clientX, event.clientY);
    }

    const groupLayer = viewport.append("g");
    const linkLayer = viewport.append("g");
    const linkLabelLayer = viewport.append("g");
    const nodeLayer = viewport.append("g");
    const nodeLabelLayer = viewport.append("g");

    const simulation = d3.forceSimulation(nodes)
      .force(
        "link",
        d3.forceLink(links)
          .id((d) => d.id)
          .distance((l) => (isSameFactionLink(l) ? 78 : 175))
          .strength((l) => (isSameFactionLink(l) ? 0.65 : 0.14))
      )
      .force("charge", d3.forceManyBody().strength(-270))
      .force("x", d3.forceX((d) => getClusterCenter(d.faction).x).strength(0.28))
      .force("y", d3.forceY((d) => getClusterCenter(d.faction).y).strength(0.28))
      .force("collide", d3.forceCollide().radius((d) => (d.importance || 12) + 20));

    currentSimulation = simulation;

    const groupHulls = groupLayer
      .selectAll("g.cluster-group")
      .data(factions)
      .join("g")
      .attr("class", "cluster-group");

    groupHulls.append("circle")
      .attr("fill", (d) => d.color || fallbackColor)
      .attr("fill-opacity", 0.06)
      .attr("stroke", (d) => d.color || fallbackColor)
      .attr("stroke-opacity", 0.28)
      .attr("stroke-width", 1.2)
      .attr("stroke-dasharray", "5,4");

    groupHulls.append("text")
      .attr("text-anchor", "middle")
      .attr("fill", (d) => d.color || fallbackColor)
      .attr("font-size", "11px")
      .attr("font-weight", "600")
      .attr("opacity", 0.85)
      .style("pointer-events", "none")
      .text((d) => d.label);

    const linkEls = linkLayer.selectAll("line").data(links).join("line").attr("stroke", "#475569").attr("stroke-width", 1.5);
    const linkLabelEls = linkLabelLayer.selectAll("text").data(links).join("text").attr("class", "link-label").attr("text-anchor", "middle").text((d) => d.type || "");

    const nodeEls = nodeLayer
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", (d) => d.importance || 12)
      .attr("fill", (d) => getFactionInfo(d.faction).color)
      .attr("stroke", "#0f1318")
      .attr("stroke-width", 2)
      .style("cursor", "pointer")
      .on("mouseenter", (event, d) => showTooltip(event, d))
      .on("mousemove", (event) => {
        if (tooltipEl.classList.contains("visible")) positionTooltip(event.clientX, event.clientY);
      })
      .on("mouseleave", hideTooltip)
      .on("click", (_, d) => {
        if (!isNodeVisible(d)) return;
        hideTooltip();
        activeTimelineId = null;
        timelineHighlightSet.clear();
        selectedId = d.id;
        renderTimeline();
        renderDetail(d);
        switchTab("detail");
        updateHighlight();
      })
      .call(
        d3.drag()
          .on("start", (event, d) => {
            if (!isNodeVisible(d)) return;
            hideTooltip();
            if (!event.active) simulation.alphaTarget(0.28).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d) => {
            if (!isNodeVisible(d)) return;
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    const nodeLabelEls = nodeLabelLayer
      .selectAll("text")
      .data(nodes)
      .join("text")
      .attr("class", "node-label")
      .attr("text-anchor", "middle")
      .attr("dy", (d) => (d.importance || 12) + 13)
      .text((d) => d.name || d.id);

    function renderFilterChips() {
      filterBar.innerHTML = "";
      factions.forEach((faction) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `chip ${activeFactions.has(faction.id) ? "active" : ""}`;
        btn.innerHTML = `<span class="chip-dot" style="background:${faction.color || fallbackColor}"></span>${faction.label}`;
        btn.addEventListener("click", () => {
          if (activeFactions.has(faction.id) && activeFactions.size > 1) activeFactions.delete(faction.id);
          else activeFactions.add(faction.id);
          hideTooltip();
          renderFilterChips();
          updateHighlight();
        });
        filterBar.appendChild(btn);
      });
    }

    function updateHighlight() {
      const isTimelineMode = activeTimelineId !== null && timelineHighlightSet.size > 0;
      const connected = new Set();

      if (isTimelineMode) {
        timelineHighlightSet.forEach((id) => connected.add(id));
      } else if (selectedId) {
        connected.add(selectedId);
        links.forEach((l) => {
          const s = endpointId(l.source);
          const t = endpointId(l.target);
          if (s === selectedId) connected.add(t);
          if (t === selectedId) connected.add(s);
        });
      }

      groupHulls.attr("opacity", (f) => (activeFactions.has(f.id) ? 1 : 0.12));

      nodeEls
        .attr("opacity", (d) => (!isNodeVisible(d) ? 0.1 : connected.size > 0 && !connected.has(d.id) ? 0.2 : 1))
        .style("pointer-events", (d) => (isNodeVisible(d) ? "auto" : "none"))
        .attr("stroke", (d) => (isTimelineMode && timelineHighlightSet.has(d.id) ? "#fbbf24" : d.id === selectedId && !isTimelineMode ? "#ffffff" : "#0f1318"))
        .attr("stroke-width", (d) => ((isTimelineMode && timelineHighlightSet.has(d.id)) || (d.id === selectedId && !isTimelineMode) ? 3.2 : 2));

      nodeLabelEls.attr("opacity", (d) => (!isNodeVisible(d) ? 0.1 : connected.size > 0 && !connected.has(d.id) ? 0.2 : 1));

      linkEls
        .attr("stroke", (l) => {
          const s = endpointId(l.source);
          const t = endpointId(l.target);
          if (isTimelineMode) return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? "#fbbf24" : "#475569";
          return s === selectedId || t === selectedId ? "#f8fafc" : "#475569";
        })
        .attr("stroke-opacity", (l) => {
          const s = endpointId(l.source);
          const t = endpointId(l.target);
          if (!isNodeVisible(nodeMap.get(s)) || !isNodeVisible(nodeMap.get(t))) return 0.05;
          if (isTimelineMode) return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? 0.9 : 0.12;
          return s === selectedId || t === selectedId ? 0.95 : 0.22;
        })
        .attr("stroke-width", (l) => {
          const s = endpointId(l.source);
          const t = endpointId(l.target);
          if (isTimelineMode) return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? 2.4 : 1.2;
          return s === selectedId || t === selectedId ? 2.4 : 1.3;
        });

      linkLabelEls.attr("opacity", (l) => {
        const s = endpointId(l.source);
        const t = endpointId(l.target);
        if (!isNodeVisible(nodeMap.get(s)) || !isNodeVisible(nodeMap.get(t))) return 0;
        if (isTimelineMode) return timelineHighlightSet.has(s) && timelineHighlightSet.has(t) ? 1 : 0;
        return s === selectedId || t === selectedId ? 1 : 0;
      });
    }

    function renderDetail(node) {
      if (!node) return;
      const faction = getFactionInfo(node.faction);
      const relations = links
        .filter((l) => endpointId(l.source) === node.id || endpointId(l.target) === node.id)
        .map((l) => {
          const otherId = endpointId(l.source) === node.id ? endpointId(l.target) : endpointId(l.source);
          return { other: nodeMap.get(otherId), type: l.type, detail: l.detail };
        })
        .filter((item) => Boolean(item.other));

      detailContent.innerHTML = "";
      const badges = document.createElement("div");
      badges.className = "badge-row";

      const fb = document.createElement("span");
      fb.className = "badge";
      fb.style.borderColor = faction.color || fallbackColor;
      fb.textContent = faction.label;

      const sb = document.createElement("span");
      sb.className = "badge";
      sb.textContent = node.status || "-";
      badges.append(fb, sb);

      const title = document.createElement("h2");
      title.className = "char-name";
      title.textContent = node.name || node.id;

      const role = document.createElement("p");
      role.className = "char-role";
      role.textContent = node.role || "";

      const sumTitle = document.createElement("h3");
      sumTitle.className = "section-title";
      sumTitle.textContent = "Profil Singkat";
      const sumCopy = document.createElement("p");
      sumCopy.className = "detail-copy";
      sumCopy.textContent = node.summary || "";

      const arcTitle = document.createElement("h3");
      arcTitle.className = "section-title";
      arcTitle.textContent = "Perjalanan dalam Novel";
      const arcCopy = document.createElement("p");
      arcCopy.className = "detail-copy";
      arcCopy.textContent = node.arc || "";

      const relTitle = document.createElement("h3");
      relTitle.className = "section-title";
      relTitle.textContent = `Relasi Langsung (${relations.length})`;

      const list = document.createElement("ul");
      list.className = "rel-list";

      relations.forEach(({ other, type, detail }) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "rel-item";

        const head = document.createElement("div");
        head.className = "rel-head";
        head.innerHTML = `<span>${other.name || other.id}</span><span class="rel-tag">${type || ""}</span>`;

        const note = document.createElement("p");
        note.className = "rel-note";
        note.textContent = detail || "";

        btn.append(head, note);
        btn.addEventListener("click", () => {
          activeTimelineId = null;
          timelineHighlightSet.clear();
          selectedId = other.id;
          if (factions.length > 0 && !activeFactions.has(other.faction)) {
            activeFactions.add(other.faction);
            renderFilterChips();
          }
          renderTimeline();
          renderDetail(other);
          updateHighlight();
        });
        li.appendChild(btn);
        list.appendChild(li);
      });

      detailContent.append(badges, title, role, sumTitle, sumCopy, arcTitle, arcCopy, relTitle, list);
    }

    function renderTimeline() {
      timelineList.innerHTML = "";
      timeline.forEach((ev) => {
        const li = document.createElement("li");
        li.className = `timeline-item ${activeTimelineId === ev.id ? "active" : ""}`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "timeline-card";
        btn.innerHTML = `
          <div class="timeline-meta"><span>${ev.period}</span><span class="timeline-part">${ev.part}</span></div>
          <h3 class="timeline-title">${ev.title}</h3>
          <p class="timeline-desc">${ev.desc}</p>
        `;

        const tags = document.createElement("div");
        tags.className = "timeline-chars";
        (ev.characters || []).forEach((cid) => {
          const node = nodeMap.get(cid);
          if (!node) return;
          const span = document.createElement("span");
          span.className = "mini-tag";
          span.textContent = node.name.split(" ")[0];
          tags.appendChild(span);
        });

        btn.appendChild(tags);
        btn.addEventListener("click", () => {
          if (activeTimelineId === ev.id) {
            activeTimelineId = null;
            timelineHighlightSet.clear();
          } else {
            activeTimelineId = ev.id;
            timelineHighlightSet = new Set(ev.characters || []);
            timelineHighlightSet.forEach((cid) => {
              const node = nodeMap.get(cid);
              if (node) activeFactions.add(node.faction);
            });
            renderFilterChips();
          }
          renderTimeline();
          updateHighlight();
        });

        li.appendChild(btn);
        timelineList.appendChild(li);
      });
    }

    function updateClusterVisuals() {
      groupHulls.each(function (faction) {
        const members = nodes.filter((n) => n.faction === faction.id && Number.isFinite(n.x) && Number.isFinite(n.y));
        if (members.length === 0) return;

        const avgX = d3.mean(members, (d) => d.x);
        const avgY = d3.mean(members, (d) => d.y);
        const maxDist = d3.max(members, (d) => Math.hypot(d.x - avgX, d.y - avgY) + (d.importance || 12)) || 40;
        const radius = maxDist + 24;

        const g = d3.select(this);
        g.select("circle").attr("cx", avgX).attr("cy", avgY).attr("r", radius);
        g.select("text").attr("x", avgX).attr("y", avgY - radius - 8);
      });
    }

    simulation.on("tick", () => {
      linkEls.attr("x1", (d) => d.source.x).attr("y1", (d) => d.source.y).attr("x2", (d) => d.target.x).attr("y2", (d) => d.target.y);
      linkLabelEls.attr("x", (d) => (d.source.x + d.target.x) / 2).attr("y", (d) => (d.source.y + d.target.y) / 2);
      nodeEls.attr("cx", (d) => d.x).attr("cy", (d) => d.y);
      nodeLabelEls.attr("x", (d) => d.x).attr("y", (d) => d.y);
      updateClusterVisuals();
    });

    searchInput.oninput = (event) => {
      query = event.target.value.trim().toLowerCase();
      updateHighlight();
    };

    resetViewBtn.onclick = () => {
      activeTimelineId = null;
      timelineHighlightSet.clear();
      hideTooltip();
      renderTimeline();
      sizeState = getSize();
      clusterCenters = buildClusterCenters(sizeState.width, sizeState.height);
      simulation
        .force("x", d3.forceX((d) => getClusterCenter(d.faction).x).strength(0.28))
        .force("y", d3.forceY((d) => getClusterCenter(d.faction).y).strength(0.28))
        .alpha(0.7)
        .restart();
      svg.transition().duration(350).call(zoom.transform, d3.zoomIdentity);
      updateHighlight();
    };

    renderFilterChips();
    renderDetail(nodeMap.get(selectedId));
    renderTimeline();
    switchTab("detail");
    updateHighlight();
  }

  async function selectNovel(novelId) {
    const entry = NOVEL_LIBRARY.find((n) => n.id === novelId) || NOVEL_LIBRARY[0];
    if (!entry) return;
    novelSelect.value = entry.id;
    try {
      const data = await loadScript(entry.src);
      initGraph(data);
    } catch (err) {
      console.error(err);
      document.getElementById("novelSubtitle").textContent =
        `Gagal memuat ${entry.src}. Pastikan file tersedia dan jalankan melalui local server atau GitHub Pages.`;
    }
  }

  renderNovelSelect();
  novelSelect.addEventListener("change", (e) => selectNovel(e.target.value));
  selectNovel(NOVEL_LIBRARY[0].id);
})();
