/* Part 5 of 6 (h): section «جودة السجل» / Record quality. */
sec("qual", "جودة السجل", "Record quality");

/* 54 */
an("qual", "الحقول الناقصة", "The missing fields",
  "أي حقل فاضي في كام سجل.", "Which field is empty in how many records.",
  E("عدد السجلات اللي كل حقل من خمسة حقول فيها فاضي.",
    "The number of records where each of five fields is empty.",
    "زي استمارة ناقصة الخانات: الاستمارة موجودة، والملف مش كامل.",
    "Like a form with blank boxes: the form exists, the file is incomplete.",
    "لأن الحقول الناقصة هي اللي بتحدد أي تحليل ممكن وأي تحليل مش ممكن.",
    "Because the empty fields decide which analyses are possible and which are not."),
  function () {
    var rows = [
      ["Paper Link", filter(function (r) { return !r.pp; }).length],
      ["Abstract", filter(function (r) { return !r.ap; }).length],
      ["HF Link", filter(function (r) { return !r.hf; }).length],
      ["Provider", filter(function (r) { return !(r.p || []).length; }).length],
      ["Affiliations", filter(function (r) { return !(r.aff || []).length; }).length],
      ["Added By", filter(function (r) { return !r.ab; }).length]
    ];
    return {
      html: tbl([t("الحقل", "Field"), t("سجلات فاضية", "Empty records"), t("النسبة", "Share")],
        rows.map(function (x) { return [esc(x[0]), { html: fmt(x[1], 0), cls: "num" }, { html: pct(share(x[1], N), 1), cls: "num" }]; })) +
        cap(t("الفراغ مش صفر ومش «لا يوجد»: معناه إن الحقل لم يُملأ، وده اللي بيمنع أي حساب عليه.",
              "An empty field is neither zero nor “none”: it means the field was not filled, which blocks any computation on it.")),
      f: "empty(field) = count(field is empty) for six fields\ndenominator = " + N + " records",
      as: t("الحقول الستة دي هي اللي بتتقرأ في التحليلات، ففراغها بيحدد أفق التحليل مش جودة البيانات نفسها.",
            "These six are the fields the analyses read, so their emptiness sets the analysis horizon, not the data's own quality."),
      cn: t("أكبر فراغ هو رابط HuggingFace (" + nd(String(rows[2][1])) + ")، وبعده الملخص (" + nd(String(rows[1][1])) + ") ورابط الورقة (" + nd(String(rows[0][1])) + "). المزوّد فاضي في " + nd(String(rows[3][1])) + " سجلاً.",
            "The largest gap is the HuggingFace link (" + nd(String(rows[2][1])) + "), then the abstract (" + nd(String(rows[1][1])) + ") and the paper link (" + nd(String(rows[0][1])) + "). Provider is empty in " + nd(String(rows[3][1])) + " records.")
    };
  });

