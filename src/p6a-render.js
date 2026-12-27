/* ============================================================================
   Part 6 of 6 (a): rendering the numbered analyses, CSV exports, the sources
   and method screen.
   ========================================================================== */
function provInline() {
  return esc(t("مسادر — كتالوج البيانات العربية", "Masader — the Arabic data catalogue")) + " · " +
    esc(t("لقطة ", "snapshot ")) + nd(META.snapshot_date) + " · " + nd(String(N)) + " " + esc(t("سجلاً", "records")) +
    " · " + esc(t("مستودع ARBML/masader", "repository ARBML/masader"));
}
function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline()) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s).toLowerCase().replace(/[\u064B-\u065F\u0640]/g, "").replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة بأرقامها، والافتراض، والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula with its numbers, the assumption and the conclusion. None infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: مصر، ترخيص، ساعات، 12", "e.g. Egypt, licence, hours, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:search") + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + '</div><div class="toc-l">' +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1]].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ.trim());
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0) || (q && normQ(anaBodyText(a)).indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  var vis = 0;
  ANA.forEach(function (a) { var c = el("a" + a.n); if (c && c.style.display !== "none") vis++; });
  var box = el("anaCount");
  if (box) box.textContent = t("ظاهر: " + vis + " من " + ANA.length, "showing " + vis + " of " + ANA.length);
}
function anaBodyText(a) {
  if (!a._txt) { try { a._txt = a.run().html || ""; } catch (e) { a._txt = ""; } }
  return a._txt.replace(/<[^>]+>/g, " ");
}

/* ---------------- CSV ---------------- */
function csvRows(what) {
  var rows = [];
  if (what === "overview") {
    rows.push([t("سنة النشر", "Publication year"), t("عدد البيانات", "Datasets"), t("التراكمي", "Running total"), t("لهجتها مصر", "Dialect Egypt")]);
    var ym = yearsOf(RECS), cum = 0;
    Object.keys(ym).map(Number).sort(function (a, b) { return a - b; }).forEach(function (y) {
      cum += ym[y];
      rows.push([y, ym[y], cum, filter(function (r) { return r.d === "Egypt" && r.y === y; }).length]);
    });
  } else if (what === "series") {
    rows.push([t("السنة", "Year"), esc(metricLabel(state.metric))]);
    metricSeries(state.metric).forEach(function (p) { rows.push([p.year, p.v]); });
  } else if (what === "compare") {
    if (state.dim === "dialect") {
      rows.push([t("اللهجة", "Dialect"), t("حقل اللهجة", "Dialect field"), t("كلهجة فرعية", "as sub-dialect"), t("غير تجاري", "non-commercial")]);
      dimValues("dialect").forEach(function (k) {
        var main = filter(function (r) { return r.d === k; });
        rows.push([dialectName(k), main.length, filter(function (r) { return inSubsetsOnly(r, k); }).length,
          main.filter(function (r) { return licGroup(r.li) === "nc"; }).length]);
      });
    } else {
      var head = [t("القيمة", "Value"), t("الكتالوج", "Catalogue")].concat(CMP_COUNTRIES.map(dialectName));
      rows.push(head);
      dimValues(state.dim).forEach(function (k) {
        var base = filter(function (r) { return dimMatch(state.dim, r, k); });
        var line = [dimLabel(state.dim, k), base.length];
        CMP_COUNTRIES.forEach(function (c) { line.push(base.filter(function (r) { return r.d === c; }).length); });
        rows.push(line);
      });
    }
  } else if (what === "all") {
    rows.push(["Name", "Year", "Dialect", "Language", "Form", "Unit", "Volume", "License", "Access", "Host", "Tasks", "Domain", "Provider", "Added By", "Link"]);
    RECS.forEach(function (r) {
      rows.push([r.n, r.y, r.d, r.l === 0 ? "ar" : "multilingual", r.f, r.u, r.v === 0 ? "" : r.v, r.li, r.ac, r.h,
        (r.tk || []).join("; "), (r.dom || []).join("; "), (r.p || []).join("; "), r.ab, r.lk]);
    });
  }
  return rows;
}

