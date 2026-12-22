/* ==========================================================================
   demos-transitions.js — 8 Live Slide Transitions & Motion Mechanics Labs
   ========================================================================== */

window.PPT_RENDERERS = window.PPT_RENDERERS || {};

/* --------------------------------------------------------------------------
   1. Morph / Magic Move transition (3-Slide Shared Geometry)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["morph-magic-move"] = function (container, ctx) {
  let idx = 0;
  const states = [
    {
      label: "01 • OVERVIEW",
      title: "One continuous canvas.",
      sub: "Click Next Slide — watch all three geometric shapes glide & morph smoothly instead of blinking out.",
      a: "left:6%;top:56%;width:26%;height:26%;border-radius:16px;background:#38bdf8;transform:rotate(0deg);",
      b: "left:37%;top:56%;width:26%;height:26%;border-radius:16px;background:#a78bfa;transform:rotate(0deg);",
      c: "left:68%;top:56%;width:26%;height:26%;border-radius:16px;background:#f97316;transform:rotate(0deg);",
      la: "Speed", lb: "Clarity", lc: "Impact"
    },
    {
      label: "02 • SPOTLIGHT METRIC",
      title: "Impact steals the stage.",
      sub: "The orange card expands into a hero focal badge while Speed & Clarity shrink into stacked side pills.",
      a: "left:6%;top:64%;width:20%;height:12%;border-radius:999px;background:#0f172a;transform:rotate(0deg);border:1.5px solid #38bdf8;",
      b: "left:6%;top:79%;width:20%;height:12%;border-radius:999px;background:#0f172a;transform:rotate(0deg);border:1.5px solid #a78bfa;",
      c: "left:54%;top:18%;width:38%;height:66%;border-radius:50%;background:linear-gradient(135deg,#f97316,#fb7185);transform:rotate(180deg);",
      la: "Speed", lb: "Clarity", lc: "+3.4×"
    },
    {
      label: "03 • SYSTEM FLOW",
      title: "All three link in sequence.",
      sub: "Shapes reposition effortlessly into a horizontal 3-stage pipeline—classic PowerPoint Morph / Magic Move.",
      a: "left:6%;top:52%;width:24%;height:30%;border-radius:50%;background:linear-gradient(135deg,#0284c7,#38bdf8);transform:rotate(0deg);",
      b: "left:38%;top:52%;width:24%;height:30%;border-radius:12px;background:linear-gradient(135deg,#7c3aed,#a78bfa);transform:rotate(0deg);",
      c: "left:70%;top:52%;width:24%;height:30%;border-radius:50%;background:linear-gradient(135deg,#ea580c,#fbbf24);transform:rotate(360deg);",
      la: "01 Build", lb: "02 Refine", lc: "03 Win"
    }
  ];

  container.innerHTML =
    '<div style="position:relative;width:100%;height:100%;background:radial-gradient(circle at 80% 20%,#1e293b 0%,#06080f 70%);padding:6% 6%;overflow:hidden;">' +
      '<div data-role="head" style="position:relative;z-index:5;max-width:48%;transition:opacity 0.25s;">' +
        '<span data-role="lbl" style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.14em;color:#38bdf8;font-weight:700;"></span>' +
        '<h2 data-role="ttl" style="font-size:clamp(1.5rem,3.4vw,2.7rem);font-weight:900;letter-spacing:-0.03em;line-height:1.05;margin:8px 0;"></h2>' +
        '<p data-role="sub" style="font-size:clamp(0.76rem,1.2vw,0.92rem);color:#cbd5e1;line-height:1.5;"></p>' +
      '</div>' +
      '<div data-sh="a" style="position:absolute;display:grid;place-items:center;font-weight:900;font-size:clamp(0.8rem,1.4vw,1.1rem);color:#fff;box-shadow:0 20px 50px rgba(0,0,0,0.45);transition:all 0.72s cubic-bezier(0.22,1,0.36,1);"></div>' +
      '<div data-sh="b" style="position:absolute;display:grid;place-items:center;font-weight:900;font-size:clamp(0.8rem,1.4vw,1.1rem);color:#fff;box-shadow:0 20px 50px rgba(0,0,0,0.45);transition:all 0.72s cubic-bezier(0.22,1,0.36,1);"></div>' +
      '<div data-sh="c" style="position:absolute;display:grid;place-items:center;font-weight:900;font-size:clamp(0.9rem,1.9vw,1.65rem);color:#fff;box-shadow:0 24px 60px rgba(249,115,22,0.35);transition:all 0.72s cubic-bezier(0.22,1,0.36,1);"></div>' +
    '</div>';

  const lbl = container.querySelector('[data-role="lbl"]');
  const ttl = container.querySelector('[data-role="ttl"]');
  const sub = container.querySelector('[data-role="sub"]');
  const sa = container.querySelector('[data-sh="a"]');
  const sb = container.querySelector('[data-sh="b"]');
  const sc = container.querySelector('[data-sh="c"]');

  function apply(i) {
    idx = (i + states.length) % states.length;
    const st = states[idx];
    lbl.textContent = st.label;
    ttl.textContent = st.title;
    sub.textContent = st.sub;
    sa.style.cssText = "position:absolute;display:grid;place-items:center;font-weight:900;font-size:clamp(0.75rem,1.3vw,1rem);color:#fff;box-shadow:0 20px 50px rgba(0,0,0,0.45);transition:all 0.72s cubic-bezier(0.22,1,0.36,1);" + st.a;
    sb.style.cssText = "position:absolute;display:grid;place-items:center;font-weight:900;font-size:clamp(0.75rem,1.3vw,1rem);color:#fff;box-shadow:0 20px 50px rgba(0,0,0,0.45);transition:all 0.72s cubic-bezier(0.22,1,0.36,1);" + st.b;
    sc.style.cssText = "position:absolute;display:grid;place-items:center;font-weight:900;font-size:clamp(0.88rem,1.9vw,1.7rem);color:#fff;box-shadow:0 24px 60px rgba(249,115,22,0.35);transition:all 0.72s cubic-bezier(0.22,1,0.36,1);" + st.c;
    sa.textContent = st.la; sb.textContent = st.lb; sc.textContent = st.lc;
  }
  apply(0);
  ctx.registerDeck({ count: states.length, getIndex: () => idx, go: apply });
};

/* --------------------------------------------------------------------------
   2. Match-cut zoom / canvas pan (Plant Automation Spatial Map)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["match-cut-zoom-pan"] = function (container, ctx) {
  let idx = 0;
  const views = [
    { name: "Overview Map", tf: "translate(0%,0%) scale(1)" },
    { name: "Zoom → Zone B (PLC Control)", tf: "translate(-22%,20%) scale(1.92)" },
    { name: "Pan → Zone D (QA Vision)", tf: "translate(-22%,-20%) scale(1.92)" },
    { name: "Pull Back → Full Overview", tf: "translate(0%,0%) scale(1)" }
  ];
  const zones = [
    ["A", "Intake Conveyor", "140 units/min feed • sensor gate", "#38bdf8"],
    ["B", "PLC Control Core", "Real-time PID loop • 0.8ms scan", "#fbbf24"],
    ["C", "Robotic Packaging", "Dual 6-axis arms • 0.04mm repeat", "#a78bfa"],
    ["D", "QA Optical Vision", "99.7% defect catch • instant eject", "#34d399"]
  ];

  container.innerHTML =
    '<div style="position:relative;width:100%;height:100%;overflow:hidden;background:#070c17;">' +
      '<div data-role="world" style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px;padding:7% 7%;transition:transform 0.85s cubic-bezier(0.22,1,0.36,1);transform-origin:center center;">' +
        zones.map((z, i) =>
          '<div data-z="' + i + '" style="border-radius:16px;padding:20px;background:#0f172a;border:1.5px solid ' + z[3] + '66;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span style="font-family:var(--font-mono);font-size:0.75rem;color:' + z[3] + ';font-weight:800;">ZONE ' + z[0] + '</span>' +
              '<span style="width:9px;height:9px;border-radius:50%;background:' + z[3] + ';box-shadow:0 0 12px ' + z[3] + ';"></span>' +
            '</div>' +
            '<div><h3 style="font-size:clamp(1.05rem,2vw,1.45rem);font-weight:900;margin-bottom:4px;">' + z[1] + '</h3><p style="font-size:0.8rem;color:#94a3b8;">' + z[2] + '</p></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div data-role="pill" style="position:absolute;top:14px;left:16px;padding:5px 12px;border-radius:999px;background:rgba(5,8,16,0.82);border:1px solid rgba(255,255,255,0.2);font-family:var(--font-mono);font-size:0.7rem;color:#38bdf8;backdrop-filter:blur(8px);"></div>' +
    '</div>';

  const world = container.querySelector('[data-role="world"]');
  const pill = container.querySelector('[data-role="pill"]');
  function apply(i) {
    idx = (i + views.length) % views.length;
    world.style.transform = views[idx].tf;
    pill.textContent = "CAMERA // " + views[idx].name;
  }
  apply(0);
  ctx.registerDeck({ count: views.length, getIndex: () => idx, go: apply });
};

/* --------------------------------------------------------------------------
   3. Progressive disclosure (step-by-step build)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["progressive-disclosure-build"] = function (container, ctx) {
  let step = 0;
  const nodes = [
    ["01", "Audit Bottlenecks", "Log manual handoffs across 4 shifts", "#38bdf8"],
    ["02", "Automate Core Loop", "Replace spreadsheet entry with PLC feed", "#a78bfa"],
    ["03", "Real-Time Telemetry", "Stream cycle times straight to ops wall", "#fbbf24"],
    ["04", "Compound Margin", "+6.4% EBITDA lift inside 2 quarters", "#34d399"]
  ];
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#080c16;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div><span style="font-family:var(--font-mono);font-size:0.72rem;color:#38bdf8;letter-spacing:0.14em;">PROGRESSIVE BUILD // PRESS NEXT OR SPACE</span>' +
      '<h2 style="font-size:clamp(1.45rem,2.9vw,2.25rem);font-weight:900;letter-spacing:-0.03em;margin-top:6px;">How automation compounds margin in 4 beats</h2></div>' +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;align-items:stretch;">' +
        nodes.map((n, i) =>
          '<div data-n="' + i + '" style="border-radius:16px;padding:18px;background:#111827;border:1.5px solid ' + n[3] + '66;display:flex;flex-direction:column;justify-content:space-between;min-height:190px;transition:opacity 0.4s ease,transform 0.42s cubic-bezier(0.22,1,0.36,1);">' +
            '<span style="font-family:var(--font-mono);font-size:0.72rem;color:' + n[3] + ';font-weight:800;">STEP ' + n[0] + '</span>' +
            '<div><h3 style="font-size:clamp(0.95rem,1.4vw,1.18rem);font-weight:800;margin-bottom:6px;">' + n[1] + '</h3><p style="font-size:0.78rem;color:#94a3b8;line-height:1.45;">' + n[2] + '</p></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.7rem;color:#64748b;">' +
        '<span data-role="stxt">Showing 1 of 4 beats</span><span>Prevents audience reading ahead</span>' +
      '</div>' +
    '</div>';

  const els = Array.from(container.querySelectorAll("[data-n]"));
  const stxt = container.querySelector('[data-role="stxt"]');
  function apply(i) {
    step = (i + 4) % 4;
    els.forEach((el, j) => {
      const visible = j <= step;
      el.style.opacity = visible ? "1" : "0";
      el.style.transform = visible ? "translateY(0)" : "translateY(22px)";
    });
    stxt.textContent = "Showing " + (step + 1) + " of 4 beats";
  }
  apply(0);
  ctx.registerDeck({ count: 4, getIndex: () => step, go: apply });
};

/* --------------------------------------------------------------------------
   4. Spotlight dim / focus build
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["spotlight-dim-focus-build"] = function (container, ctx) {
  let active = 0;
  const pillars = [
    ["⚡", "Reliability", "Zero unplanned downtime across peak seasonal runs.", "#38bdf8"],
    ["₹", "Unit Margin", "Cut scrap waste by 4.2% using inline QA cameras.", "#34d399"],
    ["⏱", "Lead Time", "Order-to-dispatch dropped from 9 days to 4.1 days.", "#fbbf24"],
    ["🛡", "Safety", "Full interlock compliance across all 12 robotic cells.", "#a78bfa"]
  ];
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#070a12;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div><span style="font-family:var(--font-mono);font-size:0.72rem;color:#fbbf24;letter-spacing:0.14em;">SPOTLIGHT DIM // CONTEXT STAYS VISIBLE</span>' +
      '<h2 style="font-size:clamp(1.45rem,2.8vw,2.15rem);font-weight:900;letter-spacing:-0.03em;margin-top:6px;">Four pillars guiding FY27 execution</h2></div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:14px;">' +
        pillars.map((p, i) =>
          '<div data-p="' + i + '" style="border-radius:16px;padding:20px;background:#111726;border:1.5px solid ' + p[3] + ';cursor:pointer;display:flex;gap:14px;align-items:flex-start;transition:opacity 0.35s,transform 0.35s cubic-bezier(0.22,1,0.36,1),filter 0.35s;">' +
            '<span style="width:42px;height:42px;border-radius:11px;display:grid;place-items:center;font-size:1.25rem;background:rgba(255,255,255,0.06);flex-shrink:0;">' + p[0] + '</span>' +
            '<div><h3 style="font-size:1.1rem;font-weight:800;margin-bottom:4px;">' + p[1] + '</h3><p style="font-size:0.82rem;color:#cbd5e1;line-height:1.45;">' + p[2] + '</p></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="font-family:var(--font-mono);font-size:0.7rem;color:#64748b;display:flex;justify-content:space-between;"><span>Click any card or press Next Slide</span><span>Inactive items dim to 24%</span></div>' +
    '</div>';

  const cards = Array.from(container.querySelectorAll("[data-p]"));
  function apply(i) {
    active = (i + 4) % 4;
    cards.forEach((c, j) => {
      const on = j === active;
      c.style.opacity = on ? "1" : "0.24";
      c.style.transform = on ? "scale(1.025)" : "scale(0.985)";
      c.style.filter = on ? "none" : "grayscale(0.6)";
    });
  }
  cards.forEach((c, i) => c.onclick = () => { apply(i); ctx.syncDock(); });
  apply(0);
  ctx.registerDeck({ count: 4, getIndex: () => active, go: apply });
};

/* --------------------------------------------------------------------------
   5. Directional slide push / parallax wipe
   -------------------------------------------------------------------------- */
