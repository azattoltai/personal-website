/* From Jailau to Code — behaviour
   LanguageController: KK/RU/EN switching (FR-02, FR-03)
   SceneController:    background scene + active menu item while scrolling (FR-11, FR-12)
   NavController:      burger menu, back-to-top (FR-04, FR-12) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const LANGS = ["kk", "ru", "en"];
  const STORAGE_KEY = "lang";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- LanguageController ---------- */
  function readStoredLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: ignore */ }
  }

  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const stored = readStoredLang();
    if (LANGS.includes(stored)) return stored;
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.includes(browser) ? browser : "en";
  }

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    const t = (key) => (key in dict ? dict[key] : I18N.en[key]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        const value = t(key);
        if (attr && value !== undefined) el.setAttribute(attr, value);
      });
    });

    document.documentElement.lang = lang;
    document.title = t("meta.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));

    document.querySelectorAll(".lang button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    storeLang(lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  applyLang(detectLang());

  /* ---------- Stars for the night scene (generated, deterministic) ---------- */
  const starGroup = document.querySelector(".stars");
  if (starGroup) {
    let seed = 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 140; i++) {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", (rnd() * 1600).toFixed(0));
      c.setAttribute("cy", (rnd() * 620).toFixed(0));
      c.setAttribute("r", (0.8 + rnd() * 2.2).toFixed(1));
      starGroup.appendChild(c);
    }
  }

  /* ---------- SceneController ---------- */
  const scenes = document.querySelectorAll(".scene");
  const sections = document.querySelectorAll("main .section");
  const navLinks = document.querySelectorAll(".nav a");

  function setScene(section) {
    const name = section.dataset.scene;
    document.body.dataset.scene = name;
    scenes.forEach((s) => s.classList.toggle("is-active", s.dataset.for === name));
    navLinks.forEach((a) => {
      if (a.getAttribute("href") === "#" + section.id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    // a section becomes active when it crosses the middle of the screen
    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setScene(e.target); });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    sections.forEach((s) => sceneObserver.observe(s));

    // panels fade in once
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".panel").forEach((p) => {
      if (reducedMotion) p.classList.add("is-in"); else revealObserver.observe(p);
    });
  } else {
    document.querySelectorAll(".panel").forEach((p) => p.classList.add("is-in"));
  }

  /* ---------- NavController ---------- */
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");

  function closeMenu() {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { closeMenu(); burger.focus(); }
  });

  const toTop = document.querySelector(".to-top");
  const onScroll = () => toTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
