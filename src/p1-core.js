/* ============================================================================
   كتالوج مسادر — Masader Arabic NLP catalogue
   Single-file offline app built from a snapshot of the Masader catalogue.
   Part 1 of 6: data, language, formatting, record access, chart helpers.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("masader-data").textContent);
var META = D.meta, RECS = D.recs, DICT = D.dict || {};
var N = RECS.length;

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("masader.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("masader.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 2 : dec;
  var x = Number(v);
  var a = Math.abs(x);
  if (a >= 10000) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }
function fy(y) { return y === null || y === undefined ? "—" : String(Math.round(y)); }
function share(a, b) { return b ? (a / b) * 100 : null; }
function median(arr) {
  var a = arr.slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function mean(arr) {
  if (!arr.length) return null;
  var s = 0;
  for (var i = 0; i < arr.length; i++) s += arr[i];
  return s / arr.length;
}
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy;
  var den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}

/* ---------- vocabularies (source values stay in English; display is bilingual) ---------- */
var V = DICT.vocab || {};
function vname(kind, key) {
  var m = V[kind] && V[kind][key];
  if (!m) return String(key === null || key === undefined ? "" : key);
  return isAr() ? (m[0] || key) : (m[1] || key);
}
function dialectName(d) { return vname("dialect", d); }
function taskName(x) { return vname("task", x); }
function domainName(x) { return vname("domain", x); }
function sourceName(x) { return vname("source", x); }
function annName(x) { return vname("ann", x); }
function unitName(x) { return vname("unit", x); }
function hostName(x) { return vname("host", x); }
function formName(x) { return vname("form", x); }
function accessName(x) { return vname("access", x); }
function scriptName(x) { return vname("script", x); }

/* ---------- record access ---------- */
function each(fn) { for (var i = 0; i < N; i++) fn(RECS[i], i); }
function filter(fn) { var o = []; for (var i = 0; i < N; i++) if (fn(RECS[i])) o.push(RECS[i]); return o; }
function countBy(recs, key) {
  var m = {}, order = [];
  recs.forEach(function (r) {
    var vals = key(r);
    if (!Array.isArray(vals)) vals = [vals];
    vals.forEach(function (v) {
      if (v === null || v === undefined || v === "") return;
      if (!m.hasOwnProperty(v)) { m[v] = 0; order.push(v); }
      m[v]++;
    });
  });
  var out = order.map(function (k) { return { k: k, n: m[k] }; });
  out.sort(function (a, b) { return b.n - a.n || String(a.k).localeCompare(String(b.k)); });
  return out;
}
function pick(cnt, k) { for (var i = 0; i < cnt.length; i++) if (cnt[i].k === k) return cnt[i].n; return 0; }

/* volume: a published 0 is not a measurement — a dataset with 0 sentences/tokens/hours
   cannot be a usable dataset, so 0 is treated as "not recorded" (a gap), never as a zero. */
function vol(r) { return r.v === null || r.v === undefined || r.v === 0 ? null : r.v; }
function sumUnit(recs, unit) {
  var s = 0, n = 0;
  recs.forEach(function (r) { var v = vol(r); if (r.u === unit && v !== null) { s += v; n++; } });
  return { sum: s, n: n };
}
function unitCounts(recs) { return countBy(recs, function (r) { return r.u; }); }

/* ---------- Egypt and country signals ---------- */
var COUNTRIES = ["Egypt", "Saudi Arabia", "Morocco", "Jordan", "Algeria", "Tunisia", "Palestine",
  "Lebanon", "Syria", "Iraq", "United Arab Emirates", "Qatar", "Bahrain", "Kuwait", "Oman", "Yemen",
  "Sudan", "Libya", "Mauritania", "Djibouti", "Comoros", "Somalia", "South Sudan"];
var REGIONS = ["Levant", "Gulf", "North Africa"];
var NONCOUNTRY = ["Modern Standard Arabic", "Classical Arabic", "mixed"];

function hasSubsetDialect(r, d) {
  var s = r.s || [];
  for (var i = 0; i < s.length; i++) if (s[i][0] === d) return true;
  return false;
}
function isDialect(r, d) { return r.d === d; }
/* "names Egypt": the record's own Dialect field says Egypt, or one of its dialect
   subsets says Egypt. A record whose Dialect is "mixed" is never counted as Egypt. */
function namesEGY(r) { return r.d === "Egypt" || hasSubsetDialect(r, "Egypt"); }
function namesCountry(r, d) { return r.d === d || hasSubsetDialect(r, d); }
function inSubsetsOnly(r, d) { return r.d !== d && hasSubsetDialect(r, d); }

/* Egyptian institutions: the record lists an Egyptian provider or affiliation.
   Matching is on the institution name only, never on the dataset's dialect. */