/* 55 */
an("qual", "روابط مشتركة بين سجلات", "Links shared by several records",
  "عدد الروابط المشتركة وأكبر تكرار.", "The number of shared links and the largest repetition.",
  E("عدد الروابط اللي بتظهر في أكثر من سجل، وأكبر عدد سجلات على رابط واحد.",
    "The number of links appearing in more than one record, and the most records on one link.",
    "زي ما تلاقي ست كتب في الفهرس بنفس رقم الرف: ممكن تكون أجزاء، وممكن تكون تكرار.",
    "Like six catalogue entries sharing one shelf mark: they may be parts, or they may be duplicates.",
    "لأن الرقم بيقول إن عدّ السجلات مش عدّ بيانات مختلفة بالضرورة.",
    "Because the figure says the record count is not a count of distinct datasets."),
  function () {
    var m = {};
    RECS.forEach(function (r) { var k = (r.lk || "").trim().toLowerCase(); if (k) m[k] = (m[k] || 0) + 1; });
    var shared = Object.keys(m).filter(function (k) { return m[k] > 1; });
    var max = 0, maxK = "";
    shared.forEach(function (k) { if (m[k] > max) { max = m[k]; maxK = k; } });
    var affected = shared.reduce(function (s, k) { return s + m[k]; }, 0);
    return {
      html: figs([
        [t("روابط مشتركة", "shared links"), fmt(shared.length, 0), t("رابط", "links"), "", "F49"],
        [t("سجلات فيها", "records involved"), fmt(affected, 0), t("سجل", "records"), pct(share(affected, N), 1)],
        [t("أكبر تكرار", "largest repetition"), fmt(max, 0), t("سجل", "records"), ""]
      ]) + cap(t("أكبر رابط تكراراً: " + esc(maxK.slice(0, 90)) + ". الروابط المشتركة مش كلها تكرار: فيه أجزاء من إصدار واحد (مهام متعددة لمعيار واحد) وفيه تكرار حقيقي.",
              "The most repeated link: " + esc(maxK.slice(0, 90)) + ". Shared links are not all duplicates: some are parts of one release (several tasks of one benchmark) and some are true duplicates.")),
      f: "links_shared = " + shared.length + "\nrecords_on_shared_links = " + affected + " (" + pct(share(affected, N), 1) + ")\nmax on one link = " + max,
      as: t("المقارنة على نص الرابط بعد تحويله لحروف صغيرة، من غير أي تطبيع آخر؛ الروابط القصيرة (tinyurl) بتجمّع سجلات مختلفة تحت رابط واحد.",
            "Comparison uses the link text lower-cased with no other normalisation; short links (tinyurl) lump different records under one address."),
      cn: t("" + nd(String(shared.length)) + " رابطاً مشتركاً بين " + nd(String(affected)) + " سجلاً (" + pct(share(affected, N), 1) + " من الكتالوج). أكبر تكرار " + nd(String(max)) + " سجلات على رابط واحد.",
            nd(String(shared.length)) + " links are shared by " + nd(String(affected)) + " records (" + pct(share(affected, N), 1) + " of the catalogue). The largest repetition is " + nd(String(max)) + " records on one link.")
    };
  });

/* 56 */
an("qual", "تكرار حقيقي في الكتالوج", "A true duplicate in the catalogue",
  "سجلان لنفس البيانات باسمين مختلفين.", "Two records for the same data under different names.",
  E("سجلات لها نفس الرابط ونفس السنة ونفس الحجم وتختلف في الاسم أو الشكل.",
    "Records sharing link, year and volume but differing in name or form.",
    "زي ما تسجّل نفس الكتاب مرتين في الفهرس: الرف فيه كتاب واحد، والفهرس بيقول اتنين.",
    "Like logging the same book twice in the index: one book on the shelf, two in the index.",
    "لأن التكرار بيضخّم أي عدّ، والبرنامج مش بيحذفه — بيسمّيه.",
    "Because duplication inflates any count, and the app does not delete it, it names it."),
  function () {
    var pairs = [];
    for (var i = 0; i < RECS.length; i++) {
      for (var j = i + 1; j < RECS.length; j++) {
        var a = RECS[i], b = RECS[j];
        if (!a.lk || a.lk !== b.lk) continue;
        if (a.y !== b.y || a.v !== b.v || a.u !== b.u) continue;
        pairs.push([a, b]);
      }
    }
    var rows = pairs.slice(0, 12).map(function (p) {
      return [esc(p[0].n), esc(p[1].n), { html: nd(String(p[0].y)), cls: "num" }, { html: fmt(p[0].v, 0) + " " + esc(unitName(p[0].u)), cls: "num" }, esc(formName(p[0].f)) + " / " + esc(formName(p[1].f))];
    });
    return {
      html: tbl([t("السجل الأول", "First record"), t("السجل الثاني", "Second record"), t("السنة", "Year"), t("الحجم", "Volume"), t("الشكل", "Form")], rows) +
        cap(t("الشرط: نفس الرابط ونفس السنة ونفس الحجم ونفس الوحدة. ده تشابه قوي، ومش دليل قاطع — لكنه كافٍ للتنبيه.",
              "The rule: same link, same year, same volume, same unit. That is strong similarity, not absolute proof, but enough to flag.")),
      f: "pairs = count(a,b where link_a = link_b AND year_a = year_b AND volume_a = volume_b AND unit_a = unit_b)\n     = " + pairs.length,
      as: t("الكتالوج بيتعدّ كما هو (1164 سجلاً) من غير حذف، لأن الحذف هيغيّر رقم المصدر من غير إذن. التحليل بيسمّي التكرار ويسيبه ظاهر.",
            "The catalogue is counted as it stands (1164 records) with no deletion, because deleting would change the source's own figure without permission. The analysis names the duplicate and leaves it visible."),
      cn: t("" + nd(String(pairs.length)) + " زوجاً بهذا التشابه القوي، أوضحها سجلا NEMLAR: نفس الرابط ونفس السنة ونفس الحجم (500,000 توكن) لكن شكل واحد نص والثاني صوت. ده تكرار حقيقي أو خطأ في حقل الشكل.",
            nd(String(pairs.length)) + " pairs match this strongly, the clearest being the two NEMLAR records: same link, same year, same volume (500,000 tokens) but one is text and the other audio. That is a true duplicate or a wrong form field.")
    };
  });

