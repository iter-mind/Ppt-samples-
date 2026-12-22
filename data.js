/* ==========================================================================
   data.js — 5 Main Presentation Categories & 38 Live 16:9 Slide Samples
   ========================================================================== */

window.PPT_TOPICS = [
  {
    id: "transitions-motion",
    short: "Transitions & Motion",
    title: "Slide Transitions & Motion Mechanics",
    icon: "🎬",
    accent: "#38bdf8",
    tagline: "Guide the eye smoothly between and within slides—zero dizzy spins or gimmicks.",
    description: "Eight interactive presentation motion labs demonstrating Morph / Magic Move continuity, match-cut zooms, progressive disclosure builds, spotlight dimming, count-up KPIs, and persistent progress tracking."
  },
  {
    id: "layouts-grids",
    short: "Layouts & Grids",
    title: "Slide Layouts & Structural Grids",
    icon: "⊞",
    accent: "#a78bfa",
    tagline: "Replace monotonous bullet dumps with purpose-built 16:9 visual architecture.",
    description: "Nine live slide structures—Big Stat Hero KPI, Bento grids, 50/50 vs. 60/40 splits, chapter breathers, comparison matrices, chevron roadmaps, 2×2/pyramid/funnel switchers, full-bleed scrims, and pillar cards."
  },
  {
    id: "deck-themes",
    short: "Deck Themes",
    title: "Visual Aesthetics & Deck Themes",
    icon: "🎨",
    accent: "#f97316",
    tagline: "Lock down color temperature, typography voice, texture, and border tone in one phrase.",
    description: "Eight flagship deck personalities from McKinsey consulting crisp and Apple obsidian minimalism to Swiss editorial cream, YC pitch decks, engineering blueprints, neo-brutalist workshops, and frosted aurora slides."
  },
  {
    id: "story-dataviz",
    short: "Story & Data Viz",
    title: "Storytelling, Data Viz & Typography",
    icon: "📊",
    accent: "#34d399",
    tagline: "Executive clarity: insight-first action titles, stripped chartjunk, and crisp alignment.",
    description: "Nine before-and-after interactive labs proving how action titles, one-idea-per-slide pacing, highlight-one charts, direct labels, 60-30-10 color balance, and display-to-body ratio transform readability."
  },
  {
    id: "power-prompts",
    short: "Power Prompts",
    title: "Ready-to-Copy Power Prompts",
    icon: "🚀",
    accent: "#fb7185",
    tagline: "Complete multi-slide mini-decks combining Aesthetic + Layout + Motion + Polish.",
    description: "Four playable 4-slide presentation decks paired with copy-paste prompts—plus two real downloadable widescreen .pptx files built to match."
  }
];

