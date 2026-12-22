/* ==========================================================================
   app.js — PPT Keywords Atlas Router, 5-Tab Home, Presenter Stage & Keyboard
   ========================================================================== */

(function () {
  const TOPICS = window.PPT_TOPICS;
  const DEMOS = window.PPT_DEMOS;
  const RENDERERS = window.PPT_RENDERERS || {};
  const appEl = document.getElementById("app");
  const miniNav = document.getElementById("shell-mini-nav");
  const toastEl = document.getElementById("toast");

  let activeCleanup = null;
  let activeDeck = null;
  let autoTimer = null;
  let toastTimer = null;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function copyText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(label || "Copied!")).catch(() => fallbackCopy(txt, label));
    } else fallbackCopy(txt, label);
  }
  function fallbackCopy(txt, label) {
    const ta = document.createElement("textarea");
    ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); showToast(label || "Copied!"); } catch (e) { showToast("Select & copy manually"); }
    document.body.removeChild(ta);
  }

  function stopAutoPlay() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    const btn = document.getElementById("btn-autoplay");
    if (btn) { btn.classList.remove("playing"); btn.textContent = "▶ Auto-Play"; }
  }

  function toggleAutoPlay() {
    if (!activeDeck) return;
    if (autoTimer) { stopAutoPlay(); return; }
    const btn = document.getElementById("btn-autoplay");
    if (btn) { btn.classList.add("playing"); btn.textContent = "⏸ Pause"; }
    autoTimer = setInterval(() => {
      if (!activeDeck) { stopAutoPlay(); return; }
      activeDeck.go(activeDeck.getIndex() + 1);
      syncDock();
    }, 2200);
  }

  function syncDock() {
    if (!activeDeck) return;
    const c = document.getElementById("dock-counter");
    if (c) c.textContent = "Slide " + (activeDeck.getIndex() + 1) + " / " + activeDeck.count;
  }

  function cleanup() {
    stopAutoPlay();
    activeDeck = null;
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (e) { console.warn(e); }
    }
    activeCleanup = null;
  }

  function setAccent(col) {
    document.documentElement.style.setProperty("--accent", col || "#38bdf8");
  }

  function renderMiniNav(activeId) {
    miniNav.innerHTML = TOPICS.map(t =>
      '<a href="#/topic/' + t.id + '" class="mini-nav-link ' + (t.id === activeId ? "active" : "") + '">' + esc(t.short) + '</a>'
    ).join("");
  }

  function bindSpotlight(scope) {
    const cards = Array.from(scope.querySelectorAll(".spot-card"));
    if (!cards.length) return;
    scope.addEventListener("pointermove", (e) => {
      cards.forEach(c => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  function initSlidingTabs(bar) {
    const pill = bar.querySelector(".main-tab-pill");
    const btns = Array.from(bar.querySelectorAll(".main-tab-btn"));
    if (!pill || !btns.length) return;
    function move(b) {
      if (!b) return;
      pill.style.width = b.offsetWidth + "px";
      pill.style.transform = "translateX(" + (b.offsetLeft - 6) + "px)";
      pill.style.opacity = "1";
    }
    const act = bar.querySelector(".main-tab-btn.active") || btns[0];
    requestAnimationFrame(() => move(act));
    btns.forEach(b => { b.addEventListener("mouseenter", () => move(b)); b.addEventListener("focus", () => move(b)); });
    bar.addEventListener("mouseleave", () => move(bar.querySelector(".main-tab-btn.active") || btns[0]));
  }

  /* ==================== HOME ==================== */
  function renderHome() {
    setAccent("#38bdf8");
    renderMiniNav(null);
    const tabsHtml = TOPICS.map((t, i) => {
      const cnt = DEMOS.filter(d => d.topic === t.id).length;
      return '<button class="main-tab-btn ' + (i === 0 ? "active" : "") + '" data-goto="' + t.id + '">' +
        '<span>' + t.icon + '</span><span>' + esc(t.short) + '</span><span class="tab-count">' + cnt + '</span></button>';
    }).join("");

    const cardsHtml = TOPICS.map((t, i) => {
      const list = DEMOS.filter(d => d.topic === t.id);
      return '<article class="spot-card" data-goto="' + t.id + '" style="--card-glow:' + t.accent + '88;--card-accent:' + t.accent + ';">' +
        '<div class="spot-card-inner">' +
          '<div class="topic-card-top"><div class="topic-icon">' + t.icon + '</div><span class="topic-num">0' + (i + 1) + ' • ' + list.length + ' LABS</span></div>' +
          '<div><h3>' + esc(t.title) + '</h3><p style="margin-top:6px;">' + esc(t.tagline) + '</p></div>' +
          '<div class="topic-preview-list">' + list.slice(0, 3).map(d => '<span class="chip">' + esc(d.badge) + '</span>').join("") + '<span class="chip">+' + Math.max(0, list.length - 3) + ' more</span></div>' +
          '<span class="card-cta">Explore slides →</span>' +
        '</div>' +
      '</article>';
    }).join("");

    appEl.innerHTML =
      '<div class="view-enter">' +
        '<section class="home-hero">' +
          '<span class="eyebrow">● 16:9 PRESENTATION LAB</span>' +
          '<h1>Every PPT keyword,<br/>running live.</h1>' +
          '<p>Choose any of the <strong>5 main presentation tabs</strong> below to browse every keyword inside that topic, then launch its live widescreen 16:9 slide sample—plus two real downloadable <code>.pptx</code> decks.</p>' +
        '</section>' +
        '<div class="main-tabs-shell"><div class="main-tabs" id="home-tabs"><div class="main-tab-pill" style="opacity:0;"></div>' + tabsHtml + '</div></div>' +
        '<section class="topic-overview-grid" id="home-grid">' + cardsHtml + '</section>' +
        '<section class="pptx-banner">' +
          '<div><strong>📦 Bonus: Two Real Downloadable PowerPoint (.pptx) Decks</strong><span>Open directly in Microsoft PowerPoint, Keynote, or Google Slides (16:9 Widescreen).</span></div>' +
          '<div class="pptx-dl-group">' +
            '<a class="dl-btn primary" href="pptx-samples/consulting-boardroom-deck.pptx" download>⬇ Consulting Deck (.pptx)</a>' +
            '<a class="dl-btn" href="pptx-samples/apple-obsidian-keynote-deck.pptx" download>⬇ Obsidian Keynote (.pptx)</a>' +
          '</div>' +
        '</section>' +
        '<section class="home-stats-row">' +
          '<div class="stat-tile"><strong>05</strong><span>Main PPT Tabs</span></div>' +
          '<div class="stat-tile"><strong>38</strong><span>Interactive 16:9 Labs</span></div>' +
          '<div class="stat-tile"><strong>02</strong><span>Real .pptx Decks</span></div>' +
          '<div class="stat-tile"><strong>0 deps</strong><span>GitHub Pages Ready</span></div>' +
        '</section>' +
      '</div>';

    initSlidingTabs(document.getElementById("home-tabs"));
    bindSpotlight(document.getElementById("home-grid"));
    appEl.querySelectorAll("[data-goto]").forEach(el => { el.onclick = () => { location.hash = "#/topic/" + el.dataset.goto; }; });
  }

  /* ==================== TOPIC PAGE ==================== */
  function renderTopic(topicId) {
    const topic = TOPICS.find(t => t.id === topicId) || TOPICS[0];
    setAccent(topic.accent);
    renderMiniNav(topic.id);
    const list = DEMOS.filter(d => d.topic === topic.id);

    const switcher = TOPICS.map(t =>
      '<button class="main-tab-btn ' + (t.id === topic.id ? "active" : "") + '" data-topic="' + t.id + '"><span>' + t.icon + '</span><span>' + esc(t.short) + '</span></button>'
    ).join("");

    const grid = list.map((d, i) =>
      '<article class="spot-card" data-demo="' + d.slug + '" style="--card-glow:' + topic.accent + '88;--card-accent:' + topic.accent + ';">' +
        '<div class="spot-card-inner">' +
          '<div class="kw-card-meta"><span class="kw-badge">' + esc(d.badge) + (d.isDeck ? " • DECK" : "") + '</span><span class="kw-idx">#' + String(i + 1).padStart(2, "0") + '</span></div>' +
          '<div><h3>' + esc(d.title) + '</h3><div class="kw-theme" style="margin-top:6px;">' + esc(d.sampleTheme) + '</div><p style="margin-top:8px;">' + esc(d.summary) + '</p></div>' +
          '<div class="kw-prompt-snippet">' + esc(d.prompt) + '</div>' +
          '<span class="card-cta">Open 16:9 sample →</span>' +
        '</div>' +
      '</article>'
    ).join("");

    appEl.innerHTML =
      '<div class="view-enter">' +
        '<button class="back-btn" id="btn-home">← All 5 Main Tabs</button>' +
        '<div class="main-tabs-shell" style="justify-content:flex-start;margin-bottom:20px;"><div class="main-tabs" id="topic-tabs"><div class="main-tab-pill" style="opacity:0;"></div>' + switcher + '</div></div>' +
        '<header class="topic-header"><span class="eyebrow" style="color:' + topic.accent + ';border-color:' + topic.accent + '55;">' + topic.icon + ' ' + list.length + ' KEYWORDS</span><h1>' + esc(topic.title) + '</h1><p>' + esc(topic.description) + '</p></header>' +
        '<section class="keyword-grid" id="kw-grid">' + grid + '</section>' +
      '</div>';

    document.getElementById("btn-home").onclick = () => { location.hash = "#/"; };
    initSlidingTabs(document.getElementById("topic-tabs"));
    bindSpotlight(document.getElementById("kw-grid"));
    appEl.querySelectorAll("[data-topic]").forEach(el => { el.onclick = () => { location.hash = "#/topic/" + el.dataset.topic; }; });
    appEl.querySelectorAll("[data-demo]").forEach(el => { el.onclick = () => { location.hash = "#/demo/" + el.dataset.demo; }; });
  }

  /* ==================== DEMO STAGE ==================== */
  function renderDemo(slug) {
    const idx = DEMOS.findIndex(d => d.slug === slug);
    const demo = idx >= 0 ? DEMOS[idx] : DEMOS[0];
    const topic = TOPICS.find(t => t.id === demo.topic) || TOPICS[0];
    const prev = DEMOS[(idx - 1 + DEMOS.length) % DEMOS.length];
    const next = DEMOS[(idx + 1) % DEMOS.length];

    setAccent(topic.accent);
    renderMiniNav(topic.id);

    appEl.innerHTML =
      '<div class="view-enter">' +
        '<div class="demo-topbar">' +
          '<div class="demo-topbar-left"><button class="back-btn" id="btn-back-topic" style="margin:0;">← ' + esc(topic.short) + '</button><button class="back-btn" id="btn-back-home" style="margin:0;">⌂ Home</button></div>' +
          '<div class="demo-topbar-right"><span class="kw-badge" style="color:' + topic.accent + ';border-color:' + topic.accent + '55;">' + esc(demo.badge) + '</span><span class="kw-idx">Lab ' + (idx + 1) + ' / ' + DEMOS.length + '</span></div>' +
        '</div>' +
        '<div class="demo-title-block"><h1>' + esc(demo.title) + '</h1><p><strong>Sample deck:</strong> ' + esc(demo.sampleTheme) + ' — ' + esc(demo.summary) + '</p></div>' +
        '<div class="prompt-bar">' +
          '<div><span class="prompt-bar-label">Keyword / Prompt to copy</span><code>' + esc(demo.prompt) + '</code></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;">' +
            (demo.pptxFile ? '<a class="dl-btn" href="' + demo.pptxFile + '" download>⬇ .pptx</a>' : '') +
            '<button class="copy-btn" id="btn-copy">Copy Keyword</button>' +
          '</div>' +
        '</div>' +
        '<section class="stage-frame" id="stage-frame">' +
          '<div class="stage-chrome">' +
            '<div class="chrome-dots"><span></span><span></span><span></span></div>' +
            '<div class="chrome-url">16:9 widescreen // ' + esc(topic.id) + ' / ' + esc(demo.slug) + '</div>' +
            '<div class="chrome-tools">' +
              (demo.isDeck ? '<button class="chrome-btn" id="btn-autoplay">▶ Auto-Play</button>' : '') +
              '<button class="chrome-btn" id="btn-reset">↻ Reset</button>' +
              '<button class="chrome-btn" id="btn-fs">⤢ Present</button>' +
            '</div>' +
          '</div>' +
          '<div class="stage-body">' +
            '<div class="slide-aspect"><div class="slide-canvas" id="slide-canvas"></div></div>' +
            '<div class="deck-dock" id="deck-dock" style="display:none;">' +
              '<button class="dock-btn" id="dock-prev">← Prev Slide</button>' +
              '<span class="dock-counter" id="dock-counter">Slide 1 / 1</span>' +
              '<button class="dock-btn primary" id="dock-next">Next Slide →</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section class="anatomy-grid">' +
          demo.anatomy.map((tip, n) => '<div class="anatomy-item"><strong>SLIDE CRAFT • 0' + (n + 1) + '</strong>' + esc(tip) + '</div>').join("") +
        '</section>' +
        '<nav class="demo-pager">' +
          '<button class="pager-btn" id="btn-prev"><small>← PREVIOUS LAB</small>' + esc(prev.title) + '</button>' +
          '<button class="pager-btn next" id="btn-next"><small>NEXT LAB →</small>' + esc(next.title) + '</button>' +
        '</nav>' +
      '</div>';

    document.getElementById("btn-back-topic").onclick = () => { location.hash = "#/topic/" + topic.id; };
    document.getElementById("btn-back-home").onclick = () => { location.hash = "#/"; };
    document.getElementById("btn-copy").onclick = () => copyText(demo.prompt, "Copied prompt!");
    document.getElementById("btn-prev").onclick = () => { location.hash = "#/demo/" + prev.slug; };
    document.getElementById("btn-next").onclick = () => { location.hash = "#/demo/" + next.slug; };

    const stageFrame = document.getElementById("stage-frame");
    const fsBtn = document.getElementById("btn-fs");
    fsBtn.onclick = () => {
      const on = stageFrame.classList.toggle("is-fullscreen");
      fsBtn.textContent = on ? "✕ Exit" : "⤢ Present";
    };
    const autoBtn = document.getElementById("btn-autoplay");
    if (autoBtn) autoBtn.onclick = toggleAutoPlay;

    const canvas = document.getElementById("slide-canvas");
    const dock = document.getElementById("deck-dock");

    function mount() {
      cleanup();
      canvas.innerHTML = "";
      dock.style.display = "none";
      const fn = RENDERERS[demo.slug];
      if (typeof fn === "function") {
        activeCleanup = fn(canvas, {
          registerDeck: function (deckApi) {
            activeDeck = deckApi;
            dock.style.display = "flex";
            document.getElementById("dock-prev").onclick = () => { stopAutoPlay(); deckApi.go(deckApi.getIndex() - 1); syncDock(); };
            document.getElementById("dock-next").onclick = () => { stopAutoPlay(); deckApi.go(deckApi.getIndex() + 1); syncDock(); };
            syncDock();
          },
          syncDock: syncDock
        }) || null;
      } else {
        canvas.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:#94a3b8;">Missing renderer: ' + esc(demo.slug) + '</div>';
      }
    }
    document.getElementById("btn-reset").onclick = () => { mount(); showToast("Slide reset"); };
    mount();
  }

  function route() {
    cleanup();
    const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
    window.scrollTo(0, 0);
    if (!parts.length) renderHome();
    else if (parts[0] === "topic" && parts[1]) renderTopic(parts[1]);
    else if (parts[0] === "demo" && parts[1]) renderDemo(parts[1]);
    else renderHome();
  }

  window.addEventListener("hashchange", route);
  document.getElementById("btn-random-demo").onclick = () => {
    const pick = DEMOS[Math.floor(Math.random() * DEMOS.length)];
    location.hash = "#/demo/" + pick.slug;
  };
  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "Escape") {
      const fs = document.querySelector(".stage-frame.is-fullscreen");
      if (fs) { fs.classList.remove("is-fullscreen"); const b = document.getElementById("btn-fs"); if (b) b.textContent = "⤢ Present"; }
      return;
    }
    if (activeDeck && (e.key === "ArrowRight" || e.key === " ")) {
      e.preventDefault(); stopAutoPlay(); activeDeck.go(activeDeck.getIndex() + 1); syncDock();
    } else if (activeDeck && e.key === "ArrowLeft") {
      e.preventDefault(); stopAutoPlay(); activeDeck.go(activeDeck.getIndex() - 1); syncDock();
    }
  });

  route();
})();