/* ---------------- sources and method ---------------- */
var SIBLINGS = [
  ["منظمة الصحة العالمية — WHO Health (GHO)", "WHO Health (GHO)", "Türkiye · South Africa · Egypt"],
  ["صحة مصر (HDX) — Egypt health indicators", "Egypt health indicators (HDX)", "Egypt"],
  ["تعليم مصر (البنك الدولي) — Egypt education indicators", "Egypt education indicators (World Bank via HDX)", "Egypt"],
  ["تعداد مصر ٢٠١٧ — Egypt 2017 census", "Egypt 2017 Population and Housing Census", "Egypt"],
  ["البنك المركزي المصري — CBE Statistics", "Central Bank of Egypt statistics", "Egypt"],
  ["محاصيل وثروة حيوانية مصر (FAO)", "Egypt FAOSTAT crops and livestock", "Egypt"],
  ["المكتبة القطرية — النصوص العربية — QNL Arabic OCR Corpus", "QNL Arabic OCR Corpus", "Arabic text"],
  ["المدونة العربية المفتوحة — OpenITI Corpus", "OpenITI Corpus", "Arabic text"],
  ["هيئة الإحصاء السعودية — GASTAT", "GASTAT Saudi Open Data", "Saudi Arabia"],
  ["البنك الدولي — مؤشرات التنمية", "World Bank development indicators", "Türkiye · South Africa · Egypt"],
  ["يونيسف — UNICEF Open Data", "UNICEF Open Data", "Türkiye · South Africa · Egypt"]
];
function viewSources() {
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر الكتالوج، إزاي اتسحبت اللقطة، ترخيصه بالحرف، وإيه اللي المصدر مش بيقوله.",
      "Who published the catalogue, how the snapshot was taken, its licence word for word, and what the source does not say.") + "</p>" + ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3><ul class=\"assump\">" +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("المستودع", "Repository") + '</span><span class="val">' + esc(META.repo) + "</span></li>" +
    '<li><span class="k">' + t("الموقع", "Website") + '</span><span class="val">' + esc(META.site) + "</span></li>" +
    '<li><span class="k">' + t("الإصدار المستخدم", "Version used") + '</span><span class="val">' + nd(META.commit.slice(0, 12)) + " · " + esc(META.commit_date) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ اللقطة", "Snapshot date") + '</span><span class="val">' + nd(META.snapshot_date) + " · " + nd(String(N)) + " " + t("سجلاً", "records") + "</span></li>" +
    '<li><span class="k">' + t("ترخيص المستودع", "Repository licence") + '</span><span class="val">' + esc(META.licence_repo) + "</span></li>" +
    '<li><span class="k">' + t("ترخيص البيانات", "Data licence") + '</span><span class="val">' + esc(t(META.licence_data_ar, META.licence_data_en)) + "</span></li>" +
    "</ul>" + ex("method:snapshot") + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("الكتالوج منشور كملفات JSON، ملف لكل بيانات، جوه مجلد datasets في المستودع الرسمي. السحب كان بقراءة الملفات كلها عند إصدار محدد، ومن غير أي طلب شبكة وقت التشغيل.",
      "The catalogue is published as JSON files, one per dataset, in the datasets folder of the official repository. The snapshot read every file at a fixed commit, with no network request at run time.") + "</p>" +
    formula("git clone https://github.com/ARBML/masader\n" +
      "git checkout " + META.commit.slice(0, 12) + "   (" + META.commit_date + ")\n" +
      "datasets/*.json  →  " + N + " files, one record each\n\n" +
      "cross-check (same day): GET " + META.api + "\n                        → " + META.api_count + " records") +
    note(t("واجهة الموقع كانت شغالة يوم السحب وردّت " + META.api_count + " سجلاً، أي أقل بسجلين من المستودع. البرنامج بياخد المستودع لأنه المصدر الكامل، والفرق مسجّل في التحليل 61.",
          "The site's endpoint was up on the snapshot day and returned " + META.api_count + " records, two fewer than the repository. The app takes the repository because it is the complete source, and the gap is recorded in analysis 61.")) +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="all">' +
    t("تنزيل الكتالوج كله CSV (" + N + " سجلاً)", "Download the whole catalogue as CSV (" + N + " records)") + "</button></div></div>";

  h += '<div class="card"><h3>' + t("الترخيص وقيد الاستخدام التجاري", "The licence and the commercial-use restriction") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الكتالوج نفسه", "The catalogue itself") + '</span><span class="val">GPL-3.0 ' +
      esc(t("(كما يعرضه GitHub للمستودع؛ ملف الترخيص في المستودع هو نص GPL-3.0 الكامل)", "(as GitHub reports the repository; the licence file in the repository is the full GPL-3.0 text)")) + "</span></li>" +
    '<li><span class="k">' + t("كل سجل على حدة", "Each record separately") + '</span><span class="val">' +
      t("لكل بيانات ترخيصها المعلن في حقل License، و" + nd(String(groupCount("nc"))) + " سجلاً (" + pct(share(groupCount("nc"), N), 1) + ") ترخيصها غير تجاري، و" + nd(String(groupCount("unknown"))) + " «غير معروف»، و" + nd(String(groupCount("custom"))) + " «مخصص».",
        "Each dataset carries the licence in its License field: " + nd(String(groupCount("nc"))) + " records (" + pct(share(groupCount("nc"), N), 1) + ") are non-commercial, " + nd(String(groupCount("unknown"))) + " are unknown and " + nd(String(groupCount("custom"))) + " are custom.") + "</span></li>" +
    '<li><span class="k">' + t("قيد الاستخدام التجاري", "Commercial-use restriction") + '</span><span class="val">' +
      t("التراخيص غير التجارية (CC BY-NC، اتفاقية LDC، ترخيص ELRA، RAIL) بتمنع الاستخدام التجاري أو بتقيّده بشروط العضوية. «غير معروف» مش إذن. البرنامج ده أداة تحليل وبيستشهد بالكتالوج، ومش بينسخ بيانات أحد.",
        "The non-commercial licences (CC BY-NC, the LDC agreement, the ELRA licence, RAIL) bar or restrict commercial use. “Unknown” is not permission. This app is an analysis tool citing the catalogue; it redistributes no one's data.") + "</span></li>" +
    '<li><span class="k">' + t("الاستشهاد", "Citation") + '</span><span class="val">' + esc(META.papers.map(function (p) { return p[0] + " — " + p[1]; }).join(" · ")) + "</span></li>" +
    "</ul>" + ex("method:licences") + "</div>";

  h += '<div class="card"><h3>' + t("مصر في المصدر", "Egypt in this source") + "</h3>" +
    "<p>" + t("المصدر بيغطي مصر: " + nd(String(egyDialectOnly().length)) + " سجلاً حقل لهجتها «مصر»، و" + nd(String(egyRecords().length)) + " بالتعريف الأوسع، و" + nd(String(filter(egyAff).length)) + " سجلاً لمؤسسة مصرية. تغطية مصر هنا لهجات وبيانات نصية وصوتية، مش مؤشرات إحصائية.",
      "The source does cover Egypt: " + nd(String(egyDialectOnly().length)) + " records whose dialect is Egypt, " + nd(String(egyRecords().length)) + " on the wider definition, and " + nd(String(filter(egyAff).length)) + " with an Egyptian institution. Egypt's coverage here is dialects and text/audio data, not statistical indicators.") + "</p>" +
    note(t("تركيا وجنوب أفريقيا <b>مش موجودتين</b> في هذا المصدر: حقل اللهجة في الكتالوج بيخص اللهجات العربية، ومفيش لهجة عربية في تركيا أو جنوب أفريقيا. الأرقام الصفرية دي مش نقص في البيانات، دي حدود المصدر. لو محتاج مؤشرات turkey أو جنوب أفريقيا، استخدم مشاريع نفس المجلد:",
          "Türkiye and South Africa are <b>not covered</b> by this source: the catalogue's dialect field describes Arabic dialects, and neither country has one. The zero is the source's boundary, not a data gap. For those countries use the sibling projects in the same folder:") ) +
    '<div class="ind-list">' + SIBLINGS.map(function (s) {
      return '<div class="ind-row"><div><b>' + esc(t(s[0], s[1])) + '</b><div class="prov">' + esc(s[2]) + "</div></div></div>";
    }).join("") + "</div>" + ex("method:egypt-definition") + "</div>";

  h += '<div class="card"><h3>' + t("إيه اللي المصدر مش بيقوله", "What the source does not say") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("مفيش أي رقم عن جودة البيانات نفسها: الكتالوج بيوصف الميتاداتا، ومش بيقيّم المحتوى.",
      "Nothing about the data's own quality: the catalogue describes metadata and does not assess content.") + "</li>" +
    "<li>" + t("«مختلط» مش تفصيل: " + nd(String(pick(countBy(RECS, function (r) { return r.d; }), "mixed"))) + " سجلاً لهجتها مختلطة، والكتالوج مش بيقول نسبة كل لهجة جواها.",
      "“Mixed” is not a breakdown: " + nd(String(pick(countBy(RECS, function (r) { return r.d; }), "mixed"))) + " records are mixed, and the catalogue does not say each dialect's share inside them.") + "</li>" +
    "<li>" + t("مفيش أسعار: حقل التكلفة فاضي في معظم السجلات المدفوعة، فالميزانية مش معروفة.",
      "No prices: the cost field is empty in most paid records, so the budget is unknown.") + "</li>" +
    "<li>" + t("مفيش تواريخ تحديث: الحقل الوحيد الزمني هو سنة النشر، ومفيش تاريخ لآخر تعديل على السجل.",
      "No update dates: the only time field is the publication year, with no date for when a record was last edited.") + "</li>" +
    "<li>" + t("السنة 2026 جزئية: " + nd(String(yearsOf(RECS)[META.partial_year] || 0)) + " سجلاً فقط، ومقارنتها بسنة كاملة بتنتج تراجعاً وهمياً.",
      "The year 2026 is partial: only " + nd(String(yearsOf(RECS)[META.partial_year] || 0)) + " records, and comparing it with a complete year produces a fake decline.") + "</li>" +
    "<li>" + t("مفيش سجلات قبل 2001: الغياب ده مش صفر، ده خارج نطاق الكتالوج.",
      "No records before 2001: that absence is not a zero, it lies outside the catalogue.") + "</li>" +
    "</ul>" + ex("method:partial-year") + "</div>";

  /* field dictionary */
  var fields = [
    ["Year", "field:Year"], ["Dialect", "field:Dialect"], ["Form", "field:Form"], ["Volume", "field:Volume"],
    ["License", "field:License"], ["Access", "field:Access"], ["Tasks", "field:Tasks"], ["Domain", "field:Domain"],
    ["Provider", "field:Provider"], ["Affiliations", "field:Affiliations"], ["Host", "field:Host"], ["Source", "field:Source"],
    ["Annotation Style", "field:Annotation"], ["Script", "field:Script"], ["Tokenized", "field:Tokenized"],
    ["Has Splits", "field:Splits"], ["Partial", "field:Partial"], ["Added By", "field:AddedBy"]
  ];
  h += '<div class="card"><h3>' + t("قاموس الحقول المستخدمة", "The fields this app reads") + "</h3>" +
    '<div class="ind-list">' + fields.map(function (f) {
      return '<div class="ind-row"><div><b>' + esc(f[0]) + '</b><div class="prov">' + esc(t("حقل في كتالوج مسادر", "a field in the Masader catalogue")) + "</div></div>" +
        "<div>" + ex(f[1]) + "</div></div>";
    }).join("") + "</div>" +
    cap(t("الأسماء الإنجليزية للحقول منقولة كما هي من المصدر؛ الشرح العربي ترجمة هذا البرنامج.",
          "Field names are copied from the source as they are; the Arabic explanation is this app's translation.")) + "</div>";
  return h;
}
