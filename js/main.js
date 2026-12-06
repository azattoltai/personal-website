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
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(update);
    else update();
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
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast(t("ui.copied"));
      } catch (e) {
        showToast(t("ui.copyFail"));
      }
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
      addCaptions(btn.dataset.video);
      if (typeof dialog.showModal === "function") dialog.showModal();
      else { window.open(btn.dataset.video, "_blank", "noopener"); return; }
      dialogVideo.play().catch(() => { /* autoplay blocked: user presses play */ });
    });
  });
  /* Captions in all three languages; the current site language is shown by default (WCAG 1.2.2) */
  const CAPTION_LABELS = { kk: "Қазақша", ru: "Русский", en: "English" };
  function addCaptions(videoSrc) {
    dialogVideo.querySelectorAll("track").forEach((tr) => tr.remove());
    const base = videoSrc.replace("assets/video/", "assets/captions/").replace(/\.mp4$/, "");
    LANGS.forEach((lang) => {
      const track = document.createElement("track");
      track.kind = "captions";
      track.srclang = lang;
      track.label = CAPTION_LABELS[lang];
      track.src = `${base}.${lang}.vtt`;
      if (lang === currentLang) track.default = true;
      dialogVideo.appendChild(track);
    });
    showCaptionTrack();
  }
  // browsers may auto-enable another track later (e.g. one matching the system language): keep exactly one
  function showCaptionTrack() {
    Array.from(dialogVideo.textTracks).forEach((tt) => { tt.mode = tt.language === currentLang ? "showing" : "disabled"; });
  }
  dialogVideo.addEventListener("loadedmetadata", showCaptionTrack);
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