var EGY_RE = /egypt|cairo|alexandria|ain shams|mansoura|assiut|assuit|zagazig|helwan|beni|fayoum|tanta|minya|sohag|aswan|port said|ismailia|suez|zewail|nile/i;
function egyInstitutions(r) {
  var out = [];
  (r.p || []).forEach(function (p) { if (EGY_RE.test(p)) out.push(p); });
  (r.aff || []).forEach(function (a) { if (EGY_RE.test(a)) out.push(a); });
  return out;
}
function egyProvider(r) { return (r.p || []).some(function (p) { return EGY_RE.test(p); }); }
function egyAff(r) { return (r.aff || []).some(function (a) { return EGY_RE.test(a); }); }

/* ---------- licence groups (the commercial-use question) ---------- */
var LIC_OK = ["CC0", "CC BY 1.0", "CC BY 2.0", "CC BY 2.5", "CC BY 3.0", "CC BY 4.0", "CC BY-SA 1.0",
  "CC BY-SA 2.0", "CC BY-SA 3.0", "CC BY-SA 4.0", "MIT License", "Apache-1.0", "Apache-2.0", "BSD",
  "ODC-By", "DbCL", "CDLA-Permissive-1.0", "CDLA-Permissive-2.0", "CDLA-SHARING-1.0", "AFL-3.0",
  "MPL-1.0", "MPL-2.0", "GPL-1.0", "GPL-2.0", "GPL-3.0", "LGPL-2.0", "LGPL-3.0"];
var LIC_NC = ["CC BY-NC 1.0", "CC BY-NC 2.0", "CC BY-NC 3.0", "CC BY-NC 4.0", "CC BY-NC-ND 1.0",
  "CC BY-NC-ND 2.0", "CC BY-NC-ND 3.0", "CC BY-NC-ND 4.0", "CC BY-NC-SA 1.0", "CC BY-NC-SA 2.0",
  "CC BY-NC-SA 3.0", "CC BY-NC-SA 4.0", "Non Commercial Use - ELRA END USER", "LDC User Agreement",
  "BigScience RAIL License"];
function licGroup(lic) {
  if (LIC_NC.indexOf(lic) >= 0) return "nc";
  if (lic === "unknown") return "unknown";
  if (lic === "custom") return "custom";
  if (LIC_OK.indexOf(lic) >= 0) return "ok";
  return "custom";
}
function groupLabel(g) {
  return g === "ok" ? t("يسمح بالاستخدام التجاري بشروط", "commercial use allowed, with conditions")
    : g === "nc" ? t("غير تجاري", "non-commercial")
    : g === "unknown" ? t("غير معروف", "unknown")
    : t("مخصص (بشروط الناشر)", "custom (publisher's own terms)");
}
function groupCount(g) { return filter(function (r) { return licGroup(r.li) === g; }).length; }

/* ---------- year helpers ---------- */
var SNAP_YEAR = META.snapshot_year;
var PARTIAL_YEAR = META.partial_year;
function yearsOf(recs) {
  var m = {};
  recs.forEach(function (r) { m[r.y] = (m[r.y] || 0) + 1; });
  return m;
}
function yearRange(recs) {
  var ys = recs.map(function (r) { return r.y; });
  return { y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
}
/* complete years only: the snapshot year is partial and is never compared as if full */
function completeYears() {
  var m = yearsOf(RECS), out = [];
  Object.keys(m).map(Number).sort(function (a, b) { return a - b; }).forEach(function (y) {
    if (y !== PARTIAL_YEAR) out.push(y);
  });
  return out;
}

/* ---------- fragments ---------- */
function provLine(txt) { return '<div class="prov">' + txt + "</div>"; }
function prov(fields, extra) {
  var s = nd(t("مسادر — كتالوج البيانات العربية", "Masader — Arabic data catalogue")) + " · " +
    esc(t("لقطة ", "snapshot ")) + nd(META.snapshot_date) + " · " +
    nd(String(N)) + " " + esc(t("سجلاً", "records"));
  if (fields) s += " · " + esc(t("الحقل: ", "field: ")) + nd(fields);
  if (extra) s += " · " + extra;
  return '<div class="prov">' + s + "</div>";
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv"' +
      (f[4] ? ' data-f="' + esc(f[4]) + '"' : "") + ">" + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (cell, i) {
      if (cell && typeof cell === "object" && cell.html !== undefined) h += "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.html + "</td>";
      else h += "<td" + (i > 0 ? ' class="num"' : "") + ">" + cell + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function bars(items, opts) {
  opts = opts || {};
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; })) || 1;
  var h = "";
  items.forEach(function (it) {
    h += '<div class="bar-row"><div class="bl" title="' + esc(it.label) + '">' + esc(it.label) + "</div>" +
      '<div class="bt"><div class="bf" style="width:' + ((it.v / hi) * 100).toFixed(1) + "%;background:" + (it.color || "var(--accent)") + '"></div></div>' +
      '<div class="bv">' + fmt(it.v, 0) + (opts.unit ? " " + esc(opts.unit) : "") + "</div></div>";
  });
  return h;
}
function splitBar(items) {
  var tot = items.reduce(function (s, x) { return s + x.v; }, 0) || 1;
  var h = '<div class="split" role="img" aria-label="' + esc(items.map(function (x) { return x.label + " " + x.v; }).join(", ")) + '">';
  items.forEach(function (x) {
    var w = (x.v / tot) * 100;
    if (w < 0.6) return;
    h += '<span style="width:' + w.toFixed(2) + "%;background:" + x.color + '">' + (w > 7 ? fmt(x.v, 0) : "") + "</span>";
  });
  return h + "</div>";
}
function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