window.ATLAS_PUSH_INIT = true;
window.PPT_RENDERERS["directional-push-parallax-wipe"] = function (container, ctx) {
  let idx = 0;
  const slides = [
    { num: "01", region: "NORTH HUB", stat: "₹4.8 Cr", desc: "Strongest winter volume with 96% on-time dispatch.", bg: "linear-gradient(135deg,#0f172a,#1e3a8a)" },
    { num: "02", region: "WEST HUB", stat: "₹7.2 Cr", desc: "Flagship automation hub delivering 38% output growth.", bg: "linear-gradient(135deg,#1e1b4b,#581c87)" },
    { num: "03", region: "SOUTH HUB", stat: "₹5.6 Cr", desc: "Fastest-growing export corridor added in Q2.", bg: "linear-gradient(135deg,#064e3b,#0f766e)" }
  ];
  container.innerHTML =
    '<div style="position:relative;width:100%;height:100%;overflow:hidden;">' +
      slides.map((s, i) =>
        '<div data-sl="' + i + '" style="position:absolute;inset:0;background:' + s.bg + ';padding:7% 8%;display:flex;flex-direction:column;justify-content:center;transition:transform 0.65s cubic-bezier(0.22,1,0.36,1);overflow:hidden;">' +
          '<div data-bg="' + i + '" style="position:absolute;right:4%;bottom:-10%;font-size:clamp(8rem,18vw,14rem);font-weight:900;opacity:0.1;letter-spacing:-0.06em;transition:transform 0.85s cubic-bezier(0.22,1,0.36,1);user-select:none;">' + s.num + '</div>' +
          '<span style="font-family:var(--font-mono);font-size:0.76rem;letter-spacing:0.16em;color:rgba(255,255,255,0.78);margin-bottom:8px;">REGION ' + s.num + ' // PARALLAX PUSH</span>' +
          '<h2 style="font-size:clamp(1.8rem,4vw,3.1rem);font-weight:900;letter-spacing:-0.03em;">' + s.region + ' — ' + s.stat + '</h2>' +
          '<p style="font-size:clamp(0.86rem,1.4vw,1.08rem);color:rgba(255,255,255,0.85);max-width:44ch;margin-top:10px;line-height:1.5;">' + s.desc + '</p>' +
        '</div>'
      ).join("") +
    '</div>';

  const sls = Array.from(container.querySelectorAll("[data-sl]"));
  const bgs = Array.from(container.querySelectorAll("[data-bg]"));
  function apply(i) {
    idx = (i + slides.length) % slides.length;
    sls.forEach((el, j) => {
      el.style.transform = "translateX(" + ((j - idx) * 100) + "%)";
      bgs[j].style.transform = "translateX(" + ((j - idx) * 38) + "%)";
    });
  }
  apply(0);
  ctx.registerDeck({ count: slides.length, getIndex: () => idx, go: apply });
};

