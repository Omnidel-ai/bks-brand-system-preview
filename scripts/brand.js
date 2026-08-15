/* Brand archive widgets + hash navigation. Campaign lives in index.html. */
(function () {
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
  const nav = document.getElementById("nav-brand");
  const toggle = document.getElementById("menuToggle");

  function show(id) {
    const target = (id || "").replace("#", "") || "overview";
    const node = document.getElementById(target);
    const panel = node && node.hasAttribute("data-panel") ? node : (node && node.closest("[data-panel]"));
    if (!panel) return;
    panels.forEach((p) => p.classList.toggle("active", p.id === panel.id));
    document.querySelectorAll(".side-nav a").forEach((a) => {
      const on = a.getAttribute("href") === "#" + panel.id;
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (node && node !== panel) node.scrollIntoView({ block: "start" });
    if (nav) nav.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  window.addEventListener("hashchange", () => show(location.hash));
  show(location.hash || "#overview");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
})();
