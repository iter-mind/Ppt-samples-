/* ==========================================================================
   demos-storytelling.js — 9 Storytelling, Data Viz & Typography Labs
   ========================================================================== */

window.PPT_RENDERERS = window.PPT_RENDERERS || {};

/* --------------------------------------------------------------------------
   26. Action titles (conclusion-first headlines)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["action-titles-insight-first"] = function (container) {
  let sharp = true;
  const cases = [
    { weak: "Q3 Margins", strong: "Q3 margins jumped 6.4% on automation.", note: "Leads with metric + driver instead of generic label." },
    { weak: "Customer Churn", strong: "Onboarding fixes cut 90-day churn in half.", note: "Answers 'what happened?' before eyes hit the chart." },
    { weak: "Capex Request", strong: "Approve ₹3.2 Cr to unlock ₹12 Cr annual savings.", note: "Frames the slide as a decision with payback." }
  ];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#ffffff;color:#0f172a;padding:5.5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f172a;padding-bottom:10px;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;font-weight:800;color:' + (sharp ? "#059669" : "#dc2626") + ';">' + (sharp ? "✓ ACTION TITLES (INSIGHT FIRST)" : "✕ WEAK TOPIC LABELS") + '</span>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="demo-pill-btn ' + (!sharp ? "active" : "") + '" data-m="0" style="' + (!sharp ? "background:#0f172a;color:#fff;" : "color:#0f172a;border-color:#cbd5e1;") + '">Weak Labels</button>' +
          '<button class="demo-pill-btn ' + (sharp ? "active" : "") + '" data-m="1" style="' + (sharp ? "background:#059669;color:#fff;border-color:#059669;" : "color:#0f172a;border-color:#cbd5e1;") + '">Action Titles</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:grid;gap:14px;flex:1;align-content:center;">' +
        cases.map((c, i) =>
          '<div style="padding:16px 20px;border-radius:12px;background:' + (sharp ? "#f0fdf4" : "#f1f5f9") + ';border-left:4px solid ' + (sharp ? "#059669" : "#94a3b8") + ';">' +
            '<span style="font-family:var(--font-mono);font-size:0.66rem;color:#64748b;">SLIDE 0' + (i + 2) + ' HEADLINE</span>' +
            '<h3 style="font-size:clamp(1.05rem,2vw,1.45rem);font-weight:900;margin:3px 0;color:#0f172a;">' + (sharp ? c.strong : c.weak) + '</h3>' +
            '<p style="font-size:0.78rem;color:#475569;">' + (sharp ? c.note : "Audience still has to hunt through the slide to find the point.") + '</p>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;">Read ONLY your slide headlines aloud — they should form the entire story.</div>';
    wrap.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { sharp = b.dataset.m === "1"; render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   27. One core idea per slide (Cluttered 3-in-1 → 3 Crisp Slides)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["one-core-idea-per-slide"] = function (container) {
  let clean = true;
  let subIdx = 0;
  const splitSlides = [
    ["01 / REVENUE", "₹12.4 Cr", "Up 38% YoY on automated packaging throughput.", "#38bdf8"],
    ["02 / HIRING", "+18 Engineers", "PLC, vision QA, and maintenance leads onboarded.", "#a78bfa"],
    ["03 / KEY RISK", "Chip Lead Time", "12-week buffer ordered to protect Q4 installations.", "#fb7185"]
  ];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    const body = !clean
      ? '<div style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px;border:1.5px dashed rgba(251,113,133,0.45);border-radius:14px;background:#131019;font-size:0.75rem;color:#cbd5e1;align-content:start;">' +
          '<div style="grid-column:span 3;color:#fb7185;font-family:var(--font-mono);font-size:0.68rem;font-weight:800;">✕ CRAMMED: 3 COMPETING TOPICS ON ONE SLIDE</div>' +
          '<div style="background:rgba(255,255,255,0.04);padding:12px;border-radius:8px;"><strong>Revenue:</strong> Q1 was ₹2.1 Cr, Q2 ₹2.8 Cr, Q3 ₹3.5 Cr, Q4 ₹4.0 Cr totalling ₹12.4 Cr (+38% YoY). Margins improved due to scrap reduction...</div>' +
          '<div style="background:rgba(255,255,255,0.04);padding:12px;border-radius:8px;"><strong>Hiring Plan:</strong> Need 8 PLC programmers, 4 optical QA engineers, 6 shift technicians across Pune &amp; Nagpur before Q3...</div>' +
          '<div style="background:rgba(255,255,255,0.04);padding:12px;border-radius:8px;"><strong>Risks &amp; Notes:</strong> Semiconductor lead times are 12 wks; vendor B quoted 8% lower; confirm budget signoff Friday...</div>' +
        '</div>'
      : '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border-radius:16px;background:radial-gradient(circle,' + splitSlides[subIdx][3] + '18,#0a0e1a 70%);border:1.5px solid ' + splitSlides[subIdx][3] + '55;padding:24px;">' +
          '<span style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.18em;color:' + splitSlides[subIdx][3] + ';font-weight:800;">' + splitSlides[subIdx][0] + ' (SLIDE ' + (subIdx + 1) + ' OF 3)</span>' +
          '<div style="font-size:clamp(2.8rem,6.5vw,4.8rem);font-weight:900;letter-spacing:-0.04em;margin:10px 0;">' + splitSlides[subIdx][1] + '</div>' +
          '<p style="font-size:0.98rem;color:#cbd5e1;max-width:42ch;">' + splitSlides[subIdx][2] + '</p>' +
          '<div style="display:flex;gap:8px;margin-top:18px;">' +
            splitSlides.map((s, i) => '<button data-si="' + i + '" class="demo-pill-btn ' + (i === subIdx ? "active" : "") + '">Slide ' + (i + 1) + '</button>').join("") +
          '</div>' +
        '</div>';
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<h2 style="font-size:clamp(1.15rem,2.2vw,1.6rem);font-weight:900;">One Core Idea Per Slide</h2>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="demo-pill-btn ' + (!clean ? "active" : "") + '" data-c="0">1 Crammed Slide</button>' +
          '<button class="demo-pill-btn ' + (clean ? "active" : "") + '" data-c="1">3 Clean Slides</button>' +
        '</div>' +
      '</div>' + body +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;margin-top:8px;">Slides are free — audience attention is scarce.</div>';
    wrap.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { clean = b.dataset.c === "1"; render(); });
    wrap.querySelectorAll("[data-si]").forEach(b => b.onclick = () => { subIdx = Number(b.dataset.si); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   28. Highlight-one / mute-the-rest charts (Clickable Bars)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["highlight-one-mute-rest-chart"] = function (container) {
  const data = [
    { name: "North", val: 18.4, note: "North posted steady 18.4% margin led by seasonal contracts." },
    { name: "West", val: 28.6, note: "West outperformed every region at 28.6% after full line automation." },
    { name: "Central", val: 21.2, note: "Central held solid at 21.2% with balanced SKU mix." },
    { name: "South", val: 19.5, note: "South sits at 19.5% awaiting Q3 sensor upgrade." },
    { name: "Export", val: 16.8, note: "Export trailed at 16.8% due to container freight spikes." }
  ];
  let sel = 1;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#ffffff;color:#0f172a;padding:5.5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    const d = data[sel];
    wrap.innerHTML =
      '<div>' +
        '<span style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;letter-spacing:0.12em;">CLICK ANY BAR TO SPOTLIGHT</span>' +
        '<h2 style="font-size:clamp(1.2rem,2.3vw,1.72rem);font-weight:900;margin-top:4px;letter-spacing:-0.02em;"><span style="color:#ea580c;">' + d.name + '</span>: ' + d.note + '</h2>' +
      '</div>' +
      '<div style="display:flex;align-items:flex-end;gap:20px;height:56%;border-bottom:2px solid #cbd5e1;padding:0 16px;">' +
        data.map((it, i) => {
          const on = i === sel;
          const h = Math.round((it.val / 32) * 100);
          return '<button data-bi="' + i + '" style="flex:1;height:100%;border:none;background:transparent;cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;">' +
            '<span style="font-family:var(--font-mono);font-size:0.84rem;font-weight:' + (on ? "900" : "600") + ';color:' + (on ? "#ea580c" : "#94a3b8") + ';font-variant-numeric:tabular-nums;">' + it.val.toFixed(1) + '%</span>' +
            '<div style="width:100%;height:' + h + '%;border-radius:6px 6px 0 0;background:' + (on ? "#ea580c" : "#e2e8f0") + ';transition:background 0.25s,transform 0.2s;transform:' + (on ? "scaleY(1.02)" : "scaleY(1)") + ';transform-origin:bottom;"></div>' +
          '</button>';
        }).join("") +
      '</div>' +
      '<div style="display:flex;gap:20px;padding:0 16px;text-align:center;font-size:0.8rem;font-weight:700;">' +
        data.map((it, i) => '<span style="flex:1;color:' + (i === sel ? "#0f172a" : "#94a3b8") + ';">' + it.name + '</span>').join("") +
      '</div>';
    wrap.querySelectorAll("[data-bi]").forEach(b => b.onclick = () => { sel = Number(b.dataset.bi); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   29. Direct data labels (no chartjunk)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["direct-data-labels-no-chartjunk"] = function (container) {
  let clean = true;
  const vals = [["Q1", 44, "44"], ["Q2", 58, "58"], ["Q3", 76, "76"], ["Q4", 94, "94"]];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#ffffff;color:#0f172a;padding:5.5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<h2 style="font-size:clamp(1.2rem,2.2vw,1.65rem);font-weight:900;">Units Shipped (Thousands)</h2>' +
        '<button class="demo-pill-btn active" data-tog="1" style="background:' + (clean ? "#059669" : "#dc2626") + ';color:#fff;border:none;">' + (clean ? "✓ Chartjunk Stripped" : "✕ Noisy Default Chart") + '</button>' +
      '</div>' +
      '<div style="position:relative;flex:1;margin:16px 0;padding:' + (clean ? "24px 16px 0" : "24px 48px 10px") + ';border:' + (clean ? "none" : "2px solid #334155") + ';background:' + (clean ? "transparent" : "repeating-linear-gradient(0deg,transparent 0 28px,#cbd5e1 29px 30px)") + ';display:flex;align-items:flex-end;gap:22px;border-bottom:2px solid #334155;">' +
        (!clean ? '<div style="position:absolute;top:10px;right:12px;border:1px solid #475569;background:#fff;padding:4px 8px;font-size:0.68rem;">■ Units Shipped (k)</div><div style="position:absolute;left:8px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:space-between;font-size:0.65rem;color:#475569;padding:8px 0;"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>' : '') +
        vals.map(v =>
          '<div style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;">' +
            (clean ? '<strong style="font-family:var(--font-mono);font-size:0.95rem;color:#0f172a;">' + v[2] + 'k</strong>' : '') +
            '<div style="width:100%;height:' + v[1] + '%;background:' + (clean ? (v[0] === "Q4" ? "#0f766e" : "#94a3b8") : "#3b82f6") + ';border:' + (clean ? "none" : "2px solid #1e3a8a") + ';border-radius:' + (clean ? "6px 6px 0 0" : "0") + ';box-shadow:' + (clean ? "none" : "6px 6px 0 rgba(0,0,0,0.2)") + ';"></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="display:flex;gap:22px;padding:0 ' + (clean ? "16px" : "48px") + ';font-weight:700;font-size:0.82rem;text-align:center;">' +
        vals.map(v => '<span style="flex:1;">' + v[0] + '</span>').join("") +
      '</div>';
    wrap.querySelector("[data-tog]").onclick = () => { clean = !clean; render(); };
  }
  render();
};

/* --------------------------------------------------------------------------
   30. Callout annotations & takeaway pill
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["callout-annotations-takeaway-pill"] = function (container) {
  let showCallout = true;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#0a0f1c;color:#f8fafc;padding:5% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<h2 style="font-size:clamp(1.2rem,2.2vw,1.6rem);font-weight:900;">Weekly Output Trend (Units / Shift)</h2>' +
        '<button class="demo-pill-btn active" data-tog="1">' + (showCallout ? "Hide Annotations" : "Show Annotations") + '</button>' +
      '</div>' +
      '<svg viewBox="0 0 760 240" style="width:100%;max-height:56%;">' +
        '<line x1="30" y1="210" x2="730" y2="210" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>' +
        '<polyline points="40,175 160,168 280,172 390,152 500,82 610,56 710,38" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        (showCallout ?
          '<circle cx="390" cy="152" r="8" fill="#fbbf24"/>' +
          '<line x1="390" y1="142" x2="315" y2="72" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<rect x="148" y="28" width="195" height="44" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5"/>' +
          '<text x="245" y="48" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle" font-family="monospace">WEEK 4: PLC GO-LIVE</text>' +
          '<text x="245" y="64" fill="#e2e8f0" font-size="10.5" text-anchor="middle">Inflection point: +46% jump</text>'
          : '') +
      '</svg>' +
      (showCallout
        ? '<div style="padding:10px 16px;border-radius:999px;background:rgba(52,211,153,0.14);border:1px solid rgba(52,211,153,0.4);font-size:0.84rem;color:#ecfdf5;text-align:center;"><strong>SO WHAT:</strong> Replicating the Week 4 PLC patch on Lines 1 &amp; 2 adds ₹8.4 Cr/year capacity.</div>'
        : '<div style="font-family:var(--font-mono);font-size:0.74rem;color:#64748b;text-align:center;">Without annotations, the room wastes 2 minutes guessing why the line jumped.</div>');
    wrap.querySelector("[data-tog]").onclick = () => { showCallout = !showCallout; render(); };
  }
  render();
};

/* --------------------------------------------------------------------------
   31. 60-30-10 color rule
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["color-rule-60-30-10"] = function (container) {
  const pals = [
    { name: "Slate / Navy / Amber", c60: "#f8fafc", c30: "#1e293b", c10: "#d97706", ink: "#0f172a" },
    { name: "Cream / Ink / Vermilion", c60: "#f4f0e8", c30: "#27272a", c10: "#dc2626", ink: "#141414" },
    { name: "Charcoal / Zinc / Cyan", c60: "#090b12", c30: "#1e293b", c10: "#22d3ee", ink: "#f8fafc" }
  ];
  let idx = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:5.5% 6%;transition:background 0.3s;";
  container.appendChild(wrap);
  function render() {
    const p = pals[idx];
    wrap.style.background = p.c60;
    wrap.style.color = p.ink;
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<strong style="font-family:var(--font-mono);font-size:0.74rem;letter-spacing:0.12em;">60 / 30 / 10 DISCIPLINE</strong>' +
        '<div style="display:flex;gap:6px;">' +
          pals.map((x, i) => '<button data-p="' + i + '" class="demo-pill-btn" style="background:' + (i === idx ? p.c10 : "rgba(128,128,128,0.2)") + ';color:' + (i === idx ? "#fff" : p.ink) + ';border:none;">' + x.name + '</button>').join("") +
        '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.4fr 1fr;gap:20px;align-items:center;">' +
        '<div><h2 style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:900;letter-spacing:-0.03em;margin-bottom:8px;">Balanced Color<br/>Feels <span style="color:' + p.c10 + ';">Effortless.</span></h2>' +
        '<p style="font-size:0.88rem;opacity:0.78;line-height:1.5;">60% calm canvas + 30% structural text/panels + 10% unmistakable accent signal.</p></div>' +
        '<div style="background:' + p.c30 + ';color:#f8fafc;border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:8px;">' +
          '<span style="font-family:var(--font-mono);font-size:0.68rem;opacity:0.75;">30% NEUTRAL CARD</span>' +
          '<strong style="font-size:2rem;color:' + p.c10 + ';font-variant-numeric:tabular-nums;">10% Signal</strong>' +
          '<span style="font-size:0.78rem;opacity:0.8;">Reserved exclusively for decisions &amp; KPIs.</span>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;height:28px;border-radius:10px;overflow:hidden;border:1px solid rgba(128,128,128,0.35);font-family:var(--font-mono);font-size:0.7rem;font-weight:800;">' +
        '<div style="width:60%;background:' + p.c60 + ';color:' + p.ink + ';display:grid;place-items:center;">60% Dominant</div>' +
        '<div style="width:30%;background:' + p.c30 + ';color:#fff;display:grid;place-items:center;">30% Neutral</div>' +
        '<div style="width:10%;background:' + p.c10 + ';color:#fff;display:grid;place-items:center;">10%</div>' +
      '</div>';
    wrap.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { idx = Number(b.dataset.p); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   32. High display-to-body size ratio
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["high-display-body-ratio"] = function (container) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:6% 7%;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;";
  wrap.innerHTML =
    '<div style="font-family:var(--font-mono);font-size:0.72rem;color:#34d399;letter-spacing:0.14em;">RATIO: <span data-role="rat">3.4×</span> (<span data-role="pt">54px</span> title / 16px body)</div>' +
    '<div style="max-width:680px;">' +
      '<h1 data-role="h" style="font-weight:900;letter-spacing:-0.04em;line-height:1.02;margin-bottom:14px;color:#fff;font-size:54px;">Command the Back Row.</h1>' +
      '<p style="font-size:16px;color:#94a3b8;line-height:1.55;">Body labels remain steady at 16px while your display headline scales up to keynote proportions.</p>' +
    '</div>' +
    '<div class="demo-controls">' +
      '<label>Title-to-Body Ratio <input type="range" data-role="r" min="12" max="40" value="34"> <span data-role="tag" style="font-family:var(--font-mono);color:#34d399;">Keynote Ready</span></label>' +
    '</div>';
  container.appendChild(wrap);
  const h = wrap.querySelector('[data-role="h"]');
  const r = wrap.querySelector('[data-role="r"]');
  const rat = wrap.querySelector('[data-role="rat"]');
  const pt = wrap.querySelector('[data-role="pt"]');
  const tag = wrap.querySelector('[data-role="tag"]');
  r.oninput = () => {
    const mult = Number(r.value) / 10;
    const px = Math.round(16 * mult);
    h.style.fontSize = px + "px";
    rat.textContent = mult.toFixed(1) + "×";
    pt.textContent = px + "px";
    if (mult < 1.8) { tag.textContent = "Flat Doc Look"; tag.style.color = "#fb7185"; }
    else if (mult < 2.8) { tag.textContent = "Clean Slide"; tag.style.color = "#fbbf24"; }
    else { tag.textContent = "Keynote Ready"; tag.style.color = "#34d399"; }
  };
};

/* --------------------------------------------------------------------------
   33. Consistent grid margins & footer breadcrumbs
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["consistent-margins-breadcrumbs"] = function (container) {
  let guides = true;
  let sIdx = 0;
  const slides = [
    ["01 / CONTEXT › BASELINE", "Current line runs at 68% capacity.", "Left edge locked at exact 7% safe zone across all three slides."],
    ["02 / STRATEGY › OPTION B", "Adding PLC automation lifts capacity to 94%.", "Notice zero horizontal wobble when switching slides rapidly."],
    ["03 / FINANCE › APPROVAL", "Net payback finishes inside 11 months.", "Breadcrumb & tabular slide number never move a single pixel."]
  ];
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100%;height:100%;background:#0a0e19;overflow:hidden;";
  container.appendChild(wrap);
  function render() {
    const s = slides[sIdx];
    wrap.innerHTML =
      (guides ?
        '<div style="position:absolute;top:0;bottom:0;left:7%;width:1px;background:rgba(244,63,94,0.8);z-index:10;pointer-events:none;"></div>' +
        '<div style="position:absolute;top:0;bottom:0;right:7%;width:1px;background:rgba(244,63,94,0.8);z-index:10;pointer-events:none;"></div>' +
        '<div style="position:absolute;left:0;right:0;top:8%;height:1px;background:rgba(244,63,94,0.6);z-index:10;pointer-events:none;"></div>' +
        '<div style="position:absolute;left:0;right:0;bottom:10%;height:1px;background:rgba(244,63,94,0.6);z-index:10;pointer-events:none;"></div>'
        : '') +
      '<div style="position:absolute;inset:8% 7% 10% 7%;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#38bdf8;letter-spacing:0.12em;">' + s[0] + '</span>' +
          '<div style="display:flex;gap:6px;">' +
            '<button class="demo-pill-btn ' + (guides ? "active" : "") + '" data-g="1">' + (guides ? "Hide Safe Guides" : "Show Safe Guides") + '</button>' +
            slides.map((_, i) => '<button class="demo-pill-btn ' + (i === sIdx ? "active" : "") + '" data-s="' + i + '">S' + (i + 1) + '</button>').join("") +
          '</div>' +
        '</div>' +
        '<div><h2 style="font-size:clamp(1.65rem,3.4vw,2.6rem);font-weight:900;letter-spacing:-0.03em;margin-bottom:10px;max-width:18ch;">' + s[1] + '</h2>' +
        '<p style="color:#94a3b8;font-size:0.94rem;">' + s[2] + '</p></div>' +
        '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#64748b;border-top:1px solid rgba(255,255,255,0.1);padding-top:8px;">' +
          '<span>INTERNAL BOARD REVIEW</span><span style="font-variant-numeric:tabular-nums;">0' + (sIdx + 1) + ' / 03</span>' +
        '</div>' +
      '</div>';
    wrap.querySelector("[data-g]").onclick = () => { guides = !guides; render(); };
    wrap.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { sIdx = Number(b.dataset.s); render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   34. Icon + micro-caption pairing
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["icon-micro-caption-pairing"] = function (container) {
  let iconMode = true;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#070a12;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  function render() {
    const content = !iconMode
      ? '<div style="padding:24px;border-radius:14px;background:#151218;border:1px solid rgba(251,113,133,0.35);font-size:0.92rem;color:#cbd5e1;line-height:1.7;">Our proposed plant modernization program will start with an audit of current sensor feeds across all packaging lines to detect recurring downtime patterns. Second, we will install automated changeover clamps to reduce transition time from forty-two minutes to eleven minutes. Third, optical vision cameras will catch label and sealing defects inline to reduce scrap waste significantly. Finally, live energy telemetry will automatically power down idle servo drives during shift pauses, lowering electricity consumption across the entire facility each quarter.</div>'
      : '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
          [["📡", "Sensor Audit", "Map recurring downtime patterns across every line."],
           ["⚙️", "Auto Changeover", "Cut shift transition from 42 to 11 minutes."],
           ["👁️", "Inline Vision QA", "Catch seal defects before final packing."],
           ["🔋", "Idle Sleep Mode", "Drop power on paused servos automatically."]].map(it =>
            '<div style="display:flex;gap:14px;align-items:center;padding:18px;border-radius:14px;background:#111727;border:1px solid rgba(255,255,255,0.1);">' +
              '<span style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:1.35rem;background:rgba(52,211,153,0.14);flex-shrink:0;">' + it[0] + '</span>' +
              '<div><strong style="display:block;font-size:0.98rem;margin-bottom:3px;">' + it[1] + '</strong><span style="font-size:0.8rem;color:#94a3b8;">' + it[2] + '</span></div>' +
            '</div>'
          ).join("") +
        '</div>';
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<h2 style="font-size:clamp(1.2rem,2.3vw,1.7rem);font-weight:900;">Plant Modernization — 4 Steps</h2>' +
        '<div style="display:flex;gap:6px;">' +
          '<button class="demo-pill-btn ' + (!iconMode ? "active" : "") + '" data-i="0">120-Word Paragraph</button>' +
          '<button class="demo-pill-btn ' + (iconMode ? "active" : "") + '" data-i="1">Icon + Micro-Captions</button>' +
        '</div>' +
      '</div>' + content +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;color:#64748b;">Audiences scan 4 icon anchors ~3× faster than prose paragraphs.</div>';
    wrap.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { iconMode = b.dataset.i === "1"; render(); });
  }
  render();
};
