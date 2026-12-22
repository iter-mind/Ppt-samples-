/* ==========================================================================
   demos-themes.js — 8 Live Visual Aesthetics & Deck Themes
   ========================================================================== */

window.PPT_RENDERERS = window.PPT_RENDERERS || {};

/* --------------------------------------------------------------------------
   18. McKinsey / BCG consulting crisp
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["mckinsey-bcg-consulting"] = function (container) {
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#ffffff;color:#0f172a;padding:4% 5% 3.2%;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div style="border-bottom:2.5px solid #0b2545;padding-bottom:10px;">' +
        '<div style="font-family:var(--font-mono);font-size:0.65rem;color:#64748b;letter-spacing:0.12em;">OPERATIONAL DIAGNOSTIC // EXHIBIT 4</div>' +
        '<h2 style="font-size:clamp(1.15rem,2.1vw,1.62rem);font-weight:900;color:#0b2545;letter-spacing:-0.02em;margin-top:3px;">Automation expanded gross margin by 6.4 percentage points in Q3</h2>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.35fr 1fr;gap:22px;flex:1;align-items:center;padding:14px 0;">' +
        '<div style="display:flex;flex-direction:column;height:100%;justify-content:flex-end;">' +
          '<div style="display:flex;align-items:flex-end;gap:14px;height:78%;border-bottom:1.5px solid #334155;padding:0 10px;">' +
            [["FY24 Q3", 52, "18.2%", "#cbd5e1"], ["FY25 Q3", 64, "20.1%", "#94a3b8"], ["FY26 Q1", 72, "21.9%", "#64748b"], ["FY26 Q2", 82, "23.4%", "#475569"], ["FY26 Q3", 98, "24.6%", "#0b2545"]].map(b =>
              '<div style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;">' +
                '<span style="font-size:0.75rem;font-weight:800;font-variant-numeric:tabular-nums;color:' + (b[0] === "FY26 Q3" ? "#0b2545" : "#475569") + ';">' + b[2] + '</span>' +
                '<div style="width:100%;height:' + b[1] + '%;background:' + b[3] + ';border-radius:3px 3px 0 0;"></div>' +
              '</div>'
            ).join("") +
          '</div>' +
          '<div style="display:flex;gap:14px;padding:6px 10px 0;font-size:0.68rem;color:#475569;text-align:center;">' +
            ["FY24 Q3", "FY25 Q3", "FY26 Q1", "FY26 Q2", "FY26 Q3"].map(l => '<span style="flex:1;">' + l + '</span>').join("") +
          '</div>' +
        '</div>' +
        '<div style="border-left:1px solid #cbd5e1;padding-left:18px;display:flex;flex-direction:column;gap:12px;">' +
          '<div style="padding:10px 12px;background:#f1f5f9;border-left:3.5px solid #0b2545;font-size:0.78rem;line-height:1.45;"><strong>Scrap Reduction (+2.8 pp):</strong> Vision sensors caught alignment drift before sealing.</div>' +
          '<div style="padding:10px 12px;background:#f1f5f9;border-left:3.5px solid #1d4ed8;font-size:0.78rem;line-height:1.45;"><strong>Labor Throughput (+2.4 pp):</strong> One operator now supervises two parallel cells.</div>' +
          '<div style="padding:10px 12px;background:#fef3c7;border-left:3.5px solid #d97706;font-size:0.78rem;line-height:1.45;"><strong>Energy Efficiency (+1.2 pp):</strong> Idle servo sleep cycles cut kWh draw.</div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #cbd5e1;padding-top:7px;font-size:0.66rem;color:#64748b;font-family:var(--font-mono);">' +
        '<span>Source: Internal Plant ERP &amp; Finance Close (FY24–FY26)</span><span>Board Pack • Slide 04</span>' +
      '</div>' +
    '</div>';
};

/* --------------------------------------------------------------------------
   19. Apple keynote obsidian minimalism
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["apple-keynote-obsidian"] = function (container) {
  container.innerHTML =
    '<div style="width:100%;height:100%;background:radial-gradient(circle at 50% 62%,#1e293b 0%,#050507 58%);color:#f5f5f7;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:6%;position:relative;">' +
      '<div style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.22em;color:#a1a1aa;margin-bottom:8px;">INTRODUCING</div>' +
      '<h1 style="font-size:clamp(2.4rem,5.4vw,4.3rem);font-weight:900;letter-spacing:-0.045em;line-height:0.98;margin-bottom:10px;background:linear-gradient(180deg,#ffffff 30%,#94a3b8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Titanium Core M4.</h1>' +
      '<p style="font-size:clamp(0.88rem,1.4vw,1.1rem);color:#a1a1aa;margin-bottom:28px;">Quietly engineered. Impossibly fast.</p>' +
      '<div style="width:clamp(140px,22vw,210px);height:clamp(140px,22vw,210px);border-radius:36px;background:linear-gradient(145deg,#334155,#0f172a 60%,#020617);border:1px solid rgba(255,255,255,0.22);box-shadow:0 30px 90px rgba(56,189,248,0.28),inset 0 1px 0 rgba(255,255,255,0.35);display:grid;place-items:center;">' +
        '<span style="font-size:clamp(2rem,3.6vw,3rem);font-weight:900;letter-spacing:-0.04em;color:#fff;">M4</span>' +
      '</div>' +
      '<div style="position:absolute;bottom:18px;font-family:var(--font-mono);font-size:0.68rem;color:#52525b;">ONLY 12 WORDS TOTAL • FEARLESS NEGATIVE SPACE</div>' +
    '</div>';
};

/* --------------------------------------------------------------------------
   20. Editorial / magazine monograph deck
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["editorial-magazine-deck"] = function (container) {
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#f4f0e8;color:#141414;padding:5% 6%;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div style="display:flex;justify-content:space-between;border-bottom:1.5px solid #141414;padding-bottom:10px;font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.14em;">' +
        '<span>ANNUAL MONOGRAPH</span><span>NO. 07 • 2026</span><span style="color:#c83e2b;font-weight:800;">● EDITION</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.35fr 1fr;gap:28px;align-items:center;flex:1;">' +
        '<h1 style="font-family:var(--font-serif);font-size:clamp(2.2rem,4.6vw,3.9rem);font-weight:900;line-height:0.96;letter-spacing:-0.03em;">Quiet craft,<br/>lasting <em style="color:#c83e2b;">value.</em></h1>' +
        '<div style="border-left:1.5px solid #141414;padding-left:20px;display:flex;flex-direction:column;gap:14px;">' +
          '<p style="font-size:0.9rem;line-height:1.65;color:#27272a;">A warm archival paper deck engineered for brand narratives, investor letters, and annual reviews.</p>' +
          '<div style="font-family:var(--font-mono);font-size:0.7rem;color:#52525b;">FRAUNCES SERIF + INTER SANS</div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;border-top:1px solid #141414;padding-top:10px;font-family:var(--font-mono);font-size:0.68rem;color:#52525b;">' +
        '<span>WARM PAPER #F4F0E8</span><span>SLIDE 01 / 12</span>' +
      '</div>' +
    '</div>';
};

/* --------------------------------------------------------------------------
   21. Startup / YC-style pitch deck (4-Slide Narrative)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["startup-yc-pitch-deck"] = function (container, ctx) {
  let idx = 0;
  const slides = [
    { eye: "01 / PROBLEM", h: "Teams waste 14 hrs/week syncing spreadsheets.", body: "Critical shop-floor metrics sit trapped across PDFs, email chains, and WhatsApp photos.", stat: "14h", statLbl: "lost per lead / week" },
    { eye: "02 / SOLUTION", h: "One live command board synced in 60 seconds.", body: "Connect PLC feeds, ERP exports, and shift logs with zero IT backlog.", stat: "60s", statLbl: "setup time" },
    { eye: "03 / TRACTION", h: "4.2× ARR growth in 9 months with 0% churn.", body: "38 paying plants across Maharashtra, Gujarat, and Tamil Nadu.", stat: "₹4.6 Cr", statLbl: "annualized run rate" },
    { eye: "04 / THE ASK", h: "Raising ₹12 Cr Seed to reach 150 plants.", body: "60% engineering & sensors • 30% regional sales • 10% ops reserve.", stat: "₹12 Cr", statLbl: "18-month runway" }
  ];
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#ffffff;color:#0f172a;padding:6% 7%;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<strong style="font-size:0.86rem;letter-spacing:-0.02em;color:#4f46e5;">◆ GridFlow AI</strong>' +
        '<span data-role="eye" style="font-family:var(--font-mono);font-size:0.7rem;color:#64748b;font-weight:700;"></span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:28px;align-items:center;">' +
        '<div><h2 data-role="h" style="font-size:clamp(1.6rem,3.4vw,2.65rem);font-weight:900;letter-spacing:-0.035em;line-height:1.05;margin-bottom:12px;"></h2>' +
        '<p data-role="b" style="font-size:0.95rem;color:#475569;line-height:1.55;"></p></div>' +
        '<div style="border-radius:18px;padding:26px;background:#eef2ff;border:1.5px solid #c7d2fe;text-align:center;">' +
          '<div data-role="st" style="font-size:clamp(2.2rem,4.4vw,3.4rem);font-weight:900;color:#4f46e5;font-variant-numeric:tabular-nums;"></div>' +
          '<div data-role="sl" style="font-family:var(--font-mono);font-size:0.72rem;color:#4338ca;margin-top:6px;"></div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.68rem;color:#64748b;">' +
        '<span>YC-STYLE CLEAN PITCH // ZERO FLUFF</span><span data-role="pg"></span>' +
      '</div>' +
    '</div>';
  function apply(i) {
    idx = (i + slides.length) % slides.length;
    const s = slides[idx];
    container.querySelector('[data-role="eye"]').textContent = s.eye;
    container.querySelector('[data-role="h"]').textContent = s.h;
    container.querySelector('[data-role="b"]').textContent = s.body;
    container.querySelector('[data-role="st"]').textContent = s.stat;
    container.querySelector('[data-role="sl"]').textContent = s.statLbl;
    container.querySelector('[data-role="pg"]').textContent = "0" + (idx + 1) + " / 04";
  }
  apply(0);
  ctx.registerDeck({ count: slides.length, getIndex: () => idx, go: apply });
};

/* --------------------------------------------------------------------------
   22. Technical blueprint / engineering deck
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["technical-blueprint-deck"] = function (container) {
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#0a192f;background-image:linear-gradient(rgba(56,189,248,0.09) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,0.09) 1px,transparent 1px);background-size:28px 28px;color:#e0f2fe;padding:5% 6%;display:flex;flex-direction:column;justify-content:space-between;font-family:var(--font-mono);">' +
      '<div style="display:flex;justify-content:space-between;border-bottom:1px solid rgba(56,189,248,0.35);padding-bottom:8px;font-size:0.7rem;">' +
        '<span>DWG NO: AUTO-SKID-09 // REV C</span><span>SCALE 1:12 • 24V DC</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.35fr 1fr;gap:20px;align-items:center;flex:1;">' +
        '<svg viewBox="0 0 420 220" style="width:100%;height:auto;">' +
          '<rect x="44" y="42" width="330" height="136" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-width="2"/>' +
          '<rect x="74" y="68" width="90" height="84" fill="rgba(56,189,248,0.12)" stroke="#7dd3fc" stroke-width="1.5"/>' +
          '<text x="119" y="114" fill="#e0f2fe" font-size="11" text-anchor="middle">PLC S7</text>' +
          '<circle cx="242" cy="110" r="36" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 4"/>' +
          '<text x="242" y="114" fill="#7dd3fc" font-size="10" text-anchor="middle">SERVO</text>' +
          '<rect x="308" y="68" width="44" height="84" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.5"/>' +
          '<text x="330" y="114" fill="#6ee7b7" font-size="9" text-anchor="middle">PSU</text>' +
          '<line x1="44" y1="24" x2="374" y2="24" stroke="#fbbf24" stroke-width="1"/>' +
          '<text x="209" y="18" fill="#fbbf24" font-size="10" text-anchor="middle">← 1,450 mm ±0.2 →</text>' +
          '<line x1="164" y1="110" x2="206" y2="110" stroke="#e0f2fe" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<line x1="278" y1="110" x2="308" y2="110" stroke="#e0f2fe" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '</svg>' +
        '<div style="display:grid;gap:10px;font-size:0.74rem;">' +
          '<div style="border:1px solid rgba(56,189,248,0.4);padding:10px 12px;background:rgba(10,25,47,0.8);"><strong style="color:#fbbf24;">ENCLOSURE</strong><br/>IP65 SS304 brushed panel</div>' +
          '<div style="border:1px solid rgba(56,189,248,0.4);padding:10px 12px;background:rgba(10,25,47,0.8);"><strong style="color:#38bdf8;">SCAN CYCLE</strong><br/>0.8 ms deterministic loop</div>' +
          '<div style="border:1px solid rgba(56,189,248,0.4);padding:10px 12px;background:rgba(10,25,47,0.8);"><strong style="color:#34d399;">TEMP RATING</strong><br/>−10°C to +55°C continuous</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:0.68rem;color:#7dd3fc;display:flex;justify-content:space-between;"><span>PROJECT: LINE-3 CONTROL CABINET</span><span>APPROVED FOR PILOT</span></div>' +
    '</div>';
};

/* --------------------------------------------------------------------------
   23. Neo-brutalist workshop / creative deck
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["neo-brutalist-workshop-deck"] = function (container) {
  container.innerHTML =
    '<div style="width:100%;height:100%;background:#fff8e7;color:#111;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;background-image:radial-gradient(#111 1px,transparent 1px);background-size:22px 22px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="background:#ffde59;border:3px solid #111;box-shadow:4px 4px 0 #111;padding:4px 12px;font-family:var(--font-mono);font-size:0.72rem;font-weight:800;transform:rotate(-2deg);">WORKSHOP // 90 MIN</span>' +
        '<span style="background:#fff;border:2.5px solid #111;padding:4px 10px;font-family:var(--font-mono);font-size:0.7rem;font-weight:800;">SLIDE 01</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.35fr 1fr;gap:20px;align-items:center;">' +
        '<div>' +
          '<h1 style="font-size:clamp(2rem,4.4vw,3.5rem);font-weight:900;line-height:0.96;letter-spacing:-0.04em;">Stop Making<br/>Boring Slides!</h1>' +
          '<p style="margin-top:12px;font-size:0.95rem;font-weight:600;max-width:34ch;">Bold primaries, thick ink borders &amp; hard shadows survive even bright classroom projectors.</p>' +
        '</div>' +
        '<div style="display:grid;gap:12px;">' +
          '<div style="background:#a3e635;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:12px;padding:14px;font-weight:900;">1. Kill bullet walls</div>' +
          '<div style="background:#67e8f9;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:12px;padding:14px;font-weight:900;transform:rotate(1.4deg);">2. One punchy claim</div>' +
          '<div style="background:#fb923c;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:12px;padding:14px;font-weight:900;">3. Show, don’t list</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-family:var(--font-mono);font-size:0.68rem;font-weight:800;">HIGH-CONTRAST WORKSHOP THEME // #111 INK</div>' +
    '</div>';
};

/* --------------------------------------------------------------------------
   24. Monochrome + single signal accent
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["monochrome-single-accent-deck"] = function (container) {
  const sw = [
    ["Vermilion", "#ef4444"],
    ["Cobalt", "#3b82f6"],
    ["Amber", "#f59e0b"],
    ["Emerald", "#10b981"]
  ];
  let acc = sw[0][1];
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#0a0a0b;color:#f4f4f5;padding:6% 7%;display:flex;flex-direction:column;justify-content:space-between;position:relative;";
  container.appendChild(wrap);
  function render() {
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #27272a;padding-bottom:10px;font-family:var(--font-mono);font-size:0.7rem;">' +
        '<span style="color:' + acc + ';font-weight:800;">● SIGNAL ACCENT ACTIVE</span><span style="color:#71717a;">90% NEUTRAL / 10% SIGNAL</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:26px;align-items:center;">' +
        '<div><h2 style="font-size:clamp(1.7rem,3.4vw,2.6rem);font-weight:900;letter-spacing:-0.03em;line-height:1.06;">One color carries every key conclusion.</h2>' +
        '<p style="color:#a1a1aa;font-size:0.9rem;line-height:1.55;margin-top:10px;">Swap one CSS token below and the entire deck re-brands instantly with zero visual chaos.</p></div>' +
        '<div style="display:grid;gap:10px;font-variant-numeric:tabular-nums;">' +
          '<div style="border:1px solid #27272a;padding:14px 16px;border-radius:12px;display:flex;justify-content:space-between;"><span style="color:#a1a1aa;">Revenue</span><strong style="color:' + acc + ';font-size:1.15rem;">₹12.4 Cr</strong></div>' +
          '<div style="border:1px solid #27272a;padding:14px 16px;border-radius:12px;display:flex;justify-content:space-between;"><span style="color:#a1a1aa;">EBITDA</span><strong>24.6%</strong></div>' +
          '<div style="border:1px solid #27272a;padding:14px 16px;border-radius:12px;display:flex;justify-content:space-between;"><span style="color:#a1a1aa;">Payback</span><strong>11 mo</strong></div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:center;">' +
        '<div class="demo-controls">' +
          sw.map(s => '<button data-a="' + s[1] + '" class="demo-pill-btn ' + (s[1] === acc ? "active" : "") + '" style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:50%;background:' + s[1] + ';"></span>' + s[0] + '</button>').join("") +
        '</div>' +
      '</div>';
    wrap.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { acc = b.dataset.a; render(); });
  }
  render();
};

/* --------------------------------------------------------------------------
   25. Frosted glass / ambient mesh deck
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["frosted-glass-aurora-deck"] = function (container) {
  container.innerHTML =
    '<div style="position:relative;width:100%;height:100%;background:#09061a;overflow:hidden;padding:6% 6%;display:flex;flex-direction:column;justify-content:space-between;">' +
      '<div style="position:absolute;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,#7c3aed,transparent 70%);top:-90px;left:-40px;opacity:0.85;filter:blur(26px);"></div>' +
      '<div style="position:absolute;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,#06b6d4,transparent 70%);bottom:-80px;right:-30px;opacity:0.8;filter:blur(28px);"></div>' +
      '<div style="position:relative;z-index:2;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.16em;color:#e0f2fe;">VISION 2027 // AMBIENT MESH</span>' +
        '<h2 style="font-size:clamp(1.65rem,3.4vw,2.6rem);font-weight:900;letter-spacing:-0.03em;margin-top:4px;">Unified Cloud Strategy</h2>' +
      '</div>' +
      '<div style="position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">' +
        [["Edge Sync", "99.99%", "Global active-active nodes"], ["AI Assist", "3.1×", "Faster document review"], ["Carbon", "-42%", "Net compute draw drop"]].map(c =>
          '<div style="padding:22px 18px;border-radius:18px;background:rgba(255,255,255,0.1);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,0.26);box-shadow:0 20px 50px rgba(0,0,0,0.35);">' +
            '<span style="font-family:var(--font-mono);font-size:0.68rem;color:#e0f2fe;">' + c[0].toUpperCase() + '</span>' +
            '<div style="font-size:2.1rem;font-weight:900;margin:8px 0;font-variant-numeric:tabular-nums;">' + c[1] + '</div>' +
            '<p style="font-size:0.78rem;color:rgba(255,255,255,0.85);">' + c[2] + '</p>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="position:relative;z-index:2;font-family:var(--font-mono);font-size:0.68rem;color:rgba(255,255,255,0.65);">BACKDROP-FILTER BLUR(18px) • HIGH-CONTRAST WHITE INK</div>' +
    '</div>';
};
