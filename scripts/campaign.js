/* Krishak Samaj campaign document — hash nav, language, hero slot. Offline via file:// */
(function () {
  const I18N = window.BKS_I18N || { en: {}, bn: {} };
  const panels = [...document.querySelectorAll("[data-panel]")];
  const nav = document.getElementById("nav-campaign");
  const toggle = document.getElementById("menuToggle");
  const main = document.getElementById("main");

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
    document.documentElement.lang = next;
    document.documentElement.dataset.lang = next;
    if (main) main.lang = next;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = lookup(next, el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    document.querySelectorAll("button[data-lang]").forEach((btn) => {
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
      hero.classList.add("has-photo");
    } else {
      img.removeAttribute("src");
      hero.classList.remove("has-photo");
    }
  }

  function show(id) {
    const target = (id || "").replace("#", "") || "campaign";
    const node = document.getElementById(target);
    const panel = node && node.hasAttribute("data-panel") ? node : (node && node.closest("[data-panel]"));
    if (!panel) return;
    panels.forEach((p) => p.classList.toggle("active", p.id === panel.id));
    document.querySelectorAll(".side-nav a[href^='#']").forEach((a) => {
      const on = a.getAttribute("href") === "#" + panel.id || a.getAttribute("href") === "#" + target;
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (node && !node.hasAttribute("data-panel")) node.scrollIntoView({ block: "start" });
    if (nav) nav.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  window.addEventListener("hashchange", () => show(location.hash));
  show(location.hash || "#campaign");
  bindHeroSlot();

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("button[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  const params = new URLSearchParams(location.search);
  let startLang = "en";
  try { startLang = localStorage.getItem("bks-lang") || "en"; } catch (_) { /* ignore */ }
  if (params.get("lang") === "bn" || params.get("lang") === "en") startLang = params.get("lang");
  applyLang(startLang);
})();
