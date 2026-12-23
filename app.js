/* ==========================================================================
   STARLIKWATERPROOF — Existing Building Waterproofing Interactive Engine
   Original modules: Before/After Lab · Filterable Case Studies & Dossier Modal
   Cost & Warranty Estimator · Moisture Audit Portal · Engineer Q&A · Lead Form
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. WATERPROOFING CASE STUDY DATA (100% Original)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: "terrace-slab-rehab",
      code: "SW-01",
      title: "Crestview Terrace Slab Rehab",
      category: "Terrace & Roof",
      location: "Residential Society · 22 Yrs Old",
      area: "2,850 sq ft",
      duration: "5 Days",
      budgetBand: "₹1.75L – ₹2.10L",
      year: "2026",
      hasBeforeAfter: true,
      beforeImg: "assets/wp1-before.jpg",
      afterImg: "assets/wp1-after.jpg",
      uplift: "86% WME → 9% Dry",
      structuralScope: "Peeling coat removal, V-cut crack grouting, cove fillet rebuild, 2-coat reinforced PU membrane & scupper flashing",
      summary:
        "An aging 22-year-old apartment terrace suffering recurring monsoon ceiling drips across four top-floor flats. Rebuilt with zero slab demolition using a high-build fiberglass-reinforced elastomeric system.",
      materials: ["Polymer Repair Mortar", "45gsm Glass Mesh", "Elastomeric PU Membrane", "Alu-Flashing Tape"],
      phases: [
        { phase: "01 · Prep & Salt Wash", duration: "Day 1", highlight: "Mechanical grinding, efflorescence wash & pinless moisture mapping" },
        { phase: "02 · Cracks & Coves", duration: "Day 2", highlight: "V-groove crack chasing, flexible sealant & 45° parapet cove fillet" },
        { phase: "03 · Primer & Membrane", duration: "Days 3–4", highlight: "Penetrating epoxy primer + 2 reinforced PU coats (1.4mm WFT)" },
        { phase: "04 · 48-Hr Pond Test", duration: "Day 5–6", highlight: "50mm standing water test confirming zero dampness below slab" }
      ],
      quote: {
        text: "Two painters failed to stop our terrace ceiling dripping during monsoons. StarlikWaterproof ran a 48-hour flood test and our top floor has been completely dry ever since.",
        author: "Rajeshwar Kulkarni · Society Chairman"
      },
      estType: "terrace"
    },
    {
      id: "exterior-wall-seepage",
      code: "SW-02",
      title: "South Elevation Seepage Shield",
      category: "Exterior Wall",
      location: "3-Story Apartment Block",
      area: "3,600 sq ft",
      duration: "7 Days",
      budgetBand: "₹1.40L – ₹1.85L",
      year: "2026",
      hasBeforeAfter: true,
      beforeImg: "assets/wp2-before.jpg",
      afterImg: "assets/wp2-after.jpg",
      uplift: "Crack-Bridging up to 2.0mm",
      structuralScope: "Window-frame perimeter resealing, blistering stucco repair, anti-fungal wash & breathable elastomeric exterior coat",
      summary:
        "Driving monsoon rain penetrated hairline facade cracks and unsealed window drip molds, ruining interior bedroom plaster with white salt efflorescence. Sealed externally without altering building appearance.",
      materials: ["Elastomeric Crack Filler", "Anti-Algae Biocide", "Silane-Siloxane Primer", "High-Build Exterior Coat"],
      phases: [
        { phase: "01 · Scrape & Clean", duration: "Days 1–2", highlight: "High-pressure wash, loose paint stripping & anti-fungal treatment" },
        { phase: "02 · Joint & Sill Sealing", duration: "Day 3", highlight: "Neutral-cure PU sealant around window perimeters & drip grooves" },
        { phase: "03 · Crack Paste & Prime", duration: "Days 4–5", highlight: "Fiber-reinforced crack bridging paste & deep penetrating primer" },
        { phase: "04 · Elastomeric Topcoat", duration: "Days 6–7", highlight: "Two cross-applied breathable waterproof UV-resistant coats" }
      ],
      quote: {
        text: "Our bedroom wall kept bubbling with white salt flakes every August. Their exterior system stopped the moisture completely and refreshed the entire facade.",
        author: "Neha & Sameer Verma · Homeowners"
      },
      estType: "exterior"
    },
    {
      id: "basement-grout-seal",
      code: "SW-03",
      title: "Commercial Concrete Bay Sealing",
      category: "Basement",
      location: "Existing Concrete Frame Bay",
      area: "1,900 sq ft",
      duration: "4 Days",
      budgetBand: "₹2.30L – ₹2.85L",
      year: "2025",
      hasBeforeAfter: true,
      beforeImg: "assets/wp3-before.jpg",
      afterImg: "assets/wp3-after.jpg",
      uplift: "Active Seepage Arrest: Same Day",
      structuralScope: "Negative-side crystalline slurry, column & cold-joint PU sealing, vapor-barrier flooring & breathable lime-plaster finish",
      summary:
        "An existing raw concrete and masonry commercial bay showing damp floor staining, cold-joint moisture, and unfinished porous walls—permanently sealed from the inside with crystalline waterproofing and dry terrazzo finishes.",
      materials: ["Hydrophobic PU Foam Grout", "Crystalline Slurry", "Vapor-Barrier Primer", "Breathable Lime Plaster"],
      phases: [
        { phase: "01 · Moisture & Port Map", duration: "Day 1", highlight: "Mapped porous masonry zones & drilled cold-joint injection ports" },
        { phase: "02 · PU Joint Injection", duration: "Day 2", highlight: "High-pressure hydrophobic polyurethane grout seals structural seams" },
        { phase: "03 · Crystalline Barrier", duration: "Day 3", highlight: "Two-coat penetrating crystalline slurry locks concrete capillaries" },
        { phase: "04 · Dry Seal Verification", duration: "Day 4", highlight: "72-hr dry-wall meter check prior to breathable finish handover" }
      ],
      quote: {
        text: "Damp concrete patches and slab staining stopped completely after their crystalline and joint-injection treatment.",
        author: "Anirudh Deshpande · Facility Manager"
      },
      estType: "basement"
    },
    {
      id: "bathroom-tile-free",
      code: "SW-04",
      title: "Kitchen & Wet-Zone Seepage Seal",
      category: "Wet Area",
      location: "Occupied Residence",
      area: "420 sq ft",
      duration: "3 Days",
      budgetBand: "₹32k – ₹46k",
      year: "2026",
      hasBeforeAfter: true,
      beforeImg: "assets/wp4-before.jpg",
      afterImg: "assets/wp4-bathroom.jpg",
      uplift: "Zero Wall Dampness Post-Seal",
      structuralScope: "Window-frame perimeter sealing, plumbing trap collar bonding, sub-floor barrier coat & dry interior reinstatement",
      summary:
        "Stops dampness bleeding behind sink cabinetry, floor tiles, and window sills by isolating pipe leaks, resealing joints, and applying breathable interior moisture barriers.",
      materials: ["Flexible Cementitious Coat", "Drain Pipe Collar", "Epoxy Grout System", "Hydro-Barrier Tape"],
      phases: [
        { phase: "01 · Moisture Mapping", duration: "2 Hours", highlight: "Isolates plumbing pipe leak vs. tile-joint seepage accurately" },
        { phase: "02 · Grout & Sill Prep", duration: "Day 1", highlight: "Raking deteriorated grout & sealing sink/window water-entry joints" },
        { phase: "03 · Barrier Coating", duration: "Day 2", highlight: "Seamless waterproof liquid membrane & corner reinforcement tape" },
        { phase: "04 · Water Hold Check", duration: "Day 3", highlight: "24-hour drain & wall moisture test prior to handover" }
      ],
      quote: {
        text: "Our kitchen wall behind the sink smelled damp every monsoon. Their targeted sealing and moisture barrier cured it completely.",
        author: "Sunita Rao · Apartment Owner"
      },
      estType: "bathroom"
    },
    {
      id: "expansion-joint-seal",
      code: "SW-05",
      title: "Rooftop Deck & Expansion Joint Seal",
      category: "Joints & Cracks",
      location: "Residential Terrace Podium",
      area: "1,150 sq ft",
      duration: "5 Days",
      budgetBand: "₹1.25L – ₹1.60L",
      year: "2025",
      hasBeforeAfter: false,
      afterImg: "assets/wp5-expansion.jpg",
      summary:
        "Replaced failed rigid bitumen seals beneath an occupied rooftop terrace deck and planter walls with high-movement PU backer-rod joints and continuous waterproofing.",
      materials: ["Closed-Cell Backer Rod", "PU Hybrid Sealant", "Root-Barrier Coat", "TPE Joint Bandage"],
      phases: [
        { phase: "01 · Old Seal Extraction", duration: "Day 1", highlight: "Removed perished bitumen, dust-vacuumed concrete joint faces" },
        { phase: "02 · Backer & Bond Breaker", duration: "Day 2", highlight: "Installed sized closed-cell backer rod for exact 2:1 depth ratio" },
        { phase: "03 · Planter & Joint Seal", duration: "Days 3–4", highlight: "Root-resistant waterproof coat inside planter beds & deck seams" },
        { phase: "04 · Ponding & Slope Check", duration: "Day 5", highlight: "Adhesion pull-check & runoff slope verification under deck" }
      ],
      quote: {
        text: "Our planters and terrace edge used to leak into the living room ceiling below. Zero drips since the joint tape and root-barrier coat were applied.",
        author: "Karan Malhotra · Operations Lead"
      },
      estType: "terrace"
    },
    {
      id: "diagnostic-audit",
      code: "SW-06",
      title: "Structural Cold-Joint & Slab Protection",
      category: "Terrace & Roof",
      location: "Existing Concrete Frame",
      area: "5,200 sq ft",
      duration: "4 Days",
      budgetBand: "₹2.80L – ₹3.50L",
      year: "2026",
      hasBeforeAfter: false,
      afterImg: "assets/wp6-inspection.jpg",
      summary:
        "Pre-monsoon structural concrete assessment and crystalline cold-joint sealing to protect exposed columns, slabs, and masonry courses against water penetration and rebar corrosion.",
      materials: ["Crystalline Slurry", "Pinless Moisture Meter", "Polymer Repair Mortar", "Anti-Carbonation Coat"],
      phases: [
        { phase: "01 · Visual & Meter Grid", duration: "Day 1", highlight: "Moisture readings captured across slabs, columns & cold joints" },
        { phase: "02 · Honeycombing Repair", duration: "Day 2", highlight: "Chipped weak concrete pockets patched with polymer-modified mortar" },
        { phase: "03 · Crystalline Sealing", duration: "Day 3", highlight: "Deep-penetrating crystalline slurry locks capillary concrete pores" },
        { phase: "04 · QC Handover Pack", duration: "Day 4", highlight: "Signed moisture baseline report & multi-year maintenance plan" }
      ],
      quote: {
        text: "Their engineers spotted cold-joint seepage before rebar rust could spread—saving us major structural restoration costs down the road.",
        author: "Meenakshi Joshi · Building Trustee"
      },
      estType: "terrace"
    }
  ];

  /* ------------------------------------------------------------------------
     2. ESTIMATOR CONFIGURATION (Existing Building Waterproofing Rates)
     ------------------------------------------------------------------------ */
  const EST_TYPES = [
    { id: "terrace", label: "Terrace / Roof", sub: "Slab, parapet & scuppers", rateINR: [58, 76], rateUSD: [2.8, 3.9], daysBase: 4 },
    { id: "exterior", label: "Exterior Wall", sub: "Facade cracks & seepage", rateINR: [42, 58], rateUSD: [2.1, 3.1], daysBase: 5 },
    { id: "basement", label: "Basement / Lift Pit", sub: "PU grouting & crystalline", rateINR: [115, 155], rateUSD: [5.5, 7.8], daysBase: 4 },
    { id: "bathroom", label: "Bathroom Wet Area", sub: "Tile-free seal / collars", rateINR: [72, 98], rateUSD: [3.6, 5.2], daysBase: 2 }
  ];

  const EST_TIERS = [
    { id: "standard", label: "Acrylic 5-Yr", sub: "Elastomeric core", mult: 0.85, warranty: "5-Year Spec" },
    { id: "pu", label: "PU Shield 7-Yr", sub: "Reinforced fiber mesh", mult: 1.0, warranty: "7-Year Spec" },
    { id: "crystalline", label: "Pro Max 10-Yr", sub: "Crystalline + UV coat", mult: 1.28, warranty: "10-Year Spec" }
  ];

  const EST_ADDONS = [
    { id: "thermal", label: "Thermal & Moisture Scan", addINR: 4500, addUSD: 180, daysAdd: 0.5 },
    { id: "cracks", label: "Structural Crack V-Grouting", addINR: 12000, addUSD: 450, daysAdd: 1.0 },
    { id: "coolcoat", label: "Heat-Reflective Cool Coat", addINR: 18000, addUSD: 620, daysAdd: 0.5 },
    { id: "joints", label: "Expansion Joint Resealing", addINR: 16500, addUSD: 580, daysAdd: 1.0 }
  ];

  /* ------------------------------------------------------------------------
     3. PORTAL & PROCESS DATA
     ------------------------------------------------------------------------ */
  const DEFAULT_APPROVALS = [
    { id: "zone-1", name: "Terrace Parapet 45° Cove Fillet", spec: "Polymer mortar + glass mesh embed", status: "approved" },
    { id: "zone-2", name: "Rainwater Scupper Pipe Flashing", spec: "Dual-collar PU sealant & sleeve", status: "approved" },
    { id: "zone-3", name: "South Elevation Hairline Cracks (18m)", spec: "V-cut chase + elastomeric filler", status: "pending" },
    { id: "zone-4", name: "Lift-Pit Cold Joint Injection", spec: "Hydrophobic PU foam grout test", status: "revision" }
  ];

  const DEFAULT_QA = [
    {
      author: "Harish M.",
      time: "1 day ago",
      q: "Do you have to break my existing terrace tiles or china mosaic to stop leakage?",
      a: "In most existing buildings, no. After moisture testing and opening weak joints or hollow patches, we apply a high-bond transparent or UV-elastomeric membrane directly over sound existing tiles—saving demolition dust and cost."
    },
    {
      author: "Kavitha S.",
      time: "4 days ago",
      q: "Why does dampness and white salt peeling return every monsoon even after waterproof paint?",
      a: "Ordinary waterproof paint only sits on the inside wall face. Water trapped behind plaster keeps pushing salt outward until the exterior crack, window sill, or terrace joint letting rainwater in is sealed from the source."
    }
  ];

  const PROCESS_STAGES = [
    {
      num: "01",
      name: "Leak Audit",
      title: "Pinless Moisture Meter & Root-Cause Mapping",
      duration: "Day 1 (2 – 3 Hrs)",
      desc: "Water often travels meters sideways inside a slab before dripping. We map exact moisture pockets, cracks, pipe sleeves, and slopes before recommending any chemical system.",
      deliverables: [
        "Baseline moisture readings (% WME) logged per leak zone",
        "Annotated photo map tracing true water-entry pathways",
        "Written line-item BOQ with 5 / 7 / 10-year options"
      ]
    },
    {
      num: "02",
      name: "Surface Prep",
      title: "Mechanical Cleaning, Salt Wash & V-Cut Crack Chase",
      duration: "Days 1 – 2",
      desc: "Coatings only bond to sound, clean concrete. We strip loose peeling layers, pressure-wash moss and efflorescence, and V-groove hairline and structural cracks before filling.",
      deliverables: [
        "Loose plaster, old flaking paint & algae stripped clean",
        "V-grooved cracks filled with non-shrink polymer mortar",
        "Parapet corners shaped into waterproof 45° cove fillets"
      ]
    },
    {
      num: "03",
      name: "Prime & Seal",
      title: "Penetrating Primer & Critical Joint Flashing",
      duration: "Day 3",
      desc: "We reinforce the highest-risk failure points first—rainwater drain outlets, pipe penetrations, window drip sills, and expansion joints—before applying main field coats.",
      deliverables: [
        "Deep-penetrating primer locked into dry concrete pores",
        "Fiberglass mesh strips embedded over joints & coves",
        "Flexible PU sealant around scuppers & window frames"
      ]
    },
    {
      num: "04",
      name: "Membrane",
      title: "Multi-Coat Elastomeric, PU or Crystalline Barrier",
      duration: "Days 3 – 5",
      desc: "Using measured wet-film thickness gauges, we cross-apply reinforced elastomeric or crystalline layers to build a continuous, seamless, crack-bridging hydro barrier.",
      deliverables: [
        "Perpendicular cross-coats eliminating pinholes & thin spots",
        "Verified dry film thickness (DFT) before topcoat cure",
        "Optional heat-reflective UV finish reducing roof temps"
      ]
    },
    {
      num: "05",
      name: "Flood Test",
      title: "48-Hour Ponding Test & Written Warranty Handover",
      duration: "Final 2 Days",
      desc: "We never sign off on guesswork. Horizontal terraces and wet zones undergo standing-water ponding checks with underside moisture readings archived in your warranty pack.",
      deliverables: [
        "48-hour terrace flood test with timestamped photos",
        "Final dry moisture reading certificate below treated slab",
        "Signed written leak-free warranty (5, 7 or 10 years)"
      ]
    }
  ];

  const FAQS = [
    {
      q: "Does StarlikWaterproof break existing terrace or bathroom tiles?",
      a: "Rarely. If the existing tiles or china mosaic are structurally sound with only joint/crack leaks, our zero-break membrane and epoxy grout treatments seal directly over them. Hollow or severely sunken areas are repaired selectively."
    },
    {
      q: "Why does interior dampness keep coming back after repainting?",
      a: "Interior anti-damp paint only traps moisture temporarily until hydrostatic pressure blisters it off. Permanent repair requires sealing the external entry point—terrace crack, parapet joint, exterior wall fissure, or leaking pipe collar."
    },
    {
      q: "Can you stop active water dripping in basements and lift pits?",
      a: "Yes. Using high-pressure hydrophobic polyurethane (PU) injection grouting, we stop active weeping water inside the concrete joint within minutes, followed by penetrating crystalline waterproofing slurry."
    },
    {
      q: "How long before I can use my terrace or bathroom after waterproofing?",
      a: "Tile-free bathroom treatments usually cure for light use in 24–36 hours. Multi-coat terrace elastomeric membranes accept light foot traffic in 48 hours and undergo full ponding verification before handover."
    },
    {
      q: "Do you handle full housing societies and commercial buildings?",
      a: "Yes. We provide society committees and facility teams with documented leak maps, transparent per-sq-ft BOQs, staged billing milestones, daily photo logs, and long-term written warranties."
    },
    {
      q: "What is covered under the written leak-free warranty?",
      a: "Depending on the chosen system (5-year Acrylic, 7-year Reinforced PU, or 10-year Crystalline Pro), the warranty covers water seepage recurring through the treated surface due to membrane failure or application defects."
    }
  ];

  /* ------------------------------------------------------------------------
     4. UTILITIES & STATE
     ------------------------------------------------------------------------ */
  const state = {
    baIndex: 1,
    baSplit: 50,
    portfolioFilter: "All",
    currency: "INR",
    estType: "terrace",
    estArea: 1200,
    estTier: "pu",
    estAddons: new Set(["thermal"]),
    attachedEstimate: null,
    approvals: loadLocal("sw_approvals", DEFAULT_APPROVALS),
    qaList: loadLocal("sw_qa", DEFAULT_QA),
    inquiries: loadLocal("sw_inquiries", []),
    processIndex: 0
  };

  function loadLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota errors */
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  /* ------------------------------------------------------------------------
     5. HEADER & MOBILE MENU
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 18);
  }, { passive: true });

  mobileBtn.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* ------------------------------------------------------------------------
     6. BEFORE & AFTER TRANSFORMATION LAB
     ------------------------------------------------------------------------ */
  const baProjects = PROJECTS.filter((p) => p.hasBeforeAfter);
  const baTabsEl = document.getElementById("baTabs");
  const baStage = document.getElementById("baStage");
  const baBeforeImg = document.getElementById("baBeforeImg");
  const baAfterImg = document.getElementById("baAfterImg");
  const baBeforeLayer = document.getElementById("baBeforeLayer");
  const baHandleLine = document.getElementById("baHandleLine");
  const baHandleKnob = document.getElementById("baHandleKnob");
  const baHint = document.getElementById("baHint");
  const baLedger = document.getElementById("baLedger");
  const snapButtons = document.querySelectorAll(".snap-btn");

  function setBaSplit(percent) {
    const clamped = Math.max(4, Math.min(96, Math.round(percent)));
    state.baSplit = clamped;
    baBeforeLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    baHandleLine.style.left = `${clamped}%`;
    baHandleKnob.style.left = `${clamped}%`;
    baStage.setAttribute("aria-valuenow", String(clamped));
    baHint.textContent = `Drag divider or use ← / → arrow keys · Split: ${clamped}%`;
    snapButtons.forEach((btn) => {
      btn.classList.toggle("active", Math.abs(Number(btn.dataset.snap) - clamped) <= 2);
    });
  }

  function renderBaTabs() {
    baTabsEl.innerHTML = baProjects.map((p, idx) => `
      <button type="button" class="ba-tab ${idx === state.baIndex ? "active" : ""}" role="tab" aria-selected="${idx === state.baIndex}" data-ba-idx="${idx}">
        <span class="tab-idx">0${idx + 1}</span>
        ${escapeHTML(p.category)}
      </button>
    `).join("");

    baTabsEl.querySelectorAll(".ba-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.baIndex = Number(btn.dataset.baIdx);
        renderBaTabs();
        renderBaProject();
      });
    });
  }

  function renderBaProject() {
    const p = baProjects[state.baIndex];
    baBeforeImg.src = p.beforeImg;
    baBeforeImg.alt = `${p.title} seepage before StarlikWaterproof`;
    baAfterImg.src = p.afterImg;
    baAfterImg.alt = `${p.title} sealed after StarlikWaterproof`;

    baLedger.innerHTML = `
      <div>
        <div class="ledger-head">
          <div class="ledger-code">${escapeHTML(p.code)} · ${escapeHTML(p.category)} · ${escapeHTML(p.location)}</div>
          <h3 class="ledger-title">${escapeHTML(p.title)}</h3>
          <p class="ledger-summary">${escapeHTML(p.summary)}</p>
        </div>

        <dl class="ledger-specs" style="margin-top:18px;">
          <div class="ledger-spec">
            <dt>Treated Area</dt>
            <dd>${escapeHTML(p.area)}</dd>
          </div>
          <div class="ledger-spec">
            <dt>Turnaround</dt>
            <dd>${escapeHTML(p.duration)}</dd>
          </div>
          <div class="ledger-spec" style="grid-column:1 / -1;">
            <dt>Waterproofing System</dt>
            <dd style="font-weight:500; font-size:0.86rem; color:var(--ink-secondary);">${escapeHTML(p.structuralScope)}</dd>
          </div>
        </dl>

        <div class="ledger-uplift" style="margin-top:16px;">
          <span>Verified Test Result</span>
          <strong>${escapeHTML(p.uplift)}</strong>
        </div>

        <div style="margin-top:16px;">
          <div class="mono" style="font-size:0.68rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--ink-muted); margin-bottom:8px;">Applied Chemistry</div>
          <div class="material-chips">
            ${p.materials.map((m) => `<span class="material-chip">${escapeHTML(m)}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="ledger-actions">
        <button type="button" class="btn btn-dark btn-sm" data-open-modal="${p.id}">View Treatment Dossier</button>
        <button type="button" class="btn btn-outline btn-sm" data-request-similar="${p.id}">Fix Similar Leak</button>
      </div>
    `;

    baLedger.querySelector("[data-open-modal]").addEventListener("click", () => openProjectModal(p.id));
    baLedger.querySelector("[data-request-similar]").addEventListener("click", () => jumpToInquiryWithProject(p));
    setBaSplit(50);
  }

  let isDraggingBa = false;
  function updateSplitFromPointer(clientX) {
    const rect = baStage.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setBaSplit(pct);
  }

  baStage.addEventListener("pointerdown", (e) => {
    isDraggingBa = true;
    baStage.setPointerCapture(e.pointerId);
    updateSplitFromPointer(e.clientX);
  });

  baStage.addEventListener("pointermove", (e) => {
    if (!isDraggingBa) return;
    updateSplitFromPointer(e.clientX);
  });

  baStage.addEventListener("pointerup", () => { isDraggingBa = false; });
  baStage.addEventListener("pointercancel", () => { isDraggingBa = false; });

  baStage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setBaSplit(state.baSplit - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setBaSplit(state.baSplit + 5);
    }
  });

  snapButtons.forEach((btn) => {
    btn.addEventListener("click", () => setBaSplit(Number(btn.dataset.snap)));
  });

  /* ------------------------------------------------------------------------
     7. PORTFOLIO GRID & FILTERING
     ------------------------------------------------------------------------ */
  const categories = ["All", "Terrace & Roof", "Exterior Wall", "Basement", "Wet Area", "Joints & Cracks"];
  const portfolioFiltersEl = document.getElementById("portfolioFilters");
  const portfolioGridEl = document.getElementById("portfolioGrid");

  function renderPortfolioFilters() {
    portfolioFiltersEl.innerHTML = categories.map((cat) => {
      const count = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
      return `
        <button type="button" class="filter-btn ${state.portfolioFilter === cat ? "active" : ""}" data-filter="${cat}">
          ${cat} <span class="count">${count}</span>
        </button>
      `;
    }).join("");

    portfolioFiltersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.portfolioFilter = btn.dataset.filter;
        renderPortfolioFilters();
        renderPortfolioGrid();
      });
    });
  }

  function renderPortfolioGrid() {
    const filtered = state.portfolioFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.portfolioFilter);

    portfolioGridEl.innerHTML = filtered.map((p) => `
      <article class="project-card">
        <div class="project-media">
          <img src="${p.afterImg}" alt="${escapeHTML(p.title)} waterproofed by StarlikWaterproof" loading="lazy" />
          <span class="project-cat-badge">${escapeHTML(p.category)}</span>
          ${p.hasBeforeAfter ? `<span class="project-ba-badge">Before / After</span>` : ""}
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span>${escapeHTML(p.code)} · ${escapeHTML(p.location)}</span>
            <span>${escapeHTML(p.year)}</span>
          </div>
          <h3 class="project-title">${escapeHTML(p.title)}</h3>
          <p class="project-desc">${escapeHTML(p.summary)}</p>
          <div class="project-footer">
            <span class="project-stat">${escapeHTML(p.area)} · ${escapeHTML(p.duration)}</span>
            <button type="button" class="btn btn-outline btn-sm" data-open-modal="${p.id}">Dossier →</button>
          </div>
        </div>
      </article>
    `).join("");

    portfolioGridEl.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal));
    });
  }

  /* ------------------------------------------------------------------------
     8. CASE STUDY DOSSIER MODAL
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalHeroImg = document.getElementById("modalHeroImg");
  const modalBaToggle = document.getElementById("modalBaToggle");
  const modalContent = document.getElementById("modalContent");
  let activeModalProject = null;

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p) return;
    activeModalProject = p;

    modalHeroImg.src = p.afterImg;
    modalHeroImg.alt = `${p.title} photo`;

    if (p.hasBeforeAfter) {
      modalBaToggle.style.display = "inline-flex";
      modalBaToggle.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b.dataset.view === "after");
      });
    } else {
      modalBaToggle.style.display = "none";
    }

    modalContent.innerHTML = `
      <div>
        <div class="eyebrow" style="margin-bottom:8px;">${escapeHTML(p.code)} / ${escapeHTML(p.category)} Dossier</div>
        <h2 id="modalProjectTitle" style="font-size:clamp(1.65rem,3vw,2.25rem); margin-bottom:10px;">${escapeHTML(p.title)}</h2>
        <p style="color:var(--ink-secondary); line-height:1.65;">${escapeHTML(p.summary)}</p>
      </div>

      <div class="modal-grid">
        <div class="modal-spec-cell"><span>Structure</span><strong>${escapeHTML(p.location)}</strong></div>
        <div class="modal-spec-cell"><span>Treated Area</span><strong>${escapeHTML(p.area)}</strong></div>
        <div class="modal-spec-cell"><span>Duration</span><strong>${escapeHTML(p.duration)}</strong></div>
        <div class="modal-spec-cell"><span>Typical Cost</span><strong>${escapeHTML(p.budgetBand)}</strong></div>
      </div>

      <div>
        <h3 style="font-size:1.15rem; margin-bottom:10px;">Step-by-Step Application Log</h3>
        <div style="overflow-x:auto;">
          <table class="modal-phase-table">
            <thead>
              <tr><th>Stage</th><th>Duration</th><th>Quality Control Checkpoint</th></tr>
            </thead>
            <tbody>
              ${p.phases.map((row) => `
                <tr>
                  <td style="font-weight:600; white-space:nowrap;">${escapeHTML(row.phase)}</td>
                  <td class="mono" style="white-space:nowrap;">${escapeHTML(row.duration)}</td>
                  <td style="color:var(--ink-secondary);">${escapeHTML(row.highlight)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div class="mono" style="font-size:0.7rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--ink-muted); margin-bottom:8px;">Specified Chemical System</div>
        <div class="material-chips">
          ${p.materials.map((m) => `<span class="material-chip">${escapeHTML(m)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-quote">
        <p>“${escapeHTML(p.quote.text)}”</p>
        <span>${escapeHTML(p.quote.author)}</span>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; align-items:center;">
        <button type="button" class="btn btn-outline btn-sm" id="modalCloseFooterBtn">Close Dossier</button>
        <button type="button" class="btn btn-primary" id="modalRequestBtn">Book Audit for Similar Issue →</button>
      </div>
    `;

    modalContent.querySelector("#modalCloseFooterBtn").addEventListener("click", closeProjectModal);
    modalContent.querySelector("#modalRequestBtn").addEventListener("click", () => {
      closeProjectModal();
      jumpToInquiryWithProject(p);
    });

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  modalBaToggle.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeModalProject || !activeModalProject.hasBeforeAfter) return;
      const view = btn.dataset.view;
      modalHeroImg.src = view === "before" ? activeModalProject.beforeImg : activeModalProject.afterImg;
      modalBaToggle.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  modalCloseBtn.addEventListener("click", closeProjectModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeProjectModal();
  });

  function jumpToInquiryWithProject(project) {
    const typeSelect = document.getElementById("leadType");
    if (project.category === "Exterior Wall") typeSelect.value = "Exterior Wall Seepage";
    else if (project.category === "Basement") typeSelect.value = "Basement PU Grouting";
    else if (project.category === "Wet Area") typeSelect.value = "Bathroom Tile-Free Seal";
    else if (project.category === "Joints & Cracks") typeSelect.value = "Expansion Joints & Cracks";
    else typeSelect.value = "Terrace / Roof Waterproofing";

    document.getElementById("leadNotes").value = `Experiencing a leak issue similar to ${project.code} (${project.title} — ${project.area}).`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    showToast(`Pre-filled audit request with ${project.title}`);
  }

  /* ------------------------------------------------------------------------
     9. WATERPROOFING COST & WARRANTY ESTIMATOR
     ------------------------------------------------------------------------ */
  const estTypeGrid = document.getElementById("estTypeGrid");
  const estTierGrid = document.getElementById("estTierGrid");
  const estAddonGrid = document.getElementById("estAddonGrid");
  const estAreaSlider = document.getElementById("estAreaSlider");
  const estAreaReadout = document.getElementById("estAreaReadout");
  const estPriceRange = document.getElementById("estPriceRange");
  const estRateLine = document.getElementById("estRateLine");
  const estTimeline = document.getElementById("estTimeline");
  const estContingency = document.getElementById("estContingency");
  const estBreakdownLegend = document.getElementById("estBreakdownLegend");
  const currencyBtns = document.querySelectorAll(".currency-btn");

  function formatMoney(amount, currency) {
    if (currency === "INR") {
      if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
      if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
      return `₹${Math.round(amount).toLocaleString("en-IN")}`;
    }
    if (amount >= 10000) return `$${Math.round(amount).toLocaleString("en-US")}`;
    return `$${Math.round(amount).toLocaleString("en-US")}`;
  }

  function renderEstimatorControls() {
    estTypeGrid.innerHTML = EST_TYPES.map((t) => `
      <button type="button" class="est-option-card ${state.estType === t.id ? "active" : ""}" data-est-type="${t.id}">
        <strong>${escapeHTML(t.label)}</strong>
        <span>${escapeHTML(t.sub)}</span>
      </button>
    `).join("");

    estTierGrid.innerHTML = EST_TIERS.map((tier) => `
      <button type="button" class="est-option-card ${state.estTier === tier.id ? "active" : ""}" data-est-tier="${tier.id}">
        <strong>${escapeHTML(tier.label)}</strong>
        <span>${escapeHTML(tier.sub)}</span>
      </button>
    `).join("");

    estAddonGrid.innerHTML = EST_ADDONS.map((a) => `
      <button type="button" class="addon-chip ${state.estAddons.has(a.id) ? "active" : ""}" data-est-addon="${a.id}">
        <span>${state.estAddons.has(a.id) ? "✓" : "+"}</span>
        ${escapeHTML(a.label)}
      </button>
    `).join("");

    estTypeGrid.querySelectorAll("[data-est-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.estType = btn.dataset.estType;
        renderEstimatorControls();
        updateEstimatorOutput();
      });
    });

    estTierGrid.querySelectorAll("[data-est-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.estTier = btn.dataset.estTier;
        renderEstimatorControls();
        updateEstimatorOutput();
      });
    });

    estAddonGrid.querySelectorAll("[data-est-addon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.estAddon;
        if (state.estAddons.has(id)) state.estAddons.delete(id);
        else state.estAddons.add(id);
        renderEstimatorControls();
        updateEstimatorOutput();
      });
    });
  }

  function updateEstimatorOutput() {
    const type = EST_TYPES.find((t) => t.id === state.estType);
    const tier = EST_TIERS.find((t) => t.id === state.estTier);
    const area = state.estArea;
    const isINR = state.currency === "INR";

    const [baseLow, baseHigh] = isINR ? type.rateINR : type.rateUSD;
    const rateLow = Math.round(baseLow * tier.mult * 10) / 10;
    const rateHigh = Math.round(baseHigh * tier.mult * 10) / 10;

    let addonTotal = 0;
    let addonDays = 0;
    state.estAddons.forEach((id) => {
      const a = EST_ADDONS.find((item) => item.id === id);
      if (!a) return;
      addonTotal += isINR ? a.addINR : a.addUSD;
      addonDays += a.daysAdd;
    });

    const low = area * rateLow + addonTotal;
    const high = area * rateHigh + addonTotal;
    const mid = (low + high) / 2;

    const areaFactor = area > 4500 ? 4 : area > 2000 ? 2 : 0;
    const minDays = Math.max(2, Math.round(type.daysBase + areaFactor + addonDays));
    const maxDays = minDays + 2;

    estAreaReadout.textContent = `${area.toLocaleString()} sq ft`;
    estPriceRange.textContent = `${formatMoney(low, state.currency)} – ${formatMoney(high, state.currency)}`;
    estRateLine.textContent = isINR
      ? `Based on ₹${Math.round(rateLow)} – ₹${Math.round(rateHigh)} / sq ft · ${tier.label}`
      : `Based on $${rateLow.toFixed(1)} – $${rateHigh.toFixed(1)} / sq ft · ${tier.label}`;
    estTimeline.textContent = `${minDays} – ${maxDays} Days`;
    estContingency.textContent = tier.warranty;

    const splits = [
      { label: "Surface Prep (18%)", color: "#64748b", val: mid * 0.18 },
      { label: "Crack & Cove (24%)", color: "#146c7d", val: mid * 0.24 },
      { label: "Membrane Coats (42%)", color: "#1f8a70", val: mid * 0.42 },
      { label: "Testing & QC (16%)", color: "#6cc4d4", val: mid * 0.16 }
    ];

    estBreakdownLegend.innerHTML = splits.map((s) => `
      <div class="legend-item">
        <span class="legend-dot" style="background:${s.color};"></span>
        <span>${s.label}: <strong style="color:#fff;">${formatMoney(s.val, state.currency)}</strong></span>
      </div>
    `).join("");

    state._latestSummary = `${type.label} · ${area.toLocaleString()} sq ft · ${tier.label} · ${formatMoney(low, state.currency)}–${formatMoney(high, state.currency)} (${minDays}–${maxDays} days)`;
  }

  estAreaSlider.addEventListener("input", (e) => {
    state.estArea = Number(e.target.value);
    updateEstimatorOutput();
  });

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currency = btn.dataset.currency;
      currencyBtns.forEach((b) => b.classList.toggle("active", b === btn));
      updateEstimatorOutput();
    });
  });

  document.getElementById("attachEstimateBtn").addEventListener("click", () => {
    state.attachedEstimate = state._latestSummary;
    const chip = document.getElementById("attachedEstimateChip");
    document.getElementById("attachedEstimateText").textContent = `Estimate attached: ${state.attachedEstimate}`;
    chip.classList.add("visible");

    const typeMap = {
      terrace: "Terrace / Roof Waterproofing",
      exterior: "Exterior Wall Seepage",
      basement: "Basement PU Grouting",
      bathroom: "Bathroom Tile-Free Seal"
    };
    document.getElementById("leadType").value = typeMap[state.estType] || "Terrace / Roof Waterproofing";
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    showToast("Estimate attached to leak audit form");
  });

  document.getElementById("removeEstimateBtn").addEventListener("click", () => {
    state.attachedEstimate = null;
    document.getElementById("attachedEstimateChip").classList.remove("visible");
  });

  /* ------------------------------------------------------------------------
     10. CLIENT INSPECTION PORTAL (TABS, ZONE SIGN-OFF, ENGINEER Q&A)
     ------------------------------------------------------------------------ */
  const portalTabs = document.querySelectorAll(".portal-tab");
  const portalPanels = document.querySelectorAll(".portal-panel");

  portalTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.portal;
      portalTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      portalPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `portal-${target}`);
      });
    });
  });

  function renderApprovals() {
    const listEl = document.getElementById("approvalList");
    const approvedCount = state.approvals.filter((a) => a.status === "approved").length;
    document.getElementById("approvalCounter").textContent = `${approvedCount} / ${state.approvals.length} Approved`;

    listEl.innerHTML = state.approvals.map((item) => `
      <div class="approval-row">
        <div class="approval-info">
          <strong>${escapeHTML(item.name)}</strong>
          <span>${escapeHTML(item.spec)}</span>
        </div>
        <div class="approval-actions">
          <button type="button" class="approval-btn ${item.status === "approved" ? "is-approved" : ""}" data-appr-id="${item.id}" data-status="approved">Approve</button>
          <button type="button" class="approval-btn ${item.status === "revision" ? "is-revision" : ""}" data-appr-id="${item.id}" data-status="revision">Re-check</button>
        </div>
      </div>
    `).join("");

    listEl.querySelectorAll("[data-appr-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = state.approvals.find((a) => a.id === btn.dataset.apprId);
        if (!target) return;
        target.status = btn.dataset.status;
        saveLocal("sw_approvals", state.approvals);
        renderApprovals();
        showToast(`${target.name.split("(")[0].trim()} marked ${target.status}`);
      });
    });
  }

  function renderQaFeed() {
    const feed = document.getElementById("qaFeed");
    feed.innerHTML = state.qaList.map((item) => `
      <div class="qa-item">
        <div class="qa-item-meta">${escapeHTML(item.author)} · ${escapeHTML(item.time)}</div>
        <div class="qa-item-q">${escapeHTML(item.q)}</div>
        <div class="qa-item-a">${escapeHTML(item.a)}</div>
      </div>
    `).join("");
  }

  document.getElementById("qaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("qaName");
    const qInput = document.getElementById("qaQuestion");
    const q = qInput.value.trim();
    if (!q) return;

    state.qaList.unshift({
      author: nameInput.value.trim() || "Building Owner",
      time: "Just now",
      q,
      a: "Logged with the StarlikWaterproof technical desk. In live deployment, our waterproofing engineer responds here and sends a follow-up via WhatsApp or email within 24 hours."
    });
    saveLocal("sw_qa", state.qaList);
    nameInput.value = "";
    qInput.value = "";
    renderQaFeed();
    showToast("Question added to demo engineer Q&A");
  });

  /* ------------------------------------------------------------------------
     11. 5-STAGE WATERPROOFING METHOD
     ------------------------------------------------------------------------ */
  const processRail = document.getElementById("processRail");
  const stageDetailCard = document.getElementById("stageDetailCard");

  function renderProcess() {
    processRail.innerHTML = PROCESS_STAGES.map((s, idx) => `
      <button type="button" class="stage-btn ${idx === state.processIndex ? "active" : ""}" role="tab" aria-selected="${idx === state.processIndex}" data-stage-idx="${idx}">
        <span class="stage-num">STAGE ${s.num}</span>
        <span class="stage-name">${escapeHTML(s.name)}</span>
      </button>
    `).join("");

    const active = PROCESS_STAGES[state.processIndex];
    stageDetailCard.innerHTML = `
      <div>
        <h3>${escapeHTML(active.title)}</h3>
        <p>${escapeHTML(active.desc)}</p>
        <span class="stage-duration-chip">Typical Window: ${escapeHTML(active.duration)}</span>
      </div>
      <ul class="stage-deliverables">
        ${active.deliverables.map((d) => `<li>${escapeHTML(d)}</li>`).join("")}
      </ul>
    `;

    processRail.querySelectorAll(".stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.processIndex = Number(btn.dataset.stageIdx);
        renderProcess();
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  const faqList = document.getElementById("faqList");
  faqList.innerHTML = FAQS.map((f, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
        <span>${escapeHTML(f.q)}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer">${escapeHTML(f.a)}</div>
    </div>
  `).join("");

  faqList.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  /* ------------------------------------------------------------------------
     13. FREE LEAK AUDIT FORM & VALIDATION
     ------------------------------------------------------------------------ */
  const consultationForm = document.getElementById("consultationForm");
  const formSuccessBox = document.getElementById("formSuccessBox");
  const savedInquiriesNote = document.getElementById("savedInquiriesNote");

  function renderInquiriesNote() {
    if (!state.inquiries.length) {
      savedInquiriesNote.textContent = "No demo audit requests stored in this browser yet.";
      return;
    }
    const latest = state.inquiries[0];
    savedInquiriesNote.textContent = `Stored demo requests in browser: ${state.inquiries.length} · Latest ref: ${latest.ref} (${latest.type})`;
  }

  function setFieldError(inputId, hasError) {
    const field = document.getElementById(inputId).closest(".form-field");
    field.classList.toggle("has-error", hasError);
    return !hasError;
  }

  consultationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("leadName").value.trim();
    const phone = document.getElementById("leadPhone").value.trim();
    const email = document.getElementById("leadEmail").value.trim();
    const type = document.getElementById("leadType").value;
    const location = document.getElementById("leadLocation").value.trim();
    const timeline = document.getElementById("leadTimeline").value;
    const notes = document.getElementById("leadNotes").value.trim();

    const okName = setFieldError("leadName", name.length < 2);
    const okPhone = setFieldError("leadPhone", phone.replace(/\D/g, "").length < 7);
    const okEmail = setFieldError("leadEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));

    if (!okName || !okPhone || !okEmail) return;

    const ref = `SW-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    state.inquiries.unshift({
      ref,
      name,
      phone,
      email,
      type,
      location,
      timeline,
      notes,
      estimate: state.attachedEstimate,
      createdAt: new Date().toISOString()
    });
    saveLocal("sw_inquiries", state.inquiries.slice(0, 10));

    consultationForm.style.display = "none";
    formSuccessBox.classList.add("visible");
    document.getElementById("successMessageText").textContent =
      `Reference ${ref} logged for ${name} (${type}${state.attachedEstimate ? " with attached treatment estimate" : ""}). Connect this form to your CRM, email webhook, or WhatsApp link before launching ads.`;
    renderInquiriesNote();
    showToast(`Leak audit logged · Ref ${ref}`);
  });

  document.getElementById("sendAnotherBtn").addEventListener("click", () => {
    consultationForm.reset();
    consultationForm.style.display = "block";
    formSuccessBox.classList.remove("visible");
  });

  /* ------------------------------------------------------------------------
     14. SCROLL REVEAL & BOOTSTRAP
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Initial render
  renderBaTabs();
  renderBaProject();
  renderPortfolioFilters();
  renderPortfolioGrid();
  renderEstimatorControls();
  updateEstimatorOutput();
  renderApprovals();
  renderQaFeed();
  renderProcess();
  renderInquiriesNote();
})();
