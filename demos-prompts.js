/* ==========================================================================
   demos-prompts.js — 4 Full Playable 4-Slide Power Prompt Decks
   ========================================================================== */

window.PPT_RENDERERS = window.PPT_RENDERERS || {};

/* --------------------------------------------------------------------------
   35. Executive Boardroom Deck (McKinsey Crisp — 4 Slides)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["power-boardroom-deck"] = function (container, ctx) {
  let idx = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#ffffff;color:#0f172a;padding:4% 5% 3%;display:flex;flex-direction:column;justify-content:space-between;transition:opacity 0.25s;";
  container.appendChild(wrap);

  const slides = [
    () =>
      '<div style="border-bottom:2.5px solid #0b2545;padding-bottom:10px;display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#64748b;"><span>BOARD REVIEW // FY26</span><span>CONFIDENTIAL</span></div>' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;">' +
        '<span style="font-family:var(--font-mono);font-size:0.74rem;color:#d97706;font-weight:800;letter-spacing:0.14em;">AUTOMATION &amp; MARGIN DIAGNOSTIC</span>' +
        '<h1 style="font-size:clamp(2rem,4.1vw,3.3rem);font-weight:900;color:#0b2545;letter-spacing:-0.03em;line-height:1.05;margin:10px 0 12px;">Phase 2 automation unlocks ₹12 Cr annual savings in 11 months.</h1>' +
        '<p style="font-size:0.95rem;color:#475569;">Prepared for Executive Committee • Q3 FY26 Close</p>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;border-top:1px solid #cbd5e1;padding-top:7px;font-family:var(--font-mono);font-size:0.65rem;color:#64748b;"><span>01 EXECUTIVE SUMMARY › COVER</span><span>01 / 04</span></div>',
    () =>
      '<div style="border-bottom:2.5px solid #0b2545;padding-bottom:8px;">' +
        '<div style="font-family:var(--font-mono);font-size:0.64rem;color:#64748b;">EXHIBIT 1 // MARGIN BY PLANT</div>' +
        '<h2 style="font-size:clamp(1.1rem,2vw,1.5rem);font-weight:900;color:#0b2545;">West Hub leads margin at 28.6% after full line automation</h2>' +
      '</div>' +
      '<div style="flex:1;display:flex;align-items:flex-end;gap:18px;padding:18px 20px 0;border-bottom:1.5px solid #334155;">' +
        [["North", 58, "18.4%", "#cbd5e1"], ["West ★", 94, "28.6%", "#d97706"], ["Central", 68, "21.2%", "#cbd5e1"], ["South", 62, "19.5%", "#cbd5e1"], ["Export", 52, "16.8%", "#cbd5e1"]].map(b =>
          '<div style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;">' +
            '<strong style="font-family:var(--font-mono);font-size:0.8rem;color:' + (b[0].includes("West") ? "#b45309" : "#64748b") + ';">' + b[2] + '</strong>' +
            '<div style="width:100%;height:' + b[1] + '%;background:' + b[3] + ';border-radius:4px 4px 0 0;"></div>' +
          '</div>'
        ).join("") +
      '</div>' +
      '<div style="display:flex;gap:18px;padding:6px 20px 10px;text-align:center;font-size:0.74rem;font-weight:700;color:#334155;">' +
        ["North", "West ★", "Central", "South", "Export"].map(l => '<span style="flex:1;">' + l + '</span>').join("") +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;border-top:1px solid #cbd5e1;padding-top:7px;font-family:var(--font-mono);font-size:0.65rem;color:#64748b;"><span>Source: Plant P&amp;L Close FY26</span><span>02 / 04</span></div>',
    () =>
      '<div style="border-bottom:2.5px solid #0b2545;padding-bottom:8px;">' +
        '<div style="font-family:var(--font-mono);font-size:0.64rem;color:#64748b;">EXHIBIT 2 // PRIORITIZATION</div>' +
        '<h2 style="font-size:clamp(1.1rem,2vw,1.5rem);font-weight:900;color:#0b2545;">Prioritize PLC changeover &amp; vision QA as immediate Quick Wins</h2>' +
      '</div>' +
      '<div style="flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:10px;margin:14px 0;">' +
        '<div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:10px;padding:14px;"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#475569;font-weight:800;">BIG BETS</span><div style="font-size:0.88rem;font-weight:700;margin-top:6px;">Automated pallet yard</div></div>' +
        '<div style="background:#fef3c7;border:2px solid #d97706;border-radius:10px;padding:14px;"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#b45309;font-weight:800;">★ QUICK WINS</span><div style="font-size:0.9rem;font-weight:800;margin-top:6px;">PLC changeover (11 min)<br/>Inline vision QA</div></div>' +
        '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;font-weight:800;">DEFER</span><div style="font-size:0.84rem;color:#64748b;margin-top:6px;">Legacy ERP fork</div></div>' +
        '<div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:10px;padding:14px;"><span style="font-family:var(--font-mono);font-size:0.66rem;color:#0b2545;font-weight:800;">FILL-INS</span><div style="font-size:0.88rem;font-weight:700;margin-top:6px;">Shift wall dashboards</div></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;border-top:1px solid #cbd5e1;padding-top:7px;font-family:var(--font-mono);font-size:0.65rem;color:#64748b;"><span>Axes: Vertical = Impact, Horizontal = Ease</span><span>03 / 04</span></div>',
    () =>
      '<div style="border-bottom:2.5px solid #0b2545;padding-bottom:8px;">' +
        '<div style="font-family:var(--font-mono);font-size:0.64rem;color:#64748b;">RECOMMENDATION // BENTO SUMMARY</div>' +
        '<h2 style="font-size:clamp(1.1rem,2vw,1.5rem);font-weight:900;color:#0b2545;">Approve ₹3.2 Cr Phase 2 capex to capture full-year FY27 upside</h2>' +
      '</div>' +
      '<div style="flex:1;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:12px;margin:14px 0;">' +
        '<div style="background:#0b2545;color:#fff;border-radius:12px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<span style="font-family:var(--font-mono);font-size:0.66rem;color:#93c5fd;">ANNUAL SAVINGS</span>' +
          '<strong style="font-size:2.4rem;color:#fbbf24;font-variant-numeric:tabular-nums;">₹12 Cr</strong>' +
          '<span style="font-size:0.78rem;color:#e2e8f0;">Replicating West Hub playbook on Lines 1 &amp; 2</span>' +
        '</div>' +
        '<div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:12px;padding:18px;display:flex;flex-direction:column;justify-content:center;">' +
          '<span style="font-family:var(--font-mono);font-size:0.66rem;color:#475569;">PAYBACK</span><strong style="font-size:2rem;color:#0b2545;">11 mo</strong>' +
        '</div>' +
        '<div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:12px;padding:18px;display:flex;flex-direction:column;justify-content:center;">' +
          '<span style="font-family:var(--font-mono);font-size:0.66rem;color:#475569;">CAPEX ASK</span><strong style="font-size:2rem;color:#0b2545;">₹3.2 Cr</strong>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;border-top:1px solid #cbd5e1;padding-top:7px;font-family:var(--font-mono);font-size:0.65rem;color:#64748b;"><span>Decision needed: Greenlight vendor PO by Jan 15</span><span>04 / 04</span></div>'
  ];

  function go(i) {
    idx = (i + slides.length) % slides.length;
    wrap.style.opacity = "0";
    setTimeout(() => { wrap.innerHTML = slides[idx](); wrap.style.opacity = "1"; }, 90);
  }
  go(0);
  ctx.registerDeck({ count: slides.length, getIndex: () => idx, go });
};

/* --------------------------------------------------------------------------
   36. Apple-Style Product Keynote (Obsidian Minimal — 4 Slides)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["power-apple-keynote"] = function (container, ctx) {
  let idx = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#050507;color:#f5f5f7;position:relative;overflow:hidden;";
  container.appendChild(wrap);

  const slides = [
    () =>
      '<div style="width:100%;height:100%;background:radial-gradient(circle at 50% 60%,#1e1b18 0%,#050507 62%);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:6%;">' +
        '<span style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.22em;color:#f97316;">AURA-X SENSOR</span>' +
        '<h1 style="font-size:clamp(2.4rem,5.5vw,4.4rem);font-weight:900;letter-spacing:-0.045em;margin:10px 0;">Zero downtime.<br/>By design.</h1>' +
        '<p style="color:#a1a1aa;font-size:0.95rem;">Predictive industrial telemetry in a single anodized puck.</p>' +
      '</div>',
    () =>
      '<div style="width:100%;height:100%;background:radial-gradient(circle,#f973161f 0%,#050507 65%);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:6%;">' +
        '<span style="font-family:var(--font-mono);font-size:0.72rem;letter-spacing:0.2em;color:#f97316;">ANNUALIZED SAVINGS</span>' +
        '<div style="font-size:clamp(4rem,10vw,7.4rem);font-weight:900;letter-spacing:-0.05em;font-variant-numeric:tabular-nums;margin:8px 0;">₹12 Cr</div>' +
        '<p style="color:#cbd5e1;font-size:1.05rem;max-width:34ch;">Unplanned stops eliminated across 3 manufacturing facilities.</p>' +
      '</div>',
    () =>
      '<div style="width:100%;height:100%;position:relative;display:flex;align-items:center;padding:8%;background:linear-gradient(135deg,#0f172a,#c2410c 60%,#fb923c);">' +
        '<div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,5,7,0.88) 0%,rgba(5,5,7,0.45) 60%,rgba(5,5,7,0.08) 100%);"></div>' +
        '<div style="position:relative;z-index:2;max-width:440px;">' +
          '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#fdba74;letter-spacing:0.16em;">FULL-BLEED SCRIM</span>' +
          '<h2 style="font-size:clamp(1.8rem,3.6vw,2.9rem);font-weight:900;margin:8px 0;">Snap-on install.<br/>Under 4 minutes.</h2>' +
          '<p style="font-size:0.9rem;color:#e2e8f0;line-height:1.55;">Magnetic IP68 chassis mounts directly onto bearings, motors, and gearboxes—no cabling required.</p>' +
        '</div>' +
      '</div>',
    () =>
      '<div style="width:100%;height:100%;background:#050507;padding:7% 8%;display:flex;flex-direction:column;justify-content:center;gap:22px;">' +
        '<span style="font-family:var(--font-mono);font-size:0.7rem;color:#f97316;letter-spacing:0.18em;">PROGRESSIVE SPECIFICATIONS</span>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">' +
          [["0.8 ms", "Sampling loop"], ["5 yrs", "Battery life"], ["IP68", "Washdown seal"]].map((x, i) =>
            '<div style="border-top:2px solid #f97316;padding:18px 0;animation:nudgeUp 0.4s ease-out ' + (i * 120) + 'ms both;">' +
              '<strong style="font-size:clamp(1.9rem,3.5vw,2.8rem);font-variant-numeric:tabular-nums;">' + x[0] + '</strong>' +
              '<div style="color:#a1a1aa;font-size:0.86rem;margin-top:4px;">' + x[1] + '</div>' +
            '</div>'
          ).join("") +
        '</div>' +
        '<div style="font-size:0.82rem;color:#71717a;">AURA-X ships Q2 FY27 • Book a pilot unit.</div>' +
      '</div>'
  ];

  function go(i) {
    idx = (i + slides.length) % slides.length;
    wrap.innerHTML = slides[idx]();
  }
  go(0);
  ctx.registerDeck({ count: slides.length, getIndex: () => idx, go });
};

/* --------------------------------------------------------------------------
   37. Startup Pitch Deck (YC Style — 4 Slides)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["power-yc-pitch-deck"] = function (container, ctx) {
  let idx = 0;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#ffffff;color:#0f172a;padding:5.5% 6.5%;display:flex;flex-direction:column;justify-content:space-between;";
  container.appendChild(wrap);
  const slides = [
    () =>
      '<div style="display:flex;justify-content:space-between;"><strong style="color:#4f46e5;">◆ FlowDesk Ops</strong><span style="font-family:var(--font-mono);font-size:0.7rem;color:#64748b;">01 / PROBLEM</span></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;flex:1;">' +
        '<h2 style="font-size:clamp(1.6rem,3.3vw,2.5rem);font-weight:900;letter-spacing:-0.03em;line-height:1.05;">Plant leads lose 2 hours every shift chasing spreadsheets.</h2>' +
        '<div style="background:#f1f5f9;border-radius:16px;padding:24px;display:grid;gap:10px;font-size:0.86rem;color:#334155;">' +
          '<div>✕ Disconnected Excel shift logs</div><div>✕ Late defect discovery after dispatch</div><div>✕ Zero live margin visibility</div>' +
        '</div>' +
      '</div><div style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">YC-STYLE 50/50 SPLIT</div>',
    () =>
      '<div style="display:flex;justify-content:space-between;"><strong style="color:#4f46e5;">◆ FlowDesk Ops</strong><span style="font-family:var(--font-mono);font-size:0.7rem;color:#64748b;">02 / SOLUTION</span></div>' +
      '<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:center;flex:1;">' +
        '<div><h2 style="font-size:clamp(1.6rem,3vw,2.35rem);font-weight:900;letter-spacing:-0.03em;margin-bottom:10px;">Live shop-floor pulse in one browser tab.</h2><p style="color:#475569;font-size:0.9rem;line-height:1.55;">Plug into existing PLC serial ports—live dashboards, alerts, and automated close reports appear instantly.</p></div>' +
        '<div style="background:#0f172a;color:#fff;border-radius:16px;padding:20px;border:1px solid #334155;">' +
          '<div style="font-family:var(--font-mono);font-size:0.66rem;color:#818cf8;margin-bottom:10px;">LIVE MOCKUP // LINE 3</div>' +
          '<div style="font-size:2rem;font-weight:900;color:#34d399;font-variant-numeric:tabular-nums;">99.4% Yield</div>' +
          '<div style="height:6px;border-radius:99px;background:#1e293b;margin-top:12px;"><div style="width:88%;height:100%;border-radius:99px;background:#4f46e5;"></div></div>' +
        '</div>' +
      '</div><div style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">CLEAN PRODUCT MOCKUP</div>',
    () =>
      '<div style="display:flex;justify-content:space-between;"><strong style="color:#4f46e5;">◆ FlowDesk Ops</strong><span style="font-family:var(--font-mono);font-size:0.7rem;color:#64748b;">03 / TRACTION</span></div>' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;">' +
        '<h2 style="font-size:clamp(1.35rem,2.6vw,2rem);font-weight:900;">4.2× ARR growth to ₹4.6 Cr in 9 months</h2>' +
        '<div style="display:flex;align-items:flex-end;gap:18px;height:170px;border-bottom:2px solid #cbd5e1;padding:0 12px;">' +
          [["Q1", 28, "₹1.1Cr", "#c7d2fe"], ["Q2", 52, "₹2.3Cr", "#a5b4fc"], ["Q3", 76, "₹3.4Cr", "#818cf8"], ["Q4", 100, "₹4.6Cr", "#4f46e5"]].map(b =>
            '<div style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"><strong style="font-family:var(--font-mono);font-size:0.78rem;color:#312e81;">' + b[2] + '</strong><div style="width:100%;height:' + b[1] + '%;background:' + b[3] + ';border-radius:6px 6px 0 0;"></div></div>'
          ).join("") +
        '</div>' +
      '</div><div style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">38 PAYING PLANTS • ZERO LOGO CHURN</div>',
    () =>
      '<div style="display:flex;justify-content:space-between;"><strong style="color:#4f46e5;">◆ FlowDesk Ops</strong><span style="font-family:var(--font-mono);font-size:0.7rem;color:#64748b;">04 / ROADMAP &amp; ASK</span></div>' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px;">' +
        '<h2 style="font-size:clamp(1.4rem,2.6vw,2rem);font-weight:900;">Raising ₹12 Cr Seed to scale from 38 to 150 plants</h2>' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">' +
          [["NOW", "38 Plants", "#4f46e5"], ["Q2", "Optical QA", "#6366f1"], ["Q3", "80 Plants", "#818cf8"], ["Q4", "150 Plants", "#059669"]].map(m =>
            '<div style="padding:16px 12px;border-radius:12px;background:' + m[2] + ';color:#fff;text-align:center;"><div style="font-family:var(--font-mono);font-size:0.66rem;opacity:0.85;">' + m[0] + '</div><strong style="font-size:0.95rem;">' + m[1] + '</strong></div>'
          ).join("") +
        '</div>' +
      '</div><div style="font-family:var(--font-mono);font-size:0.66rem;color:#94a3b8;">18-MONTH RUNWAY • CONTACT FOUNDERS</div>'
  ];
  function go(i) { idx = (i + slides.length) % slides.length; wrap.innerHTML = slides[idx](); }
  go(0);
  ctx.registerDeck({ count: slides.length, getIndex: () => idx, go });
};

/* --------------------------------------------------------------------------
   38. Engaging Teaching / Workshop Deck (Neo-Brutalist — 4 Slides)
   -------------------------------------------------------------------------- */