/* 57 */
an("qual", "قوائم اللهجات اللي مش بتجمع", "Sub-dialect lists that do not add up",
  "السجلات اللي مجموع لهجاتها الفرعية مش بيساوي حجمها.", "Records whose sub-dialect volumes miss their own total.",
  E("عدد السجلات اللي مجموع أحجام لهجاتها الفرعية بيختلف عن حجمها الكلي بأكثر من 2%.",
    "The number of records whose sub-dialect volumes differ from the record's own volume by more than 2%.",
    "زي فاتورة أصنافها مش قد الإجمالي: الفاتورة محتاجة مراجعة، والإجمالي هو المرجع.",
    "Like an invoice whose lines miss its total: the invoice needs checking, and the total is the reference.",
    "لأن جمع الحجم من اللهجات الفرعية ممكن يضاعف الرقم، وده بيضخّم «حجم البيانات المصرية» بلا دليل.",
    "Because summing sub-dialect volumes can multiply the figure, inflating any “Egyptian data volume” claim with no evidence."),
  function () {
    var sub = filter(function (r) { return (r.s || []).length; });
    var bad = [];
    sub.forEach(function (r) {
      var s = r.s, units = {};
      s.forEach(function (x) { units[x[2]] = 1; });
      var us = Object.keys(units);
      if (us.length !== 1 || us[0] !== r.u) return;
      var tot = 0, ok = true;
      s.forEach(function (x) { if (typeof x[1] !== "number") ok = false; else tot += x[1]; });
      if (!ok || !r.v) return;
      if (Math.abs(tot - r.v) / r.v > 0.02) bad.push({ r: r, tot: tot, ratio: tot / r.v });
    });
    return {
      html: figs([
        [t("سجلات لها لهجات فرعية", "records with sub-dialects"), fmt(sub.length, 0), t("سجل", "records"), ""],
        [t("مش بتجمع", "do not add up"), fmt(bad.length, 0), t("سجل", "records"), pct(share(bad.length, sub.length), 1) + " " + t("منها", "of them"), "F50"]
      ]) + tbl([t("السجل", "Record"), t("الحجم الكلي", "Record volume"), t("مجموع اللهجات", "Sum of parts"), t("المضاعف", "Multiple")],
        bad.slice(0, 8).map(function (x) {
          return [esc(x.r.n), { html: fmt(x.r.v, 0), cls: "num" }, { html: fmt(x.tot, 0), cls: "num" }, { html: fmt(x.ratio, 2) + "×", cls: "num" }];
        })),
      f: "for each record: |Σ subset.Volume − Volume| / Volume > 0.02  →  " + bad.length + " of " + sub.length +
        "\nPADIC: 8,244 sentences total vs 41,220 in parts = 5.00×",
      as: t("المقارنة بتتم فقط لما كل اللهجات الفرعية بوحدة واحدة وهي نفس وحدة السجل؛ غير كده مش ممكن أصلاً.",
            "The comparison runs only when every sub-dialect shares one unit equal to the record's own unit; otherwise it is not possible at all."),
      cn: t("" + nd(String(bad.length)) + " من " + nd(String(sub.length)) + " سجلاً قوائمها مش بتجمع، وأغلبها بمضاعفات صحيحة (2×، 4×، 5×، 9×) — يعني القائمة بتعدّ نفس المحتوى أكثر من مرة. البرنامج بياخد الحجم الكلي دايماً وبيستخدم الأجزاء كمعلومات مش كإجمالي.",
            nd(String(bad.length)) + " of " + nd(String(sub.length)) + " records do not add up, mostly by whole multiples (2×, 4×, 5×, 9×), meaning the list counts the same content more than once. The app always takes the record's own volume and uses the parts as information, never as a total.")
    };
  });

