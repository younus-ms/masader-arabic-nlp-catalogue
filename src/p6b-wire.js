/* Part 6 of 6 (b): view dispatch, header/tabs/footer, events, self-test, boot. */
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t(META.app_ar + " — " + META.app_en, META.app_en + " — " + META.app_ar);
  var ti = el("appTitle"); if (ti) ti.textContent = t(META.app_ar, META.app_en);
  var sub = el("appSub"); if (sub) sub.textContent = t(META.sub_ar, META.sub_en);
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    var cnt = x.id === "analyses" ? '<span class="cnt">' + ANA.length + "</span>" : "";
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + cnt + "</button>";
  }).join("");
}
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: كتالوج مسادر للبيانات العربية (ARBML)، إصدار " + META.commit.slice(0, 7) + " بتاريخ " + META.snapshot_date +
    "، " + N + " سجلاً. المستودع بترخيص GPL-3.0، وكل بيانات بترخيصها المعلن. البرنامج يعمل بالكامل بدون إنترنت، وكل رقم فيه بيحمل اسم مؤشره وسنته.",
    "Source: the Masader Arabic data catalogue (ARBML), release " + META.commit.slice(0, 7) + " dated " + META.snapshot_date +
    ", " + N + " records. The repository is GPL-3.0 and each dataset carries its own declared licence. The app runs fully offline, and every figure names its indicator and year.") + "</div>";
}
function renderPosbar() {
  var bar = el("posbar"); if (!bar) return;
  var on = state.screen === "analyses";
  bar.classList.toggle("on", on);
  if (!on) return;
  var cur = state.jump || (ANA.length ? 1 : 0);
  el("posTxt").innerHTML = t("تحليل ", "analysis ") + "<b>" + cur + "</b> " + t("من", "of") + " " + ANA.length;
  el("posSec").textContent = "";
  var fill = el("posFill"); if (fill) fill.style.width = (ANA.length ? (cur / ANA.length) * 100 : 0) + "%";
  el("posPrevT").textContent = t("السابق", "Previous");
  el("posNextT").textContent = t("التالي", "Next");
}
function setHash() {
  var hsh = "#" + state.screen;
  try { history.replaceState(null, "", hsh); } catch (e) {}
}
function readHash() {
  var hsh = (location.hash || "").replace(/^#/, "");
  if (!hsh) return;
  var parts = hsh.split("/");
  if (parts[0] === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === parts[0]) state.screen = parts[0];
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("masader.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("masader.deflang", DEFLANG); LANG = DEFLANG; render(); }

function render() {
  renderHead();
  renderTabs();
  el("view").innerHTML = view();
  renderFoot();
  renderPosbar();
  if (state.screen === "analyses") {
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    applyAnaFilter();
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
    }
  }
  setHash();
}

document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); state.jump = null; render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("masader-" + w + "-" + META.snapshot_date + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = Number(b.getAttribute("data-goto"));
    var c1 = el("a" + n);
    if (c1) c1.scrollIntoView({ block: "start" });
    state.jump = n; renderPosbar();
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "metSel") { state.metric = x.value; state.from = null; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "dimSel") { state.dim = x.value; render(); return; }
  if (x.id === "simBasis") { state.simBasis = Number(x.value); render(); return; }
  if (x.id === "simHorizon") { state.simHorizon = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
window.addEventListener("hashchange", function () { readHash(); render(); });
el("posPrev").addEventListener("click", function () {
  var n = Math.max(1, (state.jump || 1) - 1);
  state.jump = n; var c = el("a" + n); if (c) c.scrollIntoView({ block: "start" }); renderPosbar();
});
el("posNext").addEventListener("click", function () {
  var n = Math.min(ANA.length, (state.jump || 1) + 1);
  state.jump = n; var c = el("a" + n); if (c) c.scrollIntoView({ block: "start" }); renderPosbar();
});
el("posLink").addEventListener("click", function () {
  var url = location.href.split("#")[0] + "#a" + (state.jump || 1);
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
  else toast(url);
});

/* ---------------- self-test: every screen, control and analysis, both languages ---------------- */
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {} };
  ["ar", "en"].forEach(function (lg) {
    LANG = lg;
    var r = { screens: {}, analyses: 0, explains: 0, charts: 0, tables: 0, figs: 0, detailsOpened: 0, controls: 0 };
    TABS.forEach(function (tb) {
      state.screen = tb.id; render();
      var v = el("view");
      r.screens[tb.id] = {
        chars: (v.textContent || "").length,
        charts: v.querySelectorAll("svg.chart").length,
        tables: v.querySelectorAll("table").length,
        explains: v.querySelectorAll("details.explain").length,
        figs: v.querySelectorAll("[data-f]").length
      };
      r.charts += r.screens[tb.id].charts;
      r.tables += r.screens[tb.id].tables;
      r.explains += r.screens[tb.id].explains;
      r.figs += r.screens[tb.id].figs;
      rep.steps++;
    });
    /* analyses: every card must have text, a formula, an assumption and a conclusion */
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (!card) return;
      var txt = card.textContent || "";
      var ok = txt.length > 150 && card.querySelector(".formula") && card.querySelector(".concl") && card.querySelector("details.explain");
      if (ok) r.analyses++;
    });
    /* open every explanation */
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; r.detailsOpened++; rep.steps++; });
    /* search control */
    var q = el("anaQ");
    if (q) { q.value = "مصر"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.controls++; q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); }
    /* every option of every select on every screen */
    [["series", "metSel"], ["series", "fromSel"], ["compare", "dimSel"], ["simulate", "simBasis"], ["simulate", "simHorizon"]].forEach(function (pair) {
      state.screen = pair[0]; render();
      var s = el(pair[1]);
      if (!s) return;
      for (var i = 0; i < s.options.length; i++) {
        s.value = s.options[i].value;
        s.dispatchEvent(new Event("change", { bubbles: true }));
        rep.controls++; rep.steps++;
      }
    });
    /* tabs, language buttons, default-language select */
    TABS.forEach(function (tb) {
      var b = el("tab-" + tb.id);
      if (b) { b.click(); rep.controls++; rep.steps++; }
    });
    var dl = document.querySelector("[data-deflang]");
    if (dl) { dl.value = lg; dl.dispatchEvent(new Event("change", { bubbles: true })); rep.controls++; }
    /* csv builders for every export */
    ["overview", "series", "compare", "all"].forEach(function (w) {
      var rows = csvRows(w);
      if (!rows.length || rows.length < 2) ERRORS.push("csv " + w + " empty");
      rep.controls++; rep.steps++;
    });
    /* prev / next / copy-link on the analyses screen */
    state.screen = "analyses"; state.jump = 1; render();
    el("posNext").click(); el("posPrev").click(); el("posLink").click(); rep.controls += 3;
    /* figures printed by the page, for the independent verification */
    var printed = {};
    document.querySelectorAll("[data-f]").forEach(function (x) {
      printed[x.getAttribute("data-f")] = (x.textContent || "").trim();
    });
    rep.printed = rep.printed || {};
    rep.printed[lg] = printed;
    r.lang = lg;
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, records: N, screens: TABS.length };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.style.display = "none";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
  return rep;
}

function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("masader.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
boot();
})();