window.PPT_DEMOS = [
  /* ==================== TAB 1: TRANSITIONS & MOTION (8) ==================== */
  {
    slug: "morph-magic-move",
    topic: "transitions-motion",
    title: "Morph / Magic Move transition",
    badge: "3-Slide Morph",
    sampleTheme: "Q3 Product Rollout — Shared Geometry Continuity",
    summary: "Three persistent elements smoothly glide, resize, recolor, and morph corner radius across 3 slides so the deck feels like one living camera shot.",
    prompt: "Morph / Magic Move transition",
    isDeck: true,
    anatomy: [
      "Matching DOM/shape identities interpolate `transform`, `width`, `height`, and `border-radius` continuously.",
      "Eliminates jarring slide flashes—your audience tracks spatial cause and effect effortlessly.",
      "In PowerPoint, duplicate slides and move/resize the exact same objects, then apply the Morph transition."
    ]
  },
  {
    slug: "match-cut-zoom-pan",
    topic: "transitions-motion",
    title: "Match-cut zoom / canvas pan",
    badge: "Zoom & Pan",
    sampleTheme: "Factory Automation Blueprint — Overview → Detail → Pan",
    summary: "Start on a 4-zone system map, zoom smoothly into Zone B (PLC Control), pan horizontally to Zone D (QA Vision), then pull back to the overview.",
    prompt: "match-cut zoom / canvas pan",
    isDeck: true,
    anatomy: [
      "One giant coordinate canvas uses `translate(x,y) scale(s)` to zoom right into individual modules.",
      "Preserves spatial memory so executives remember where each sub-detail fits in the whole system.",
      "Ideal for architecture explainers, plant layouts, org maps, and multi-region strategies."
    ]
  },
  {
    slug: "progressive-disclosure-build",
    topic: "transitions-motion",
    title: "Progressive disclosure (step-by-step build)",
    badge: "4-Step Build",
    sampleTheme: "3-Stage Margin Growth Flywheel",
    summary: "Click Next Step (or press Space) to reveal nodes one beat at a time so listeners follow your voice instead of reading ahead.",
    prompt: "progressive disclosure (step-by-step build)",
    isDeck: true,
    anatomy: [
      "Hides future nodes until spoken—cutting cognitive overload dramatically on dense diagrams.",
      "Draws connecting arrows strictly when the target block enters.",
      "Pairs crisp 0.35s vertical nudges with calm speaker pacing."
    ]
  },
  {
    slug: "spotlight-dim-focus-build",
    topic: "transitions-motion",
    title: "Spotlight dim / focus build",
    badge: "Focus Spotlight",
    sampleTheme: "Four Strategic Expansion Priorities",
    summary: "All four pillars stay visible for context while non-active cards gracefully dim to 24% opacity and the active pillar pops sharply into focus.",
    prompt: "spotlight dim / focus build",
    isDeck: true,
    anatomy: [
      "Unlike hiding elements completely, dimming maintains whole-picture orientation.",
      "Active card receives subtle elevation (`scale(1.03)`) + signal border highlight.",
      "Works seamlessly with click, Next Step, or Auto-Play."
    ]
  },
  {
    slug: "directional-push-parallax-wipe",
    topic: "transitions-motion",
    title: "Directional slide push / parallax wipe",
    badge: "Parallax Push",
    sampleTheme: "Regional Expansion — North → West → South",
    summary: "Physical slide cards push smoothly left/right while giant ghost chapter numerals in the background drift slower for cinematic parallax depth.",
    prompt: "directional slide push / parallax wipe",
    isDeck: true,
    anatomy: [
      "Background typography travels at 0.38× speed relative to the foreground card push.",
      "Directional consistency (forward = left, back = right) mirrors reading order.",
      "Feels tactile and weighty compared to generic cross-dissolves."
    ]
  },
  {
    slug: "subtle-fade-vertical-nudge",
    topic: "transitions-motion",
    title: "Subtle fade + vertical nudge",
    badge: "Refined vs. Loud",
    sampleTheme: "Side-by-Side Comparison: Executive Calm vs. Gimmick Spin",
    summary: "Replay both slides side-by-side to feel the instant polish difference between a 16px / 0.35s ease-out nudge and noisy bounce/spin entrances.",
    prompt: "subtle fade + vertical nudge",
    isDeck: false,
    anatomy: [
      "Sweet spot: `translateY(14px–20px)` + `opacity: 0 → 1` over `320ms–420ms` ease-out.",
      "Zero bounce overshoot keeps audience attention on insights rather than PowerPoint tricks.",
      "Stagger cards by ~60ms–90ms for effortless rhythm."
    ]
  },
  {
    slug: "kinetic-count-up-bar-growth",
    topic: "transitions-motion",
    title: "Kinetic number count-up / animated bar growth",
    badge: "Live Metrics",
    sampleTheme: "FY26 Financial Highlights — Animated KPIs & Bars",
    summary: "Hit Replay Entrance to watch KPI counters roll smoothly up to ₹12.4 Cr, +38.2%, and 3.4× while quarterly revenue bars rise from the baseline.",
    prompt: "kinetic number count-up / animated bar growth",
    isDeck: false,
    anatomy: [
      "Uses `tabular-nums` so rolling digits never jitter sideways mid-animation.",
      "Bars originate strictly at `scaleY(0)` / baseline zero so magnitude compares honestly.",
      "Ease-out cubic deceleration lets the final target value land crisply."
    ]
  },
  {
    slug: "persistent-morphing-progress-bar",
    topic: "transitions-motion",
    title: "Persistent header / morphing progress bar",
    badge: "5-Slide Tracker",
    sampleTheme: "Board Review Deck — Always-Oriented Chrome",
    summary: "Step through 5 slides while the top breadcrumb updates and the bottom segmented tracker pill smoothly glides to orient the room.",
    prompt: "persistent header / morphing progress bar",
    isDeck: true,
    anatomy: [
      "Executives constantly wonder 'how many slides left?'—a thin 3px bar answers quietly.",
      "Top eyebrow breadcrumb stays anchored in identical screen coordinates across every slide.",
      "Gliding pill tracks chapter jumps smoothly instead of blinking."
    ]
  },

  /* ==================== TAB 2: LAYOUTS & GRIDS (9) ==================== */
  {
    slug: "big-stat-hero-kpi",
    topic: "layouts-grids",
    title: "Big stat / hero KPI slide",
    badge: "Hero Metric",
    sampleTheme: "₹12 Cr • 3.4× • 99.4% — Oversized Focal Slides",
    summary: "Toggle across three classic keynote hero KPI slides where one colossal tabular number owns 70% of the canvas paired with a crisp one-line takeaway.",
    prompt: "big stat / hero KPI slide",
    isDeck: false,
    anatomy: [
      "Reserves massive display scale (`clamp(5rem, 11vw, 8.5rem)`) strictly for one unforgettable number.",
      "Single neutral caption explains the metric; zero competing charts or bullet clutter.",
      "Acts as an emotional pause point between dense analytical slides."
    ]
  },
  {
    slug: "bento-slide-grid",
    topic: "layouts-grids",
    title: "Bento slide grid",
    badge: "Modular Tiles",
    sampleTheme: "Operations Snapshot — Asymmetric 16:9 Bento",
    summary: "Pack one hero KPI, one mini bar chart, one SLA badge, one automation milestone, and one key takeaway cleanly onto one airy 16:9 slide.",
    prompt: "Bento slide grid",
    isDeck: false,
    anatomy: [
      "Asymmetric `span 2` focal tile establishes instant hierarchy inside a rigid grid.",
      "Consistent corner radius and gutters unify mixed content types effortlessly.",
      "Switch between Dark Keynote and Light Consulting Bento palettes live."
    ]
  },
  {
    slug: "split-screen-asymmetric",
    topic: "layouts-grids",
    title: "Split-screen (50/50 or 60/40 asymmetric)",
    badge: "50/50 vs. 60/40",
    sampleTheme: "Plant Automation Rollout — Visual + 3 Key Points",
    summary: "Toggle instantaneously between balanced 50/50 split and editorial 60/40 asymmetric split to compare visual dominance and reading rhythm.",
    prompt: "split-screen (50/50 or 60/40 asymmetric)",
    isDeck: false,
    anatomy: [
      "Visual/chart locks cleanly on one half while 1 sharp headline + 3 crisp bullets sit opposite.",
      "60/40 gives detailed charts or product renders extra breathing room without shrinking text.",
      "Flip left/right orientation cleanly across consecutive slides to keep visual pace fresh."
    ]
  },
  {
    slug: "section-divider-breather",
    topic: "layouts-grids",
    title: "Section divider / chapter breather",
    badge: "3 Styles",
    sampleTheme: "Chapter Breathers — Obsidian, Signal & Swiss",
    summary: "Preview three ultra-clean section divider slides using oversized chapter numbers (`02`, `03`, `04`) to reset attention before a new topic.",
    prompt: "section divider / chapter breather",
    isDeck: false,
    anatomy: [
      "Deliberate simplicity—only a chapter numeral, crisp title, and short subtitle.",
      "Creates dramatic rhythm in 20–40 slide decks so the audience mentally resets.",
      "Color-flipping the divider immediately signals a new act."
    ]
  },
  {
    slug: "before-after-comparison-matrix",
    topic: "layouts-grids",
    title: "Before vs. After / comparison matrix",
    badge: "Dual Mode",
    sampleTheme: "Manual Ops vs. Automated Pipeline",
    summary: "Switch live between a bold Before-vs-After contrast layout and a crisp scored feature rubric matrix with one highlighted winning column.",
    prompt: "Before vs. After / comparison matrix",
    isDeck: false,
    anatomy: [
      "Before stays muted/cool; After pops clearly in accent tint for instant scanning.",
      "Comparison matrices limit criteria to 4–5 rows and highlight the recommended option.",
      "Use clean check/cross indicators instead of dense sentence cells."
    ]
  },
  {
    slug: "horizontal-roadmap-timeline",
    topic: "layouts-grids",
    title: "Horizontal roadmap / chevron timeline",
    badge: "Interactive Q1–Q4",
    sampleTheme: "FY27 Implementation Roadmap — 4 Chevron Phases",
    summary: "Click any Q1–Q4 chevron phase along the horizontal axis to spotlight its owner, KPI target, and key deliverables below.",
    prompt: "horizontal roadmap / chevron timeline",
    isDeck: false,
    anatomy: [
      "Time flows naturally left-to-right across one crisp horizontal spine.",
      "Interlocking chevrons show clear handoffs between Discover, Build, Pilot, and Scale.",
      "Caps each milestone to 2–3 tight bullets to prevent cramped bottom cards."
    ]
  },
  {
    slug: "quadrant-pyramid-funnel",
    topic: "layouts-grids",
    title: "2×2 quadrant / pyramid / funnel framework",
    badge: "3 Frameworks",
    sampleTheme: "Strategy Visual Switcher — Quadrant, Pyramid & Funnel",
    summary: "Swap live between three iconic consulting frameworks: a 2×2 Prioritization Quadrant, a 3-Tier Strategy Pyramid, and a Conversion Funnel.",
    prompt: "2×2 quadrant / pyramid / funnel framework",
    isDeck: false,
    anatomy: [
      "2×2 quadrant excels at Impact-vs-Effort prioritization (upper-right = Quick Wins).",
      "Pyramids express hierarchy from foundational enablers up to top vision.",
      "Funnels quantify stage-by-stage drop-off directly with centered widths."
    ]
  },
  {
    slug: "full-bleed-gradient-scrim",
    topic: "layouts-grids",
    title: "Full-bleed visual + gradient scrim",
    badge: "Scrim Slider",
    sampleTheme: "Edge-to-Edge Mountain Backdrop with Live Scrim Dial",
    summary: "Slide the Gradient Scrim darkness from 0% to 90% to see why a directional soft dark fade makes crisp white headline text effortless to read.",
    prompt: "full-bleed visual + gradient scrim",
    isDeck: false,
    anatomy: [
      "Full-bleed imagery stops decks from looking trapped inside tiny boxy rectangles.",
      "Directional linear scrim darkens only the text side—keeping the hero visual vibrant.",
      "Sweet spot is usually 55%–78% scrim alpha behind white display typography."
    ]
  },
  {
    slug: "three-four-column-pillars",
    topic: "layouts-grids",
    title: "3-column / 4-column pillar cards",
    badge: "3 vs. 4 Pillars",
    sampleTheme: "Operational Excellence Pillars — Live Column Toggle",
    summary: "Toggle cleanly between a balanced 3-column layout and a crisp 4-column layout with identical icon anchors, aligned titles, and 2-line caps.",
    prompt: "3-column / 4-column pillar cards",
    isDeck: false,
    anatomy: [
      "Horizontal alignment locks eyes across parallel concepts in one glance.",
      "Cap body text at ~12–16 words per card to prevent uneven ragged heights.",
      "Never squeeze 5–6 narrow columns onto a single 16:9 slide—split instead."
    ]
  },

  /* ==================== TAB 3: DECK THEMES (8) ==================== */
  {
    slug: "mckinsey-bcg-consulting",
    topic: "deck-themes",
    title: "McKinsey / BCG consulting crisp",
    badge: "Consulting",
    sampleTheme: "Q3 Margin Expansion Diagnostic — White & Navy",
    summary: "Pure high-clarity white canvas, rigid margins, deep navy header bar, direct-labeled chart, crisp takeaway callout, and tiny bottom source footnote.",
    prompt: "McKinsey / BCG consulting crisp",
    isDeck: false,
    anatomy: [
      "Action title announces the insight right at the top—zero decorative fluff.",
      "Restrained navy/slate hierarchy lets one amber or teal highlight carry meaning.",
      "Footer locks both data source note and slide number cleanly to the bottom edge."
    ]
  },
  {
    slug: "apple-keynote-obsidian",
    topic: "deck-themes",
    title: "Apple keynote obsidian minimalism",
    badge: "Keynote Dark",
    sampleTheme: "Titanium Core M4 — Stark Dark Product Reveal",
    summary: "Near-black obsidian stage, massive centered tight-tracked display headline, glowing minimal product silhouette, and generous fearless emptiness.",
    prompt: "Apple keynote obsidian minimalism",
    isDeck: false,
    anatomy: [
      "Dark studio background makes illuminated hardware renders and bold stats float effortlessly.",
      "Extreme restraint: under 15 words total so the presenter stays the storyteller.",
      "Subtle cool rim glow creates tactile 3D separation without loud borders."
    ]
  },
  {
    slug: "editorial-magazine-deck",
    topic: "deck-themes",
    title: "Editorial / magazine monograph deck",
    badge: "Editorial",
    sampleTheme: "Annual Architecture & Craft Report — Warm Paper",
    summary: "Warm archival cream canvas (`#f4f0e8`), expressive `Fraunces` display serif paired with clean sans labels, hairline rules, and vermilion accents.",
    prompt: "Editorial / magazine monograph deck",
    isDeck: false,
    anatomy: [
      "Replaces cold corporate white with tactile warm paper tones easier on eyes in bright rooms.",
      "Serif + grotesque sans pairing gives instant authority for brand stories & annual reviews.",
      "Crisp `1px` horizontal rules organize metadata cleanly like a printed monograph."
    ]
  },
  {
    slug: "startup-yc-pitch-deck",
    topic: "deck-themes",
    title: "Startup / YC-style pitch deck",
    badge: "4-Slide Deck",
    sampleTheme: "GridFlow AI — Problem → Solution → Traction → Ask",
    summary: "Step through a crisp 4-slide investor pitch deck built on bright high-contrast minimalism, clean traction bars, and one confident indigo accent.",
    prompt: "Startup / YC-style pitch deck",
    isDeck: true,
    anatomy: [
      "Investors skim fast: giant concise claims, zero buzzword fluff, honest traction chart.",
      "Every slide answers one question: Why hurt? Why you? Is it working? What now?",
      "Consistent clean white canvas puts total focus on numbers and product clarity."
    ]
  },
  {
    slug: "technical-blueprint-deck",
    topic: "deck-themes",
    title: "Technical blueprint / engineering deck",
    badge: "Blueprint",
    sampleTheme: "PLC Control Skid — Schematic & Tolerance Callouts",
    summary: "Deep engineering slate-navy canvas with crisp grid lines, clean vector schematic, dashed dimension lines, and monospace spec callout tags.",
    prompt: "Technical blueprint / engineering deck",
    isDeck: false,
    anatomy: [
      "Signals rigor and precision instantly for automation, hardware, architecture, and ops reviews.",
      "Monospace labels (`IP65`, `±0.05 mm`, `24V DC`) scan effortlessly in technical rooms.",
      "Fine translucent cyan grid echoes classic drafting tables without hurting legibility."
    ]
  },
  {
    slug: "neo-brutalist-workshop-deck",
    topic: "deck-themes",
    title: "Neo-brutalist workshop / creative deck",
    badge: "Workshop Pop",
    sampleTheme: "Design Sprint Kickoff — Playful High-Energy Slide",
    summary: "Flat primary yellow/mint/coral blocks, crisp 3px ink borders, solid hard offset shadows, and bold tilted highlight stickers built for high energy.",
    prompt: "Neo-brutalist workshop / creative deck",
    isDeck: false,
    anatomy: [
      "Zero soft gradients—hard `6px 6px 0 #111` shadows give unmistakable graphic punch.",
      "Keeps workshops, college sessions, and hackathons lively from the back of the room.",
      "High black-on-yellow contrast survives cheap classroom projectors cleanly."
    ]
  },
  {
    slug: "monochrome-single-accent-deck",
    topic: "deck-themes",
    title: "Monochrome + single signal accent",
    badge: "90/10 Rule",
    sampleTheme: "Live Accent Swapper — Vermilion, Cobalt, Amber, Emerald",
    summary: "A calm 90% neutral monochrome slide where swapping a single CSS accent swatch instantaneously shifts every key number, line, and callout.",
    prompt: "Monochrome + single signal accent",
    isDeck: false,
    anatomy: [
      "Disciplined 90% neutral canvas makes the 10% accent carry unmistakable visual urgency.",
      "Re-brand an entire 30-slide deck for any client in seconds by changing one token.",
      "Avoids competing rainbow pie charts and random colored text boxes."
    ]
  },
  {
    slug: "frosted-glass-aurora-deck",
    topic: "deck-themes",
    title: "Frosted glass / ambient mesh deck",
    badge: "Aurora Glass",
    sampleTheme: "Cloud Strategy 2027 — Translucent Summary Deck",
    summary: "Soft glowing aurora blobs drift calmly behind crisp translucent frosted cards framed by thin specular top edges.",
    prompt: "Frosted glass / ambient mesh deck",
    isDeck: false,
    anatomy: [
      "Chromatic depth behind cards lets `backdrop-filter: blur(18px)` shimmer subtly.",
      "Best saved for vision, product launch, or future-facing strategy slides.",
      "Keep text stark white with high opacity so readability never washes out."
    ]
  },

  /* ==================== TAB 4: STORY & DATA VIZ (9) ==================== */
  {
    slug: "action-titles-insight-first",
    topic: "story-dataviz",
    title: "Action titles (conclusion-first headlines)",
    badge: "Before / After",
    sampleTheme: "3 Consulting Slides: Topic Label vs. Sharp Insight",
    summary: "Flip between Weak Topic Labels ('Q3 Margins') and Executive Action Titles ('Q3 margins jumped 6.4% on automation') across 3 real scenarios.",
    prompt: "action titles (conclusion-first headlines)",
    isDeck: false,
    anatomy: [
      "If an executive reads *only* your slide headlines end-to-end, they get the entire story.",
      "Lead with the number + driver ('jumped 6.4% driven by workflow automation').",
      "Saves the body strictly for proof, chart evidence, and context."
    ]
  },
  {
    slug: "one-core-idea-per-slide",
    topic: "story-dataviz",
    title: "One core idea per slide",
    badge: "Split Demo",
    sampleTheme: "1 Cluttered Slide → 3 Clean Breathing Slides",
    summary: "Toggle between a dense 3-topic 'wall of text' slide and how crisp it becomes when split cleanly into 3 focused visual-anchor slides.",
    prompt: "one core idea per slide",
    isDeck: false,
    anatomy: [
      "Slides are free—never cram Revenue, Hiring, and Risks onto a single cramped canvas.",
      "One clear headline + one visual anchor improves recall drastically.",
      "Step through Slides 1/3 → 3/3 in the clean split view to feel the pace."
    ]
  },
  {
    slug: "highlight-one-mute-rest-chart",
    topic: "story-dataviz",
    title: "Highlight-one / mute-the-rest charts",
    badge: "Interactive Chart",
    sampleTheme: "Regional Margin Contribution — Click Any Bar to Focus",
    summary: "Click any bar (North, West, Central, South, Export) to spotlight it in signal accent while muting the rest to calm slate grey—headline updates live!",
    prompt: "highlight-one / mute-the-rest charts",
    isDeck: false,
    anatomy: [
      "Rainbow bars force audiences to bounce back and forth between bars and legend.",
      "Grey background series preserve honest comparison without stealing focus.",
      "Pairing one lit bar with a matching accent word in the title creates instant clarity."
    ]
  },
  {
    slug: "direct-data-labels-no-chartjunk",
    topic: "story-dataviz",
    title: "Direct data labels (no chartjunk)",
    badge: "Cleanup Toggle",
    sampleTheme: "Quarterly Output — Strip Gridlines, Borders & Legends",
    summary: "Flip the 'Clean Data Viz' toggle to peel away heavy gridlines, outer box borders, redundant legends, and noisy Y-axis ticks live.",
    prompt: "direct data labels (no chartjunk)",
    isDeck: false,
    anatomy: [
      "Values sit directly atop each bar so eyes never scan sideways to estimate numbers.",
      "Removing double encoding (axis + label + legend) maximizes data-ink ratio.",
      "Keep only a crisp hairline baseline to anchor heights cleanly."
    ]
  },
  {
    slug: "callout-annotations-takeaway-pill",
    topic: "story-dataviz",
    title: "Callout annotations & takeaway pill",
    badge: "Inflection Guide",
    sampleTheme: "Automated Line Output — Annotated Inflection Point",
    summary: "Toggle the annotation arrow and bottom 'So what?' takeaway pill to see how instantly a naked trend line becomes an executive decision slide.",
    prompt: "callout annotations & takeaway pill",
    isDeck: false,
    anatomy: [
      "Thin pointer arrow lands straight on the moment something changed (e.g. Go-Live).",
      "Bottom takeaway pill answers the single unspoken room question: 'So what?'",
      "Guides non-technical stakeholders directly to the decision point."
    ]
  },
  {
    slug: "color-rule-60-30-10",
    topic: "story-dataviz",
    title: "60-30-10 color rule",
    badge: "Palette Ratio",
    sampleTheme: "Dominant / Neutral / Accent Live Ratio Swapper",
    summary: "Switch across 3 curated 60-30-10 deck palettes (Slate/Navy/Amber, Cream/Ink/Vermilion, Charcoal/Zinc/Cyan) with live proportional swatch meter.",
    prompt: "60-30-10 color rule",
    isDeck: false,
    anatomy: [
      "60% dominant background canvas keeps slides serene and cohesive.",
      "30% neutral structure/cards/body text builds calm readability.",
      "10% punchy accent reserved strictly for key metrics, highlights, and CTAs."
    ]
  },
  {
    slug: "high-display-body-ratio",
    topic: "story-dataviz",
    title: "High display-to-body size ratio",
    badge: "Ratio Slider",
    sampleTheme: "1.2× Flat Document vs. 3.5× Keynote Presence",
    summary: "Drag the Ratio Slider from 1.2× (boring Word doc look) up to 3.6× (bold stage-ready slide) and watch headline authority lock in immediately.",
    prompt: "high display-to-body size ratio",
    isDeck: false,
    anatomy: [
      "Back-row readability starts with clear separation: ~38–56pt title vs. 14–18pt labels.",
      "Tight display tracking (`-0.03em`) keeps oversized titles compact and sculptural.",
      "Micro labels (`10–11pt`) remain quiet so hierarchy stays unmistakably tiered."
    ]
  },
  {
    slug: "consistent-margins-breadcrumbs",
    topic: "story-dataviz",
    title: "Consistent grid margins & footer breadcrumbs",
    badge: "Safe Zones",
    sampleTheme: "3-Slide Alignment Audit — Toggle Guide Lines ON/OFF",
    summary: "Turn on translucent magenta safe-zone guides and step across 3 slides—watch left margins, breadcrumb path, and tabular slide numbers stay pixel-locked.",
    prompt: "consistent grid margins & footer breadcrumbs",
    isDeck: false,
    anatomy: [
      "Nothing looks more amateur than titles jumping 8px left/right between consecutive slides.",
      "Consistent safe zone (5–7% outer margin) prevents clipping on projectors and TVs.",
      "Quiet breadcrumbs (`02 STRATEGY › PRICING`) orient latecomers effortlessly."
    ]
  },
  {
    slug: "icon-micro-caption-pairing",
    topic: "story-dataviz",
    title: "Icon + micro-caption pairing",
    badge: "Scan Upgrade",
    sampleTheme: "120-Word Prose Wall → 4 Scannable Icon Blocks",
    summary: "Toggle cleanly between a dense wall-of-text slide and 4 balanced icon + 3-word header + 1-line note blocks you can scan in 3 seconds.",
    prompt: "icon + micro-caption pairing",
    isDeck: false,
    anatomy: [
      "Audiences read visual clusters 3× faster than unbroken sentence paragraphs.",
      "Limit each caption strictly to one crisp line (~8–12 words).",
      "Keep icon weight and container size identical for effortless rhythm."
    ]
  },

  /* ==================== TAB 5: POWER PROMPTS (4) ==================== */
  {
    slug: "power-boardroom-deck",
    topic: "power-prompts",
    title: "Executive Boardroom Deck",
    badge: "4-Slide Deck",
    sampleTheme: "FY26 Automation & Margin Review (McKinsey Crisp)",
    summary: "Full playable 4-slide consulting deck: Action Title Cover, Highlight-One Bar Chart, 2×2 Strategic Quadrant, and Bento Summary + direct .pptx download.",
    prompt: "Design a McKinsey/BCG consulting crisp presentation with action titles, highlight-one / mute-the-rest charts with direct data labels, a 2×2 quadrant framework, Bento summary slide, monochrome + single signal accent, and crisp bottom source/breadcrumb footers.",
    isDeck: true,
    pptxFile: "pptx-samples/consulting-boardroom-deck.pptx",
    anatomy: [
      "Combines: Consulting Crisp + Action Titles + Highlight-One Chart + 2×2 Matrix + Bento Summary.",
      "Consistent white/navy grid + locked bottom source line and slide number across every frame.",
      "Includes matching downloadable 6-slide widescreen `consulting-boardroom-deck.pptx`!"
    ]
  },
  {
    slug: "power-apple-keynote",
    topic: "power-prompts",
    title: "Apple-Style Product Keynote",
    badge: "4-Slide Deck",
    sampleTheme: "AURA-X Smart Industrial Sensor (Obsidian Keynote)",
    summary: "Full playable 4-slide dark keynote deck with Morph visual continuity, oversized hero KPI slide (`₹12 Cr`), full-bleed scrim backdrop, and progressive build + .pptx download.",
    prompt: "Build an Apple keynote obsidian minimalist slide deck with Morph / Magic Move transitions, one core idea per slide, big hero KPI slides, full-bleed visuals with subtle scrim, and progressive disclosure builds.",
    isDeck: true,
    pptxFile: "pptx-samples/apple-obsidian-keynote-deck.pptx",
    anatomy: [
      "Combines: Obsidian Minimalism + Morph Continuity + Big Hero KPI + Scrim + Progressive Build.",
      "Every frame honors strict breathing room and single crisp orange signal accent.",
      "Includes matching downloadable 6-slide widescreen `apple-obsidian-keynote-deck.pptx`!"
    ]
  },
  {
    slug: "power-yc-pitch-deck",
    topic: "power-prompts",
    title: "Startup Pitch Deck",
    badge: "4-Slide Deck",
    sampleTheme: "FlowDesk Ops — YC-Style Investor Narrative",
    summary: "Full playable 4-slide pitch deck covering 50/50 split Problem, Solution UI mockup, annotated Traction bar chart, and interactive Horizontal Milestone Roadmap.",
    prompt: "Create a YC-style clean pitch deck using 50/50 split layouts, horizontal milestone roadmap, annotated traction chart, generous negative space, high display-to-body contrast, and a single punchy accent color.",
    isDeck: true,
    anatomy: [
      "Combines: YC Clean SaaS + 50/50 Split + Annotated Traction + Horizontal Roadmap.",
      "Direct Problem → Solution → Traction → Ask pacing built for 3-minute partner meetings.",
      "Zero decorative filler—indigo accent directs eyes straight to growth metrics."
    ]
  },
  {
    slug: "power-workshop-deck",
    topic: "power-prompts",
    title: "Engaging Teaching / Workshop Deck",
    badge: "4-Slide Deck",
    sampleTheme: "Clear Slides Bootcamp — Neo-Brutalist Workshop",
    summary: "Full playable 4-slide high-energy workshop deck with bold chapter breather divider, 3-column pillars, spotlight dim focus build, and Before/After contrast.",
    prompt: "Make a neo-brutalist creative workshop deck with bold chapter breather dividers, 3-column pillar cards, spotlight dim focus builds, icon + micro-caption blocks, and before vs. after comparison slides.",
    isDeck: true,
    anatomy: [
      "Combines: Neo-Brutalism + Chapter Breather + 3-Col Pillars + Spotlight Dim + Before/After.",
      "High contrast flat colors and solid ink shadows survive classroom lighting effortlessly.",
      "Interactive spotlight dimming keeps attendees locked on the current exercise step."
    ]
  }
];