/* --------------------------------------------------------------------------
   6. Subtle fade + vertical nudge (Refined vs. Loud Gimmick)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["subtle-fade-vertical-nudge"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:5% 5%;display:flex;flex-direction:column;justify-content:space-between;gap:14px;";
  container.appendChild(wrap);

  function render() {
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#38bdf8;letter-spacing:0.12em;">COMPARE ENTRANCE DISCIPLINE</span>' +
        '<button class="demo-pill-btn active" data-role="replay">↻ Replay Both Slides</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;align-items:center;">' +
        '<div style="border-radius:16px;padding:24px;height:100%;background:#0f172a;border:1.5px solid rgba(52,211,153,0.45);display:flex;flex-direction:column;justify-content:center;gap:12px;">' +
          '<span style="font-family:var(--font-mono);font-size:0.68rem;color:#34d399;font-weight:800;">✓ SUBTLE FADE + 16PX NUDGE (0.35s)</span>' +
          '<div style="animation:nudgeUp 0.36s ease-out 0ms both;font-size:1.35rem;font-weight:900;">Clean Executive Focus</div>' +
          '<div style="animation:nudgeUp 0.36s ease-out 80ms both;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.05);font-size:0.8rem;">01. Quiet lift keeps eyes on numbers</div>' +
          '<div style="animation:nudgeUp 0.36s ease-out 160ms both;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.05);font-size:0.8rem;">02. Zero overshoot or dizzy rotation</div>' +
        '</div>' +
        '<div style="border-radius:16px;padding:24px;height:100%;background:#161018;border:1.5px solid rgba(251,113,133,0.45);display:flex;flex-direction:column;justify-content:center;gap:12px;overflow:hidden;">' +
          '<span style="font-family:var(--font-mono);font-size:0.68rem;color:#fb7185;font-weight:800;">✕ DISTRACTING SPIN + BOUNCE</span>' +
          '<div style="animation:wildBounce 0.85s ease 0ms both;font-size:1.35rem;font-weight:900;">Look at me spinning!</div>' +
          '<div style="animation:wildBounce 0.85s ease 140ms both;padding:10px 12px;border-radius:10px;background:rgba(251,113,133,0.1);font-size:0.8rem;">01. Pulls attention off the message</div>' +
          '<div style="animation:wildBounce 0.85s ease 280ms both;padding:10px 12px;border-radius:10px;background:rgba(251,113,133,0.1);font-size:0.8rem;">02. Dated template feel in boardrooms</div>' +
        '</div>' +
      '</div>';
    wrap.querySelector('[data-role="replay"]').onclick = render;
  }
  render();
};

/* --------------------------------------------------------------------------
   7. Kinetic number count-up / animated bar growth
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["kinetic-count-up-bar-growth"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#080c16;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  wrap.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;">' +
      '<div><span style="font-family:var(--font-mono);font-size:0.7rem;color:#34d399;letter-spacing:0.14em;">FY26 SNAPSHOT // ROLLING KPIs</span>' +
      '<h2 style="font-size:clamp(1.35rem,2.6vw,2rem);font-weight:900;margin-top:4px;">Revenue crossed ₹12.4 Cr on automation scale</h2></div>' +
      '<button class="demo-pill-btn active" data-role="go">↻ Replay Entrance</button>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;font-variant-numeric:tabular-nums;">' +
      '<div style="padding:16px;border-radius:14px;background:#111827;border:1px solid rgba(255,255,255,0.1);"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">REVENUE</span><div data-k="rev" style="font-size:clamp(1.7rem,3.4vw,2.6rem);font-weight:900;color:#38bdf8;">₹0.0 Cr</div></div>' +
      '<div style="padding:16px;border-radius:14px;background:#111827;border:1px solid rgba(255,255,255,0.1);"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">YOY GROWTH</span><div data-k="yoy" style="font-size:clamp(1.7rem,3.4vw,2.6rem);font-weight:900;color:#34d399;">+0.0%</div></div>' +
      '<div style="padding:16px;border-radius:14px;background:#111827;border:1px solid rgba(255,255,255,0.1);"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">ROI MULTIPLE</span><div data-k="roi" style="font-size:clamp(1.7rem,3.4vw,2.6rem);font-weight:900;color:#fbbf24;">0.0×</div></div>' +
    '</div>' +
    '<div style="display:flex;align-items:flex-end;gap:18px;height:36%;border-bottom:1px solid rgba(255,255,255,0.2);padding:0 12px 0;">' +
      [["Q1", 44, "₹2.1 Cr", "#334155"], ["Q2", 58, "₹2.8 Cr", "#475569"], ["Q3", 76, "₹3.5 Cr", "#64748b"], ["Q4", 98, "₹4.0 Cr", "#38bdf8"]].map(b =>
        '<div style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;">' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;color:#e2e8f0;font-variant-numeric:tabular-nums;">' + b[2] + '</span>' +
          '<div data-bar style="width:100%;height:' + b[1] + '%;border-radius:8px 8px 0 0;background:' + b[3] + ';transform-origin:bottom center;transform:scaleY(0);transition:transform 0.9s cubic-bezier(0.22,1,0.36,1);"></div>' +
        '</div>'
      ).join("") +
    '</div>';
  container.appendChild(wrap);

  let raf = 0;
  function play() {
    if (raf) cancelAnimationFrame(raf);
    const bars = Array.from(wrap.querySelectorAll("[data-bar]"));
    bars.forEach(b => { b.style.transition = "none"; b.style.transform = "scaleY(0)"; });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      bars.forEach((b, i) => {
        b.style.transition = "transform 0.85s cubic-bezier(0.22,1,0.36,1) " + (i * 80) + "ms";
        b.style.transform = "scaleY(1)";
      });
    }));
    const start = performance.now();
    const rev = wrap.querySelector('[data-k="rev"]');
    const yoy = wrap.querySelector('[data-k="yoy"]');
    const roi = wrap.querySelector('[data-k="roi"]');
    function tick(now) {
      const t = Math.min(1, (now - start) / 1000);
      const e = 1 - Math.pow(1 - t, 3);
      rev.textContent = "₹" + (12.4 * e).toFixed(1) + " Cr";
      yoy.textContent = "+" + (38.2 * e).toFixed(1) + "%";
      roi.textContent = (3.4 * e).toFixed(1) + "×";
      if (t < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  }
  wrap.querySelector('[data-role="go"]').onclick = play;
  play();
  return () => { if (raf) cancelAnimationFrame(raf); };
};

/* --------------------------------------------------------------------------
   8. Persistent header / morphing progress bar (5-Slide Deck)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["persistent-morphing-progress-bar"] = function (container, ctx) {
  const slides = [
    ["01 / INTRO", "Executive Summary", "Top breadcrumb & bottom bar never jump pixel positions across slides.", "#38bdf8"],
    ["02 / MARKET", "Demand grew 22% YoY", "Watch the active bottom chapter segment glide smoothly forward.", "#a78bfa"],
    ["03 / OPS", "Cycle time fell 41%", "Audience can instantly see we are halfway through the presentation.", "#fbbf24"],
    ["04 / FINANCE", "Payback in 11 months", "Steady anchored margins stop consecutive slides from wobbling.", "#34d399"],
    ["05 / ASK", "Approve ₹3.2 Cr Phase 2", "Final slide closes the bar at 100% cleanly.", "#fb7185"]
  ];
  let idx = 0;
  container.innerHTML =
    '<div style="position:relative;width:100%;height:100%;background:#080b14;display:flex;flex-direction:column;justify-content:space-between;padding:4.5% 6% 3.5%;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.1);font-family:var(--font-mono);font-size:0.7rem;">' +
        '<span data-role="crumb" style="letter-spacing:0.12em;"></span>' +
        '<span style="color:#64748b;">BOARD REVIEW // FY26</span>' +
      '</div>' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;">' +
        '<h2 data-role="ttl" style="font-size:clamp(1.8rem,4.2vw,3.3rem);font-weight:900;letter-spacing:-0.03em;margin-bottom:10px;transition:color 0.25s;"></h2>' +
        '<p data-role="dsc" style="font-size:clamp(0.9rem,1.4vw,1.08rem);color:#94a3b8;max-width:48ch;line-height:1.55;"></p>' +
      '</div>' +
      '<div>' +
        '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;position:relative;margin-bottom:8px;">' +
          slides.map((s, i) => '<button data-j="' + i + '" style="border:none;background:transparent;text-align:left;font-family:var(--font-mono);font-size:0.65rem;color:#64748b;cursor:pointer;padding:2px 0;">' + s[0] + '</button>').join("") +
        '</div>' +
        '<div style="position:relative;height:5px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;">' +
          '<div data-role="bar" style="position:absolute;top:0;left:0;height:100%;width:20%;border-radius:99px;transition:transform 0.45s cubic-bezier(0.22,1,0.36,1),background 0.3s;"></div>' +
        '</div>' +
      '</div>' +
    '</div>';

  const crumb = container.querySelector('[data-role="crumb"]');
  const ttl = container.querySelector('[data-role="ttl"]');
  const dsc = container.querySelector('[data-role="dsc"]');
  const bar = container.querySelector('[data-role="bar"]');
  const btns = Array.from(container.querySelectorAll("[data-j]"));

  function apply(i) {
    idx = (i + slides.length) % slides.length;
    const s = slides[idx];
    crumb.textContent = "PERSISTENT HEADER › " + s[0];
    crumb.style.color = s[3];
    ttl.textContent = s[1];
    dsc.textContent = s[2];
    bar.style.background = s[3];
    bar.style.transform = "translateX(" + (idx * 100) + "%)";
    btns.forEach((b, j) => { b.style.color = j === idx ? "#fff" : "#64748b"; });
  }
  btns.forEach((b, i) => b.onclick = () => { apply(i); ctx.syncDock(); });
  apply(0);
  ctx.registerDeck({ count: slides.length, getIndex: () => idx, go: apply });
};
