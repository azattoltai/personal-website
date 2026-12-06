/* Personal site — behaviour (iteration 2, minimal design)
   LanguageController  KK/RU/EN switching, remembered (FR-02, FR-03)
   ThemeController     light / dark theme, remembered (FR-11)
   NavController       burger menu, active section, progress bar, back to top (FR-04, FR-12)
   Extras              copy e-mail with toast, video dialog, reveal on scroll */
(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  const LANGS = ["kk", "ru", "en"];
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reducedMotion = () => motionQuery.matches;
  let currentLang = "en";

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  /* Smooth visual change with the View Transitions API when available */
  function withTransition(update) {
    if (document.startViewTransition && !reducedMotion()) {
      // a quick second click skips the running transition: that rejection is expected, not an error
      document.startViewTransition(update).ready.catch(() => {});
    } else update();
  }

  const t = (key) => {
    const dict = I18N[currentLang] || I18N.en;
    return key in dict ? dict[key] : I18N.en[key];
  };

  /* ---------- LanguageController ---------- */
  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const stored = store.get("lang");
    if (LANGS.includes(stored)) return stored;
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.includes(browser) ? browser : "en";
  }

  function applyLang(lang) {
    currentLang = LANGS.includes(lang) ? lang : "en";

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

    root.lang = currentLang;
    document.title = t("meta.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang)));

    store.set("lang", currentLang);
    const url = new URL(location.href);
    url.searchParams.set("lang", currentLang);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.addEventListener("click", () => withTransition(() => applyLang(btn.dataset.lang)));
  });
  applyLang(detectLang());

  /* ---------- ThemeController ---------- */
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : darkQuery.matches;
  document.querySelector(".theme-toggle").addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    withTransition(() => { root.dataset.theme = next; syncThemeColor(); });
    store.set("theme", next);
  });
  /* keep the browser UI colour in line with a manually chosen theme */
  function syncThemeColor() {
    const color = isDark() ? "#0c1411" : "#f7f7f2";
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", color));
  }
  if (root.dataset.theme) syncThemeColor();

  /* ---------- NavController ---------- */
  const header = document.querySelector(".site-header");
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  const navLinks = nav.querySelectorAll("a");
  const progress = document.querySelector(".progress span");
  const toTop = document.querySelector(".to-top");

  function closeMenu() { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  navLinks.forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { closeMenu(); burger.focus(); }
  });

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
      header.classList.toggle("is-scrolled", scrollY > 8);
      toTop.classList.toggle("is-visible", scrollY > innerHeight * 0.8);
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    // active menu item: the section crossing the middle of the screen
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => activeObserver.observe(s));

    // reveal blocks once
    const revealTargets = document.querySelectorAll(".section .wrap > *");
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    revealTargets.forEach((el) => { el.classList.add("reveal"); if (reducedMotion()) el.classList.add("is-in"); else revealObserver.observe(el); });
  }

  /* ---------- Copy e-mail + toast ---------- */
  const toast = document.querySelector(".toast");
  let toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }
  /* Copy without depending on one API:
     1) hidden <textarea> + execCommand("copy") runs synchronously inside the click,
        so Safari / Firefox / in-app browsers still see the user gesture;
     2) if that fails, the async Clipboard API (needs HTTPS and permission). */
  function copyWithTextarea(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px;"; // 16px: no zoom on iOS
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }
  async function copyText(text) {
    if (copyWithTextarea(text)) return true;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* fall through */ }
    return false;
  }
  // last resort: highlight the address so the visitor can copy it by hand
  function selectEmailText() {
    const el = document.querySelector(".contact .email");
    if (!el || !window.getSelection) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      const ok = await copyText(text);
      btn.focus();
      if (ok) { showToast(t("ui.copied")); return; }
      selectEmailText();
      showToast(t("ui.copyFail"));
    });
  });

  /* ---------- Video dialog ---------- */
  const dialog = document.querySelector(".video-dialog");
  const dialogVideo = dialog.querySelector("video");
  const dialogTitle = dialog.querySelector("#video-dialog-title");
  let lastTrigger = null;

  document.querySelectorAll(".thumb[data-video]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      dialogTitle.textContent = btn.getAttribute("aria-label");
      dialogVideo.src = btn.dataset.video;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else { window.open(btn.dataset.video, "_blank", "noopener"); return; }
      dialogVideo.play().catch(() => { /* autoplay blocked: user presses play */ });
    });
  });
  function closeDialog() { if (dialog.open) dialog.close(); }
  dialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeDialog(); });
  dialog.addEventListener("close", () => {
    dialogVideo.pause();
    dialogVideo.removeAttribute("src");
    dialogVideo.load();
    if (lastTrigger) lastTrigger.focus();
  });
})();