/* ---------- charts (hand-written SVG, no libraries) ---------- */
var COLORS = ["#0d6b62", "#1f4e79", "#a9551a", "#6b4c9a", "#2b7a3d", "#8c2f39"];
function niceTicks(min, max, count) {
  var span = max - min;
  if (span <= 0) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(min / step) * step;
  for (; v <= max + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 330, ml = 56, mr = 18, mt = 16, mb = 36;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 1 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null && p[1] !== undefined) all.push(p[1]); }); });
  if (!all.length) return note(t("لا توجد بيانات للرسم.", "No data to plot."));
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.1 || Math.abs(hi) * 0.1 || 1;
  lo = Math.max(0, lo - pad); hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + (dec === 0 ? fmt(v, 0) : fmt(v, Math.abs(v) < 10 ? 1 : 0)) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 9) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="' +
      (yy === PARTIAL_YEAR ? "#a9551a" : "#5a6a76") + '">' + yy + "</text>";
  }
  lines.forEach(function (L) {
    var d = "", open = false;
    L.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined) { open = false; return; }
      d += (open ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
      open = true;
    });
    s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="' + (L.width || 2.2) + '"' +
      (L.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    L.pts.forEach(function (p) {
      if (p[1] === null || p[1] === undefined) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + (L.dot === false ? 0 : 2.6) + '" fill="' + L.color + '">' +
        "<title>" + esc(L.label + " · " + p[0] + ": " + fmt(p[1], dec)) + "</title></circle>";
    });
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function svgColumns(items, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 320, ml = 52, mr = 14, mt = 16, mb = 40;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; })) || 1;
  var ticks = niceTicks(0, hi, 4);
  hi = Math.max(hi, ticks[ticks.length - 1]);
  var bw = (W - ml - mr) / items.length;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    var y = mt + (1 - v / hi) * (H - mt - mb);
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#e4e9ec"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, 0) + "</text>";
  });
  items.forEach(function (it, i) {
    var h = (it.v / hi) * (H - mt - mb);
    var x = ml + i * bw + bw * 0.14, w = bw * 0.72;
    s += '<rect x="' + x.toFixed(1) + '" y="' + (H - mb - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(0, h).toFixed(1) +
      '" rx="2" fill="' + (it.partial ? "#c98a52" : (it.color || COLORS[0])) + '"><title>' + esc(it.label + ": " + fmt(it.v, 0)) + "</title></rect>";
    if (it.v > 0 && (items.length <= 26 || i % 2 === 0)) {
      s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - mb - h - 4).toFixed(1) + '" text-anchor="middle" font-size="9.5" fill="#2f404b">' + fmt(it.v, 0) + "</text>";
    }
    if (i % (items.length > 18 ? 2 : 1) === 0) {
      s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - mb + 15) + '" text-anchor="middle" font-size="10" fill="' +
        (it.partial ? "#a9551a" : "#5a6a76") + '">' + esc(it.year) + "</text>";
    }
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 0 : opts.dec;
  var W = 940, rowH = 30, ml = opts.ml || 190, mr = 110, mt = 8, mb = 26;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; })) || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 6, w = Math.max(1, (it.v / hi) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 14) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + (it.color || COLORS[0]) + '"><title>' +
      esc(it.label + " · " + fmt(it.v, dec) + (it.note ? " · " + it.note : "")) + "</title></rect>";
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 14) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      (it.note ? ' <tspan fill="#5a6a76" font-size="10.5">' + esc(it.note) + "</tspan>" : "") + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(lines) {
  var h = '<div class="legend">';
  lines.forEach(function (L) {
    h += '<span><i style="background:' + L.color + (L.dash ? ";background:repeating-linear-gradient(90deg," + L.color + " 0 5px,transparent 5px 9px)" : "") + '"></i>' + esc(L.label) + "</span>";
  });
  return h + "</div>";
}