/* 58 */
an("qual", "سنة فوق سقف المخطط", "A year above the schema ceiling",
  "السجلات اللي سنتها أكبر من الحد المعلن في المخطط.", "Records whose year exceeds the schema's declared maximum.",
  E("عدد السجلات اللي سنة نشرها أكبر من 2025، وهو الحد الأقصى المعلن في مخطط الكتالوج.",
    "The number of records published after 2025, the maximum declared in the catalogue's schema.",
    "زي ما تلاقي تاريخ على ورقة بعد تاريخ النهاردة: مش مستحيل، بس محتاج تفسير.",
    "Like a date on a document after today: not impossible, but it needs explaining.",
    "لأن ده بيقول إن المخطط مش محدَّث، والاعتماد عليه في التحقق هيرفض سجلات صحيحة.",
    "Because it says the schema is out of date, and relying on it for validation would reject valid records."),
  function () {
    var over = filter(function (r) { return r.y > META.schema_year_max; });
    var cy = yearsOf(RECS);
    return {
      html: figs([
        [t("سجلات فوق السقف", "records above the ceiling"), fmt(over.length, 0), t("سجل", "records"), pct(share(over.length, N), 1), "F51"],
        [t("السقف المعلن", "declared ceiling"), nd(String(META.schema_year_max)), "", t("من مخطط الكتالوج", "from the catalogue schema")],
        [t("أكبر سنة في الكتالوج", "largest year present"), nd(String(META.partial_year)), "", fmt(cy[META.partial_year] || 0, 0) + " " + t("سجلاً", "records")]
      ]),
      f: "above = count(Year > " + META.schema_year_max + ") = " + over.length + "\nshare = " + pct(share(over.length, N), 1),
      as: t("الحد 2025 مأخوذ من ملف المخطط الرسمي في المستودع، والبرنامج بيستخدمه كمرجع مش كفلتر: السجلات دي معروضة ومحسوبة.",
            "The 2025 ceiling comes from the official schema file in the repository and is used as a reference, not a filter: these records are shown and counted."),
      cn: t("" + nd(String(over.length)) + " سجلاً (" + pct(share(over.length, N), 1) + ") سنة نشرها " + nd(String(META.partial_year)) + "، أي فوق سقف المخطط. يعني المخطط متأخر عن البيانات، وسنة اللقطة جزئية بطبيعتها.",
            nd(String(over.length)) + " records (" + pct(share(over.length, N), 1) + ") carry the publication year " + nd(String(META.partial_year)) + ", above the schema ceiling. The schema lags the data, and the snapshot year is partial by nature.")
    };
  });

