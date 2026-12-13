(function () { 
  "use strict";
  var D = window.APP_DATA;
  if (!D || !D.ui || !D.occasions || !D.rashis) {
    if (window.console) console.error("[app.js] window.APP_DATA is missing. Load translations.js before app.js.");
    return;
  }
   var LANGS = ["en", "hi", "ne"];
  var LOCALES = { en: "en-IN", hi: "hi-IN", ne: "ne-NP" };
  var THEMES = ["midnight", "daylight", "warm", "festive"];
  var THEME_META = { midnight: "#0b1026", daylight: "#fffaf3", warm: "#fff1dc", festive: "#4a0d2e" };
  var TABS = ["card", "rashi", "daily"];
  var CARD_STYLES = ["royal", "editorial", "pastel", "midnight", "vibrant"];
  var OCCASIONS = D.occasionKeys || ["Choose an Occasion","1.new_year", "2.birthday", "3.anniversary", "4.best_friend_day", "5.diwali", "6.chhath", "7.bhai_dooj", "8.raksha_bandhan", "9.holi", "10.navratri", "11.janmashtami", "12.ganesh_chaturthi", "13.makar_sankranti"];
  var TONES = D.toneKeys || ["heartfelt", "joyful", "blessed", "poetic"];
  var RASHI_KEYS = Object.keys(D.rashis);
  var KEYS = { lang: "wm_lang", theme: "wm_theme", style: "wm_card_style", frame: "wm_photo_frame", textStyle: "wm_photo_text_style", textPos: "wm_photo_text_pos", ornaments: "wm_photo_ornaments" };
  var FRAMES = ["gold", "festive", "polaroid", "minimal"];
  var TEXT_STYLES = ["serif", "modern", "badge"];
  var TEXT_POSITIONS = ["bottom", "top", "center"];
  var OCC_EMOJI = {
    new_year: "🎆", birthday: "🎂", anniversary: "💞", best_friend_day: "🤝",
    diwali: "🪔", chhath: "🌅", bhai_dooj: "🌸", raksha_bandhan: "🎗️",
    holi: "🎨", navratri: "🪷", janmashtami: "🦚", ganesh_chaturthi: "🐘", makar_sankranti: "🪁"
  };
  var SANS = '"Noto Sans Devanagari","Nirmala UI","Mangal","Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
  var SERIF = '"Noto Serif Devanagari","Nirmala UI","Mangal",Georgia,"Times New Roman",serif';
  var PALETTES = {
    royal:     { bg: ["#3a0d1c", "#6b1d2e"], text: "#fbe9b7", accent: "#e6b84a", font: SERIF },
    editorial: { bg: ["#f6f1e7", "#efe7d6"], text: "#1c1c1c", accent: "#b3261e", font: SERIF },
    pastel:    { bg: ["#fde2e4", "#dfe7fd"], text: "#4a4458", accent: "#b392ac", font: SANS },
    midnight:  { bg: ["#0b1026", "#1b2a5c"], text: "#eef2ff", accent: "#8ea2ff", font: SANS },
    vibrant:   { bg: ["#ff2e63", "#ff8a3d"], text: "#ffffff", accent: "#fff3b0", font: SANS }
  };
  function $(sel, root) { try { return (root || document).querySelector(sel); } catch (e) { return null; } }
  function $$(sel, root) { try { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); } catch (e) { return []; } }
  function byId(id) { return document.getElementById(id); }
  function on(n, ev, fn, opts) { if (n && n.addEventListener) n.addEventListener(ev, fn, opts || false); }
  function inList(v, list) { return list.indexOf(v) !== -1; }
  function rand(n) { return Math.floor(Math.random() * n); }
  function raf(fn) { return (window.requestAnimationFrame || function (f) { return setTimeout(f, 16); })(fn); }
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  function slug(s) { return String(s || "").trim().replace(/[^\wऀ-ॿ]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "wish"; }
  function reducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }
  function show(n) { if (n) n.removeAttribute("hidden"); }
  function hide(n) { if (n) n.setAttribute("hidden", ""); }
  function isHidden(n) { return !n || n.hasAttribute("hidden"); }
  function setText(n, v) { if (n) n.textContent = v == null ? "" : String(v); }
  function toggleClass(n, cls, on_) { if (n && n.classList) n.classList.toggle(cls, !!on_); }
  function scrollToEl(n) {
    if (!n) return;
    try { n.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }); }
    catch (e) { try { n.scrollIntoView(); } catch (e2) { /* noop */ } }
  }
  var state = {
    lang: "en",
    theme: "midnight",
    style: "royal",
    tab: "card",
    occasion: "new_year",
    tone: "heartfelt",
    wishIdx: 0,
    blessIdx: 0,
    rashi: "",          // active rashi key
    detected: "",       // detected from name
    manualRashi: false,
    generated: false,
    photo: null,
    photoUrl: null,
    frame: "gold",
    textStyle: "serif",
    textPos: "bottom",
    ornaments: true
  };
  var E = {};
  var lastFocus = null;
  function tx(key) {
    var l = D.ui[state.lang];
    if (l && l[key] != null) return l[key];
    if (D.ui.en && D.ui.en[key] != null) return D.ui.en[key];
    return null;
  }
  function t(key) { var v = tx(key); return v != null ? v : key; }
  function readName() { return E.name ? E.name.value.trim().slice(0, 60) : ""; }
  function i18nVars() { return { name: readName() || t("friend_fallback"), year: String(new Date().getFullYear()) }; }
  function setNodeText(n, v) {
    if (!n) return;
    var tag = n.tagName;
    if (tag === "INPUT") {
      var type = (n.getAttribute("type") || "").toLowerCase();
      if (type === "button" || type === "submit" || type === "reset") n.value = v;
      else n.setAttribute("placeholder", v);
      return;
    }
    if (tag === "TEXTAREA") { n.setAttribute("placeholder", v); return; }
    var hasEl = false, i, tn = null;
    for (i = 0; i < n.childNodes.length; i++) {
      if (n.childNodes[i].nodeType === 1) hasEl = true;
      else if (!tn && n.childNodes[i].nodeType === 3 && n.childNodes[i].nodeValue.trim()) tn = n.childNodes[i];
    }
    if (!hasEl) { if (n.textContent !== v) n.textContent = v; return; }
    if (tn) tn.nodeValue = v; else n.appendChild(document.createTextNode(v));
  }
  function applyStaticI18n() {
    var vars = i18nVars();
    $$("[data-i18n]").forEach(function (n) {
      var v = tx(n.getAttribute("data-i18n"));
      if (v != null) setNodeText(n, fmt(v, vars));
    });
    $$("[data-i18n-placeholder]").forEach(function (n) {
      var v = tx(n.getAttribute("data-i18n-placeholder"));
      if (v != null) n.setAttribute("placeholder", v);
    });
    $$("[data-i18n-aria-label]").forEach(function (n) {
      var v = tx(n.getAttribute("data-i18n-aria-label"));
      if (v != null) n.setAttribute("aria-label", v);
    });
    $$("[data-i18n-alt]").forEach(function (n) {
      var v = tx(n.getAttribute("data-i18n-alt"));
      if (v != null) n.setAttribute("alt", v);
    });
    $$("[data-i18n-title]").forEach(function (n) {
      var v = tx(n.getAttribute("data-i18n-title"));
      if (v != null) n.setAttribute("title", v);
    });
    document.documentElement.setAttribute("lang", state.lang);
    var title = tx("app_title");
    if (title) document.title = title;
  }
  var statusTimer = null;
  function setStatus(msg, isError) {
    var s = E.status;
    if (!s) return;
    s.textContent = msg || "";
    if (!s.getAttribute("role")) s.setAttribute("role", "status");
    if (!s.getAttribute("aria-live")) s.setAttribute("aria-live", "polite");
    toggleClass(s, "is-error", !!isError);
    clearTimeout(statusTimer);
    if (msg) statusTimer = setTimeout(function () { s.textContent = ""; toggleClass(s, "is-error", false); }, 4000);
  }
  function optionKey(optEl, prefix, list) {
    if (!optEl) return "";
    var v = String(optEl.value || "").trim().toLowerCase();
    if (inList(v, list)) return v;
    var i18n = optEl.getAttribute("data-i18n") || "";
    if (i18n.indexOf(prefix) === 0) {
      var k = i18n.slice(prefix.length);
      if (inList(k, list)) return k;
    }
    return "";
  }
  function selectKey(sel, prefix, list) {
    if (!sel || !sel.options || sel.selectedIndex < 0) return "";
    return optionKey(sel.options[sel.selectedIndex], prefix, list);
  }
  function setSelectKey(sel, prefix, list, key) {
    if (!sel || !sel.options) return;
    for (var i = 0; i < sel.options.length; i++) {
      if (optionKey(sel.options[i], prefix, list) === key) { sel.selectedIndex = i; return; }
    }
  }
  function setSelectAuto(sel) {
    if (!sel || !sel.options) return;
    for (var i = 0; i < sel.options.length; i++) {
      var o = sel.options[i];
      if (!o.value || o.getAttribute("data-i18n") === "rashi_auto") { sel.selectedIndex = i; return; }
    }
    sel.selectedIndex = 0;
  }
  function rashiName(key) { return key ? t("rashi_" + key) : ""; }
  var heroTimer = null;
  function heroKeys() {
    var occ = inList(state.occasion, OCCASIONS) ? state.occasion : "new_year";
    return { title: "hero_title_" + occ, sub: "hero_subtitle_" + occ };
  }
  function applyHero(animate) {
    var h = E.heroTitle, s = E.heroSub;
    if (!h && !s) return;
    [h, s].forEach(function (n) { if (n && n.hasAttribute("data-i18n")) n.removeAttribute("data-i18n"); });
    function write() {
      var k = heroKeys();
      if (h) h.textContent = tx(k.title) || tx("hero_title_new_year") || "";
      if (s) s.textContent = tx(k.sub) || tx("hero_subtitle_new_year") || "";
    }
    clearTimeout(heroTimer);
    if (animate && !reducedMotion()) {
      toggleClass(h, "is-swapping", true);
      toggleClass(s, "is-swapping", true);
      heroTimer = setTimeout(function () {
        write();
        toggleClass(h, "is-swapping", false);
        toggleClass(s, "is-swapping", false);
      }, 220);
    } else {
      write();
      toggleClass(h, "is-swapping", false);
      toggleClass(s, "is-swapping", false);
    }
  }
  function readYear() {
    var v = E.year ? String(E.year.value).trim() : "";
    if (/^\d{4}$/.test(v)) return v;
    var now = new Date();
    var y = now.getFullYear();
    if (state.occasion === "new_year" && now.getMonth() === 11) y += 1;
    return String(y);
  }
  function bucket(lang, occ, tone) {
    var o = (D.occasions[lang] || {})[occ] || (D.occasions.en || {})[occ];
    if (!o) return null;
    return o[tone] || o.heartfelt || null;
  }
  function pickIndexes() {
    var b = bucket(state.lang, state.occasion, state.tone);
    if (!b) return;
    state.wishIdx = (b.wishes || []).length ? rand(b.wishes.length) : 0;
    state.blessIdx = (b.blessings || []).length ? rand(b.blessings.length) : 0;
  }
  function getParts() {
    var b = bucket(state.lang, state.occasion, state.tone);
    if (!b || !(b.wishes || []).length) return null;
    var vars = { name: readName() || t("friend_fallback"), year: readYear() };
    var bl = b.blessings || [];
    return {
      emoji: OCC_EMOJI[state.occasion] || "✨",
      title: t("occasion_" + state.occasion),
      name: readName(),
      wish: fmt(b.wishes[state.wishIdx % b.wishes.length], vars),
      blessing: bl.length ? fmt(bl[state.blessIdx % bl.length], vars) : "",
      from: t("wish_from_text")
    };
  }
  function applyCardStyle() {
    var c = E.card;
    if (!c) return;
    c.setAttribute("data-card-style", state.style);
    CARD_STYLES.forEach(function (s) { c.classList.remove("style-" + s, "card-style-" + s); });
    c.classList.add("style-" + state.style, "card-style-" + state.style);
  }
  function renderCard() {
    applyCardStyle();
    var p = getParts();
    if (!p) return;
    setText(E.wishOccasion, p.emoji + " " + p.title);
    setText(E.wishName, p.name);
    setText(E.wishMessage, p.wish);
    setText(E.wishBlessing, p.blessing);
    setText(E.wishFrom, p.from);
    if (p.name) show(E.wishName); else hide(E.wishName);
    if (p.blessing) show(E.wishBlessing); else hide(E.wishBlessing);
    drawPhoto();
  }
  function fullWishText() {
    var p = getParts();
    return p ? [p.wish, p.blessing].filter(Boolean).join("\n\n") : "";
  }
  function showTab(name, opts) {
    if (!inList(name, TABS)) name = "card";
    state.tab = name;
    $$("[data-tab]").forEach(function (b) {
      var active = b.getAttribute("data-tab") === name;
      toggleClass(b, "is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
    $$("[data-panel]").forEach(function (p) {
      var active = p.getAttribute("data-panel") === name;
      toggleClass(p, "is-active", active);
      if (active) show(p); else hide(p);
    });
    $$("[data-nav-tab]").forEach(function (a) {
      var active = a.getAttribute("data-nav-tab") === name && !isHidden(E.result);
      toggleClass(a, "is-active", active);
      if (active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (name === "card") drawPhoto();
    if (opts && opts.focus) {
      var tb = byId("tab-" + name);
      if (tb && tb.focus) { try { tb.focus({ preventScroll: true }); } catch (e) { tb.focus(); } }
    }
  }
  function revealResult(tab, doScroll) {
    show(E.result);
    showTab(tab || state.tab || "card");
    if (doScroll) {
      var target = E.resultHeading || E.result;
      raf(function () { scrollToEl(E.result || target); });
    }
  }
  function setNameInvalid(invalid) {
    if (E.name) {
      toggleClass(E.name, "is-invalid", invalid);
      E.name.setAttribute("aria-invalid", invalid ? "true" : "false");
      if (E.nameError && E.nameError.id) E.name.setAttribute("aria-describedby", E.nameError.id);
    }
    if (E.nameError) { if (invalid) show(E.nameError); else hide(E.nameError); }
  }
  function readControls() {
    var o = selectKey(E.occasion, "occasion_", OCCASIONS);
    if (o) state.occasion = o;
    var tn = selectKey(E.tone, "tone_", TONES);
    if (tn) state.tone = tn;
  }
  function generate(opts) {
    opts = opts || {};
    readControls();
    if (!readName()) {
      setNameInvalid(true);
      scrollToEl(E.generator);
      if (E.name && E.name.focus) { try { E.name.focus({ preventScroll: true }); } catch (e) { E.name.focus(); } }
      return false;
    }
    setNameInvalid(false);
    var b = bucket(state.lang, state.occasion, state.tone);
    if (!b) return false;
    var wl = (b.wishes || []).length, bl = (b.blessings || []).length;
    if (opts.keepIdx) { /* keep indexes */ }
    else {
      if (wl > 1) { var w = state.wishIdx; while (w === state.wishIdx) w = rand(wl); state.wishIdx = w; }
      else state.wishIdx = 0;
      if (bl > 1) { var bb = state.blessIdx; while (bb === state.blessIdx) bb = rand(bl); state.blessIdx = bb; }
      else state.blessIdx = 0;
    }
    state.generated = true;
    applyHero(false);
    renderCard();
    renderRashiTab();
    renderDaily();
    revealResult(opts.tab || "card", opts.scroll !== false);
    return true;
  }
  var TOKENS = [];
  var DEV_RE = /[ऀ-ॿ]/;
  function buildTokens() {
    TOKENS = [];
    RASHI_KEYS.forEach(function (k) {
      var nl = D.rashis[k].nameLetters || {};
      (nl.en || []).forEach(function (s) {
        var tok = String(s).toLowerCase().trim();
        if (tok) TOKENS.push({ rashi: k, tok: tok, len: tok.length, dev: false });
      });
      (nl.devanagari || []).forEach(function (s) {
        var tok = String(s).trim();
        if (tok) TOKENS.push({ rashi: k, tok: tok, len: Array.from(tok).length, dev: true });
      });
    });
  }
  function detectRashi(raw) {
    var name = String(raw || "").trim();
    if (!name) return "";
    try { name = name.normalize("NFC"); } catch (e) { /* old browsers */ }
    name = name.split(/\s+/)[0].replace(/^[^A-Za-zऀ-ॿ]+/, "");
    if (!name) return "";
    var isDev = DEV_RE.test(name.charAt(0));
    var probe = isDev ? name : name.toLowerCase();
    var best = null, i, tk;
    for (i = 0; i < TOKENS.length; i++) {
      tk = TOKENS[i];
      if (tk.dev !== isDev) continue;
      if (probe.indexOf(tk.tok) === 0 && (!best || tk.len > best.len)) best = tk;
    }
    if (best) return best.rashi;
    var first = probe.charAt(0);
    for (i = 0; i < TOKENS.length; i++) {
      tk = TOKENS[i];
      if (tk.dev !== isDev) continue;
      if (tk.tok.charAt(0) === first) return tk.rashi;
    }
    return "";
  }
  function renderBadge() {
    var b = E.badge;
    if (!b) return;
    var info = state.rashi ? (D.rashiInfo || {})[state.rashi] : null;
    if (state.rashi) {
      b.removeAttribute("data-i18n");
      b.textContent = (info ? info.symbol + " " : "") + rashiName(state.rashi);
      b.setAttribute("data-rashi", state.rashi);
      b.setAttribute("title", state.manualRashi ? "" : t("rashi_hint"));
      toggleClass(b, "is-set", true);
    } else if (readName() && !state.detected) {
      b.removeAttribute("data-i18n");
      b.textContent = t("rashi_not_found");
      b.removeAttribute("data-rashi");
      b.removeAttribute("title");
      toggleClass(b, "is-set", false);
    } else {
      b.setAttribute("data-i18n", "rashi_waiting");
      b.textContent = t("rashi_waiting");
      b.removeAttribute("data-rashi");
      b.removeAttribute("title");
      toggleClass(b, "is-set", false);
    }
  }
  function updateDetected() {
    state.detected = detectRashi(readName());
    if (!state.manualRashi) {
      state.rashi = state.detected || "";
      if (E.rashiSelect) {
        if (state.rashi) setSelectKey(E.rashiSelect, "rashi_", RASHI_KEYS, state.rashi);
        else setSelectAuto(E.rashiSelect);
      }
    }
    renderBadge();
    renderRashiTab();
    renderDaily();
  }
  function dayNumber(d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }

  function formatDate(d) {
    try { return d.toLocaleDateString(LOCALES[state.lang] || "en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return d.toDateString(); }
  }
  function renderRashiTab() {
    var key = state.rashi;
    var data = key ? D.rashis[key] : null;
    var info = key ? (D.rashiInfo || {})[key] : null;
    var titleHasI18n = E.rashiTitle && E.rashiTitle.getAttribute("data-i18n") === "rashi_for_name";
    if (!data) {
      setText(E.rashiSymbol, "✨");
      if (E.rashiTitle && !titleHasI18n) E.rashiTitle.textContent = t("rashi_section_title");
      else if (titleHasI18n) E.rashiTitle.textContent = fmt(t("rashi_for_name"), i18nVars());
      setText(E.rashiMeta, "");
      setText(E.rashiSummary, readName() ? t("rashi_not_found") : t("rashi_need"));
      setText(E.rashiCareer, "");
      setText(E.rashiRelationships, "");
      setText(E.rashiMindset, "");
      return;
    }
    var y = (data.yearly && (data.yearly[state.lang] || data.yearly.en)) || {};
    setText(E.rashiSymbol, info ? info.symbol : "✨");
    if (E.rashiTitle) {
      if (titleHasI18n) E.rashiTitle.textContent = fmt(t("rashi_for_name"), i18nVars());
      else E.rashiTitle.textContent = rashiName(key);
    }
    var meta = [rashiName(key)];
    if (info) {
      meta.push(t("rashi_meta_planet") + ": " + t("planet_" + info.planet));
      meta.push(t("rashi_meta_element") + ": " + t("element_" + info.element));
    }
    setText(E.rashiMeta, meta.join(" · "));
    setText(E.rashiSummary, y.overview || "");
    setText(E.rashiCareer, y.career || "");
    setText(E.rashiRelationships, y.relationships || "");
    setText(E.rashiMindset, y.wellbeing || "");
  }
  function renderDaily() {
    var now = new Date();
    setText(E.dailyDate, formatDate(now));
    var key = state.rashi;
    var data = key ? D.rashis[key] : null;
    if (!data) {
      setText(E.dailyRashiName, readName() ? t("rashi_not_found") : t("rashi_need"));
      setText(E.dailyEnergy, "");
      setText(E.dailyFocus, "");
      setText(E.dailyColor, "");
      setText(E.dailyNumber, "");
      if (E.dailyColorDot) E.dailyColorDot.style.backgroundColor = "transparent";
      return;
    }
    var pool = (data.dailyPool && (data.dailyPool[state.lang] || data.dailyPool.en)) || [];
    if (!pool.length) return;
    var idx = (dayNumber(now) + Math.max(0, RASHI_KEYS.indexOf(key)) * 3) % pool.length;
    var e = pool[idx];
    setText(E.dailyRashiName, rashiName(key));
    setText(E.dailyEnergy, e.energy);
    setText(E.dailyFocus, e.focus + ". " + e.advice);
    setText(E.dailyColor, e.color);
    setText(E.dailyNumber, e.number);
    if (E.dailyColorDot) {
      var hex = (D.colorHex || {})[e.colorId] || "transparent";
      E.dailyColorDot.style.backgroundColor = hex;
      E.dailyColorDot.setAttribute("data-color", e.colorId || "");
    }
  }
  function copyToClipboard(text) {
    return new Promise(function (resolve) {
      function legacy() {
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.cssText = "position:fixed;opacity:0;left:-9999px;top:0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          resolve(!!ok);
        } catch (e) { resolve(false); }
      }
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, legacy);
      } else legacy();
    });
  }
  function buildShareUrl() {
    var p = new URLSearchParams();
    p.set("occ", state.occasion);
    p.set("tone", state.tone);
    p.set("style", state.style);
    p.set("lang", state.lang);
    p.set("w", String(state.wishIdx));
    p.set("b", String(state.blessIdx));
    p.set("year", readYear());
    var n = readName(); if (n) p.set("name", n);
    return window.location.href.split(/[?#]/)[0] + "?" + p.toString();
  }
  function readUrlParams() {
    var out = {};
    try {
      var p = new URLSearchParams(window.location.search);
      var occ = p.get("occ"), tone = p.get("tone"), style = p.get("style"), lang = p.get("lang");
      if (inList(occ, OCCASIONS)) out.occ = occ;
      if (inList(tone, TONES)) out.tone = tone;
      if (inList(style, CARD_STYLES)) out.style = style;
      if (inList(lang, LANGS)) out.lang = lang;
      var w = parseInt(p.get("w"), 10), b = parseInt(p.get("b"), 10);
      if (!isNaN(w) && w >= 0 && w < 50) out.w = w;
      if (!isNaN(b) && b >= 0 && b < 50) out.b = b;
      if (p.get("name")) out.name = p.get("name").slice(0, 60);
      if (/^\d{4}$/.test(p.get("year") || "")) out.year = p.get("year");
    } catch (e) { /* ignore */ }
    return out;
  }
  function doCopyLink() {
    if (!readName()) { setNameInvalid(true); setStatus(t("status_need_wish"), true); scrollToEl(E.generator); return; }
    copyToClipboard(buildShareUrl()).then(function (ok) {
      setStatus(ok ? t("status_link_copied") : t("status_copy_failed"), !ok);
    });
  }
  function fontStr(italic, weight, size, family) {
    return (italic ? "italic " : "") + weight + " " + Math.round(size) + "px " + family;
  }
  function graphemes(s) {
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter().segment(s), function (part) { return part.segment; });
    }
    return s.match(/(?:[\u0915-\u0939\u0958-\u095F]\u093C?\u094D\u200D?)*[\s\S][\u0300-\u036F\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962\u0963\u200C\u200D]*/g) || [];
  }
  function wrapLines(ctx, text, maxW) {
    var lines = [];
    String(text || "").split("\n").forEach(function (para) {
      var words = para.split(/\s+/).filter(Boolean);
      if (!words.length) { lines.push(""); return; }
      var line = "";
      words.forEach(function (w) {
        var test = line ? line + " " + w : w;
        if (ctx.measureText(test).width <= maxW) { line = test; return; }
        if (line) lines.push(line);
        if (ctx.measureText(w).width > maxW) {
          var chunk = "";
          graphemes(w).forEach(function (ch) {
            if (ctx.measureText(chunk + ch).width > maxW && chunk) { lines.push(chunk); chunk = ch; }
            else chunk += ch;
          });
          line = chunk;
        } else line = w;
      });
      lines.push(line);
    });
    return lines;
  }
  function fitText(ctx, text, family, weight, italic, maxW, maxH, startSize, minSize, lh) {
    var size = startSize, lines;
    while (true) {
      ctx.font = fontStr(italic, weight, size, family);
      lines = wrapLines(ctx, text, maxW);
      if (lines.length * size * lh <= maxH || size <= minSize) break;
      size -= 2;
    }
    return { size: size, lines: lines, height: lines.length * size * lh, lh: lh };
  }
  function drawLines(ctx, fit, x, top) {
    fit.lines.forEach(function (ln, i) { ctx.fillText(ln, x, top + fit.size * fit.lh * i + fit.size); });
  }
  function paintBackground(ctx, W, H, pal) {
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.bg[0]);
    g.addColorStop(1, pal.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  function decorateCard(ctx, W, H, style, pal) {
    ctx.save();
    ctx.strokeStyle = pal.accent;
    if (style === "royal") {
      ctx.lineWidth = 6; ctx.strokeRect(40, 40, W - 80, H - 80);
      ctx.lineWidth = 2; ctx.strokeRect(62, 62, W - 124, H - 124);
    } else if (style === "editorial") {
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(80, 90); ctx.lineTo(W - 80, 90); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(80, H - 90); ctx.lineTo(W - 80, H - 90); ctx.stroke();
    } else if (style === "pastel") {
      ctx.lineWidth = 6; roundRectPath(ctx, 44, 44, W - 88, H - 88, 56); ctx.stroke();
      ctx.globalAlpha = 0.35; ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(W - 120, 150, 90, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(120, H - 160, 70, 0, Math.PI * 2); ctx.fill();
    } else if (style === "midnight") {
      ctx.lineWidth = 3; ctx.strokeRect(50, 50, W - 100, H - 100);
      var seed = 7;
      ctx.fillStyle = "#ffffff";
      for (var i = 0; i < 70; i++) {
        seed = (seed * 9301 + 49297) % 233280;
        var x = (seed / 233280) * W;
        seed = (seed * 9301 + 49297) % 233280;
        var y = (seed / 233280) * H;
        ctx.globalAlpha = 0.25 + ((i % 4) * 0.15);
        ctx.beginPath(); ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    } else { // vibrant
      ctx.lineWidth = 14; ctx.strokeStyle = "#ffffff"; ctx.globalAlpha = 0.9;
      ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.globalAlpha = 0.22; ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(W - 90, 130, 150, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(110, H - 140, 120, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function triggerDownload(canvas, filename, okMsg) {
    function done() { setStatus(okMsg); }
    function viaDataUrl() {
      try {
        var a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        done();
      } catch (e) { setStatus(t("status_download_failed"), true); }
    }
    if (canvas.toBlob) {
      try {
        canvas.toBlob(function (blob) {
          if (!blob) { viaDataUrl(); return; }
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url; a.download = filename;
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          done();
        }, "image/png");
      } catch (e) { viaDataUrl(); }
    } else viaDataUrl();
  }
  function downloadCard() {
    if (!state.generated) {
      if (!generate({ scroll: false })) { setStatus(t("status_need_wish"), true); return; }
    }
    var p = getParts();
    if (!p) { setStatus(t("status_need_wish"), true); return; }
    var W = 1080, H = 1350;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var ctx = c.getContext("2d");
    if (!ctx) { setStatus(t("status_download_failed"), true); return; }
    var pal = PALETTES[state.style] || PALETTES.royal;
    paintBackground(ctx, W, H, pal);
    decorateCard(ctx, W, H, state.style, pal);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    var cx = W / 2, maxW = W - 220;
    ctx.fillStyle = pal.text;
    ctx.font = fontStr(false, 400, 110, SANS);
    ctx.fillText(p.emoji, cx, 220);
    ctx.fillStyle = pal.accent;
    ctx.font = fontStr(false, 700, 40, pal.font);
    ctx.fillText(state.lang === "en" ? p.title.toUpperCase() : p.title, cx, 305);
    ctx.fillStyle = pal.text;
    var wishFit = fitText(ctx, p.wish, pal.font, 600, false, maxW, 500, 62, 32, 1.4);
    var top = 360;
    drawLines(ctx, wishFit, cx, top);
    var y = top + wishFit.height + 50;
    ctx.fillStyle = pal.accent;
    ctx.font = fontStr(false, 400, 34, SANS);
    ctx.fillText("✦", cx, y);
    y += 40;
    if (p.blessing) {
      ctx.fillStyle = pal.text;
      ctx.globalAlpha = 0.9;
      var bFit = fitText(ctx, p.blessing, pal.font, 400, true, maxW, 190, 40, 26, 1.4);
      drawLines(ctx, bFit, cx, y);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = pal.accent;
    ctx.font = fontStr(false, 700, 40, pal.font);
    ctx.fillText(p.from, cx, H - 190);
    ctx.fillStyle = pal.text;
    ctx.globalAlpha = 0.55;
    ctx.font = fontStr(false, 400, 26, SANS);
    ctx.fillText(t("footer_made_prefix") + " ♥ " + t("footer_made_by"), cx, H - 120);
    ctx.globalAlpha = 1;
    triggerDownload(c, "wish-" + slug(readName()) + "-" + state.occasion + ".png", t("status_card_downloaded"));
  }
  var PHOTO_SERIF = '"Playfair Display","Noto Serif Devanagari","Noto Sans Devanagari","Nirmala UI",Georgia,serif';
  var PHOTO_SANS = '"Plus Jakarta Sans","Noto Sans Devanagari","Nirmala UI","Mangal","Segoe UI",Arial,sans-serif';
  var FRAME_SPECS = {
    gold:     { side: 0.050, bottom: 0.050, accent: "#f3d27a" },
    festive:  { side: 0.055, bottom: 0.055, accent: "#ffd166" },
    polaroid: { side: 0.050, bottom: 0.170, accent: "#d6456a" },
    minimal:  { side: 0.032, bottom: 0.032, accent: "#d9c6a0" }
  };
  function photoSize(img) {
    var iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    if (!iw || !ih) return null;
    var s = 1080 / Math.max(iw, ih);
    if (Math.min(iw, ih) * s < 720) s = Math.min(720 / Math.min(iw, ih), 2160 / Math.max(iw, ih));
    return { w: Math.max(1, Math.round(iw * s)), h: Math.max(1, Math.round(ih * s)) };
  }
  function linear(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (c, i) { g.addColorStop(i / (stops.length - 1), c); });
    return g;
  }
  function strokeBox(ctx, x, y, w, h, inset, width, color) {
    ctx.lineWidth = Math.max(1, width);
    ctx.strokeStyle = color;
    ctx.strokeRect(x + inset, y + inset, w - inset * 2, h - inset * 2);
  }
  function dot(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function eachCorner(ctx, W, H, draw) {
    [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].forEach(function (c) {
      ctx.save();
      ctx.translate(c[0], c[1]);
      ctx.scale(c[2], c[3]);
      draw();
      ctx.restore();
    });
  }
  function drawFrame(ctx, box) {
    var f = state.frame, W = box.W, H = box.H, x = box.x, y = box.y, w = box.w, h = box.h, b = box.b;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.rect(x, y, w, h);
    if (f === "gold") ctx.fillStyle = linear(ctx, 0, 0, W, H, ["#8a6418", "#f8e3a1", "#b8892b", "#fff0b8", "#a87a22", "#f3d27a", "#7a5713"]);
    else if (f === "festive") ctx.fillStyle = linear(ctx, 0, 0, W, H, ["#c2185b", "#ff2e7e", "#ff7a1f", "#ffb627", "#d81b60"]);
    else if (f === "polaroid") ctx.fillStyle = linear(ctx, 0, 0, 0, H, ["#fffdf8", "#f4f0e6"]);
    else ctx.fillStyle = "#fdfcfa";
    ctx.fill("evenodd");
    ctx.restore();
    ctx.save();
    if (f === "gold") {
      strokeBox(ctx, 0, 0, W, H, b * 0.07, b * 0.14, "#5c4210");
      strokeBox(ctx, 0, 0, W, H, b * 0.48, b * 0.22, "#4a3208");
      strokeBox(ctx, 0, 0, W, H, b * 0.48, b * 0.06, "#ffeeb0");
      strokeBox(ctx, x, y, w, h, -b * 0.08, b * 0.16, "#4a3208");
      strokeBox(ctx, x, y, w, h, b * 0.28, b * 0.07, "rgba(255,230,160,0.9)");
    } else if (f === "festive") {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      ctx.shadowColor = "rgba(255,176,46,0.95)";
      ctx.shadowBlur = b * 1.1;
      strokeBox(ctx, x, y, w, h, -b * 0.3, b * 0.6, "#ffb627");
      ctx.restore();
      strokeBox(ctx, x, y, w, h, -b * 0.08, b * 0.12, "#fff0c2");
      strokeBox(ctx, 0, 0, W, H, b * 0.12, b * 0.1, "#ffd166");
      var gap = b * 0.85, m = b * 0.5, i, n, px, py;
      n = Math.max(2, Math.round((W - m * 2) / gap));
      for (i = 0; i <= n; i++) {
        px = m + (W - m * 2) * i / n;
        dot(ctx, px, m, b * (i % 2 ? 0.09 : 0.15), "#fff3cf");
        dot(ctx, px, H - m, b * (i % 2 ? 0.09 : 0.15), "#fff3cf");
      }
      n = Math.max(2, Math.round((H - m * 2) / gap));
      for (i = 1; i < n; i++) {
        py = m + (H - m * 2) * i / n;
        dot(ctx, m, py, b * (i % 2 ? 0.09 : 0.15), "#fff3cf");
        dot(ctx, W - m, py, b * (i % 2 ? 0.09 : 0.15), "#fff3cf");
      }
    } else if (f === "polaroid") {
      strokeBox(ctx, 0, 0, W, H, 1, 2, "rgba(0,0,0,0.14)");
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = b * 0.45;
      strokeBox(ctx, x, y, w, h, -b * 0.3, b * 0.6, "#f8f5ee");
      ctx.restore();
    } else {
      strokeBox(ctx, 0, 0, W, H, b * 0.08, b * 0.14, "#23232b");
      strokeBox(ctx, x, y, w, h, -b * 0.06, b * 0.08, "#c7b48c");
      strokeBox(ctx, x, y, w, h, b * 0.5, b * 0.06, "rgba(255,255,255,0.75)");
    }
    ctx.restore();
    if (state.ornaments) drawOrnaments(ctx, box);
  }
  function drawOrnaments(ctx, box) {
    var f = state.frame, W = box.W, H = box.H, b = box.b, i, a;
    ctx.save();
    ctx.lineCap = "round";
    if (f === "gold") {
      eachCorner(ctx, W, H, function () {
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = b * 0.2;
        ctx.strokeStyle = "#ffe9a3";
        ctx.lineWidth = b * 0.14;
        ctx.beginPath();
        ctx.moveTo(b * 0.5, b * 3);
        ctx.lineTo(b * 0.5, b * 0.5);
        ctx.lineTo(b * 3, b * 0.5);
        ctx.moveTo(b * 1.35, b * 2.5);
        ctx.quadraticCurveTo(b * 1.35, b * 1.35, b * 2.5, b * 1.35);
        ctx.stroke();
        ctx.save();
        ctx.translate(b * 1.05, b * 1.05);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "#fff4c4";
        ctx.fillRect(-b * 0.28, -b * 0.28, b * 0.56, b * 0.56);
        ctx.restore();
      });
    } else if (f === "festive") {
      eachCorner(ctx, W, H, function () {
        ctx.translate(b * 0.95, b * 0.95);
        ctx.shadowColor = "rgba(0,0,0,0.35)";
        ctx.shadowBlur = b * 0.2;
        for (i = 0; i < 8; i++) {
          a = i * Math.PI / 4;
          dot(ctx, Math.cos(a) * b * 0.48, Math.sin(a) * b * 0.48, b * 0.3, i % 2 ? "#ffd166" : "#ff9f1c");
        }
        dot(ctx, 0, 0, b * 0.33, "#c2185b");
        dot(ctx, 0, 0, b * 0.13, "#fff3cf");
      });
    } else if (f === "polaroid") {
      [[b * 1.15, b * 1.15, -Math.PI / 4], [W - b * 1.15, b * 1.15, Math.PI / 4]].forEach(function (t_) {
        ctx.save();
        ctx.translate(t_[0], t_[1]);
        ctx.rotate(t_[2]);
        ctx.fillStyle = "rgba(233,207,142,0.82)";
        ctx.shadowColor = "rgba(0,0,0,0.2)";
        ctx.shadowBlur = b * 0.15;
        ctx.fillRect(-b * 1.6, -b * 0.42, b * 3.2, b * 0.84);
        ctx.restore();
      });
      var cy = box.y + box.h + (H - box.y - box.h) / 2;
      ctx.strokeStyle = "#c9a45c";
      ctx.lineWidth = Math.max(1, b * 0.07);
      ctx.beginPath();
      ctx.moveTo(W / 2 - b * 3, cy); ctx.lineTo(W / 2 - b * 0.8, cy);
      ctx.moveTo(W / 2 + b * 0.8, cy); ctx.lineTo(W / 2 + b * 3, cy);
      ctx.stroke();
      ctx.translate(W / 2, cy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "#d6456a";
      ctx.fillRect(-b * 0.28, -b * 0.28, b * 0.56, b * 0.56);
    } else {
      eachCorner(ctx, W, H, function () {
        var o = b * 1.9, len = b * 2;
        ctx.shadowColor = "rgba(0,0,0,0.4)";
        ctx.shadowBlur = b * 0.2;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = Math.max(2, b * 0.13);
        ctx.beginPath();
        ctx.moveTo(o, o + len); ctx.lineTo(o, o); ctx.lineTo(o + len, o);
        ctx.stroke();
      });
    }
    ctx.restore();
  }
  function photoText() {
    var custom = E.photoText ? E.photoText.value.trim() : "";
    return custom || fullWishText().split("\n\n")[0] || "";
  }
  function photoFont(text) {
    var dev = DEV_RE.test(text);
    if (state.textStyle === "serif") return { family: PHOTO_SERIF, weight: 600, italic: !dev, lh: dev ? 1.65 : 1.34 };
    if (state.textStyle === "modern") return { family: PHOTO_SANS, weight: dev ? 700 : 800, italic: false, lh: dev ? 1.6 : 1.24 };
    return { family: PHOTO_SANS, weight: 700, italic: false, lh: dev ? 1.65 : 1.38 };
  }
  function fitPhotoText(ctx, text, font, maxW, maxH, start) {
    var words = text.split(/\s+/).filter(Boolean), size = Math.round(start), lines, tooWide;
    while (true) {
      ctx.font = fontStr(font.italic, font.weight, size, font.family);
      lines = wrapLines(ctx, text, maxW);
      tooWide = size > start * 0.45 && words.some(function (w) { return ctx.measureText(w).width > maxW; });
      if ((!tooWide && lines.length * size * font.lh <= maxH) || size <= 8) break;
      size -= 1;
    }
    var width = lines.reduce(function (m, ln) { return Math.max(m, ctx.measureText(ln).width); }, 0);
    return { size: size, lines: lines, width: width, height: lines.length * size * font.lh };
  }
  function drawPhotoText(ctx, box, text) {
    var x = box.x, y = box.y, w = box.w, h = box.h;
    var u = Math.min(w, h), pos = state.textPos, style = state.textStyle;
    var font = photoFont(text);
    var badge = style === "badge";
    var accent = FRAME_SPECS[state.frame].accent;
    var edge = u * (state.ornaments ? 0.085 : 0.055);
    var padX = badge ? u * 0.05 : 0, padY = badge ? u * 0.028 : 0;
    var rule = style === "modern" ? u * 0.035 : 0; /* room for the accent bar */
    var scale = style === "modern" ? 0.068 : style === "serif" ? 0.064 : 0.052;
    var fit = fitPhotoText(ctx, text, font, w - edge * 2 - padX * 2, h * 0.42 - padY * 2 - rule, Math.max(14, u * scale));
    var blockH = fit.height + padY * 2 + rule;
    var top = pos === "top" ? y + edge : pos === "center" ? y + (h - blockH) / 2 : y + h - edge - blockH;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    if (badge) {
      var bw = fit.width + padX * 2, bx = x + (w - bw) / 2;
      var r = Math.min(blockH / 2, fit.size * 1.15);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.35)";
      ctx.shadowBlur = u * 0.035;
      ctx.shadowOffsetY = u * 0.008;
      ctx.fillStyle = "rgba(255,253,248,0.9)";
      roundRectPath(ctx, bx, top, bw, blockH, r);
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = Math.max(1.5, u * 0.003);
      ctx.strokeStyle = state.frame === "minimal" || state.frame === "polaroid" ? accent : "#c9952f";
      var g = u * 0.008;
      roundRectPath(ctx, bx + g, top + g, bw - g * 2, blockH - g * 2, Math.max(0, r - g));
      ctx.stroke();
    } else if (pos === "top") {
      var end = top + blockH + u * 0.14;
      var tg = ctx.createLinearGradient(0, y, 0, end);
      tg.addColorStop(0, "rgba(8,8,20,0.74)");
      tg.addColorStop((top + blockH - y) / (end - y), "rgba(8,8,20,0.55)");
      tg.addColorStop(1, "rgba(8,8,20,0)");
      ctx.fillStyle = tg;
      ctx.fillRect(x, y, w, end - y);
    } else if (pos === "bottom") {
      var start = top - u * 0.14;
      var bg = ctx.createLinearGradient(0, start, 0, y + h);
      bg.addColorStop(0, "rgba(8,8,20,0)");
      bg.addColorStop((top - start) / (y + h - start), "rgba(8,8,20,0.55)");
      bg.addColorStop(1, "rgba(8,8,20,0.78)");
      ctx.fillStyle = bg;
      ctx.fillRect(x, start, w, y + h - start);
    } else {
      var s = top - u * 0.12, e = top + blockH + u * 0.12;
      var cg = ctx.createLinearGradient(0, s, 0, e);
      cg.addColorStop(0, "rgba(8,8,20,0)");
      cg.addColorStop((top - s) / (e - s), "rgba(8,8,20,0.58)");
      cg.addColorStop((top + blockH - s) / (e - s), "rgba(8,8,20,0.58)");
      cg.addColorStop(1, "rgba(8,8,20,0)");
      ctx.fillStyle = cg;
      ctx.fillRect(x, s, w, e - s);
    }
    ctx.font = fontStr(font.italic, font.weight, fit.size, font.family);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round";
    var cx = x + w / 2, lineH = fit.size * font.lh;
    fit.lines.forEach(function (ln, i) {
      var base = top + padY + lineH * i + lineH / 2 + fit.size * 0.34;
      if (badge) {
        ctx.fillStyle = "#2a1638";
      } else {
        ctx.shadowColor = "rgba(0,0,0,0.7)";
        ctx.shadowBlur = fit.size * 0.22;
        ctx.shadowOffsetY = fit.size * 0.05;
        if (style === "modern") {
          ctx.strokeStyle = "rgba(0,0,0,0.45)";
          ctx.lineWidth = fit.size * 0.09;
          ctx.strokeText(ln, cx, base);
        }
        ctx.fillStyle = style === "serif" ? "#fff6dc" : "#ffffff";
      }
      ctx.fillText(ln, cx, base);
    });
    if (rule) {
      ctx.shadowBlur = 4;
      ctx.fillStyle = accent;
      roundRectPath(ctx, cx - u * 0.06, top + fit.height + rule * 0.5, u * 0.12, u * 0.01, u * 0.005);
      ctx.fill();
    }
    ctx.restore();
  }
  var fontsSeen = {};
  function ensurePhotoFonts(text) {
    if (!document.fonts || !document.fonts.load || !text) return Promise.resolve();
    var font = photoFont(text);
    return document.fonts.load(fontStr(font.italic, font.weight, 40, font.family), text)
      .then(function () {}, function () {});
  }
  function drawPhoto() {
    var c = E.canvas;
    if (!c || !c.getContext) return;
    var img = state.photo;
    if (!img) {
      show(E.photoEmpty);
      hide(c);
      return;
    }
    hide(E.photoEmpty);
    show(c);
    var ctx = c.getContext("2d");
    if (!ctx) return;
    var size = photoSize(img);
    if (!size) return;
    var spec = FRAME_SPECS[state.frame] || FRAME_SPECS.gold;
    var short = Math.min(size.w, size.h);
    var b = Math.round(short * spec.side);
    var box = { x: b, y: b, w: size.w, h: size.h, b: b, W: size.w + b * 2, H: size.h + b + Math.round(short * spec.bottom) };
    if (c.width !== box.W) c.width = box.W;
    if (c.height !== box.H) c.height = box.H;
    c.setAttribute("data-frame", state.frame);
    ctx.clearRect(0, 0, box.W, box.H);
    ctx.drawImage(img, box.x, box.y, box.w, box.h);
    var text = photoText();
    drawFrame(ctx, box);
    if (text) drawPhotoText(ctx, box, text);
    var key = state.textStyle + "|" + text;
    if (text && !fontsSeen[key]) {
      fontsSeen[key] = true;
      ensurePhotoFonts(text).then(function () { raf(drawPhoto); });
    }
  }
  function syncPhotoControls() {
    $$(".frame-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-frame") === state.frame ? "true" : "false");
    });
    var thumb = $(".photo-thumb");
    if (thumb) thumb.setAttribute("data-frame", state.frame);
    if (E.textStyle) E.textStyle.value = state.textStyle;
    if (E.textPos) E.textPos.value = state.textPos;
    if (E.ornaments) E.ornaments.checked = state.ornaments;
  }
  function setPhotoOption(prop, value, list) {
    if (list && !inList(value, list)) return;
    state[prop] = value;
    lsSet(KEYS[prop], String(value));
    syncPhotoControls();
    drawPhoto();
  }
  function loadPhotoFile(file) {
    if (!file) return;
    if (!/^image\//i.test(file.type || "")) { setStatus(t("status_not_image"), true); return; }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      if (state.photoUrl) { try { URL.revokeObjectURL(state.photoUrl); } catch (e) { /* noop */ } }
      state.photoUrl = url;
      state.photo = img;
      if (E.photoPreview) E.photoPreview.setAttribute("src", url);
      show(E.photoPreviewWrap);
      drawPhoto();
    };
    img.onerror = function () {
      try { URL.revokeObjectURL(url); } catch (e) { /* noop */ }
      setStatus(t("status_not_image"), true);
    };
    img.src = url;
  }
  function removePhoto() {
    if (state.photoUrl) { try { URL.revokeObjectURL(state.photoUrl); } catch (e) { /* noop */ } }
    state.photoUrl = null;
    state.photo = null;
    if (E.photoUpload) E.photoUpload.value = "";
    if (E.photoPreview) E.photoPreview.removeAttribute("src");
    hide(E.photoPreviewWrap);
    drawPhoto();
  }
  function downloadPhoto() {
    if (!state.photo) { setStatus(t("status_need_photo"), true); return; }
    if (!state.generated) {
      if (!generate({ scroll: false })) { setStatus(t("status_need_wish"), true); return; }
    }
    ensurePhotoFonts(photoText()).then(function () {
      if (!state.photo) return;
      drawPhoto();
      triggerDownload(E.canvas, "photo-wish-" + slug(readName()) + ".png", t("status_photo_downloaded"));
    });
  }
  function themeOf(btn) { return btn.getAttribute("data-theme") || btn.getAttribute("data-theme-value") || btn.getAttribute("data-theme-btn") || ""; }
  function setTheme(theme, silent) {
    if (!inList(theme, THEMES)) theme = "midnight";
    state.theme = theme;
    var root = document.documentElement, body = document.body;
    [root, body].forEach(function (el) {
      if (!el) return;
      el.setAttribute("data-theme", theme);
      THEMES.forEach(function (th) { el.classList.remove("theme-" + th); });
      el.classList.add("theme-" + theme);
    });
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_META[theme]);
    if (!silent) lsSet(KEYS.theme, theme);
    $$(".theme-btn").forEach(function (b) {
      var active = themeOf(b) === theme;
      toggleClass(b, "is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }
  function styleOf(btn) { return btn.getAttribute("data-card-style") || btn.getAttribute("data-style") || ""; }
  function setCardStyle(style, silent) {
    if (!inList(style, CARD_STYLES)) style = "royal";
    state.style = style;
    if (!silent) lsSet(KEYS.style, style);
    $$(".style-btn").forEach(function (b) {
      var active = styleOf(b) === style;
      toggleClass(b, "is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    applyCardStyle();
    drawPhoto();
  }
  function setLanguage(lang) {
    if (!inList(lang, LANGS)) lang = "en";
    state.lang = lang;
    lsSet(KEYS.lang, lang);
    document.documentElement.setAttribute("lang", lang);
    $$(".lang-btn").forEach(function (b) {
      var active = (b.getAttribute("data-lang") || "") === lang;
      toggleClass(b, "is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    applyStaticI18n();
    applyHero(false);
    renderBadge();
    renderRashiTab();
    renderDaily();
    if (state.generated) renderCard(); else drawPhoto();
  }
  var closeTimer = null;
  function isSettingsOpen() { return !!E.modal && !E.modal.hasAttribute("hidden") && !E.modal.classList.contains("is-closing"); }
  function openSettings() {
    var m = E.modal;
    if (!m) return;
    clearTimeout(closeTimer);
    lastFocus = document.activeElement;
    m.classList.remove("is-closing");
    m.removeAttribute("hidden");
    m.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (E.settingsBtn) E.settingsBtn.setAttribute("aria-expanded", "true");
    var f = $("[data-close-settings].modal-close, #close-settings-btn", m) || $("button, [href], select, input", m);
    if (f && f.focus) { try { f.focus(); } catch (e) { /* noop */ } }
  }
  function finishClose() {
    var m = E.modal;
    if (!m) return;
    m.classList.remove("is-closing");
    m.setAttribute("hidden", "");
    m.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (E.settingsBtn) E.settingsBtn.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* noop */ } }
  }
  function closeSettings() {
    var m = E.modal;
    if (!m || m.hasAttribute("hidden") || m.classList.contains("is-closing")) return;
    if (reducedMotion()) { finishClose(); return; }
    m.classList.add("is-closing");
    clearTimeout(closeTimer);
    closeTimer = setTimeout(finishClose, 260);
  }
  function trapFocus(e) {
    if (!isSettingsOpen() || e.key !== "Tab") return;
    var f = $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', E.modal)
      .filter(function (n) { return n.offsetParent !== null || n === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function goTab(tab) {
    if (state.generated) { revealResult(tab, true); return; }
    if (readName()) { generate({ tab: tab }); return; }
    if ((tab === "rashi" || tab === "daily") && state.rashi) {
      renderRashiTab();
      renderDaily();
      revealResult(tab, true);
      return;
    }
    setNameInvalid(true);
    setStatus(t("rashi_need"), true);
    scrollToEl(E.generator);
    if (E.name && E.name.focus) { try { E.name.focus({ preventScroll: true }); } catch (e) { E.name.focus(); } }
  }
  function onTabClick(btn) {
    var tab = btn.getAttribute("data-tab");
    if (!inList(tab, TABS)) return;
    showTab(tab);
    if (tab === "rashi") renderRashiTab();
    if (tab === "daily") renderDaily();
  }
  function onNavClick(a, ev) {
    var tab = a.getAttribute("data-nav-tab");
    if (tab && inList(tab, TABS)) {
      ev.preventDefault();
      goTab(tab);
      return;
    }
    var href = a.getAttribute("href") || "";
    if (href.charAt(0) === "#" && href.length > 1) {
      var target = byId(href.slice(1));
      if (target) {
        ev.preventDefault();
        scrollToEl(target);
        try { history.replaceState(null, "", href); } catch (e) { /* noop */ }
        if (target === E.generator && E.name && E.name.focus) {
          setTimeout(function () { try { E.name.focus({ preventScroll: true }); } catch (e2) { E.name.focus(); } }, 350);
        }
      }
    }
  }
 function bindEvents() {
    // Delegated clicks
    on(document, "click", function (ev) {
      var tg = ev.target;
      if (!tg || !tg.closest) return;
      var n;
      if ((n = tg.closest(".lang-btn"))) { ev.preventDefault(); setLanguage(n.getAttribute("data-lang")); return; }
      if ((n = tg.closest(".theme-btn"))) { ev.preventDefault(); setTheme(themeOf(n)); return; }
      if ((n = tg.closest(".frame-btn"))) { ev.preventDefault(); setPhotoOption("frame", n.getAttribute("data-frame"), FRAMES); return; }
      if ((n = tg.closest(".style-btn"))) { ev.preventDefault(); setCardStyle(styleOf(n)); return; }
      if ((n = tg.closest("[data-close-settings]"))) { ev.preventDefault(); closeSettings(); return; }
      if ((n = tg.closest(".tab[data-tab]"))) { ev.preventDefault(); onTabClick(n); return; }
      if ((n = tg.closest(".nav-link"))) { onNavClick(n, ev); return; }
      if ((n = tg.closest(".chip[data-occasion]"))) {
        ev.preventDefault();
        var o = n.getAttribute("data-occasion");
        if (inList(o, OCCASIONS)) { setSelectKey(E.occasion, "occasion_", OCCASIONS, o); onOccasionChange(); }
        return;
      }
      if ((n = tg.closest(".chip[data-tone]"))) {
        ev.preventDefault();
        var tn = n.getAttribute("data-tone");
        if (inList(tn, TONES)) { setSelectKey(E.tone, "tone_", TONES, tn); onToneChange(); }
      }
    });
    on(document, "keydown", function (e) {
      var tg = e.target;
      if (tg && tg.classList && tg.classList.contains("tab") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        var i = TABS.indexOf(tg.getAttribute("data-tab"));
        if (i < 0) return;
        var next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
        e.preventDefault();
        onTabClick({ getAttribute: function () { return next; } });
        var nb = byId("tab-" + next);
        if (nb && nb.focus) nb.focus();
        return;
      }
      if (e.key === "Escape" || e.key === "Esc") {
        if (isSettingsOpen()) { e.preventDefault(); closeSettings(); }
      } else trapFocus(e);
    });
    on(E.settingsBtn, "click", function (e) {
      e.preventDefault();
      if (isSettingsOpen()) closeSettings(); else openSettings();
    });
    on(E.modal, "click", function (e) {
      var tg = e.target;
      if (tg === E.modal || (tg && tg.classList && tg.classList.contains("modal-backdrop"))) closeSettings();
    });
    on(E.occasion, "change", onOccasionChange);
    on(E.tone, "change", onToneChange);
    on(E.year, "input", function () { if (state.generated) renderCard(); });
    on(E.year, "change", function () { if (state.generated) renderCard(); });
    on(E.name, "input", function () {
      if (readName()) setNameInvalid(false);
      updateDetected();
      applyStaticI18nNameOnly();
      if (state.generated) raf(renderCard);
    });
    on(E.rashiSelect, "change", function () {
      var sel = E.rashiSelect;
      var optEl = sel.options[sel.selectedIndex];
      var key = optionKey(optEl, "rashi_", RASHI_KEYS);
      if (!key) { state.manualRashi = false; updateDetected(); return; }
      state.manualRashi = true;
      state.rashi = key;
      renderBadge();
      renderRashiTab();
      renderDaily();
    });
    on(E.generateBtn, "click", function (e) { e.preventDefault(); generate(); });
    on(E.form, "submit", function (e) { e.preventDefault(); generate(); });
    on(E.photoUpload, "change", function () {
      var f = E.photoUpload.files && E.photoUpload.files[0];
      loadPhotoFile(f);
    });
    on(E.removePhotoBtn, "click", function (e) { e.preventDefault(); removePhoto(); });
    on(E.photoText, "input", function () { raf(drawPhoto); });
    on(E.textStyle, "change", function () { setPhotoOption("textStyle", E.textStyle.value, TEXT_STYLES); });
    on(E.textPos, "change", function () { setPhotoOption("textPos", E.textPos.value, TEXT_POSITIONS); });
    on(E.ornaments, "change", function () { setPhotoOption("ornaments", E.ornaments.checked); });
    on(E.downloadCardBtn, "click", function (e) { e.preventDefault(); downloadCard(); });
    on(E.downloadPhotoBtn, "click", function (e) { e.preventDefault(); downloadPhoto(); });
    on(E.copyLinkBtn, "click", function (e) { e.preventDefault(); doCopyLink(); });
    on(document, "visibilitychange", function () { if (!document.hidden) { renderDaily(); } });
  }
  function applyStaticI18nNameOnly() {
    var vars = i18nVars();
    $$('[data-i18n="rashi_for_name"]').forEach(function (n) { setNodeText(n, fmt(t("rashi_for_name"), vars)); });
  }
  function onOccasionChange() {
    var o = selectKey(E.occasion, "occasion_", OCCASIONS);
    if (!o) return;
    state.occasion = o;
    pickIndexes();
    applyHero(true);
    if (state.generated) renderCard();
  }
  function onToneChange() {
    var tn = selectKey(E.tone, "tone_", TONES);
    if (!tn) return;
    state.tone = tn;
    pickIndexes();
    if (state.generated) renderCard();
  }
 function cacheElements() {
    E = {
      settingsBtn: byId("open-settings-btn"),
      modal: byId("settings-modal"),
      generator: byId("generator-section"),
      heroTitle: byId("hero-title"),
      heroSub: byId("hero-subtitle"),
      form: byId("wish-form"),
      occasion: byId("occasion-select"),
      name: byId("user-name"),
      nameError: byId("name-error"),
      year: byId("target-year"),
      tone: byId("tone-select"),
      badge: byId("detected-rashi-badge"),
      rashiSelect: byId("rashi-select"),
      photoUpload: byId("photo-upload"),
      photoPreviewWrap: byId("photo-preview-wrap"),
      photoPreview: byId("photo-preview"),
      removePhotoBtn: byId("remove-photo-btn"),
      photoText: byId("photo-custom-text"),
      textStyle: byId("text-style-select"),
      textPos: byId("text-position-select"),
      ornaments: byId("ornament-toggle"),
      generateBtn: byId("generate-btn"),
      result: byId("result-section"),
      resultHeading: byId("result-heading"),
      card: byId("wish-card"),
      wishOccasion: byId("wish-occasion"),
      wishName: byId("wish-name"),
      wishMessage: byId("wish-message"),
      wishBlessing: byId("wish-blessing"),
      wishFrom: byId("wish-from"),
      canvas: byId("photo-canvas"),
      photoEmpty: byId("photo-empty-note"),
      downloadCardBtn: byId("download-card-btn"),
      downloadPhotoBtn: byId("download-photo-btn"),
      copyLinkBtn: byId("copy-link-btn"),
      status: byId("action-status"),
      rashiSymbol: byId("rashi-symbol"),
      rashiTitle: byId("rashi-title"),
      rashiMeta: byId("rashi-meta"),
      rashiSummary: byId("rashi-summary"),
      rashiCareer: byId("rashi-career"),
      rashiRelationships: byId("rashi-relationships"),
      rashiMindset: byId("rashi-mindset"),
      dailyDate: byId("daily-date"),
      dailyRashiName: byId("daily-rashi-name"),
      dailyEnergy: byId("daily-energy"),
      dailyFocus: byId("daily-focus"),
      dailyColorDot: byId("daily-color-dot"),
      dailyColor: byId("daily-color"),
      dailyNumber: byId("daily-number")
    };
  }
  function init() {
    cacheElements();
    buildTokens();
    var params = readUrlParams();
    var storedLang = lsGet(KEYS.lang);
    var lang = params.lang || (inList(storedLang, LANGS) ? storedLang : null);
    if (!lang) {
      var nav = String(navigator.language || "en").slice(0, 2).toLowerCase();
      lang = inList(nav, LANGS) ? nav : "en";
    }
    var storedTheme = lsGet(KEYS.theme);
    var theme = inList(storedTheme, THEMES) ? storedTheme : "midnight";
    var storedStyle = lsGet(KEYS.style);
    var style = params.style || (inList(storedStyle, CARD_STYLES) ? storedStyle : "royal");
    if (E.name && params.name) E.name.value = params.name;
    if (E.year) E.year.value = params.year || E.year.value || String(new Date().getFullYear());
    if (params.occ) setSelectKey(E.occasion, "occasion_", OCCASIONS, params.occ);
    if (params.tone) setSelectKey(E.tone, "tone_", TONES, params.tone);
    readControls();
    if (params.w != null || params.b != null) {
      state.wishIdx = params.w || 0;
      state.blessIdx = params.b || 0;
    } else {
      state.lang = lang;
      pickIndexes();
    }
    state.detected = detectRashi(readName());
    state.rashi = state.detected || "";
    if (state.rashi) setSelectKey(E.rashiSelect, "rashi_", RASHI_KEYS, state.rashi);
    var storedFrame = lsGet(KEYS.frame), storedText = lsGet(KEYS.textStyle), storedPos = lsGet(KEYS.textPos);
    if (inList(storedFrame, FRAMES)) state.frame = storedFrame;
    if (inList(storedText, TEXT_STYLES)) state.textStyle = storedText;
    if (inList(storedPos, TEXT_POSITIONS)) state.textPos = storedPos;
    state.ornaments = lsGet(KEYS.ornaments) !== "false";
    syncPhotoControls();
    bindEvents();
    if (E.modal) { E.modal.setAttribute("hidden", ""); E.modal.setAttribute("aria-hidden", "true"); }
    hide(E.nameError);
    if (!state.photo) hide(E.photoPreviewWrap);
    $$("[data-panel]").forEach(function (p) { if (p.getAttribute("data-panel") !== "card") hide(p); });
    setTheme(theme, true);
    setCardStyle(style, true);
    setLanguage(lang);
    showTab("card");
    if (params.name && params.occ) {
      var keepIdx = params.w != null || params.b != null;
      generate({ keepIdx: keepIdx, scroll: true });
    }
  }
  window.setLanguage = setLanguage;
  window.setTheme = setTheme;
  window.WishMaker = {
    setLanguage: setLanguage,
    setTheme: setTheme,
    setCardStyle: setCardStyle,
    showTab: showTab,
    detectRashi: detectRashi,
    generate: generate
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
