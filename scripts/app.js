/* BKS Master Brand System portal — vanilla JS, works offline via file:// */
(function () {
  const CAMPAIGN_IDS = ["campaign", "farming", "vision", "participate", "support", "ai-layer"];
  const I18N = window.BKS_I18N || { en: {}, bn: {} };

  const DIGITAL = [
    ["#163A26", "field green", "Brand primary / footer"],
    ["#1F5237", "field green soft", "Hover / map stroke"],
    ["#E5EFE1", "field green tint", "Notes / selected"],
    ["#C98A1F", "paddy gold", "Primary action"],
    ["#E7B64F", "paddy gold soft", "Action hover / kicker on photo"],
    ["#FBEECB", "paddy gold tint", "Indicated badge"],
    ["#A6461F", "soil terracotta", "Accent / error pending"],
    ["#F6F1E4", "page", "Canvas"],
    ["#FFFDF7", "surface", "Cards"],
    ["#201A10", "ink", "Body text"]
  ];
  const LOGO = [
    ["#0E5306", "logo green text", "Devanagari on seal — logo only"],
    ["#196F0A", "logo laurel", "Leaves — logo only"],
    ["#00168B", "annadata blue", "Bottom arc — logo only"],
    ["#D6EBA9", "inner field", "Disc behind farmer"],
    ["#FBF4C0", "ring cream", "Outer ring"]
  ];

  function swatches(el, rows) {
    if (!el) return;
    el.innerHTML = rows.map(([hex, name, role]) => `
      <figure class="swatch">
        <div class="chip" style="background:${hex}"></div>
        <figcaption><strong>${name}</strong><br><code>${hex}</code><br>${role}</figcaption>
      </figure>`).join("");
  }
  swatches(document.getElementById("digital-swatches"), DIGITAL);
  swatches(document.getElementById("logo-swatches"), LOGO);

  const COMPONENTS = [
    "Header", "Navigation", "Language selector", "Hero", "Section heading", "CTA", "Button", "Card",
    "Leadership card", "Profile card", "Presence card", "District card", "Block card", "Media card",
    "Gallery", "Quote", "Stat block (frozen)", "Timeline", "Breadcrumb", "Footer", "Social links (handles unverified)",
    "Image frame", "Announcement", "Badge", "Modal", "Form", "Table", "Empty state",
    "Mode switcher", "Campaign hero", "Hero media slot", "Language switch", "Journey steps", "How-it-works flow", "Sourced knowledge tile", "Participation path", "Case study", "Proposed-stat"
  ];
  const cg = document.getElementById("component-grid");
  if (cg) {
    cg.innerHTML = COMPONENTS.map((n) => `<article class="tile"><h3>${n}</h3><p>Anatomy and rules in <code>data/components.json</code>.</p></article>`).join("");
  }

  const STATES = [
    { name: "National", layer: "Core identity", status: "CORE", badge: "verified" },
    { name: "West Bengal", layer: "bn / en / hi · campaign geography 2026", status: "ACTIVE", badge: "active" },
    { name: "Odisha", layer: "en / hi / or · companion site", status: "ACTIVE", badge: "active" },
    { name: "Karnataka", layer: "No chapter site found", status: "EMPTY", badge: "upcoming" },
    { name: "Maharashtra", layer: "No chapter site found", status: "EMPTY", badge: "upcoming" }
  ];
  const sc = document.getElementById("state-compare");
  if (sc) {
    sc.innerHTML = STATES.map((s) => `
      <article class="state-card">
        <header>
          <img src="assets/logos/bks-logo-96.png" alt="" loading="lazy">
          <div>
            <h3>${s.name}</h3>
            <span class="badge ${s.badge}">${s.status}</span>
          </div>
        </header>
        <p>${s.layer}</p>
        <p>Same seal · same digital tokens · same cards.</p>
      </article>`).join("");
  }

  const CHECKS = [
    ["Logo", "Canonical seal used, not redrawn, not replaced by KarmYog/OmniDEL."],
    ["Colours", "UI uses field green / paddy gold / cream. Logo blue not used as a button fill. No festival palette."],
    ["Typography", "Display + text roles. Language fallback present for the chapter language."],
    ["Spacing", "48px taps, 8/16 radius language, wrap container — no page-specific hacks."],
    ["Components", "Header / card / gold CTA / green footer recognisably BKS."],
    ["Leadership", "Name + verified designation only. No invented titles."],
    ["State", "Chapter named as BKS + state. Not a separate brand."],
    ["Language", "Content layer only. Layout unchanged."],
    ["Photography", "Real people. No AI faces. Captions verified."],
    ["Social format", "Approved ratio, seal in corner, ink on gold if gold is used."],
    ["Campaign honesty", "₹1 lakh / 5,000 farmers labelled PROPOSED. Not a funded programme."],
    ["IFS sources", "Farming claims carry source IDs. Study-site numbers not presented as BKS results."]
  ];
  const audit = document.getElementById("audit-list");
  const summary = document.getElementById("audit-summary");
  function score() {
    if (!audit || !summary) return;
    const boxes = [...audit.querySelectorAll("input[type=checkbox]")];
    const on = boxes.filter((b) => b.checked).length;
    const fail = boxes.length - on;
    summary.textContent = fail === 0
      ? "All checks on. This artifact may proceed — still subject to human approval."
      : `${on} compliant · ${fail} off-brand. OmniSocial should FAIL generation until remaining checks pass.`;
  }
  if (audit) {
    audit.innerHTML = CHECKS.map((c, i) => `
      <div class="audit-item">
        <input id="a${i}" type="checkbox" checked>
        <label for="a${i}">${c[0]}<small>${c[1]}</small></label>
        <span class="badge pass" data-flag>On brand</span>
      </div>`).join("");
    audit.addEventListener("change", (e) => {
      const item = e.target.closest(".audit-item");
      if (!item) return;
      const flag = item.querySelector("[data-flag]");
      flag.textContent = e.target.checked ? "On brand" : "Off brand";
      flag.className = "badge " + (e.target.checked ? "pass" : "fail");
      score();
    });
    score();
  }

  const panels = [...document.querySelectorAll("[data-panel]")];
  const navBrand = document.getElementById("nav-brand");
  const navCampaign = document.getElementById("nav-campaign");
  const toggle = document.getElementById("menuToggle");
  const modeBtns = [...document.querySelectorAll("[data-mode]")];
  const versionLine = document.getElementById("header-version");

  function setMode(mode) {
    const campaign = mode === "campaign";
    document.body.dataset.mode = mode;
    if (navBrand) navBrand.hidden = campaign;
    if (navCampaign) navCampaign.hidden = !campaign;
    modeBtns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.mode === mode)));
    if (versionLine) {
      versionLine.textContent = campaign
        ? "Krishak Samaj · v1.1.0 · DRAFT"
        : "Master Brand System · v1.1.0";
    }
  }

  function lookup(lang, key) {
    const parts = key.split(".");
    let cur = I18N[lang];
    for (const part of parts) {
      if (cur == null) return null;
      cur = cur[part];
    }
    return typeof cur === "string" ? cur : null;
  }

  function applyLang(lang) {
    const next = lang === "bn" ? "bn" : "en";
    document.documentElement.lang = next === "bn" ? "bn" : "en";
    document.documentElement.dataset.lang = next;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = lookup(next, el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === next));
    });
    try { localStorage.setItem("bks-lang", next); } catch (_) { /* file:// or blocked */ }
  }

  function bindHeroSlot() {
    const hero = document.querySelector(".hero-campaign");
    const img = document.querySelector("[data-hero-slot]");
    if (!hero || !img) return;
    const src = img.getAttribute("src") || img.dataset.src;
    if (src) {
      img.src = src;
      img.removeAttribute("aria-hidden");
      hero.classList.add("has-photo");
    } else {
      img.removeAttribute("src");
      hero.classList.remove("has-photo");
    }
  }

  function show(id) {
    const target = id.replace("#", "") || "overview";
    const node = document.getElementById(target);
    if (node && !node.hasAttribute("data-panel")) {
      const parent = node.closest("[data-panel]");
      if (parent) {
        setMode(CAMPAIGN_IDS.includes(parent.id) ? "campaign" : "brand");
        panels.forEach((p) => p.classList.toggle("active", p.id === parent.id));
        node.scrollIntoView({ block: "start" });
        if (toggle) toggle.setAttribute("aria-expanded", "false");
        if (navBrand) navBrand.classList.remove("open");
        if (navCampaign) navCampaign.classList.remove("open");
        return;
      }
    }
    const campaign = CAMPAIGN_IDS.includes(target);
    setMode(campaign ? "campaign" : "brand");
    panels.forEach((p) => p.classList.toggle("active", p.id === target));
    const links = [...document.querySelectorAll(".side-nav a")];
    links.forEach((a) => {
      const on = a.getAttribute("href") === "#" + target;
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ block: "start" });
    const openNav = campaign ? navCampaign : navBrand;
    if (openNav) openNav.classList.remove("open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", campaign ? "nav-campaign" : "nav-brand");
    }
  }

  window.addEventListener("hashchange", () => show(location.hash));
  show(location.hash || "#overview");

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      location.hash = mode === "campaign" ? "#campaign" : "#overview";
    });
  });

  if (toggle) {
    toggle.addEventListener("click", () => {
      const campaign = document.body.dataset.mode === "campaign";
      const nav = campaign ? navCampaign : navBrand;
      if (!nav) return;
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  bindHeroSlot();

  const langBtns = [...document.querySelectorAll("[data-lang]")];
  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  const params = new URLSearchParams(location.search);
  let startLang = "en";
  try { startLang = localStorage.getItem("bks-lang") || "en"; } catch (_) { /* ignore */ }
  if (params.get("lang") === "bn" || params.get("lang") === "en") startLang = params.get("lang");
  applyLang(startLang);
})();
