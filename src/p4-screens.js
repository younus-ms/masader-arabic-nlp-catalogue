/* ============================================================================
   Part 4 of 6: the screens — overview, series, comparison, simulation.
   ========================================================================== */
var TABS = [
  { id: "overview", ar: "نظرة عامة", en: "Overview" },
  { id: "series", ar: "السلاسل الزمنية", en: "Time series" },
  { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
  { id: "simulate", ar: "محاكاة", en: "Simulation" },
  { id: "analyses", ar: "التحليلات المرقّمة", en: "Numbered analyses" },
  { id: "sources", ar: "المصادر والمنهج", en: "Sources and method" }
];
var SECS = [];
var ANA = [];
var ERRORS = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

var state = {
  screen: "overview",
  metric: "count",
  from: null,
  dim: "dialect",
  simBasis: 5,
  simHorizon: 2030,
  anaQ: "",
  jump: null
};

/* ---------------- overview ---------------- */
function egyRecords() { return filter(namesEGY); }
function egyDialectOnly() { return filter(function (r) { return r.d === "Egypt"; }); }

function kpiCard(o) {
  return '<div class="card kpi' + (o.small ? " small" : "") + '">' +
    '<div class="n">' + o.label + "</div>" +
    '<div class="v">' + o.value + (o.unit ? '<span class="u">' + o.unit + "</span>" : "") + "</div>" +
    provLine(o.prov) + (o.ex ? '<div class="explain">' + o.ex + "</div>" : "") + "</div>";
}

function overviewKpis() {
  var eg = egyDialectOnly(), egAll = egyRecords();
  var egAff = filter(egyAff), egProv = filter(egyProvider);
  var hrs = sumUnit(RECS, "hours");
  var tasks = countBy(RECS, function (r) { return r.tk; });
  var nc = groupCount("nc"), free = filter(function (r) { return r.ac === "Free"; }).length;
  var yr = yearRange(RECS);
  return [
    { label: t("بيانات في الكتالوج", "datasets in the catalogue"), value: fmt(N, 0),
      unit: t("سجل", "records"), prov: t("كل السجلات · لقطة ", "all records · snapshot ") + META.snapshot_date,
      ex: fieldEx("Year") },
    { label: t("لهجتها مصر", "dialect is Egypt"), value: fmt(eg.length, 0), unit: t("سجل", "records"),
      prov: t("حقل Dialect = Egypt · ", "field Dialect = Egypt · ") + pct(share(eg.length, N), 1),
      ex: ex("method:egypt-definition") },
    { label: t("بيسمّوا مصر لهجة فرعية", "name Egypt as a sub-dialect"), value: fmt(egAll.length, 0), unit: t("سجل", "records"),
      prov: t("Dialect أو اللهجات الفرعية · ", "Dialect or dialect subsets · ") + pct(share(egAll.length, N), 1),
      ex: ex("method:egypt-definition") },
    { label: t("لمؤسسات مصرية", "with an Egyptian institution"), value: fmt(egAff.length, 0), unit: t("سجل", "records"),
      prov: t("انتماء المؤلفين · ", "author affiliations · ") + t("ومزوّد مصري ", "Egyptian provider ") + nd(String(egProv.length)),
      ex: fieldEx("Affiliations") },
    { label: t("مهام مختلفة", "distinct tasks"), value: fmt(tasks.length, 0), unit: t("مهمة", "tasks"),
      prov: t("حقل Tasks", "field Tasks"), ex: fieldEx("Tasks") },
    { label: t("ساعات صوت", "hours of audio"), value: fmt(hrs.sum, 0), unit: t("ساعة", "hours"),
      prov: t("حقل Volume بوحدة hours · ", "field Volume in hours · ") + nd(String(hrs.n)) + t(" سجلاً", " records"),
      ex: fieldEx("Volume") },
    { label: t("تراخيص غير تجارية", "non-commercial licences"), value: fmt(nc, 0), unit: t("سجل", "records"),
      prov: t("حقل License · ", "field License · ") + pct(share(nc, N), 1), ex: ex("method:licences") },
    { label: t("مجاني الوصول", "free to access"), value: fmt(free, 0), unit: t("سجل", "records"),
      prov: t("حقل Access = Free · ", "field Access = Free · ") + pct(share(free, N), 1), ex: fieldEx("Access") }
  ];
}

function overviewFacts() {
  var out = [];
  var ym = yearsOf(RECS), yrs = Object.keys(ym).map(Number).sort(function (a, b) { return a - b; });
  var lastFull = yrs.filter(function (y) { return y !== PARTIAL_YEAR; }).pop();
  var top = null;
  yrs.forEach(function (y) { if (!top || ym[y] > ym[top]) top = y; });
  var y2001 = ym[2001] || 0;
  out.push(t("أكبر سنة نشر في الكتالوج هي " + nd(String(top)) + " بـ " + nd(fmt(ym[top], 0)) + " سجلاً، أي " + pct(share(ym[top], N), 1) + " من الكتالوج كله.",
             "The largest publication year is " + nd(String(top)) + " with " + nd(fmt(ym[top], 0)) + " records, " + pct(share(ym[top], N), 1) + " of the whole catalogue."));
  out.push(t("أول سنة فيها تسجيل هي " + nd(String(yrs[0])) + " بـ " + nd(String(ym[yrs[0]])) + " سجلاً، وآخر سنة كاملة " + nd(String(lastFull)) + " بـ " + nd(fmt(ym[lastFull], 0)) + " سجلاً.",
             "The first year with any record is " + nd(String(yrs[0])) + " with " + nd(String(ym[yrs[0]])) + " records, and the last complete year, " + nd(String(lastFull)) + ", has " + nd(fmt(ym[lastFull], 0)) + "."));
  var eg = egyDialectOnly();
  var egyByYear = yearsOf(eg);
  var egRecent = eg.filter(function (r) { return r.y >= lastFull - 4 && r.y <= lastFull; }).length;
  var allRecent = RECS.filter(function (r) { return r.y >= lastFull - 4 && r.y <= lastFull; }).length;
  out.push(t("من كل " + nd(String(allRecent)) + " سجلاً في آخر 5 سنوات كاملة (" + nd(String(lastFull - 4)) + "–" + nd(String(lastFull)) + ")، " + nd(String(egRecent)) + " سجلاً لهجتها مصر، أي " + pct(share(egRecent, allRecent), 1) + ".",
             "Of the " + nd(String(allRecent)) + " records from the last five complete years (" + nd(String(lastFull - 4)) + "–" + nd(String(lastFull)) + "), " + nd(String(egRecent)) + " have Egypt as their dialect, " + pct(share(egRecent, allRecent), 1) + "."));
  var yr = yearRange(RECS);
  out.push(t("سنة اللقطة " + nd(String(PARTIAL_YEAR)) + " فيها " + nd(String(ym[PARTIAL_YEAR] || 0)) + " سجلاً فقط لأنها سنة جزئية، ومقارنتها بسنة كاملة بتنتج تراجعاً وهمياً. نطاق النشر في الكتالوج: " + nd(String(yr.y0)) + "–" + nd(String(yr.y1)) + ".",
             "The snapshot year " + nd(String(PARTIAL_YEAR)) + " holds only " + nd(String(ym[PARTIAL_YEAR] || 0)) + " records because it is partial, and comparing it with a complete year produces a fake decline. The catalogue's publication range is " + nd(String(yr.y0)) + "–" + nd(String(yr.y1)) + "."));
  return out;
}

function viewOverview() {
  var h = "<h2>" + t("مسادر في أرقام", "Masader in numbers") + "</h2>" +
    '<p class="lede">' + t("كتالوج البيانات العربية: كام بيانات فيه، كام منها عن مصر، وإزاي النشر اتغير سنة بسنة. كل رقم جنبه اسم مؤشره وسنته.",
      "The Arabic data catalogue: how many datasets it holds, how many are about Egypt, and how publishing changed year by year. Every figure carries its indicator and year.") + "</p>" +
    ex("screen:overview");
  h += '<div class="tagline">' +
    '<span class="tag eg">' + t("مصر أولاً", "Egypt first") + "</span>" +
    '<span class="tag">' + t("لقطة ", "snapshot ") + nd(META.snapshot_date) + "</span>" +
    '<span class="tag">' + nd(String(N)) + " " + t("سجلاً", "records") + "</span>" +
    '<span class="tag warn">' + t("سنة ", "year ") + nd(String(PARTIAL_YEAR)) + t(" جزئية", " partial") + "</span>" +
    '<span class="tag">' + t("بدون إنترنت", "fully offline") + "</span></div>";

  h += '<div class="grid g4">' + overviewKpis().map(kpiCard).join("") + "</div>";

  h += '<div class="card"><h3>' + t("أربع جمل محسوبة من الأرقام", "Four sentences computed from the numbers") + "</h3>" +
    '<ul class="plain">' + overviewFacts().map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
    cap(t("كل جملة محسوبة من اللقطة المخزّنة. مفيش استنتاج عن الأسباب، ومفيش مقارنة بين حقلين مختلفين.",
          "Each sentence is computed from the stored snapshot. None infers a cause, and none compares two different fields.")) + "</div>";

  /* datasets per year */
  var ym = yearsOf(RECS);
  var items = Object.keys(ym).map(Number).sort(function (a, b) { return a - b; }).map(function (y) {
    return { label: String(y), year: y, v: ym[y], partial: y === PARTIAL_YEAR };
  });
  h += '<div class="card"><h3>' + t("البيانات المنشورة في كل سنة", "Datasets published each year") +
    ' <span class="hint">' + t("حقل Year · عدد السجلات", "field Year · record count") + "</span></h3>" +
    svgColumns(items, { aria: t("عدد البيانات في السنة", "datasets per year") }) +
    legend([{ label: t("سنة كاملة", "complete year"), color: COLORS[0] }, { label: t("سنة اللقطة (جزئية)", "snapshot year (partial)"), color: "#c98a52" }]) +
    cap(t("العدد لكل سنة نشر من " + items[0].year + " إلى " + PARTIAL_YEAR + ". العمود الفاتح هو سنة اللقطة، وفيها السجلات المسجّلة لغاية يوم اللقطة فقط، فمقارنتها بسنة كاملة غلط.",
          "Counts per publication year from " + items[0].year + " to " + PARTIAL_YEAR + ". The lighter column is the snapshot year, holding only the records entered up to the snapshot day, so comparing it with a complete year is wrong.")) +
    ex("chart:overview-years") + "</div>";

  /* coverage table */
  var cum = 0;
  var rows = items.map(function (it) {
    cum += it.v;
    var eg = egyDialectOnly().filter(function (r) { return r.y === it.year; }).length;
    return [nd(String(it.year)) + (it.year === PARTIAL_YEAR ? '<span class="flag partial">' + t("جزئية", "partial") + "</span>" : ""),
      { html: fmt(it.v, 0), cls: "num" }, { html: pct(share(it.v, N), 1), cls: "num" },
      { html: fmt(cum, 0), cls: "num" }, { html: fmt(eg, 0), cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("التغطية سنة بسنة", "Coverage year by year") + "</h3>" +
    tbl([t("سنة النشر", "Publication year"), t("عدد البيانات", "Datasets"), t("نسبتها", "Share"),
         t("التراكمي", "Running total"), t("منها لهجتها مصر", "of which dialect Egypt")], rows) +
    cap(t("محسوب من حقلي Year وDialect. مفيش سنة ناقصة بين " + items[0].year + " و" + PARTIAL_YEAR + ": كل سنة فيها سجل واحد على الأقل. السنوات قبل " + items[0].year + " مش أصفار، هي خارج نطاق الكتالوج ومش مسجّلة.",
          "Computed from the Year and Dialect fields. No year is missing between " + items[0].year + " and " + PARTIAL_YEAR + ": every year has at least one record. Years before " + items[0].year + " are not zeros, they lie outside the catalogue and are unrecorded.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download the coverage CSV") + "</button></div></div>";

  /* Egypt first block */
  var egd = egyDialectOnly();
  var egForm = countBy(egd, function (r) { return r.f; });
  var egTasks = countBy(egd, function (r) { return r.tk; }).slice(0, 6);
  h += '<div class="card"><h3>' + t("مصر في سطرين", "Egypt in two lines") + "</h3>" +
    '<div class="duo"><div>' +
    '<div class="mini">' + t("شكل بيانات مصر", "Egypt's datasets by form") + "</div>" +
    splitBar(egForm.map(function (x, i) { return { label: formName(x.k), v: x.n, color: COLORS[i % COLORS.length] }; })) +
    '<div class="prov">' + egForm.map(function (x) { return esc(formName(x.k)) + ": " + x.n; }).join(" · ") + "</div></div><div>" +
    '<div class="mini">' + t("أكبر مهام بيانات مصر", "Egypt's largest tasks") + "</div>" +
    bars(egTasks.map(function (x) { return { label: taskName(x.k), v: x.n }; })) + "</div></div>" +
    cap(t("حقل Dialect = Egypt فقط (" + egd.length + " سجلاً)؛ السجلات المختلطة مش محسوبة لمصر. التفاصيل في قسم «مصر أولاً» من التحليلات.",
          "Dialect = Egypt only (" + egd.length + " records); mixed records are not counted as Egypt. Detail sits in the “Egypt first” analysis section.")) +
    ex("method:egypt-definition") + "</div>";
  return h;
}

/* ---------------- series ---------------- */
var METRICS = [
  { id: "count", ar: "عدد البيانات في السنة", en: "datasets per year" },
  { id: "cum", ar: "العدد التراكمي", en: "running total" },
  { id: "text", ar: "الشكل: نص", en: "form: text" },
  { id: "audio", ar: "الشكل: صوت", en: "form: audio" },
  { id: "egy", ar: "لهجتها مصر", en: "dialect Egypt" },
  { id: "egaff", ar: "بمؤسسة مصرية", en: "Egyptian institution" },
  { id: "ar", ar: "اللغة: عربي فقط", en: "language: Arabic only" },
  { id: "multi", ar: "اللغة: متعدد اللغات", en: "language: multilingual" },
  { id: "nc", ar: "ترخيص غير تجاري", en: "non-commercial licence" },
  { id: "hours", ar: "ساعات صوت منشورة", en: "audio hours published" }
];
function metricLabel(id) {
  for (var i = 0; i < METRICS.length; i++) if (METRICS[i].id === id) return t(METRICS[i].ar, METRICS[i].en);
  return id;
}
function metricPick(r, id) {
  switch (id) {
    case "text": return r.f === "text";
    case "audio": return r.f === "audio";
    case "egy": return r.d === "Egypt";
    case "egaff": return egyAff(r);
    case "ar": return r.l === 0;
    case "multi": return r.l === 1;
    case "nc": return licGroup(r.li) === "nc";
    default: return true;
  }
}
function metricSeries(id) {
  var ym = yearsOf(RECS), out = [], run = 0;
  var yrs = Object.keys(ym).map(Number).sort(function (a, b) { return a - b; });
  yrs.forEach(function (y) {
    var v;
    if (id === "count") v = ym[y];
    else if (id === "cum") { run += ym[y]; v = run; }
    else if (id === "hours") v = sumUnit(RECS.filter(function (r) { return r.y === y; }), "hours").sum;
    else v = RECS.filter(function (r) { return r.y === y && metricPick(r, id); }).length;
    out.push({ year: y, v: v });
  });
  return out;
}
function viewSeries() {
  var id = state.metric;
  var all = metricSeries(id);
  var y0 = all[0].year, y1 = all[all.length - 1].year;
  var from = state.from && state.from >= y0 ? state.from : y0;
  var pts = all.filter(function (p) { return p.year >= from; }).map(function (p) { return [p.year, p.v]; });
  var dec = id === "hours" ? 0 : 0;
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مقياساً وشوفه سنة بسنة من " + y0 + " لـ " + y1 + ". الخط بيقف عند السنة اللي مفيهاش رقم ويكمل بعدها.",
      "Pick a measure and follow it year by year from " + y0 + " to " + y1 + ". The line stops at a year with no number and resumes after it.") + "</p>" + ex("screen:series");
  var startOpts = [y0].concat([2005, 2010, 2015, 2020, 2022].filter(function (y) { return y > y0 && y < y1; }));
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="metSel">' + t("المقياس", "Measure") + '</label><select id="metSel">' +
    METRICS.map(function (m) { return '<option value="' + m.id + '"' + (m.id === id ? " selected" : "") + ">" + esc(t(m.ar, m.en)) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    startOpts.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:metric") + ex("ctl:fromyear") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + esc(metricLabel(id)) + " · " +
    esc(t("حقل ", "field ") + (id === "hours" ? "Volume (hours)" : id === "cum" || id === "count" ? "Year" : "Year + " + (id === "nc" ? "License" : id === "ar" || id === "multi" ? "Language" : id === "text" || id === "audio" ? "Form" : id === "egy" ? "Dialect" : "Affiliations"))) +
    " · " + nd(META.snapshot_date) + "</span></div>" +
    legend([{ label: metricLabel(id), color: COLORS[0] }]) +
    svgLine([{ label: metricLabel(id), color: COLORS[0], pts: pts }], { y0: from, y1: y1, dec: dec, aria: metricLabel(id) }) +
    cap(t("مقياس: " + esc(metricLabel(id)) + " · من " + from + " إلى " + y1 + " · حقل " + (id === "hours" ? "Volume" : "Year") + " · لقطة " + META.snapshot_date + ". سنة " + PARTIAL_YEAR + " جزئية ومعلّمة بلون مختلف على المحور.",
          "Measure: " + esc(metricLabel(id)) + " · " + from + " to " + y1 + " · field " + (id === "hours" ? "Volume" : "Year") + " · snapshot " + META.snapshot_date + ". The year " + PARTIAL_YEAR + " is partial and marked in a different colour on the axis.")) +
    ex("chart:series") + "</div>";

  var rows = pts.map(function (p) {
    var prev = null;
    for (var i = 0; i < pts.length; i++) if (pts[i][0] === p[0] - 1) prev = pts[i][1];
    return [nd(String(p[0])) + (p[0] === PARTIAL_YEAR ? '<span class="flag partial">' + t("جزئية", "partial") + "</span>" : ""),
      { html: fmt(p[1], dec), cls: "num" },
      { html: prev === null ? "—" : sgn(p[1] - prev, dec), cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" +
    tbl([t("السنة", "Year"), esc(metricLabel(id)), t("التغير عن السنة السابقة", "Change on the previous year")], rows) +
    ex("table:series") +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series as CSV") + "</button></div></div>";

  /* gaps note */
  var gaps = [];
  for (var y = from; y <= y1; y++) {
    var found = false;
    for (var i = 0; i < all.length; i++) if (all[i].year === y) found = true;
    if (!found) gaps.push(y);
  }
  h += note(gaps.length
    ? t("سنوات ناقصة داخل المدى ولم تُملأ ولم تُقدَّر: " + gaps.join(", ") + ".",
        "Missing years inside the range, not filled and not estimated: " + gaps.join(", ") + ".")
    : t("مفيش سنة ناقصة بين " + from + " و" + y1 + ": كل سنة فيها سجل واحد على الأقل. السنة اللي مفيهاش سجلات في مقياس معيّن بتظهر بصفر حقيقي لأن العدّ نفسه هو القياس (عدد سجلات)، مش قياس فيزيائي.",
        "No year is missing between " + from + " and " + y1 + ": every year has at least one record. A year with no records on a particular measure shows a real zero, because the count itself is the measurement (a number of records), not a physical reading."));
  return h;
}

/* ---------------- comparison ---------------- */
var DIMS = [
  { id: "dialect", ar: "اللهجة / الدولة", en: "dialect / country" },
  { id: "form", ar: "الشكل", en: "form" },
  { id: "access", ar: "الوصول", en: "access" },
  { id: "licgroup", ar: "مجموعة الترخيص", en: "licence group" },
  { id: "domain", ar: "الموضوع", en: "domain" },
  { id: "task", ar: "المهمة", en: "task" },
  { id: "host", ar: "الاستضافة", en: "host" }
];
var CMP_COUNTRIES = ["Egypt", "Saudi Arabia", "Morocco", "Jordan", "Algeria", "Tunisia"];
function dimValues(id) {
  switch (id) {
    case "dialect": return COUNTRIES.concat(REGIONS, NONCOUNTRY);
    case "form": return ["text", "audio", "images", "videos"];
    case "access": return ["Free", "Upon-Request", "With-Fee"];
    case "licgroup": return ["ok", "nc", "unknown", "custom"];
    case "domain": return countBy(RECS, function (r) { return r.dom; }).slice(0, 14).map(function (x) { return x.k; });
    case "task": return countBy(RECS, function (r) { return r.tk; }).slice(0, 14).map(function (x) { return x.k; });
    case "host": return countBy(RECS, function (r) { return r.h; }).slice(0, 12).map(function (x) { return x.k; });
    default: return [];
  }
}
function dimLabel(id, k) {
  switch (id) {
    case "dialect": return dialectName(k);
    case "form": return formName(k);
    case "access": return accessName(k);
    case "licgroup": return groupLabel(k);
    case "domain": return domainName(k);
    case "task": return taskName(k);
    case "host": return hostName(k);
    default: return String(k);
  }
}
function dimMatch(id, r, k) {
  switch (id) {
    case "dialect": return r.d === k;
    case "form": return r.f === k;
    case "access": return r.ac === k;
    case "licgroup": return licGroup(r.li) === k;
    case "domain": return (r.dom || []).indexOf(k) >= 0;
    case "task": return (r.tk || []).indexOf(k) >= 0;
    case "host": return r.h === k;
    default: return false;
  }
}
function viewCompare() {
  var dim = state.dim, vals = dimValues(dim);
  var h = "<h2>" + t("مقارنة الدول والأقاليم", "Country and region comparison") + "</h2>" +
    '<p class="lede">' + t("مصر جنب الدول العربية التانية في نفس البُعد. كل رقم بيقول حده وسنة الوسيط اللي وراه.",
      "Egypt beside the other Arabic countries on the same dimension. Every number states its count and the median publication year behind it.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' +
    t("اختيار البُعد", "Dimension choice") + '</div><div class="ctl-row"><div class="fld"><label for="dimSel">' +
    t("البُعد", "Dimension") + '</label><select id="dimSel">' +
    DIMS.map(function (d) { return '<option value="' + d.id + '"' + (d.id === dim ? " selected" : "") + ">" + esc(t(d.ar, d.en)) + "</option>"; }).join("") +
    "</select></div></div><div class=\"ctl-notes\">" + ex("ctl:dim") + ex("ctl:export") + "</div></div></div>";

  if (dim === "dialect") {
    var rowsD = vals.map(function (k) {
      var main = filter(function (r) { return r.d === k; });
      var sub = filter(function (r) { return inSubsetsOnly(r, k); });
      var med = main.length ? median(main.map(function (r) { return r.y; })) : null;
      var nc = main.filter(function (r) { return licGroup(r.li) === "nc"; }).length;
      return { k: k, main: main.length, sub: sub.length, med: med, nc: nc };
    });
    h += '<div class="card"><h3>' + t("عدد البيانات لكل لهجة", "Datasets per dialect") +
      ' <span class="hint">' + t("حقل Dialect · لقطة " + META.snapshot_date, "field Dialect · snapshot " + META.snapshot_date) + "</span></h3>" +
      svgBars(rowsD.map(function (r) {
        return { label: dimLabel("dialect", r.k), v: r.main, color: r.k === "Egypt" ? COLORS[0] : (REGIONS.indexOf(r.k) >= 0 || NONCOUNTRY.indexOf(r.k) >= 0 ? "#8695a0" : COLORS[1]) };
      }), { aria: t("عدد البيانات لكل لهجة", "datasets per dialect") }) +
      legend([{ label: t("مصر", "Egypt"), color: COLORS[0] }, { label: t("دول عربية أخرى", "other Arabic countries"), color: COLORS[1] }, { label: t("إقليم أو فصحى أو مختلط", "region, standard or mixed"), color: "#8695a0" }]) +
      cap(t("العمود هو عدد السجلات اللي حقل لهجتها القيمة دي بالحرف. السجلات المختلطة واللهجات الإقليمية معروضة بلون رمادي لأنها مش دولة، ومش بتُحسب لمصر ولا لأي دولة.",
            "The bar is the number of records whose Dialect field is literally that value. Mixed records and regional dialects are grey because they are not a country, and are never counted for Egypt or any country.")) +
      ex("chart:compare") + "</div>";
    h += '<div class="card"><h3>' + t("نفس الأرقام بالتفصيل", "The same numbers in detail") + "</h3>" +
      tbl([t("اللهجة / الدولة", "Dialect / country"), t("حقل اللهجة", "Dialect field"),
           t("كلهجة فرعية", "as sub-dialect"), t("سنة الوسيط", "median year"), t("غير تجاري", "non-commercial")],
        rowsD.map(function (r) {
          return [esc(dimLabel("dialect", r.k)) + (r.k === "Egypt" ? '<span class="flag ok">' + t("أولاً", "first") + "</span>" : ""),
            { html: fmt(r.main, 0), cls: "num" }, { html: fmt(r.sub, 0), cls: "num" },
            { html: r.med === null ? "—" : fy(r.med), cls: "num" }, { html: fmt(r.nc, 0), cls: "num" }];
        })) +
      cap(t("«سنة الوسيط» هي وسيط سنة نشر السجلات في الصف، وبتختلف من صف لصف، فالأرقام مش كلها من سنة واحدة. «كلهجة فرعية» عدد السجلات اللي بتسمّي اللهجة دي جوه قائمة لهجاتها الفرعية ولهجتها الأساسية حاجة تانية.",
            "The median year is the middle publication year of that row's records and differs row by row, so the numbers do not all come from one year. “As sub-dialect” counts records that name that dialect inside their sub-dialect list while their main dialect is something else.")) +
      ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
      t("تنزيل المقارنة CSV", "Download the comparison CSV") + "</button></div></div>";
  } else {
    var head = [t("القيمة", "Value"), t("الكتالوج كله", "Whole catalogue")].concat(CMP_COUNTRIES.map(function (c) { return esc(dialectName(c)); }));
    var rows2 = vals.map(function (k) {
      var base = filter(function (r) { return dimMatch(dim, r, k); });
      var cells = [esc(dimLabel(dim, k)), { html: fmt(base.length, 0), cls: "num" }];
      CMP_COUNTRIES.forEach(function (c) {
        cells.push({ html: fmt(base.filter(function (r) { return r.d === c; }).length, 0), cls: "num" });
      });
      return cells;
    });
    h += '<div class="card"><h3>' + t("التوزيع الكامل", "The full distribution") + "</h3>" +
      svgBars(vals.map(function (k) {
        return { label: dimLabel(dim, k), v: filter(function (r) { return dimMatch(dim, r, k); }).length };
      }), { aria: dimLabel(dim, vals[0]) }) +
      cap(t("عدد السجلات اللي بتطابق القيمة دي في حقل «" + esc(t(DIMS.filter(function (d) { return d.id === dim; })[0].ar, DIMS.filter(function (d) { return d.id === dim; })[0].en)) + "»، لقطة " + META.snapshot_date + ".",
            "The number of records matching that value in the “" + esc(t(DIMS.filter(function (d) { return d.id === dim; })[0].ar, DIMS.filter(function (d) { return d.id === dim; })[0].en)) + "” field, snapshot " + META.snapshot_date + ".")) +
      ex("chart:compare") + "</div>";
    h += '<div class="card"><h3>' + t("نفس التوزيع مقسوماً على الدول", "The same distribution split by country") + "</h3>" +
      tbl(head, rows2) +
      cap(t("الأعمدة بعد «الكتالوج كله» بتعدّ سجلات كل دولة داخل القيمة دي، بالاعتماد على حقل اللهجة. المجموع الرأسي ممكن يطلع أقل من الإجمالي لأن السجلات المختلطة والفصحى مش تابعة لدولة.",
            "The columns after “whole catalogue” count each country's records inside that value, using the Dialect field. A column total can fall short of the row total because mixed and standard-Arabic records belong to no country.")) +
      ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
      t("تنزيل المقارنة CSV", "Download the comparison CSV") + "</button></div></div>";
  }
  return h;
}

/* ---------------- simulation ---------------- */
function simBasisYears(k) {
  var cy = completeYears();
  return cy.slice(Math.max(0, cy.length - k));
}
function simModel(k, horizon) {
  var ym = yearsOf(RECS);
  var base = simBasisYears(k);
  var adds = base.map(function (y) { return ym[y] || 0; });
  var cum = 0;
  Object.keys(ym).map(Number).forEach(function (y) { if (y <= PARTIAL_YEAR - 1) cum += ym[y]; });
  var lastComplete = PARTIAL_YEAR - 1;
  var m = mean(adds), lo = Math.min.apply(null, adds), hi = Math.max.apply(null, adds);
  var pts = [{ year: lastComplete, v: cum }];
  for (var y = lastComplete + 1; y <= horizon; y++) {
    var step = y - lastComplete;
    pts.push({ year: y, v: cum + m * step, lo: cum + lo * step, hi: cum + hi * step });
  }
  return { base: base, adds: adds, mean: m, lo: lo, hi: hi, cum: cum, lastComplete: lastComplete, pts: pts };
}
function viewSimulate() {
  var k = state.simBasis, horizon = state.simHorizon;
  var M = simModel(k, horizon);
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: آخر عدد مقاس في سنة كاملة، ومعدل إضافة محسوب من سنوات كاملة، والنتيجة معادلة ظاهرة. الأرقام المقاسة والمتوقعة مفصولة.",
      "Not a forecast. It is arithmetic: the last measured count in a complete year, an addition rate computed from complete years, and the result as a visible formula. Measured and projected figures are kept apart.") + "</p>" + ex("screen:simulate");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المحاكاة", "Simulation settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld"><label for="simBasis">' + t("أساس المعدل", "Rate basis") + '</label><select id="simBasis">' +
    [3, 5, 10].filter(function (x) { return x <= completeYears().length; }).map(function (x) {
      return '<option value="' + x + '"' + (x === k ? " selected" : "") + ">" + t("آخر " + x + " سنوات كاملة", "last " + x + " complete years") + "</option>";
    }).join("") + "</select></div>" +
    '<div class="fld"><label for="simHorizon">' + t("لسنة", "Until") + '</label><select id="simHorizon">' +
    [2027, 2028, 2029, 2030, 2032, 2035].map(function (y) {
      return '<option value="' + y + '"' + (y === horizon ? " selected" : "") + ">" + y + "</option>";
    }).join("") + "</select></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:simbasis") + ex("ctl:simhorizon") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + t("الأساس: ", "basis: ") + M.base.map(function (y) { return nd(String(y)) + " (" + M.adds[M.base.indexOf(y)] + ")"; }).join(" · ") +
    " · " + t("آخر سنة كاملة: ", "last complete year: ") + nd(String(M.lastComplete)) + " · " + t("حقل Year", "field Year") + "</span></div>";

  var meas = [], proj = [], lo = [], hi = [];
  for (var y = RECS[0] && M.lastComplete - 24; y <= M.lastComplete; y++) {
    var ym = yearsOf(RECS), run = 0;
    Object.keys(ym).map(Number).forEach(function (yy) { if (yy <= y) run += ym[yy]; });
    meas.push([y, run]);
  }
  M.pts.forEach(function (p) {
    if (p.year > M.lastComplete) { proj.push([p.year, p.v]); lo.push([p.year, p.lo]); hi.push([p.year, p.hi]); }
  });
  proj.unshift(meas[meas.length - 1]);
  lo.unshift(meas[meas.length - 1]);
  hi.unshift(meas[meas.length - 1]);
  var lines = [
    { label: t("مقاس", "Measured"), color: COLORS[0], pts: meas },
    { label: t("حساب بالمعدل المتوسط", "arithmetic at the mean rate"), color: COLORS[2], pts: proj, dash: true },
    { label: t("حد أعلى", "upper bound"), color: "#c98a52", pts: hi, dash: true, width: 1.4, dot: false },
    { label: t("حد أدنى", "lower bound"), color: "#c98a52", pts: lo, dash: true, width: 1.4, dot: false }
  ];
  h += legend(lines) + svgLine(lines, { y0: meas[0][0], y1: horizon, dec: 0, aria: t("العدد التراكمي", "running total") }) +
    cap(t("الخط المتصل عدد مقاس من السجلات؛ الخطوط المتقطعة حساب من المعدل اللي في الجدول تحت. سنة " + PARTIAL_YEAR + " مستبعدة من الأساس لأنها جزئية.",
          "The solid line is measured record counts; the dashed lines are arithmetic from the rate in the table below. The year " + PARTIAL_YEAR + " is excluded from the basis because it is partial.")) +
    ex("chart:sim") + "</div>";

  var end = M.pts[M.pts.length - 1];
  h += '<div class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>" +
    formula("count(" + horizon + ") = count(" + M.lastComplete + ") + g × (" + horizon + " − " + M.lastComplete + ")\n" +
      "count(" + M.lastComplete + ") = " + fmt(M.cum, 0) + "   (measured, cumulative)\n" +
      "g = mean(" + M.base.join(", ") + ") = mean(" + M.adds.join(", ") + ") = " + M.mean.toFixed(2) + " datasets per year\n" +
      "count(" + horizon + ") = " + fmt(M.cum, 0) + " + " + M.mean.toFixed(2) + " × " + (horizon - M.lastComplete) + " = " + fmt(end.v, 0) + "\n" +
      "bounds: " + fmt(end.lo, 0) + " to " + fmt(end.hi, 0) + "   (g = " + M.lo + " to " + M.hi + ")") +
    '<ul class="assump">' +
    '<li><span class="k">' + t("نقطة البداية", "Starting point") + '</span><span class="val">' + fmt(M.cum, 0) + " " +
      t("سجلاً تراكمياً حتى نهاية ", "cumulative records to the end of ") + M.lastComplete + " (" + t("مقاس", "measured") + ")</span></li>" +
    '<li><span class="k">' + t("المعدل", "Rate") + '</span><span class="val">' + M.mean.toFixed(2) + " " + t("سجلاً في السنة", "records per year") +
      " = " + nd(M.adds.join(" + ") + " ÷ " + M.adds.length) + "</span></li>" +
    '<li><span class="k">' + t("الأفق", "Horizon") + '</span><span class="val">' + horizon + " (" + (horizon - M.lastComplete) + " " + t("سنة بعد آخر سنة كاملة", "years after the last complete year") + ")</span></li>" +
    '<li><span class="k">' + t("الناتج", "Result") + '</span><span class="val">' + fmt(end.v, 0) + " " + t("سجلاً", "records") +
      " (" + t("محسوب", "computed") + "), " + t("بين ", "between ") + fmt(end.lo, 0) + " و" + fmt(end.hi, 0) + "</span></li>" +
    '<li><span class="k">' + t("الافتراض", "Assumption") + '</span><span class="val">' +
      t("إضافات الكتالوج في المستقبل زي متوسط آخر " + k + " سنوات كاملة. ده افتراض، مش قياس، ولو الكتالوج وقف عن الاستقبال النتيجة غلط.",
        "future additions match the mean of the last " + k + " complete years. That is an assumption, not a measurement, and if the catalogue stops accepting entries the result is wrong.") + "</span></li>" +
    "</ul>" +
    concl(t("بمعدل " + M.mean.toFixed(1) + " سجلاً في السنة، الكتالوج يوصل حوالي " + nd(fmt(end.v, 0)) + " سجلاً في " + nd(String(horizon)) + "، بين " + nd(fmt(end.lo, 0)) + " و" + nd(fmt(end.hi, 0)) + ". الرقم ده حساب على معدل معلن، ومفيش فيه أي بيانات جديدة.",
            "At " + M.mean.toFixed(1) + " records a year the catalogue reaches about " + nd(fmt(end.v, 0)) + " records in " + nd(String(horizon)) + ", between " + nd(fmt(end.lo, 0)) + " and " + nd(fmt(end.hi, 0)) + ". That is arithmetic on a stated rate, with no new data behind it.")) + "</div>";

  /* projection table */
  var trows = M.pts.map(function (p) {
    var isProj = p.year > M.lastComplete;
    return [nd(String(p.year)) + (isProj ? '<span class="flag partial">' + t("محسوب", "computed") + "</span>" : '<span class="flag ok">' + t("مقاس", "measured") + "</span>"),
      { html: fmt(p.v, 0), cls: "num" },
      { html: isProj ? fmt(p.lo, 0) : "—", cls: "num" },
      { html: isProj ? fmt(p.hi, 0) : "—", cls: "num" },
      { html: isProj ? fmt(p.v - M.cum, 0) : "—", cls: "num" }];
  });
  h += '<div class="card"><h3>' + t("الجدول: مقاس ومحسوب", "The table: measured and computed") + "</h3>" +
    tbl([t("السنة", "Year"), t("العدد التراكمي", "Running total"), t("حد أدنى", "Lower bound"), t("حد أعلى", "Upper bound"),
         t("الزيادة عن سنة الأساس", "Increase on the base year")], trows) +
    cap(t("السنة " + M.lastComplete + " هي الوحيدة المقاسة في الجدول؛ الباقي حساب. الأرقام المحسوبة معلّمة عشان محدش ينقلها كأنها منشورة.",
          "Only " + M.lastComplete + " is measured in this table; the rest is arithmetic. Computed rows are flagged so nobody carries them as published figures.")) +
    ex("table:series") + "</div>";
  return h;
}