/* 59 */
an("qual", "سجلات فوق سقف المهام", "Records above the task ceiling",
  "السجلات اللي بتعلن أكثر من خمس مهام.", "Records declaring more than five tasks.",
  E("عدد السجلات اللي عدد مهامها أكبر من خمسة، وأكبرها.",
    "The number of records with more than five tasks, and the largest.",
    "زي استمارة بتسمح بخمس خانات وتلاقي حد كتب عشرين: النظام قبل، والقاعدة اتكسرت.",
    "Like a form allowing five boxes where someone wrote twenty: the system accepted it, the rule broke.",
    "لأن الحد الأقصى جزء من عقد الجودة، وكسره بيخلّي أي عدّ للمهام غير متوقع.",
    "Because the maximum is part of the quality contract, and breaking it makes any task count unpredictable."),
  function () {
    var over = filter(function (r) { return (r.tk || []).length > 5; });
    var max = 0, mx = null;
    over.forEach(function (r) { if (r.tk.length > max) { max = r.tk.length; mx = r; } });
    return {
      html: figs([
        [t("سجلات فوق الخمس", "records above five"), fmt(over.length, 0), t("سجل", "records"), "", "F52"],
        [t("أكبر عدد مهام", "most tasks"), fmt(max, 0), t("مهمة", "tasks"), mx ? esc(mx.n) : ""],
        [t("الحد المعلن", "declared maximum"), "5", t("مهمة", "tasks"), t("من مخطط الكتالوج", "from the catalogue schema")]
      ]) + cap(t("السجلات: " + esc(over.map(function (r) { return r.n + " (" + r.tk.length + ")"; }).join(" · ")),
              "The records: " + esc(over.map(function (r) { return r.n + " (" + r.tk.length + ")"; }).join(" · ")))),
      f: "above = count(len(Tasks) > 5) = " + over.length + "\nmax = " + max + " (" + (mx ? mx.n : "") + ")",
      as: t("الحد خمسة مهام من مخطط الكتالوج؛ البرنامج بيحسب كل المهام المعلنة زي ما هي، ومش بيقصّها عشان يرضي المخطط.",
            "The five-task maximum comes from the catalogue schema; the app counts every declared task as it stands and does not clip them to satisfy the schema."),
      cn: t("" + nd(String(over.length)) + " سجلاً فوق السقف، أكبرها " + (mx ? nd(mx.n) : "—") + " بـ " + nd(String(max)) + " مهمة. العدّ في البرنامج بيستخدم المهام المعلنة كلها، فالسقف المكسور بيظهر في الأرقام.",
            nd(String(over.length)) + " records exceed the ceiling, the largest being " + (mx ? nd(mx.n) : "—") + " with " + nd(String(max)) + " tasks. The app counts all declared tasks, so the broken ceiling shows in the figures.")
    };
  });

/* 60 */
an("qual", "وحدة مش ممكنة لشكل السجل", "A unit that cannot describe the form",
  "السجلات اللي وحدتها مستحيلة على شكلها.", "Records whose unit is impossible for their form.",
  E("عدد السجلات اللي وحدة حجمها مش ممكنة على شكلها (نص بعدد صور، صور بعدد فيديو).",
    "The number of records whose volume unit cannot describe their form (text counted in images, images counted in videos).",
    "زي ما تقيس طول أوضة بالكيلو: الرقم موجود، والوحدة غلط.",
    "Like measuring a room's length in kilograms: the number exists, the unit is wrong.",
    "لأن السجل ده بيدخل في عدّ الوحدات وفي متوسطاتها ويخرّب الرقم.",
    "Because such a record enters the unit counts and their averages and spoils the figure."),
  function () {
    var bad = filter(function (r) {
      return (r.f === "text" && (r.u === "images" || r.u === "videos")) ||
        (r.f === "images" && (r.u === "videos" || r.u === "hours")) ||
        (r.f === "audio" && (r.u === "images" || r.u === "videos"));
    });
    return {
      html: tbl([t("السجل", "Record"), t("الشكل", "Form"), t("الوحدة", "Unit"), t("الحجم", "Volume"), t("السنة", "Year")],
        bad.map(function (r) { return [esc(r.n), esc(formName(r.f)), esc(unitName(r.u)), { html: fmt(r.v, 0), cls: "num" }, { html: nd(String(r.y)), cls: "num" }]; })) +
        figs([[t("سجلات بوحدة مستحيلة", "records with an impossible unit"), fmt(bad.length, 0), t("سجل", "records"), "", "F53"]]),
      f: "impossible = count((Form = text AND Unit ∈ {images, videos}) OR (Form = images AND Unit ∈ {videos, hours}) OR (Form = audio AND Unit ∈ {images, videos})) = " + bad.length,
      as: t("الوحدة «ساعات» مع نص مش خطأ بالضرورة (نص تفريغ صوتي)، لكن «صور» مع نص مستحيل، و«فيديو» مع صور مستحيل.",
            "The unit hours on text is not necessarily an error (a transcript), but images on text is impossible, and videos on images is impossible."),
      cn: t("" + nd(String(bad.length)) + " سجلاً بوحدة مستحيلة، وده خطأ تسجيل حقيقي. البرنامج بيسيبهم في الكتالوج (مش من حقه يحذف) لكنه بيسمّيهم هنا.",
            nd(String(bad.length)) + " records carry an impossible unit, a genuine logging error. The app leaves them in the catalogue (deleting is not its call) but names them here.")
    };
  });

