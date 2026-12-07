(function () {
  "use strict";

  const CFG = window.RANGES_CONFIG;
  const STORAGE_KEY = "spin_rush_ranges_state_v1";

  const state = {
    format: "3max",
    stack: "15bb",
    position: "BTN",
    spotId: "btn_open",
    sidebarCollapsed: false
  };

  const els = {
    shell: document.getElementById("app-shell"),
    formatSelector: document.getElementById("format-selector"),
    stackSelector: document.getElementById("stack-selector"),
    stackNote: document.getElementById("stack-note"),
    miniTable: document.getElementById("mini-table"),
    positionSelector: document.getElementById("position-selector"),
    actionGroups: document.getElementById("action-groups"),
    breadcrumb: document.getElementById("breadcrumb"),
    spotHint: document.getElementById("spot-hint"),
    rangeImg: document.getElementById("range-img"),
    prevSpotBtn: document.getElementById("prev-spot-btn"),
    nextSpotBtn: document.getElementById("next-spot-btn"),
    resetBtn: document.getElementById("reset-btn"),
    zoomBtn: document.getElementById("zoom-btn"),
    zoomModal: document.getElementById("zoom-modal"),
    zoomImg: document.getElementById("zoom-img"),
    zoomCaption: document.getElementById("zoom-caption"),
    closeZoomBtn: document.getElementById("close-zoom-btn"),
    helpBtn: document.getElementById("help-btn"),
    helpModal: document.getElementById("help-modal"),
    closeHelpBtn: document.getElementById("close-help-btn"),
    toggleSidebarBtn: document.getElementById("toggle-sidebar-btn"),
    expandSidebarBtn: document.getElementById("expand-sidebar-btn")
  };

  function loadInitialState() {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash) {
      const [fmt, stk, pos, spot] = hash.split("/");
      if (CFG.formats[fmt]) state.format = fmt;
      if (stk && ["5bb", "10bb", "15bb", "25bb"].includes(stk)) state.stack = stk;
      if (pos) state.position = pos;
      if (spot) state.spotId = spot;
      normalizeState();
      return;
    }

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (CFG.formats[saved.format]) state.format = saved.format;
        if (["5bb", "10bb", "15bb", "25bb"].includes(saved.stack)) state.stack = saved.stack;
        if (saved.position) state.position = saved.position;
        if (saved.spotId) state.spotId = saved.spotId;
        if (typeof saved.sidebarCollapsed === "boolean") {
          state.sidebarCollapsed = saved.sidebarCollapsed;
        }
      }
    } catch (_) {
      // Ignore storage errors under restricted file:// contexts
    }
    normalizeState();
  }

  function saveState() {
    const nextHash = `#${state.format}/${state.stack}/${state.position}/${state.spotId}`;
    if (window.location.hash !== nextHash) {
      try {
        history.replaceState(null, "", nextHash);
      } catch (_) {
        window.location.hash = nextHash;
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function getPositionConfig(format = state.format, position = state.position) {
    return CFG.spots[format]?.[position] || null;
  }

  function getAllSpots(format = state.format, position = state.position) {
    const posCfg = getPositionConfig(format, position);
    if (!posCfg) return [];
    return posCfg.groups.flatMap((g) => g.items.map((item) => ({ ...item, groupKind: g.kind, groupTitle: g.title })));
  }

  function getAvailableSpots(format = state.format, position = state.position, stack = state.stack) {
    return getAllSpots(format, position).filter((item) => Boolean(item.files[stack]));
  }

  function normalizeState() {
    const fmtCfg = CFG.formats[state.format] || CFG.formats["3max"];
    state.format = fmtCfg.id;

    const validStacks = fmtCfg.stacks.map((s) => s.id);
    if (!validStacks.includes(state.stack)) {
      state.stack = validStacks[1] || validStacks[0];
    }

    const validPositions = fmtCfg.positions.map((p) => p.id);
    if (!validPositions.includes(state.position)) {
      state.position = validPositions[0];
    }

    const available = getAvailableSpots();
    const hasCurrent = available.some((s) => s.id === state.spotId);
    if (!hasCurrent) {
      const defId = getPositionConfig()?.defaultSpotId;
      const defAvailable = available.find((s) => s.id === defId);
      state.spotId = (defAvailable || available[0])?.id || "";
    }
  }

  function preloadPositionImages() {
    const available = getAvailableSpots();
    available.forEach((spot) => {
      const src = spot.files[state.stack];
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }

  function renderFormats() {
    els.formatSelector.innerHTML = "";
    Object.values(CFG.formats).forEach((fmt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-btn${state.format === fmt.id ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.format === fmt.id));
      btn.innerHTML = `<span>${fmt.label}</span><small>${fmt.subtitle}</small>`;
      btn.addEventListener("click", () => setFormat(fmt.id));
      els.formatSelector.appendChild(btn);
    });
  }

  function renderStacks() {
    const fmtCfg = CFG.formats[state.format];
    els.stackSelector.innerHTML = "";
    let activeStackObj = null;

    fmtCfg.stacks.forEach((stk) => {
      const isActive = state.stack === stk.id;
      if (isActive) activeStackObj = stk;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-btn${isActive ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isActive));
      btn.innerHTML = stk.note
        ? `<span>${stk.label}</span><small>${stk.sourceStack}</small>`
        : `<span>${stk.label}</span>`;
      btn.addEventListener("click", () => setStack(stk.id));
      els.stackSelector.appendChild(btn);
    });

    if (activeStackObj?.note) {
      els.stackNote.textContent = `Heads-Up 15 BB : affiche les ranges 16bb disponibles.`;
      els.stackNote.classList.remove("hidden");
    } else {
      els.stackNote.classList.add("hidden");
    }
  }

  function renderPositions() {
    const fmtCfg = CFG.formats[state.format];

    // Mini table seats
    els.miniTable.querySelectorAll(".seat-badge").forEach((n) => n.remove());
    const seatClasses = state.format === "3max"
      ? { BTN: "seat-btn", SB: "seat-sb", BB: "seat-bb" }
      : { SB: "seat-hu-sb", BB: "seat-hu-bb" };

    fmtCfg.positions.forEach((pos) => {
      const seat = document.createElement("button");
      seat.type = "button";
      seat.className = `seat-badge ${seatClasses[pos.id] || ""}${state.position === pos.id ? " active" : ""}`;
      seat.textContent = pos.label;
      seat.title = pos.fullLabel;
      seat.addEventListener("click", () => setPosition(pos.id));
      els.miniTable.appendChild(seat);
    });

    // Position pills
    els.positionSelector.innerHTML = "";
    fmtCfg.positions.forEach((pos) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pos-btn${state.position === pos.id ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.position === pos.id));
      btn.textContent = pos.label;
      btn.title = pos.fullLabel;
      btn.addEventListener("click", () => setPosition(pos.id));
      els.positionSelector.appendChild(btn);
    });
  }

  function renderActions() {
    const posCfg = getPositionConfig();
    els.actionGroups.innerHTML = "";
    if (!posCfg) return;

    posCfg.groups.forEach((group) => {
      const wrapper = document.createElement("div");
      wrapper.className = `action-group${group.kind === "secondary" ? " secondary" : ""}`;

      const title = document.createElement("div");
      title.className = "group-title";
      title.textContent = group.title;
      wrapper.appendChild(title);

      const list = document.createElement("div");
      list.className = "action-list";

      group.items.forEach((item) => {
        const file = item.files[state.stack];
        const isAvailable = Boolean(file);
        const isActive = state.spotId === item.id;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `action-btn${isActive ? " active" : ""}`;
        btn.disabled = !isAvailable;
        btn.title = isAvailable ? item.hint : `Non disponible à ${state.stack}`;

        const labelSpan = document.createElement("span");
        labelSpan.textContent = item.label;

        const tagSpan = document.createElement("span");
        tagSpan.className = "action-tag";
        if (!isAvailable) {
          tagSpan.textContent = "—";
        } else if (group.kind === "secondary") {
          tagSpan.textContent = "Réponse";
        } else {
          tagSpan.textContent = isActive ? "Actif" : "Voir";
        }

        btn.appendChild(labelSpan);
        btn.appendChild(tagSpan);

        if (isAvailable) {
          btn.addEventListener("click", () => setSpot(item.id));
        }

        list.appendChild(btn);
      });

      wrapper.appendChild(list);
      els.actionGroups.appendChild(wrapper);
    });
  }

  function renderViewer() {
    const fmtCfg = CFG.formats[state.format];
    const stkCfg = fmtCfg.stacks.find((s) => s.id === state.stack);
    const posCfg = fmtCfg.positions.find((p) => p.id === state.position);
    const spot = getAllSpots().find((s) => s.id === state.spotId);
    if (!spot) return;

    const src = spot.files[state.stack];
    if (els.rangeImg.getAttribute("src") !== src) {
      els.rangeImg.setAttribute("src", src);
    }
    const stackText = stkCfg?.note ? `${stkCfg.label} (${stkCfg.sourceStack})` : stkCfg.label;
    const altText = `${fmtCfg.label} — ${stackText} — ${posCfg.label} — ${spot.label}`;
    els.rangeImg.alt = altText;

    els.breadcrumb.innerHTML = `
      <span class="crumb-pill">${fmtCfg.label}</span>
      <span class="crumb-sep">›</span>
      <span class="crumb-pill stack">${stackText}</span>
      <span class="crumb-sep">›</span>
      <span class="crumb-pill pos">${posCfg.label}</span>
      <span class="crumb-sep">›</span>
      <span>${spot.label}</span>
    `;
    els.spotHint.textContent = spot.hint || "";

    if (!els.zoomModal.classList.contains("hidden")) {
      els.zoomImg.src = src;
      els.zoomCaption.textContent = altText;
    }

    const available = getAvailableSpots();
    const idx = available.findIndex((s) => s.id === state.spotId);
    els.prevSpotBtn.disabled = available.length <= 1;
    els.nextSpotBtn.disabled = available.length <= 1;
    els.prevSpotBtn.dataset.index = String(idx);
  }

  function renderSidebarState() {
    els.shell.classList.toggle("sidebar-collapsed", state.sidebarCollapsed);
    els.expandSidebarBtn.classList.toggle("hidden", !state.sidebarCollapsed);
  }

  function renderAll() {
    normalizeState();
    renderSidebarState();
    renderFormats();
    renderStacks();
    renderPositions();
    renderActions();
    renderViewer();
    preloadPositionImages();
    saveState();
  }

  function setFormat(formatId) {
    if (state.format === formatId) return;
    if (formatId === "hu" && state.position === "BTN") {
      state.position = "SB";
    }
    state.format = formatId;
    renderAll();
  }

  function setStack(stackId) {
    if (state.stack === stackId) return;
    state.stack = stackId;
    renderAll();
  }

  function setPosition(posId) {
    if (state.position === posId) return;
    state.position = posId;
    const defId = getPositionConfig()?.defaultSpotId;
    if (defId) state.spotId = defId;
    renderAll();
  }

  function setSpot(spotId) {
    if (state.spotId === spotId) return;
    state.spotId = spotId;
    renderActions();
    renderViewer();
    saveState();
  }

  function cycleSpot(delta) {
    const available = getAvailableSpots();
    if (available.length <= 1) return;
    const idx = available.findIndex((s) => s.id === state.spotId);
    const nextIdx = (idx + delta + available.length) % available.length;
    setSpot(available[nextIdx].id);
  }

  function resetToDefaultSpot() {
    const defId = getPositionConfig()?.defaultSpotId;
    if (defId) {
      state.spotId = defId;
      renderAll();
    }
  }

  function toggleSidebar() {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    renderSidebarState();
    saveState();
  }

  function openZoom() {
    els.zoomImg.src = els.rangeImg.src;
    els.zoomCaption.textContent = els.rangeImg.alt;
    els.zoomModal.classList.remove("hidden");
  }

  function closeZoom() {
    els.zoomModal.classList.add("hidden");
  }

  function openHelp() {
    els.helpModal.classList.remove("hidden");
  }

  function closeHelp() {
    els.helpModal.classList.add("hidden");
  }

  // Event listeners
  els.prevSpotBtn.addEventListener("click", () => cycleSpot(-1));
  els.nextSpotBtn.addEventListener("click", () => cycleSpot(1));
  els.resetBtn.addEventListener("click", resetToDefaultSpot);
  els.zoomBtn.addEventListener("click", openZoom);
  els.rangeImg.addEventListener("click", openZoom);
  els.closeZoomBtn.addEventListener("click", closeZoom);
  els.zoomImg.addEventListener("click", closeZoom);
  els.zoomModal.addEventListener("click", (e) => {
    if (e.target === els.zoomModal) closeZoom();
  });

  els.helpBtn.addEventListener("click", openHelp);
  els.closeHelpBtn.addEventListener("click", closeHelp);
  els.helpModal.addEventListener("click", (e) => {
    if (e.target === els.helpModal) closeHelp();
  });

  els.toggleSidebarBtn.addEventListener("click", toggleSidebar);
  els.expandSidebarBtn.addEventListener("click", toggleSidebar);

  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const key = e.key.toLowerCase();
    if (key === "escape") {
      closeZoom();
      closeHelp();
      return;
    }

    if (!els.helpModal.classList.contains("hidden") && key !== "?") {
      return;
    }

    switch (key) {
      case "f":
        setFormat(state.format === "3max" ? "hu" : "3max");
        break;
      case "1":
        setStack("5bb");
        break;
      case "2":
        setStack("10bb");
        break;
      case "3":
        setStack("15bb");
        break;
      case "4":
        setStack("25bb");
        break;
      case "q": {
        const first = CFG.formats[state.format].positions[0];
        if (first) setPosition(first.id);
        break;
      }
      case "w": {
        const second = CFG.formats[state.format].positions[1];
        if (second) setPosition(second.id);
        break;
      }
      case "e": {
        const third = CFG.formats[state.format].positions[2];
        if (third) setPosition(third.id);
        break;
      }
      case "arrowup":
        e.preventDefault();
        cycleSpot(-1);
        break;
      case "arrowdown":
        e.preventDefault();
        cycleSpot(1);
        break;
      case "r":
        resetToDefaultSpot();
        break;
      case "z":
        if (els.zoomModal.classList.contains("hidden")) openZoom();
        else closeZoom();
        break;
      case "b":
        toggleSidebar();
        break;
      case "?":
        if (els.helpModal.classList.contains("hidden")) openHelp();
        else closeHelp();
        break;
    }
  });

  window.addEventListener("hashchange", () => {
    loadInitialState();
    renderAll();
  });

  loadInitialState();
  renderAll();
})();