window.PPT_RENDERERS["power-workshop-deck"] = function (container, ctx) {
  let idx = 0;
  let focus = 1;
  const wrap = document.createElement("div");
  wrap.style.cssText = "width:100%;height:100%;background:#fff8e7;color:#111;padding:5.5% 6%;display:flex;flex-direction:column;justify-content:space-between;background-image:radial-gradient(#111 1px,transparent 1px);background-size:22px 22px;";
  container.appendChild(wrap);

  function render() {
    if (idx === 0) {
      wrap.innerHTML =
        '<div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">CLEAR SLIDES BOOTCAMP</div>' +
        '<div style="display:flex;align-items:baseline;gap:22px;">' +
          '<span style="background:#ffde59;border:3px solid #111;box-shadow:6px 6px 0 #111;padding:8px 18px;font-size:clamp(2.8rem,6vw,4.5rem);font-weight:900;transform:rotate(-2deg);">01</span>' +
          '<h1 style="font-size:clamp(2rem,4.4vw,3.4rem);font-weight:900;line-height:0.96;">Make Every Slide<br/>Scannable in 3s.</h1>' +
        '</div>' +
        '<div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">CHAPTER BREATHER • 01 / 04</div>';
    } else if (idx === 1) {
      wrap.innerHTML =
        '<h2 style="font-size:clamp(1.45rem,2.8vw,2.1rem);font-weight:900;">3 Golden Rules of Crisp Slides</h2>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">' +
          [["#a3e635", "⚡", "One Idea", "Split crammed topics across separate slides."],
           ["#67e8f9", "🎯", "Action Title", "Write the conclusion right in the headline."],
           ["#fb923c", "📊", "Mute Noise", "Grey out bars except the winning story."]].map(p =>
            '<div style="background:' + p[0] + ';border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:8px;">' +
              '<span style="font-size:1.8rem;">' + p[1] + '</span><strong style="font-size:1.1rem;">' + p[2] + '</strong><p style="font-size:0.82rem;font-weight:600;">' + p[3] + '</p>' +
            '</div>'
          ).join("") +
        '</div>' +
        '<div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">3-COLUMN PILLARS • 02 / 04</div>';
    } else if (idx === 2) {
      wrap.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;"><h2 style="font-size:clamp(1.35rem,2.6vw,2rem);font-weight:900;">Spotlight Exercise (Tap a Step)</h2><span style="font-family:var(--font-mono);font-size:0.7rem;font-weight:800;">FOCUS DIM</span></div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">' +
          ["1. Cut 50% words", "2. Bump title 2×", "3. Pick 1 accent"].map((t, i) =>
            '<button data-f="' + i + '" style="cursor:pointer;text-align:left;background:' + (i === focus ? "#ffde59" : "#fff") + ';border:3px solid #111;box-shadow:' + (i === focus ? "6px 6px 0 #111" : "2px 2px 0 #111") + ';border-radius:14px;padding:24px 16px;font-weight:900;font-size:1.05rem;opacity:' + (i === focus ? "1" : "0.32") + ';transition:all 0.25s;">' + t + '</button>'
          ).join("") +
        '</div>' +
        '<div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">SPOTLIGHT BUILD • 03 / 04</div>';
      wrap.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { focus = Number(b.dataset.f); render(); });
    } else {
      wrap.innerHTML =
        '<h2 style="font-size:clamp(1.4rem,2.8vw,2rem);font-weight:900;">Before vs. After Glow-Up</h2>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">' +
          '<div style="background:#e5e7eb;border:3px solid #111;border-radius:14px;padding:20px;color:#374151;"><strong style="font-family:var(--font-mono);font-size:0.72rem;">✕ BEFORE</strong><p style="margin-top:8px;font-size:0.86rem;line-height:1.5;">12 bullets, rainbow 3D pie chart, 14pt grey title, flying spin transitions.</p></div>' +
          '<div style="background:#a3e635;border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:14px;padding:20px;"><strong style="font-family:var(--font-mono);font-size:0.72rem;">✓ AFTER</strong><p style="margin-top:8px;font-size:0.88rem;font-weight:800;line-height:1.5;">1 insight title, 1 highlighted chart, crisp 10% accent, subtle 0.35s lift.</p></div>' +
        '</div>' +
        '<div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:800;">SHIP IT! • 04 / 04</div>';
    }
  }
  function go(i) { idx = (i + 4) % 4; render(); }
  render();
  ctx.registerDeck({ count: 4, getIndex: () => idx, go });
};
