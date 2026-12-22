/* ==========================================================================
   demos-layouts.js — 9 Live 16:9 Slide Layouts & Structural Grid Labs
   ========================================================================== */

window.PPT_RENDERERS = window.PPT_RENDERERS || {};

/* --------------------------------------------------------------------------
   9. Big stat / hero KPI slide
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["big-stat-hero-kpi"] = function (container) {
  const kpis = [
    { val: "₹12 Cr", cap: "Annual cost saved after automating Line 3 packaging", eye: "FY26 COST IMPACT", col: "#38bdf8", bg: "#05070d" },
    { val: "3.4×", cap: "Output per labor-hour compared to manual baseline", eye: "PRODUCTIVITY MULTIPLE", col: "#fbbf24", bg: "#0d0905" },
    { val: "99.4%", cap: "First-pass yield with inline optical defect detection", eye: "QUALITY RELIABILITY", col: "#34d399", bg: "#050d0a" }
  ];
  let idx = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:6%;transition:background 0.35s;position:relative;";
  container.appendChild(wrap);

  function render() {
    const k = kpis[idx];
    wrap.style.background = "radial-gradient(circle at center, " + k.col + "1a 0%, " + k.bg + " 70%)";
    wrap.innerHTML =
      '<span style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.2em;color:' + k.col + ';font-weight:800;">' + k.eye + '</span>' +
      '<div style="font-size:clamp(4rem,11vw,8.2rem);font-weight:900;line-height:0.95;letter-spacing:-0.05em;font-variant-numeric:tabular-nums;margin:14px 0 18px;color:#fff;">' + k.val + '</div>' +
      '<p style="font-size:clamp(0.95rem,1.8vw,1.35rem);color:#cbd5e1;max-width:38ch;line-height:1.45;">' + k.cap + '</p>' +
      '<div class="demo-controls" style="position:absolute;bottom:16px;">' +
        kpis.map((x, i) => '<button data-k="' + i + '" class="demo-pill-btn ' + (i === idx ? "active" : "") + '">' + x.val + '</button>').join("") +
      '</div>';
    wrap.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { idx = Number(b.dataset.k); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   10. Bento slide grid
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["bento-slide-grid"] = function (container) {
  let light = false;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;padding:4.5% 5%;display:flex;flex-direction:column;justify-content:space-between;transition:background 0.25s;";
  container.appendChild(wrap);

  function render() {
    const bg = light ? "#f3f4f6" : "#06080f";
    const card = light ? "#ffffff" : "#111727";
    const bdr = light ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.09)";
    const ink = light ? "#0f172a" : "#f8fafc";
    const sub = light ? "#475569" : "#94a3b8";
    wrap.style.background = bg;
    wrap.style.color = ink;
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<h2 style="font-size:clamp(1.15rem,2vw,1.55rem);font-weight:900;letter-spacing:-0.02em;">Q3 Operations Bento Snapshot</h2>' +
        '<button class="demo-pill-btn" data-role="tog" style="' + (light ? "background:#0f172a;color:#fff;" : "") + '">' + (light ? "Dark Mode" : "Light Mode") + '</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:12px;flex:1;margin-top:12px;">' +
        '<div style="grid-row:span 2;background:linear-gradient(145deg,#1d4ed8,#7c3aed);border-radius:18px;padding:22px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.14em;opacity:0.85;">NET MARGIN GAIN</span>' +
          '<div><div style="font-size:clamp(2.4rem,4.5vw,3.8rem);font-weight:900;letter-spacing:-0.04em;font-variant-numeric:tabular-nums;">+6.4%</div><p style="font-size:0.82rem;opacity:0.9;line-height:1.45;">Driven by automated changeover cuts across 3 plants.</p></div>' +
        '</div>' +
        '<div style="background:' + card + ';border:1px solid ' + bdr + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-family:var(--font-mono);font-size:0.66rem;color:' + sub + ';">UPTIME</span>' +
          '<strong style="font-size:1.7rem;color:#10b981;font-variant-numeric:tabular-nums;">99.2%</strong>' +
        '</div>' +
        '<div style="background:' + card + ';border:1px solid ' + bdr + ';border-radius:18px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-family:var(--font-mono);font-size:0.66rem;color:' + sub + ';">PAYBACK</span>' +
          '<strong style="font-size:1.7rem;color:#f59e0b;font-variant-numeric:tabular-nums;">11 mo</strong>' +
        '</div>' +
        '<div style="grid-column:span 2;background:' + card + ';border:1px solid ' + bdr + ';border-radius:18px;padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.66rem;color:' + sub + ';"><span>MONTHLY THROUGHPUT</span><span style="color:#38bdf8;">PEAK Q3</span></div>' +
          '<div style="display:flex;align-items:flex-end;gap:8px;height:62px;">' +
            [40,52,48,65,72,88,96].map(h => '<div style="flex:1;height:' + h + '%;border-radius:6px;background:linear-gradient(180deg,#38bdf8,#6366f1);"></div>').join("") +
          '</div>' +
        '</div>' +
      '</div>';
    wrap.querySelector('[data-role="tog"]').onclick = () => { light = !light; render(); };
  }
  render();
};

/* --------------------------------------------------------------------------
   11. Split-screen (50/50 or 60/40 asymmetric)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["split-screen-asymmetric"] = function (container) {
  let ratio = "60/40";
  let flipped = false;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#0a0e1a;position:relative;display:grid;overflow:hidden;";
  container.appendChild(wrap);

  function render() {
    const cols = ratio === "50/50" ? "1fr 1fr" : (flipped ? "40% 60%" : "60% 40%");
    wrap.style.gridTemplateColumns = cols;
    const visual =
      '<div style="background:linear-gradient(145deg,#0f172a,#1e3a8a 55%,#0ea5e9);padding:8%;display:flex;flex-direction:column;justify-content:space-between;position:relative;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.16em;color:#bae6fd;">VISUAL ANCHOR // ' + ratio + '</span>' +
        '<svg viewBox="0 0 320 170" style="width:100%;max-height:58%;">' +
          '<rect x="20" y="100" width="44" height="50" rx="6" fill="rgba(255,255,255,0.22)"/>' +
          '<rect x="82" y="76" width="44" height="74" rx="6" fill="rgba(255,255,255,0.34)"/>' +
          '<rect x="144" y="48" width="44" height="102" rx="6" fill="rgba(255,255,255,0.52)"/>' +
          '<rect x="206" y="20" width="44" height="130" rx="6" fill="#fbbf24"/>' +
          '<line x1="12" y1="152" x2="290" y2="152" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>' +
        '</svg>' +
        '<span style="font-size:0.8rem;color:#e0f2fe;">Single focal chart keeps attention clean.</span>' +
      '</div>';
    const text =
      '<div style="background:#f8fafc;color:#0f172a;padding:8%;display:flex;flex-direction:column;justify-content:center;gap:14px;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#0284c7;font-weight:800;">KEY INSIGHTS</span>' +
        '<h2 style="font-size:clamp(1.25rem,2.4vw,1.95rem);font-weight:900;letter-spacing:-0.03em;line-height:1.1;">Automation tripled line throughput in Q4.</h2>' +
        '<ul style="list-style:none;display:grid;gap:10px;font-size:0.84rem;color:#334155;">' +
          '<li>• <strong>Changeover time:</strong> Cut from 42 to 11 mins</li>' +
          '<li>• <strong>Scrap loss:</strong> Dropped 4.2 percentage points</li>' +
          '<li>• <strong>Payback:</strong> Achieved inside 11 months</li>' +
        '</ul>' +
      '</div>';
    wrap.innerHTML = (flipped ? text + visual : visual + text) +
      '<div class="demo-controls" style="position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:10;">' +
        '<button class="demo-pill-btn ' + (ratio === "50/50" ? "active" : "") + '" data-r="50/50">50 / 50</button>' +
        '<button class="demo-pill-btn ' + (ratio === "60/40" ? "active" : "") + '" data-r="60/40">60 / 40</button>' +
        '<button class="demo-pill-btn" data-flip="1">⇄ Swap Sides</button>' +
      '</div>';
    wrap.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { ratio = b.dataset.r; render(); });
    wrap.querySelector("[data-flip]").onclick = () => { flipped = !flipped; render(); };
  }
  render();
};

/* --------------------------------------------------------------------------
   12. Section divider / chapter breather
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["section-divider-breather"] = function (container) {
  const styles = [
    { name: "Obsidian Dark", num: "02", ttl: "Operational Diagnosis", sub: "Where cycle time disappears across shifts", bg: "#05070c", fg: "#f8fafc", acc: "#38bdf8", rule: "rgba(255,255,255,0.16)" },
    { name: "Full-Color Signal", num: "03", ttl: "The Automation Blueprint", sub: "Phased capital plan for FY27–FY28", bg: "#ea580c", fg: "#fff", acc: "#fde68a", rule: "rgba(255,255,255,0.35)" },
    { name: "Minimal Swiss Paper", num: "04", ttl: "Financial Impact & Ask", sub: "Projected ROI and approval milestones", bg: "#f4f0e8", fg: "#141414", acc: "#c83e2b", rule: "#141414" }
  ];
  let idx = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;position:relative;display:flex;flex-direction:column;justify-content:center;padding:8% 9%;transition:background 0.35s,color 0.35s;";
  container.appendChild(wrap);
  function render() {
    const s = styles[idx];
    wrap.style.background = s.bg;
    wrap.style.color = s.fg;
    wrap.innerHTML =
      '<div style="display:flex;align-items:baseline;gap:28px;border-bottom:2px solid ' + s.rule + ';padding-bottom:20px;">' +
        '<span style="font-size:clamp(4rem,10vw,7.6rem);font-weight:900;line-height:0.85;letter-spacing:-0.05em;color:' + s.acc + ';font-variant-numeric:tabular-nums;">' + s.num + '</span>' +
        '<div><span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.18em;opacity:0.78;">CHAPTER DIVIDER</span>' +
        '<h2 style="font-size:clamp(1.8rem,4.2vw,3.3rem);font-weight:900;letter-spacing:-0.03em;margin-top:6px;">' + s.ttl + '</h2></div>' +
      '</div>' +
      '<p style="margin-top:18px;font-size:clamp(0.95rem,1.6vw,1.25rem);opacity:0.82;">' + s.sub + '</p>' +
      '<div class="demo-controls" style="position:absolute;bottom:16px;left:50%;transform:translateX(-50%);">' +
        styles.map((x, i) => '<button data-s="' + i + '" class="demo-pill-btn ' + (i === idx ? "active" : "") + '">' + x.name + '</button>').join("") +
      '</div>';
    wrap.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { idx = Number(b.dataset.s); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   13. Before vs. After / comparison matrix
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["before-after-comparison-matrix"] = function (container) {
  let mode = "ba";
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#090d16;padding:5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    const body = mode === "ba"
      ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;margin:14px 0;">' +
          '<div style="border-radius:16px;padding:22px;background:#161922;border:1px solid rgba(255,255,255,0.1);color:#94a3b8;display:flex;flex-direction:column;justify-content:center;gap:12px;">' +
            '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#fb7185;font-weight:800;">✕ BEFORE — MANUAL</span>' +
            '<h3 style="font-size:1.35rem;color:#e2e8f0;">42 min changeover</h3>' +
            '<ul style="list-style:none;display:grid;gap:8px;font-size:0.84rem;"><li>• Paper job logs entered next day</li><li>• 6.1% average batch scrap</li><li>• Reactive breakdown repair</li></ul>' +
          '</div>' +
          '<div style="border-radius:16px;padding:22px;background:linear-gradient(155deg,rgba(16,185,129,0.22),rgba(14,116,144,0.14));border:1.5px solid #34d399;color:#f8fafc;display:flex;flex-direction:column;justify-content:center;gap:12px;">' +
            '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#34d399;font-weight:800;">✓ AFTER — AUTOMATED</span>' +
            '<h3 style="font-size:1.35rem;">11 min changeover</h3>' +
            '<ul style="list-style:none;display:grid;gap:8px;font-size:0.84rem;"><li>• Live PLC stream to ops board</li><li>• 1.9% batch scrap rate</li><li>• Predictive vibration alerts</li></ul>' +
          '</div>' +
        '</div>'
      : '<div style="flex:1;display:grid;align-items:center;margin:10px 0;">' +
          '<table style="width:100%;border-collapse:collapse;font-size:0.84rem;background:#0e1422;border-radius:12px;overflow:hidden;">' +
            '<thead><tr style="border-bottom:1px solid rgba(255,255,255,0.14);">' +
              '<th style="padding:12px;text-align:left;color:#94a3b8;">Criteria</th>' +
              '<th style="padding:12px;text-align:center;color:#94a3b8;">Vendor A</th>' +
              '<th style="padding:12px;text-align:center;background:rgba(56,189,248,0.16);color:#38bdf8;">Recommended ✓</th>' +
              '<th style="padding:12px;text-align:center;color:#94a3b8;">In-House</th>' +
            '</tr></thead>' +
            '<tbody>' +
              [["Payback < 12 mo", "✕", "✓", "✕"], ["PLC Integration", "Partial", "✓ Native", "Manual"], ["24/7 Local Support", "✕", "✓", "✓"], ["Capex Efficiency", "High", "Optimal", "Medium"]].map(r =>
                '<tr style="border-bottom:1px solid rgba(255,255,255,0.06);">' +
                  '<td style="padding:11px 12px;font-weight:600;">' + r[0] + '</td>' +
                  '<td style="padding:11px;text-align:center;color:#94a3b8;">' + r[1] + '</td>' +
                  '<td style="padding:11px;text-align:center;background:rgba(56,189,248,0.1);color:#34d399;font-weight:800;">' + r[2] + '</td>' +
                  '<td style="padding:11px;text-align:center;color:#94a3b8;">' + r[3] + '</td>' +
                '</tr>'
              ).join("") +
            '</tbody>' +
          '</table>' +
        '</div>';
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<h2 style="font-size:clamp(1.2rem,2.3vw,1.7rem);font-weight:900;">Manual vs. Automated Comparison</h2>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="demo-pill-btn ' + (mode === "ba" ? "active" : "") + '" data-m="ba">Before / After</button>' +
          '<button class="demo-pill-btn ' + (mode === "mx" ? "active" : "") + '" data-m="mx">Rubric Matrix</button>' +
        '</div>' +
      '</div>' + body +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;">Keep tables ≤ 5 rows and always highlight the winning column</div>';
    wrap.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   14. Horizontal roadmap / chevron timeline
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["horizontal-roadmap-timeline"] = function (container) {
  const phases = [
    { q: "Q1 FY27", name: "Discover", col: "#38bdf8", owner: "Ops + Engg", kpi: "Audit 100% lines", bullets: ["Map manual downtime logs", "Finalize PLC vendor specs"] },
    { q: "Q2 FY27", name: "Pilot", col: "#a78bfa", owner: "Automation", kpi: "Line 3 Live", bullets: ["Deploy sensor gateway", "Validate 11-min changeover"] },
    { q: "Q3 FY27", name: "Scale", col: "#fbbf24", owner: "Plant Heads", kpi: "3 Plants Live", bullets: ["Roll out optical QA cams", "Train shift supervisors"] },
    { q: "Q4 FY27", name: "Optimize", col: "#34d399", owner: "Finance", kpi: "+6.4% Margin", bullets: ["Predictive maintenance alerts", "Close FY27 ROI audit"] }
  ];
  let sel = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    const p = phases[sel];
    wrap.innerHTML =
      '<div><span style="font-family:var(--font-mono);font-size:0.7rem;color:#38bdf8;letter-spacing:0.14em;">FY27 EXECUTION SPINE</span>' +
      '<h2 style="font-size:clamp(1.3rem,2.6vw,1.95rem);font-weight:900;margin-top:4px;">Four-quarter rollout from pilot to full scale</h2></div>' +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">' +
        phases.map((ph, i) =>
          '<button data-i="' + i + '" style="border:none;cursor:pointer;padding:18px 14px;background:' + (i === sel ? ph.col : "#131b2e") + ';color:' + (i === sel ? "#050810" : "#cbd5e1") + ';clip-path:polygon(0 0,90% 0,100% 50%,90% 100%,0 100%,7% 50%);text-align:center;transition:transform 0.2s,background 0.2s;">' +
            '<div style="font-family:var(--font-mono);font-size:0.68rem;font-weight:800;">' + ph.q + '</div>' +
            '<div style="font-size:1.05rem;font-weight:900;margin-top:3px;">' + ph.name + '</div>' +
          '</button>'
        ).join("") +
      '</div>' +
      '<div style="border-radius:16px;padding:20px 24px;background:#0f1626;border:1.5px solid ' + p.col + '66;display:grid;grid-template-columns:1fr 1.6fr;gap:18px;align-items:center;">' +
        '<div><span style="font-family:var(--font-mono);font-size:0.68rem;color:' + p.col + ';font-weight:800;">' + p.q + ' // ' + p.owner.toUpperCase() + '</span><h3 style="font-size:1.45rem;font-weight:900;margin-top:4px;">' + p.kpi + '</h3></div>' +
        '<ul style="list-style:none;display:grid;gap:8px;font-size:0.86rem;color:#e2e8f0;">' + p.bullets.map(b => '<li>→ ' + b + '</li>').join("") + '</ul>' +
      '</div>';
    wrap.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { sel = Number(b.dataset.i); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   15. 2×2 quadrant / pyramid / funnel framework
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["quadrant-pyramid-funnel"] = function (container) {
  let fw = "quad";
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    let viz = "";
    if (fw === "quad") {
      viz =
        '<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:10px;width:min(620px,100%);height:290px;margin:auto;position:relative;">' +
          '<div style="border-radius:12px;background:#111827;border:1px solid rgba(255,255,255,0.1);padding:16px;"><strong style="color:#94a3b8;font-size:0.76rem;font-family:var(--font-mono);">BIG BETS</strong><div style="font-size:0.9rem;margin-top:8px;">Autonomous warehouse</div></div>' +
          '<div style="border-radius:12px;background:rgba(52,211,153,0.16);border:1.5px solid #34d399;padding:16px;"><strong style="color:#34d399;font-size:0.76rem;font-family:var(--font-mono);">★ QUICK WINS</strong><div style="font-size:0.95rem;font-weight:800;margin-top:8px;">PLC auto-changeover<br/>Inline optical QA</div></div>' +
          '<div style="border-radius:12px;background:#0d111d;border:1px solid rgba(255,255,255,0.08);padding:16px;"><strong style="color:#64748b;font-size:0.76rem;font-family:var(--font-mono);">DEFER</strong><div style="font-size:0.86rem;color:#64748b;margin-top:8px;">Custom ERP fork</div></div>' +
          '<div style="border-radius:12px;background:#111827;border:1px solid rgba(255,255,255,0.1);padding:16px;"><strong style="color:#fbbf24;font-size:0.76rem;font-family:var(--font-mono);">FILL-INS</strong><div style="font-size:0.9rem;margin-top:8px;">Shift wall dashboards</div></div>' +
        '</div>';
    } else if (fw === "pyr") {
      viz =
        '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;flex:1;">' +
          '<div style="width:220px;padding:18px;text-align:center;background:#fbbf24;color:#050810;border-radius:12px;font-weight:900;">1. Vision &amp; Margin Goal</div>' +
          '<div style="width:360px;padding:18px;text-align:center;background:#38bdf8;color:#050810;border-radius:12px;font-weight:900;">2. Automated Workflows &amp; QA</div>' +
          '<div style="width:520px;max-width:95%;padding:18px;text-align:center;background:#1e293b;color:#f8fafc;border:1px solid rgba(255,255,255,0.2);border-radius:12px;font-weight:800;">3. Clean Sensor Data &amp; Trained Teams</div>' +
        '</div>';
    } else {
      viz =
        '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex:1;font-variant-numeric:tabular-nums;">' +
          [["100%", "4,200 Leads Captured", "#38bdf8"], ["72%", "1,840 Qualified Demos", "#818cf8"], ["48%", "610 Trials Active", "#a78bfa"], ["28%", "172 Closed Accounts", "#34d399"]].map(f =>
            '<div style="width:' + f[0] + ';max-width:560px;padding:14px 18px;border-radius:12px;background:' + f[2] + ';color:#050810;font-weight:900;text-align:center;font-size:0.88rem;">' + f[1] + '</div>'
          ).join("") +
        '</div>';
    }
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<h2 style="font-size:clamp(1.2rem,2.2vw,1.65rem);font-weight:900;">Strategic Framework Visuals</h2>' +
        '<div style="display:flex;gap:6px;">' +
          [["quad", "2×2 Quadrant"], ["pyr", "Pyramid"], ["fun", "Funnel"]].map(x =>
            '<button class="demo-pill-btn ' + (fw === x[0] ? "active" : "") + '" data-fw="' + x[0] + '">' + x[1] + '</button>'
          ).join("") +
        '</div>' +
      '</div>' + viz +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;text-align:center;">Match framework shape to relationship: prioritize, layer, or narrow</div>';
    wrap.querySelectorAll("[data-fw]").forEach(b => b.onclick = () => { fw = b.dataset.fw; render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   16. Full-bleed visual + gradient scrim
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["full-bleed-gradient-scrim"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100%;height:100%;overflow:hidden;background:linear-gradient(135deg,#0ea5e9 0%,#f97316 55%,#fbbf24 100%);display:flex;align-items:center;padding:8%;";
  wrap.innerHTML =
    '<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;">' +
      '<circle cx="610" cy="145" r="78" fill="#fef08a" opacity="0.88"/>' +
      '<path d="M0 360 L180 210 L320 300 L500 130 L680 290 L800 220 L800 450 L0 450 Z" fill="#7c2d12" opacity="0.65"/>' +
      '<path d="M0 400 L220 270 L420 340 L610 230 L800 330 L800 450 L0 450 Z" fill="#1e293b" opacity="0.8"/>' +
    '</svg>' +
    '<div data-role="scrim" style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,7,14,0.8) 0%,rgba(5,7,14,0.35) 55%,rgba(5,7,14,0) 100%);"></div>' +
    '<div style="position:relative;z-index:2;max-width:460px;color:#fff;">' +
      '<span style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.18em;color:#fde68a;">FIELD REPORT // 2026</span>' +
      '<h2 style="font-size:clamp(2rem,4.4vw,3.4rem);font-weight:900;letter-spacing:-0.03em;line-height:1.02;margin:10px 0 12px;">Built for Remote Horizons.</h2>' +
      '<p style="font-size:0.95rem;line-height:1.55;opacity:0.92;">Slide the scrim down to 0% to see why bare photos ruin text contrast—keep it near 65%–80%.</p>' +
    '</div>' +
    '<div class="demo-controls" style="position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:5;">' +
      '<label>Gradient Scrim <input type="range" data-role="s" min="0" max="95" value="80"> <span data-role="v" style="font-family:var(--font-mono);width:36px;">80%</span></label>' +
    '</div>';
  container.appendChild(wrap);
  const scrim = wrap.querySelector('[data-role="scrim"]');
  const s = wrap.querySelector('[data-role="s"]');
  const v = wrap.querySelector('[data-role="v"]');
  s.oninput = () => {
    const a = Number(s.value) / 100;
    v.textContent = s.value + "%";
    scrim.style.background = "linear-gradient(90deg,rgba(5,7,14," + a + ") 0%,rgba(5,7,14," + (a * 0.42).toFixed(2) + ") 56%,rgba(5,7,14,0) 100%)";
  };
};

/* --------------------------------------------------------------------------
   17. 3-column / 4-column pillar cards
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["three-four-column-pillars"] = function (container) {
  const pillars = [
    ["⚡", "Speed", "Cut batch cycle times by 34% via parallel PLC loops.", "#38bdf8"],
    ["🎯", "Precision", "Maintain ±0.04 mm tolerance across every robotic pass.", "#a78bfa"],
    ["₹", "Margin", "Save ₹1.1 Cr/month in scrap and energy overhead.", "#34d399"],
    ["🛡", "Safety", "Enforce zero-override interlocks across 12 workcells.", "#fbbf24"]
  ];
  let cols = 3;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#080c16;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    const shown = pillars.slice(0, cols);
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<div><span style="font-family:var(--font-mono);font-size:0.7rem;color:#a78bfa;letter-spacing:0.14em;">PARALLEL CONCEPTS</span>' +
        '<h2 style="font-size:clamp(1.3rem,2.4vw,1.9rem);font-weight:900;margin-top:4px;">Aligned Pillar Architecture</h2></div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="demo-pill-btn ' + (cols === 3 ? "active" : "") + '" data-c="3">3 Columns</button>' +
          '<button class="demo-pill-btn ' + (cols === 4 ? "active" : "") + '" data-c="4">4 Columns</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:14px;flex:1;margin:18px 0;">' +
        shown.map(p =>
          '<div style="border-radius:16px;padding:22px 18px;background:#111727;border-top:3px solid ' + p[3] + ';border-left:1px solid rgba(255,255,255,0.08);border-right:1px solid rgba(255,255,255,0.08);border-bottom:1px solid rgba(255,255,255,0.08);display:flex;flex-direction:column;justify-content:space-between;">' +
            '<span style="font-size:1.8rem;">' + p[0] + '</span>' +
            '<div><h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px;color:' + p[3] + ';">' + p[1] + '</h3><p style="font-size:0.82rem;color:#cbd5e1;line-height:1.48;">' + p[2] + '</p></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;">Cap each card to 12–16 words so tops &amp; bottoms stay aligned</div>';
    wrap.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { cols = Number(b.dataset.c); render(); });
  }
  render();
};