/* 61 */
an("qual", "الكتالوج في مكانين: المستودع والواجهة", "The catalogue in two places: repository and endpoint",
  "مقارنة عدد السجلات بين ملفات المستودع وواجهة الموقع.", "Comparing record counts between the repository files and the site's endpoint.",
  E("عدد السجلات في ملفات المستودع مقابل العدد اللي بتقدّمه واجهة الموقع.",
    "The number of records in the repository files against the number the site's endpoint serves.",
    "زي قائمة أسعار في المخزن وقائمة على الموقع: لازم يتطابقوا، والفرق خبر.",
    "Like the stockroom price list and the website's: they should match, and a difference is news.",
    "لأن اللي بيعدّ من مكان واللي بيقارن من مكان تاني بيوصلوا لأرقام مختلفة ويحسبوا إن حد غلط.",
    "Because whoever counts from one place and compares from another gets different numbers and concludes someone erred."),
  function () {
    var diff = META.repo_count - META.api_count;
    return {
      html: figs([
        [t("ملفات المستودع", "repository files"), fmt(META.repo_count, 0), t("سجل", "records"), nd(META.snapshot_date), "F54"],
        [t("واجهة الموقع", "site endpoint"), fmt(META.api_count, 0), t("سجل", "records"), t("نفس يوم اللقطة", "same snapshot day")],
        [t("الفرق", "difference"), fmt(diff, 0), t("سجل", "records"), diff > 0 ? t("في المستودع زيادة", "extra in the repository") : ""]
      ]) + note(t("السجلان الزائدان في المستودع هما AraMS-28k وSHAMS، وكلاهما من إضافات حديثة. البرنامج بيعدّ من المستودع لأنه المصدر الكامل، وبيسجّل الفرق هنا بدل ما يخفيه.",
              "The two extra repository records are AraMS-28k and SHAMS, both recent additions. The app counts from the repository because it is the complete source, and records the gap here instead of hiding it.")),
      f: "repository = " + META.repo_count + " files at commit " + META.commit.slice(0, 7) + "\nendpoint = " + META.api_count + " records on the same day\ndifference = " + diff,
      as: t("المقارنة بعدّ سجلات فقط، مش بعدّ حقول؛ الفرق في المحتوى بين المصدرين ممكن يكون أكبر من رقمين.",
            "The comparison counts records only, not fields; the content difference between the two sources may be wider than two records."),
      cn: t("المستودع فيه " + nd(String(META.repo_count)) + " سجلاً والواجهة بتقدّم " + nd(String(META.api_count)) + ". الفرق سجلان، ومش خطأ في العدّ: ده تأخر نشر. أي حد بيعدّ من الموقع هيوصل 1162.",
            "The repository holds " + nd(String(META.repo_count)) + " records and the endpoint serves " + nd(String(META.api_count)) + ". The gap is two records, not a counting error: it is a deployment lag. Anyone counting from the site will reach 1162.")
    };
  });
